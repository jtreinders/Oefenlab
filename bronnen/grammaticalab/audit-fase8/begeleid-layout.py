"""All 27 guided cells at three widths, unanswered and empty checked state."""
import json,pathlib
from playwright.sync_api import sync_playwright
O=pathlib.Path(__file__).resolve().parent;out=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for t in ['wg','zn','lw','bn','vn','og','pv','lv','mv']:
  for l in ['1F','2F','3F']:
   ctx=b.new_context(viewport={'width':1280,'height':900});p=ctx.new_page();p.goto('http://127.0.0.1:8000/nederlands/grammaticalab/?tab=oefen');p.wait_for_selector('#panel-oefen select');p.locator('#panel-oefen [data-setting=topic]').select_option(t);p.locator('#panel-oefen [data-setting=level]').select_option(l);p.locator('#panel-oefen [data-action=start]').click()
   for stage in ['unanswered','checked']:
    if stage=='checked':p.locator('#panel-oefen [data-action=check]').click()
    for w in [390,768,1280]:
     p.set_viewport_size({'width':w,'height':900});out.append({'topic':t,'level':l,'stage':stage,**p.evaluate("()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,smallTargets:[...document.querySelectorAll('#panel-oefen button,#panel-oefen select,#panel-oefen summary')].filter(e=>e.getClientRects().length&&e.getBoundingClientRect().height<44).map(e=>e.innerText),feedback:document.querySelector('#panel-oefen .fb').innerText})")})
   ctx.close()
 # Capture actual crash separately; this is deliberately invalid local test data.
 ctx=b.new_context(viewport={'width':1280,'height':900});p=ctx.new_page();p.goto('http://127.0.0.1:8000/nederlands/grammaticalab/');p.wait_for_selector('#panel-vrij select');p.evaluate("(()=>{let x=JSON.parse(localStorage.getItem('grammaticalab-sessie-v1'));x.tab='uitleg';x.uitleg.topic='unknown';localStorage.setItem('grammaticalab-sessie-v1',JSON.stringify(x))})()");p.reload();p.wait_for_timeout(500);p.screenshot(path=str(O/'screenshots'/'ongeldige-sessie-leeg.png'));ctx.close();b.close()
(O/'begeleid-layout.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n');print('162 guided layout observations',len(out),'overflow',sum(r['scrollWidth']>r['width'] for r in out))
