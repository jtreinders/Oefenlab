"""Maak uitsluitend een screenshot van het eigen model voor de appkaart."""
from pathlib import Path
import subprocess,sys,time,shutil
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[3]
server=subprocess.Popen([sys.executable,'-m','http.server','8770','--bind','127.0.0.1','--directory',str(root/'site')],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 time.sleep(.3)
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=shutil.which('chromium'))
  page=browser.new_page(viewport={'width':1280,'height':900})
  page.goto('http://127.0.0.1:8770/natuurkunde/waterlab/')
  page.locator('[data-phase="liquid"]').click()
  page.locator('#scene').evaluate("e=>{document.body.append(e);e.style.cssText='position:fixed;left:0;top:0;width:480px;height:240px;min-height:0;margin:0;z-index:9999;background:white';e.querySelector('svg').style.height='240px'}")
  page.screenshot(clip={'x':0,'y':0,'width':480,'height':240},path=str(root/'site/img/waterlab.jpg'),type='jpeg',quality=90)
  browser.close()
finally:
 server.terminate();server.wait()
