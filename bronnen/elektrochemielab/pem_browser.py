"""Echte Chromium-acceptatie en screenshots; uitvoeren vanuit repositoryroot.
CHROMIUM_PATH wijst desgewenst naar een eigen Chromium-installatie.
"""
from pathlib import Path
import functools
import http.server
import json
import math
import os
import shutil
import threading
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[2]
ARTIFACTS = ROOT / 'bronnen/elektrochemielab/screenshots/pem'
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args): pass

def positions(page):
    return page.locator('#electronParticles circle').evaluate_all('(nodes)=>nodes.map(n=>[n.getAttribute("cx"),n.getAttribute("cy")])')

def main():
    ARTIFACTS.mkdir(parents=True, exist_ok=True)
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Handler, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    results = []
    try:
        with sync_playwright() as pw:
            executable = os.environ.get('CHROMIUM_PATH') or shutil.which('chromium')
            browser = pw.chromium.launch(**({'executable_path': executable} if executable else {}))
            try:
                for width in (1440, 768, 390):
                    context = browser.new_context(viewport={'width':width, 'height':1000 if width==1440 else 900})
                    page = context.new_page()
                    errors, missing, external = [], [], []
                    page.on('pageerror', lambda error:errors.append(str(error)))
                    page.on('response', lambda response:missing.append(response.url) if response.status>=400 else None)
                    page.on('request', lambda request:external.append(request.url) if not request.url.startswith(f'http://127.0.0.1:{server.server_port}/') else None)
                    page.goto(f'http://127.0.0.1:{server.server_port}/bronnen/elektrochemielab/energiebronnen-prototype.html')
                    page.wait_for_function('document.querySelector("#leftTitle").textContent.includes("−")')
                    page.evaluate('document.fonts.ready')
                    assert page.locator('#pemChallenge').is_hidden()
                    assert page.locator('#operation').is_disabled()
                    page.locator('#source').focus()
                    page.keyboard.press('Home')
                    page.keyboard.press('ArrowDown')
                    page.keyboard.press('Tab')
                    assert page.locator('#operation').evaluate('e=>e===document.activeElement')
                    page.keyboard.press('End')
                    assert page.locator('#leftTitle').text_content()=='Anode (+)'
                    assert page.locator('#rightTitle').text_content()=='Kathode (−)'
                    assert page.locator('#deviceLabel').text_content()=='VOEDING'
                    page.locator('#operation').select_option('discharge')
                    assert page.locator('#leftTitle').text_content()=='Anode (−)'
                    if width==1440: page.screenshot(path=str(ARTIFACTS/'desktop-accu.png'), full_page=True)
                    page.locator('#source').select_option('fuelCell')
                    assert page.locator('#operation').is_disabled()
                    assert page.locator('#pemChallenge').is_hidden()
                    page.locator('#animateParticles').focus()
                    assert page.locator('#animateParticles').evaluate('e=>getComputedStyle(e).outlineWidth')=='3px'
                    page.keyboard.press('Space')
                    before=positions(page)
                    page.wait_for_timeout(180)
                    assert positions(page)!=before, 'Elektronen bewegen niet'
                    page.locator('#animateParticles').click()
                    before=positions(page)
                    page.wait_for_timeout(100)
                    assert positions(page)==before, 'Pauze laat beweging door'
                    # Both wire and proton paths run left to right; feeds enter opposite sides.
                    directions=page.evaluate('''()=>Object.fromEntries(['electron','proton','hydrogen','oxygen','water'].map(n=>{let p=document.getElementById(n+'Path'),a=p.getPointAtLength(0),b=p.getPointAtLength(p.getTotalLength());return[n,b.x-a.x]}))''')
                    assert all(directions[k]>0 for k in ('electron','proton','hydrogen','water')) and directions['oxygen']<0
                    page.locator('#particleSpeed').select_option('2')
                    page.locator('#animateParticles').click()
                    page.wait_for_timeout(180)
                    if width in (1440,390):
                        page.evaluate('window.scrollTo(0,0)')
                        page.screenshot(path=str(ARTIFACTS/('desktop-pem-animatie.png' if width==1440 else 'mobiel-pem.png')), full_page=True)
                    page.locator('#resetParticles').click()
                    assert page.locator('#particleSpeed').input_value()=='1'
                    before=positions(page)
                    page.wait_for_timeout(100)
                    assert positions(page)==before
                    # Live reduced-motion change also stops an already running animation.
                    page.locator('#animateParticles').click()
                    page.emulate_media(reduced_motion='reduce')
                    expect(page.locator('#animateParticles')).to_be_disabled()
                    before=positions(page)
                    page.wait_for_timeout(100)
                    assert positions(page)==before
                    page.emulate_media(reduced_motion='no-preference')
                    # Native selects and roving tabs, including keyboard activation.
                    page.locator('[data-tab="uitleg"]').focus()
                    page.keyboard.press('Home')
                    assert page.locator('[data-tab="oefenen"]').get_attribute('aria-selected')=='true'
                    assert page.locator('#pemChallenge').is_visible()
                    assert page.locator('#pemExam').is_visible()
                    axe_path=os.environ.get('AXE_PATH')
                    if axe_path:
                        page.add_script_tag(path=axe_path)
                        violations=page.evaluate("async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})).violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))")
                        assert not violations, json.dumps(violations)

                    for raw in ('H2 -> 2 H+ + 2 e-', '2 H₂ → 4 H⁺ + 4 e⁻'):
                        page.locator('#pemFreeAnode').fill(raw)
                        page.locator('#pemFreeCathode').fill('O2 + 4 H+ + 4 e- -> 2 H2O')
                        page.locator('#pemFreeTotal').fill('2 H2 + O2 -> 2 H2O')
                        page.locator('#pemFreeForm button').click()
                        for name in ('Anode','Cathode','Total'):
                            assert page.locator('#pemFree'+name).get_attribute('aria-invalid')=='false'
                    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
                    for _ in range(3):
                        page.locator('input[name=pemPrediction][value="1"]').check()
                        page.locator('#pemQuestionForm button[type=submit]').click()
                        assert 'Controleer' in page.locator('#pemFeedback').inner_text()
                        page.locator('input[name=pemPrediction][value="0"]').check()
                        page.locator('#pemQuestionForm button[type=submit]').click()
                        assert 'Controleer' not in page.locator('#pemFeedback').inner_text()
                        page.locator('#pemNext').click()
                    page.locator('#pemAnode').select_option(index=1)
                    page.locator('#pemCathode').select_option(index=1)
                    page.locator('#pemTotal').select_option(index=2)
                    page.locator('#pemAssemblyForm button').click()
                    assert 'streep' in page.locator('#pemAssemblyFeedback').inner_text()
                    page.locator('#pemTotal').select_option(index=1)
                    page.locator('#pemAssemblyForm button').click()
                    assert 'Correct' in page.locator('#pemAssemblyFeedback').inner_text()
                    if width==1440: page.locator('#pemFreeForm').screenshot(path=str(ARTIFACTS/'oefenen-halfreacties.png'))
                    for raw, word in [('H2 -> 2 H+ + e-', 'lading'), ('H2 -> H+ + e-', 'atoom'), ('2 H+ + 2 e- -> H2', 'reactierichting'), ('H2 -> H2O','atoom')]:
                        page.locator('#pemFreeAnode').fill(raw)
                        page.locator('#pemFreeForm button').click()
                        assert page.locator('#pemFreeAnode').get_attribute('aria-invalid')=='true'
                        assert word in page.locator('#pemFreeAnodeFeedback').inner_text()
                    for key, raw in [('charge','9600'),('electrons','0,0995'),('hydrogen','0,100'),('energy','6,72')]:
                        page.locator('#exam-'+key).fill(raw)
                    page.locator('#pemExamForm button').click()
                    assert page.locator('#pemExamFeedback').inner_text().startswith('4 van 4')
                    if width==1440: page.locator('#pemExam').screenshot(path=str(ARTIFACTS/'oefenen-examenberekening.png'))
                    page.locator('#exam-charge').fill('9600 C')
                    page.locator('#pemExamForm button').click()
                    assert page.locator('#exam-charge').get_attribute('aria-invalid')=='true'
                    page.locator('[data-tab="vrij"]').click()
                    assert page.locator('#pemChallenge').is_hidden()
                    assert '2 H₂ + O₂' in page.locator('#freeReaction').inner_text()
                    page.locator('[data-tab="uitleg"]').click()
                    for _ in range(6): page.locator('#next').click()
                    assert page.locator('#next').is_disabled()
                    # Exercise sequence remains usable.
                    page.locator('[data-tab="oefenen"]').click()
                    for answer in (1,2,0,1,1):
                        page.locator(f'input[name="answer"][value="{answer}"]').check()
                        page.locator('#questionForm button[type="submit"]').click()
                        assert page.locator('#nextQuestion').is_enabled()
                        page.locator('#nextQuestion').click()
                    assert 'afgerond' in page.locator('#feedback').inner_text()
                    page.locator('#source').select_option('secondary')
                    assert page.locator('#pemChallenge').is_hidden()
                    assert page.locator('#pemExam').is_hidden()
                    assert not errors, errors
                    assert not missing, missing
                    assert not external, external
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'), f'Overflow {width}'
                    results.append({'width':width,'javascript_errors':errors,'http_errors':missing,'external_requests':external,'overflow':False,'acceptance':'passed'})
                    context.close()
                # Controlled frames verify the speed selector changes actual motion.
                timed=browser.new_page()
                timed.goto(f'http://127.0.0.1:{server.server_port}/bronnen/elektrochemielab/energiebronnen-prototype.html')
                timed.locator('#source').select_option('fuelCell')
                timed.evaluate("""()=>{let next=0;const callbacks=new Map();window.requestAnimationFrame=cb=>{callbacks.set(++next,cb);return next};window.cancelAnimationFrame=id=>callbacks.delete(id);window.stepAnimation=t=>{const current=[...callbacks.values()];callbacks.clear();current.forEach(cb=>cb(t))}}""")
                timed.locator('#animateParticles').click()
                timed.evaluate('stepAnimation(0)')
                previous=positions(timed)
                deltas=[]
                for i,speed in enumerate(['0.5','1','2']):
                    timed.locator('#particleSpeed').select_option(speed)
                    timed.evaluate('(t)=>stepAnimation(t)',(i+1)*32)
                    current=positions(timed)
                    deltas.append(math.dist([float(x) for x in previous[1]],[float(x) for x in current[1]]))
                    previous=current
                assert abs(deltas[1]/deltas[0]-2)<.02 and abs(deltas[2]/deltas[1]-2)<.02,deltas
                results.append({'speed_displacements_per_32ms':deltas,'axe': 'passed' if os.environ.get('AXE_PATH') else 'not run'})
                timed.close()
                blocked=browser.new_context(reduced_motion='reduce')
                blocked.add_init_script('Object.defineProperty(window,"localStorage",{get(){throw new Error("blocked")}})')
                page=blocked.new_page()
                page.goto(f'http://127.0.0.1:{server.server_port}/bronnen/elektrochemielab/energiebronnen-prototype.html')
                page.locator('#source').select_option('fuelCell')
                expect(page.locator('#animateParticles')).to_be_disabled()
                page.locator('[data-tab="vrij"]').click()
                assert page.locator('#vrij').is_visible()
                blocked.close()
                (ARTIFACTS/'acceptance-results.json').write_text(json.dumps(results,indent=2)+'\n')
                print('PEM browseracceptatie geslaagd: 1440, 768, 390 px; animatie, pauze, reset, live reduced motion, toetsenbord, werkvormen, reacties, berekeningen, opslagblokkade, netwerk en overflow.')
            finally: browser.close()
    finally:
        server.shutdown()
        server.server_close()

if __name__=='__main__': main()
