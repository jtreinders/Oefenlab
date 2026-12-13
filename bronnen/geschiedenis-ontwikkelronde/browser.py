"""Gerichte browserproeven. Serveer site/ en voer dit bestand uit met Playwright."""
import os
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[2]
BASE = os.environ.get("GESCHIEDENIS_URL", "http://127.0.0.1:3000")
LABS = ("tijdreislab", "industriele-revolutie", "handelslab")


def open_lab(page, lab, query=""):
    page.goto(f"{BASE}/geschiedenis/{lab}/{query}")
    expect(page.locator("#caption strong")).to_be_visible()


def select(page, name, value):
    page.locator(f'#vrij select[name="{name}"]').select_option(value)


def action(page, name):
    page.locator(f'[data-action="{name}"]:visible').click()


def tab(page, name):
    return page.get_by_role("tab", name=name, exact=True)


def check_layout(page, width, lab):
    page.set_viewport_size({"width": width, "height": 900})
    open_lab(page, lab)
    expect(tab(page, "Vrij proberen")).to_have_attribute("aria-selected", "true")
    assert page.evaluate("document.documentElement.scrollWidth") == width
    expect(page.get_by_role("link", name="Terug naar Geschiedenis")).to_have_attribute(
        "href", f"{BASE}/index.html#vak-geschiedenis"
    )


def atlas(page):
    open_lab(page, LABS[0])
    select(page, "view", "lage")
    select(page, "compare", "3")
    expect(page.locator("#legenda")).to_contain_text("Omvang in 1815")
    page.get_by_role("button", name="1815", exact=True).click()
    expect(page.locator("#compare-note")).to_contain_text("ander peiljaar")
    select(page, "view", "wereld")
    page.get_by_role("button", name="1648", exact=True).click()
    select(page, "place", "Batavia")
    expect(page.locator("#atlas-place")).to_contain_text("machtscentrum")
    select(page, "theme", "trade")
    expect(page.locator('[name="compare"]')).to_be_disabled()
    action(page, "play")
    expect(page.locator("#caption strong")).to_contain_text("1815", timeout=3500)
    action(page, "play")
    page.reload()
    expect(page.locator("#caption strong")).to_contain_text("1815")
    expect(page.locator('[name="view"]')).to_have_value("wereld")


def zoom(page):
    open_lab(page, LABS[0])
    select(page, "view", "lage")
    stand = page.locator(".kaartzoom-stand")
    expect(stand).to_contain_text("Zoom 1×")
    expect(page.get_by_role("button", name="Uitzoomen")).to_be_disabled()
    page.get_by_role("button", name="Inzoomen").click()
    expect(stand).to_contain_text("Zoom 1.6×")
    expect(stand).to_contain_text("1:10m")
    page.locator("#beeld").focus()
    page.keyboard.press("+")
    page.keyboard.press("ArrowUp")
    expect(stand).to_contain_text("Zoom 2.6×")
    page.keyboard.press("0")
    expect(stand).to_contain_text("Zoom 1×")
    # Knijpen met twee vingers (aanraking nagebootst met pointer-events).
    page.evaluate("""() => {
      const c = document.getElementById('beeld');
      const r = c.getBoundingClientRect();
      const mx = r.left + r.width / 2, my = r.top + r.height / 2;
      const ev = (type, id, x) => c.dispatchEvent(new PointerEvent(type, {pointerId: id, pointerType: 'touch',
        clientX: x, clientY: my, bubbles: true, isPrimary: id === 1}));
      ev('pointerdown', 1, mx - 20); ev('pointerdown', 2, mx + 20);
      for (let i = 1; i <= 5; i++) { ev('pointermove', 1, mx - 20 - i * 12); ev('pointermove', 2, mx + 20 + i * 12); }
      ev('pointerup', 1, mx - 80); ev('pointerup', 2, mx + 80);
    }""")
    assert "Zoom 1×" not in stand.inner_text(), stand.inner_text()
    # Slepen met de muis verschuift de kaart en kiest geen plaats.
    before = page.locator('#vrij [name="place"]').input_value()
    box = page.locator("#beeld").bounding_box()
    page.mouse.move(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    page.mouse.down()
    page.mouse.move(box["x"] + box["width"] / 2 + 80, box["y"] + box["height"] / 2 + 30, steps=6)
    page.mouse.up()
    assert page.locator('#vrij [name="place"]').input_value() == before
    # Een ander gebied begint weer passend.
    select(page, "view", "europa")
    expect(stand).to_contain_text("Zoom 1×")
    expect(stand).to_contain_text("1:50m")


def industry(page):
    open_lab(page, LABS[1])
    select(page, "preset", "spoor")
    page.locator('#vrij [name="housing"]').fill("12")
    for _ in range(13):
        action(page, "advance")
    expect(page.locator("#caption strong")).to_contain_text("1845")
    expect(page.locator("#city-feedback")).to_contain_text("te weinig woonplekken")
    action(page, "pin")
    expect(page.get_by_role("table")).to_contain_text("Vergelijking in 1845")
    page.get_by_role("button", name="Grafiek", exact=True).click()
    page.locator('[name="graph"]').select_option("housing")
    expect(page.locator("#legenda")).to_contain_text("Bewaard scenario")
    select(page, "law", "strict")
    expect(page.locator("#caption strong")).to_contain_text("1845")
    action(page, "reset")
    action(page, "play")
    expect(page.locator("#caption strong")).to_contain_text("1785", timeout=2600)
    action(page, "play")
    page.reload()
    expect(page.locator("#caption strong")).to_contain_text("1785")
    expect(page.locator('[name="law"]')).to_have_value("strict")
    expect(page.get_by_role("table")).to_contain_text("Bewaard")


def trade(page):
    open_lab(page, LABS[2])
    select(page, "route", "4")
    select(page, "leg", "1")
    expect(page.locator("#caption")).to_contain_text("rond de Kaap")
    select(page, "mode", "zeilschip")
    page.locator('[name="delay"]').fill("50")
    expect(page.locator("#caption")).to_contain_text("188 dagen")
    action(page, "flow")
    expect(page.locator('[data-action="flow"]')).to_have_attribute("aria-pressed", "true")
    action(page, "flow")
    expect(page.locator('[data-action="flow"]')).to_have_attribute("aria-pressed", "false")
    select(page, "route", "3")
    select(page, "layer", "power")
    expect(page.locator("#caption")).to_contain_text("onder dwang")
    expect(page.locator("#trade-transport")).to_be_hidden()
    expect(page.locator("#trade-forced")).to_be_visible()
    select(page, "perspective", "2")
    expect(page.locator("#trade-perspective")).to_contain_text("marrons")
    page.reload()
    expect(page.locator('[name="leg"]')).to_have_value("1")
    expect(page.locator('[name="perspective"]')).to_have_value("2")


def workforms(page, lab):
    open_lab(page, lab)
    tab(page, "Vrij proberen").focus()
    page.keyboard.press("ArrowRight")
    expect(tab(page, "Uitleg")).to_be_focused()
    expect(page.get_by_role("heading", name="Stap voor stap")).to_be_visible()
    before = page.locator("#caption strong").inner_text()
    action(page, "lesson-next")
    assert page.locator("#caption strong").inner_text() != before
    page.keyboard.press("Tab")
    tab(page, "Oefenen").click()
    action(page, "start")
    answers = {
        "tijdreislab": [0, 1, 2, 0, 1, 2],
        "industriele-revolutie": [0, 1, 2, 0, 1, 2],
        "handelslab": [0, 1, 2, 0, 1, 2],
    }[lab]
    for index, answer in enumerate(answers):
        action(page, "inspect")
        if index == 2 and page.locator('[data-action="inspect-alternate"]').count():
            display = page.locator("#caption").inner_text()
            action(page, "inspect-alternate")
            assert page.locator("#caption").inner_text() != display
        option = lambda value: page.locator(f'#oefen input[name="answer"][value="{value}"]')
        if index == 0:
            option((answer + 1) % 3).check()
            page.get_by_role("button", name="Controleer").click()
            expect(page.locator("#oefen .fb")).to_contain_text("Probeer opnieuw")
            tab(page, "Vrij proberen").click()
            tab(page, "Oefenen").click()
            expect(page.locator("#oefen .fb")).to_contain_text("Probeer opnieuw")
        option(answer).check()
        page.get_by_role("button", name="Controleer").click()
        expect(page.locator("#oefen .fb")).to_contain_text("Goed.")
        action(page, "practice-next")
    expect(page.locator("#oefen")).to_contain_text("5 van 6 in één keer goed.")
    page.reload()
    tab(page, "Oefenen").click()
    expect(page.locator("#oefen")).to_contain_text("Beste resultaat op dit niveau: 5")
    page.locator("#niveau").select_option("verdieping")
    expect(page.locator("#oefen")).to_contain_text("Beste resultaat op dit niveau: 0")
    tab(page, "Vrij proberen").click()
    expect(page.locator('[id$="-deep"]:visible')).to_be_visible()


def main():
    errors = []
    with sync_playwright() as playwright:
        engine = os.environ.get("GESCHIEDENIS_BROWSER", "chromium")
        executable = os.environ.get("GESCHIEDENIS_EXECUTABLE")
        browser = getattr(playwright, engine).launch(executable_path=executable)
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("requestfailed", lambda request: errors.append(request.url))
        page.on("request", lambda request: errors.append(request.url)
                if not request.url.startswith((BASE, "data:")) else None)
        page.on("response", lambda response: errors.append(f"{response.status} {response.url}")
                if response.status >= 400 else None)
        for lab in LABS:
            for width in (320, 390, 1280):
                check_layout(page, width, lab)
            page.add_script_tag(path=str(ROOT / "tools/vendor/axe.min.js"))
            violations = page.evaluate("async () => (await axe.run()).violations"
                                       ".filter(v => ['serious','critical'].includes(v.impact))"
                                       ".map(v => [v.id,v.nodes.map(n => n.target)])")
            assert not violations, (lab, violations)
            workforms(page, lab)
            print(f"{lab}: drie breedtes, toetsenbordtabs, uitleg, oefenronde, opslag en axe")
        page.set_viewport_size({"width": 390, "height": 900})
        for check in (atlas, zoom, industry, trade):
            check(page)
            print(f"{check.__name__}: mobiele bediening en labspecifieke waarden")
        blocked = browser.new_page(viewport={"width": 390, "height": 900}, reduced_motion="reduce")
        blocked.add_init_script("Object.defineProperty(window, 'localStorage', "
                                "{ get() { throw new Error('opslag dicht'); } });")
        for lab in LABS:
            open_lab(blocked, lab)
            tab(blocked, "Oefenen").click()
            action(blocked, "start")
        open_lab(blocked, LABS[2])
        expect(blocked.locator('[data-action="flow"]')).to_be_hidden()
        open_lab(blocked, LABS[0], "?werkvorm=uitleg")
        expect(tab(blocked, "Uitleg")).to_have_attribute("aria-selected", "true")
        print("Alle labs: geblokkeerde opslag. Handelsroutes: minder beweging. Grenzen door de tijd: uitlegdeeplink.")
        assert not errors, errors
        browser.close()


if __name__ == "__main__":
    main()
