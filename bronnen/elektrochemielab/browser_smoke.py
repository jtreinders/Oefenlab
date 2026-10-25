"""Browser-smoke voor Daniellcel. Uitvoeren vanaf repository-hoofdmap:
python -m pip install playwright
python -m playwright install chromium
python bronnen/elektrochemielab/browser_smoke.py
"""
import os
import shutil
import functools
import http.server
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

APP_DIR = Path(__file__).resolve().parent
SCREEN_DIR = APP_DIR / 'screenshots'
SCREEN_DIR.mkdir(exist_ok=True)

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

def main():
    handler = functools.partial(QuietHandler, directory=str(APP_DIR.parents[1]))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(headless=True, executable_path=os.environ.get("CHROMIUM_PATH") or shutil.which("chromium"))
            try:
                for width, height in [(1440, 1000), (768, 1024), (390, 844)]:
                    context = browser.new_context(viewport={"width": width, "height": height})
                    page = context.new_page()
                    failures = []
                    page.on("pageerror", lambda error: failures.append(str(error)))
                    page.goto(f"http://127.0.0.1:{server.server_port}/bronnen/elektrochemielab/daniellcel-prototype.html")
                    page.evaluate("document.fonts.ready")
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), "Horizontal overflow"
                    page.screenshot(path=str(SCREEN_DIR / f"daniellcel-{width}-begin.png"), full_page=True)
                    page.locator("#leftReaction").select_option("oxidation")
                    page.locator("#rightReaction").select_option("reduction")
                    page.locator("#wire").click()
                    page.locator("#salt").click()
                    assert not page.locator("#play").is_disabled(), "Play must enable for valid closed cell"
                    assert "1,10" in page.locator("#voltmeter").text_content(), "Incorrect standard potential display"
                    page.locator("#simulationSpeed").select_option("2")
                    page.locator("#play").click()
                    assert "Pauzeren" in page.locator("#play").inner_text()
                    page.wait_for_timeout(700)
                    page.screenshot(path=str(SCREEN_DIR / f"daniellcel-{width}-werkend.png"), full_page=True)
                    page.locator("#play").click()
                    assert "Afspelen" in page.locator("#play").inner_text()
                    page.locator("#rightReaction").select_option("oxidation")
                    assert page.locator("#play").is_disabled(), "Wrong reaction cannot run"
                    page.locator("#reset").click()
                    assert page.locator("#simulationSpeed").input_value() == "1"
                    assert page.locator("#leftReaction").input_value() == ""
                    assert page.locator("#rightReaction").input_value() == ""
                    assert not failures, f"JavaScript errors at {width}px: {failures}"
                    context.close()
                reduced = browser.new_context(reduced_motion="reduce")
                page = reduced.new_page()
                page.goto(f"http://127.0.0.1:{server.server_port}/bronnen/elektrochemielab/daniellcel-prototype.html")
                page.locator("#leftReaction").select_option("oxidation")
                page.locator("#rightReaction").select_option("reduction")
                page.locator("#wire").click()
                page.locator("#salt").click()
                assert page.locator("#play").is_disabled(), "Reduced-motion should suppress animation"
                reduced.close()
                print("Daniellcel browser-smoke OK: desktop, tablet, mobile, reduced-motion")
                print(f"Screenshots opgeslagen in {SCREEN_DIR}")
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()

if __name__ == "__main__":
    main()
