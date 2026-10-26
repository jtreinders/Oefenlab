#!/usr/bin/env python3
"""Weerlab stap 4: browsercontrole en screenshots (Playwright).
Start vanuit repository-root: python3 -m http.server 8773
Daarna: python3 overdracht/weerlab/atmosfeer/test-browser.py
"""
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8773/overdracht/weerlab/atmosfeer/"
OUT = Path(__file__).parent / "schermafbeeldingen"

def main():
    OUT.mkdir(exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for width, height in ((1280, 800), (390, 844)):
            page = browser.new_page(viewport={"width": width, "height": height}, device_scale_factor=1)
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            missing = []
            page.on("response", lambda r: missing.append(f"{r.status} {r.url}") if r.status >= 400 and not r.url.endswith("/favicon.ico") else None)
            for file in ("index.html", "vergelijking.html"):
                page.goto(BASE + file, wait_until="networkidle")
                page.locator("canvas").wait_for(state="visible")
                assert page.locator("canvas").count() == 1
                assert page.locator("canvas").evaluate("(c) => c.width > 0 && c.height > 0")
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), f"Horizontale overloop: {file} {width}"
                page.screenshot(path=str(OUT / f"{file[:-5]}-{width}.png"), full_page=True)
                if file == "vergelijking.html":
                    for value in ("laag", "droog", "omgekeerd", "standaard"):
                        page.locator("#scenario").select_option(value)
                        assert "Bergprofiel" in page.locator("#uitleg").inner_text()
                    page.locator("#zon").uncheck()
                    page.locator("#nevel").focus(); page.keyboard.press("End")
                    page.locator("#nevel").focus(); page.keyboard.press("Home")
                    page.locator("#zon").check()
                else:
                    page.locator("#zon").uncheck()
                    page.locator("#nevel").focus(); page.keyboard.press("End")
                    page.locator("#zon").check()
                assert not errors, f"JS-fouten: {errors}"
                assert not missing, f"HTTP-fouten: {missing}"
            page.close()
        browser.close()
    print("OK: twee proefpagina's, 1280/390 px, vier scenario's, bediening, geen JS/HTTP-fouten of horizontale overloop.")

if __name__ == "__main__":
    main()
