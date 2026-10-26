from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium')
 for width in (390,1280):
  page=b.new_page(viewport={'width':width,'height':900});page.goto('http://127.0.0.1:8000/rekenen/start/')
  page.add_script_tag(path=os.environ['AXE_SCRIPT'])
  r=page.evaluate('async()=>await axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21aa","wcag22aa"]}})')
  assert not r['violations'],r['violations']
  print(f'{width}px: axe WCAG 2.2 AA, geen overtredingen ({len(r["passes"])} geslaagde regels)')
 b.close()
