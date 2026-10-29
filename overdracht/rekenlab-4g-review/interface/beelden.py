"""Capture actual Chromium pages; no screenshot fixture is reused."""
import json, hashlib, urllib.parse
from pathlib import Path
from playwright.sync_api import sync_playwright

folder=Path(__file__).resolve().parents[1]
out=folder/'screenshots';out.mkdir(exist_ok=True)
variants={'001':[['grootheid','koppelen'],['praktisch','gelijkwaardig'],['bereik','resolutie'],['vergelijk','beste'],['stapelen','verschil']], '010':[['stap','waarde'],['afronden','rapportage'],['interval','mogelijk'],['combineren','budget'],['verschil','instrument']]}
rows=[];errors=[];requests=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in [390,1280]:
  context=browser.new_context(viewport={'width':width,'height':900},device_scale_factor=1)
  page=context.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('response',lambda r: errors.append(f'HTTP {r.status} {r.url}') if r.status>=400 else None)
  page.on('request',lambda r:requests.append(r.url))
  for id,tiers in variants.items():
   for tier,forms in enumerate(tiers,1):
    for variant in forms:
     params={'skillId':f'rk.m.{id}','tier':tier,'variant':variant,'structure':'lengte','seed':17}
     url='http://127.0.0.1:8765/?'+urllib.parse.urlencode(params)
     page.goto(url);page.wait_for_function('window.ready===true');page.evaluate('document.fonts.ready')
     def shot(state):
      name=f'{id}-t{tier}-{variant}-{width}-{state}.png';dest=out/name
      metrics=page.evaluate('''() => ({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,promptChars:document.getElementById('prompt').textContent.length,options:[...document.querySelectorAll('.option')].map(b=>({text:b.textContent,height:b.getBoundingClientRect().height})),instruction:document.getElementById('instruction').textContent})''')
      assert metrics['scrollWidth']<=width, (name,metrics)
      page.screenshot(path=str(dest),full_page=True)
      rows.append({'file':'screenshots/'+name,'parameters':params,'state':state,'viewport':{'width':width,'height':900},'metrics':metrics,'sha256':hashlib.sha256(dest.read_bytes()).hexdigest()})
     shot('vraag')
     if (id,tier,variant) in [('001',4,'beste'),('010',2,'afronden'),('010',3,'mogelijk'),('010',4,'combineren'),('010',5,'verschil')]:
      if page.locator('.option').count():
       # Every form has at least one wrong answer. Use a checked independent case for the label.
       labels=page.locator('.option').all_text_contents()
       wrong=next((i for i,label in enumerate(labels) if ('altijd' in label or 'alleen de aflezing' in label or '≤ werkelijke waarde ≤' in label or ('B is aantoonbaar groter' in label))),0)
       page.locator('.option').nth(wrong).click()
      else:page.locator('#answer').fill('31,55')
      page.locator('#check').click()
      assert 'Nog niet goed' in page.locator('#feedback').inner_text(),(id,tier,variant,page.locator('#feedback').inner_text())
      shot('foutfeedback')
      page.locator('#hint').click();shot('hint1')
      page.locator('#hint').click();page.locator('#hint').click();shot('hint3')
     if id=='001' and tier==5:
      page.locator('#hint').click();shot('plan-hint1')
      page.locator('#answer').fill('Ik kies A. Ik meet alle acht identieke delen samen en deel de maat en foutgrens door acht. Ik controleer dat de hele verwachte maat in het bereik ligt.' if variant=='stapelen' else 'Ik kies A. Ik meet vóór en na. Beide maten passen in het bereik. Ik trek de maten af en tel de twee totale foutgrenzen op.')
      page.locator('#check').click();shot('plan-vastgelegd')
      page.locator('#calculation').click();shot('controlegeval')
  context.close()
 assert not errors,errors
 assert all(u.startswith('http://127.0.0.1:8765/') for u in requests)
 browser_version=browser.version
 # A browser-generated visual index shows every captured image. It is not counted as question evidence.
 for start in range(0,len(rows),8):
  subset=rows[start:start+8]
  html='<html><meta charset="utf-8"><style>body{font:14px sans-serif;margin:8px}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}img{width:100%;height:550px;object-fit:contain;object-position:top;border:1px solid #888}p{height:42px;overflow-wrap:anywhere}</style><div class="grid">'+''.join(f'<div><p>{x["file"]}</p><img src="http://127.0.0.1:8765/review-image/{Path(x["file"]).name}"></div>' for x in subset)+'</div></html>'
  # Serve PNG bytes through a local route interception, never through an external origin.
  ctx=browser.new_context(viewport={'width':1600,'height':1300},device_scale_factor=1);pg=ctx.new_page()
  pg.route('**/review-image/*',lambda route:route.fulfill(path=str(out/route.request.url.rsplit('/',1)[1]),content_type='image/png'))
  pg.set_content(html);pg.wait_for_function('Array.from(document.images).every(i=>i.complete)');pg.screenshot(path=str(out/f'contactblad-{start//8+1:02}.png'),full_page=True);ctx.close()
 browser.close()
(folder/'resultaten/beelden.json').write_text(json.dumps({'engine':'Chromium','version':browser_version,'errors':errors,'externalRequests':0,'captures':rows},ensure_ascii=False,indent=2)+'\n')
print(f'{len(rows)} echte screenshots; geen overloop, browserfouten, HTTP-fouten of externe requests. Chromium {browser_version}')
