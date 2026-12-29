"""Gerichte werkplaatsproef. Start een HTTP-server met site/ als documentroot."""
import os
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "site/techniek/industriele-meettechniek"
OUTPUT = ROOT / "bronnen/industriele-meettechniek/beelden"
URL = os.environ.get("OEFENLAB_TEST_URL", "http://127.0.0.1:3000").rstrip("/")
ROUTE = URL + "/techniek/industriele-meettechniek/"
SCREENSHOTS = os.environ.get("OEFENLAB_SCREENSHOTS") == "1"
ERRORS = []


def monitor(page):
    page.on("pageerror", lambda exc: ERRORS.append(str(exc)))
    page.on("console", lambda message: ERRORS.append(message.text) if message.type == "error" else None)
    page.on("response", lambda r: ERRORS.append(f"{r.status} {r.url}") if r.status >= 400 else None)
    page.on("request", lambda r: ERRORS.append(f"Extern netwerkverzoek: {r.url}")
            if r.url.startswith(("http:", "https:")) and not r.url.startswith(URL + "/") else None)


def module(page, name):
    page.locator("#module").select_option(name)
    expect(page.locator("body")).to_have_attribute("data-lab", "industriele-meettechniek")


def setting(page, name, value):
    element = page.locator(f'[data-key="{name}"]').first
    element.evaluate("(input, value) => { input.value = value; input.dispatchEvent(new Event('input', {bubbles:true})); }", value)


def readout(page, label):
    return page.locator("#meetwaarden dl").filter(has=page.get_by_text(label, exact=True)).locator("dd")


def no_scroll(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")


def capture(page, name):
    if SCREENSHOTS:
        OUTPUT.mkdir(exist_ok=True)
        page.evaluate("document.fonts.ready")
        page.evaluate("window.scrollTo({top: 0, behavior: 'instant'}); document.activeElement.blur();")
        page.screenshot(path=str(OUTPUT / (name + ".jpg")), type="jpeg", quality=86, animations="disabled")


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("OEFENLAB_CHROMIUM", "/usr/bin/chromium"),
                                 args=["--no-sandbox"])
    desktop = browser.new_page(viewport={"width": 1280, "height": 900}, reduced_motion="reduce")
    monitor(desktop)
    desktop.goto(ROUTE)
    expect(desktop.locator("#tab-vrij")).to_have_attribute("aria-selected", "true")
    expect(desktop.get_by_role("link", name="Terug naar Techniek")).to_be_visible()
    no_scroll(desktop)
    capture(desktop, "desktop-druk")
    desktop.get_by_role("button", name="Installatie", exact=True).click()
    if SCREENSHOTS:
        desktop.locator("#beeld").screenshot(path="/tmp/oefenlab-meettechniek-tegel.png")
        img = Image.open("/tmp/oefenlab-meettechniek-tegel.png").convert("RGB")
        crop = round((img.height - img.width / 2) / 2)
        img.crop((0, crop, img.width, img.height - crop)).resize((480, 240), Image.Resampling.LANCZOS).save(
            LAB / "tegel.jpg", quality=90)

    modules = {
        "druk": ["mano", "bourdon", "membrane"],
        "temperatuur": ["tc", "pt", "ntc", "ir"],
        "debiet": ["venturi", "flange", "rota", "mag", "coriolis"],
        "niveau": ["float", "hydro", "ultra", "radar"],
        "kracht": ["strain", "cell", "bridge"],
        "positie": ["pot", "inductive", "capacitive", "hall"],
        "encoders": ["incremental", "absolute"],
        "trilling": [], "scope": [],
        "signaal": ["ma", "volt", "digital", "convert"],
        "kalibratie": [], "pid": [],
        "analyse": ["spectro", "ph", "ec", "optical"],
    }
    for key, sensors in modules.items():
        module(desktop, key)
        no_scroll(desktop)
        for sensor in sensors:
            desktop.locator('[data-key="sensor"]').select_option(sensor)
            assert desktop.locator("#beeld").evaluate(
                "(canvas) => canvas.getContext('2d').getImageData(300,300,1,1).data[3] === 255")
        desktop.locator("#tab-uitleg").click()
        expect(desktop.get_by_text("Stap 1 van", exact=False)).to_be_visible()
        desktop.get_by_role("button", name="Volgende →", exact=True).click()
        desktop.locator("#tab-oefen").click()
        desktop.get_by_role("button", name="Start", exact=True).click()
        expect(desktop.locator("#vraagnummer")).to_be_visible()
        desktop.locator("#tab-vrij").click()
        if sensors:
            expect(desktop.locator('[data-key="sensor"]')).to_have_value(sensors[-1])
    print("Alle dertien modules, 33 instrumentkeuzen en drie werkvormen op 1280 px")

    module(desktop, "debiet")
    desktop.locator('[data-key="sensor"]').select_option("venturi")
    desktop.locator('[data-key="comparison"]').select_option("coriolis")
    for steps in range(3):
        desktop.locator("#stap").click()
    expect(readout(desktop, "Coriolisdebietmeter · B")).not_to_have_text("—")
    desktop.get_by_role("button", name="Koppel instrument los").click()
    expect(readout(desktop, "Instrument A")).to_have_text("—")
    expect(readout(desktop, "Coriolisdebietmeter · B")).not_to_have_text("—")
    desktop.get_by_role("button", name="Sluit instrument aan").click()
    desktop.locator("#fouten summary").click()
    desktop.locator('[data-key="fault"]').select_option("stuck")
    first = readout(desktop, "Instrument A").inner_text()
    setting(desktop, "speed", 600)
    desktop.locator("#stap").click()
    expect(readout(desktop, "Instrument A")).to_have_text(first)
    desktop.locator('[data-key="fault"]').select_option("open")
    expect(readout(desktop, "Instrument A")).to_have_text("—")
    desktop.locator('[data-key="fault"]').select_option("ok")
    expect(readout(desktop, "Instrument A")).not_to_have_text("—")
    desktop.get_by_role("button", name="Leg meetpunt vast").click()
    expect(desktop.get_by_role("region", name="Vastgelegde meetreeks").get_by_role("table")).to_be_visible()
    with desktop.expect_download() as exported:
        desktop.get_by_role("button", name="Download meetreeks").click()
    csv = exported.value.path().read_text(encoding="utf-8-sig")
    assert "Venturimeter" in csv and "Coriolisdebietmeter" in csv and "Drukverschil" in csv
    desktop.get_by_role("button", name="Trend", exact=True).click()
    expect(desktop.locator("#beeldtitel")).to_have_text("Meettrend")
    desktop.get_by_role("button", name="Doorsnede", exact=True).click()
    desktop.locator("#fouten summary").click()
    desktop.evaluate("scrollTo(0,0)")
    capture(desktop, "desktop-debiet")

    module(desktop, "kalibratie")
    desktop.locator("#fouten summary").click()
    desktop.get_by_role("button", name="Ideale meting").click()
    expect(readout(desktop, "Instrument A")).to_have_text("100 kPa")
    setting(desktop, "offset", 1)
    expect(readout(desktop, "Instrument A")).to_have_text("102 kPa")
    for _ in range(2):
        desktop.get_by_role("button", name="Leg meetpunt vast").click()
    expect(desktop.get_by_text("Herhaalbaarheid s", exact=True)).to_be_visible()
    desktop.get_by_role("button", name="Nul bijstellen", exact=True).click()
    expect(readout(desktop, "Instrument A")).to_have_text("100 kPa")

    module(desktop, "scope")
    expect(desktop.locator("#caption")).to_contain_text("Trigger vergrendeld")
    setting(desktop, "triggerLevel", 6)
    expect(desktop.locator("#caption")).to_contain_text("Vrijlopende")
    setting(desktop, "triggerLevel", 0)
    desktop.locator('[data-key="shape"]').select_option("triangle")
    expect(desktop.locator("#caption")).to_contain_text("Trigger vergrendeld")
    desktop.evaluate("scrollTo(0,0)")
    capture(desktop, "desktop-oscilloscoop")

    module(desktop, "signaal")
    desktop.locator('[data-key="sensor"]').select_option("ma")
    setting(desktop, "high", 0)
    expect(desktop.locator("#caption")).to_contain_text("bovengrens")
    setting(desktop, "high", 2)
    expect(desktop.locator("#caption")).not_to_contain_text("bovengrens")

    module(desktop, "pid")
    desktop.locator('[data-symbol="FIC-101"]').click()
    expect(desktop.locator("#caption")).to_contain_text("FIC ontvangt")
    desktop.locator('[data-key="automatic"]').check()
    desktop.locator("#stap").click()
    assert readout(desktop, "Werkelijke klepstand").inner_text() != "72 %"
    desktop.evaluate("scrollTo(0,0)")
    capture(desktop, "desktop-pid")

    module(desktop, "trilling")
    desktop.get_by_role("button", name="Spectrum", exact=True).click()
    expect(readout(desktop, "Sterkste AC-bin")).to_contain_text("Hz")

    module(desktop, "druk")
    desktop.locator("#tab-vrij").focus()
    desktop.keyboard.press("ArrowLeft")
    expect(desktop.locator("#tab-oefen")).to_have_attribute("aria-selected", "true")
    desktop.get_by_role("radio", name="Overdruk", exact=True).check()
    desktop.get_by_role("button", name="Controleer", exact=True).click()
    expect(desktop.locator("#feedback")).to_contain_text("✓")
    desktop.get_by_role("button", name="Volgende vraag →").click()
    desktop.locator("#answer").fill("120,0")
    desktop.locator("#tab-uitleg").click()
    desktop.locator("#tab-oefen").click()
    expect(desktop.locator("#answer")).to_have_value("120,0")
    desktop.locator("#answer").press("Enter")
    expect(desktop.locator("#feedback")).to_contain_text("✓")
    print("Vergelijking, storingen, registratie, nulcorrectie, trigger, PLC-bereik, gesloten meetkring en oefenfeedback")

    for width in (390, 320):
        mobile = browser.new_page(viewport={"width": width, "height": 844}, is_mobile=True, has_touch=True,
                                  device_scale_factor=1, reduced_motion="reduce")
        monitor(mobile)
        mobile.add_init_script("Object.defineProperty(window, 'localStorage', {get(){throw new Error('test')}})")
        mobile.goto(ROUTE + "#niveau/vrij")
        no_scroll(mobile)
        mobile.locator('[data-key="sensor"]').select_option("radar")
        mobile.locator("#stap").tap()
        expect(readout(mobile, "Instrument A")).not_to_have_text("—")
        if width == 390:
            capture(mobile, "mobiel-radar")
        for key in modules:
            module(mobile, key)
            no_scroll(mobile)
        module(mobile, "pid")
        for tag in ("LT-101", "FT-101", "FIC-101", "TT-101", "FV-101", "P-101"):
            button = mobile.locator(f'[data-symbol="{tag}"]')
            button.tap()
            expect(button).to_have_attribute("aria-pressed", "true")
        no_scroll(mobile)
        mobile.locator("#tab-oefen").tap()
        no_scroll(mobile)
        mobile.close()
    print("Chromium mobiel met tactiele invoer op 390 en 320 px, P&ID-tags en geblokkeerde opslag")

    desktop.locator("#tab-vrij").click()
    moving = browser.new_page(viewport={"width": 1280, "height": 900}, reduced_motion="no-preference")
    monitor(moving)
    moving.goto(ROUTE + "#debiet/vrij")
    before = moving.locator("#beeld").evaluate("(canvas) => canvas.toDataURL()")
    moving.wait_for_function("(before) => document.querySelector('#beeld').toDataURL() !== before", arg=before)
    moving.locator("#pauze").click()
    expect(moving.locator("#pauze")).to_have_attribute("aria-pressed", "true")
    frozen = moving.locator("#tijd").inner_text()
    moving.wait_for_timeout(300)
    expect(moving.locator("#tijd")).to_have_text(frozen)
    moving.close()
    desktop.add_script_tag(path=str(ROOT / "tools/vendor/axe.min.js"))
    violations = desktop.evaluate("async () => (await axe.run()).violations.map(v => [v.id,v.impact])")
    assert not [item for item in violations if item[1] in ("critical", "serious")], violations
    print(f"axe-core Vrij proberen: {violations or 'geen meldingen'}")
    assert not ERRORS, ERRORS
    browser.close()
