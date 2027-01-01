"""Native free terrain passage next to source verified column; test hook chooses START VIEW only, no position writes during travel."""
from pathlib import Path
from urllib.parse import urlparse
import hashlib,mimetypes,sys,json,math
from playwright.sync_api import sync_playwright
B=Path(__file__).parent;R=B.parent/'runtime-2779';D=B/'base';C=B/'kandidaat-gebouwen.bin';P=(-64.005,762.802);a=.6;u=(math.cos(a),math.sin(a));v=(math.sin(a),-math.cos(a));start=(P[0]-4*u[0]+1.5*v[0],P[1]-4*u[1]+1.5*v[1]);out=[]
with sync_playwright() as q:
 b=q.chromium.launch(executable_path=str(B.parent/'route-audit/browser-cache/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 for mode in ('voet','fiets'):
  p=b.new_page(viewport={'width':960,'height':650});p.add_init_script('window.__stil=true');err=[];miss=[];seen=[];p.on('pageerror',lambda e:err.append(str(e)))
  def serve(r):
   name=urlparse(r.request.url).path.removeprefix('/voorrang-in-de-stad/') or 'index.html';f=R/name
   if not f.is_file():f=D/name
   if name=='amsterdam/gebouwen.bin':f=C
   if name.endswith('/kaart-manifest.json'):r.fulfill(status=404,content_type='application/json',body='{}');return
   if not f.is_file():miss.append(name);r.fulfill(status=404,body='missing');return
   seen.append([name,hashlib.sha256(f.read_bytes()).hexdigest()]);r.fulfill(status=200,body=f.read_bytes(),content_type=mimetypes.guess_type(f.name)[0] or 'application/octet-stream')
  p.route('http://audit.local/**',serve);p.goto('http://audit.local/voorrang-in-de-stad/#verkeer',wait_until='domcontentloaded');p.wait_for_function('window.__test?.S.route&&__test.net?.wegen.length>0',timeout=90000);p.evaluate("()=>{const el=document.querySelector('#kaartstad');el.value='amsterdam';el.dispatchEvent(new Event('change',{bubbles:true}));}");p.wait_for_function("__test.S.stad==='amsterdam'&&!!__test.w&&__test.S.route",timeout=90000)
  p.evaluate('''([x,y])=>{const t=__test;t.beeld.r.shadowMap.enabled=false;t.beeld.r.setPixelRatio(.48);t.beeld.dpr=.48;t.beeld.maat();t.zet(x,y,.1);}''',start)
  ready=False
  for _ in range(90):
   ready=p.evaluate('''()=>{const t=__test;t.stap(0);for(let i=0;i<60;i++)t.beeld.geb.rond(...t.kp.slice(0,2),(g,L)=>t.beeld.autos(g,L));return t.beeld.dichtbij(...t.kp.slice(0,2))&&t.beeld.terrein(...t.kp.slice(0,2))?.soort==='stoep'&&t.beeld.geb.l.find(x=>x.naam.startsWith('Reclamezuil Nieuwezijds Voorburgwal'))?.g?.children.length===2}''')
   if ready:break
   p.wait_for_timeout(150)
  assert ready,(err,miss)
  if mode=='fiets':p.locator('[data-soort=fiets]').click();p.evaluate('([x,y])=>__test.zet(x,y,.1)',start)
  p.locator('#wandel' if mode=='voet' else '#offroad').evaluate('(b)=>b.click()');p.wait_for_function('!!__test.terrein');beg=p.evaluate('({x:__test.terrein.x,y:__test.terrein.y,z:__test.terrein.z,h:__test.terrein.h,soort:__test.terrein.soort})');print(mode,'start',beg,flush=True);assert beg['soort']==mode and abs(beg['x']-start[0])<.001 and abs(beg['y']-start[1])<.001 and abs(beg['h']-.6)<.01
  # Freeze RAF, native input remains pressed; skip repeated GPU rendering only during fixed physics steps. Restore before actual capture. No actor state or position writes.
  p.keyboard.down('ArrowUp');samples=p.evaluate('([px,py,ux,uy])=>{const t=__test, r=t.beeld.r, original=r.render;const samples=[];try{r.render=()=>{};for(let i=0;i<240;i++){t.stap(.05);let v=t.terrein,s={x:v.x,y:v.y,z:v.z,v:v.v,ground:v.grondsoort,bericht:v.bericht};samples.push(s);if((s.x-px)*ux+(s.y-py)*uy>=4)break;}}finally{r.render=original;}return samples}',[P[0],P[1],u[0],u[1]])
  p.keyboard.up('ArrowUp');p.evaluate('()=>__test.stap(0)');s=samples[-1];along=(s['x']-P[0])*u[0]+(s['y']-P[1])*u[1];assert along>=4,(mode,s,err,miss)
  p.screenshot(path=str(B/f'doorgang-{mode}.jpg'));p.locator('#vluchtstop').evaluate('(b)=>b.click()');p.locator('#menuknop').evaluate('(b)=>b.click()');assert p.evaluate('__test.terrein===null') and not err and not miss,(err,miss)
  minimum=min(math.hypot(s['x']-P[0],s['y']-P[1]) for s in samples);assert minimum>=1.48 and all(s['ground']=='stoep' for s in samples[1:]);out.append({'mode':mode,'start':beg,'end':samples[-1],'movement':math.hypot(samples[-1]['x']-beg['x'],samples[-1]['y']-beg['y']),'min_center_distance':minimum,'samples':samples,'errors':err,'missing':miss,'requests':dict(seen)});print('PASS',mode,out[-1]['movement'],minimum,flush=True);p.close()
 b.close()
(B/'doorgang.json').write_text(json.dumps(out,indent=2))
