#!/usr/bin/env python3
"""Echte Toetslab-weergave en invoer via HTTP; geen npm of productdependencies."""
import argparse
import functools
import http.server
import json
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[3]
parser = argparse.ArgumentParser()
parser.add_argument('--browser', default='/usr/bin/chromium')
parser.add_argument('--artifacts', default='/tmp/toetslab-vergelijkingen')
args = parser.parse_args()
artifacts = Path(args.artifacts)
artifacts.mkdir(parents=True, exist_ok=True)
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}'
url = base+'/toetslab/toetslab.html?toets=vergelijkingen'
errors = []
results = []
def watch(p):
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('console', lambda m: errors.append(m.text) if m.type in ('error','warning') else None)
    p.on('response', lambda r: errors.append(f'{r.status} {r.url}') if r.status>=400 else None)
    p.on('request', lambda r: errors.append('Extern '+r.url) if not r.url.startswith((base+'/', 'data:', 'blob:', 'about:')) else None)
def activate(p, s, touch):
    if touch:
        p.locator(s).tap()
    else:
        p.locator(s).focus()
        p.keyboard.press('Enter')
def choose(p, ids, mode='oefen'):
    p.evaluate('''({ids,mode})=>{const b=TOETSLAB.banken.find(b=>b.id==='vergelijkingen');startToets(b,{niv:'vmbo-gt',jaar:0,mode,n:0,soort:'alle',lds:b.leerdoelen.map(l=>l.id)});CUR.qs=ids.map(id=>prepare(TOETSLAB.genereer(b.vragen.find(q=>q.id==='vg-'+id),2026)));CUR.ans={};CUR.res={};CUR.i=0;renderQ();}''', {'ids':ids,'mode':mode})
def fill(p, selector, value):
    p.locator(selector).fill(str(value))
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=args.browser,headless=True)
        for width in [390,768,1280,1920]:
            touch=width<=768
            context=browser.new_context(viewport={'width':width,'height':960},has_touch=touch,locale='nl-NL',reduced_motion='reduce')
            p=context.new_page();watch(p);p.goto(url)
            activate(p,'#tjaar [data-v="2"]',touch)
            activate(p,'#tmoeilijk [data-v="1"]',touch)
            activate(p,'#go',touch)
            assert p.evaluate('CUR.qs.every(q=>q.jaren.includes(2)&&q.moeilijkheid===1)')
            p.evaluate('''()=>{const b=TOETSLAB.banken.find(b=>b.id==='vergelijkingen');startToets(b,{niv:'vmbo-gt',mode:'oefen',n:0,soort:'alle',lds:b.leerdoelen.map(l=>l.id)});}''')
            assert p.evaluate('CUR.qs.length')==40
            for i in range(40):
                p.evaluate('(i)=>{CUR.i=i;renderQ()}',i)
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(width,p.evaluate('CUR.qs[CUR.i].id'))
                # Geen antwoordlijn in het lege tekenrooster. Tekst/assen passen in SVG.
                clipped=p.evaluate('''()=>[...document.querySelectorAll('.alg-plot')].flatMap(svg=>{const v=svg.viewBox.baseVal;return [...svg.querySelectorAll('text')].filter(t=>{const r=t.getBBox();return r.x<-1||r.y<-1||r.x+r.width>v.width+1||r.y+r.height>v.height+1;}).map(t=>({text:t.textContent,x:t.getBBox().x,y:t.getBBox().y}));})''')
                assert not clipped,(width,p.evaluate('CUR.qs[CUR.i].id'),clipped)
                if p.evaluate('CUR.qs[CUR.i].type')=='grafiek':
                    assert p.locator('#alg-plotvak circle').count()==0
                    assert p.locator('#alg-plotvak path[fill="none"]').count()==0
                p.evaluate(r'''()=>{const q=CUR.qs[CUR.i],A=ToetslabAlgebra;let v;switch(q.type){case 'mc':v=q.a;break;case 'volgorde':v=q.items.map((_,i)=>i);break;case 'getal-exact':v=q.a;break;case 'vergelijking-stappen':v={stappen:q.eersteModel||q.stappenModel.join('\n'),antwoord:q.a};break;case 'tabel':v={cellen:q.a};break;case 'grafiek':v={punten:q.a.map(([x,y])=>({x,y}))};break;case 'puntpaar':v={x:q.a[0],y:q.a[1]};break;case 'inklemmen':v=A.voorbeeldInterval(q);v.proeven=[v.onder,v.boven];break;}CUR.ans[CUR.i]=v;check();if(CUR.res[CUR.i].pt!==q.p)throw Error(q.id+' score');}''')
            p.evaluate('finish()')
            assert p.evaluate('totals().pt===totals().mx')
            assert p.evaluate("loadJ('toetslab-hist-vergelijkingen',[]).length")==1
            p.reload();assert p.locator('#wis').is_visible()
            # Alle zes nieuwe invoervormen: echte bediening, heen/terug en geen toetsfeedback.
            choose(p,['e05','b01','t02','g01','p01','k01'],'toets')
            snapshot=p.evaluate('JSON.stringify(CUR.qs)')
            exact=p.evaluate('CUR.qs[0].a');fill(p,'#alg-antwoord',exact)
            activate(p,'#next',touch)
            steps=p.evaluate(r'CUR.qs[1].stappenModel.join("\n")');fill(p,'#alg-stappen',steps);fill(p,'#alg-eind',p.evaluate('CUR.qs[1].a'))
            activate(p,'#next',touch)
            for i,val in enumerate(p.evaluate('CUR.qs[2].a')):fill(p,f'[data-cel="{i}"]',val)
            activate(p,'#next',touch)
            # Zelfgekozen foute punten blijven fout; muis/touch snapt alleen naar half rooster.
            for index,(x,y) in enumerate([(-2,5),(2,-5)]):
                pos=p.evaluate('''([x,y])=>{const g=CUR.qs[CUR.i].grenzen,r=document.querySelector('#alg-plotvak svg').getBoundingClientRect();return {x:(48+(x-g.x0)/(g.x1-g.x0)*370)/440*r.width,y:(284-(y-g.y0)/(g.y1-g.y0)*262)/330*r.height}}''',[x,y])
                if touch:p.locator('#alg-plotvak svg').tap(position=pos)
                else:p.locator('#alg-plotvak svg').click(position=pos)
                assert float(p.locator(f'#alg-x{index}').input_value().replace(',','.'))==x
                assert float(p.locator(f'#alg-y{index}').input_value().replace(',','.'))==y
            assert p.locator('#alg-plotvak circle').count()==2
            activate(p,'#alg-wis',touch)
            # Toetsenbord: (0,0) -> (0.5,0.5); Space plaatst tweede punt.
            p.locator('#alg-plotvak svg').focus();p.keyboard.press('ArrowRight');p.keyboard.press('ArrowUp');p.keyboard.press('Enter')
            assert p.locator('#alg-x0').input_value()=='0,5'
            assert p.locator('#alg-y0').input_value()=='0,5'
            p.keyboard.press('ArrowRight');p.keyboard.press('Space')
            assert p.locator('#alg-x1').input_value()=='1'
            # Handmatig invullen is een gelijkwaardige manier om de grafiek te tekenen.
            for i,(x,y) in enumerate(p.evaluate('CUR.qs[3].a')):
                fill(p,f'#alg-x{i}',x);fill(p,f'#alg-y{i}',y)
            if width in [390,1280]:p.screenshot(path=str(artifacts/f'grafiek-{width}.png'),full_page=True)
            activate(p,'#next',touch)
            fill(p,'#alg-snij-x',p.evaluate('CUR.qs[4].a[0]'));fill(p,'#alg-snij-y',p.evaluate('CUR.qs[4].a[1]'))
            activate(p,'#next',touch)
            interval=p.evaluate('ToetslabAlgebra.voorbeeldInterval(CUR.qs[5])')
            for key in ['onder','boven']:
                fill(p,'#alg-proef',interval[key]);activate(p,'#alg-voeg',touch)
            fill(p,'#alg-onder',interval['onder']);fill(p,'#alg-boven',interval['boven'])
            assert p.locator('#alg-proeftabel tr').count()==3
            assert p.locator('#fb').inner_text()==''
            assert p.locator('#chk').count()==0
            for j in range(5):activate(p,'#prev',touch)
            assert p.locator('#alg-antwoord').input_value()==exact
            activate(p,'#next',touch);assert p.locator('#alg-stappen').input_value()==steps
            for j in range(4):activate(p,'#next',touch)
            assert p.locator('#alg-proeftabel tr').count()==3
            assert p.locator('#alg-onder').input_value()==interval['onder']
            assert p.evaluate('JSON.stringify(CUR.qs)')==snapshot
            activate(p,'#next',touch)
            assert p.evaluate('totals().pt===totals().mx')
            assert p.evaluate("loadJ('toetslab-hist-vergelijkingen',[]).length")==2
            # Deelpunten en exacte eenheden via echte invoer.
            choose(p,['s05'])
            fill(p,'#alg-stappen',p.evaluate('CUR.qs[0].variabele+" = "+CUR.qs[0].a'))
            fill(p,'#alg-eind',p.evaluate('CUR.qs[0].a'));activate(p,'#chk',touch)
            assert p.evaluate('CUR.res[0].pt')==2
            choose(p,['c02']);fill(p,'#alg-antwoord',p.evaluate('ToetslabAlgebra.key(ToetslabAlgebra.div(ToetslabAlgebra.number(CUR.qs[0].a),ToetslabAlgebra.Q(60)))+" uur"'))
            activate(p,'#chk',touch);assert p.evaluate('CUR.res[0].pt')==1
            choose(p,['k02']);interval=p.evaluate('ToetslabAlgebra.voorbeeldInterval(CUR.qs[0])')
            fill(p,'#alg-onder',interval['onder']);fill(p,'#alg-boven',interval['boven']);activate(p,'#chk',touch)
            assert p.evaluate('CUR.res[0].pt')==2
            # Foutanalyse -> gericht oefenen houdt filters; geen extra historiepoging.
            p.evaluate('''()=>{const b=TOETSLAB.banken.find(b=>b.id==='vergelijkingen');startToets(b,{niv:'vmbo-gt',jaar:3,moeilijkheid:2,mode:'toets',n:0,soort:'alle',lds:b.leerdoelen.map(l=>l.id)});CUR.qs.forEach((q,i)=>CUR.res[i]={pt:0});finish();}''')
            attempts=p.evaluate("loadJ('toetslab-hist-vergelijkingen',[]).length")
            activate(p,'[data-oefen="0"]',touch)
            assert p.evaluate('CUR.st.jaar===3&&CUR.st.moeilijkheid===2&&CUR.qs.every(q=>q.jaren.includes(3)&&q.moeilijkheid===2)')
            p.evaluate('CUR.qs.forEach((q,i)=>CUR.res[i]={pt:0});finish()')
            assert p.evaluate("loadJ('toetslab-hist-vergelijkingen',[]).length")==attempts
            context.close();results.append({'width':width,'touch':touch,'families':40,'result':'PASS'})
            print(f'PASS {width}px: 40 families, zes invoertypen, grafiek/touch/toetsenbord, toetsmodus, bewaren, deelpunten en geschiedenis',flush=True)
        context=browser.new_context();context.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}})")
        p=context.new_page();watch(p);p.goto(url);activate(p,'#go',False)
        assert p.locator('#inv').is_visible()
        p.evaluate('CUR.qs.forEach((q,i)=>CUR.res[i]={pt:0});finish()')
        assert p.locator('#tot').is_visible();context.close();browser.close()
    assert not errors,errors
    (artifacts/'resultaten.json').write_text(json.dumps({'viewports':results,'errors':errors,'physical_touch_test':False},ensure_ascii=False,indent=2)+'\n')
    print('PASS geen consolefouten/404/externe verzoeken; geblokkeerde opslag.',flush=True)
finally:
    server.shutdown();server.server_close()
