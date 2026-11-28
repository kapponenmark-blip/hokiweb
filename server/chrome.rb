# Minimal headless Chrome driver over the DevTools protocol, Ruby stdlib only.
# Opens a page like a normal visitor and returns the JSON responses the page
# itself loaded whose URL matches a pattern.
require "socket"
require "json"
require "net/http"
require "securerandom"
require "base64"
require "tmpdir"
require "fileutils"
require "uri"

class Chrome
  CANDIDATES = [
    ENV["CHROME_PATH"],
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/google-chrome"
  ].compact.freeze

  def initialize(port: 9333)
    @port = port
    @bin = CANDIDATES.find { |p| File.executable?(p) } or raise "Chrome/Chromium not found (set CHROME_PATH)"
    @id = 0
  end

  def start
    @profile = Dir.mktmpdir("ehl-chrome")
    args = ["--headless=new", "--remote-debugging-port=#{@port}", "--user-data-dir=#{@profile}", "--no-first-run",
            "--no-default-browser-check", "--disable-gpu", "--disable-extensions", "--mute-audio", "--window-size=1280,900"]
    args << "--no-sandbox" if ENV["CHROME_NO_SANDBOX"] == "1"
    @pid = Process.spawn(@bin, *args, "about:blank", out: File::NULL, err: File::NULL)
    ws = nil
    40.times do
      sleep 0.25
      begin
        list = JSON.parse(Net::HTTP.get(URI("http://127.0.0.1:#{@port}/json/list")))
        page = list.find { |t| t["type"] == "page" }
        ws = page && page["webSocketDebuggerUrl"]
        break if ws
      rescue StandardError
        nil
      end
    end
    raise "Chrome did not start" unless ws
    connect(ws)
    cmd("Network.enable", "maxResourceBufferSize" => 8_000_000, "maxTotalBufferSize" => 50_000_000)
    cmd("Page.enable")
    self
  end

  def stop
    @sock&.close rescue nil
    Process.kill("TERM", @pid) rescue nil
    Process.wait(@pid) rescue nil
    FileUtils.rm_rf(@profile) if @profile
  ensure
    @sock = nil
  end

  def alive?() !@sock.nil? end

  # Navigate and collect responses whose URL matches `pattern`.
  # Returns [{ "url" => ..., "body" => String }, ...]
  def capture(url, pattern, timeout: 35, quiet: 2.5)
    tracked = {}     # requestId => url
    pending = {}     # command id => requestId (getResponseBody)
    results = []
    loaded = false
    last_activity = Time.now
    deadline = Time.now + timeout
    send_cmd("Page.navigate", "url" => url)
    loop do
      break if Time.now > deadline
      break if loaded && pending.empty? && Time.now - last_activity > quiet
      msg = read_message(0.5)
      next unless msg
      case msg["method"]
      when "Network.responseReceived"
        u = msg.dig("params", "response", "url").to_s
        if u =~ pattern
          tracked[msg.dig("params", "requestId")] = u
          last_activity = Time.now
        end
      when "Network.loadingFinished"
        rid = msg.dig("params", "requestId")
        if tracked.key?(rid)
          pending[send_cmd("Network.getResponseBody", "requestId" => rid)] = rid
          last_activity = Time.now
        end
      when "Page.loadEventFired"
        loaded = true
        last_activity = Time.now
      else
        if msg["id"] && pending.key?(msg["id"])
          rid = pending.delete(msg["id"])
          r = msg["result"]
          if r
            body = r["base64Encoded"] ? Base64.decode64(r["body"]) : r["body"]
            results << { "url" => tracked.delete(rid), "body" => body.force_encoding("UTF-8") }
          else
            tracked.delete(rid)
          end
          last_activity = Time.now
        end
      end
    end
    results
  end

  private

  def cmd(method, params = {})
    id = send_cmd(method, params)
    deadline = Time.now + 15
    while Time.now < deadline
      m = read_message(0.5)
      return m["result"] if m && m["id"] == id
    end
    raise "timeout on #{method}"
  end

  def send_cmd(method, params = {})
    @id += 1
    write_frame(JSON.generate("id" => @id, "method" => method, "params" => params))
    @id
  end

  # --- tiny WebSocket client (RFC 6455, client side) ---
  def connect(ws_url)
    u = URI(ws_url)
    @sock = TCPSocket.new(u.host, u.port)
    key = Base64.strict_encode64(SecureRandom.random_bytes(16))
    @sock.write("GET #{u.path} HTTP/1.1\r\nHost: #{u.host}:#{u.port}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n" \
                "Sec-WebSocket-Key: #{key}\r\nSec-WebSocket-Version: 13\r\n\r\n")
    status = @sock.gets
    raise "WebSocket handshake failed: #{status}" unless status.to_s.include?(" 101 ")
    while (line = @sock.gets) && line != "\r\n"; end
    @buf = "".b
  end

  def write_frame(text)
    data = text.b
    head = [0x81].pack("C")
    len = data.bytesize
    head << if len < 126 then [0x80 | len].pack("C")
            elsif len < 65_536 then [0x80 | 126, len].pack("Cn")
            else [0x80 | 127, len >> 32, len & 0xffffffff].pack("CNN")
            end
    mask = SecureRandom.random_bytes(4)
    masked = data.bytes.each_with_index.map { |b, i| b ^ mask.getbyte(i % 4) }.pack("C*")
    @sock.write(head + mask + masked)
  end

  def read_message(wait)
    @partial ||= "".b
    loop do
      frame = read_frame(wait) or return nil
      fin, op, payload = frame
      case op
      when 0x9 then next # ping: Chrome does not require a pong for our short sessions
      when 0x8 then raise "Chrome closed the connection"
      when 0x1, 0x0
        @partial << payload
        next unless fin
        msg = @partial.force_encoding("UTF-8")
        @partial = "".b
        return JSON.parse(msg)
      end
    end
  end

  def read_frame(wait)
    return nil if @buf.empty? && !IO.select([@sock], nil, nil, wait)
    need(2)
    b0, b1 = @buf.getbyte(0), @buf.getbyte(1)
    len = b1 & 0x7f
    off = 2
    if len == 126 then need(4); len = @buf.byteslice(2, 2).unpack1("n"); off = 4
    elsif len == 127 then need(10); hi, lo = @buf.byteslice(2, 8).unpack("NN"); len = (hi << 32) | lo; off = 10
    end
    need(off + len)
    payload = @buf.byteslice(off, len)
    @buf = @buf.byteslice(off + len, @buf.bytesize - off - len) || "".b
    [(b0 & 0x80) != 0, b0 & 0x0f, payload]
  end

  def need(n)
    while @buf.bytesize < n
      chunk = @sock.readpartial(1 << 16)
      @buf << chunk
    end
  end
end
