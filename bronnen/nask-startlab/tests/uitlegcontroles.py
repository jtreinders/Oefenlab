"""Controleer alle uitlegvragen, herkansen en lokale voortgang in Chromium."""
import argparse, shutil
from playwright.sync_api import sync_playwright, expect
p=argparse.ArgumentParser();p.add_argument('--url',default='http://127.0.0.1:8765');args=p.parse_args()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 page=b.new_page(viewport={'width':390,'height':850});errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(args.url+'/natuurkunde/nask-startlab/')
 checks=page.evaluate("async()=> (await import('./js/uitlegcontroles.js')).CHECKS")
 goals=page.evaluate("async()=> (await import('./js/learning-goals.js')).LEARNING_GOALS")
 assert set(checks)==set(goals)
 for module in 'ABCD':
  page.locator(f'[data-module="{module}"]').click()
  codes=[c for c,g in goals.items() if g['module']==module]
  for i,code in enumerate(codes):
   page.locator(f'[data-explain-step="{i}"]').click()
   page.locator('#explain-check-button').click()
   expect(page.locator('#explain-check-feedback')).to_contain_text('Kies eerst')
   answer=checks[code][2]
   page.locator(f'input[name="explain-answer"][value="{(answer+1)%3}"]').check()
   page.locator('#explain-check-button').click()
   expect(page.locator('#explain-check-feedback')).to_contain_text('Nog niet goed')
   assert code not in page.evaluate("JSON.parse(localStorage.getItem('nask-startlab-explanation-checks')||'{}')")
   page.locator(f'input[name="explain-answer"][value="{answer}"]').check()
   page.locator('#explain-check-button').click()
   expect(page.locator('#explain-check-feedback')).to_contain_text('Goed')
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  expect(page.locator('#explain-check-progress')).to_contain_text(f'{len(codes)} van {len(codes)}')
 page.reload();expect(page.locator('#explain-check-progress')).to_contain_text('5 van 5')
 page.locator('#explain-check-button').focus()
 assert page.locator('#explain-check-button').evaluate('(e)=>getComputedStyle(e).outlineWidth')=='3px'
 blocked=b.new_page()
 blocked.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
 blocked.on('pageerror',lambda e:errors.append(str(e)))
 blocked.goto(args.url+'/natuurkunde/nask-startlab/')
 blocked.locator('input[name="explain-answer"][value="2"]').check()
 blocked.locator('#explain-check-button').click()
 expect(blocked.locator('#explain-check-feedback')).to_contain_text('Goed')
 assert not errors,errors
 b.close()
print('PASS alle 16 uitlegcontroles: leeg/fout/goed, herkansen, voortgang na herladen, mobiel, focus en geblokkeerde opslag')
