"""Start vanuit de projectmap python3 -m http.server 3000 -d site."""
import json, os, re
from pathlib import Path
from playwright.sync_api import sync_playwright

base = 'http://127.0.0.1:3000/'
out = Path(os.getenv('BEWIJS','/tmp/b32'))
out.mkdir(exist_ok=True)

def vak(p, naam):
    p.goto(base)
    p.locator(f'[data-vak-tegel="{naam}"]').click()
    p.wait_for_selector('a.app-link')

mislukt = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
    p = browser.new_page()
    vak(p,'techniek')
    routes = dict.fromkeys(p.locator('a.app-link').evaluate_all('a=>a.map(x=>x.getAttribute("href"))'),'techniek')
    routes.update({'natuurkunde/elektriciteitsnetlab/':'natuurkunde','natuurkunde/schakelingenlab/elektronica.html':'natuurkunde','techniek/gebouwinstallatielab/':'via installatie'})
    assert routes
    p.close()
    for w in map(int,os.getenv('BREEDTES','390,1280').split(',')):
        for route, ingang in routes.items():
            if not re.search(os.getenv('KIES',''),route): continue
            p = browser.new_page(viewport=dict(width=w,height=860),locale='nl-NL')
            p.set_default_timeout(12000)
            key = str(w)+'-'+route.strip('/').replace('/','-')
            errors = []
            p.on('pageerror',lambda e:errors.append(str(e)))
            p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
            data = dict(route=route,breedte=w,fouten=errors,tabs=[])
            try:
                vak(p, 'techniek' if ingang=='via installatie' else ingang)
                link = 'techniek/installatietechnieklab/' if ingang=='via installatie' else route
                p.locator(f'a.app-link[href="{link}"]').first.click()
                if ingang=='via installatie':
                    p.locator('a[data-deel="gebouwinstallatielab"]').first.click()
                p.wait_for_timeout(350)
                if route.endswith('/practicum.html'):
                    p.locator('.lcard').first.click()
                    p.click('#btnHint')
                    p.wait_for_selector('#tHints .hint')
                    p.click('#btnCheck')
                    p.wait_for_selector('#tFb')
                    data['tabs']=['Opdracht','Hint','Controleer']
                    continue
                if route.endswith('/schakelingenlab.html'):
                    p.click('#btnMeas')
                    p.wait_for_function("meterReading('volt')>0 && meterReading('amp')>0")
                    p.click('#mRead')
                    p.wait_for_selector('#mTable tbody tr')
                    data['meting']=p.locator('#mTable input').evaluate_all('a=>a.map(x=>x.value)')
                    assert len(data['meting'])==2 and all(float(x.replace(',','.'))>0 for x in data['meting'])
                    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth && scrollX===0')
                    p.screenshot(path=out/(key+'.jpg'),quality=75)
                    p.click('#mClose')
                    data['tabs']=['Meettabel','Meters aflezen']
                    continue
                for i,tab in enumerate(('Vrij proberen','Uitleg','Oefenen')):
                    knop=p.get_by_role('tab',name=tab,exact=True).first
                    if not knop.count():
                        knop=p.get_by_text(tab,exact=True).filter(visible=True).first
                    knop.focus()
                    p.keyboard.press('Enter')
                    p.wait_for_timeout(250)
                    if knop.get_attribute('aria-selected')=='false': raise ValueError(tab)
                    data['tabs'].append(tab)
                    if p.evaluate('document.documentElement.scrollWidth>innerWidth+1'): errors.append('overloop '+tab)
                    if re.search(r'\b0 onderdelen\b|\bNaN\b|undefined',p.locator('body').inner_text()): errors.append('tekst '+tab)
                    if i==0:
                        p.screenshot(path=out/(key+'.jpg'),quality=65)
                        actie = p.get_by_role('button',name=re.compile(
                            r'^(Hard remmen|Bouw de last op|Heet dak|Bewaar huidige meting|Ompolen.*|Stap( \+.*)?|Rolmaat|Verplaats naar doelhoogte|Pompen|Leg meetpunt vast|Grafiek|Uit|Zweven bij kleine hoek|Volgende slag.*|2 vellen op elkaar|Nieuw pakket|Simuleer 60 s|Toon werkbereik|Zout water|Kwart omwenteling.*|Testcyclus|Tussenwiel|Volg het koudemiddel.*|Rij over de brug|3D|Pauzeer beweging|Pauzeren|→)$'
                        )).filter(visible=True)
                        actie=actie.and_(p.locator('button:enabled'))
                        if actie.count():
                            knop=actie.last if actie.first.inner_text()=='→' else actie.first
                            data['actie']=knop.inner_text()
                            knop.press('Enter')
                            p.wait_for_timeout(400)
                        p.screenshot(path=out/(key+'-na.jpg'),quality=65)
                    if i==2:
                        start=p.locator('.path [data-start]:visible').first
                        if start.count():
                            start.press('Enter')
                            p.wait_for_timeout(250)
                            keuze=p.locator('.oef-actief .choice:enabled').first
                            if keuze.count():
                                keuze.press('Enter')
                                p.wait_for_selector('.step .fb:not(:empty)')
                                data['feedback']=p.locator('.step .fb:not(:empty)').first.inner_text()[:130]
            except Exception as e:
                errors.append(str(e)[:120])
                data['tekst']=p.locator('body').inner_text()[:350]
            finally:
                (out/(key+'.json')).write_text(json.dumps(data,ensure_ascii=False))
                if errors: mislukt.append(key)
                print(key,errors,flush=True)
                p.close()
    browser.close()
    assert not mislukt, mislukt
