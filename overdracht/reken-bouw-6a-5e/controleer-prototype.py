#!/usr/bin/env python3
"""Controleer uitsluitend het losse ontwerpvoorbeeld; geen leerlingopslag.

Vanaf repositoryroot: python3 overdracht/reken-bouw-6a-5e/controleer-prototype.py
Vereist Python Playwright en /usr/bin/chromium (of ALBUM_BROWSER).
"""
import functools
import http.server
import json
import os
from pathlib import Path
import subprocess
import threading
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
FOLDER = Path(__file__).resolve().parent

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

source = """
import {levels,sets,rights} from './site/wiskunde/rekenhuis/progression-config.mjs';
import {multiplierBps,factorText} from './site/wiskunde/rekenhuis/permanent-bonus.mjs';
console.log(JSON.stringify({levels,sets:sets.map(s=>({...s,level:rights.get('set:'+s.id)})),factors:Array.from({length:11},(_,n)=>factorText(multiplierBps(n)))}));
"""
rules = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', source], cwd=ROOT, text=True))
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Handler, directory=str(ROOT)))
threading.Thread(target=server.serve_forever, daemon=True).start()
origin = f'http://127.0.0.1:{server.server_port}'
url = origin + '/overdracht/reken-bouw-6a-5e/prototype.html'

try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('ALBUM_BROWSER', '/usr/bin/chromium'))
        for width in (320, 390, 768, 1280):
            context = browser.new_context(viewport={'width': width, 'height': 900}, locale='nl-NL')
            # Iedere opslagpoging wordt geteld en afgewezen, in een lege geïsoleerde context.
            context.add_init_script("""window.storageTouches=0; for (const name of ['localStorage','sessionStorage','indexedDB']) Object.defineProperty(window,name,{get(){window.storageTouches++;throw new Error('Ontwerpvoorbeeld mag geen opslag openen');}});""")
            page = context.new_page()
            errors, bad_responses, external = [], [], []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('response', lambda r: bad_responses.append(r.url) if r.status >= 400 else None)
            page.on('request', lambda r: external.append(r.url) if not r.url.startswith((origin+'/', 'data:', 'blob:')) else None)
            page.goto(url, wait_until='networkidle')
            page.locator('#scenario').select_option('proof')
            assert page.locator('#level-title').inner_text() == 'Verzamellevel 8 van 20'
            assert page.locator('#xp-status').inner_text() == '✓ XP bereikt'
            assert '0 van 1' in page.locator('#proof-status').inner_text()
            assert page.locator('#xp-meter').evaluate('(e)=>e.value===e.max')
            # Vergelijk demonstratiedefinities met de echte, ongewijzigde regels.
            examples = page.evaluate('examples')
            for name, s in examples.items():
                level = rules['levels'][s['level']-1]
                assert s['xp'] >= level['xp'] and s['proofs'] >= level['proofs'], name
                assert s['factor'] == rules['factors'][s['count']], name
                assert s['nextXp'] == (None if s['level']==20 else rules['levels'][s['level']]['xp']), name
                eligible = [l['level'] for l in rules['levels'] if l['xp'] <= s['xp'] and l['proofs'] <= s['proofs']]
                assert max(eligible) == s['level'], name
            assert page.evaluate('reading.map(x=>x[0])') == next(s['ids'] for s in rules['sets'] if s['id']=='reading')
            assert page.evaluate('music.map(x=>x[0])') == next(s['ids'] for s in rules['sets'] if s['id']=='music')
            for scenario, s in examples.items():
                page.locator('#scenario').select_option(scenario)
                assert page.locator('#set-detail').is_hidden()
                page.locator('#open-set').focus()
                page.keyboard.press('Enter')
                assert page.locator('#detail-title').evaluate('(e)=>document.activeElement===e')
                assert page.locator('#set-detail').is_visible()
                assert page.locator('#items li').count() == (4 if s.get('future') else 5)
                assert page.locator('#stamp').evaluate('(e)=>!e.hidden') == s['awarded']
                assert page.locator('#items .owned').count() == len(s['owned'])
                if scenario == 'restored':
                    assert '3 van 5' in page.locator('#owned-label').inner_text()
                    assert page.locator('#factor').inner_text() == 'Muntbonus ×1,15'
                    assert 'bonus blijft' in page.locator('#set-note').inner_text()
                if scenario == 'waiting':
                    assert 'vanaf verzamellevel 4' in page.locator('#set-state').inner_text()
                    assert page.locator('#stamp').is_hidden()
                if s['level'] == 20:
                    assert page.locator('#xp-meter').is_hidden()
                    assert 'Hoogste' in page.locator('#xp-status').inner_text()
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width, scenario)
                page.locator('#close-set').focus()
                page.keyboard.press('Space')
                assert page.locator('#set-detail').is_hidden()
                assert page.locator('#open-set').evaluate('(e)=>document.activeElement===e')
            page.locator('summary').nth(1).focus()
            page.keyboard.press('Enter')
            assert page.locator('details').nth(1).get_attribute('open') is not None
            assert '59 munten en 30 XP' in page.locator('details').nth(1).inner_text()
            page.keyboard.press('Enter')
            # Ook het geopende detail herleest geen eigen voortgang na herladen.
            assert page.evaluate('storageTouches') == 0
            page.reload(wait_until='networkidle')
            assert page.locator('#scenario').input_value() == 'partial'
            assert page.evaluate('storageTouches') == 0
            if width in (390, 1280):
                page.locator('#scenario').select_option('proof' if width==1280 else 'restored')
                page.locator('#open-set').click()
                page.screenshot(path=str(FOLDER / f'prototype-{width}.png'), full_page=True)
            assert not errors, errors
            assert not bad_responses, bad_responses
            assert not external, external
            print(f'{width}px: 7 statussen, regels, toetsenbord/focus, uitleg, reflow, herladen en nul opslagtoegang: goed')
            context.close()
        browser.close()
finally:
    server.shutdown()
    server.server_close()
