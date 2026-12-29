from pathlib import Path
from urllib.parse import urlparse,unquote
import json,mimetypes
from playwright.sync_api import sync_playwright
HERE=Path(__file__).resolve().parent
results={}
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=str(HERE/'browser/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for case in ('404','wrong-bytes','wrong-length'):
        page=browser.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e: errors.append(str(e)));requests=[]
        def route(r):
            u=urlparse(r.request.url);assert u.hostname=='localhost';requests.append(u.path);p=(HERE/unquote(u.path.lstrip('/'))).resolve();assert p.is_relative_to(HERE) and p.is_file()
            b=p.read_bytes()
            if u.path.endswith('.webp'):
                if case=='404':r.fulfill(status=404,body='missing');return
                if case=='wrong-bytes':b=b[:-1]+bytes([b[-1]^1])
                else:b=b[:-1]
            r.fulfill(status=200,body=b,content_type=mimetypes.guess_type(p.name)[0] or 'application/octet-stream')
        page.route('http://localhost/**',route);page.route('https://**',lambda r:r.abort());page.goto('http://localhost/native-atlas.html?fallback='+case);page.wait_for_function('window.ready===true',timeout=30000)
        stats=page.evaluate('window.fallbackProof');assert stats['bodyChildren']==2 and stats['textureCreates']==0 and stats['textureMemory']==0 and requests.count('/atlas-proof/oefenlab-posters.webp')==1 and not errors,(stats,requests,errors);results[case]=dict(stats=stats,requests=requests,errors=errors);page.close()
    browser.close()
(HERE/'native-fallback-qa.json').write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))
