"""Reproduceerbare Chromium-controle; geen echte mobiele hardware."""
import functools, http.server, threading, json, pathlib, os
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[3]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{server.server_port}/wiskunde/vergelijkingen/'
errors=[]; total=0; parts=0; layouts=[]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    for touch in [False,True]:
        ctx=browser.new_context(viewport={'width':390 if touch else 1280,'height':900},has_touch=touch,is_mobile=touch,reduced_motion='reduce')
        # Alleen de testrespons maakt de bestaande private balansfuncties bereikbaar.
        balance=(ROOT/'site/wiskunde/vergelijkingen/balansmethode.html').read_text().replace('\n})();\n</script>', '\nObject.assign(window,{S,Q,eq,sideEq,solve,mk,newProblem,doOp,undo,parseEq});\n})();\n</script>')
        ctx.route('**/balansmethode.html*',lambda route:route.fulfill(status=200,content_type='text/html',body=balance))
        page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('response',lambda r:errors.append(f'HTTP {r.status} {r.url}') if r.status>=400 else None)
        page.on('request',lambda r:errors.append('extern '+r.url) if not r.url.startswith(('http://127.0.0.1:','data:','about:','blob:')) else None)
        for level in ([] if os.environ.get('BOUNDARIES_ONLY') else ['k','t','h']):
            page.goto(BASE+'index.html');page.evaluate('(l)=>{localStorage.clear();localStorage.setItem("vergelijkingen-niveau",l)}',level);page.reload()
            files=page.locator('#cards a').evaluate_all('(a)=>a.map(e=>e.getAttribute("href"))')
            for file in files:
                page.goto(BASE+file+'#oefen');page.wait_for_function('!!window.PG');page.locator('#views [data-v="oefen"]').click();print('page',touch,level,file,flush=True)
                ids=page.locator('#tabs button').evaluate_all('(a)=>a.map(e=>e.dataset.id)')
                for part in ids:
                    page.locator(f'#tabs [data-id="{part}"]').click();parts+=1
                    if page.locator('#stage iframe').count():continue
                    for n in range(3):
                        for step in range(20):
                            if page.locator('#nextTask').count():break
                            before=page.evaluate('ST.i');page.evaluate('window.__solve()')
                            page.wait_for_function('(i)=>!!document.querySelector("#nextTask")||ST.i>i',arg=before)
                        assert page.locator('#nextTask').count(),(file,part)
                        total+=1;page.locator('#nextTask').click()
                    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),('overflow',touch,level,file,part)
                saved=page.evaluate('localStorage.getItem(PKEY)');page.reload();assert page.evaluate('localStorage.getItem(PKEY)')==saved
                for view in ['vrij','uitleg','oefen']:page.locator(f'#views [data-v="{view}"]').click()
                layouts.append([touch,level,file])
        # Werkelijke antwoordcontrole met toetsenbord; negatieve waarden, nul, breuken en ongeldige invoer.
        page.goto(BASE+'1-oplossing.html#oefen');page.locator('#views [data-v="oefen"]').click()
        for answer in ['0,5','0.5','1/2','-0,5','-1/2','0','-3']:
            wanted=-.5 if answer.startswith('-') and '/' in answer or answer=='-0,5' else float(answer.replace(',','.')) if '/' not in answer else .5
            page.evaluate('''(n)=>{CUR={id:'grens'};ST={t:{v:'x',head:'Test',steps:[{kind:'num',q:'Test',ans:Q(n*2,2)}]},i:0,done:[],tries:0,shown:false};drawTask(false)}''',wanted)
            page.locator('#i1').fill(answer);page.locator('#i1').evaluate('(e)=>e.addEventListener("keydown",ev=>ev.preventDefault(),{once:true})');page.locator('#i1').press('Enter');assert page.locator('#nextTask').count(),answer
        for raw in ['', 'tekst','1/0','9007199254740993','0.5001']:
            page.evaluate("()=>{ST={t:{v:'x',head:'Test',steps:[{kind:'num',q:'Test',ans:Q(1,2)}]},i:0,done:[],tries:0,shown:false};drawTask(false)}")
            page.locator('#i1').fill(raw);page.locator('#go').click();assert page.evaluate('ST.i')==0,raw
        # Antwoord tonen telt niet; verouderde callbacks evenmin.
        for n in range(3):page.locator('#i1').fill('9');page.locator('#go').click()
        before=page.evaluate('getCount(PG.id,CUR.id)');page.locator('#showAns').click();assert page.evaluate('getCount(PG.id,CUR.id)')==before
        # Inklemmen: echte UI, dalende én stijgende formule en exacte gelijkheid.
        for slope in [-2,2]:
            page.goto(BASE+'inklemmen.html#oefen');page.locator('#views [data-v="oefen"]').click()
            page.evaluate('''(a)=>{CUR={id:'grens'};ST={t:{v:'x',head:'Test',steps:[klemStep({v:'x',side:S2(a,3),target:Q(a+3),ans:Q(1)})]},i:0,done:[],tries:0,shown:false};drawTask(false)}''',slope)
            for raw in ['0','2','1.0000000001']:
                page.locator('.klem-in input').fill(raw);page.locator('.klem-in button').click();assert page.evaluate('ST.i')==0
            assert 'tussen' in page.locator('.klem-log').inner_text()
            page.locator('.klem-in input').fill('1');page.locator('.klem-in button').click();page.wait_for_selector('#nextTask')
        # Touch: plaats bestaande grafiekpunten via echte schermcoördinaten.
        page.goto(BASE+'lijnen.html#teken');page.evaluate('''()=>{const oldPlot=plotStep,oldGraph=Graph;plotStep=function(o){window.testPlot=o;return oldPlot(o)};Graph=function(b,o){const g=oldGraph(b,o);window.testGraph=g;return g};newTask();window.__solve()}''')
        page.wait_for_selector('.gr-hit')
        # Reguliere plot-auto gebruikt muisklik; hieronder juist een echte touchscreen tap.
        if touch:
            page.locator('.gr-hit').scroll_into_view_if_needed();box=page.locator('.gr-hit').bounding_box();page.touchscreen.tap(box['x']+2,box['y']+2)
            assert page.evaluate('ST.i')==1 # fout punt mag niet afronden
            points=page.evaluate('''()=>{const g=testGraph,r=document.querySelector('#in svg').getBoundingClientRect(),s=testPlot.series[0];return s.xs.map(x=>({x:r.left+g.X(x)/g.W*r.width,y:r.top+g.Y(s.f(x))/g.H*r.height}))}''')
            for point in points:page.touchscreen.tap(point['x'],point['y'])
            page.wait_for_selector('#nextTask')
        # Balansbewerkingen rechtstreeks via bestaande bediening, met terugstap.
        page.goto(BASE+'balansmethode.html#m=notatie&n=1');page.locator('#apptabs [data-v="oefen"]').click()
        for op,amt in [('+','-3'),('−','1/2'),('×','-2'),(':','-2')]:
            page.evaluate("()=>{S.mode='notatie';S.self=false;newProblem(mk(2,3,0,9))}")
            page.evaluate('(op)=>S.sym=op',op);page.locator('#amt').fill(amt);page.evaluate('doOp()')
            assert page.evaluate('eq(solve(S.cur),Q(3))'),(op,amt)
            page.evaluate('undo()');assert page.evaluate('sideEq(S.cur.L,S.start.L)&&sideEq(S.cur.R,S.start.R)')
        for op in [':','×']:
            page.evaluate('(op)=>S.sym=op',op);page.locator('#amt').fill('0');before=page.evaluate('JSON.stringify(S.cur)');page.evaluate('doOp()');assert page.evaluate('JSON.stringify(S.cur)')==before
        assert page.evaluate("parseEq('x=x')===null&&parseEq('x=x+1')===null")
        ctx.close()
    browser.close()
server.shutdown()
result={'tasks':total,'sections':parts,'pageLevelDeviceCombinations':len(layouts),'errors':errors,'devices':'Chromium 1280px muis/toetsenbord en 390px touch-emulatie'}
pathlib.Path(__file__).with_name('fase1-browser-grenzen.json' if os.environ.get('BOUNDARIES_ONLY') else 'fase1-browser-resultaten.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps(result));assert not errors,errors
