import urllib.request
from bs4 import BeautifulSoup
import re
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

urls_to_test = []

def fetch_b9():
    req = urllib.request.Request('https://www.b9.com.br/?s=spotify', headers={'User-Agent': 'Mozilla/5.0'})
    try:
        html = urllib.request.urlopen(req, context=ctx).read().decode('utf-8')
        soup = BeautifulSoup(html, 'html.parser')
        for a in soup.find_all('a', href=True):
            href = a['href']
            if 'b9.com.br' in href and 'spotify' in href and len(href) > 40:
                urls_to_test.append(href)
    except:
        pass

def fetch_propmark():
    req = urllib.request.Request('https://propmark.com.br/?s=spotify', headers={'User-Agent': 'Mozilla/5.0'})
    try:
        html = urllib.request.urlopen(req, context=ctx).read().decode('utf-8')
        soup = BeautifulSoup(html, 'html.parser')
        for a in soup.find_all('a', href=True):
            href = a['href']
            if 'propmark.com.br' in href and 'spotify' in href and len(href) > 40:
                urls_to_test.append(href)
    except:
        pass

fetch_b9()
fetch_propmark()

urls_to_test = list(set(urls_to_test))
valid_urls = []
for u in urls_to_test:
    req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        res = urllib.request.urlopen(req, context=ctx)
        if res.status == 200:
            valid_urls.append(u)
    except:
        pass

for v in valid_urls[:10]:
    print("URL: " + v)
