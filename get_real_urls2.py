import urllib.request
import urllib.parse
from bs4 import BeautifulSoup

queries = [
    "Spotify aumenta preço Brasil 2023 site:tecnoblog.net",
    "Spotify Wrapped 2023 Brasil site:cnnbrasil.com.br",
    "Mano a Mano Spotify site:rollingstone.uol.com.br",
    "Spotify DJ Brasil site:tudocelular.com",
    "Youtube Music podcasts site:tecmundo.com.br",
    "Deezer TIM parceria site:teletime.com.br"
]

for q in queries:
    url = f"https://html.duckduckgo.com/html/?q={urllib.parse.quote(q)}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
    try:
        html = urllib.request.urlopen(req).read().decode('utf-8')
        soup = BeautifulSoup(html, 'html.parser')
        for a in soup.find_all('a', class_='result__url'):
            link = a.get('href')
            if link and 'uddg=' in link:
                actual_link = urllib.parse.unquote(link.split('uddg=')[1].split('&')[0])
                print(f"QUERY: {q}\nURL: {actual_link}\n")
                break
    except Exception as e:
        print(f"Error {q}: {e}")
