import urllib.request
import xml.etree.ElementTree as ET

feeds = [
    "https://www.meioemensagem.com.br/feed",
    "https://www.b9.com.br/feed",
    "https://propmark.com.br/feed",
    "https://feeds.folha.uol.com.br/ilustrada/rss091.xml",
    "https://www.estadao.com.br/rss/link/",
    "https://www.estadao.com.br/rss/economia/"
]

for url in feeds:
    print(f"\nFETCHING {url}")
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        data = urllib.request.urlopen(req).read()
        root = ET.fromstring(data)
        count = 0
        for item in root.findall('.//item'):
            title = item.find('title').text
            link = item.find('link').text
            # print(title)
            count += 1
        print(f"Found {count} items.")
    except Exception as e:
        print(f"Failed: {e}")

