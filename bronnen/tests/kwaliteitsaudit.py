"""Browserinventarisatie van geregistreerde apps; geen bewijs van volledige didactische dekking.
Start site/ op localhost:8765. Uitvoer in work/; geen leerlinggegevens.
"""
import argparse, json
from pathlib import Path
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser()
parser.add_argument('--url',default='http://127.0.0.1:8765')
parser.add_argument('--browser',default='/usr/bin/chromium')
parser.add_argument('--filter',default='')
args=parser.parse_args()
root=Path(__file__).resolve().parents[2]
out=root/'work/kwaliteitsaudit';out.mkdir(parents=True,exist_ok=True)
results=[]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=args.browser,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    registry=browser.new_page()
    registry.goto(args.url)
    apps=registry.evaluate('window.ONDERDELEN')
    if isinstance(apps,dict):
        apps=next(v for v in apps.values() if isinstance(v,list) and v and 'bestand' in v[0])
    registry.close()
    for app in apps:
        if args.filter and args.filter not in app['bestand']:continue
        item={'titel':app['titel'],'bestand':app['bestand'],'schermen':[]}
        for width in (1280,768,390):
            page=browser.new_page(viewport={'width':width,'height':900},reduced_motion='reduce')
            errors=[];missing=[];external=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.on('response',lambda r:missing.append({'url':r.url,'status':r.status}) if r.status>=400 else None)
            page.on('request',lambda r:external.append(r.url) if not r.url.startswith((args.url,'data:','blob:','about:')) else None)
            state={'breedte':width,'interacties':[]}
            def snapshot(label):
                return {'keuze':label,'overloop':page.evaluate('document.documentElement.scrollWidth > innerWidth+2'),
                        'legePanelen':page.locator('[role="tabpanel"]:visible').evaluate_all('(es)=>es.filter(e=>!e.textContent.trim()&&!e.querySelector("canvas,svg,img,iframe")).map(e=>e.id)'),
                        'kapotteAfbeeldingen':page.locator('img:visible').evaluate_all('(es)=>es.filter(e=>e.complete&&!e.naturalWidth).map(e=>e.getAttribute("src"))')}
            try:
                response=page.goto(args.url+'/'+app['bestand'],wait_until='load',timeout=30000)
                page.wait_for_timeout(700)
                # Boerenlabs openen bewust een speluitleg met een Begin-knop.
                if 'boerenlab-' in app['bestand'] and page.locator('#kNieuw').is_visible():
                    page.locator('#kNieuw').click()
                state['status']=response.status
                state['start']=snapshot('start')
                state['tekstlengte']=len(page.locator('body').inner_text())
                # Semantische tabs en bestaande labs met onclick-tabknoppen.
                selector='[role="tab"]:visible, button[onclick*="tab("]:visible, button[onclick*="setTab("]:visible, button[onclick*="showTab("]:visible'
                for n in range(min(page.locator(selector).count(),12)):
                    button=page.locator(selector).nth(n)
                    if not button.is_enabled():continue
                    label=button.inner_text()
                    button.click(timeout=3000);page.wait_for_timeout(100)
                    state['interacties'].append(snapshot(label))
                # Elke beschikbare optie van de eerste zichtbare keuzelijst op dit scherm.
                selects=page.locator('select:visible')
                if selects.count():
                    select=selects.first
                    options=select.locator('option:not([disabled])').evaluate_all('(es)=>es.map(e=>({value:e.value,label:e.textContent}))')
                    for option in options[:30]:
                        select=page.locator('select:visible').first
                        select.select_option(option['value'],timeout=3000)
                        page.wait_for_timeout(70)
                        state['interacties'].append(snapshot(option['label']))
                state['focus']=page.locator('button:visible,a[href]:visible,input:visible,select:visible').count()
                if width==390:page.screenshot(path=str(out/(app['bestand'].replace('/','_')+'.png')),full_page=True)
            except Exception as e:state['testfout']=str(e)[:450]
            state.update(js=errors,ontbreekt=missing,extern=sorted(set(external)))
            item['schermen'].append(state)
            page.close()
        results.append(item)
        (out/('resultaten-filter.json' if args.filter else 'resultaten.json')).write_text(json.dumps(results,ensure_ascii=False,indent=2))
        print(app['titel'],':',sum(len(s['js']) for s in item['schermen']),'JS-fouten',flush=True)
    browser.close()
print(len(results),'geregistreerde apps onderzocht')
