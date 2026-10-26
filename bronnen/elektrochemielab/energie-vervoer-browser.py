"""Acceptatietest energielab; Playwright en Chromium vereist."""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parent.parent.parent
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass

def main():
 server=ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=str(ROOT)))
 Thread(target=server.serve_forever,daemon=True).start()
 try:
  with sync_playwright() as p:
   browser=p.chromium.launch()
   for width in [1440,768,390]:
    page=browser.new_page(viewport={"width":width,"height":900})
    errs=[]
    page.on("pageerror",lambda e:errs.append(str(e)))
    page.goto(f"http://127.0.0.1:{server.server_port}/bronnen/elektrochemielab/energie-prototype.html")
    page.locator('[data-tab="vervoer"]').click()
    assert page.locator("#transportBars .transport-line").count()==4
    assert "150" in page.locator("#transportResults").inner_text()
    page.locator("#transportEnergy").fill("180")
    page.locator("#transportCalculate").click()
    assert "75" in page.locator("#transportResults").inner_text()
    assert "3 kg" in page.locator("#transportResults").inner_text()
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),f"Overflow {width}"
    assert not errs,(width,errs)
    page.close()
   browser.close()
   print("Energie-vervoer browseracceptatie geslaagd")
 finally:
  server.shutdown()
if __name__=="__main__": main()
