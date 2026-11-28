# Login with a password form and a signed cookie (works in every browser,
# including in-app browsers that never show the HTTP Basic dialog).
#   SITE_PASSWORD      — opens the site (empty = site is open)
#   SECRETARY_PASSWORD — opens the site and /admin (empty = /admin disabled)
#   SECRETARY_USER     — login name for /admin (default "admin")
require "openssl"
require "cgi"
require "uri"

module Auth
  COOKIE = "ehl_session"
  MAX_AGE = 12 * 3600 # sign-in lasts 12 hours

  module_function

  def admin_user() (ENV["SECRETARY_USER"] || "admin").to_s end

  def key
    @key ||= OpenSSL::Digest::SHA256.digest("eesti-hoki-live|v2|#{SITE_PASSWORD}|#{SECRETARY_PASSWORD}")
  end

  def sign(role)
    exp = Time.now.to_i + MAX_AGE
    data = "#{role}.#{exp}"
    "#{data}.#{OpenSSL::HMAC.hexdigest('SHA256', key, data)}"
  end

  def same?(a, b)
    a.bytesize == b.bytesize && a.bytes.zip(b.bytes).map { |x, y| x ^ y }.sum.zero?
  end

  def role(req)
    c = req.cookies.find { |k| k.name == COOKIE } or return nil
    role, exp, mac = c.value.to_s.split(".", 3)
    return nil unless role && exp && mac && exp.to_i > Time.now.to_i
    same?(mac, OpenSSL::HMAC.hexdigest("SHA256", key, "#{role}.#{exp}")) ? role : nil
  end

  def site_ok?(req) SITE_PASSWORD.empty? || %w[site admin].include?(role(req)) end
  def admin_ok?(req) !SECRETARY_PASSWORD.empty? && role(req) == "admin" end

  def set_cookie(res, value, max_age)
    res["Set-Cookie"] = "#{COOKIE}=#{value}; Path=/; Max-Age=#{max_age}; HttpOnly; SameSite=Lax"
  end

  # Called before every request.
  def guard(req, res)
    path = req.path
    return if path == "/login" || path == "/logout"
    admin = path.start_with?("/admin", "/api/admin")
    res["Cache-Control"] = "no-store" if admin # never show the panel from the browser cache
    if admin && SECRETARY_PASSWORD.empty?
      # the panel signs in through Supabase itself; the old local admin API stays closed
      raise WEBrick::HTTPStatus::NotFound if path.start_with?("/api/admin")
      return
    end
    return if admin ? admin_ok?(req) : site_ok?(req)
    if path.start_with?("/api/")
      res["Content-Type"] = "application/json; charset=utf-8"
      raise WEBrick::HTTPStatus::Unauthorized
    end
    res["Location"] = "/login?next=#{CGI.escape(req.unparsed_uri)}"
    raise WEBrick::HTTPStatus::Found
  end

  def safe_next(n)
    n = n.to_s
    n.start_with?("/") && !n.start_with?("//") ? n : "/"
  end

  def mount(server)
    server.mount_proc("/login") do |req, res|
      qs = URI.decode_www_form(req.query_string.to_s).to_h rescue {}
      nxt = safe_next(req.query["next"] || qs["next"])
      error = false
      if req.request_method == "POST"
        pw = req.query["password"].to_s
        user = req.query["username"].to_s.strip
        admin_login = nxt.start_with?("/admin")
        r = if !SECRETARY_PASSWORD.empty? && same?(pw, SECRETARY_PASSWORD) && (!admin_login || same?(user.downcase, admin_user.downcase)) then "admin"
            elsif !SITE_PASSWORD.empty? && same?(pw, SITE_PASSWORD) && !nxt.start_with?("/admin") then "site"
            end
        if r
          set_cookie(res, sign(r), MAX_AGE)
          res["Location"] = nxt
          raise WEBrick::HTTPStatus::SeeOther
        end
        sleep 1 # slow down guessing
        error = true
      end
      res["Content-Type"] = "text/html; charset=utf-8"
      res["Cache-Control"] = "no-store"
      res.body = page(nxt, error)
    end
    server.mount_proc("/logout") do |_req, res|
      set_cookie(res, "", 0)
      res["Location"] = "/login"
      raise WEBrick::HTTPStatus::SeeOther
    end
  end

  def page(nxt, error)
    admin = nxt.start_with?("/admin")
    <<~HTML
      <!DOCTYPE html><html lang="et"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Eesti hoki — sisselogimine</title><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 40 40%22%3E%3Ccircle cx=%2220%22 cy=%2220%22 r=%2218%22 fill=%22%230072ce%22/%3E%3Cellipse cx=%2220%22 cy=%2224%22 rx=%228%22 ry=%223.5%22 fill=%22white%22/%3E%3C/svg%3E">
      <style>
      :root{color-scheme:light dark}*{box-sizing:border-box}
      body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1b2b;color:#fff;font:16px/1.5 Inter,system-ui,sans-serif;padding:16px}
      form{background:#13263b;border:1px solid #22405f;border-radius:16px;padding:28px 24px;width:min(380px,100%);display:grid;gap:14px}
      h1{margin:0;font:700 30px/1.1 "Roboto Condensed",system-ui,sans-serif}
      p{margin:0;color:#9fb3c8;font-size:14px}
      input{font:inherit;font-size:16px;min-height:48px;padding:0 14px;border-radius:10px;border:1px solid #22405f;background:#0b1b2b;color:#fff;width:100%}
      button{font:inherit;font-weight:600;min-height:48px;border:0;border-radius:10px;background:#0072ce;color:#fff;cursor:pointer}
      :focus-visible{outline:3px solid #3d9be9;outline-offset:2px}
      .err{color:#ffb4ad}
      </style></head><body>
      <form method="post" action="/login">
        <input type="hidden" name="next" value="#{CGI.escapeHTML(nxt)}">
        <h1>#{admin ? 'Sekretär · Secretary' : 'Eesti hoki'}</h1>
        <p>#{admin ? 'Logi sisse · Sign in' : 'Sisesta parool · Enter password'}</p>
        #{error ? (admin ? '<p class="err">Vale kasutajanimi või parool · Wrong username or password</p>' : '<p class="err">Vale parool · Wrong password</p>') : ''}
        #{admin ? '<input name="username" autocomplete="username" required autofocus placeholder="Kasutajanimi · Username" aria-label="Kasutajanimi / Username">' : ''}
        <input type="password" name="password" autocomplete="current-password" required #{admin ? '' : 'autofocus'} placeholder="Parool · Password" aria-label="Parool / Password">
        <button type="submit">Sisene · Sign in</button>
      </form></body></html>
    HTML
  end
end
