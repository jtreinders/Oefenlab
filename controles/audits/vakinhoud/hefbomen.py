import json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    src=open('../../../site/natuurkunde/hefbomen-katrollen.html',encoding='utf-8').read()
    assert src.count('function prepareTask(){')==1
    src=src.replace('function prepareTask(){','window.__H={prep:(t,j)=>{topic=t;index=j;prepareTask();return task}};function prepareTask(){')
    pg.route('**/hefbomen-katrollen.html',lambda r:r.fulfill(body=src,content_type='text/html; charset=utf-8'))
    pg.goto('http://localhost:8765/natuurkunde/hefbomen-katrollen.html'); pg.wait_for_timeout(1200)
    r=pg.evaluate('''()=>{const out=[];const seen=new Set();for(let t=0;t<=6;t++){for(let j=0;j<40;j++){let task;try{task=__H.prep(t,j)}catch(e){out.push({t,j,err:String(e)});continue}
      const k=t+'|'+task.question;if(seen.has(k))continue;seen.add(k);out.push({t,j,q:task.question,a:task.answer,u:task.unit,tol:task.tolerance,g:task.given||'',s:task.solution,ch:task.choices||null,ia:task.interactive||null})}}return out}''')
    json.dump(r,open('/tmp/hefbomen.json','w'),ensure_ascii=False,indent=0)
    print(len(r),errs[:3])
    from collections import Counter
    print(Counter(x.get('t') for x in r))
    b.close()
