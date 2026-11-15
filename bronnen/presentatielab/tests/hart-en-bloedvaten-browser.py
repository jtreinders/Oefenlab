#!/usr/bin/env python3
"""HTTP-acceptatie van Hart, bestaande Oppervlakte, leerhulp en toetsbank.
Chromium, vier breedtes; touch/pen zijn emulatie. Geen fysieke apparaten.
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
errors, counts = [], dict(slides=0, reveals=0, live=0, drags=0, questions=0)
ART = Path('/tmp/hart-presentatie'); ART.mkdir(exist_ok=True)
def watch(p):
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('console', lambda m: errors.append(m.type+': '+m.text) if m.type in ('error','warning') else None)
    p.on('response', lambda r: errors.append(f'{r.status}: {r.url}') if r.status>=400 else None)
    p.on('request', lambda r: errors.append('extern: '+r.url) if not r.url.startswith((BASE+'/', 'data:', 'blob:')) else None)
def overflow(p):
    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'), 'horizontale overloop: '+p.url

def heart(f):
    f.locator('#h-stap').wait_for(state='visible')
    phases=[]
    for _ in range(3):
        f.locator('#h-stap').click()
        phases.append(f.locator('#h-fase').inner_text().split(':')[0])
    assert len(set(phases))==3, phases
    before=f.locator('#h-speel').inner_text()
    f.locator('#h-speel').click(); assert f.locator('#h-speel').inner_text()!=before
    f.locator('#h-speel').click()
    f.locator('#h-bpm').fill('150'); assert f.locator('#h-bpmw').inner_text()=='150'
    f.locator('#h-namen').uncheck(); assert f.locator('.tk.hart.zonder-namen').count()
    f.locator('#h-namen').check()

def surface(p,f,fig,touch):
    vlak=['rechthoek','driehoek','par','trapezium','vlieger','lijst','cirkel','balk']
    ruimte=['balk','kubus','prisma','piramide','cilinder','kegel','bol']
    assert f.locator('#vkies').input_value()==str(vlak.index('balk' if fig in ruimte else fig))
    if fig in ruimte:
        assert f.locator('#vsoort').input_value()==fig
        for soort in ruimte:
            f.locator('#vsoort').select_option(soort)
            f.locator('[data-plus]').first.click()
            if soort!='bol':
                f.locator('[data-uit="1"]').click()
                assert f.locator('[data-uit="1"]').get_attribute('aria-pressed')=='true'
        return
    ident={'rechthoek':'R','cirkel':'S','driehoek':'C','par':'D','lijst':'K','trapezium':'D','vlieger':'M'}[fig]
    h=f.locator('.handle[data-id="'+ident+'"]')
    before=h.get_attribute('cx'),h.get_attribute('cy')
    h.focus(); h.press('ArrowRight' if fig!='lijst' else 'ArrowLeft')
    h=f.locator('.handle[data-id="'+ident+'"]')
    assert (h.get_attribute('cx'),h.get_attribute('cy'))!=before, 'toetsenbordpunt '+fig
    # Pointer met echte browsercoördinaten; mobiel met nagebootste aanraking.
    box=h.bounding_box(); x=box['x']+box['width']/2; y=box['y']+box['height']/2
    before=h.get_attribute('cx'),h.get_attribute('cy')
    svg=f.locator('svg').first
    scale=svg.evaluate('(s)=>s.getScreenCTM().a')
    dx,dy=(65*scale if fig=='lijst' else -65*scale),0
    if touch:
        cdp=p.context.new_cdp_session(p)
        cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
        cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+dx,'y':y+dy}]})
        cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
        cdp.detach()
    else:
        p.mouse.move(x,y); p.mouse.down(); p.mouse.move(x+dx,y+dy,steps=5); p.mouse.up()
    h=f.locator('.handle[data-id="'+ident+'"]')
    assert (h.get_attribute('cx'),h.get_attribute('cy'))!=before, 'slepen '+fig
    counts['drags']+=1

try:
  with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True)
    for width in [390,768,1280,1920]:
      c=browser.new_context(viewport={'width':width,'height':1000},has_touch=width<1000,locale='nl-NL',reduced_motion='reduce')
      p=c.new_page(); watch(p)
      p.goto(BASE+'/presentatielab/index.html')
      for id in ['hart-en-bloedvaten','oppervlakte']:
        assert p.locator('[data-open="'+id+'"]').is_visible()
      for deck,levels in [('hart-en-bloedvaten',['b','k','t','h']),('oppervlakte',[''])]:
        for level in levels:
          p.goto(BASE+'/presentatielab/index.html#'+deck)
          if level: p.locator('#kniv [data-v="'+level+'"]').click()
          p.locator('#start').click()
          if width>=1280:
            p.locator('#vol').click()
            p.wait_for_function('!!document.fullscreenElement')
            p.locator('#vol').click()
            p.wait_for_function('!document.fullscreenElement')
          total=int(p.locator('#teller').inner_text().split('/')[-1])
          for i in range(1,total+1):
            if i>1:
              p.evaluate('(hash)=>location.hash=hash',f'{deck}/{i}')
              p.wait_for_function('(i)=>document.querySelector("#teller").textContent.startsWith("Dia "+i+" / ")',arg=i)
            counts['slides']+=1; overflow(p)
            assert p.locator('#dia').inner_text().strip()
            for im in p.locator('#dia svg[role="img"]').all(): assert im.get_attribute('aria-label')
            if p.locator('#antw').count():
              assert p.locator('#antw').get_attribute('aria-expanded')=='false'
              p.locator('#antw').focus(); p.keyboard.press('Enter')
              assert p.locator('#antw').get_attribute('aria-expanded')=='true'
              p.locator('#antw').click(); assert p.locator('#antw').get_attribute('aria-expanded')=='false'
              p.locator('#dia').focus(); p.keyboard.press('ArrowRight')
              assert p.locator('#antw').get_attribute('aria-expanded')=='true'
              counts['reveals']+=1
            if p.locator('.live iframe').count():
              iframe=p.locator('.live iframe'); assert iframe.get_attribute('title')
              f=iframe.element_handle().content_frame(); f.wait_for_load_state('load')
              f.wait_for_function('document.readyState === "complete"')
              counts['live']+=1; overflow(f)
              if deck=='hart-en-bloedvaten':
                assert f.locator('#niveau [aria-pressed="true"]').get_attribute('data-niv')=={'b':'bb','k':'k','t':'tl','h':'tl'}[level]
                if 'deel=hart' in f.url: heart(f)
                if 'deel=afweer' in f.url:
                  f.locator('#a-ziek').click(); f.locator('#a-wacht').click(); f.locator('#a-ziek').click()
                  assert f.locator('#a-fb').inner_text().strip()
                if 'deel=kaart' in f.url:
                  f.locator('#k-modus [data-m="kleur"]').click(); f.locator('#k-kcontrole').click()
                  assert f.locator('#k-kfb').inner_text().strip()
                if 'deel=bloed' in f.url:
                  for mode in ['buis','wond','micro']: f.locator('#b-modus [data-b="'+mode+'"]').click()
              else:
                from urllib.parse import urlparse,parse_qs
                surface(p,f,parse_qs(urlparse(f.url).query)['fig'][0],width<1000)
            if width==390 and level=='b' and i==12: p.screenshot(path=str(ART/'hart-390.png'))
          assert p.locator('#volgende').is_disabled()
          if deck=='hart-en-bloedvaten': assert p.locator('#dia a[href*="toets=hart-en-bloedvaten"]').count()==1
          else: assert p.locator('#dia a[href*="oppervlaktelab"]').count()
          p.locator('#ov').click(); assert p.locator('#ov').get_attribute('aria-expanded')=='true'
          p.keyboard.press('Escape'); assert p.locator('#overzicht').is_hidden()
          p.locator('#stop').click()
      # De actuele oppervlakte-doelen moeten inhoudelijk bij de labuitleg aansluiten.
      doelen=p.evaluate("PRESENTATIELAB.reeksen.find(r=>r.id==='oppervlakte').leerdoelen.map(l=>[l.id,l.t])")
      p.goto(BASE+'/wiskunde/oppervlaktelab.html?tab=uitleg')
      tekst=p.locator('body').inner_text()
      andere_tekst={
        'rechthoek':'Je kunt de oppervlakte van een rechthoek berekenen, ook als je eerst eenheden moet omrekenen.',
        'stomp':'Je kunt dat ook als de hoogte buiten de driehoek ligt (stomphoekige driehoek).',
        'cilinder':'Je kunt de oppervlakte van een cilinder, een kegel en een bol berekenen.',
        'kegelbol':'Je kunt de oppervlakte van een cilinder, een kegel en een bol berekenen.',
        'gemengd':'Samengestelde figuur'}
      for id,doel in doelen: assert andere_tekst.get(id,doel) in tekst,doel
      print('presentaties',width,counts,flush=True)
      # Leerstrategie-ingang en vijf groepen; echte links openen de juiste inhoud.
      p.goto(BASE+'/biologie/bloedsomloop/bloedsomlooplab.html')
      assert p.locator('[role="tab"]').count()==3
      a=p.get_by_role('link',name='Zo leer je dit',exact=True)
      assert a.bounding_box()['height']>=44
      a.focus(); p.keyboard.press('Enter'); p.wait_for_url('**/leren/index.html?lab=bloedsomlooplab')
      p.locator('input[value="hart-en-bloedvaten:afweer"]').wait_for()
      assert p.locator('input[value^="hart-en-bloedvaten:"]').count()==5
      for ld in ['omloop','hart','bloed','transport','afweer']:
        p.goto(BASE+'/leren/index.html?lab=bloedsomlooplab')
        p.locator('#z-none').click()
        p.locator('input[value="hart-en-bloedvaten:'+ld+'"]').check()
        p.locator('#z-strat [data-s="inoefenen"]').click()
        uitleg=p.locator('#z-work a').get_attribute('href')
        assert 'tab=uitleg&onderwerp='+ld in uitleg
        p.locator('#z-stapklaar').click()
        oefenen=p.locator('#z-work a').get_attribute('href')
        assert oefenen.endswith('#oefen') and 'onderwerp='+ld in oefenen
        p.goto(BASE+'/'+uitleg.replace('../',''))
        assert p.locator('#tab-uitleg').get_attribute('aria-selected')=='true'
        assert p.locator('#u-onderwerpen [aria-pressed="true"]').inner_text().strip()
        p.goto(BASE+'/biologie/bloedsomloop/bloedsomlooplab.html?tab=uitleg&onderwerp='+ld+'#oefen')
        p.wait_for_function('document.querySelector("#tab-oefenen").getAttribute("aria-selected")==="true"')
        assert p.locator('#o-kies [aria-pressed="true"]').get_attribute('data-o')==ld
      # Werkelijk laden via de registratie en alle vragen renderen/nakijken.
      p.goto(BASE+'/toetslab/toetslab.html?toets=hart-en-bloedvaten')
      p.locator('#go').wait_for(); overflow(p)
      result=p.evaluate('''()=>{
        const b=TOETSLAB.banken.find(b=>b.id==='hart-en-bloedvaten'), out=[];
        for(const niv of b.niveaus){
          startToets(b,{niv,mode:'oefen',n:0,soort:'alle',lds:b.leerdoelen.map(l=>l.id)});
          const cover=new Set();
          for(let i=0;i<CUR.qs.length;i++){
            CUR.i=i;renderQ();const q=CUR.qs[i];cover.add(q.ld);
            if(q.fig&&!document.querySelector('.figwrap svg[role="img"][aria-label]'))throw Error(q.id+' figuur ontbreekt');
            let v,wrong;
            switch(q.type){
              case 'mc':v=q.a;wrong=(q.a+1)%q.opts.length;break;
              case 'mm':v=q.a.slice();wrong=[];break;
              case 'jo':v=Object.fromEntries(q.rij.map((r,i)=>[i,r[1]?'juist':'onjuist']));wrong={};break;
              case 'getal':v=String(q.a).replace('.',',');wrong='999999';break;
              case 'woord':v=q.a[0];wrong='onzin';break;
              case 'koppel':v=Object.fromEntries(q.paren.map((r,i)=>[i,r[1]]));wrong={};break;
              case 'volgorde':v=q.items.map((_,i)=>i);wrong=[];break;
              case 'open':
                if(!q.model||q.punten.reduce((s,x)=>s+x[1],0)!==(q.p||1))throw Error(q.id+' rubric');
                CUR.ans[i]='Mijn uitleg';renderOpenScore(q);continue;
              default:throw Error(q.type);
            }
            if(score(q,v).pt!==(q.p||1)||score(q,wrong).pt!==0)throw Error(niv+'/'+q.id+' score');
            CUR.ans[i]=v;CUR.res[i]=score(q,v);renderQ();
            if(document.documentElement.scrollWidth>innerWidth+1)throw Error(q.id+' overloop');
          }
          for(const l of b.leerdoelen)if(!cover.has(l.id))throw Error(niv+'/'+l.id+' ontbreekt');
          out.push([niv,CUR.qs.length]);
        }
        return out;
      }''')
      counts['questions']+=sum(x[1] for x in result)
      # Onafhankelijke antwoordvoorbeelden via echte invoer en centrale knop.
      def choose(qid, mode='oefen'):
        p.evaluate('''([qid,mode])=>{const b=TOETSLAB.banken.find(b=>b.id==='hart-en-bloedvaten');
          startToets(b,{niv:'vmbo-gt',mode,n:0,soort:'alle',lds:b.leerdoelen.map(l=>l.id)});
          CUR.qs=[prepare(b.vragen.find(q=>q.id===qid))];CUR.i=0;CUR.ans={};CUR.res={};renderQ();}''',[qid,mode])
      for answer,expected in [('19',0),('76',1)]:
        choose('h10');p.locator('#gin').fill(answer);p.locator('#gin').press('Enter')
        assert p.evaluate('CUR.res[0].pt')==expected
      choose('o5');p.get_by_role('button',name='de longslagader',exact=True).click();p.locator('#chk').click()
      assert p.evaluate('CUR.res[0].pt')==1
      choose('b4');p.locator('#win').fill('hemoglobine');p.locator('#chk').click()
      assert p.evaluate('CUR.res[0].pt')==1
      choose('h2');p.locator('#oin').fill('De linkerkamer pompt door het hele lichaam; dat kost meer kracht.')
      p.locator('#chk').click()
      for cb in p.locator('[data-pp]').all():cb.check()
      p.locator('#oke-0').click();assert p.evaluate('CUR.res[0].pt')==2
      choose('h10','toets');assert not p.locator('#chk').count()
      p.locator('#gin').fill('76');p.locator('#next').click();assert p.locator('#tot').count()
      print('bank',width,result,flush=True)
      c.close()
    # Opslag geblokkeerd: basisnavigatie en hart blijven werken.
    c=browser.new_context(reduced_motion='reduce')
    c.add_init_script("Storage.prototype.getItem=Storage.prototype.setItem=()=>{throw Error('test: opslag geblokkeerd')}")
    p=c.new_page(); watch(p)
    p.goto(BASE+'/presentatielab/index.html#hart-en-bloedvaten'); p.locator('#start').click(); p.locator('#volgende').click()
    p.goto(BASE+'/biologie/bloedsomloop/bloedsomlooplab.html?tab=vrij&deel=hart&niveau=bb'); heart(p)
    c.close()
    c=browser.new_context();p=c.new_page();watch(p)
    p.add_init_script("localStorage.setItem('bloedsomloop_u_ond','999')")
    p.goto(BASE+'/biologie/bloedsomloop/bloedsomlooplab.html?tab=uitleg&stap=2')
    assert p.locator('#tab-uitleg').get_attribute('aria-selected')=='true'
    assert p.locator('#u-titel').inner_text()
    p.goto(BASE+'/biologie/bloedsomloop/bloedsomlooplab.html?tab=uitleg&onderwerp=hart&stap=2')
    assert p.locator('#u-stapnr').inner_text().startswith('Stap 2 ')
    c.close(); browser.close()
  assert not errors, errors
  print('PASS',json.dumps(counts), 'geen console-/paginafouten, 404 of externe verzoeken')
finally:
  server.shutdown()
