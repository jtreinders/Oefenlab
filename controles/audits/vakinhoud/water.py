import json
from playwright.sync_api import sync_playwright
P='../../../site/natuurkunde/waterlab/waterlab.js'
src=open(P,encoding='utf-8').read()+"\nwindow.__W={GEN,maakDyn,STOFFEN,ONDERDELEN};\n"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader'])
    pg=b.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.route('**/waterlab/waterlab.js',lambda r:r.fulfill(body=src,content_type='text/javascript; charset=utf-8'))
    pg.goto('http://localhost:8765/natuurkunde/waterlab/index.html'); pg.wait_for_function('window.__W',timeout=10000)
    r=pg.evaluate('''()=>{const W=window.__W,out=[];for(const id of Object.keys(W.GEN)){for(let i=0;i<300;i++){let q;try{q=W.maakDyn(W.GEN[id]())}catch(e){out.push({id,err:String(e)});break}
      out.push({id,ask:q.ask,big:q.big,tag:q.tag,extra:!!q.extra,st:q.stappen.map(s=>({soort:s.soort,vraag:s.vraag,goed:s.goed,marge:s.marge,opties:s.opties,hint:s.hint,uit:s.uit||s.uitleg||s.na}))})}}return out}''')
    json.dump(r,open('/tmp/water.json','w'),ensure_ascii=False); print(len(r),errs[:2]); b.close()
