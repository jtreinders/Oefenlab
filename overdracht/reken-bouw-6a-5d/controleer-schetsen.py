import json
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
results=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for src in sorted((root/'beelden').glob('schets-*.svg')):
  mobile='390' in src.name
  page=b.new_page(viewport={'width':390 if mobile else 1280,'height':844 if mobile else 900})
  errors=[];bad=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('response',lambda r:bad.append(r.url) if r.status>=400 else None)
  page.goto('http://127.0.0.1:8065/overdracht/reken-bouw-6a-5d/beelden/'+src.name)
  page.wait_for_timeout(400)
  page.screenshot(path=str(src.with_suffix('.png')))
  results.append({'file':src.name,'errors':errors,'httpErrors':bad})
  page.close()
 b.close()
(root/'schetscontrole.json').write_text(json.dumps(results,indent=2)+'\n')
