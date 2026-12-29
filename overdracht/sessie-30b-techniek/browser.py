"""Start met python3 -m http.server 8000 -d site vanuit de repository."""
from playwright.sync_api import sync_playwright, expect


def zet(schuif, waarde):
    schuif.fill(str(waarde))


def controle(page, lab, breedte):
    fouten = []
    page.on("pageerror", lambda fout: fouten.append(str(fout)))
    page.set_default_timeout(4000)
    page.goto(f"http://localhost:8000/techniek/{lab}lab/?niveau=mbo")
    box = page.locator("#proef30")
    box.locator("summary").first.click()
    svg = box.locator("svg")
    schuiven = box.locator('input[type=range]').all()
    tijd = schuiven[-1]
    keuze = box.locator("select")
    box.locator("details.info summary").click()
    expect(box.locator("details.info p")).to_be_visible()
    box.locator("details.info summary").click()
    if lab == "procesindustrie":
        expect(page.locator("#niv [aria-pressed=true]")).to_have_text("mbo")
        for i in [0, 2, 1]:
            page.locator("#niv button").nth(i).click()
            assert box.locator("#extra30").is_visible() == bool(i)
        zet(tijd, 0)
        assert svg.locator("animate").count() == 0
        zet(tijd, 5)
        assert svg.locator("animate").count() == 2
        keuze.select_option("1")
        assert svg.locator("animate").count() == 1
        schijf = svg.locator('rect[fill="#973825"]')
        voor = schijf.get_attribute("y")
        box.locator("#stappen30").click()
        svg.scroll_into_view_if_needed()
        expect(schijf).not_to_have_attribute("y", voor)
        box.locator("#stappen30").click()
        assert svg.locator("animate").count() == 2
        svg.get_by_text("Veiligheidsklep").click()
        expect(box.locator(".detail30")).to_contain_text("schijf")
        keuze.select_option("2")
        zet(tijd, 24)
        expect(box.locator(".duiding")).to_contain_text("onderschat")
        pauze = box.locator("button").first
    elif lab == "gebouwinstallatie":
        zet(tijd, 20)
        assert svg.locator("#rook animate, #overloop animate").count() == 0
        keuze.select_option("1")
        assert svg.locator("#rook animate").count() == 1
        box.locator("[data-deel]").last.click()
        box.locator("#stappen30").click()
        expect(svg.locator("#overloop animate")).to_have_count(1)
        expect(box.locator("#detail30")).to_contain_text("50,00 L")
        box.locator("#stappen30").click()
        assert svg.evaluate("s=>s.animationsPaused()")
        zet(schuiven[0], 0)
        assert svg.locator("#regen animate,#riool animate,#bodem animate,#overloop animate").count() == 0
        zet(schuiven[0], 10)
        assert svg.locator("#riool animate").count() == 1
        assert svg.locator("#bodem animate,#opslag animate").count() == 0
        zet(tijd, 2)
        vlotter = svg.locator('rect[fill="#ad4b17"]')
        voor = vlotter.get_attribute("y")
        zet(schuiven[0], 60)
        assert vlotter.get_attribute("y") != voor
        pauze = box.locator("#stappen30")
        pauze.click()
    else:
        zet(schuiven[0], 0)
        assert svg.locator("animateTransform").count() == 0
        assert svg.locator("animate").count() == 2
        zet(schuiven[0], 6)
        zet(schuiven[1], 60)
        expect(box.locator("output")).to_contain_text("20,0 kW")
        assert svg.locator("animateTransform").count() > 0
        pauze = box.locator("#beweeg30")
    svg.scroll_into_view_if_needed()
    page.wait_for_timeout(150)
    voor = svg.evaluate("s=>s.getCurrentTime()")
    page.wait_for_timeout(200)
    assert svg.evaluate("s=>s.getCurrentTime()") > voor
    pauze.click()
    assert svg.evaluate("s=>s.animationsPaused()")
    for schuif in schuiven:
        for toets in ["Home", "End"]:
            schuif.press(toets)
            assert box.locator("output").inner_text()
    box.locator("details > summary").filter(has_text="Oefenen").click()
    vragen = box.locator("details details summary").all()
    assert len(vragen) >= (12 if lab == "gebouwinstallatie" else 6)
    for vraag in vragen:
        vraag.click()
    box.locator("summary").first.click()
    page.wait_for_timeout(200)
    assert svg.evaluate("s=>s.animationsPaused()")
    if lab == "procesindustrie":
        page.select_option("#module", "batchreactor")
        expect(page.locator("body")).to_contain_text("Volle batches")
    else:
        page.click("#tab-oefenen")
        expect(page.locator('label[for=oef-niveau]')).to_have_text("Moeilijkheid")
    assert not fouten, fouten
    assert page.evaluate("document.documentElement.scrollWidth") <= breedte
    print(breedte, lab, "OK", flush=True)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
    for breedte in [390, 1280]:
        for lab in ["procesindustrie", "gebouwinstallatie", "installatietechniek"]:
            pagina = browser.new_page(viewport={"width": breedte, "height": 844})
            controle(pagina, lab, breedte)
            pagina.close()
