import json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/natuurkunde/krachten/krachten-samenstellen.html'); pg.wait_for_function('window.KS'); pg.wait_for_timeout(500)
    print(pg.evaluate('Object.keys(KS)'), pg.evaluate('JSON.stringify(Object.keys(KS.S))'))
    pg.locator('#niv button[data-n="vwo"]').click(); pg.wait_for_timeout(200)
    secs=pg.evaluate('''[...document.querySelectorAll('[data-sec],[data-level],[data-lvl]')].map(e=>e.dataset.sec||e.dataset.level||e.dataset.lvl)''')
    print(secs)
    r=pg.evaluate('''(secs)=>{const out=[];const clean=o=>JSON.parse(JSON.stringify(o,(k,v)=>typeof v==='function'?undefined:v));
      for(const s of secs){for(let i=0;i<250;i++){try{KS.start(s,false);out.push({s,t:clean(KS.S.taak)})}catch(e){out.push({s,err:String(e)});break}}}return out}''',['lijn','kopstaart','para','ontbind','examen','gewicht'])
    json.dump(r,open('/tmp/krachten-samenstellen.json','w'),ensure_ascii=False); print(len(r),errs[:2]); b.close()
