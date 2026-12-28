"""Controleer de werkelijk bewegende 2D-beelden en methode-onafhankelijke titels."""
import argparse
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser();parser.add_argument('--url',default='http://127.0.0.1:8766');parser.add_argument('--browser',default=None);args=parser.parse_args()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=args.browser,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);a=b.new_page(viewport={'width':1280,'height':900});errors=[];a.on('pageerror',lambda e:errors.append(str(e)))
 for file,api in [('krachten-tekenen','KT'),('krachten-samenstellen','KS')]:
  a.goto(args.url+'/natuurkunde/krachten/'+file+'.html');a.evaluate(api+".modus('uitleg')");a.click('#afspelen');a.wait_for_timeout(200);a.click('[data-animatie-pauze]');s=a.locator('#veld').inner_html();a.wait_for_timeout(250);assert s==a.locator('#veld').inner_html();a.click('[data-animatie-pauze]');a.click('[data-animatie-opnieuw]');a.wait_for_timeout(150);assert not errors,errors;print('PASS bronanimatie, pauze, hervatten en herstart '+file,flush=True)
 for file in ['schakelingenlab','practicum']:
  a.goto(args.url+'/natuurkunde/schakelingenlab/'+file+'.html')
  if file=='practicum':  # op het opdrachtenoverzicht beweegt niets, dus daar staat geen pauzeknop
   assert not a.locator('[data-animatie-pauze]').is_visible();a.locator('.lcard').first.click()
  a.click('[data-animatie-pauze]');im=a.locator('#cv').evaluate('(n)=>n.toDataURL()');a.wait_for_timeout(220);assert im==a.locator('#cv').evaluate('(n)=>n.toDataURL()');a.click('[data-animatie-opnieuw]');assert not errors,errors;print('PASS stroomanimatie pauze en herstart met behoud schakeling '+file,flush=True)
 for app,api,n in [('druk','Druk',4),('hefbomen-katrollen','Hefbomen',6)]:
  a.goto(args.url+'/natuurkunde/'+app+'.html')
  for i in range(n):
   a.evaluate(f'{api}.select({i})');text=a.locator('body').inner_text();assert 'H14' not in text
   import re
   assert not re.search(r'14\.[1-4]\.[1-5]',text),app
  print('PASS zichtbare hoofdstukcodes verwijderd in alle onderwerpen '+app,flush=True)
 b.close()
