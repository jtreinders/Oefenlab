#!/usr/bin/env python3
"""Niveau 6: browserregressies voor rekenen, tekenen, constructie, 0 N en demo's."""
import functools
import http.server
import json
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[3]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{server.server_port}'
URL=BASE+'/natuurkunde/krachten/krachten-tekenen.html'
def data(p): return p.evaluate('({punt:KT.S.taak.punt,schaal:KT.S.taak.schaal,som:KT.S.taak.som})')
def pupil(p):
    p.evaluate('const t=KT.S.taak;Object.assign(KT.P,{x:t.punt.x,y:t.punt.y,mm:Math.round(t.mm),hoek:t.hoek});KT.teken()')
    f=p.evaluate('KT.S.taak.F')
    p.locator('#somKracht').fill(str(f))
def point(p,q):
    return p.locator('#veld').evaluate('(el,q)=>{const p=new DOMPoint(q.x,q.y).matrixTransform(el.getScreenCTM());return {x:p.x,y:p.y}}',q)
def gesture(p,a,b,touch,cancel=False):
    a=point(p,a);b=point(p,b)
    assert 0<a['x']<p.viewport_size['width'] and 0<a['y']<p.viewport_size['height'],('start outside',a,p.viewport_size)
    assert 0<b['x']<p.viewport_size['width'] and 0<b['y']<p.viewport_size['height'],('end outside',b,p.viewport_size)
    if touch:
        c=p.context.new_cdp_session(p);c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[a]})
        for i in range(1,9):
            q={k:a[k]+(b[k]-a[k])*i/8 for k in ['x','y']}
            c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[q]});p.wait_for_timeout(25)
        c.send('Input.dispatchTouchEvent',{'type':'touchCancel' if cancel else 'touchEnd','touchPoints':[]});c.detach()
    else:
        p.mouse.move(**a);p.mouse.down();p.mouse.move(**b,steps=8);p.mouse.up()
    p.wait_for_timeout(80)
def keyboard_point(p,current,target):
    for axis in ['x','y']:
        n=round(target[axis])-round(current[axis]);key=('ArrowRight' if n>0 else 'ArrowLeft') if axis=='x' else ('ArrowDown' if n>0 else 'ArrowUp')
        for _ in range(abs(n)//10):p.keyboard.press('Shift+'+key)
        for _ in range(abs(n)%10):p.keyboard.press(key)
    p.keyboard.press('Enter')
    return {k:round(target[k]) for k in ['x','y']}
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for width,height,touch in [(1280,900,False),(768,1024,True),(1024,768,True),(390,844,True),(844,390,True)]:
        ctx=browser.new_context(viewport={'width':width,'height':height},is_mobile=touch,has_touch=touch,reduced_motion='reduce',locale='nl-NL')
        p=ctx.new_page();errors=[];missing=[];external=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
        p.on('request',lambda r:external.append(r.url) if not r.url.startswith((BASE,'data:','blob:','about:')) else None)
        p.goto(URL);p.wait_for_function('window.KT && window.OefenlabRuimte');p.evaluate('document.fonts.ready');p.wait_for_timeout(400)
        # De niveauknoppen zijn sinds het leerpad verborgen: start een ronde en wissel daarna van niveau zoals de knoppen deden.
        p.evaluate('KT.start(1)')
        original=p.evaluate('JSON.stringify(KT.S.taak)')
        p.evaluate('KT.niveau(6)');assert p.locator('#somTools').is_visible()
        assert not p.evaluate('KT.S.taak.som.schuin')
        pupil(p);p.locator('#controleer').click();assert p.evaluate('KT.S.klaar')
        score=p.evaluate('KT.S.gemaakt');p.evaluate('KT.controleer()');assert p.evaluate('KT.S.gemaakt')==score
        p.evaluate('KT.niveau(1)');assert p.evaluate('JSON.stringify(KT.S.taak)')==original
        assert p.locator('#somTools').is_hidden() and p.locator('#pijl').is_visible()
        p.evaluate('KT.niveau(6)');p.locator('#somSoort').select_option('lijn')
        # Same zin, opposite zin, then zero; grade all as separate actual exercises.
        for kind in [0,2,4]:
            t=data(p);assert t['som']['kind']==kind
            pupil(p)
            if t['som']['result']['zero']:
                p.locator('#controleer').click();assert not p.evaluate('KT.S.klaar')
                p.locator('#somNul').check();assert p.locator('#pijl').is_hidden()
                assert p.locator('[data-fijn="langer"]').is_disabled()
            p.locator('#controleer').click();assert p.evaluate('KT.S.klaar')
            p.locator('#volgende').click()
        p.locator('#somSoort').select_option('schuin');t=data(p);assert t['som']['schuin']
        assert p.locator('#pijl').is_visible() and p.locator('[data-fijn="langer"]').is_enabled()
        pupil(p);p.locator('#controleer').click();assert not p.evaluate('KT.S.klaar')
        assert 'hulplijnen kloppen nog niet' in p.locator('#feedback').inner_text()
        # Construct from the force tips to their vector sum using actual browser input.
        for v in t['som']['vectors']:
            p.locator('#somLijn').click()
            scroll=p.evaluate('scrollY')
            gesture(p,v['tip'],t['som']['result']['tip'],touch)
            assert p.evaluate('scrollY')==scroll
        assert p.evaluate('KT.optellen.linesGood(KT.S.taak)')
        p.locator('#somWis').click();assert len(data(p)['som']['lijnen'])==1
        p.locator('#somLijn').click();gesture(p,t['som']['vectors'][1]['tip'],t['som']['result']['tip'],touch)
        pupil(p);p.locator('#controleer').click();assert p.evaluate('KT.S.klaar')
        assert p.locator('#somLijn').is_disabled()
        # In een ronde staat na een goed antwoord Volgende in plaats van Opnieuw (leerpad).
        p.locator('#volgende').click();assert not p.evaluate('KT.S.klaar') and not data(p)['som']['lijnen']
        # Cancel a touch drag, draw again, and switch modes while construction is active.
        t=data(p)
        if touch:
            p.locator('#somLijn').click();gesture(p,t['som']['vectors'][0]['tip'],t['som']['result']['tip'],True,cancel=True)
            assert not data(p)['som']['lijnen']
            gesture(p,t['som']['vectors'][0]['tip'],t['som']['result']['tip'],True)
            assert len(data(p)['som']['lijnen'])==1
        p.locator('#somLijn').click();p.evaluate('KT.niveau(5)')
        assert p.locator('#somVang').is_hidden() and p.locator('#somHulp').inner_html()==''
        assert p.locator('#invoer').is_visible()
        p.evaluate('KT.niveau(6)');p.locator('#somSoort').select_option('schuin')
        if width in [1280,390]:
            t=data(p)
            for v in t['som']['vectors']:
                p.locator('#somLijn').click();current={**t['punt']}
                current=keyboard_point(p,current,v['tip'])
                keyboard_point(p,current,t['som']['result']['tip'])
            assert p.evaluate('KT.optellen.linesGood(KT.S.taak)')
            pupil(p);p.locator('#somKracht').focus();p.keyboard.press('Enter');assert p.evaluate('KT.S.klaar')
        # Existing free mode has no stale construction capture or hidden result controls.
        p.locator('#tab-vrij').click();assert p.locator('#somTools').is_hidden() and p.locator('#somHulp').inner_html()==''
        p.locator('#vrijScene').select_option('7');assert p.locator('#bootBediening').is_visible()
        p.locator('#tab-oefenen').click();assert p.evaluate('KT.S.niveau')==6
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        p.screenshot(path=f'/tmp/optellen-{width}x{height}.png',full_page=True)
        assert not errors,(width,errors)
        assert not missing,(width,missing)
        assert not external,(width,external)
        print(json.dumps({'viewport':[width,height],'touch':touch,'result':'geslaagd'}),flush=True)
        ctx.close()
    # Deep links and all eight guided exercises, including zero, with the actual clock.
    p=browser.new_page(reduced_motion='reduce');p.goto(URL+'#niveau6');p.wait_for_function('window.KT')
    assert p.evaluate('KT.S.niveau')==6
    p.clock.install()
    for mode in ['lijn','schuin']:
        p.locator('#somSoort').select_option(mode)
        for _ in range(5 if mode=='lijn' else 3):
            if p.evaluate('!KT.ronde()||KT.ronde().klaar'):  # een ronde telt 6 opgaven; start zo nodig een nieuwe
                p.evaluate('KT.start(6)');p.locator('#somSoort').select_option(mode)
            p.locator('#doevoor').click()
            # Local pause/resume uses the shared animation clock.
            p.locator('#afspelen').dispatch_event('click')
            p.clock.run_for(1000)
            if p.evaluate('OefenlabAnimatie.paused'):p.evaluate('OefenlabAnimatie.pause(false)')
            for step in range(25):
                p.clock.run_for(1000)
                if not p.evaluate('!!KT.S.demo'):break
                if not p.evaluate('KT.S.demo.bezig'):p.locator('#doevoor').click()
            assert p.evaluate('KT.S.klaar && !KT.S.demo')
            assert p.evaluate('KT.optellen.assess(KT.S.taak,KT.P,Number(document.querySelector("#somKracht").value.replace(",",".")),document.querySelector("#somNul").checked).every(c=>c[1])')
            p.locator('#volgende').click()
    p.locator('#tab-uitleg').click();assert p.evaluate('!!KT.S.taak.som')
    p.locator('#ander').click();assert p.evaluate('!!KT.S.taak.som')
    print('Dieplink, alle demonstraties en uitleg: geslaagd',flush=True)
    browser.close()
server.shutdown()
