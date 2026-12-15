"""Rooktest voor de bestaande leerlingroute, via een lokale site-server."""
import argparse
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--basis", default="http://localhost:3000")
parser.add_argument("--beelden", type=Path)
args = parser.parse_args()
route = args.basis.rstrip("/") + "/natuurkunde/schaal-universum/"

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        executable_path="/usr/bin/chromium",
        args=["--enable-unsafe-swiftshader"],
    )
    desktop = browser.new_page(viewport={"width": 1280, "height": 900}, reduced_motion="reduce")
    desktop.goto(route, wait_until="domcontentloaded")
    desktop.locator('[data-mode="afstand"]').click()
    stage = desktop.locator("#stage")
    slider = desktop.locator("#zoom")
    slider.fill("8")
    initial = float(slider.input_value())
    stage.press("+")
    desktop.wait_for_function("(initial) => +document.querySelector('#zoom').value < initial", arg=initial)
    stage.press("-")
    desktop.wait_for_function("(initial) => +document.querySelector('#zoom').value >= initial", arg=initial)
    stage.press("Control++")
    assert float(slider.input_value()) >= initial
    if args.beelden:
        args.beelden.mkdir(parents=True, exist_ok=True)
        desktop.screenshot(path=args.beelden / "afstanden-toetsenbord-1280.jpg", quality=84)
    desktop.close()

    mobile = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    mobile.goto(route, wait_until="domcontentloaded")
    mobile.locator('[data-mode="3d"]').click()
    canvas = mobile.locator('.s3scene[data-s3="zonnestelsel"] canvas')
    expect(canvas).to_be_visible(timeout=20_000)
    expect(mobile.locator("#laad3d")).to_be_hidden(timeout=20_000)
    canvas.scroll_into_view_if_needed()
    box = canvas.bounding_box()
    x, y = round(box["x"] + box["width"] / 2), round(box["y"] + box["height"] / 2)
    caption = mobile.locator("#caption .f")
    expect(caption).to_have_text("Het zonnestelsel in 3D")
    sun = mobile.locator('.s3scene[data-s3="zonnestelsel"]').get_by_role("button", name="Zon", exact=True)
    before = sun.evaluate("(button) => button.style.transform")

    cdp = mobile.context.new_cdp_session(mobile)
    first = {"x": x - 40, "y": y, "id": 0}
    second = {"x": x, "y": y, "id": 1}
    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [first]})
    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [first, second]})
    cdp.send("Input.dispatchTouchEvent", {
        "type": "touchMove", "touchPoints": [{**first, "x": first["x"] - 30}, second],
    })
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": [first]})
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    expect(caption).to_have_text("Het zonnestelsel in 3D")
    mobile.wait_for_function(
        """before => [...document.querySelectorAll('.s3scene button')]
                   .find(button => button.textContent === 'Zon').style.transform !== before""",
        arg=before,
    )

    mobile.touchscreen.tap(x, y)
    expect(caption).not_to_have_text("Het zonnestelsel in 3D")
    if args.beelden:
        mobile.locator("#v3kies").select_option("jupiter")
        expect(caption).to_have_text("Jupiter")
        mobile.wait_for_timeout(1600)  # Laat de camera uitvliegen voor het screenshot.
        mobile.locator(".viewer-card").screenshot(
            path=args.beelden / "zonnestelsel-aanraken-390.jpg", quality=84,
        )
    browser.close()

print("Chromium: toetsenbordzoom op 1280 px en knijpen gevolgd door aantikken op 390 px geslaagd.")
