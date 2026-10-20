#!/usr/bin/env python3
"""Lokale HTTP + echte Chromium-events; geen leerlingcode-dependencies."""
import argparse
import functools
import http.server
import json
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[3]
a=argparse.ArgumentParser();a.add_argument('--browser',default='/usr/bin/chromium');a.add_argument('--artifacts',default='/tmp/toetslab-krachten');args=a.parse_args()
artifacts=Path(args.artifacts);artifacts.mkdir(parents=True,exist_ok=True)
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}';url=base+'/toetslab/toetslab.html?toets=krachten';errors=[];results=[]
def watch(p):
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('console',lambda m:errors.append(m.text) if m.type in ('error','warning') else None)
    p.on('response',lambda r:errors.append(f'{r.status} {r.url}') if r.status>=400 else None)
    p.on('request',lambda r:errors.append('Extern '+r.url) if not r.url.startswith((base+'/', 'data:', 'blob:', 'about:')) else None)
def activate(p,selector,touch=False):
    if touch:p.locator(selector).tap()
    else:p.locator(selector).focus();p.keyboard.press('Enter')
def choose(p,ids,mode='oefen'):
    p.evaluate('''({ids,mode})=>{const b=TOETSLAB.banken.find(b=>b.id==='krachten');startToets(b,{niv:'vmbo-gt',jaar:0,mode,n:0,soort:'alle',lds:b.leerdoelen.map(l=>l.id)});CUR.qs=ids.map(id=>prepare(TOETSLAB.genereer(b.vragen.find(q=>q.id==='kr-'+id),2026)));CUR.ans={};CUR.res={};CUR.i=0;renderQ();}''',{'ids':ids,'mode':mode})
def fill(p,selector,val):p.locator(selector).fill(str(val))
def fill_points(p,answer):
    for kind,point in answer.items():
        for i,v in enumerate(point):fill(p,f'#fy-{kind}{i}',str(round(v,6)))
def at(p,x,y):
    return p.locator('.fy-pan svg').evaluate('''(svg,[x,y])=>{const a=new DOMPoint(ToetslabKrachten.project.X(x),ToetslabKrachten.project.Y(y)).matrixTransform(svg.getScreenCTM()),r=svg.getBoundingClientRect();return {x:a.x-r.left,y:a.y-r.top};}''',[x,y])
def drag(p,selector,dx,dy):
    b=p.locator(selector).bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
    p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+dx,y+dy,steps=6);p.mouse.up()
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=args.browser,headless=True)
        for width in [390,768,1280,1920]:
            touch=width<=768;context=browser.new_context(viewport={'width':width,'height':1000},has_touch=touch,locale='nl-NL',reduced_motion='reduce');p=context.new_page();watch(p);p.goto(url)
            activate(p,'#tjaar [data-v="2"]',touch);activate(p,'#tmoeilijk [data-v="1"]',touch);activate(p,'#go',touch)
            assert p.evaluate('CUR.qs.every(q=>q.jaren.includes(2)&&q.moeilijkheid===1)')
            p.evaluate('''()=>{const b=TOETSLAB.banken.find(b=>b.id==='krachten');startToets(b,{niv:'vmbo-gt',mode:'oefen',n:0,soort:'alle',lds:b.leerdoelen.map(l=>l.id)});}''')
            assert p.evaluate('CUR.qs.length')==56
            for i in range(56):
                p.evaluate('(i)=>{CUR.i=i;renderQ()}',i)
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(width,p.evaluate('CUR.qs[CUR.i].id'))
                clipped=p.evaluate('''()=>[...document.querySelectorAll('.fy-plot,.fy-meter,.fy-schema')].flatMap(svg=>{const v=svg.viewBox.baseVal;return [...svg.querySelectorAll('text')].filter(t=>{const b=t.getBBox();return b.x<v.x-1||b.y<v.y-1||b.x+b.width>v.x+v.width+1||b.y+b.height>v.y+v.height+1;}).map(t=>t.textContent);})''')
                assert not clipped,(width,p.evaluate('CUR.qs[CUR.i].id'),clipped)
                if p.evaluate('CUR.qs[CUR.i].type') in ['kracht-pijl','kracht-punt']:
                    assert p.locator('#fy-mark').inner_html()==''
                    assert p.evaluate('CUR.ans[CUR.i]==null')
                    assert p.locator('#fy-pan .fy-model').count()==0
                    for h in (['#fy-begin','#fy-punt'] if p.evaluate('CUR.qs[CUR.i].type')=='kracht-pijl' else ['#fy-punt']):
                        box=p.locator(h).bounding_box();assert box['width']>=43.9 and box['height']>=43.9
                p.evaluate('''()=>{const q=CUR.qs[CUR.i];let v;switch(q.type){case 'mc':v=q.a;break;case 'fysica-getal':v=String(q.a);break;case 'fysica-velden':v={waarden:q.a.map(String)};break;case 'kracht-vector':v={componenten:q.a.map(String)};break;default:v=JSON.parse(JSON.stringify(q.a));}CUR.ans[CUR.i]=v;check();if(CUR.res[CUR.i].pt!==q.p)throw Error(q.id+' score');}''')
            p.evaluate('finish()');assert p.evaluate('totals().pt===totals().mx');assert p.evaluate("loadJ('toetslab-hist-krachten',[]).length")==1
            p.reload();assert p.locator('#wis').is_visible()
            # Echte muis/touch/coördinateninvoer, navigatie en uitgestelde toetsfeedback.
            choose(p,['p03','p05','s01','r07','c01'],'toets');activate(p,'#fy-begin',touch);assert p.evaluate('CUR.ans[0]===null||CUR.ans[0]===undefined');snapshot=p.evaluate('JSON.stringify(CUR.qs)')
            if touch:p.locator('.fy-pan svg').tap(position=at(p,3,3))
            else:p.locator('.fy-pan svg').click(position=at(p,3,3))
            assert p.evaluate("Math.abs(ToetslabKrachten.lees(CUR.ans[0].begin[0],'cm')-3)<1e-6"),p.evaluate("({a:CUR.ans[0],pan:document.querySelector('#fy-pan').scrollLeft})")
            # Werkelijke gekozen foute zin blijft staan, geen snap naar zwaartekracht.
            if touch:p.locator('.fy-pan svg').tap(position=at(p,6,8))
            else:p.locator('.fy-pan svg').click(position=at(p,6,8))
            assert p.evaluate("ToetslabKrachten.lees(CUR.ans[0].eind[1],'cm')===8")
            before=p.evaluate('JSON.stringify(CUR.ans[0])');activate(p,'#fy-undo',touch)
            assert p.evaluate('JSON.stringify(CUR.ans[0])')!=before
            activate(p,'#fy-reset',touch);assert p.evaluate('CUR.ans[0]===null')
            # Toetsenbordhandvat: translatie, draaiing en lengte, met undo.
            p.locator('#fy-begin').focus();p.keyboard.press('ArrowRight');assert p.evaluate("ToetslabKrachten.lees(CUR.ans[0].begin[0],'cm')===2.1")
            p.locator('#fy-punt').focus();p.keyboard.press('ArrowLeft');p.keyboard.press('ArrowUp')
            assert p.evaluate("Math.abs(ToetslabKrachten.afstand(CUR.ans[0].begin.map(ToetslabKrachten.n),CUR.ans[0].eind.map(ToetslabKrachten.n))-2.1)<.00001")
            # Muisslepen werkt op hetzelfde zichtbare handvat, ook in touchcontext.
            before=p.evaluate('JSON.stringify(CUR.ans[0])');drag(p,'#fy-begin',20,0);assert p.evaluate('JSON.stringify(CUR.ans[0])')!=before
            fill_points(p,p.evaluate('CUR.qs[0].a'));answer=p.evaluate('JSON.stringify(CUR.ans[0])')
            # Inzoomen en scrollen wijzigen geen modelantwoord of marge.
            p.locator('#fy-zoom').select_option('2');p.locator('#fy-pan').evaluate('(e)=>e.scrollLeft=60')
            assert p.evaluate('JSON.stringify(CUR.ans[0])')==answer
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
            p.locator('#fy-zoom').select_option('1')
            if width in [390,1280]:p.screenshot(path=str(artifacts/f'pijl-{width}.png'),full_page=True)
            activate(p,'#next',touch);fill_points(p,p.evaluate('CUR.qs[1].a'))
            activate(p,'#next',touch);fill(p,'#fy-getal',p.evaluate('String(CUR.qs[2].a/1000)+" kN"'))
            activate(p,'#next',touch)
            for i,v in enumerate(p.evaluate('CUR.qs[3].a')):fill(p,f'#fy-component{i}',v)
            activate(p,'#next',touch)
            for i,v in enumerate(p.evaluate('CUR.qs[4].a')):fill(p,f'#fy-veld{i}',round(v,6))
            assert p.locator('#fb').inner_text()=='';assert p.locator('#chk').count()==0
            for j in range(4):activate(p,'#prev',touch)
            assert p.evaluate('JSON.stringify(CUR.ans[0])')==answer
            assert p.evaluate('JSON.stringify(CUR.qs)')==snapshot
            for j in range(5):activate(p,'#next',touch)
            assert p.evaluate('totals().pt===totals().mx');assert p.evaluate("loadJ('toetslab-hist-krachten',[]).length")==2
            # Foute zin levert wél punten voor juist aangrijpingspunt en lengte.
            choose(p,['p03']);a=p.evaluate('CUR.qs[0].a');reverse={'begin':a['begin'],'eind':[2*x-y for x,y in zip(a['begin'],a['eind'])]};fill_points(p,reverse);activate(p,'#chk',touch)
            assert p.evaluate('CUR.res[0].pt')==2
            assert p.locator('#fy-getal').count()==0
            # Cancel, andere pointer, pen en focusverlies mogen niet blijven slepen.
            choose(p,['s04'],'toets');fill_points(p,p.evaluate('CUR.qs[0].a'))
            p.locator('#fy-begin').dispatch_event('pointerdown',{'pointerId':9,'pointerType':'pen','isPrimary':True,'button':0,'clientX':100,'clientY':100})
            before=p.evaluate('JSON.stringify(CUR.ans[0])')
            p.locator('#fy-begin').dispatch_event('pointermove',{'pointerId':10,'pointerType':'pen','isPrimary':False,'clientX':150,'clientY':100})
            assert p.evaluate('JSON.stringify(CUR.ans[0])')==before
            p.locator('#fy-begin').dispatch_event('pointercancel',{'pointerId':9,'pointerType':'pen'})
            p.locator('#fy-begin').dispatch_event('pointermove',{'pointerId':9,'pointerType':'pen','clientX':150,'clientY':100})
            assert p.evaluate('JSON.stringify(CUR.ans[0])')==before
            p.evaluate("window.dispatchEvent(new Event('blur'))")
            # Gericht oefenen houdt de gekozen leerjaar/moeilijkheidfilters vast.
            p.evaluate('''()=>{const b=TOETSLAB.banken.find(b=>b.id==='krachten');startToets(b,{niv:'vmbo-gt',jaar:3,moeilijkheid:2,mode:'toets',n:0,soort:'alle',lds:b.leerdoelen.map(l=>l.id)});CUR.qs.forEach((q,i)=>CUR.res[i]={pt:0});finish();}''')
            attempts=p.evaluate("loadJ('toetslab-hist-krachten',[]).length");activate(p,'[data-oefen="0"]',touch)
            assert p.evaluate('CUR.st.jaar===3&&CUR.st.moeilijkheid===2&&CUR.qs.every(q=>q.jaren.includes(3)&&q.moeilijkheid===2)')
            p.evaluate('CUR.qs.forEach((q,i)=>CUR.res[i]={pt:0});finish()');assert p.evaluate("loadJ('toetslab-hist-krachten',[]).length")==attempts
            context.close();results.append({'width':width,'families':56,'touch':touch,'result':'PASS'})
            print(f'PASS {width}px: 56 families, vijf invoertypen, pointer/keyboard/zoom, toetsmodus, bewaren, deelpunten en geschiedenis',flush=True)
        # Echte touchscreen-drag via Chromium touch events op het grote handvat.
        context=browser.new_context(viewport={'width':390,'height':1000},has_touch=True,is_mobile=True);p=context.new_page();watch(p);p.goto(url);choose(p,['s04'],'toets');cdp=context.new_cdp_session(p)
        p.locator('#fy-begin').scroll_into_view_if_needed();box=p.locator('#fy-begin').bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
        cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y,'id':1}]})
        cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+35,'y':y,'id':1}]})
        cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
        assert p.evaluate('CUR.ans[0]!==null');a=p.evaluate('JSON.stringify(CUR.ans[0])')
        # Na touchEnd geen achterblijvende capture; pen gebruikt dezelfde route.
        assert p.evaluate("!document.querySelector('#fy-begin').hasPointerCapture(1)")
        # Echte touchcancel met actieve pointer, gevolgd door genegeerde late events.
        p.evaluate("window.fyPointers=[];document.querySelector('#fy-begin').addEventListener('pointerdown',e=>fyPointers.push({id:e.pointerId,type:e.pointerType}))")
        box=p.locator('#fy-begin').bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
        cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y,'id':1}]})
        cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+10,'y':y,'id':1}]})
        pointer=p.evaluate('fyPointers.at(-1)');assert pointer['type']=='touch'
        cdp.send('Input.dispatchTouchEvent',{'type':'touchCancel','touchPoints':[]})
        old=p.evaluate('JSON.stringify(CUR.ans[0])')
        p.locator('#fy-begin').dispatch_event('pointermove',{'pointerId':pointer['id'],'pointerType':'touch','clientX':x+80,'clientY':y})
        assert p.evaluate('JSON.stringify(CUR.ans[0])')==old
        # Pen-events via Chrome, niet slechts een synthetische ongecapturede pointer.
        box=p.locator('#fy-begin').bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
        cdp.send('Input.dispatchMouseEvent',{'type':'mousePressed','x':x,'y':y,'button':'left','buttons':1,'pointerType':'pen'})
        pointer=p.evaluate('fyPointers.at(-1)');assert pointer['type']=='pen'
        p.locator('#fy-begin').dispatch_event('pointermove',{'pointerId':pointer['id']+100,'pointerType':'pen','clientX':x+80,'clientY':y})
        assert p.evaluate('JSON.stringify(CUR.ans[0])')==old
        cdp.send('Input.dispatchMouseEvent',{'type':'mouseMoved','x':x+10,'y':y,'button':'left','buttons':1,'pointerType':'pen'})
        assert p.evaluate('JSON.stringify(CUR.ans[0])')!=old
        p.evaluate("window.dispatchEvent(new Event('blur'))");old=p.evaluate('JSON.stringify(CUR.ans[0])')
        cdp.send('Input.dispatchMouseEvent',{'type':'mouseMoved','x':x+30,'y':y,'button':'left','buttons':1,'pointerType':'pen'})
        assert p.evaluate('JSON.stringify(CUR.ans[0])')==old
        cdp.send('Input.dispatchMouseEvent',{'type':'mouseReleased','x':x+30,'y':y,'button':'left','buttons':0,'pointerType':'pen'})
        # Vraagwissel tijdens een actieve capture ruimt de oude handlers op.
        box=p.locator('#fy-begin').bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
        cdp.send('Input.dispatchMouseEvent',{'type':'mousePressed','x':x,'y':y,'button':'left','buttons':1,'pointerType':'pen'})
        choose(p,['z01'],'toets')
        cdp.send('Input.dispatchMouseEvent',{'type':'mouseMoved','x':x+20,'y':y,'button':'left','buttons':1,'pointerType':'pen'})
        cdp.send('Input.dispatchMouseEvent',{'type':'mouseReleased','x':x+20,'y':y,'button':'left','buttons':0,'pointerType':'pen'})
        assert p.evaluate('CUR.ans[0]==null')
        context.close()
        context=browser.new_context();context.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}})")
        p=context.new_page();watch(p);p.goto(url);activate(p,'#go');assert p.locator('#inv').is_visible();p.evaluate('CUR.qs.forEach((q,i)=>CUR.res[i]={pt:0});finish()');assert p.locator('#tot').is_visible();context.close();browser.close()
    assert not errors,errors
    (artifacts/'resultaten.json').write_text(json.dumps({'viewports':results,'errors':errors,'touch_drag':'Chromium-emulatie','pen_drag':'Chromium-emulatie','physical_devices':False},ensure_ascii=False,indent=2)+'\n')
    print('PASS touch-/pen-drag, cancel, focusverlies, vraagwissel, tweede pointer en geblokkeerde opslag; geen consolefouten/404/externe verzoeken.',flush=True)
finally:server.shutdown();server.server_close()
