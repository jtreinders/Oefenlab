"""Gerichte Chromium-proeven. Serveer site/ en geef de basis-URL mee."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
LABS = ("scheepvaarttechnieklab", "luchtvaarttechnieklab")
OVERVIEWS = {
    LABS[0]: ("drijfvermogen", "ballast", "scheepsschroef", "cavitatie", "onderzeeers"),
    LABS[1]: ("vleugelprofielen", "stuurvlakken", "straalmotoren", "helikoptertechniek", "landingsgestellen"),
}


def url_for(base, lab, fragment=""):
    return f"{base}/techniek/{lab}/#{fragment}"


def no_overflow(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url


def check_page(page, base, lab, size):
    page.goto(url_for(base, lab))
    assert page.get_by_role("tab", name="Vrij proberen").get_attribute("aria-selected") == "true"
    page.get_by_role("link", name="Terug naar Techniek").wait_for()
    ids = page.locator("#module option").evaluate_all("(options) => options.map(o=>o.value)")
    assert len(set(ids)) == len(ids) and len(ids) >= 10
    assert ("roerdoorsnede" if lab == LABS[0] else "vluchtfasen") in ids
    for module in ids:
        page.select_option("#module", module)
        no_overflow(page)
        assert page.locator("#scene path").count() > 5
        assert page.locator("#readout dd").count() >= 5
        assert page.locator("#pause").inner_text() == "Afspelen"
        field = page.locator("input[type=range]").first
        old = field.input_value()
        field.press("Home")
        assert field.input_value() != old or field.input_value() == field.get_attribute("min")
        for view in range(1, page.locator("#view option").count()):
            page.select_option("#view", index=view)
            assert page.locator("#plot path").count() >= 8
            page.locator("#graph-table summary").click()
            assert page.locator("#points tbody tr").count() > 0
            page.locator("#graph-table summary").click()
            no_overflow(page)
        page.select_option("#view", "scene")
        page.locator("#componentos summary").click()
        page.locator("#component-buttons button").last.click()
        assert page.locator("#component-caption").inner_text()
        page.locator("#componentos summary").click()
        page.get_by_role("tab", name="Uitleg").click()
        page.locator("#next").click()
        assert "Stap 2" in page.locator("#work").inner_text()
        page.get_by_role("tab", name="Uitleg").press("ArrowRight")
        assert page.get_by_role("tab", name="Oefenen").get_attribute("aria-selected") == "true"
        # Oefenen op het model (uitgebreid getest in bronnen/tests/techniek-werkbank-oefenen-browser.py).
        page.locator(".path [data-start]").first.click()
        assert page.locator("#scene").is_visible()
        kaart = page.locator(".oef-actief")
        if kaart.locator(".choice:not(:disabled)").count():
            kaart.locator(".choice:not(:disabled)").first.click()
        else:
            kaart.get_by_role("button", name="Controleer", exact=True).click()
        assert page.locator("#work .fb:not(:empty)").count()
        no_overflow(page)
        page.get_by_role("tab", name="Vrij proberen").click()
        assert field.input_value() == field.get_attribute("min")
    print(f"{lab} · Chromium {size} px · {len(ids)} onderdelen, alle grafieken en werkvormen")


def exercise_round(page, base, lab):
    """Speel een hele ronde in Oefenen (steeds het eerste antwoord) en controleer de voortgang na herladen."""
    page.goto(url_for(base, lab, OVERVIEWS[lab][0]+"/oefen"))
    page.locator(".path [data-start]").first.click()
    for _ in range(80):
        if page.locator(".sumgrid").count():
            break
        if page.locator("#oef-volgende").count():
            page.locator("#oef-volgende").click()
            continue
        kaart = page.locator(".oef-actief")
        if kaart.locator(".choice:not(:disabled)").count():
            kaart.locator(".choice:not(:disabled)").first.click()
        elif kaart.locator("input:not([type=range])").count():
            kaart.locator("input").fill("1")
            kaart.get_by_role("button", name="Controleer", exact=True).click()
        else:
            kaart.get_by_role("button", name="Controleer", exact=True).click()
    assert page.locator(".reslist li").count() == 6
    page.reload()
    assert "beste:" in page.locator("#work .path").inner_text()


def animation(page, base):
    page.goto(url_for(base, LABS[0], "ballast/vrij"))
    page.evaluate("""() => {
      window.paints=0;
      new MutationObserver(()=>window.paints++).observe(document.querySelector('#scene'), {childList:true});
    }""")
    page.wait_for_timeout(1200)
    paints=page.evaluate("window.paints")
    assert 8 <= paints <= 27, paints
    page.locator("#pause").click()
    still=page.evaluate("window.paints")
    page.wait_for_timeout(200)
    assert page.evaluate("window.paints") == still
    page.locator("#step").click()
    assert page.evaluate("window.paints") == still+1
    page.locator("#pause").click()
    page.locator(".docent").evaluate("el=>el.scrollIntoView({block:'start'})")
    page.set_viewport_size({"width":390,"height":420})
    page.locator(".docent").evaluate("el=>el.scrollIntoView({block:'start'})")
    page.wait_for_timeout(350)
    still=page.evaluate("window.paints")
    page.wait_for_timeout(400)
    assert page.evaluate("window.paints")==still
    print(f"Animatie Chromium · {paints} hertekeningen in 1,2 s, stil bij pauze en buiten beeld")


def captures(browser, base):
    page=browser.new_page(viewport={"width":1280,"height":1020},reduced_motion="reduce")
    for lab in LABS:
        folder=ROOT/"overdracht"/lab/"beelden"
        folder.mkdir(parents=True,exist_ok=True)
        for i,module in enumerate(OVERVIEWS[lab]):
            page.goto(url_for(base,lab,module+"/vrij"))
            if module=="landingsgestellen":
                page.locator("#action").click()
                page.locator("#step").click()
            if module=="cavitatie":
                page.locator("[data-preset]").nth(1).click()
                page.locator("#step").click()
            page.evaluate("document.fonts.ready")
            if i==0:
                page.screenshot(path=folder/"desktop.jpg",type="jpeg",quality=84)
            else:
                page.locator("#scene").screenshot(path=folder/(module+".jpg"),type="jpeg",quality=88)
        page.set_viewport_size({"width":390,"height":900})
        page.goto(url_for(base,lab,OVERVIEWS[lab][0]+"/vrij"))
        page.evaluate("document.fonts.ready")
        page.screenshot(path=folder/"telefoon.jpg",type="jpeg",quality=83)
        page.set_viewport_size({"width":1280,"height":1020})
        module="drijfvermogen" if lab==LABS[0] else "stuurvlakken"
        page.goto(url_for(base,lab,module+"/vrij"))
        page.locator("#scene").wait_for()
        page.add_style_tag(content="#drawing {width:480px} #scene{width:480px;height:270px}")
        area=page.locator("#scene").bounding_box()
        page.screenshot(path=ROOT/"site"/"techniek"/lab/"tegel.jpg",type="jpeg",quality=88,
                        clip={"x":area["x"],"y":area["y"]+15,"width":480,"height":240})
    page.close()


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url",default="http://localhost:3000")
    parser.add_argument("--chromium")
    parser.add_argument("--screenshots",action="store_true")
    args=parser.parse_args()
    base=args.url.rstrip("/")
    problems=[]
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=args.chromium,args=["--no-sandbox"])
        for size in (1280,768,390,320):
            options={"viewport":{"width":size,"height":960},"reduced_motion":"reduce"}
            if size<880:
                options.update(has_touch=True,is_mobile=True)
            page=browser.new_page(**options)
            page.on("pageerror",lambda e:problems.append(str(e)))
            page.on("response",lambda r:problems.append(f"{r.status} {r.url}") if r.status>=400 else None)
            page.on("request",lambda r:problems.append(r.url) if not r.url.startswith(base+"/") else None)
            for lab in LABS:
                check_page(page,base,lab,size)
            page.close()
        page=browser.new_page(reduced_motion="reduce")
        page.on("pageerror",lambda e:problems.append(str(e)))
        for lab in LABS:
            exercise_round(page,base,lab)
            page.goto(url_for(base,lab,OVERVIEWS[lab][0]+"/vrij"))
            page.locator("#save-measure").click()
            assert page.locator("#compare table").is_visible()
            page.locator("#clear-measure").click()
            assert page.locator("#compare").is_hidden()
            page.add_script_tag(path=ROOT/"tools"/"vendor"/"axe.min.js")
            violations=page.evaluate("async ()=> (await axe.run()).violations.filter(v=>['serious','critical'].includes(v.impact)).map(v=>({id:v.id, nodes:v.nodes.map(n=>n.target)}))")
            assert not violations,violations
        page.close()
        page=browser.new_page(viewport={"width":1280,"height":1000},reduced_motion="no-preference")
        animation(page,base)
        page.close()
        blocked=browser.new_page(reduced_motion="reduce")
        blocked.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('testblokkade')}})")
        blocked.goto(url_for(base,LABS[1],"cabinedruk/vrij"))
        blocked.locator("#step").click()
        assert blocked.locator("#scene path").count()>6
        blocked.close()
        if args.screenshots:
            captures(browser,base)
        assert not problems, problems
        browser.close()
    print("Oefenrondes, toetsenbord, vergelijking A/B, opslagblokkade, axe, lokale verzoeken en bediening geslaagd.")


if __name__=="__main__":
    main()
