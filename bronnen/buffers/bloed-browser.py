"""Regressie bloedpracticum; run vanuit repository met Playwright + Chromium.
python3 bronnen/buffers/bloed-browser.py
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
def main():
 server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(ROOT/'site')))
 th=Thread(target=server.serve_forever,daemon=True);th.start()
 try:
  with sync_playwright() as p:
   browser=p.chromium.launch(headless=True)
   for name,w,h in [('desktop',1365,850),('tablet',768,1024),('mobiel',390,844)]:
    page=browser.new_page(viewport={'width':w,'height':h})
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(f'http://127.0.0.1:{server.server_port}/scheikunde/buffers/bloed.html',wait_until='load')
    page.locator('#waarden').wait_for(state='visible')
    assert '7,40' in page.locator('#waarden').inner_text()
    page.locator('#co2').evaluate("(el) => {el.value='15'; el.dispatchEvent(new Event('input',{bubbles:true}))}")
    assert '6,27' in page.locator('#waarden').inner_text()
    page.locator('#hint').click()
    assert 'K′z' in page.locator('#feedback').inner_text()
    page.locator('#leerpadOpties button').first.click()
    assert not page.locator('#leerpadVerder').is_disabled()
    page.locator('#leerpadVerder').click()
    page.locator('#hbPh').evaluate("(el) => {el.value='710'; el.dispatchEvent(new Event('input',{bubbles:true}))}")
    assert page.locator('#hbGrafiek path').count()>=2
    assert page.locator('#verstoringStatus').inner_text().find('Q / K′z')>=0
    assert page.locator('#concentratieGrafiek path').count()>=2
    assert not errors,errors
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 2'),'Horizontale overloop'
    page.close()
   browser.close()
 finally:
  server.shutdown();server.server_close()
if __name__=='__main__':main();print('Bloedbuffer: Chromium-regressie geslaagd')
