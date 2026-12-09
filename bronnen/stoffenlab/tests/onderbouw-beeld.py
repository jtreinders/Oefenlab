"""Onderbouw: browserproef van vernieuwde beelden en behouden aflezingen."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import re

arg=argparse.ArgumentParser()
arg.add_argument('--url',default='http://127.0.0.1:8774')
arg.add_argument('--chrome',required=True)
arg.add_argument('--shots',type=Path)
a=arg.parse_args()

def foto(el):
    el.scroll_into_view_if_needed()
    assert el.evaluate("async im=>{await im.decode();return im.naturalWidth>150}")

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=a.chrome,args=['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for w in (1280,390):
        p=b.new_page(viewport={'width':w,'height':900})
        fouten=[]
        p.on('pageerror',lambda e:fouten.append(str(e)))
        p.on('response',lambda r:fouten.append(str(r.status)+' '+r.url) if r.status>=400 else None)
        def ga(onder,tab='verken'):
            p.goto(a.url+f'/scheikunde/stoffenlab.html?niveau=onder&onderdeel={onder}&tab={tab}')
            expect(p.locator('#partsel')).to_have_value(onder)
        def shot(naam,sel='#view'):
            if a.shots and w==1280:
                a.shots.mkdir(parents=True,exist_ok=True)
                p.locator(sel).screenshot(path=str(a.shots/f'{naam}.png'))
        ga('omas')
        expect(p.locator('[data-ob-weegschaal]')).to_have_attribute('aria-label','Weegschaal: 0,0 g')
        p.locator('#wglas').click()
        expect(p.locator('[data-ob-weegschaal]')).to_have_attribute('aria-label','Weegschaal: 85,0 g')
        p.locator('#wtar').click()
        p.locator('#wwat').click()
        expect(p.locator('[data-ob-weegschaal]')).to_have_attribute('aria-label','Weegschaal: 25,0 g')
        p.locator('#wzou').click()
        expect(p.locator('[data-ob-weegschaal]')).to_have_attribute('aria-label','Weegschaal: 30,0 g')
        shot('weegschaal')
        ga('omas','uitleg')
        p.locator('.ob-kijk summary').click()
        foto(p.locator('.ob-kijk img'))
        ga('over')
        expect(p.locator('[data-ob-voorwerp=aluminium]')).to_be_visible()
        expect(p.locator('[data-ob-voorwerp=koper]')).to_be_visible()
        assert p.locator('[data-ob-voorwerp] rect').evaluate_all("n=>n[0].getAttribute('width')===n[1].getAttribute('width')")
        shot('blokjes')
        ga('ouit')
        expect(p.locator('[data-ob-kogel]')).to_have_attribute('data-ob-kogel','past')
        p.locator('#uS').fill('600')
        expect(p.locator('[data-ob-kogel]')).to_have_attribute('data-ob-kogel','klemt')
        shot('kogelring')
        ga('ouit','uitleg')
        p.locator('.ob-kijk summary').click()
        foto(p.locator('.ob-kijk img'))
        ga('oopl')
        foto(p.locator('#view .ob-praktijk img'))
        shot('zandzout')
        p.locator('#ovol').click()
        expect(p.locator('[data-ob-oplossen=helder]')).to_be_visible()
        expect(p.locator('[data-ob-oplossen=korrels]')).to_be_visible()
        p.locator('#ovol').click()
        expect(p.locator('[data-proefbeeld=filtreren] [data-erlenmeyer=filtraat]')).to_be_visible()
        shot('filtreren')
        p.locator('#ovol').click()
        expect(p.locator('[data-proefbeeld=indampen] [data-fase=indampresidu]')).to_be_visible()
        ga('oev','uitleg')
        for _ in range(6):
            if p.locator('.ob-kijk summary').count():
                break
            p.locator('#snext').click()
        p.locator('.ob-kijk summary').click()
        foto(p.locator('.ob-kijk img'))
        # Het midden van de meniscus heeft exact dezelfde hoogte als de 60 mL-streep.
        controle=p.evaluate("""()=>{const t=document.createElement('template');t.innerHTML=cylinderSVG({cap:100,lev:60});
          const m=t.content.querySelector('[data-meniscus-y]'),v=+m.dataset.meniscusY,d=m.getAttribute('d').match(/[-.0-9]+/g).map(Number);
          return [(d[1]+2*d[3]+d[5])/4,v,[...t.content.querySelectorAll('line[y1]')].some(l=>+l.getAttribute('y1')===v)];}""")
        assert controle[0]==controle[1] and controle[2],controle
        shot('maatcilinder')
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
        assert not fouten,fouten
        p.close()
        print(f'{w}px: weegschaal, blokjes, kogel/ring, scheiden, meniscus en praktijkbeelden in orde')
