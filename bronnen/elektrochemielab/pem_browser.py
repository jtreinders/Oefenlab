"""Browsertest PEM-cel, uitvoeren met Playwright/Chromium op repositorycheckout.
python bronnen/elektrochemielab/pem_browser.py
"""
from pathlib import Path
import functools
import http.server
import threading
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parent
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

def main():
    server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Handler,directory=str(ROOT)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch()
            try:
                for width in (1440,768,390):
                    page=browser.new_page(viewport={"width":width,"height":900})
                    errors=[]
                    page.on("pageerror",lambda error:errors.append(str(error)))
                    page.goto(f"http://127.0.0.1:{server.server_port}/energiebronnen-prototype.html")
                    assert page.locator("#pemChallenge").is_hidden()
                    page.locator("#source").select_option("fuelCell")
                    assert page.locator("#pemChallenge").is_hidden(), "Oefeningen mogen niet in Uitleg verschijnen"
                    page.locator('[data-tab="oefenen"]').click()
                    assert page.locator("#pemChallenge").is_visible()
                    assert page.locator("#pemExam").is_visible()
                    page.locator("#pemFreeAnode").fill("H2 -> 2 H+ + 2 e-")
                    page.locator("#pemFreeCathode").fill("O2 + 4 H+ + 4 e- -> 2 H2O")
                    page.locator("#pemFreeTotal").fill("2 H2 + O2 -> 2 H2O")
                    page.locator("#pemFreeForm button").click()
                    for id in ("pemFreeAnode","pemFreeCathode","pemFreeTotal"):
                        assert page.locator("#"+id).get_attribute("aria-invalid")=="false",id
                    page.locator("#pemFreeAnode").fill("H2 -> 2 H+ + e-")
                    page.locator("#pemFreeForm button").click()
                    assert page.locator("#pemFreeAnode").get_attribute("aria-invalid")=="true"
                    page.locator("#source").select_option("secondary")
                    assert page.locator("#pemChallenge").is_hidden()
                    assert page.locator("#pemExam").is_hidden()
                    assert not errors,(width,errors)
                    assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"),f"Overflow at {width}"
                    page.close()
                reduced=browser.new_context(reduced_motion="reduce")
                page=reduced.new_page()
                page.goto(f"http://127.0.0.1:{server.server_port}/energiebronnen-prototype.html")
                page.locator("#source").select_option("fuelCell")
                assert page.locator("#animateParticles").is_disabled()
                reduced.close()
                print("PEM browseracceptatie geslaagd: 1440, 768, 390 px; reduced motion")
            finally: browser.close()
    finally:
        server.shutdown()
        server.server_close()

if __name__=="__main__":main()
