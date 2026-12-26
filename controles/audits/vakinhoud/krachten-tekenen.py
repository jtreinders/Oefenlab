import json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/natuurkunde/krachten/krachten-tekenen.html'); pg.wait_for_function('window.KT'); pg.wait_for_timeout(500)
    print(pg.evaluate('Object.keys(KT)'), pg.evaluate('typeof KT.maak==="object"?Object.keys(KT.maak):typeof KT.maak'))
    r=pg.evaluate('''()=>{const out=[];const clean=o=>JSON.parse(JSON.stringify(o,(k,v)=>typeof v==='function'||k==='scene'||k==='svg'?undefined:v));
      const ids=typeof KT.maak==='object'?Object.keys(KT.maak):[1,2,3,4,5,6,7,8];
      for(const id of ids){for(let i=0;i<200;i++){try{const t=typeof KT.maak==='object'?KT.maak[id]():KT.maak(+id);out.push({id,t:clean(t)})}catch(e){out.push({id,err:String(e)});break}}}return out}''')
    json.dump(r,open('/tmp/krachten-tekenen.json','w'),ensure_ascii=False); print(len(r),errs[:2]); b.close()
