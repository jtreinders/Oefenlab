import json,sys
from playwright.sync_api import sync_playwright
P='../../../site/natuurkunde/kracht-en-beweging/app.js'
src=open(P,encoding='utf-8').read()+"\nwindow.__K={MAAK,LEVELS_TL,LEVELS_VWO,klopt};\n"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.route('**/kracht-en-beweging/app.js',lambda r:r.fulfill(body=src,content_type='text/javascript; charset=utf-8'))
    pg.goto('http://localhost:8765/natuurkunde/kracht-en-beweging/'); pg.wait_for_function('window.__K',timeout=8000)
    r=pg.evaluate('''()=>{const K=window.__K;const out={levels:[...K.LEVELS_TL,...K.LEVELS_VWO].map(l=>({id:l.id,naam:l.naam||l.t||l.titel})),keys:Object.keys(K.MAAK),q:[]};
      for(const id of Object.keys(K.MAAK)){for(let i=0;i<250;i++){let q;try{q=K.MAAK[id]('full')}catch(e){out.q.push({id,err:String(e)});break}
        out.q.push({id,ask:q.ask,big:q.big,t:q.t,keys:Object.keys(q),steps:(q.st||q.stappen||q.steps||[]).map(s=>({l:s.l,a:s.a,unit:s.unit,tol:s.tol,opts:s.opts,hint:s.hint,why:s.why,k:Object.keys(s)}))})}}
      return out}''')
    json.dump(r,open('/tmp/kracht-beweging.json','w'),ensure_ascii=False)
    print(r['levels'],r['keys'],len(r['q']),errs[:3]); b.close()
