#!/usr/bin/env python3
"""Gerichte fase-1-regressies. Vereist Playwright en Chromium; geen site-afhankelijkheid.
Gebruik: python bronnen/krachten/tests/browser.py (vanuit repositoryroot).
"""
import functools
import http.server
import json
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[3]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args): pass
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{server.server_port}'
URL = BASE + '/natuurkunde/krachten/krachten-tekenen.html'

def state(p): return p.evaluate('({...KT.P})')
# De niveauknoppen (#niveaus) zijn sinds het leerpad verborgen; start een ronde zoals de Start-knop in het leerpad.
def niv(p,n): p.evaluate('n=>KT.start(n)',n)
def prepare(p):
    p.evaluate('Object.assign(KT.P,{x:600,y:280,hoek:0,mm:30});KT.teken()')
def coords(p, x, y):
    return p.locator('#veld').evaluate('(el,p)=>{const q=new DOMPoint(...p).matrixTransform(el.getScreenCTM());return {x:q.x,y:q.y}}', [x,y])
def visible_point(p,x,y):
    q=coords(p,x,y)
    p.locator('#tekenvenster').evaluate('(el,x)=>{const b=el.getBoundingClientRect();el.scrollLeft+=x-b.left-b.width/2}',q['x'])
    q=coords(p,x,y)
    p.evaluate('(y)=>window.scrollBy(0,y-innerHeight/2)',q['y'])
    return coords(p,x,y)
def center(p, selector):
    p.locator(selector).scroll_into_view_if_needed()
    b=p.locator(selector).bounding_box()
    return {'x':b['x']+b['width']/2,'y':b['y']+b['height']/2}
def gesture(p, start, end, touch, cancel=False):
    if touch:
        c=p.context.new_cdp_session(p)
        c.send('Input.dispatchTouchEvent', {'type':'touchStart','touchPoints':[start]})
        for i in range(1,9):
            q={k:start[k]+(end[k]-start[k])*i/8 for k in ('x','y')}
            c.send('Input.dispatchTouchEvent', {'type':'touchMove','touchPoints':[q]});p.wait_for_timeout(25)
        c.send('Input.dispatchTouchEvent', {'type':'touchCancel' if cancel else 'touchEnd','touchPoints':[]})
        c.detach()
    else:
        p.mouse.move(**start);p.mouse.down();p.mouse.move(**end,steps=8);p.mouse.up()
    p.wait_for_timeout(100)

def regression(p):
    # All existing tasks at all levels: valid, wrong position, angle, length; one-time score.
    for level in range(1,6):
        for task in range(12):
            niv(p,level)  # elke opgave in een verse ronde, zodat de ronde niet halverwege eindigt
            p.evaluate('(i)=>KT.toon(i)', task)
            if level==5:
                p.locator('#inLengte').fill('0');p.locator('#inKracht').fill('0');p.locator('#controleer').click()
                assert not p.evaluate('KT.S.klaar')
                t=p.evaluate('({l:KT.S.taak.mm/10,f:KT.S.taak.F})')
                p.locator('#inLengte').fill(str(t['l']));p.locator('#inKracht').fill(str(t['f']))
            else:
                for bad in ('position','angle','length'):
                    p.evaluate('''bad=>{const t=KT.S.taak;Object.assign(KT.P,{x:t.punt.x,y:t.punt.y,hoek:t.hoek,mm:t.mm});
                    if(bad==='position')KT.P.x+=40;if(bad==='angle')KT.P.hoek+=20;if(bad==='length')KT.P.mm+=5;KT.teken();KT.controleer()}''',bad)
                    assert not p.evaluate('KT.S.klaar'), (level,task,bad)
                p.evaluate('const t=KT.S.taak;Object.assign(KT.P,{x:t.punt.x,y:t.punt.y,hoek:t.hoek,mm:t.mm});KT.teken()')
            p.locator('#controleer').click()
            assert p.evaluate('KT.S.klaar'), (level,task)
            score=p.evaluate('KT.S.gemaakt');p.evaluate('KT.controleer()');assert p.evaluate('KT.S.gemaakt')==score
        # In een ronde staat na een goed antwoord Volgende in plaats van Opnieuw (leerpad).
        p.locator('#volgende').click();assert not p.evaluate('KT.S.klaar')
    # Hint/solution and retry remain available.
    niv(p,4);p.evaluate('KT.toon(0)');prepare(p);p.locator('#controleer').click()
    assert 'Nog niet goed' in p.locator('#feedback').inner_text()
    p.locator('#toon').click();assert p.evaluate('KT.S.klaar');p.locator('#volgende').click()
    assert not p.evaluate('KT.S.klaar')
    # Free mode, all scenes, density already affects displacement.
    p.locator('#tab-vrij').click()
    for i in range(8): p.locator('#vrijScene').select_option(str(i))
    before=p.evaluate('KT.boat()')
    p.locator('#bootRho').fill('800');p.locator('#bootRho').dispatch_event('input')
    after=p.evaluate('KT.boat()');assert after['draft']>before['draft'] and after['volume']>before['volume']
    p.locator('#bootMassa').fill('1000');p.locator('#bootMassa').dispatch_event('input')
    assert p.evaluate('KT.boat().mass')==1000
    p.locator('[data-view="3d"]').click();p.wait_for_function('OefenlabRuimte.el.dataset.ready==="true"')
    assert p.evaluate('OefenlabRuimte.current.g.userData.rho')==800
    p.locator('[data-camera="left"]').click();p.locator('[data-view="2d"]').click()
    # Original hand-driven demonstration, all steps, original animation clock.
    p.locator('#tab-uitleg').click();p.locator('#doevoor').click()
    for _ in range(15):
        p.wait_for_function('!KT.S.demo || !KT.S.demo.bezig', timeout=20000)
        if not p.evaluate('!!KT.S.demo'): break
        p.locator('#doevoor').click()
    assert not p.evaluate('!!KT.S.demo')
    assert 'Klaar' in p.locator('#feedback').inner_text()
    p.locator('#ander').click();assert not p.evaluate('KT.S.klaar')

with sync_playwright() as w:
    browser=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for width,height,touch in [(1280,900,False),(768,1024,True),(1024,768,True),(390,844,True),(844,390,True)]:
        context=browser.new_context(viewport={'width':width,'height':height},has_touch=touch,is_mobile=touch,locale='nl-NL',reduced_motion='reduce')
        p=context.new_page();errors=[];missing=[];external=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
        p.on('request',lambda r:external.append(r.url) if not r.url.startswith((BASE,'data:','blob:','about:')) else None)
        p.goto(URL);p.wait_for_function('window.KT && window.OefenlabRuimte');p.evaluate('document.fonts.ready');p.wait_for_timeout(400);niv(p,1)
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,'overflow')
        prepare(p)
        assert p.locator('#grijpers,#beginGrip,#puntGrip,#pRing').count()==0
        # Actual browser hit testing, pointercapture and touch gestures, no synthetic move handlers.
        start=center(p,'#pHit');before=state(p);scroll=p.evaluate('scrollY')
        gesture(p,start,{'x':start['x']+30,'y':start['y']+20},touch)
        after=state(p);assert after['x']>before['x']+20 and after['y']>before['y']+10,(width,'begin',before,after)
        assert after['mm']==before['mm'] and after['hoek']==before['hoek']
        assert p.evaluate('scrollY')==scroll
        start=center(p,'#pKopHit');before=state(p)
        gesture(p,start,{'x':start['x']+40,'y':start['y']-25},touch)
        after=state(p);assert after['mm']>before['mm'] and after['hoek']!=before['hoek'],(width,'punt',before,after)
        assert after['x']==before['x'] and after['y']==before['y']
        if touch:
            start=center(p,'#pHit')
            gesture(p,start,{'x':start['x']+15,'y':start['y']-10},True,cancel=True)
            before=state(p);start=center(p,'#pHit')
            gesture(p,start,{'x':start['x']+20,'y':start['y']},True)
            assert state(p)['x']>before['x']+5,(width,'restart after cancel')
        # Off-centre grab without movement must not jump.
        start=center(p,'#pKopHit');start['x']+=8;before=state(p)
        gesture(p,start,start,touch);assert state(p)==before
        # Fine buttons do not snap to hidden answers; one independent step.
        before=state(p);p.locator('[data-fijn="langer"]').click();p.locator('[data-fijn="linksom"]').click();p.locator('[data-fijn="rechts"]').click()
        after=state(p);assert after['mm']==before['mm']+1 and after['hoek']==(before['hoek']+1)%360 and after['x']==before['x']+1
        # Keyboard movement and tip control, focus visible.
        prepare(p);p.locator('#pHit').focus();p.keyboard.press('ArrowRight');assert state(p)['x']==601
        p.locator('#pKopHit').focus();p.keyboard.press('ArrowUp');assert state(p)['mm']==31
        p.keyboard.press('ArrowLeft');assert state(p)['hoek']==1
        assert p.locator('#pKopHit').evaluate('el=>el.matches(":focus-visible")')
        p.locator('#geoknop').click();assert p.locator('#veld').bounding_box()['width']>=1040
        p.locator('#fijnDoel').select_option('geo')
        p.locator('[data-fijn="rechtsom"]').click();assert p.evaluate('KT.G.r')==1
        p.locator('#geo').focus();p.keyboard.press('ArrowRight');p.keyboard.press('a');assert p.evaluate('KT.G.r')==0
        # Move using clear half-disc then rotate using a corner of the triangle.
        p.locator('#tekenvenster').evaluate('el=>el.scrollLeft=0')
        p.locator('#veld').scroll_into_view_if_needed()
        g=p.evaluate('({...KT.G})');start=visible_point(p,g['x'],g['y']+50)
        gesture(p,start,{'x':start['x']+25,'y':start['y']+15},touch)
        assert p.evaluate('KT.G.x')>g['x']+15,(width,'geo move')
        g=p.evaluate('({...KT.G})');start=visible_point(p,g['x'],g['y']+210)
        gesture(p,start,{'x':start['x']+30,'y':start['y']-20},touch)
        assert p.evaluate('KT.G.r')!=g['r'],(width,'geo rotate')
        p.locator('#lensknop').click();p.locator('#fijnDoel').select_option('lens')
        old=p.locator('#lens').get_attribute('transform');p.locator('[data-fijn="links"]').click();assert old!=p.locator('#lens').get_attribute('transform')
        start=center(p,'#lensHit');old=p.locator('#lens').get_attribute('transform')
        gesture(p,start,{'x':start['x']-30,'y':start['y']+20},touch)
        assert old!=p.locator('#lens').get_attribute('transform')
        p.locator('#lensHit').focus();old=p.locator('#lens').get_attribute('transform');p.keyboard.press('ArrowDown');assert old!=p.locator('#lens').get_attribute('transform')
        p.locator('#lensknop').click()
        if touch:
            # Native horizontal window pan and vertical page scroll on unused canvas.
            p.locator('#tekenvenster').evaluate('el=>el.scrollLeft=0');p.locator('#veld').scroll_into_view_if_needed()
            # Headless Chromium scrollt een losse scrollcontainer niet met CDP-touch (ook niet op oudere versies van de app).
            # Controleer daarom dat de app een touch op leeg canvas niet tegenhoudt en dat het venster horizontaal kan scrollen.
            for pt in [(100,80),(60,200),(300,60),(900,80),(500,500)]:
                start=visible_point(p,*pt)
                if p.evaluate('([x,y])=>document.elementFromPoint(x,y)?.id==="veld"',[start['x'],start['y']]):break
            vrij=p.evaluate('''([x,y])=>{const el=document.elementFromPoint(x,y),t=new Touch({identifier:1,target:el,clientX:x,clientY:y});
              const e=new TouchEvent('touchstart',{cancelable:true,bubbles:true,touches:[t],targetTouches:[t],changedTouches:[t]});el.dispatchEvent(e);
              return {veld:!!el.closest('#veld'),tegen:e.defaultPrevented,ta:getComputedStyle(el).touchAction}}''',[start['x'],start['y']])
            assert vrij['veld'] and not vrij['tegen'] and vrij['ta']!='none',(width,'horizontal pan',vrij)
            assert p.locator('#tekenvenster').evaluate('el=>getComputedStyle(el).overflowX!=="hidden"&&el.scrollWidth>el.clientWidth'),(width,'pan ruimte')
            p.locator('#werkTip').scroll_into_view_if_needed();y=p.evaluate('scrollY')
            b=p.locator('#werkTip').bounding_box();start={'x':b['x']+100,'y':b['y']+30}
            gesture(p,start,{'x':start['x'],'y':start['y']-100},True)
            assert p.evaluate('scrollY')>y,(width,'page scroll')
        niv(p,5);p.locator('#fijnDoel').select_option('pijl');assert p.locator('[data-fijn="langer"]').is_disabled()
        assert p.locator('#pKopHit').get_attribute('aria-disabled')=='true'
        niv(p,1);p.locator('#fijnDoel').select_option('pijl')
        assert p.locator('[data-fijn="langer"]').is_enabled()
        if touch:
            p.locator('#tab-vrij').click();p.locator('#vrijScene').select_option('7')
            p.locator('#bootMassa').scroll_into_view_if_needed();b=p.locator('#bootMassa').bounding_box()
            p.touchscreen.tap(b['x']+b['width']*.75,b['y']+b['height']/2)
            assert p.evaluate('KT.boat().mass')>1000
            p.locator('#bootRho').scroll_into_view_if_needed();b=p.locator('#bootRho').bounding_box()
            p.touchscreen.tap(b['x']+b['width']*.2,b['y']+b['height']/2)
            assert p.evaluate('KT.boat().rho')<1000
            p.locator('#tab-oefenen').click()
            # Na een tabwissel midden in een ronde blijft de tekening zichtbaar (fout gevonden bij #831).
            assert p.locator('#veld').is_visible() and 'leerpad-actief' not in p.evaluate('document.body.className'),(width,'tekening weg na tabwissel')
        if width==1280:
            # Losing capture and switching level during a drag both release the old operation.
            prepare(p);start=center(p,'#pHit');p.mouse.move(**start);p.mouse.down()
            p.locator('#pHit').evaluate('el=>{for(let id=1;id<10;id++)if(el.hasPointerCapture(id))el.releasePointerCapture(id)}')
            before=state(p);p.mouse.move(start['x']+40,start['y']+20);p.mouse.up();assert state(p)==before
            start=center(p,'#pHit');p.mouse.move(**start);p.mouse.down();niv(p,3)
            before=state(p);p.mouse.move(start['x']+40,start['y']+20);p.mouse.up();assert state(p)==before
            # Tabs support the standard keyboard order and Enter/Space still activate buttons.
            p.locator('#tab-oefenen').focus();p.keyboard.press('ArrowRight');assert p.locator('#tab-vrij').get_attribute('aria-selected')=='true'
            p.keyboard.press('Home');assert p.locator('#tab-vrij').get_attribute('aria-selected')=='true'
            p.keyboard.press('End');assert p.locator('#tab-oefenen').get_attribute('aria-selected')=='true'
            p.locator('#stop').click();p.locator('[data-start="1"]').focus();p.keyboard.press('Space');assert p.evaluate('KT.S.niveau')==1
            regression(p)
        assert not errors,(width,errors)
        assert not missing,(width,missing)
        assert not external,(width,external)
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,'final overflow')
        p.screenshot(path=f'/tmp/krachten-{width}x{height}.png',full_page=True)
        print(json.dumps({'viewport':[width,height],'touch':touch,'result':'geslaagd'},ensure_ascii=False),flush=True)
        context.close()
    browser.close()
server.shutdown()
