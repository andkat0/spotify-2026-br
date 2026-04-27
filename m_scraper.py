import urllib.request
from bs4 import BeautifulSoup
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

def get_links(url, keyword):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
    try:
        html = urllib.request.urlopen(req, context=ctx).read().decode('utf-8')
        soup = BeautifulSoup(html, 'html.parser')
        
        links = []
        for a in soup.find_all('a', href=True):
            if keyword in a['href'] and len(a['href']) > 35 and 'author' not in a['href']:
                links.append(a['href'])
        
        # test them
        valid = set()
        for link in list(set(links))[:15]:
            try:
                res = urllib.request.urlopen(urllib.request.Request(link, headers={'User-Agent': 'Mozilla/5.0'}), context=ctx)
                if res.status == 200:
                    valid.add(link)
            except:
                pass
        return valid
    except Exception as e:
        print(f"Failed {url}: {e}")
        return []

print("Meio e Mensagem Spotify:")
for l in get_links('https://www.meioemensagem.com.br/?s=spotify', 'spotify'): print(l)

print("B9 Spotify:")
for l in get_links('https://www.b9.com.br/?s=spotify', 'spotify'): print(l)

print("Propmark Spotify:")
for l in get_links('https://propmark.com.br/?s=spotify', 'spotify'): print(l)

