import json
from pathlib import Path
from playwright.sync_api import sync_playwright
O=Path(__file__).resolve().parent
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);pg=b.new_page(viewport={'width':390,'height':844});out=[]
 pg.goto('http://127.0.0.1:8000/index.html');pg.keyboard.press('Tab');out.append({'state':'homepage-eerste-tab','element':pg.evaluate('document.activeElement.outerHTML'),'outline':pg.evaluate('getComputedStyle(document.activeElement).outline')});pg.screenshot(path=str(O/'homepage-toetsenbordfocus.png'))
 pg.goto('http://127.0.0.1:8000/aardrijkskunde/boerenlab-sahel.html');pg.get_by_role('button',name='Begin',exact=True).click();pg.locator('#knopUitleg').click();pg.locator('#blad [data-sluit]').first.focus();pg.keyboard.press('Shift+Tab');out.append({'state':'modal-shift-tab','active':pg.evaluate('document.activeElement.outerHTML.slice(0,200)'),'inside':pg.evaluate('!!document.activeElement.closest("#blad")')});pg.screenshot(path=str(O/'boerenlab-focus-buiten.png'))
 pg.goto('http://127.0.0.1:8000/scheikunde/meetlab.html');pg.locator('#tab-uitleg').click();tabs=[]
 for i in range(45):
  pg.keyboard.press('Tab');tabs.append(pg.evaluate('({tag:document.activeElement.tagName,id:document.activeElement.id,cls:document.activeElement.className})'))
 out.append({'state':'meetlab-tabvolgorde','tabs':tabs});(O/'focus.json').write_text(json.dumps(out,ensure_ascii=False,indent=2));b.close()
