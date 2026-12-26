#!/usr/bin/env python3
"""Fase 2: 1000 opdrachten plus grens-, selectie-, feedback- en demoproeven.
Vanaf repositoryroot: python bronnen/krachten/tests/generator.py.
Vereist Playwright en /usr/bin/chromium; start een lokale HTTP-server.
"""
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
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    p=browser.new_page(viewport={'width':1280,'height':900},locale='nl-NL',reduced_motion='reduce')
    errors=[];missing=[];external=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
    p.on('request',lambda r:external.append(r.url) if not r.url.startswith((BASE,'data:','blob:','about:')) else None)
    p.add_init_script('let ktSeed=20261019;Math.random=()=>((ktSeed=(Math.imul(ktSeed,1664525)+1013904223)>>>0)/4294967296)')
    p.goto(BASE+'/natuurkunde/krachten/krachten-tekenen.html')
    p.wait_for_function('window.KT && window.OefenlabRuimte')
    # Seeded for reproducibility; other browser tests exercise normal Math.random.
    result=p.evaluate('''()=>{
      let seed=20261019;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
      const assert=(b,msg)=>{if(!b)throw Error(msg)},near=(a,b)=>Math.abs(a-b)<1e-8;
      const S=KT.S,P=KT.P,el=id=>document.getElementById(id);
      let count=0,rejected=0,accepted=0,nonWhole=0;const seen=new Set(),orient=new Set(),scales={},signatures={};
      assert(KT.bank.length===25,'25 varianten');assert([1,2,3,4,5].every(n=>el('niveau'+n)&&+el('niveau'+n).dataset.n===n),'bestaande vijf niveaus');
      function check(t,level,mutate,expected){
        S.klaar=false;S.demo=null;S.pogingen=0;
        Object.assign(P,{x:t.punt.x,y:t.punt.y,hoek:t.hoek,mm:t.mm});
        el('inLengte').value=String(t.mm/10).replace('.',',');el('inKracht').value=String(t.F).replace('.',',');
        mutate();const score=S.gemaakt;KT.controleer();
        assert(S.klaar===expected,JSON.stringify({id:t.id,level,expected,P,feedback:el('feedback').textContent}));
        if(expected){accepted++;assert(S.gemaakt===score+1,'score eenmaal');KT.controleer();assert(S.gemaakt===score+1,'niet dubbel');}
        else{rejected++;assert(S.gemaakt===score,'fout telt niet als gemaakt');}
      }
      for(let level=1;level<=5;level++){
        KT.niveau(level);  // de niveauknoppen zijn sinds het leerpad verborgen
        for(let i=0;i<KT.bank.length;i++)for(let n=0;n<8;n++){
          KT.toon(i);const t=S.taak;count++;seen.add(i);orient.add(t.hoek);
          [t.mm,t.schaal,t.F,t.m,t.punt.x,t.punt.y,t.hoek].forEach(v=>assert(Number.isFinite(v),'eindig'));
          assert(t.F>0&&t.schaal>0&&t.mm>=15&&t.mm<=50,'bereik');assert(Number.isInteger(t.mm),'mm geheel');
          assert(near(t.F,t.mm/10*t.schaal),'F = cm × schaal');if(t.soort!=='gegeven')assert(near(t.F,t.m*10),'g=10');
          if(t.massMin!=null)assert(t.m>=t.massMin&&t.m<=t.massMax,'realistische massa');
          const x=t.punt.x+Math.cos(t.hoek*Math.PI/180)*t.mm*3.2,y=t.punt.y-Math.sin(t.hoek*Math.PI/180)*t.mm*3.2;
          assert(x>=324&&x<=876&&y>=86&&y<=556,'pijl past');assert(t.mm<=70,'meetbaar');
          if(t.mm%10)nonWhole++;
          (scales[i]??=new Set()).add(t.schaal);(signatures[i]??=new Set()).add(t.mm+':'+t.schaal);
          if(t.hoek%90!==0)assert(t.werklijn.includes(String(Math.min(t.hoek%180,180-t.hoek%180))+'°'),'hoek werklijn');
          assert(t.puntHint&&t.werklijn&&t.richting&&t.tekst&&!/undefined|NaN/.test(t.tekst),'didactische velden');
          if(i===11){assert(t.label==='D','boot drukkingspunt');assert(near(t.punt.y,340+KT.boat(t.m).draft*50/3),'centroid onder water');}
          if(i===19)assert(t.label==='Z'&&t.punt.x===578&&t.punt.y===348,'kernzwaartepunt');
          if(i===20)assert(t.label==='D'&&t.punt.x===600&&t.punt.y===330,'bol drukkingspunt');
          if(i===16)assert(t.hoek===(t.punt.x===680?180:0),'hand duwt naar wagen');
          if(i===17)assert(Math.cos(t.hoek*Math.PI/180)*(t.punt.x-600)>0,'kabel trekt van auto af');
          if(i===18)assert((t.tekst.includes('schuift naar rechts')&&t.hoek===180)||(t.tekst.includes('schuift naar links')&&t.hoek===0),'wrijving remt');
          if(i===22)assert(t.evenReden==='daalt met constante snelheid'&&t.hoek===90,'lucht evenwicht');
          check(t,level,()=>{},true);
          assert(el('feedback').textContent.includes('Zin:')&&el('feedback').textContent.includes(t.puntHint),'uitwerking punt/richting/zin');
          if(level<5){
            const posTol=level<=2?6:14,lenTol=level===2||level===4?1:0;
            for(const mutate of [()=>P.x+=posTol+.1,()=>P.hoek+=12,()=>P.hoek+=180,()=>P.mm-=lenTol+2,()=>P.mm+=lenTol+2])check(t,level,mutate,false);
            check(t,level,()=>P.x+=posTol,true);check(t,level,()=>P.hoek+=4,true);
            check(t,level,()=>P.hoek+=4.01,false);
            check(t,level,()=>P.mm+=lenTol,true);check(t,level,()=>P.mm+=lenTol+.01,false);
          }else{
            for(const mutate of [()=>el('inLengte').value=t.mm/10-.2,()=>el('inLengte').value=t.mm/10+.2,()=>el('inKracht').value=t.F+t.schaal*.2,()=>el('inKracht').value=t.F-t.schaal*.2,()=>el('inLengte').value='NaN',()=>el('inKracht').value='Infinity',()=>el('inKracht').value='abc'+t.F])check(t,level,mutate,false);
            // Een eenheid achter het getal mag sinds het lezen met gedeeld/nakijken.js (audit Vakinhoud, #2270).
            check(t,level,()=>el('inKracht').value=String(t.F).replace('.',',')+' N',true);
            check(t,level,()=>el('inLengte').value=t.mm/10+.1,true);
            check(t,level,()=>el('inKracht').value=t.F+t.schaal*.1,true);
          }
        }
      }
      assert(count>=1000&&seen.size===25&&nonWhole>500,'dekking');
      // Independent expected force limits in N, from each context's stated model.
      const bounds=[[.15,2.5],[.15,2.25],[7.5,100],[7.5,100],[1.5,25],[1.5,22.5],[30,500],[30,250],[7.5,90],[7.5,100],[750,10000],[750,9000],[1.5,20],[1.5,20],[3,50],[3,50],[15,250],[75,1000],[7.5,100],[1.5,20],[1.5,20],[500,1080],[500,1200],[400,1000],[400,1000]];
      // Repeated generation with both extreme random choices exercises scale bounds.
      for(let i=0;i<25;i++){
        let min=Infinity,max=-Infinity;
        for(const r of [0,.999999]){Math.random=()=>r;for(let k=0;k<120;k++){
          const t=KT.maak(i);(scales[i]??=new Set()).add(t.schaal);
          assert(Number.isFinite(t.F),'rand geldig');min=Math.min(min,t.F);max=Math.max(max,t.F);assert(t.F>=bounds[i][0]-1e-8&&t.F<=bounds[i][1]+1e-8,'krachtbereik '+i);
        }}
        assert(near(min,bounds[i][0])&&near(max,bounds[i][1]),'schaalgrenzen bereikt '+i);assert(scales[i].size===3,'alle drie schalen '+i);assert(signatures[i].size>=10,'variatie '+i);
      }
      // Each round contains every variant once. Check round boundaries as well.
      Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
      S.volgorde=[];S.pos=0;KT.modus('oefenen',false);
      let prev=null,round=[],sameContext=0,sameFamily=0,consecutiveVertical=0,lastNumbers={};
      for(let n=0;n<250;n++){
        if(n)el('volgende').click();const t=S.taak,b=KT.bank[t.id];
        if(prev){assert(prev[0]!==b[0],'geen directe contextherhaling');if(prev[1]===b[1])sameFamily++;if(prev[2]==='v'&&b[2]==='v')consecutiveVertical++;}
        if(lastNumbers[t.id]){assert(lastNumbers[t.id].mm!==t.mm,'nieuwe lengte ronde');assert(!near(lastNumbers[t.id].F,t.F),'nieuwe kracht ronde');}
        lastNumbers[t.id]=t;round.push(t.id);prev=b;
        if(round.length===25){assert(new Set(round).size===25,'evenwichtige ronde');round=[];}
      }
      return {opgaven:count,goedeAntwoorden:accepted,fouteAntwoorden:rejected,nietGeheleCm:nonWhole,situaties:seen.size,hoeken:[...orient].sort((a,b)=>a-b),selectieProeven:250,zelfdeKrachtsoortNaElkaar:sameFamily,verticaleOpvolging:consecutiveVertical};
    }''')
    print(json.dumps(result,ensure_ascii=False),flush=True)
    # New scenes render in every level on desktop and phone. Inspect arrow endpoints in DOM.
    for width,height,touch in [(1280,900,False),(390,844,True)]:
        ctx=browser.new_context(viewport={'width':width,'height':height},has_touch=touch,is_mobile=touch,reduced_motion='reduce')
        page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(BASE+'/natuurkunde/krachten/krachten-tekenen.html');page.wait_for_function('window.KT')
        for level in range(1,6):
            page.evaluate('n=>KT.start(n)',level)
            for i in range(12,25):
                page.evaluate('(i)=>KT.toon(i)',i)
                assert page.locator('#scene').evaluate('el=>el.getBBox().width>0'),(width,level,i,page.evaluate('[KT.S.modus,KT.S.niveau,!!KT.S.taak,document.getElementById("scene").childElementCount]'))
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        # Keep a review image for each new context, with correct drawings on level 1.
        page.evaluate('KT.start(1)')
        for i in [12,14,16,17,18,19,20,21,22,23]:
            page.evaluate('i=>{KT.toon(i);const t=KT.S.taak;Object.assign(KT.P,{x:t.punt.x,y:t.punt.y,hoek:t.hoek,mm:t.mm});KT.teken()}',i)
            page.locator('#tekenvenster').evaluate('el=>el.scrollLeft=el.scrollWidth/2-el.clientWidth/2')
            page.locator('#beeld').screenshot(path=f'/tmp/krachten-fase2-{width}-{i}.png')
        ctx.close()
    # Exercise the actual demonstration of all new variants and the corrected boat.
    # Virtual browser time keeps the original animation clock, steps and pause behaviour.
    p.clock.install();p.locator('#tab-oefenen').click();p.evaluate('KT.start(4)')
    for i in range(11,25):
        p.evaluate('(i)=>KT.toon(i)',i);p.locator('#doevoor').click()
        for _ in range(15):
            p.clock.run_for(1000)
            if not p.evaluate('!!KT.S.demo'): break
            assert not p.evaluate('KT.S.demo.bezig')
            p.locator('#doevoor').click()
        assert p.evaluate('!KT.S.demo && KT.S.klaar'),i
        assert p.evaluate('Math.abs(KT.P.mm-KT.S.taak.mm)<1e-8'),i
        assert p.evaluate('Math.hypot(KT.P.x-KT.S.taak.punt.x,KT.P.y-KT.S.taak.punt.y)<1e-8'),i
    print('Alle nieuwe tekeningen en demonstraties: geslaagd',flush=True)
    assert not errors,errors
    assert not missing,missing
    assert not external,external
    browser.close()
server.shutdown()
