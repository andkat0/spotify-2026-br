import urllib.request
import json
import ssl
from html import unescape

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

sites = [
    "https://www.b9.com.br",
    "https://propmark.com.br",
    "https://www.meioemensagem.com.br",
]

for site in sites:
    print(f"\n--- {site} (Spotify) ---")
    url = f"{site}/wp-json/wp/v2/posts?search=spotify&per_page=5"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        data = json.loads(urllib.request.urlopen(req, context=ctx).read())
        for post in data:
            print("Title:", unescape(post['title']['rendered']))
            print("Link:", post['link'])
            print("Date:", post['date'])
    except Exception as e:
        print(f"Failed {site} : {e}")

for site in sites:
    print(f"\n--- {site} (YouTube Music) ---")
    url = f"{site}/wp-json/wp/v2/posts?search=youtube+music&per_page=3"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        data = json.loads(urllib.request.urlopen(req, context=ctx).read())
        for post in data:
            print("Title:", unescape(post['title']['rendered']))
            print("Link:", post['link'])
            print("Date:", post['date'])
    except Exception as e:
        pass

for site in sites:
    print(f"\n--- {site} (Deezer) ---")
    url = f"{site}/wp-json/wp/v2/posts?search=deezer&per_page=3"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        data = json.loads(urllib.request.urlopen(req, context=ctx).read())
        for post in data:
            print("Title:", unescape(post['title']['rendered']))
            print("Link:", post['link'])
            print("Date:", post['date'])
    except Exception as e:
        pass
