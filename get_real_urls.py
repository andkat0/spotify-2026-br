import urllib.request
import urllib.parse
import re
import html

queries = [
    "Spotify aumenta preço Brasil 2023 site:g1.globo.com",
    "Spotify Wrapped 2023 Brasil site:g1.globo.com",
    "Spotify Cafe da Manha site:folha.uol.com.br",
    "YouTube Music Podcasts site:tecmundo.com.br",
]

for q in queries:
    url = f"https://lite.duckduckgo.com/lite/"
    data = urllib.parse.urlencode({'q': q}).encode('utf-8')
    req = urllib.request.Request(url, data=data, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        page = urllib.request.urlopen(req).read().decode('utf-8')
        links = re.findall(r'href="(https?://[^"]+)"', page)
        for link in links:
            if 'duckduckgo' not in link and ('g1.globo.com' in link or 'folha.uol.com.br' in link or 'tecmundo.com.br' in link):
                print(f"QUERY: {q}\nURL: {html.unescape(link)}\n")
                break
    except Exception as e:
        pass
