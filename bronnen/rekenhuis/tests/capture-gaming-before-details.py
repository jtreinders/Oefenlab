"""Pixeluitsneden uit de echte vóór-screenshot; browser schaalt de bron niet."""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[3];OUT=ROOT/'overdracht/rekenhuis-hardcore-gaming-2-0/verdieping-voor'
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=await b.new_page(viewport={'width':1246,'height':673})
  await page.goto('http://localhost:8098/overdracht/rekenhuis-hardcore-gaming-2-0/verdieping-voor/1280-proefkamer.png');await page.evaluate("document.body.style='margin:0;background:transparent';const i=document.querySelector('img');i.style='display:block;max-width:none;margin:0;width:1246px;height:673px';")
  areas={'chair':(697,259,110,132),'sofa':(485,340,145,135),'desk':(771,185,133,132),'monitors':(724,198,148,112),'pc':(800,274,92,113),'bed-rug':(445,204,310,239),'panels-led':(640,52,291,305)}
  for name,(x,y,w,h) in areas.items():await page.screenshot(path=str(OUT/f'detail-{name}.png'),clip={'x':x,'y':y,'width':w,'height':h})
  await b.close()
asyncio.run(main())
