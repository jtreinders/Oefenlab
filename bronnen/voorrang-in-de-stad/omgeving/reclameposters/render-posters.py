#!/usr/bin/env python3
"""Deterministic own-art build from repository sources only; no network access."""
import argparse,hashlib,shutil,tempfile
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
HERE=Path(__file__).resolve().parent
POSTERS=('oefen-licht','oefen-donker','oefen-ontdek','speelhal')
ASSETS={
 'site/img/homepage/olifant.svg':('olifant.svg','286eb0ae29df1657c4a39bd1e2bfc77b2b4e31b6ef6699419329912bac6110cd'),
 'site/speelhal/olifant.js':('speelhal-olifant.js','f264cf735cdba504dbde52d34764aaf7c2afc77838e63b44dbf65c81e4d3187d'),
 'site/gedeeld/lettertypen/bricolage-grotesque-latin-800-normal.woff2':('bricolage-grotesque-latin-800-normal.woff2','3e1b5f0a56ee995b7c1445bc54e6ec98c5dffb585ef5c4baf86731cf68e27c61'),
 'site/gedeeld/lettertypen/atkinson-hyperlegible-latin-700-normal.woff2':('atkinson-hyperlegible-latin-700-normal.woff2','140e2bd25a7315c8a062508391426b0d8c3297400c947b8d847be28f73a199f0')}
ART_SHA='5bebf3728c8c8bc5d371c18979f8a83bd79cd158d5e211ea4b20700172618cc4'
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
def render(repo,chromium,out):
    assert not out.exists(),'Refusing overwrite'
    with tempfile.TemporaryDirectory() as tmp:
        work=Path(tmp);(work/'assets').mkdir();shutil.copyfile(HERE/'posters.html',work/'posters.html')
        for path,(name,digest) in ASSETS.items():
            src=repo/path;assert src.is_file() and not src.is_symlink() and sha(src)==digest,('Asset differs',path)
            shutil.copyfile(src,work/'assets'/name)
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=str(chromium.resolve()),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
            assert browser.version=='158.0.8127.0',browser.version
            page=browser.new_page(viewport={'width':608,'height':188},device_scale_factor=3)
            page.route('http://**',lambda route:route.abort());page.route('https://**',lambda route:route.abort());page.goto((work/'posters.html').as_uri());page.evaluate('document.fonts.ready');page.wait_for_function("document.fonts.check('800 27px Bricolage') && document.fonts.check('700 17px Atkinson') && [...document.images].every(x=>x.complete&&x.naturalWidth)")
            for key in POSTERS:
                loc=page.locator('#'+key);assert loc.count()==1
                boxes=loc.evaluate('e=>[...e.children].map(c=>{let a=e.getBoundingClientRect(),b=c.getBoundingClientRect();return b.left>=a.left&&b.right<=a.right&&b.top>=a.top&&b.bottom<=a.bottom})');assert all(boxes),(key,boxes)
                loc.screenshot(path=str(work/(key+'.png')),animations='disabled')
            browser.close()
        proof=Image.new('RGB',(4*432+3*24,540),'#d9dad9')
        for i,key in enumerate(POSTERS):proof.paste(Image.open(work/(key+'.png')),(i*456,0))
        image=work/'proof.png';proof.save(image);assert sha(image)==ART_SHA,('Exact reviewed print differs; new QA needed',sha(image))
        with out.open('xb') as f:f.write(image.read_bytes())
    print('Exact poster montage SHA256',sha(out))
if __name__=='__main__':
    a=argparse.ArgumentParser();a.add_argument('--repo',type=Path,required=True);a.add_argument('--chromium',type=Path,required=True);a.add_argument('--out',type=Path,required=True);n=a.parse_args();render(n.repo,n.chromium,n.out)
