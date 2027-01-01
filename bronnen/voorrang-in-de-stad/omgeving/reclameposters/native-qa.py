#!/usr/bin/env python3
"""Native renderer module + isolated experimental atlas adapter, no game city/map."""
from pathlib import Path
from urllib.parse import urlparse,unquote
import json,mimetypes,hashlib
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
HERE=Path(__file__).resolve().parent;out=HERE/'native-qa-2';out.mkdir()
reqs=[];results={}
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=str(HERE/'browser/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for w,h in ((390,844),(1280,800)):
        page=browser.new_page(viewport=dict(width=w,height=h));errors=[];calls=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        def route(r):
            u=urlparse(r.request.url);assert u.hostname=='localhost',u.hostname
            p=(HERE/unquote(u.path.lstrip('/'))).resolve();assert p.is_relative_to(HERE) and p.is_file(),p
            calls.append(u.path);r.fulfill(status=200,body=p.read_bytes(),content_type=mimetypes.guess_type(p.name)[0] or 'application/octet-stream')
        page.route('http://localhost/**',route);page.route('https://**',lambda r:r.abort());page.goto('http://localhost/native-atlas.html');page.wait_for_function('window.ready===true',timeout=30000)
        frames=[]
        for angle,label in [(300,'wegzijde'),(180,'oefenlab'),(60,'easter-egg')]:
            for show in (False,True):
                f=out/f'{w}-{label}-{"na" if show else "voor"}.png'
                data=page.evaluate('([a,d,s])=>window.proof.pose(a,d,s)',[angle,4.2,show]);page.locator('canvas').screenshot(path=str(f));data.update(file=f.name,sha256=hashlib.sha256(f.read_bytes()).hexdigest());frames.append(data)
        stats=page.evaluate('window.proof.drop()');assert stats['fetches']==1 and stats['textureCreates']==1 and stats['textureDisposes']==1 and stats['materialDisposes']==1 and stats['bodyChildren']==2;assert calls.count('/atlas-proof/oefenlab-posters.webp')==1;assert not errors,errors
        for i in range(0,len(frames),2):assert frames[i+1]['triangles']-frames[i]['triangles']==144 and frames[i+1]['drawcalls']-frames[i]['drawcalls']==1
        results[w]=dict(viewport=[w,h],frames=frames,stats=stats,request_paths=calls,errors=errors);page.close()
    browser.close()
(out/'qa.json').write_text(json.dumps(dict(status='PASS',scope='Isolated actual Gebouwen renderer + optional experimental atlas adapter; not live city or full game; no code deployed',results=results),indent=2));print(json.dumps(results,indent=2))
# Compose before/after model images, fixed equal cameras, no assertion of city gameplay.
for w,h in ((390,844),(1280,800)):
    montage=Image.new('RGB',(6*min(w,380),min(h,650)+30),'white');draw=ImageDraw.Draw(montage);x=0
    for label in ('wegzijde','oefenlab','easter-egg'):
        for after in ('voor','na'):
            im=Image.open(out/f'{w}-{label}-{after}.png');im.thumbnail((min(w,380),min(h,650)));montage.paste(im,(x,30));draw.text((x+4,10),f'{label} / {after}',fill='black');x+=min(w,380)
    montage.save(out/f'atlas-3d-proef-{w}.png')
