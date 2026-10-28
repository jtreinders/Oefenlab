"""Zelfstandige A1.3-proef; start eigen server op repositoryroot."""
import json, shutil, subprocess, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parents[3]
OUT=Path(__file__).resolve().parent/'screenshots-a1.3'
OUT.mkdir(exist_ok=True)
server=subprocess.Popen([sys.executable,'-m','http.server','8773','--bind','127.0.0.1','--directory',str(ROOT)],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
rapport=[]
try:
 time.sleep(.4)
 with sync_playwright() as pw:
  browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
  for width in [1280,390]:
   ctx=browser.new_context(viewport={'width':width,'height':900},has_touch=width==390)
   p=ctx.new_page(); fouten=[];netwerk=[]
   extern=[]
   p.on('pageerror',lambda e:fouten.append(str(e)))
   p.on('request',lambda r:extern.append(r.url) if not r.url.startswith(('http://127.0.0.1:8773/','data:','blob:')) else None)
   p.on('response',lambda r:netwerk.append(r.url) if r.status>=400 else None)
   p.goto('http://127.0.0.1:8773/overdracht/weerlab/fase-a1/')
   landschappen={}
   for sid in ['laag-droog','hoog-droog','laag-vochtig','hoog-vochtig']:
    knop=p.locator('[data-scenario="'+sid+'"]')
    if width==390:knop.tap()
    else:knop.focus();p.keyboard.press('Enter')
    expect(knop).to_have_attribute('aria-pressed','true')
    m=p.evaluate('window.weerlabDemo.model')
    assert m['invoer']['berghoogte']==(500 if sid.startswith('laag') else 3000)
    assert m['invoer']['rv']==(10 if sid.endswith('droog') else 95)
    assert p.locator('[data-neerslag]').count()==sum(x['regen']>0 for x in m['punten'])
    assert p.locator('[data-weerasset="wolk"]').count()==int(any(x['wolk'] for x in m['punten']))
    assert p.locator('[data-layer="lucht"] image').count()==1
    assert p.evaluate("async()=>{const img=new Image();img.src='assets/lucht.webp';await img.decode();return img.naturalWidth===1600&&img.naturalHeight===900}")
    for lid in ['relief','water','vegetatie']:
     image=p.locator('[data-layer="'+lid+'"] image')
     expect(image).to_have_attribute('href','assets/'+lid.replace('relief','relief')+'-'+str(m['invoer']['berghoogte'])+'.webp')
     expect(image).to_have_attribute('data-variant',str(m['invoer']['berghoogte']))
    paths=p.locator('#scene > g:not([data-layer="weer"]):not([data-layer="processen"]) image').evaluate_all('(images)=>images.map(i=>i.getAttribute("href"))')
    h=m['invoer']['berghoogte']
    if h in landschappen:assert paths==landschappen[h], 'vocht wijzigt landschap'
    landschappen[h]=paths
    assert p.locator('[data-weerasset="regen"]').count()==sum(x['neerslag']=='regen' for x in m['punten'])
    assert p.locator('[data-weerasset="sneeuw"]').count()==sum(x['neerslag']=='sneeuw' for x in m['punten'])
    p.evaluate("async()=>Promise.all([...document.querySelectorAll('#scene image')].map(e=>{const i=new Image();i.src=e.getAttribute('href');return i.decode()}))")
    assert p.locator('#scene > g:not([data-layer="weer"]):not([data-layer="processen"]) image').count()==6
    if sid.endswith('droog'):assert p.locator('[data-condensatie]').count()==0
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    p.screenshot(path=str(OUT/f'{sid}-{width}.png'),full_page=True)
    p.locator('#scene').screenshot(path=str(OUT/f'scene-{sid}-{width}.png'))
    rapport.append({'breedte':width,'scenario':sid,'samenvatting':m['samenvatting']})
   for lid in ['lucht','zee','relief','water','vegetatie','bodem','weer','processen']:
    c=p.locator('[data-laag="'+lid+'"]');voor=p.evaluate('JSON.stringify(window.weerlabDemo.model)')
    c.focus();p.keyboard.press('Space')
    expect(p.locator('[data-layer="'+lid+'"]')).to_have_attribute('visibility','visible' if c.is_checked() else 'hidden')
    assert p.evaluate('JSON.stringify(window.weerlabDemo.model)')==voor
    c.focus();p.keyboard.press('Space')
   if width==390:
    before_focus=p.evaluate('JSON.stringify(window.weerlabDemo.model)')
    for focus in ['kust','dal','berg','bodem']:
     p.locator('#focus').select_option(focus)
     assert p.locator('#scene').get_attribute('viewBox')!='0 0 1600 900'
     assert p.evaluate('JSON.stringify(window.weerlabDemo.model)')==before_focus
     assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
     p.screenshot(path=str(OUT/f'focus-{focus}-390.png'),full_page=True)
    p.locator('#focus').focus();p.keyboard.press('ArrowUp')
   p.locator('[data-scenario="laag-droog"]').click()
   first=p.evaluate('window.weerlabDemo.model')
   p.locator('[data-scenario="hoog-vochtig"]').click()
   p.locator('[data-scenario="laag-droog"]').click()
   assert p.evaluate('window.weerlabDemo.model')==first
   assert not fouten,fouten
   assert not netwerk,netwerk
   assert not extern,extern
   ctx.close()
  # Een aangeleverde asset kan ook onleesbaar blijken: meld dit zonder de demo te breken.
  ctx=browser.new_context()
  p=ctx.new_page()
  def assetmodule(route):
   bron=(Path(__file__).resolve().parent/'assets.mjs').read_text()
   bron=bron.replace("lucht:laagasset('lucht','Wolkenloze geschilderde lucht; decoratief')","lucht:{src:'data:image/png;base64,AAAA',alt:'Test',width:1600,height:900,atmosfeerIngebakken:false}")
   route.fulfill(status=200,content_type='text/javascript',body=bron)
  p.route('**/assets.mjs',assetmodule)
  p.goto('http://127.0.0.1:8773/overdracht/weerlab/fase-a1/')
  expect(p.locator('#asset-lucht')).to_contain_text('laden mislukt')
  expect(p.locator('[data-layer="lucht"] image')).to_have_count(0)
  p.locator('[data-scenario="hoog-vochtig"]').click()
  expect(p.locator('#waarden')).to_contain_text('3000 m')
  ctx.close()
  ctx=browser.new_context()
  p=ctx.new_page()
  p.route('**/assets/lucht.webp',lambda r:r.fulfill(status=404,body='missing'))
  p.goto('http://127.0.0.1:8773/overdracht/weerlab/fase-a1/')
  expect(p.locator('#asset-lucht')).to_contain_text('laden mislukt')
  p.locator('[data-scenario="hoog-vochtig"]').click()
  expect(p.locator('#waarden')).to_contain_text('3000 m')
  ctx.close()
  ctx=browser.new_context()
  p=ctx.new_page()
  p.route('**/assets/wolk.webp',lambda r:r.fulfill(status=200,content_type='image/webp',body='broken'))
  p.goto('http://127.0.0.1:8773/overdracht/weerlab/fase-a1/')
  p.locator('[data-scenario="hoog-vochtig"]').click()
  expect(p.locator('#asset-weer')).to_contain_text('laden mislukt')
  expect(p.locator('[data-weerasset="wolk"]')).to_have_count(0)
  assert p.locator('[data-neerslag]').count()>0
  p.locator('[data-scenario="laag-droog"]').click()
  expect(p.locator('#waarden')).to_contain_text('500 m')
  ctx.close()
  for soort in ['regen','sneeuw']:
   ctx=browser.new_context();p=ctx.new_page()
   p.route('**/assets/'+soort+'.webp',lambda r:r.fulfill(status=200,content_type='image/webp',body='broken'))
   p.goto('http://127.0.0.1:8773/overdracht/weerlab/fase-a1/')
   p.locator('[data-scenario="hoog-vochtig"]').click()
   expect(p.locator('#asset-weer')).to_contain_text('laden mislukt')
   assert p.locator('[data-neerslag][data-soort="'+soort+'"][visibility="visible"]').count()>0
   expect(p.locator('#waarden')).to_contain_text('3000 m');ctx.close()
  ctx=browser.new_context(viewport={'width':1280,'height':1250});p=ctx.new_page()
  names=['zee-kust','relief-500','relief-3000','water-500','water-3000','vegetatie-500','vegetatie-3000','bodem','regen','sneeuw']
  cards=''.join('<figure><figcaption>'+n+'.webp</figcaption><div><img src="http://127.0.0.1:8773/overdracht/weerlab/fase-a1/assets/'+n+'.webp"></div></figure>' for n in names)
  p.set_content('<html lang="nl"><style>body{font:17px sans-serif;background:white;margin:16px}main{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}figure{margin:0;border:1px solid #777}figcaption{padding:8px}figure div{height:230px;background:repeating-conic-gradient(#dce1e2 0 25%,#fff 0 50%) 0/20px 20px}img{width:100%;height:100%;object-fit:contain}</style><h1>A1.3 — tien afzonderlijke illustratie-exports</h1><main>'+cards+'</main></html>')
  p.evaluate('async()=>Promise.all([...document.images].map(i=>i.decode()))')
  p.screenshot(path=str(OUT/'assets-overzicht.png'),full_page=True);ctx.close()
  browser.close()
finally:
 server.terminate();server.wait()
(Path(__file__).resolve().parent/'testresultaten-a1.3/browser-resultaten.json').write_text(json.dumps({'resultaat':'geslaagd','scenario_controles':rapport,'bediening':'touch, Enter, Space, focusselectie; lagen behouden model'},ensure_ascii=False,indent=2)+'\n')
print('A1.3 browser: vier scenario’s, acht lagen, toetsenbord, touch, mobiel en ontbrekende assets geslaagd')
