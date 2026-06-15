import urllib.request
from bs4 import BeautifulSoup

url = "https://www.moveisplanejadosonline.com/midori-planejados"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    with urllib.request.urlopen(req) as response:
        html = response.read()
        soup = BeautifulSoup(html, 'html.parser')
        
        print("--- IMAGES ---")
        for img in soup.find_all('img'):
            print(img.get('src') or img.get('data-src'))
            
        print("\n--- SVGs ---")
        for svg in soup.find_all('svg'):
            print(svg)
            
except Exception as e:
    print(f"Error: {e}")
