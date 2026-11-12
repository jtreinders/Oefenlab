#!/usr/bin/env python3
"""Gerichte HTTP/browsercontrole voor de drie taalbanken. Geen fysieke apparaten."""
import argparse
import functools
import http.server
import json
import subprocess
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[3]
a = argparse.ArgumentParser()
a.add_argument('--browser', default='/usr/bin/chromium')
a.add_argument('--artifacts', default='/tmp/toetslab-talen')
args = a.parse_args()
artifacts = Path(args.artifacts)
artifacts.mkdir(parents=True, exist_ok=True)
reference = json.loads(subprocess.check_output(['node', '-e', 'process.stdout.write(JSON.stringify(require("./bronnen/toetslab/tests/talen-antwoorden.cjs")))'], cwd=root, text=True))
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(root/'site')))
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}'
url = base+'/toetslab/toetslab.html'
errors = []
def watch(p):
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('console', lambda m: errors.append(m.text) if m.type in ('error', 'warning') else None)
    p.on('response', lambda r: errors.append(f'{r.status} {r.url}') if r.status >= 400 else None)
    p.on('request', lambda r: errors.append(r.url) if not r.url.startswith((base+'/', 'data:', 'blob:')) else None)
def choose(p, bank, ids, mode='toets'):
    p.evaluate('''({bank,ids,mode})=>{const b=TOETSLAB.banken.find(b=>b.id===bank);startToets(b,{niv:'vmbo-gt',jaar:0,mode,n:0,soort:'alle',lds:b.leerdoelen.map(l=>l.id)});CUR.qs=ids.map(id=>prepare(b.vragen.find(q=>q.id===id)));CUR.i=0;CUR.ans={};CUR.res={};renderQ();}''', dict(bank=bank, ids=ids, mode=mode))
def activate(p, selector, touch):
    if touch:
        p.locator(selector).tap()
    else:
        p.locator(selector).focus()
        p.keyboard.press('Enter')
try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.browser, headless=True)
        for width in [390, 768, 1280, 1920]:
            touch = width <= 768
            context = browser.new_context(viewport={'width':width,'height':960},has_touch=touch,locale='nl-NL',reduced_motion='reduce')
            context.add_init_script('''let seed=20261112;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);''')
            p = context.new_page()
            watch(p)
            p.goto(url)
            for vak in ['nederlands', 'duits', 'frans']:
                activate(p, f'#fvak [data-v="{vak}"]', touch)
                assert p.locator('[data-open]').count() == 1
            for bank in reference:
                p.goto(url+'?toets='+bank)
                assert p.locator('#tjaar').count() == 1
                assert p.locator('#tmoeilijk').count() == 0
                for jaar in [1, 2]:
                    activate(p, f'#tjaar [data-v="{jaar}"]', touch)
                    activate(p, '#go', touch)
                    assert p.evaluate('CUR.qs.every(q=>q.jaren.includes(CUR.st.jaar))')
                    p.evaluate('renderToets(CUR.b.id)')
                p.evaluate('''()=>{saveJ('toetslab-hist-water',[{datum:'oud',pct:40,cijfer:4.6,niv:'vmbo-gt'}]);const b=TOETSLAB.banken.find(b=>b.id===new URLSearchParams(location.search).get('toets'));startToets(b,{niv:'vmbo-gt',jaar:0,mode:'toets',n:0,soort:'alle',lds:b.leerdoelen.map(l=>l.id)});CUR.qs=b.vragen.map(prepare);CUR.ans={};CUR.res={};}''')
                # Alle 40 referentie-antwoorden via de echte render-/scoreketen.
                p.evaluate('''refs=>{for(let i=0;i<CUR.qs.length;i++){
                  CUR.i=i;renderQ();const q=CUR.qs[i],r=refs[i];
                  if(document.documentElement.scrollWidth>innerWidth+1)throw Error(q.id+' overloop');
                  if(document.querySelector('#chk,.keuze.ok,.keuze.no')||document.querySelector('#fb').textContent.trim())throw Error('Feedback vooraf');
                  let v;if(q.type==='mc')v=q.opts.indexOf(r);else if(q.type==='koppel')v=Object.fromEntries(q.paren.map(([left],k)=>[k,r[left]]));else if(q.type==='volgorde')v=r.map((_,k)=>k);else v=r;
                  CUR.ans[i]=v;check();if(CUR.res[i].pt!==q.p)throw Error(q.id+' score');
                }finish();if(totals().pt!==totals().mx)throw Error('Totaal');}''', reference[bank])
                assert p.evaluate("loadJ('toetslab-hist-water',[])[0].datum") == 'oud'
                history = p.evaluate("JSON.stringify(loadJ('toetslab-hist-'+CUR.b.id,[]))")
                p.evaluate('finish();finish()')
                assert p.evaluate("JSON.stringify(loadJ('toetslab-hist-'+CUR.b.id,[]))") == history
                p.reload()
                assert p.locator('#wis').is_visible()
            # Werkelijke invoer, accentpalet, navigatie en vier typen.
            choose(p,'frans-onderbouw',['fr18','fr04','fr32','fr40'])
            p.locator('#win').fill('cole')
            p.locator('#win').evaluate('(el)=>el.setSelectionRange(0,0)')
            activate(p,'[data-teken="é"]',touch)
            assert p.locator('#win').input_value() == 'école'
            activate(p,'#next',touch)
            for i, val in enumerate(['ik','jij','wij']):
                p.locator(f'[data-k="{i}"]').select_option(label=val)
            activate(p,'#prev',touch)
            assert p.locator('#win').input_value() == 'école'
            activate(p,'#next',touch)
            assert p.locator('[data-k="0"]').input_value() == 'ik'
            activate(p,'#next',touch)
            # Zet de gegeven blokken met echte omhoogknoppen in de referentievolgorde.
            goal=reference['frans-onderbouw'][31]
            for dest, text in enumerate(goal):
                current=p.locator('.volg li > span:first-child').all_text_contents().index(text)
                while current > dest:
                    activate(p,f'[data-u="{current}"]',touch)
                    current -= 1
            activate(p,'#next',touch)
            p.locator('.keuze').filter(has_text=reference['frans-onderbouw'][39]).click()
            assert p.locator('#fb').inner_text() == ''
            activate(p,'#next',touch)
            assert p.evaluate('totals().pt===totals().mx')
            choose(p,'duits-onderbouw',['de17'],mode='oefen')
            p.locator('#win').fill('Frühstück')
            if width in [390,1280]:
                p.screenshot(path=str(artifacts/f'duits-{width}.png'),full_page=True)
            activate(p,'#chk',touch)
            assert p.evaluate('CUR.res[0].pt') == 1
            assert p.locator('#win').is_disabled()
            assert p.locator('[data-teken="ü"]').is_disabled()
            choose(p,'frans-onderbouw',['fr18'],mode='oefen')
            p.locator('#win').fill('ecole')
            activate(p,'#chk',touch)
            assert p.evaluate('CUR.res[0].pt') == 0
            assert 'école' in p.locator('#fb').inner_text()
            context.close()
            print(f'PASS {width}px: 120 vragen, vak/jaarfilters, vier typen, accenten, navigatie, historie, geen overloop.',flush=True)
        context=browser.new_context()
        context.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}})")
        p=context.new_page()
        watch(p)
        p.goto(url+'?toets=frans-onderbouw')
        choose(p,'frans-onderbouw',['fr18'])
        p.locator('#win').fill('test')
        p.evaluate('finish()')
        assert p.locator('#tot').is_visible()
        context.close()
        browser.close()
    assert not errors, errors
    print('PASS geblokkeerde opslag; geen consolefouten, 404 of externe verzoeken; touch is emulatie.')
finally:
    server.shutdown()
    server.server_close()
