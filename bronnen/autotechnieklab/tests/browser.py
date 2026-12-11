"""Gerichte Chromium-proef. Start vooraf een webserver met site/ als documentroot."""
import os
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

base = os.environ.get("OEFENLAB_TEST_URL", "http://127.0.0.1:3000").rstrip("/")
url = f"{base}/techniek/autotechnieklab/"
modules = {
    "schijfrem": "Remkoppel",
    "trommelrem": "Oplopende schoen",
    "abs": "Slip zonder ABS",
    "esp": "Remwiel",
    "sturen": "Handkoppel",
    "vering": "Geschatte eigenfrequentie",
    "ophanging": "Wielvlucht rechts",
}


def seek(page, seconds):
    page.locator("#tijd").evaluate(
        "(slider, index) => { slider.value = index; slider.dispatchEvent(new Event('input')) }",
        round(seconds / 0.02),
    )


def measurement(page, name):
    return page.locator("#waarden div").filter(has=page.get_by_text(name, exact=True)).locator("dd")


def check_width(page):
    assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")


def choose(page, module):
    page.locator("#module").select_option(module)


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        executable_path=os.environ.get("CHROMIUM_BIN") or None, args=["--no-sandbox"]
    )
    desktop = browser.new_page(viewport={"width": 1280, "height": 900})
    errors = []
    desktop.on("pageerror", lambda error: errors.append(str(error)))
    desktop.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    desktop.on("response", lambda response: errors.append(response.url) if response.status >= 400 else None)
    desktop.on("request", lambda request: errors.append(request.url) if not request.url.startswith(base + "/") else None)
    desktop.goto(url)
    expect(desktop.get_by_role("tab", name="Vrij proberen")).to_have_attribute("aria-selected", "true")
    expect(desktop.get_by_role("link", name="Terug naar Techniek")).to_have_attribute("href", base + "/index.html#vak-techniek")
    for module, measure in modules.items():
        choose(desktop, module)
        before = desktop.locator("#beeld").inner_html()
        seek(desktop, 0.72)
        assert before != desktop.locator("#beeld").inner_html(), module
        expect(measurement(desktop, measure)).to_be_visible()
        assert desktop.locator("#grafieken svg[role=img]").count() >= 2
        check_width(desktop)

    choose(desktop, "schijfrem")
    seek(desktop, 1)
    desktop.locator("#in-pressure").focus()
    desktop.keyboard.press("Home")
    expect(measurement(desktop, "Remdruk")).to_have_text("0 bar")
    expect(measurement(desktop, "Remkoppel")).to_have_text("0 N·m")
    desktop.get_by_role("button", name="Standaardwaarden").click()
    play = desktop.get_by_role("button", name="Afspelen", exact=True)
    play.click()
    desktop.wait_for_function("document.querySelector('#tijd').valueAsNumber >= 8")
    desktop.get_by_role("button", name="Pauzeren", exact=True).click()
    paused = desktop.locator("#tijd").input_value()
    desktop.wait_for_timeout(120)
    assert desktop.locator("#tijd").input_value() == paused
    desktop.get_by_role("button", name="Bewaar meetmoment").click()
    expect(desktop.locator("#proeflijst li")).to_have_count(1)
    desktop.get_by_role("tab", name="Uitleg").click()
    expect(desktop.locator("#staptekst")).to_contain_text("Stap 1 van 4")
    desktop.get_by_role("button", name="Volgende →").click()
    expect(desktop.locator("#staptekst")).to_contain_text("Remdruk bereikt de zuiger")
    desktop.go_back()
    expect(desktop.get_by_role("tab", name="Vrij proberen")).to_have_attribute("aria-selected", "true")
    expect(desktop.locator("#proeflijst li")).to_have_count(1)
    assert desktop.locator("#tijd").input_value() == paused

    choose(desktop, "abs")
    time = desktop.locator("#tijd")
    for surface, with_is_shorter in (("nat", True), ("grind", False)):
        desktop.locator("#in-surface").select_option(surface)
        time.focus()
        time.press("End")
        expect(desktop.locator("#caption")).to_contain_text("staat de auto na")
        get_metres = lambda name: float(measurement(desktop, name).inner_text().split()[0].replace(",", "."))
        assert (get_metres("Afstand met ABS") < get_metres("Afstand zonder ABS")) == with_is_shorter
    desktop.locator("#grafieken svg").first.click(position={"x": 180, "y": 45})
    assert int(time.input_value()) < int(time.get_attribute("max"))

    choose(desktop, "esp")
    seek(desktop, 1.9)
    expect(measurement(desktop, "Remwiel")).to_have_text("linksachter")
    desktop.get_by_role("button", name="Overstuur rechts").click()
    seek(desktop, 1.9)
    expect(measurement(desktop, "Remwiel")).to_have_text("linksvoor")

    choose(desktop, "sturen")
    seek(desktop, 1.24)
    expect(measurement(desktop, "Drukverschil")).to_be_visible()
    desktop.locator("#in-type").select_option("elektrisch")
    expect(measurement(desktop, "Motorstroom")).to_be_visible()
    desktop.locator("#in-type").select_option("uit")
    expect(measurement(desktop, "Hulpkracht")).to_have_text("0 N")

    desktop.goto(url + "#schijfrem/oefen")
    desktop.get_by_role("button", name="Start Schijfrem", exact=True).click()
    questions = desktop.evaluate("""
        async () => {
          const { makeRound } = await import('./vragen.mjs');
          return Object.fromEntries([0, .3, .6, .9].flatMap(n => makeRound('schijfrem', () => n)
              .map(q => [q.prompt, q.correct])));
        }
    """)
    for i in range(6):
        prompt = desktop.locator("#vraag").inner_text()
        desktop.get_by_role("button", name=questions[prompt], exact=True).press("Enter")
        if i == 0:
            desktop.get_by_role("tab", name="Vrij proberen").click()
            desktop.get_by_role("tab", name="Oefenen").click()
            expect(desktop.get_by_role("button", name=questions[prompt], exact=True)).to_have_attribute("aria-pressed", "true")
        desktop.get_by_role("button", name="Controleer").press("Enter")
        expect(desktop.locator("#feedback")).to_contain_text("Goed!")
        desktop.locator("#volgende-vraag").press("Enter")
        if i == 1:
            expect(desktop.locator(".sup")).to_contain_text("Minder hulp")
    expect(desktop.locator("#resultaat")).to_contain_text("resultaat")
    expect(desktop.locator("#werkblad")).to_contain_text("6 van 6 goed")
    desktop.reload()
    expect(desktop.locator(".oefenpad li").first).to_contain_text("Beheerst")
    assert not errors, errors

    phone = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, reduced_motion="reduce")
    phone.add_init_script("Object.defineProperty(window, 'localStorage', { get() { throw new Error('test'); } })")
    phone.goto(url + "#abs/vrij")
    expect(phone.get_by_role("button", name="Afspelen", exact=True)).to_be_hidden()
    phone.locator("#stap").tap()
    expect(phone.locator("#tijdwaarde")).to_have_text("0,1 s")
    check_width(phone)
    phone.set_viewport_size({"width": 320, "height": 780})
    for module in modules:
        choose(phone, module)
        check_width(phone)
    phone.locator("#tab-vrij").press("ArrowRight")
    expect(phone.locator("#tab-uitleg")).to_be_focused()
    expect(phone.get_by_role("tabpanel")).to_have_attribute("aria-labelledby", "tab-uitleg")
    phone.locator("#tab-uitleg").press("ArrowRight")
    phone.get_by_role("button", name="Start Schijfrem", exact=True).click()
    expect(phone.locator("#vraag")).to_be_visible()
    check_width(phone)

    if destination := os.environ.get("OEFENLAB_BEELD"):
        desktop.goto(url)
        seek(desktop, 1)
        desktop.locator("#stage").screenshot(path=Path(destination))
    browser.close()

print("Chromium: zeven modules, onderzoek, uitleg, oefenronde, toetsenbord en 1280/390/320 px geslaagd.")
