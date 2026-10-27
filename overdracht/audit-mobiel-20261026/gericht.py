"""Aanvullend bewijs voor concrete bevindingen, geen applicatiewijzigingen."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
O=Path(__file__).resolve().parent
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader']);page=b.new_page(viewport={'width':390,'height':844});out=[]
 def go(path):page.goto('http://127.0.0.1:8000/'+path);page.wait_for_timeout(400)
 def save(name):page.screenshot(path=str(O/(name+'.png')))
 go('index.html')
 for vak in ['wiskunde','natuurkunde','scheikunde','biologie','aardrijkskunde','engels']:
  page.locator('[data-filter-vak="'+vak+'"]').click();out.append({'state':'vak-'+vak,'hash':page.evaluate('location.hash'),'scroll':page.evaluate('document.documentElement.scrollWidth'),'focus':page.evaluate('document.activeElement.id')})
 page.locator('#reset-filters').click();out.append({'state':'reset','focus':page.evaluate('document.activeElement.id')})
 page.get_by_role('link',name='Open Reken & Bouw',exact=True).focus();out.append({'state':'rekenen-naam-focus','html':page.evaluate('document.activeElement.outerHTML'),'outline':page.evaluate('getComputedStyle(document.activeElement).outline')});save('homepage-naam-focus')
 go('scheikunde/meetlab.html');page.locator('#tab-uitleg').click();table=page.locator('#view > .tablewrap');out.append({'state':'meetlab-tabel','geometry':table.evaluate('(e)=>({width:e.clientWidth,scrollWidth:e.scrollWidth,height:e.clientHeight,scrollHeight:e.scrollHeight,tabIndex:e.tabIndex})')});save('meetlab-tabel')
 go('natuurkunde/schakelingenlab/schakelingenlab.html');out.append({'state':'schakelingen-tools','tools':page.locator('#toolbox .tool').evaluate_all('(es)=>es.slice(0,4).map(e=>({text:e.textContent,tag:e.tagName,role:e.getAttribute("role"),tabIndex:e.tabIndex}))')})
 page.locator('#tEnv').focus();page.keyboard.press('ArrowRight');out.append({'state':'schakelingen-range','value':page.locator('#tEnv').input_value(),'focusOutline':page.locator('#tEnv').evaluate('(e)=>getComputedStyle(e).outline')})
 go('aardrijkskunde/boerenlab-sahel.html');page.get_by_role('button',name='Begin',exact=True).click();page.locator('#knopUitleg').focus();page.keyboard.press('Enter');page.locator('#blad').evaluate('(e)=>e.scrollTop=0');save('boerenlab-hulp-boven');out.append({'state':'boerenlab-open','role':page.locator('#blad').get_attribute('role'),'labelledby':page.locator('#blad').get_attribute('aria-labelledby')});page.keyboard.press('Escape');out.append({'state':'boerenlab-escape','active':page.evaluate('document.activeElement.outerHTML.slice(0,160)'),'hidden':page.locator('#venster').is_hidden()})
 go('wiskunde/geodriehoek.html');page.locator('#o-answer').fill('0');page.locator('#o-check').click();save('geodriehoek-feedback');out.append({'state':'geodriehoek-feedback','live':page.locator('[aria-live]').all_text_contents()})
 go('scheikunde/buffers/index.html');page.locator('[data-tab="proberen"]').click();page.get_by_role('button',name='Berekening',exact=True).click();out.append({'state':'buffers-berekening','scroll':page.evaluate('document.documentElement.scrollWidth'),'text':page.locator('#live-formule').inner_text()});save('buffers-berekening')
 (O/'gericht.json').write_text(json.dumps(out,ensure_ascii=False,indent=2));b.close()
