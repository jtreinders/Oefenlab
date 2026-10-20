"""Procescontrole met echte knoppen/invoer; touch is Chromium-emulatie."""
import functools,http.server,threading,json,pathlib,os
from fractions import Fraction
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[3]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{server.server_port}/wiskunde/vergelijkingen/'
runs=[];errors=[]
def q(a):return Fraction(a['n'],a['d'])
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    for device in ['mouse','keyboard','touch']:
        ctx=browser.new_context(viewport={'width':390 if device=='touch' else 1280,'height':900},has_touch=device=='touch',is_mobile=device=='touch',reduced_motion='reduce')
        page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('response',lambda r:errors.append(f'{r.status} {r.url}') if r.status>=400 else None)
        page.on('request',lambda r:errors.append('extern '+r.url) if not r.url.startswith(('http://127.0.0.1:','about:','data:','blob:')) else None)
        def click(selector):
            el=page.locator(selector)
            if device=='keyboard':el.focus();el.press('Enter')
            elif device=='touch':el.tap()
            else:el.click()
        for level in ['k','t','h']:
            page.goto(BASE+'index.html');page.evaluate('(l)=>{localStorage.clear();localStorage.setItem("vergelijkingen-niveau",l);localStorage.setItem("vergelijkingen-voortgang",JSON.stringify({p1:{klopt:4},pk:{klem:3}}))}',level)
            for sign in [1,-1]:
                page.goto(BASE+'index.html')
                page.goto(BASE+'inklemmen.html#proces');page.wait_for_selector('#go')
                for _ in range(80):
                    data=page.evaluate('ST.t.process')
                    if q(data['side']['x'])*sign>0:break
                    page.evaluate('newTask()')
                else:raise AssertionError('Geen generator met gevraagde richting gevonden')
                # Alleen de bestaande verhaal-naar-vergelijkingstap gebruikt de solve-helper.
                page.evaluate('window.__solve()');page.wait_for_selector('#process-x')
                a=q(data['side']['x']);b=q(data['side']['k']);target=q(data['target']);ans=q(data['ans']);before=page.evaluate('getCount("pk","proces")')
                def verdict(x):
                    y=a*x+b
                    return 'low' if y<target else 'high' if y>target else 'equal'
                def prepare(x):
                    page.locator('#process-x').fill(str(x).replace('.',','))
                    if device=='keyboard':page.locator('#process-x').press('Enter')
                    else:click('.process-calc')
                def judge(x):click(f'[data-verdict="{verdict(x)}"]')
                def trial(x):prepare(x);judge(x)
                for bad in ['', 'abc','1/0','-1/0','9007199254740992']:
                    prepare(bad);assert page.locator('.process-pending').is_hidden()
                trial(ans);assert page.evaluate('getCount("pk","proces")')==before;assert 'Dit getal klopt' in page.locator('#fb').inner_text()
                lo=ans-4;hi=ans+4
                prepare(lo);wrong='low' if verdict(lo)=='high' else 'high';click(f'[data-verdict="{wrong}"]');assert page.locator('.process-pending').is_visible();assert page.locator('tbody tr').count()==1
                judge(lo);assert 'Ondergrens' in page.locator('.process-status').inner_text()
                trial(hi);assert '0 van 2' in page.locator('.process-status').inner_text()
                for bad in [lo,hi,lo-1,hi+1]:
                    prepare(bad);assert page.locator('.process-pending').is_hidden();assert '0 van 2' in page.locator('.process-status').inner_text()
                trial(ans-2);assert '1 van 2' in page.locator('.process-status').inner_text()
                click('.process-undo');assert '0 van 2' in page.locator('.process-status').inner_text()
                # Negatieve breuk en decimale invoer worden echt ingevoerd en beoordeeld.
                midpoint=ans-Fraction(1,2);trial(midpoint);assert '1 van 2' in page.locator('.process-status').inner_text()
                prepare(ans+Fraction(1,2));click('.process-cancel');assert '1 van 2' in page.locator('.process-status').inner_text()
                prepare(float(ans+Fraction(1,2)));judge(ans+Fraction(1,2));assert 'minstens twee keer' in page.locator('.process-status').inner_text()
                assert page.locator('#process-x').evaluate('(e)=>{let h=e.getBoundingClientRect().height;return h>=44&&h<=60}')
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
                if device=='touch':page.screenshot(path=f'/tmp/vergelijkingen-fase3-{level}-{sign}.png',full_page=True)
                prepare(ans);stale=page.locator('[data-verdict="equal"]').element_handle();judge(ans);page.wait_for_selector('#nextTask');assert page.evaluate('getCount("pk","proces")')==before+1
                stale.evaluate('(b)=>b.click()');assert page.evaluate('getCount("pk","proces")')==before+1
                page.reload();assert page.evaluate('getCount("pk","proces")')==before+1;assert page.evaluate('getCount("p1","klopt")===4&&getCount("pk","klem")===3')
                page.evaluate('window.__solve()');click('.process-reset');assert page.locator('tbody tr').count()==0
                prepare(page.evaluate('ST.t.process.ans.n/ST.t.process.ans.d'))
                for _ in range(3):
                    click('[data-verdict="high"]')
                click('#showAns');assert page.locator('#nextTask').count();assert page.evaluate('getCount("pk","proces")')==before+1
                runs.append({'device':device,'level':level,'direction':'stijgend' if sign>0 else 'dalend','passed':True});print(runs[-1],flush=True)
        ctx.close()
    # Opslag blokkeren mag oefenen niet verhinderen.
    ctx=browser.new_context();page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
    page.add_init_script('Object.defineProperty(window,"localStorage",{get(){throw Error("blocked")}})')
    page.goto(BASE+'inklemmen.html#proces');page.wait_for_selector('#go');page.evaluate('window.__solve()');page.wait_for_selector('#process-x')
    page.evaluate('window.__solve()');page.wait_for_selector('#nextTask');assert page.evaluate('getCount("pk","proces")')==0;assert page.evaluate('!ST.shown&&ST.done.length===ST.t.steps.length')
    ctx.close();browser.close()
server.shutdown();assert not errors,errors
report={'runs':runs,'passed':len(runs),'failed':0,'blockedStorage':'passed','errors':errors,'note':'Chromium: muis, toetsenbord en touch-emulatie; geen echte mobiele hardware. Alleen bestaande eerste vergelijking gebruikt __solve; proces bediend met invoer/knoppen. Geblokkeerde opslag apart met solve-helper.'}
pathlib.Path(__file__).with_name('fase3-browser-resultaten.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report))
