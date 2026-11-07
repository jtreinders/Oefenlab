"""Maak het kaartplaatje (480 × 240) van het Waterlab: kokend water op de brander, uit het eigen beeld.
Gebruik: python3 bronnen/waterlab/tests/card.py   (CHROME=/pad/naar/chrome als Playwright er geen eigen heeft)"""
from pathlib import Path
import os, subprocess, sys, time
from playwright.sync_api import sync_playwright
root = Path(__file__).resolve().parents[3]
server = subprocess.Popen([sys.executable, '-m', 'http.server', '8772', '--bind', '127.0.0.1', '--directory', str(root / 'site')],
                          stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    time.sleep(.4)
    with sync_playwright() as p:
        opts = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {}
        browser = p.chromium.launch(**opts)
        page = browser.new_page(viewport={'width': 1280, 'height': 900}, device_scale_factor=2)
        page.goto('http://127.0.0.1:8772/natuurkunde/waterlab/index.html?tab=uitleg&onderdeel=koken')
        page.wait_for_function('window.WATERLAB')
        page.evaluate("()=>{const b=[...document.querySelectorAll('.walkdots [data-i]')];b[3].click();}")
        page.click('#namen')            # zonder namen: rustiger plaatje
        page.wait_for_timeout(4500)
        svg = page.locator('#scene')
        box = svg.bounding_box()
        # uitsnede: bekerglas, wolkje en vergrootglas (verhouding 2 : 1)
        sx = box['width'] / 540
        clip = {'x': box['x'] + 96 * sx, 'y': box['y'] + 36 * sx, 'width': 440 * sx, 'height': 220 * sx}
        tmp = root / 'site/img/waterlab-groot.png'
        page.screenshot(clip=clip, path=str(tmp))
        small = browser.new_page(viewport={'width': 480, 'height': 240})
        small.set_content(f'<body style="margin:0"><img src="data:image/png;base64,{__import__("base64").b64encode(tmp.read_bytes()).decode()}" style="width:480px;height:240px;display:block">')
        small.screenshot(path=str(root / 'site/img/waterlab.jpg'), type='jpeg', quality=88, clip={'x': 0, 'y': 0, 'width': 480, 'height': 240})
        tmp.unlink()
        browser.close()
finally:
    server.terminate(); server.wait()
print('Kaartplaatje gemaakt: site/img/waterlab.jpg')
