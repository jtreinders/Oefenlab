#!/usr/bin/env python3
"""Oefentoetsen via lokale HTTP. Python + Playwright + Chromium zijn alleen testtools.
Gebruik --browser voor een afwijkende Chromium en --url voor een bestaande server.
"""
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
parser.add_argument('--url')
parser.add_argument('--artifacts', default='/tmp/toetslab-vlakke-figuren')
args = parser.parse_args()
artifacts = Path(args.artifacts)
artifacts.mkdir(parents=True, exist_ok=True)

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

server = None
if args.url:
    base = args.url.rstrip('/')
else:
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT/'site')))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}'
url = base + '/toetslab/toetslab.html'
errors = []
results = []

def watch(p):
    p.on('pageerror', lambda err: errors.append(str(err)))
    p.on('console', lambda msg: errors.append(msg.text) if msg.type in ('error', 'warning') else None)
    p.on('response', lambda r: errors.append(f'{r.status} {r.url}') if r.status >= 400 else None)
    p.on('request', lambda r: errors.append('Extern '+r.url) if not r.url.startswith((base+'/', 'data:', 'blob:', 'about:')) else None)

def activate(p, selector, touch=False):
    if touch:
        p.locator(selector).tap()
    else:
        p.locator(selector).focus()
        p.keyboard.press('Enter')

try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.browser, headless=True)
        for width in [390, 768, 1280, 1920]:
            context = browser.new_context(viewport={'width': width, 'height': 960}, has_touch=width<=768, locale='nl-NL', reduced_motion='reduce')
            p = context.new_page()
            watch(p)
            p.goto(url+'?toets=vlakke-figuren')
            # Werkelijke filterbediening en uitsluitend de gekozen vragen.
            activate(p, '#tjaar [data-v="2"]', width<=768)
            activate(p, '#tmoeilijk [data-v="1"]', width<=768)
            activate(p, '#go', width<=768)
            assert p.evaluate('CUR.qs.every(q=>q.jaren.includes(2)&&q.moeilijkheid===1)')
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
            # Iedere nieuwe familie op iedere breedte, met echte SVG-layout.
            p.evaluate("""()=>{const b=TOETSLAB.banken.find(b=>b.id==='vlakke-figuren');startToets(b,{niv:'vmbo-gt',jaar:0,mode:'oefen',n:0,soort:'alle',lds:b.leerdoelen.map(l=>l.id)});} """)
            count = p.evaluate('CUR.qs.length')
            assert count == 36
            for i in range(count):
                p.evaluate('(i)=>{CUR.i=i;renderQ()}', i)
                r = p.evaluate("""()=>{
                  const q=CUR.qs[CUR.i],svg=document.querySelector('.meetfig'),box=svg.viewBox.baseVal;
                  const labels=[...svg.querySelectorAll('text')].map(t=>t.getBBox());
                  return {id:q.id,overflow:document.documentElement.scrollWidth>innerWidth+1,
                    clipped:labels.some(r=>r.x<box.x||r.y<box.y||r.x+r.width>box.x+box.width||r.y+r.height>box.y+box.height),
                    snapshot:JSON.stringify([q.seed,q.geometrie,q.fig])};
                }""")
                assert not r['overflow'], (width, r)
                assert not r['clipped'], (width, r)
                if r['id'] in ['vf-o06', 'vf-s01', 'vf-o08', 'vf-v01'] and width in [390, 1280]:
                    p.screenshot(path=str(artifacts/f'{r["id"]}-{width}.png'), full_page=True)
                p.evaluate("""()=>{const q=CUR.qs[CUR.i];let v;
                  switch(q.type){case 'mc':v=q.a;break;case 'mm':v=q.a.slice();break;
                    case 'jo':v=Object.fromEntries(q.rij.map((r,i)=>[i,r[1]?'juist':'onjuist']));break;
                    case 'getal':v=String(q.a).replace('.',',');break;
                    case 'bereken':v={f:q.formule[0].slice(),in:Object.fromEntries(Object.entries(q.vars).map(([k,v])=>[k,String(v)])),a:String(q.a),e:q.eenheid};break;
                    case 'open':v='Mijn uitleg';break;}
                  CUR.ans[CUR.i]=v;check();
                  if(q.type==='open'){document.querySelectorAll('[data-pp]').forEach(c=>c.checked=true);document.querySelector('#oke-'+CUR.i).click();}
                  if(CUR.res[CUR.i].pt!==q.p)throw Error(q.id+': score');
                }""")
                assert p.evaluate('JSON.stringify([CUR.qs[CUR.i].seed,CUR.qs[CUR.i].geometrie,CUR.qs[CUR.i].fig])') == r['snapshot']
            p.evaluate('finish()')
            assert p.evaluate('totals().pt===totals().mx')
            assert p.evaluate("loadJ('toetslab-hist-vlakke-figuren',[]).length") == 1
            p.reload()
            assert p.locator('#wis').is_visible()
            # Toetsmodus: eenheden, tegelinvoer, teruggaan en zelfbeoordeling.
            p.evaluate("""()=>{const b=TOETSLAB.banken.find(b=>b.id==='vlakke-figuren');startToets(b,{niv:'vmbo-gt',jaar:3,mode:'toets',n:10,soort:'alle',lds:b.leerdoelen.map(l=>l.id)});
              CUR.qs=['vf-m01','vf-o03','vf-h08'].map(id=>prepare(TOETSLAB.genereer(b.vragen.find(q=>q.id===id),2026)));CUR.i=0;renderQ();}""")
            snapshot = p.evaluate('JSON.stringify(CUR.qs.map(q=>[q.seed,q.fig,q.geometrie]))')
            answer = p.evaluate('String(CUR.qs[0].a*10)+" mm"')
            p.locator('#gin').fill(answer)
            activate(p, '#next', width<=768)
            formula = p.evaluate('CUR.qs[1].formule[0]')
            for token in formula:
                selector = p.locator('[data-ft]').filter(has_text=__import__('re').compile('^'+__import__('re').escape(token)+'$'))
                if width<=768:
                    selector.tap()
                else:
                    selector.focus()
                    p.keyboard.press('Enter')
            vals = p.evaluate('CUR.qs[1].vars')
            for k, val in vals.items():
                p.locator(f'[data-iv="{k}"]').fill(str(val))
            p.locator('#ba').fill(p.evaluate('String(CUR.qs[1].a/10000).replace(".",",")'))
            p.locator('#be').select_option(label='m²')
            activate(p, '#next', width<=768)
            assert p.locator('#fb').inner_text() == ''
            assert p.locator('#chk').count() == 0
            activate(p, '#prev', width<=768)
            assert p.locator('#be').input_value() == 'm²'
            activate(p, '#prev', width<=768)
            assert p.locator('#gin').input_value() == answer
            activate(p, '#next', width<=768)
            activate(p, '#next', width<=768)
            p.locator('#oin').fill('Evenwijdige zijden garanderen geen spiegelas. Bij spiegelen vallen de helften niet samen.')
            assert p.evaluate('JSON.stringify(CUR.qs.map(q=>[q.seed,q.fig,q.geometrie]))') == snapshot
            activate(p, '#next', width<=768)
            assert p.evaluate('totals().openLeft')
            p.locator('[data-pp]').first.check()
            p.locator('[data-pp]').nth(1).check()
            activate(p, '[id^="oke-"]', width<=768)
            assert p.evaluate('totals().pt===totals().mx')
            assert p.evaluate("loadJ('toetslab-hist-vlakke-figuren',[]).length") == 2
            # Foutanalyse en gericht oefenen behouden niveau, jaar en moeilijkheid.
            p.evaluate("""()=>{const b=TOETSLAB.banken.find(b=>b.id==='vlakke-figuren');startToets(b,{niv:'vmbo-gt',jaar:3,moeilijkheid:2,mode:'toets',n:0,soort:'alle',lds:b.leerdoelen.map(l=>l.id)});
              CUR.qs.forEach((q,i)=>{CUR.ans[i]='onjuist';CUR.res[i]={pt:0};});finish();}""")
            assert p.locator('[data-oefen]').count() > 0
            attempts = p.evaluate("loadJ('toetslab-hist-vlakke-figuren',[]).length")
            activate(p, '[data-oefen="0"]', width<=768)
            assert p.evaluate('CUR.st.jaar===3&&CUR.st.moeilijkheid===2&&CUR.qs.every(q=>q.jaren.includes(3)&&q.moeilijkheid===2)')
            p.evaluate('CUR.qs.forEach((q,i)=>CUR.res[i]={pt:0});finish()')
            assert p.evaluate("loadJ('toetslab-hist-vlakke-figuren',[]).length") == attempts
            # Herhaalde grootheid r in π × r × r: één invoer werkt beide velden bij.
            p.evaluate("""()=>{const b=TOETSLAB.banken.find(b=>b.id==='vlakke-figuren');startToets(b,{niv:'vmbo-gt',mode:'oefen',n:10,soort:'alle',lds:['maten']});
              CUR.qs=[prepare(TOETSLAB.genereer(b.vragen.find(q=>q.id==='vf-o08'),12345))];CUR.i=0;renderQ();}""")
            for token in p.evaluate('CUR.qs[0].formule[0]'):
                p.locator('[data-ft]').filter(has_text=__import__('re').compile('^'+__import__('re').escape(token)+'$')).click()
            for k, val in p.evaluate('CUR.qs[0].vars').items():
                p.locator(f'[data-iv="{k}"]').first.fill(str(val))
            assert len(set(p.locator('[data-iv="r"]').evaluate_all('(els)=>els.map(e=>e.value)'))) == 1
            p.locator('#ba').fill(p.evaluate('String(CUR.qs[0].a).replace(".",",")'))
            p.locator('#be').select_option(label='cm²')
            activate(p, '#chk', width<=768)
            assert p.evaluate('CUR.res[0].pt') == 3
            results.append({'width':width,'families':count,'touch':width<=768,'result':'PASS'})
            context.close()
            print(f'PASS {width}px: 36 figuren/antwoorden, filters, toetsmodus, terugnavigatie, eenheden, geschiedenis en gericht oefenen', flush=True)
        # Bestaande banken: volledige weergave- en scoreketen, ieder niveau.
        p = browser.new_page(viewport={'width':390,'height':960})
        watch(p)
        p.goto(url)
        legacy = p.evaluate("""()=>{let count=0;for(const b of TOETSLAB.banken.filter(b=>!b.generatief))for(const niv of b.niveaus){
          startToets(b,{niv,mode:'toets',n:0,soort:'alle',lds:b.leerdoelen.map(l=>l.id)});
          CUR.qs.forEach((q,k)=>{CUR.i=k;renderQ();let v;
            switch(q.type){case 'mc':v=q.a;break;case 'mm':v=q.a.slice();break;case 'jo':v=Object.fromEntries(q.rij.map((r,i)=>[i,r[1]?'juist':'onjuist']));break;
              case 'woord':v=q.a[0];break;case 'getal':v=String(q.a);break;case 'koppel':v=Object.fromEntries(q.paren.map((p,i)=>[i,p[1]]));break;
              case 'volgorde':v=q.items.map((_,i)=>i);break;case 'bereken':v={f:q.formule[0].slice(),in:Object.fromEntries(Object.entries(q.vars).map(([k,v])=>[k,String(v)])),a:String(q.a),e:q.eenheid};break;case 'open':v='antwoord';break;}
            CUR.ans[k]=v;if(q.type!=='open')CUR.res[k]=score(q,v);else CUR.res[k]={pt:q.p||1,self:true};
            if(CUR.res[k].pt!==maxP(q))throw Error(b.id+'/'+q.id);count++;
          });finish();if(totals().pt!==totals().mx)throw Error('Totaal '+b.id);
        }return count;}""")
        # De bestaande exacte formule-/naamcontrole blijft onderscheid maken.
        assert p.evaluate("""()=>{const b=TOETSLAB.banken.find(b=>b.id==='stoffen-en-deeltjes'),q=b.vragen.find(q=>q.id==='mo4');return score(q,'CO').pt===1&&score(q,'Co').pt===0;}""")
        p.close()
        context = browser.new_context()
        context.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}})")
        p = context.new_page()
        watch(p)
        p.goto(url+'?toets=vlakke-figuren')
        p.locator('#go').click()
        assert p.locator('#inv').is_visible()
        p.evaluate('CUR.qs.forEach((q,i)=>CUR.res[i]={pt:0});finish()')
        assert p.locator('#tot').is_visible()
        context.close()
        browser.close()
    assert not errors, errors
    summary = {'basis':'b4b9ed6','viewports':results,'legacy_questions_by_level':legacy,'errors':errors,'physical_touch_test':False}
    (artifacts/'resultaten.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n')
    print(f'PASS {legacy} bestaande vragen per niveau; exacte controles; geblokkeerde opslag; geen JavaScript-fouten, 404 of externe verzoeken.')
finally:
    if server:
        server.shutdown()
        server.server_close()
