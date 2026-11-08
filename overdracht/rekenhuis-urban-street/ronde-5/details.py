"""Vergrote SVG-detailuitsneden, rechtstreeks uit Chromium, gelijke schaal voor/na.
Vereist ronde-4-archiefserver op :8104 en definitieve capture.py-metingen.
"""
import asyncio,json
from pathlib import Path
from playwright.async_api import async_playwright
OUT=Path(__file__).parent
async def main():
 data={phase:json.loads((OUT/phase/'metingen.json').read_text())['assets'] for phase in ['voor','na']}
 ids=sorted({x['name'].rsplit('-',1)[0] for x in data['voor']})
 async with async_playwright() as p:
  browser=await p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
  page=await browser.new_page(viewport={'width':1360,'height':410})
  for id in ids:
   boxes=[x['bounds'] for phase in data for x in data[phase] if x['name'].startswith(id+'-')]
   x=min(b['x'] for b in boxes)-10;y=min(b['y'] for b in boxes)-10
   w=max(b['x']+b['width'] for b in boxes)-x+10;h=max(b['y']+b['height'] for b in boxes)-y+10
   for phase,port in [('voor',8104),('na',8099)]:
    base=f'http://localhost:{port}/wiskunde/rekenhuis/assets/urban-trial/'
    html='<style>body{margin:0;background:#f4eee3;font:18px sans-serif}h2{margin:10px 16px;font-size:22px}main{display:flex;width:1360px}section{width:340px;text-align:center}svg{width:320px;height:320px}</style><h2>'+id+' · detailuitsneden, dezelfde schaal vóór/na</h2><main>'
    for r in range(4):
     html+=f'<section><svg viewBox="{x} {y} {w} {h}"><image href="{base}{id}-{r}.svg" x="-160" y="-180" width="320" height="320"/></svg><div>Rotatie {r}</div></section>'
    await page.set_content(html+'</main>');await page.wait_for_load_state('networkidle')
    await page.screenshot(path=str(OUT/phase/f'{id}.png'))
  await browser.close()
 print('Negen detailkaarten per fase, alle 36 aanzichten; voor/na op dezelfde objectuitsnede.')
asyncio.run(main())
