#!/usr/bin/env python3
"""Amfolyten in Chromium: vier breedtes, alle weergaven, leerpad, opgaven, opslag, toetsenbord en animatie.
Antwoordcorrectheid zit in de modeltests; hier gaat het om de bediening. Optioneel CHROMIUM_EXECUTABLE en --beelden MAP."""
import os,sys
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import expect,sync_playwright
ROOT=Path(__file__).resolve().parents[2]
BEELDEN=Path(sys.argv[sys.argv.index('--beelden')+1]) if '--beelden' in sys.argv else None
class Stil(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
    def guess_type(self,path):return 'application/octet-stream' if path.endswith('.mjs') else super().guess_type(path)

def antwoord(page):
    q=page.evaluate('window.__amfolyten.vraag()')
    if q.get('voorstap') and page.locator('.step.actief [data-t]').count():page.locator(f"[data-t='{q['voorstap']['goed']}']").click()
    if q['soort']=='keuze':page.locator(f"[data-k='{q['goed']}']").click()
    else:page.locator('#lpIn').fill(f"{q['antwoord']:.6g}".replace('.',','));page.locator('#lpIn').press('Enter')
    expect(page.locator('#lpFb .fb.good')).to_be_visible();page.locator('#lpVerder').click()

def loop(page,base,breedte):
    past=lambda:page.evaluate('document.documentElement.scrollWidth')<=breedte
    foto=lambda naam:BEELDEN and page.screenshot(path=str(BEELDEN/f'{breedte}-{naam}.png'),full_page=True)
    page.goto(base,wait_until='networkidle')
    expect(page.get_by_role('tab',name='Vrij proberen',exact=True)).to_have_attribute('aria-selected','true')
    for stof in page.locator('#stelsel option').evaluate_all('o=>o.map(x=>x.value)'):
        page.locator('#stelsel').select_option(stof)
        for modus in ['verdeling','proton','voorspel','oplossing']:
            page.locator(f'[data-modus={modus}]').click();expect(page.locator('#beeld')).to_be_visible();assert past(),(stof,modus)
            if stof=='h2cit':foto('vrij-'+modus)
    page.locator('[data-modus=proton]').click();page.locator('#animPlay').click();page.wait_for_timeout(900);page.locator('#animPlay').click()
    stil=page.locator('#beeld').inner_html();page.wait_for_timeout(200);assert page.locator('#beeld').inner_html()==stil
    page.locator('#animPlay').click();expect(page.locator('#animPlay')).to_have_text('Opnieuw afspelen',timeout=8000)
    tab=page.get_by_role('tab',name='Vrij proberen',exact=True);tab.focus();page.keyboard.press('ArrowRight')
    expect(page.locator('#walk')).to_be_visible()
    for i in range(6):foto(f'uitleg-{i+1}');page.locator('#walkVolgende').click();assert past()
    expect(page.locator('#walkVolgende')).to_be_disabled()
    page.get_by_role('tab',name='Oefenen',exact=True).click();expect(page.locator('.path li')).to_have_count(8);foto('leerpad')
    for stap in ['herken','reacties','zuurbase','diagram','rekenen']:
        page.locator(f'[data-start={stap}]').click();foto('vraag-'+stap)
        for _ in range(6):assert past();antwoord(page)
        page.locator('#lpTerug').click()
    expect(page.locator('.path .mastered')).to_have_count(5)
    page.locator('[data-start=casussen]').click();page.locator('#oVoor').click();foto('casus');assert past();page.locator('#oStop').click()
    page.reload(wait_until='networkidle');expect(page.locator('.path .mastered')).to_have_count(5)
    expect(page.get_by_role('link',name='Terug naar Scheikunde')).to_be_visible()

def main():
    if BEELDEN:BEELDEN.mkdir(parents=True,exist_ok=True)
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Stil,directory=str(ROOT/'site')));Thread(target=server.serve_forever,daemon=True).start()
    kern=f'http://127.0.0.1:{server.server_port}';base=kern+'/scheikunde/amfolyten/'
    try:
        with sync_playwright() as p:
            exe=os.environ.get('CHROMIUM_EXECUTABLE');browser=p.chromium.launch(**({'executable_path':exe} if exe else {}))
            for breedte,hoogte in [(1280,800),(820,1180),(390,844),(320,700)]:
                page=browser.new_page(viewport={'width':breedte,'height':hoogte},locale='nl-NL');fouten=[]
                page.on('pageerror',lambda e:fouten.append(str(e)));page.on('console',lambda m:fouten.append(m.text) if m.type=='error' else None)
                page.on('request',lambda r:fouten.append('extern: '+r.url) if not r.url.startswith((kern,'data:','blob:')) else None)
                page.on('response',lambda r:fouten.append(f'{r.status} {r.url}') if r.status>=400 else None)
                loop(page,base,breedte);assert not fouten,fouten;page.close();print('OK',breedte)
            for script in ["Object.defineProperty(window,'localStorage',{get(){throw new DOMException('blocked','SecurityError')}})","for(const k of ['leerpad','opgaven','rekenen','casussen'])localStorage.setItem('amfolyten_'+k,'{ kapot')"]:
                page=browser.new_page();fouten=[];page.on('pageerror',lambda e:fouten.append(str(e)));page.add_init_script(script)
                page.goto(base+'#oefenen',wait_until='networkidle');page.locator('[data-start=herken]').click();antwoord(page);assert not fouten,fouten;page.close()
            browser.close()
    finally:server.shutdown();server.server_close()
    print('Amfolyten: vier breedtes, bediening, opslag en animatie geslaagd')
if __name__=='__main__':main()
