from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in [360,1280]:
  for lab in ['procesindustrie','installatietechniek','gebouwinstallatie']:
   page=browser.new_page(viewport={'width':width,'height':800})
   errors=[]
   page.on('pageerror',lambda e: errors.append(str(e)))
   page.goto(f'http://localhost:8000/techniek/{lab}lab/')
   box=page.locator('#proef30')
   box.locator('summary').first.click()
   for i in range(max(1,box.locator('option').count())):
    if box.locator('select').count():box.locator('select').select_option(index=i)
    for slider in box.locator('input').all():
     for key in ['Home','End']:
      slider.press(key)
      assert box.locator('output').inner_text()
    if lab=='procesindustrie':
     page.wait_for_timeout(150)
     svg=box.locator('svg')
     svg.get_by_text('Veiligheidsklep').click()
     assert 'schijf' in box.locator('.detail30').inner_text()
     a=svg.evaluate('s=>s.getCurrentTime()')
     page.wait_for_timeout(200)
     assert svg.evaluate('s=>s.getCurrentTime()')>a
     box.locator('button').click()
     assert svg.evaluate('s=>s.animationsPaused()')
     box.locator('button').click()
   box.locator('details > summary').nth(1).click()
   for q in box.locator('details details summary').all():q.click()
   print(width,lab,errors,page.evaluate('document.documentElement.scrollWidth'),box.locator('output').inner_text()[:70])
   assert not errors and page.evaluate('document.documentElement.scrollWidth')<=width
   page.close()
