"""Vernieuw de verliesvrije Amazone-basisplanten na een bewuste wijziging van de tekenaars. Bouw eerst de site. Alleen op expliciet verzoek uitvoeren."""
import functools,threading,shutil,json
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[3]
server=ThreadingHTTPServer(('127.0.0.1',8785),functools.partial(SimpleHTTPRequestHandler,directory=str(root/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox']);page=b.new_page();page.goto('http://127.0.0.1:8785/aardrijkskunde/weerlab/wereld.html')
 data=page.evaluate('''async()=>{const {maakSpritebank}=await import('./beeld/procedureel.js');const {SCENES}=await import('./beeld/scenes.js');const bank=maakSpritebank(SCENES.amazone.illustratie.vegetatie.sprites,null,1);const c=document.createElement('canvas');c.width=180*8;c.height=180*7;const ctx=c.getContext('2d');const vakken={};let i=0;for(const [naam,vars] of Object.entries(bank)){vakken[naam]=vars.map(([s])=>{const x=(i%8)*180,y=Math.floor(i++/8)*180;ctx.drawImage(s,x,y);return [x,y,s.width,s.height];});}return {png:c.toDataURL('image/png').split(',')[1],vakken};}''')
 import base64
 (root/'bronnen/weerlab/beeld/assets/amazone-sprites.png').write_bytes(base64.b64decode(data['png']))
 (root/'bronnen/weerlab/beeld/sprite-atlas.mjs').write_text('// Verliesvrij afgeleid van de reproduceerbare Canvas-tekenaars; zie tests/maak-sprite-atlas.py.\nexport const AMAZONE_VAKKEN = '+json.dumps(data['vakken'])+';\n')
 b.close()
server.shutdown()
