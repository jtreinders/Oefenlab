#!/usr/bin/env python3
"""Browseracceptatie Amfolyten. Vereist playwright en geïnstalleerd Chromium.
Start: python3 bronnen/amfolyten/browser-regressie.py
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
ROOT=Path(__file__).resolve().parents[2]

def run():
 server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(ROOT/"site")))
 thread=Thread(target=server.serve_forever,daemon=True)
 thread.start()
 try:
  with sync_playwright() as p:
   browser=p.chromium.launch(headless=True)
   for label,width,height in [("desktop",1440,900),("tablet",820,1180),("mobiel",390,844)]:
    page=browser.new_page(viewport={"width":width,"height":height})
    errors=[]
    page.on("pageerror",lambda err:errors.append(str(err)))
    page.goto(f"http://127.0.0.1:{server.server_port}/scheikunde/amfolyten/",wait_until="load")
    page.locator("#casusNaam").wait_for(state="visible")
    assert page.locator("#rekenVraag").inner_text()
    page.get_by_role("tab",name="Vrij proberen").click()
    assert page.locator("#fosfaatlab").is_visible()
    assert page.locator("#protonPanel").is_visible()
    page.locator("#bereidC").fill("0.1")
    page.locator("#berekenBereid").click()
    assert "4,70" in page.locator("#bereidResult").inner_text()
    page.locator("#animRol").select_option("base")
    assert "OH⁻" in page.locator("#animReactie").inner_text()
    page.locator("#animPlay").click()
    page.locator("#animReset").click()
    page.get_by_role("tab",name="Uitleg").click()
    assert page.locator("#uitleg").is_visible()
    assert not page.locator("#fosfaatlab").is_visible()
    assert not errors,errors
    page.screenshot(path=str(ROOT/("bronnen/amfolyten/"+label+"-uitleg.png")),full_page=True)
    page.close()
   browser.close()
 finally:
  server.shutdown()
  server.server_close()
if __name__=="__main__":
 run()
 print("Chromium regressies desktop/tablet/mobiel geslaagd")
