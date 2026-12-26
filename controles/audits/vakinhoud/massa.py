import json
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
    b=w.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    p=b.new_page()
    def h(route):
        body=open('../../../site/scheikunde/massalab.html',encoding='utf8').read()
        i=body.index('</script>',body.index('<script type="module">'))
        body=body[:i]+';Object.assign(window,{AM,MM_LIST,PCT_LIST,CANDS,SUB,VB,VB2,RX_OK,slots,mvOf,massOf,pctOf,makeItem});'+body[i:]
        route.fulfill(body=body,content_type='text/html; charset=utf-8')
    p.route('**/massalab.html',h)
    p.goto('http://127.0.0.1:8765/scheikunde/massalab.html'); p.wait_for_timeout(800)
    r=p.evaluate("""()=>{const o={};o.AM=AM;o.mm=MM_LIST.map(f=>[f,massOf(f)]);o.pct=PCT_LIST.map(([f,e])=>[f,e,pctOf(f,e)]);
      o.cands=CANDS.map(C=>[C.m,C.x,C.c.map(c=>[c,pctOf(c,C.m),!!SUB[c],SUB[c]&&SUB[c].n])]);
      o.vb=VB.map(rx=>[slots(rx).map((t,i)=>rx.sol[i]+' '+t.f).join(' + '),rx.L.length,slots(rx).map((t,i)=>mvOf(rx,i))]);
      o.rxok=RX_OK.length;o.vb2=VB2.length;
      const items=[];for(const t of ['vt','om','meet','cmp','rx'])for(let i=0;i<400;i++){const q=makeItem(t);const s={type:t};
        if(t==='vt'){s.rx=slots(q.rx).map((x,i)=>q.rx.sol[i]+' '+x.f);s.a=q.a;s.b=q.b;s.given=q.given;s.want=q.want;s.unit=q.unit}
        if(t==='om'){s.rx=slots(q.rx).map((x,i)=>q.rx.sol[i]+' '+x.f);Object.assign(s,{lim:q.lim,exc:q.exc,mLim:q.mLim,mExc:q.mExc,react:q.react,rest:q.rest})}
        if(t==='meet'){Object.assign(s,{m:q.C.m,c:q.C.c,target:q.target,m1:q.m1,m2:q.m2,given:q.given})}
        if(t==='cmp'){Object.assign(s,{m:q.C.m,c:q.C.c,target:q.target,given:q.given})}
        if(t==='rx'){s.rx=slots(q.rx).map((x,i)=>q.rx.sol[i]+' '+x.f);s.L=q.rx.L.length;s.side=q.side;s.ti=q.ti}
        items.push(s)}
      o.items=items;return o}""")
    json.dump(r,open('/tmp/massa.json','w'),ensure_ascii=False)
    b.close()
print(len(r['items']),r['rxok'],r['vb2'],len(r['vb']))
