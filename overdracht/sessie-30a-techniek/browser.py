from pathlib import Path
output=Path('/tmp/beelden30a')
output.mkdir(exist_ok=True)
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [390,1280]:
  p=b.new_page(viewport={'width':w,'height':900})
  p.on('pageerror',lambda e: print('ERROR',e))
  p.on('response',lambda r:print(r.url,r.status) if r.status>=400 else None)
  for lab,ids in [('productielab',['kanban','kwaliteit','montage']),('verspaningslab',['snijgereedschap']),('fabricagelab',['fdm','spuitgieten','productiemethode'])]:
   p.goto('http://localhost:8000/techniek/'+lab+'/index.html')
   for id in ids:
    p.select_option('#module',id)
    p.click('#tab-vrij')
    svg=p.locator('#machine')
    svg.scroll_into_view_if_needed()
    assert p.evaluate('document.documentElement.scrollWidth')<=w
    a=svg.inner_html()
    p.wait_for_timeout(1150)
    assert id=='productiemethode' or a!=svg.inner_html()
    print(w,id,a!=svg.inner_html(),p.evaluate('document.documentElement.scrollWidth'),p.locator('#meting').inner_text()[:45])
    svg.screenshot(path=output/f'{id}-{w}.png')
    if id in ['kanban','kwaliteit']:
     p.select_option('#overlay',index=1)
     svg.screenshot(path=output/f'{id}-detail-{w}.png')
    if id=='kanban': p.select_option('#p-plan','Predictief')
    if id=='montage': p.select_option('#p-volgorde','Deksel eerst')
    if id=='fdm': p.select_option('#p-orientatie','Staand')
    p.click('#tab-uitleg')
    p.click('#explain-next')
    p.click('#tab-oefen')
    assert p.locator('#work').inner_text()
  p.close()
