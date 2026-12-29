"""Start python3 -m http.server 3000 -d site, daarna dit script."""
from playwright.sync_api import sync_playwright, expect

BASE = "http://127.0.0.1:3000/"
def controle(browser, breedte):
    p = browser.new_page(viewport={"width": breedte, "height": 850}, reduced_motion="reduce")
    p.set_default_timeout(5000)
    fouten = []
    p.on("pageerror", lambda e: fouten.append(str(e)))
    p.on("response", lambda r: fouten.append(r.url) if r.status >= 400 else None)
    # Controleer de vragen die werkelijk bij de leerpagina binnenkomen.
    p.add_init_script("""if(location.pathname.startsWith('/leren/')){
      window.banken = {};
      Object.defineProperty(window,'TOETSLAB',{set(t){
        const voegToe=t.add;
        t.add=b=>{window.banken[b.id]=b;voegToe(b)};
        this.motor=t;
      },get(){return this.motor}});
    }""")
    p.goto(BASE + "techniek/autotechnieklab/")
    p.locator("a.leren-link").click()
    keuze = p.locator("header select")
    expect(keuze).to_have_value("vmbo-bk")
    for niveau in ["vmbo-bk", "vmbo-gt", "mbo-23", "mbo-4", "hbo"]:
        if keuze.input_value() != niveau:
            with p.expect_navigation():
                keuze.select_option(niveau)
        expect(keuze).to_have_value(niveau)
        p.locator("#z-all").click()
        assert p.evaluate("""niv=>banken.autotechniek.vragen.length>0 &&
          banken.autotechniek.vragen.every(q=>q.niv.includes(niv))""", niveau)
        kaarten = p.locator('[data-s="flashcards"]')
        if kaarten.is_enabled():
            kaarten.click()
            p.locator("#z-draai").click()
            expect(p.locator("#z-achter")).to_be_visible()
        else:
            assert not p.evaluate("banken.autotechniek.vragen.some(q=>['woord','koppel'].includes(q.type))")
        p.locator('[data-s="toets"]').click()
        expect(p.locator("#z-invoer")).to_be_visible()
        p.locator('[data-z="gok"]').click()
        p.locator("#z-check").click()
        expect(p.locator("#z-qfb")).not_to_be_empty()
        p.locator("#z-none").click()
        p.locator("#z-ldlist input").first.check()
        p.locator('[data-s="inoefenen"]').click()
        for tab in ["Uitleg", "Oefenen"]:
            p.locator("#z-work a[data-venster]").click()
            expect(p.frame_locator("#z-vframe").get_by_role("tab", name=tab, exact=True)).to_have_attribute("aria-selected","true")
            p.locator("#z-vklaar").click()
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        print(breedte, niveau, "OK", flush=True)
    p.goto(BASE + "leren/index.html?lab=vermogenselektronicalab&niveau=vmbo-bk")
    expect(keuze).to_have_value("vmbo-bk")
    expect(p.locator("#p-kies")).to_contain_text("geen kaarten of vragen")
    expect(p.locator("#z-ldlist input")).to_have_count(0)
    assert not fouten, fouten
    p.close()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
    for breedte in (390, 1280):
        controle(browser, breedte)
    browser.close()
