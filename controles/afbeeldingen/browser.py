#!/usr/bin/env python3
"""Gerichte browserproeven; vereist Playwright en Chromium, geen wijzigingen aan de hosting."""
import asyncio
import functools
import http.server
import json
import os
from pathlib import Path
import threading
from playwright.async_api import async_playwright

ROOT=Path(__file__).resolve().parents[2]
class Stil(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Stil,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{server.server_port}/site/' # Bewust onder een submap.
CAT=json.loads((ROOT/'site/img/catalogus/afbeeldingen.json').read_text())
rapport=[]
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  for width in [1280,768,390]:
   context=await browser.new_context(viewport={'width':width,'height':900},locale='nl-NL')
   fouten=[]
   def bewaak(page):
    page.on('pageerror',lambda e:fouten.append(str(e)))
    page.on('response',lambda r:fouten.append(f'HTTP {r.status}: {r.url}') if r.status>=400 else None)
    page.on('request',lambda r:fouten.append('Externe aanvraag: '+r.url) if not r.url.startswith((BASE,'data:','blob:','about:')) else None)
   page=await context.new_page();bewaak(page)
   await page.goto(BASE+'afbeeldingenbibliotheek.html')
   await page.wait_for_function(f"document.querySelector('#melding').textContent==='{len(CAT)} van {len(CAT)} afbeeldingen'")
   assert await page.locator('.afbeelding-kaart').count()==len(CAT)
   nieuw=json.loads((ROOT/'overdracht/afbeeldingen-goedgekeurd-deel1.json').read_text())
   deel2=json.loads((ROOT/'overdracht/afbeeldingen-goedgekeurd-deel2.json').read_text())
   nieuw += [m for m in deel2['afbeeldingen'] if any(a['pad']==m['pad'] for a in CAT)]
   herstel=json.loads((ROOT/'overdracht/afbeeldingen-batch3-herstel.json').read_text())
   actueel={m['pad']:m for m in nieuw}
   actueel.update({m['pad']:m for m in herstel['afbeeldingen']})
   nieuw=list(actueel.values())
   voorbereiding=json.loads((ROOT/'overdracht/afbeeldingen-vanaf-plant-manifest.json').read_text())
   nieuw += [{**m,'pad':'img/'+m['pad']} for m in voorbereiding['bestanden']]
   for m in nieuw:
    a=next(a for a in CAT if a['pad']==m['pad'])
    await page.locator('#zoek').fill(a['id'])
    knop=page.get_by_role('button',name='Vergroot: '+a['id'],exact=True)
    assert await knop.count()==1
    await knop.click()
    await page.locator('#voorbeeld-img').evaluate('(i)=>i.decode()')
    assert await page.locator('#voorbeeld-img').evaluate('(i)=>i.naturalWidth')==m['breedte']
    await page.keyboard.press('Escape')
    resultaat=await page.evaluate("""async (a)=>{
     const m=await import('./afbeeldingen/bibliotheek.js');
     const host=document.createElement('div');document.body.append(host);
     const opties=a.status==='goedgekeurd'
      ? {onderwerp:a.onderwerp,categorie:a.categorie,type:a.type}
      : {id:a.id,alleenGoedgekeurd:false};
     const r=await m.toonAfbeelding(host,opties);
     if(!r){const blocked=host.hidden&&!host.querySelector('img');host.remove();return {blocked};}
     const img=host.querySelector('img');await img.decode();
     const resultaat={id:r.id,width:img.naturalWidth,height:img.naturalHeight,alt:img.getAttribute('alt'),hidden:host.hidden};
     host.remove();return resultaat;
    }""",a)
    if a['status']=='goedgekeurd':
     assert resultaat==dict(id=a['id'],width=m['breedte'],height=m['hoogte'],alt=a['beschrijving'],hidden=False),resultaat
    else:
     assert resultaat=={'blocked':True},resultaat
   print(f'{width}px: {len(nieuw)} aangeleverde beelden gefilterd en vergroot; selectie of goedkeuringsblokkade gecontroleerd.',flush=True)
   await page.locator('#zoek').fill('kaarsvet')
   assert await page.locator('.afbeelding-kaart').count()==1
   await page.locator('.afbeelding-kaart button').click()
   assert await page.locator('dialog').evaluate('(d)=>d.open')
   assert 'kaarsvet' in await page.locator('#voorbeeld-titel').inner_text()
   await page.keyboard.press('Escape')
   assert not await page.locator('dialog').evaluate('(d)=>d.open')
   assert await page.locator('.afbeelding-kaart button').evaluate('(b)=>b===document.activeElement')
   await page.locator('#zoek').fill('')
   await page.locator('#categorie').select_option('atoommodellen')
   await page.locator('#type').select_option('3D-render')
   await page.locator('#status').select_option('goedgekeurd')
   assert await page.locator('.afbeelding-kaart').count()==3
   for a in CAT:
    r=await context.request.get(BASE+a['pad']);assert r.status==200,a['pad'];assert r.headers['content-type']=='image/webp'
   decode=await page.evaluate('''async () => { const m=await import('./afbeeldingen/bibliotheek.js');const a=await m.laadCatalogus();
    for(const r of a){ const i=new Image();i.src=r.url;await i.decode();if(i.naturalWidth!==r.breedte||i.naturalHeight!==r.hoogte)throw Error(r.id); }return a.length; }''')
   assert decode==len(CAT)
   assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
   race = await page.evaluate("""async () => { const m=await import('./afbeeldingen/bibliotheek.js');const host=document.createElement('div');document.body.append(host);
    await Promise.all([m.toonAfbeelding(host,{onderwerp:'erlenmeyer',categorie:'labmateriaal'}),m.toonAfbeelding(host,{onderwerp:'bekerglas',categorie:'labmateriaal'})]);
    const id=host.querySelector('figure').dataset.afbeeldingId;
    await m.toonAfbeelding(host,{id:'zuurstof-rutherford-3d-v4',alleenGoedgekeurd:false});const leeg=host.hidden&&!host.querySelector('img');host.remove();return {id,leeg}; }""")
   assert race=={'id':'bekerglas-lijntekening','leeg':True}, race
   # Werkelijke NaSk-navigatie, exact onderwerp en bestaande 3D-bediening.
   await page.goto(BASE+'natuurkunde/nask-startlab/index.html')
   await page.locator('[data-module="C"]').click()
   await page.wait_for_selector('[data-afbeelding-id="erlenmeyer-lijntekening"]')
   await page.reload()
   await page.wait_for_selector('[data-afbeelding-id="erlenmeyer-lijntekening"]')
   await page.locator('[data-mode="3d"]').click()
   await page.wait_for_selector('.scene canvas')
   await page.locator('[data-camera="left"]').click()
   await page.locator('[data-mode="2d"]').click()
   assert await page.locator('.scene svg').count()>0
   await page.locator('#tab-vrij').click()
   label=await page.locator('#activity-select option[value="practicumbank"]').inner_text()
   await page.get_by_role('group',name='Activiteit kiezen',exact=True).get_by_role('button',name=label,exact=True).click()
   await page.locator('[data-material="bekerglas"]').click()
   # Actuele main kiest in practicumbank expliciet de vergelijking (MATERIAL13).
   await page.wait_for_selector('[data-afbeelding-id="bekerglas-vergelijking"]')
   await page.locator('[data-material="borstel"]').click()
   await page.wait_for_function("!document.querySelector('.ol-afbeelding-host img')")
   label=await page.locator('#activity-select option[value="veiligheid"]').inner_text()
   await page.get_by_role('group',name='Activiteit kiezen',exact=True).get_by_role('button',name=label,exact=True).click()
   await page.wait_for_selector('[data-afbeelding-id="leerling-labjas-veiligheidsbril"]')
   assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
   # Stoffen herkennen: de oude foto's bestaan naast de gecorrigeerde vergelijking.
   await page.goto(BASE+'scheikunde/stoffenlab.html')
   await page.locator('[data-go="verken"][data-id="eig"]').first.click()
   await page.locator('#etest [data-k="kijk"]').click()
   await page.wait_for_selector('[data-afbeelding-id="koper-vergelijking"]')
   assert await page.locator('.stoffoto').count()>0
   assert await page.locator('#lab-afbeeldingen').count()==1
   assert await page.locator('#view .ol-afbeelding-host').count()==0, 'Illustratie mag niet in het vaste animatievenster worden afgesneden'
   await page.locator('#estof').select_option('keukenzout')
   await page.locator('#etest [data-k="kijk"]').click()
   await page.wait_for_selector('[data-afbeelding-id="zout-vergelijking"]')
   await page.locator('#estof').select_option('glas')
   await page.locator('#etest [data-k="kijk"]').click()
   await page.wait_for_selector('[data-afbeelding-id="suspensie-vergelijking"]')
   await page.locator('#estof').select_option('alcohol')
   await page.locator('#etest [data-k="kijk"]').click()
   alcohol=page.locator('[data-afbeelding-id="alcohol-vergelijking"] img')
   await alcohol.evaluate('i => i.decode()')
   alt=await alcohol.get_attribute('alt')
   assert 'glas witte wijn' in alt and 'Isopropyl Alcohol 70%' in alt, alt
   # Rechtstreeks naar het onderdeel via bestaande deeplink.
   await page.goto(BASE+'scheikunde/stoffenlab.html#uitleg/mg')
   await page.locator('#tab-uitleg').click()
   await page.locator('#partsel').select_option('mg')
   await page.locator('#snext').click()
   await page.wait_for_selector('[data-afbeelding-id="suspensie-bezinking-vergelijking"]')
   await page.locator('#snext').click()
   await page.wait_for_selector('[data-afbeelding-id="emulsie-vergelijking"]')
   assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
   await page.screenshot(path=f'/workspace/work/stoffenlab-{width}.png',full_page=True)
   # Losse goedgekeurde atoomvoorbeelden en 2D-fallback; interactieve inhoud blijft aanwezig.
   await page.goto(BASE+'scheikunde/deeltjeslab.html')
   await page.locator('#atoomvoorbeelden-titel').click()
   await page.wait_for_selector('[data-afbeelding-id="waterstof-bohr-2d"]')
   await page.locator('#atoomvoorbeeld-element').select_option('helium')
   await page.locator('#atoomvoorbeeld-type').select_option('rutherford-3d')
   await page.wait_for_selector('[data-afbeelding-id="helium-bohr-2d"]')
   assert '2D' in await page.locator('#atoomvoorbeeld-status').inner_text()
   await page.locator('#atoomvoorbeeld-element').select_option('stikstof')
   await page.wait_for_selector('[data-afbeelding-id="stikstof-rutherford-3d-v1"]')
   await page.locator('#atoomvoorbeeld-type').select_option('bohr-2d')
   await page.wait_for_function("document.querySelector('#atoomvoorbeeld-beeld').hidden")
   assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
   # Scheidingslab: passende opstelling naast de bestaande animatie.
   await page.goto(BASE+'scheikunde/scheidingslab.html')
   await page.locator('#tab-uitleg').click()
   await page.locator('#partsel').select_option('sf')
   await page.locator('#snext').click()
   await page.wait_for_selector('[data-afbeelding-id="filtreren-lijntekening"]')
   await page.locator('#partsel').select_option('sk')
   await page.locator('#snext').click()
   await page.wait_for_selector('[data-afbeelding-id="indampen-lijntekening"]')
   assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
   assert not fouten, fouten
   rapport.append(f'{width}px: browserfilters, dialoog/toetsenbord, alle {len(CAT)} URL’s en beeldmaten, vier labs, 3D-bediening en 2D-fallback geslaagd; geen JS-fouten, externe aanvragen of horizontale scroll.')
   print(rapport[-1],flush=True)
   await context.close()
  # Catalogus onbereikbaar: bestaande les blijft bruikbaar; geen fout naar de console.
  ctx=await browser.new_context()
  await ctx.route('**/img/catalogus/afbeeldingen.json',lambda route:route.abort())
  page=await ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  await page.goto(BASE+'natuurkunde/nask-startlab/index.html')
  await page.locator('[data-module="C"]').click()
  assert await page.locator('.scene svg').count()>0
  assert await page.locator('.ol-afbeelding-host img').count()==0
  assert not errors, errors
  await page.goto(BASE+'afbeeldingenbibliotheek.html')
  await page.wait_for_function("!document.querySelector('#melding').textContent.includes('laden…')")
  assert 'laden' in await page.locator('#melding').inner_text()
  print('Ontbrekende catalogus: bestaande les blijft werken en beheerbrowser meldt een fout.',flush=True)
  await ctx.close()
  ctx=await browser.new_context()
  await ctx.add_init_script("Storage.prototype.getItem=Storage.prototype.setItem=function(){throw new Error('Opslag geblokkeerd voor test')}")
  page=await ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  for pad in ['afbeeldingenbibliotheek.html','natuurkunde/nask-startlab/index.html','scheikunde/stoffenlab.html','scheikunde/deeltjeslab.html','scheikunde/scheidingslab.html']:
   await page.goto(BASE+pad)
   if 'nask-startlab' in pad:
    await page.locator('[data-module="C"]').click();await page.wait_for_selector('[data-afbeelding-id="erlenmeyer-lijntekening"]')
  assert not errors,errors
  print('Geblokkeerde localStorage: alle gewijzigde pagina’s blijven werken; NaSk-keuze overleeft normaal herladen. Gelijktijdige aanvragen en statusomzeiling gecontroleerd.',flush=True)
  await ctx.close();await browser.close()
try:asyncio.run(main())
finally:server.shutdown()
