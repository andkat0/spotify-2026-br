import urllib.request
import urllib.parse
import json
import re

queries = [
    "site:forbes.com.br spotify",
    "site:exame.com spotify",
    "site:cnnbrasil.com.br spotify music",
    "site:tecnoblog.net spotify music",
]

for q in queries:
    url = f"https://html.duckduckgo.com/html/?q={urllib.parse.quote(q)}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
    try:
        html = urllib.request.urlopen(req).read().decode('utf-8')
        links = re.findall(r'href="(//duckduckgo\.com/l/\?uddg=.*?)"', html)
        for link in links[:5]:
            decoded = urllib.parse.unquote(link.split('uddg=')[1].split('&')[0])
            print(decoded)
    except Exception as e:
        print(f"Error {q}: {e}")
