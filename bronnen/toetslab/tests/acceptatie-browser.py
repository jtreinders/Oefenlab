#!/usr/bin/env python3
"""Gerichte aanvulling: oude opslag, toetsgeheimhouding en herhaald inleveren.
De bestaande vierbreedtesuites testen de uitgebreide muis/touch-bediening.
"""
import functools
import http.server
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[3]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(root/'site')))
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}'
errors = []
try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path='/usr/bin/chromium', headless=True)
        context = browser.new_context(viewport={'width':390, 'height':960})
        context.add_init_script('''let seed=20261111;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);''')
        p = context.new_page()
        p.on('pageerror', lambda e: errors.append(str(e)))
        p.on('console', lambda m: errors.append(m.text) if m.type=='error' else None)
        p.on('response', lambda r: errors.append(f'{r.status}: {r.url}') if r.status>=400 else None)
        p.on('request', lambda r: errors.append(r.url) if not r.url.startswith((base+'/', 'data:', 'blob:')) else None)
        p.goto(base+'/toetslab/toetslab.html')
        result = p.evaluate('''()=>{
          const old=[{datum:'20-10-2026',pct:37.5,cijfer:4.4,niv:'vmbo-gt',rt:{T1:[3,8]},tg:{algebra:2}}];
          let families=0;
          for(const id of ['vergelijkingen','krachten']){
            const key='toetslab-hist-'+id,b=TOETSLAB.banken.find(b=>b.id===id);
            saveJ(key,old);const other='toetslab-hist-water';saveJ(other,old);const untouched=localStorage.getItem(other);
            startToets(b,{niv:'vmbo-gt',mode:'toets',n:0,soort:'alle',lds:b.leerdoelen.map(l=>l.id)});
            CUR.qs=b.vragen.map(q=>prepare(TOETSLAB.genereer(q,2026)));CUR.ans={};CUR.res={};
            for(let i=0;i<CUR.qs.length;i++){
              CUR.i=i;renderQ();const q=CUR.qs[i],inv=document.querySelector('#inv');
              if(document.querySelector('#chk,#hint,.fy-model,.fy-modelpunt,.keuze.ok,.keuze.no')||document.querySelector('#fb').textContent.trim())throw Error(q.id+' feedback vooraf');
              if(q.type==='grafiek'&&inv.querySelector('circle,path[fill="none"]'))throw Error('Modelgrafiek vooraf');
              if(inv.querySelector('#fy-mark')?.innerHTML)throw Error('Modelpijl vooraf');
              if(Object.keys(CUR.res).length)throw Error('Vooraf beoordeeld');families++;
            }
            // Twee foute antwoorden en één gedeeltelijk juist antwoord; overige leeg.
            CUR.ans={};CUR.res={};const chosen=CUR.qs.map((q,i)=>[q,i]).filter(([q])=>q.type==='mc').slice(0,2);
            for(const [q,i] of chosen)CUR.ans[i]=(q.a+1)%q.opts.length;
            const part=CUR.qs.map((q,i)=>[q,i]).find(([q])=>q.type==='tabel'||q.type==='fysica-velden');
            const [pq,pi]=part,values=pq.a.map(String);values[0]='';CUR.ans[pi]=pq.type==='tabel'?{cellen:values}:{waarden:values};
            const expected=pq.p-1;
            finish();const first=JSON.stringify(totals()),stored=JSON.stringify(loadJ(key,[]));
            if(totals().pt!==expected||totals().mx!==CUR.qs.reduce((s,q)=>s+q.p,0))throw Error('Totaal');
            const analysis=analyse();if(analysis.rows.some((x,i)=>x.p!==(i===pi?expected:0)))throw Error('Foutanalyse score');
            if(analysis.rows.reduce((s,x)=>s+x.p,0)!==totals().pt)throw Error('Som vraagscores');
            for(const [q,i] of chosen)if(!analysis.rows[i].tags.includes(q.ftag))throw Error('Foutanalyse categorie');
            if(analysis.rows.some((x,i)=>i!==pi&&!chosen.some(([,k])=>i===k)&&x.tags.length))throw Error('Leeg is geen inhoudelijke fout');
            if(JSON.stringify(loadJ(key,[])[0])!==JSON.stringify(old[0]))throw Error('Historie beschadigd');
            finish();finish();if(JSON.stringify(totals())!==first||JSON.stringify(loadJ(key,[]))!==stored)throw Error('Herhaald inleveren');
            if(localStorage.getItem(other)!==untouched)throw Error('Andere bank beschadigd');
          }
          return {families,history:'behouden',repeatedSubmit:'stabiel'};
        }''')
        # Regressie equivalent tijdantwoord via echte invulvelden en inleverknop.
        p.evaluate('''()=>{const b=TOETSLAB.banken.find(b=>b.id==='vergelijkingen');startToets(b,{niv:'vmbo-gt',mode:'toets',n:0,soort:'alle',lds:['snijpunt']});CUR.qs=[prepare(TOETSLAB.genereer(b.vragen.find(q=>q.id==='vg-p02'),2026))];CUR.i=0;CUR.ans={};CUR.res={};renderQ();}''')
        p.locator('#alg-snij-x').fill('5/12 jaar')
        p.locator('#alg-snij-y').fill('22 euro')
        p.locator('#next').click()
        assert p.evaluate('totals().pt') == 2
        p.reload()
        assert p.evaluate("loadJ('toetslab-hist-vergelijkingen',[])[0].pct") == 37.5
        assert not errors, errors
        print(f'PASS {result}; p02 jaar via UI, herladen en geen console/netwerkfouten.')
        browser.close()
finally:
    server.shutdown()
    server.server_close()
