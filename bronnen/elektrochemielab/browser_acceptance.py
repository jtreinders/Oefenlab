"""Aanvullende echte browseracceptatie (naast browser_smoke.py).
Gebruik: python bronnen/elektrochemielab/browser_acceptance.py [--axe /pad/axe.min.js]
Chromium: Playwright-installatie of systeemchromium; override via CHROMIUM_PATH.
De --axe-optie gebruikt een lokaal bestand, nooit een CDN in de app.
"""
import argparse
import functools
import http.server
import itertools
import json
import math
import os
import shutil
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import APP_DIR, QuietHandler


def connect(page):
    page.locator('#leftReaction').select_option('oxidation')
    page.locator('#rightReaction').select_option('reduction')
    for name in ('wire', 'salt'):
        if page.locator('#' + name).get_attribute('aria-pressed') == 'false':
            page.locator('#' + name).click()


def positions(page):
    return page.evaluate('''() => [...document.querySelectorAll('#electrons circle, #ions circle')]
        .map(d=>[+d.getAttribute('cx'),+d.getAttribute('cy'),+d.getAttribute('opacity')])''')


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--axe', type=Path)
    args = parser.parse_args()
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(
        QuietHandler, directory=str(APP_DIR.parents[1])))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/bronnen/elektrochemielab/daniellcel-prototype.html'
    results = {'viewports': [], 'checks': [], 'axe': []}
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(headless=True, executable_path=
                os.environ.get('CHROMIUM_PATH') or shutil.which('chromium'))
            for width, height in [(1440, 1000), (768, 1024), (390, 844)]:
                context = browser.new_context(viewport={'width': width, 'height': height})
                page = context.new_page()
                errors, missing, external = [], [], []
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.on('response', lambda r: missing.append(r.url) if r.status >= 400 else None)
                page.on('request', lambda r: external.append(r.url) if not r.url.startswith(
                    (f'http://127.0.0.1:{server.server_port}/', 'data:', 'blob:')) else None)
                page.goto(url)
                page.evaluate('document.fonts.ready')
                assert page.evaluate('document.documentElement.scrollWidth === innerWidth')
                assert page.locator('#leftReaction').evaluate('e=>e.labels.length') == 1
                assert page.locator('#rightReaction').evaluate('e=>e.labels.length') == 1
                assert page.locator('svg[role=img]').get_attribute('aria-labelledby')
                # Every combination: missing/wrong/right reactions and missing connections.
                for left, right, wire, salt in itertools.product(
                        ['', 'oxidation', 'reduction'], ['', 'oxidation', 'reduction'], [False, True], [False, True]):
                    page.evaluate("""([left,right,wire,salt])=>{
                        for(const [id,value] of [['leftReaction',left],['rightReaction',right]]){
                            const select=document.getElementById(id);select.value=value;
                            select.dispatchEvent(new Event('change',{bubbles:true}));
                        }
                        for(const [id,value] of [['wire',wire],['salt',salt]]){
                            const button=document.getElementById(id);
                            if((button.getAttribute('aria-pressed')==='true')!==value)button.click();
                        }
                    }""", [left, right, wire, salt])
                    valid = left == 'oxidation' and right == 'reduction' and wire and salt
                    assert page.locator('#play').is_disabled() != valid
                    assert page.locator('#voltmeter').text_content() == ('1,10 V' if valid else '—')
                    assert page.locator('#meterReading').text_content() == ('1,10 V' if valid else '—')
                    if left == 'reduction' or right == 'oxidation':
                        assert '✗' in page.locator('#reactionFeedback').inner_text()
                    assert page.locator('#electrons').get_attribute('opacity') == ('1' if valid else '0')
                    assert page.locator('#ions').get_attribute('opacity') == ('1' if valid else '0')
                connect(page)
                if args.axe:
                    page.add_script_tag(path=str(args.axe))
                    axe = page.evaluate('''async()=>{const r=await axe.run(document, {runOnly:{type:'tag',
                      values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}});
                      return {violations:r.violations.map(v=>({id:v.id,impact:v.impact,
                        nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),passes:r.passes.length}}''')
                    results['axe'].append({'width': width, **axe})
                    assert not axe['violations'], json.dumps(axe, indent=2)
                page.locator('#play').click()
                assert page.locator('#play').evaluate('e=>e.scrollWidth<=e.clientWidth'), 'Clipped play label'
                before = positions(page)
                page.wait_for_timeout(160)
                assert before != positions(page), 'Particles must actually move'
                page.locator('#play').click()
                paused = positions(page)
                page.wait_for_timeout(120)
                assert positions(page) == paused
                page.locator('#play').click()
                page.locator('#wire').click()
                assert page.locator('#play').is_disabled()
                assert page.locator('#play').get_attribute('aria-pressed') == 'false'
                stopped = positions(page)
                page.wait_for_timeout(100)
                assert positions(page) == stopped
                # Mode changes preserve input and exercise progress.
                page.get_by_role('tab', name='Zelf rekenen').click()
                page.locator('#znElectrons').fill('1')
                page.locator('#cuElectrons').fill('2')
                page.get_by_role('button', name='Controleer halfreacties').click()
                assert 'Zink: correct.' not in page.locator('#halfFeedback').inner_text()
                page.locator('#znElectrons').fill('2')
                page.get_by_role('button', name='Controleer halfreacties').click()
                assert 'Zink: correct. Koper: correct.' in page.locator('#halfFeedback').inner_text()
                for name, value in [('oxidator','Cu2_Cu'), ('reductor','Zn2_Zn')]:
                    page.locator('#'+name).select_option(value)
                for name, value in [('potOx','0,34'),('potRed','-0,76'),('potCell','0,42')]:
                    page.locator('#'+name).fill(value)
                page.get_by_role('button', name='Controleer berekening').click()
                assert 'Alle vijf' not in page.locator('#voltageFeedback').inner_text()
                page.locator('#potCell').fill('1,10')
                page.get_by_role('button', name='Controleer berekening').click()
                assert 'Alle vijf' in page.locator('#voltageFeedback').inner_text()
                page.get_by_role('tab', name='Oefenen', exact=True).click()
                correct = [0, 1, 0, 1, 0, 1, 1]
                for i, answer in enumerate(correct):
                    page.locator('input[name=answer]').nth(answer).check()
                    page.get_by_role('button', name='Controleer', exact=True).click()
                    assert 'Goed:' in page.locator('#feedback').inner_text()
                    page.locator('#advance').click()
                assert 'voltooid' in page.locator('#feedback').inner_text()
                page.get_by_role('tab', name='Vrij proberen', exact=True).click()
                assert page.locator('#vrij').is_visible()
                page.get_by_role('tab', name='Zelf rekenen').click()
                assert page.locator('#potCell').input_value() == '1,10'
                page.get_by_role('tab', name='Oefenen', exact=True).click()
                assert 'voltooid' in page.locator('#feedback').inner_text()
                page.get_by_role('tab', name='Uitleg', exact=True).click()
                for _ in range(8):
                    page.locator('#next').click()
                assert page.locator('#next').is_disabled()
                assert 'Stap 9 van 9' in page.locator('#counter').inner_text()
                assert not errors and not missing and not external, (errors, missing, external)
                results['viewports'].append({'width': width, 'state_combinations': 36,
                    'console_errors': errors, 'missing_requests': missing, 'external_requests': external})
                context.close()
            results['checks'] += ['108 state combinations', 'pause/resume/disconnect',
                'all four modes', 'all seven practice questions', 'independent half-reaction and voltage validation',
                'worksheet and progress retained on mode change', 'nine explanation steps',
                'no overflow, missing resources, external requests or JavaScript errors']
            # Keyboard-only construction, native selects and buttons, roving tabs.
            page = browser.new_page()
            page.goto(url)
            page.locator('#leftReaction').focus()
            page.keyboard.press('Home'); page.keyboard.press('ArrowDown')
            page.keyboard.press('Tab')
            assert page.locator('#rightReaction').evaluate('e=>e===document.activeElement')
            page.keyboard.press('Home'); page.keyboard.press('ArrowDown')
            for name, key in [('wire','Enter'), ('salt','Space'), ('play','Enter')]:
                page.locator('#'+name).focus()
                page.keyboard.press(key)
            assert page.locator('#play').get_attribute('aria-pressed') == 'true'
            page.keyboard.press('Space')
            assert page.locator('#play').get_attribute('aria-pressed') == 'false'
            assert page.locator('#play').evaluate('e=>getComputedStyle(e).outlineWidth') == '3px'
            page.get_by_role('tab', name='Uitleg', exact=True).focus()
            page.keyboard.press('ArrowRight')
            assert page.get_by_role('tab', name='Oefenen', exact=True).get_attribute('aria-selected') == 'true'
            page.keyboard.press('End')
            assert page.get_by_role('tab', name='Zelf rekenen').get_attribute('aria-selected') == 'true'
            page.keyboard.press('Home')
            assert page.get_by_role('tab', name='Uitleg', exact=True).get_attribute('aria-selected') == 'true'
            page.locator('#reset').focus(); page.keyboard.press('Enter')
            assert page.locator('#leftReaction').input_value() == ''
            assert page.locator('#simulationSpeed').input_value() == '1'
            page.close()
            results['checks'].append('keyboard: selects, Enter, Space, Tab, arrow keys, Home/End, 3px focus')
            # Deterministic animation frames: validate speeds, direction and smooth wrapping.
            page = browser.new_page()
            page.goto(url)
            connect(page)
            page.evaluate('''() => {let next=0;const callbacks=new Map();
              window.requestAnimationFrame=cb=>{callbacks.set(++next,cb);return next};
              window.cancelAnimationFrame=id=>callbacks.delete(id);
              window.stepAnimation=t=>{const current=[...callbacks.values()];callbacks.clear();current.forEach(cb=>cb(t))}}
            ''')
            page.locator('#play').click()
            page.evaluate('stepAnimation(0)')
            previous = positions(page)
            elapsed = 0
            deltas = []
            for speed in ['0.5', '1', '2']:
                page.locator('#simulationSpeed').select_option(speed)
                elapsed += 32
                page.evaluate('(t)=>stepAnimation(t)', elapsed)
                current = positions(page)
                deltas.append(math.dist(previous[1][:2], current[1][:2]))
                previous = current
            assert abs(deltas[1]/deltas[0]-2) < .02, deltas
            assert abs(deltas[2]/deltas[1]-2) < .02, deltas
            # Follow many complete laps. Any large position jump must be invisible at both ends.
            lengths = page.evaluate('''() => ['electronTrack','chlorideTrack','potassiumTrack'].map(id=>document.getElementById(id).getTotalLength())''')
            start = page.evaluate('''() => ['electronTrack','chlorideTrack','potassiumTrack'].map(id=>{const p=document.getElementById(id);return [p.getPointAtLength(0).x,p.getPointAtLength(p.getTotalLength()).x]})''')
            assert start[0][0] < start[0][1] and start[1][0] > start[1][1] and start[2][0] < start[2][1]
            wraps = 0
            for _ in range(650):
                elapsed += 50
                page.evaluate('(t)=>stepAnimation(t)', elapsed)
                current = positions(page)
                for before, after in zip(previous, current):
                    if math.dist(before[:2], after[:2]) > 10:
                        assert before[2] < .34 and after[2] < .34, (before, after)
                        wraps += 1
                previous = current
            assert wraps >= 6
            results['checks'].append(f'deterministic speeds 0.5/1/2x, correct path directions, {wraps} faded wraps over 32.5s')
            results['animation'] = {'speed_step_distances': deltas, 'path_lengths': lengths, 'faded_wraps': wraps}
            page.close()
            # Live preference changes, initial preference, reset, restoration.
            context = browser.new_context(reduced_motion='reduce')
            page = context.new_page(); page.goto(url); connect(page)
            assert page.locator('#play').is_disabled()
            static = positions(page); page.wait_for_timeout(100)
            assert positions(page) == static
            page.emulate_media(reduced_motion='no-preference')
            page.locator('#play').click()
            page.emulate_media(reduced_motion='reduce')
            page.wait_for_function("document.getElementById('play').disabled")
            assert page.locator('#play').is_disabled()
            assert page.locator('#play').get_attribute('aria-pressed') == 'false'
            page.locator('#reset').click()
            assert page.locator('#play').inner_text() == 'Animatie uitgeschakeld'
            context.close()
            context = browser.new_context()
            context.add_init_script("Object.defineProperty(window, 'localStorage', {get(){throw new Error('Blocked storage')}})")
            page = context.new_page(); page.goto(url); connect(page)
            assert not page.locator('#play').is_disabled()
            assert page.get_by_role('navigation').get_by_role('link', name='Overzicht').is_visible()
            context.close()
            results['checks'] += ['initial and live reduced-motion changes; static particles', 'blocked localStorage; navigation works']
            browser.close()
    finally:
        server.shutdown(); server.server_close()
    output = APP_DIR / 'screenshots' / 'acceptance-results.json'
    output.write_text(json.dumps(results, indent=2) + '\n')
    print(json.dumps(results, indent=2))


if __name__ == '__main__':
    main()
