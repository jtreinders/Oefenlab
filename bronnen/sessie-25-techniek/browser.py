"""Speel Techniek sessie 25 af in Chromium. Serveer site/ als documentroot."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

parser=argparse.ArgumentParser()
parser.add_argument("--url",default="http://127.0.0.1:3000")
parser.add_argument("--browser",default="/usr/bin/chromium")
parser.add_argument("--beelden",type=Path)
args=parser.parse_args()
las="laslab/verdieping.html"
fabricage="fabricagelab/"
proeven=[
    (las,"laser",{"energie":"88"},"Optiek",3600,"laser-optiek"),
    (las,"autogeen",{"vlam":"Carburerend"},"Gasmengkamer",3300,"autogeen-mengkamer"),
    (las,"onderpoeder",{},"Boog onder het poeder",4200,"onderpoeder-boog"),
    (las,"wrijvingsroer",{},"Materiaal rond de pen",4200,"roerzone"),
    (las,"lasnaadfouten",{"fout":"Slakinsluiting"},"Vergrote macrodoorsnede",7200,"lasfout-slak"),
    (las,"penetrant",{},"Doorsnede",7300,"penetrant-indicatie"),
    (las,"magnetisch",{},"Veldrichting van boven",4900,"magnetisch-deeltjes"),
    (las,"ultrasoon",{},"Doorsnede en live grafiek",4800,"ultrasoon-echo"),
    (las,"radiografisch",{"fout":"Dichte insluiting"},"Virtueel filmbeeld",4600,"radiografisch-film"),
    (fabricage,"snijbranden",{},"Snijzone vergroot",1700,"snijbranden-front"),
    (fabricage,"plasma",{},"Snijzone vergroot",1500,"plasma-mondstuk"),
    (fabricage,"straalsnijden",{},"Snijzone vergroot",1500,"laser-snijzone"),
    (fabricage,"straalsnijden",{"proces":"Waterstraalsnijden"},"Hogedrukpomp",350,"waterpomp-aanzuigen"),
    (fabricage,"straalsnijden",{"proces":"Waterstraalsnijden"},"Snijmondstuk",1400,"water-mondstuk"),
    (fabricage,"verbinden",{"type":"Bout"},"Schroefdraad vergroot",4500,"bout-klemming"),
    (fabricage,"verbinden",{"type":"Klinknagel"},"Doorsnede",5150,"klink-sluitkop"),
    (fabricage,"verbinden",{"type":"Blindklinknagel"},"Doorsnede",5650,"blindklink-sluitkop"),
    (fabricage,"verbinden",{"type":"Lijm","belasting":"Pel","last":"1700"},"Doorsnede",8100,"lijm-pelbreuk"),
    (fabricage,"verbinden",{"type":"Hardsoldeer"},"Doorsnede",3250,"hardsolderen-spleet"),
    (fabricage,"warmtebehandeling",{"proces":"Oppervlakteharden"},"Temperatuurverloop",5200,"warmtebehandeling-huid")
]
if args.beelden:
    args.beelden.mkdir(parents=True,exist_ok=True)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=args.browser)
    for breedte in (1280,390):
        context=browser.new_context(viewport={"width":breedte,"height":920},reduced_motion="reduce",
                                    is_mobile=breedte==390,has_touch=breedte==390)
        page=context.new_page()
        page.clock.install()
        fouten=[]
        page.on("pageerror",lambda fout:fouten.append(str(fout)))
        page.on("console",lambda m:fouten.append(m.text) if m.type=="error" else None)
        page.on("request",lambda req:fouten.append("Extern: "+req.url) if not req.url.startswith(args.url) else None)
        page.on("response",lambda res:fouten.append(f"{res.status} {res.url}") if res.status>=400 else None)
        svg=page.locator("#machine")

        def open_lab(route,onderdeel):
            page.goto(f"{args.url}/techniek/{route}#{onderdeel}/vrij")
            expect(page.locator("#module")).to_have_value(onderdeel)
            expect(page.locator("#play")).to_have_text("Speel af")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"),(breedte,onderdeel)
            page.locator("#reset").click()

        def beeld(naam,mobiel=False):
            if args.beelden and (breedte==1280 or mobiel):
                if breedte==1280:
                    svg.screenshot(path=args.beelden/f"{naam}-{breedte}.jpg",quality=87)
                else:
                    page.screenshot(path=args.beelden/f"{naam}-{breedte}.jpg",quality=86,full_page=True)

        def speel(ms):
            page.locator("#play").click()
            page.clock.run_for(ms)
            page.locator("#play").click()

        for route,module,params,overlay,t,naam in proeven:
            open_lab(route,module)
            for veld,waarde in params.items():
                invoer=page.locator("#p-"+veld)
                if invoer.evaluate("e=>e.tagName")== "SELECT":
                    invoer.select_option(waarde)
                else:
                    invoer.evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));}",waarde)
            knop=page.locator(f'#snijdetails button[value="{overlay}"]')
            if knop.count() and knop.is_visible():
                knop.focus()
                page.keyboard.press("Enter")
                expect(knop).to_have_attribute("aria-pressed","true")
            elif page.locator("#overlay").is_visible():
                page.locator("#overlay").select_option(overlay)
            begin=svg.inner_html()
            speel(t)
            assert svg.inner_html()!=begin,(breedte,naam,"speelt niet")
            assert "NaN" not in svg.inner_html(),naam
            stil=svg.inner_html()
            page.clock.run_for(240)
            assert stil==svg.inner_html(),(breedte,naam,"pauze")
            beeld(naam,mobiel=naam in ("autogeen-mengkamer","ultrasoon-echo","water-mondstuk"))
            if naam=="waterpomp-aanzuigen":
                expect(svg).to_contain_text("Aanzuigslag")
                speel(800)
                expect(svg).to_contain_text("Persslag")
                beeld("waterpomp-persen")
            if naam=="laser-optiek":
                page.locator("#overlay").select_option("Doorsnede")
                beeld("laser-smeltbad",mobiel=True)
            if naam=="ultrasoon-echo":
                expect(page.locator("#meting")).to_contain_text("Achterwandecho ontvangen")
                assert "16,27 µs" in page.locator("#meting").inner_text()
                page.locator("#p-positie").evaluate("e=>{e.value=20;e.dispatchEvent(new Event('input',{bubbles:true}));}")
                expect(page.locator("#meting dd").first).to_have_text("0,00 µs")
                speel(4800)
                expect(page.locator("#meting dd").nth(1)).to_have_text("—")
                expect(page.locator("#meting dd").nth(2)).to_have_text("16,27 µs")
            if naam=="warmtebehandeling-huid":
                for andere in ("Microstructuur","Fe–C-fasendiagram","TTT-schema"):
                    page.locator("#overlay").select_option(andere)
                    assert svg.inner_html()!=stil
                for proces in ("Harden","Ontlaten","Gloeien","Normaliseren"):
                    page.locator("#p-proces").select_option(proces)
                    page.locator("#overlay").select_option("Microstructuur")
                    voor=svg.inner_html()
                    speel(8000)
                    assert svg.inner_html()!=voor,proces
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"),(breedte,module)

        open_lab(las,"ultrasoon")
        meettijd=page.locator("#meting dd").first
        speel(880)
        normaal=float(meettijd.inner_text().split()[0].replace(",","."))
        page.locator("#reset").click()
        page.locator("#slow").click()
        speel(880)
        traag=float(meettijd.inner_text().split()[0].replace(",","."))
        assert .16 < traag/normaal < .39, (breedte,normaal,traag)
        page.locator("#slow").click()

        open_lab(las,"laser")
        page.locator("#slow").click()
        expect(page.locator("#slow")).to_have_attribute("aria-pressed","true")
        speel(1000)
        pause=svg.inner_html()
        page.locator("#step").click()
        assert svg.inner_html()!=pause
        page.locator("#p-energie").focus()
        page.keyboard.press("ArrowRight")
        waarde=page.locator("#p-energie").input_value()
        page.get_by_role("tab",name="Uitleg").click()
        page.locator("#explain-next").click()
        expect(page.locator("#work")).to_contain_text("Stap 2")
        page.get_by_role("tab",name="Oefenen").click()
        page.locator(".path [data-start]").first.click()
        expect(page.locator(".qhead")).to_be_visible()
        page.get_by_role("tab",name="Vrij proberen").click()
        expect(page.locator("#p-energie")).to_have_value(waarde)
        page.reload()
        expect(page.locator("#p-energie")).to_have_value(waarde)

        open_lab(las,"visueel")
        page.locator("#inspectie-foto").select_option("1")
        expect(svg.locator("image")).to_have_attribute("href","beelden/inspectie-buis.webp")
        voor=svg.inner_html()
        page.locator("#inspectie-zoom").focus()
        page.keyboard.press("ArrowRight")
        assert voor!=svg.inner_html()
        page.locator("#inspectie-notitie").fill("B: hoogteverschil midden in de rups.")
        page.locator("#inspectie-bewaar").click()
        expect(page.locator("#inspectie-status")).to_contain_text("opgeslagen")
        beeld("visueel-foto",mobiel=True)
        page.reload()
        page.locator("#inspectie-foto").select_option("1")
        expect(page.locator("#inspectie-notitie")).to_have_value("B: hoogteverschil midden in de rups.")
        page.goto(f"{args.url}/techniek/laslab/")
        page.get_by_role("link",name="Meer lasprocessen en lasonderzoek").click()
        expect(page.locator("#module")).to_have_value("laser")
        assert page.get_by_role("link",name="Terug naar Techniek").count()
        assert not fouten,(breedte,fouten)
        print(f"Chromium {breedte}px · {len(proeven)} afspeelproeven, detailbediening, pauze, stap, alle werkvormen en foto-inspectie")
        context.close()
    browser.close()
