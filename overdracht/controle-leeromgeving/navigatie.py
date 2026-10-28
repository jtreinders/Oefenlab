#!/usr/bin/env python3
import json
from pathlib import Path
src=Path(__file__).with_name('controle.py').read_text().split('results=[]')[0]
exec(compile(src,__file__,'exec'),globals())
out={}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':844});page.set_default_timeout(5000)
 rows=json.loads((ROOT/'overdracht/controle-leeromgeving/browserresultaten.json').read_text());links=sorted({l['url'] for r in rows for l in r['metingen'][0]['links']})
 for url in links:
  page.goto('about:blank')
  response=page.goto(BASE+'leren/'+url);page.wait_for_timeout(100)
  out[url]={'status':response.status if response else 'zelfde document','tabs':page.locator('[aria-selected="true"]').all_text_contents(),'scrollWidth':page.evaluate('document.documentElement.scrollWidth')}
 for id in ('krachten','vergelijkingen','vlakke-figuren'):
  page.goto(BASE+'toetslab/toetslab.html?toets='+id);out['toets:'+id]={'titel':page.title(),'tekst':page.locator('body').inner_text()[:500]}
 page.goto(BASE+'leren/index.html?lab=stoffenlab');page.wait_for_selector('#z-ldlist input');page.locator('#z-all').click();page.locator('[data-s="braindump"]').click();page.locator('#z-dumpklaar').click();page.locator('#z-dumpcheck a[data-venster]').first.click();page.wait_for_timeout(400)
 out['dialoog_focus']={}
 for label in ('eerste','na_shift_tab','na_tweede_shift_tab'):
  if label!='eerste':page.keyboard.press('Shift+Tab')
  out['dialoog_focus'][label]=page.evaluate('({tag:document.activeElement.tagName,id:document.activeElement.id,html:document.activeElement.outerHTML.slice(0,250)})')
 page.locator('#z-vklaar').click()
 page.locator('#tab-planning').click()
 out['dagknoppen']=page.locator('#z-days button').evaluate_all('(xs)=>xs.map(x=>({tekst:x.textContent,breedte:x.getBoundingClientRect().width,hoogte:x.getBoundingClientRect().height}))')
 b.close()
server.shutdown();(ROOT/'overdracht/controle-leeromgeving/navigatieresultaten.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
