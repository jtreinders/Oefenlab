"""Volledige Zelf tekenen-oefeningen via browserbediening; Chromium-touch is emulatie."""
import functools,http.server,threading,json,pathlib,os
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[3]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{server.server_port}/wiskunde/vergelijkingen/'
errors=[];runs=[]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    for device in ['mouse','keyboard','touch']:
        touch=device=='touch'
        ctx=browser.new_context(viewport={'width':390 if touch else 1280,'height':900},has_touch=touch,is_mobile=touch,reduced_motion='reduce')
        page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('response',lambda r:errors.append(f'{r.status} {r.url}') if r.status>=400 else None)
        page.on('request',lambda r:errors.append('extern '+r.url) if not r.url.startswith(('http://127.0.0.1:','about:','data:','blob:')) else None)
        for level,file in [('k','grafieken.html'),('t','grafieken.html'),('t','lijnen.html'),('h','lijnen.html')]:
            page.goto(BASE+'index.html');page.evaluate('(l)=>{localStorage.clear();localStorage.setItem("vergelijkingen-niveau",l);localStorage.setItem("vergelijkingen-voortgang",JSON.stringify({p1:{klopt:4},pg:{lezen:3},pl:{teken:3}}))}',level)
            page.goto(BASE+file+'#zelf');page.wait_for_selector('.own-check')
            old=page.evaluate('getCount(PG.id,"zelf")')
            series=page.evaluate('ST.t.drawing.series.map(s=>({a:s.a,b:s.b}))');bounds=page.evaluate('ST.t.drawing.gopt');chosen=[]
            def check_button(selector):
                b=page.locator(selector)
                if device=='keyboard':b.focus();b.press('Enter')
                else:b.click()
            def place(x,y):
                if device=='keyboard':
                    page.locator('.draw-x').fill(str(x));page.locator('.draw-y').fill(str(y));page.locator('.draw-y').press('Enter')
                else:
                    page.locator('#in .gr-hit').scroll_into_view_if_needed()
                    point=page.evaluate('''([x,y])=>{const svg=document.querySelector('#in svg'),r=svg.getBoundingClientRect(),v=svg.viewBox.baseVal,h=svg.querySelector('.gr-grid line'),grid=Array.from(svg.querySelectorAll('.gr-grid line')),left=Math.min(...grid.flatMap(e=>[+e.getAttribute('x1'),+e.getAttribute('x2')])),right=Math.max(...grid.flatMap(e=>[+e.getAttribute('x1'),+e.getAttribute('x2')])),top=Math.min(...grid.flatMap(e=>[+e.getAttribute('y1'),+e.getAttribute('y2')])),bottom=Math.max(...grid.flatMap(e=>[+e.getAttribute('y1'),+e.getAttribute('y2')])),o=ST.t.drawing.gopt,px=left+(x-o.x0)/(o.x1-o.x0)*(right-left),py=top+(o.y1-y)/(o.y1-o.y0)*(bottom-top);return {x:r.left+px/v.width*r.width,y:r.top+py/v.height*r.height}}''',[x,y])
                    if touch:page.touchscreen.tap(point['x'],point['y'])
                    else:page.mouse.click(point['x'],point['y'])
            for si,s in enumerate(series):
                # Onafhankelijke berekening; eigen halftallige x-waarden, niet de auto-helper.
                candidates=[i/2 for i in range(int(bounds['x0']*2)+1,int(bounds['x1']*2)) if bounds['y0']<=s['a']*(i/2)+s['b']<=bounds['y1']]
                xs=[candidates[0],candidates[-1]];rows=[[x,s['a']*x+s['b']] for x in xs];chosen.append(rows)
                before=page.evaluate('ST.i')
                check_button('.own-check');assert page.evaluate('ST.i')==before
                for row,(x,y) in enumerate(rows):
                    page.locator(f'[data-row="{row}"][data-axis="x"]').fill((str(int(x*2))+'/2') if row==0 else str(x).replace('.',','))
                    page.locator(f'[data-row="{row}"][data-axis="y"]').fill(str(y).replace('.',','))
                check_button('.own-check');assert page.evaluate('ST.i')==before+1
            draw_index=page.evaluate('ST.i')
            assert page.locator('.draw-coordinates input').evaluate_all('(a)=>a.every(e=>{const h=e.getBoundingClientRect().height;return h>=44&&h<=60})'), 'coördinaatvelden moeten normale invoervelden blijven'
            if touch:page.locator('#in').screenshot(path=f'/tmp/vergelijkingen-fase2-werkblad-{level}-{file}.png')
            for si,rows in enumerate(chosen):
                assert page.locator('#in .gl').count()==si,'huidige juiste lijn mag niet automatisch verschijnen'
                # Eerst twee opzettelijk foute punten: geen automatische beoordeling of voortgang.
                wrong=[(bounds['x0']+.1*(bounds['x1']-bounds['x0']),bounds['y0']+.1*(bounds['y1']-bounds['y0'])),(bounds['x1']-.1*(bounds['x1']-bounds['x0']),bounds['y0']+.1*(bounds['y1']-bounds['y0']))]
                for x,y in wrong:place(x,y)
                assert page.evaluate('ST.i')==draw_index
                check_button('.draw-check');assert page.locator('.draw-back').is_hidden();assert page.evaluate('getCount(PG.id,"zelf")')==old
                check_button('.draw-reset')
                for x,y in rows:place(x,y)
                check_button('.draw-check');assert page.locator('.draw-back').is_visible()
                assert page.locator('#in .gl').count()==si,'ook na correcte punten moet de leerling nog zelf de lijn kiezen'
                if touch and si==0:page.locator('#in').screenshot(path=f'/tmp/vergelijkingen-fase2-lijnkiezen-{level}-{file}.png')
                # Verticale lijn is niet de gevraagde lineaire functie.
                x=rows[0][0];place(x,rows[0][1]);place(x,rows[1][1]);check_button('.draw-check');assert page.evaluate('ST.i')==draw_index
                check_button('.draw-undo');check_button('.draw-undo')
                for x,y in rows:place(x,y)
                before_button=page.locator('.draw-check').element_handle();check_button('.draw-check')
            assert page.evaluate('ST.i')>draw_index
            assert page.locator('.draw-result:not([hidden]) .gl').count()==len(series)
            # Het getekende resultaat blijft bij de snijpuntvragen zichtbaar.
            for _ in range(8):
                if page.locator('#nextTask').count():break
                page.evaluate('window.__solve()')
            assert page.locator('#nextTask').count()
            assert page.evaluate('getCount(PG.id,"zelf")')==old+1
            before_button.evaluate('(b)=>b.click()');assert page.evaluate('getCount(PG.id,"zelf")')==old+1
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
            page.screenshot(path=f'/tmp/vergelijkingen-fase2-{device}-{level}-{file}.png',full_page=True)
            page.reload();assert page.evaluate('getCount(PG.id,"zelf")')==old+1
            assert page.evaluate("getCount('p1','klopt')===4&&getCount('pg','lezen')===3&&getCount('pl','teken')===3")
            # Een getoonde tabel mag verder bruikbaar zijn, maar de poging telt niet.
            before=page.evaluate('getCount(PG.id,"zelf")')
            for _ in range(3):
                for row in [0,1]:
                    page.locator(f'[data-row="{row}"][data-axis="x"]').fill('0');page.locator(f'[data-row="{row}"][data-axis="y"]').fill('999')
                check_button('.own-check')
            check_button('#showAns')
            for _ in range(12):
                if page.locator('#nextTask').count():break
                page.evaluate('window.__solve()')
            assert page.locator('#nextTask').count();assert page.evaluate('getCount(PG.id,"zelf")')==before
            runs.append({'device':device,'level':level,'page':file,'series':len(series),'passed':True});print(runs[-1],flush=True)
        ctx.close()
    # Opgeslagen voortgang van fase 1 behouden; ook zonder opslag laden de nieuwe onderdelen.
    ctx=browser.new_context();page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
    page.add_init_script('Object.defineProperty(window,"localStorage",{get(){throw Error("blocked")}})')
    for file in ['grafieken.html','lijnen.html']:
        page.goto(BASE+file+'#zelf');page.wait_for_selector('.own-check');assert page.locator('[data-id="zelf"]').count()==1
    ctx.close();browser.close()
server.shutdown();result={'runs':runs,'errors':errors,'realDevices':False}
pathlib.Path(__file__).with_name('fase2-browser-resultaten.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps(result));assert not errors,errors
