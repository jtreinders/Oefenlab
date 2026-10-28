#!/usr/bin/env python3
"""Reproduceerbare browserinventaris; run vanuit repositoryroot, vereist Playwright/Chromium."""
import json, threading, functools, http.server
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{server.server_port}/'
results=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(locale='nl-NL'); page.goto(BASE+'leren/index.html'); labs=page.evaluate('LEREN_LABS'); page.close()
 for lab in labs:
  row={'id':lab['id'],'bestand':lab['bestand'],'metingen':[]}
  for width in (1280,390):
   ctx=b.new_context(viewport={'width':width,'height':900},locale='nl-NL'); page=ctx.new_page(); errors=[]; missing=[]; external=[]
   page.on('pageerror',lambda e:errors.append(str(e)))
   page.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
   page.on('request',lambda r:external.append(r.url) if not r.url.startswith((BASE,'data:','blob:','about:')) else None)
   page.goto(BASE+'leren/index.html?lab='+lab['id']); page.wait_for_selector('#z-ldlist input')
   keys=page.locator('#z-ldlist input').evaluate_all('(xs)=>xs.map(x=>({key:x.value,t:x.parentElement.innerText}))')
   strategies=[]; links=[]
   for key in keys:
    page.locator('#z-none').click(); page.locator('input[value="'+key['key']+'"]').check()
    avail={}
    for s in ('braindump','flashcards','toets','inoefenen'):
     button=page.locator('[data-s="'+s+'"]'); avail[s]=button.is_enabled()
     if button.is_enabled():
      button.click()
      if s=='inoefenen':
       for step in range(3):
        a=page.locator('#z-work a[data-venster]'); links.append({'key':key['key'],'stap':step,'url':a.get_attribute('href')})
        page.locator('#z-stapklaar').click()
       page.locator('#z-work [data-o="goed"]').click()
    strategies.append({'key':key['key'],**avail})
   page.locator('#tab-planning').click(); page.locator('#z-date').fill('2026-11-16'); page.locator('#z-make').click()
   sessions=page.locator('[data-start]').count()
   for i in range(sessions):
    page.locator('#tab-planning').click(); page.locator('[data-start="'+str(i)+'"]').click()
   page.locator('#tab-oefenen').click()
   overflow=page.evaluate('document.documentElement.scrollWidth')
   back=page.locator('#z-back').get_attribute('href'); page.locator('#z-back').click(); page.wait_for_load_state('load')
   visible=page.locator('a').filter(has_text='Zo leer je dit').evaluate_all('(xs)=>xs.filter(x=>x.textContent.trim()==="Zo leer je dit").map(x=>({href:x.getAttribute("href"),visible:!!(x.getBoundingClientRect().width&&x.getBoundingClientRect().height),role:x.getAttribute("role")}))')
   row['metingen'].append({'breedte':width,'leerdoelen':keys,'strategieen':strategies,'links':links,'sessies':sessions,'leeromgeving_scrollWidth':overflow,'terug':back,'labknoppen':visible,'js':errors,'ontbreekt':sorted(set(missing)),'extern':sorted(set(external))})
   ctx.close()
  results.append(row); print(lab['id'], 'klaar',flush=True)
 b.close()
server.shutdown()
(ROOT/'overdracht/controle-leeromgeving/browserresultaten.json').write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n')
