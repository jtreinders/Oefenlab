"""Maakt het kaartplaatje site/img/weerlab.jpg (480 × 240) uit het eigen landschap van de app."""
from pathlib import Path
import shutil, subprocess, sys, time
from playwright.sync_api import sync_playwright
root = Path(__file__).resolve().parents[3]
server = subprocess.Popen([sys.executable, '-m', 'http.server', '8772', '--bind', '127.0.0.1', '--directory', str(root / 'site')],
                          stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    time.sleep(.4)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=shutil.which('chromium'))
        pg = b.new_page(viewport={'width': 1280, 'height': 900}, reduced_motion='reduce')
        pg.add_init_script("try{localStorage.setItem('weerlab_v1',JSON.stringify({tab:'vrij',berg:2600,wind:'aanlandig',lagen:{stromen:true,wolken:true,temp:false,grond:false}}))}catch(e){}")
        pg.goto('http://127.0.0.1:8772/aardrijkskunde/weerlab/')
        pg.wait_for_selector('#landschap [data-onderdeel="wolk"]')
        # landschap los op 545 × 240 zetten en het midden (zee, berg, wolk, regen) uitsnijden
        pg.locator('#landschap').evaluate("e=>{document.body.append(e);e.querySelectorAll('text,[data-onderdeel=achter]').forEach(t=>t.remove());e.style.cssText='position:fixed;left:-30px;top:0;width:545px;height:240px;z-index:9999;background:#fff'}")
        pg.wait_for_timeout(200)
        pg.screenshot(clip={'x': 0, 'y': 0, 'width': 480, 'height': 240}, path=str(root / 'site/img/weerlab.jpg'), type='jpeg', quality=88)
        b.close()
finally:
    server.terminate(); server.wait()
print('Kaartplaatje gemaakt: site/img/weerlab.jpg')
