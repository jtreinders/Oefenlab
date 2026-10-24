import json,time
from pathlib import Path
from playwright.sync_api import sync_playwright
out=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--enable-unsafe-swiftshader'])
 for style in 'abc':
  p=b.new_page(viewport={'width':1280,'height':900});t=time.monotonic();p.goto('http://127.0.0.1:8773/overdracht/weerlab/stijlproeven/'+style+'.html')
  p.wait_for_function('document.querySelector("#beeld svg")' if style=='a' else 'document.querySelector("#beeld").dataset.drawn==="true"' if style=='b' else 'window.stijlViewer?.el.dataset.ready==="true"')
  out.append({'style':style,'readyMs':round((time.monotonic()-t)*1000),'svgElements':p.locator('#beeld svg *').count(),'webgl':p.evaluate('window.stijlViewer?{calls:window.stijlViewer.renderer.info.render.calls,triangles:window.stijlViewer.renderer.info.render.triangles}:null')});p.close()
 b.close()
Path(__file__).resolve().with_name('prestaties.json').write_text(json.dumps({'context':'Een lokale desktoprun op 1280 px met systeem-Chromium; software-WebGL, gelijktijdige regressietest, geen telefoonbenchmark. Tijd tot beeld gereed, zonder vaste screenshotwachttijd.','metingen':out},indent=2));print(json.dumps(out))
