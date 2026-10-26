import json
from playwright.sync_api import sync_playwright
base='http://127.0.0.1:8000'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium')
 for blocked in [False,True]:
  c=b.new_context()
  if blocked:
   c.add_init_script("const original=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k.startsWith('rekenlab'))throw Error('blocked');return original.call(this,k,v)}")
  p=c.new_page();p.goto(base+'/wiskunde/rekenlab/index.html')
  p.wait_for_function('!document.querySelector("#start").disabled')
  p.locator('#module').select_option('A');p.locator('#skill').select_option('a.mul');p.locator('#start').click()
  p.locator('#prompt').wait_for(state='visible');prompt=p.locator('#prompt').inner_text()
  p.locator('#answer').fill('12345')
  raw=p.evaluate('localStorage.getItem("rekenlab_v1")')
  if not blocked: assert json.loads(raw)['session']['status']=='active'
  p.goto(base+'/rekenen/start/');p.get_by_role('link',name='Start rekenen').click()
  p.wait_for_function('!document.querySelector("#start").disabled')
  if blocked:
   assert p.locator('#setup').is_visible() and p.locator('#exercise').is_hidden()
   print('Geblokkeerde rekenopslag: na vertrek geen actieve reeks hersteld.')
  else:
   p.locator('#prompt').wait_for(state='visible')
   restored=p.evaluate('JSON.parse(localStorage.getItem("rekenlab_v1"))')
   assert restored['session']['sessionId']==json.loads(raw)['session']['sessionId']
   assert p.locator('#prompt').inner_text()==prompt and p.locator('#answer').input_value()==''
   print('Normale rekenopslag: zelfde actieve sessie en vraag; niet-ingediend getal verdwenen.')
  c.close()
 b.close()
