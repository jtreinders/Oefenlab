"""Maak de tegel rechtstreeks uit de procedurele 3D-werkbank van de app."""
from pathlib import Path
import argparse
from playwright.sync_api import sync_playwright, expect
parser=argparse.ArgumentParser()
parser.add_argument('--url',default='http://127.0.0.1:8770')
args=parser.parse_args()
root=Path(__file__).resolve().parents[3]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    page=browser.new_page(viewport={'width':1280,'height':900},device_scale_factor=1)
    page.goto(args.url+'/natuurkunde/nask-startlab/index.html')
    page.locator('[data-tab="vrij"]').click()
    page.locator('[data-module="C"]').click()
    page.locator('#bench-overview').click()
    page.locator('[data-mode="3d"]').click()
    expect(page.locator('.stage-status')).to_contain_text('3D gereed')
    page.locator('[data-camera="in"]').click()
    page.locator('.scene').evaluate("e=>{e.style.position='fixed';e.style.left='0';e.style.top='0';e.style.width='480px';e.style.height='240px';e.style.zIndex=10000;e.style.borderRadius='0';}")
    page.wait_for_timeout(300)
    page.locator('.scene').screenshot(path=str(root/'site/img/nask-startlab.jpg'),type='jpeg',quality=92)
    browser.close()
print('Gemaakt: site/img/nask-startlab.jpg (480 × 240)')
