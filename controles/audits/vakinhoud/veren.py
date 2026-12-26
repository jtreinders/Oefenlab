import json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/natuurkunde/krachten/veren-krachtmeters.html'); pg.wait_for_function('window.VK'); pg.wait_for_timeout(500)
    r=pg.evaluate('''()=>{const out=[];const clean=o=>JSON.parse(JSON.stringify(o,(k,v)=>typeof v==='function'?undefined:v));
      for(const id of [1,2,3,4]){VK.S.vwo=false;for(let i=0;i<300;i++){let t;try{t=VK.maak[id]()}catch(e){out.push({id,err:String(e)});break} out.push({id,t:clean(t)})}}return out}''')
    json.dump(r,open('/tmp/veren.json','w'),ensure_ascii=False); print(len(r),errs[:2]); b.close()
