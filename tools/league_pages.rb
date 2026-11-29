# Builds one indexable page per league (site/<slug>/index.html) from site/index.html,
# each with its own title, description and canonical address, opening that league.
# Run by the Pages workflow before publishing; output folders are not kept in git.
LEAGUES = [
  { slug: "unibet-hokiliiga", id: 21573, name: "Unibet Hokiliiga", what: "Eesti meeste kõrgliiga" },
  { slug: "naiste-hokiliiga", id: 21609, name: "Naiste Hokiliiga", what: "Eesti naiste jäähokiliiga" },
  { slug: "u19", id: 21589, name: "U19 hokiliiga", what: "Eesti U19 noorte jäähokiliiga" },
  { slug: "u16", id: 21594, name: "U16 hokiliiga", what: "Eesti U16 noorte jäähokiliiga" },
].freeze
SITE = File.expand_path("../site", __dir__)
BASE = "https://hokiweb.eu"
src = File.read(File.join(SITE, "index.html"), encoding: "utf-8")

def swap!(html, re, repl) html.sub!(re, repl) or abort("league_pages: pattern not found #{re.inspect}") end

LEAGUES.each do |l|
  h = src.dup
  url = "#{BASE}/#{l[:slug]}/"
  title = "#{l[:name]} – tulemused, tabel ja ajakava | Hokiweb"
  desc = "#{l[:name]} (#{l[:what]}): live-tulemused, turniiritabel, ajakava, mängude protokollid, koosseisud ja statistika. Teavitused väravatest."
  swap!(h, /<html lang="et">/, %(<html lang="et" data-page-league="#{l[:id]}">))
  swap!(h, /<meta charset="UTF-8">/, %(<meta charset="UTF-8">\n<base href="/">))
  swap!(h, %r{<title>.*?</title>}, "<title>#{title}</title>")
  swap!(h, /<meta name="description" content="[^"]*">/, %(<meta name="description" content="#{desc}">))
  swap!(h, /<meta property="og:title" content="[^"]*">/, %(<meta property="og:title" content="#{title}">))
  swap!(h, /<meta property="og:description" content="[^"]*">/, %(<meta property="og:description" content="#{desc}">))
  swap!(h, /<meta property="og:url" content="[^"]*">/, %(<meta property="og:url" content="#{url}">))
  swap!(h, %r{<link rel="canonical" href="[^"]*">}, %(<link rel="canonical" href="#{url}">))
  dir = File.join(SITE, l[:slug]); Dir.mkdir(dir) unless Dir.exist?(dir)
  File.write(File.join(dir, "index.html"), h)
  puts "#{l[:slug]}/index.html"
end
