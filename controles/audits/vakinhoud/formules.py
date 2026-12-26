import json
from playwright.sync_api import sync_playwright
P='../../../site/scheikunde/formulelab.html'
src=open(P,encoding='utf-8').read(); assert src.count('function allItems(){')==1
src=src.replace('function allItems(){','window.__A=()=>allItems().map(x=>({kind:x.kind,formula:x.formula,name:x.name,alts:x.alts,group:x.group,cat:x.cat&&{s:x.cat.s||x.cat.sym||x.cat.f,n:x.cat.n,q:x.cat.q??x.cat.c??x.cat.ch,all:JSON.stringify(x.cat)},an:x.an&&{all:JSON.stringify(x.an)}}));function allItems(){')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader'])
    pg=b.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.route('**/formulelab.html',lambda r:r.fulfill(body=src,content_type='text/html; charset=utf-8'))
    pg.goto('http://localhost:8765/scheikunde/formulelab.html'); pg.wait_for_function('window.__A',timeout=10000)
    r=pg.evaluate('window.__A()'); json.dump(r,open('/tmp/formules.json','w'),ensure_ascii=False); print(len(r),errs[:2]); b.close()
