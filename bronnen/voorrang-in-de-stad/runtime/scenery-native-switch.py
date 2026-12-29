"""Offline native loader integration: secure mocked origin, real source/runtime, exact candidate map bytes.
No network fallback and no production writes. Diagnostic renderer LOD moves no vehicle position."""
from pathlib import Path
import json,mimetypes,hashlib,struct,importlib.util,sys
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
import argparse
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--data',required=True,type=Path,help='Exact local read-only whole-map fixture, including local markers and approved assets')
parser.add_argument('--runtime',required=True,type=Path,help='New actual runtime')
parser.add_argument('--legacy-runtime',required=True,type=Path,help='Exact original runtime')
parser.add_argument('--chromium',required=True,type=Path)
parser.add_argument('--audit-script',required=True,type=Path,help='Actual existing audit/routeaudit.py')
parser.add_argument('--output',required=True,type=Path)
args=parser.parse_args();DATA=args.data.resolve();NEW=args.runtime.resolve();OLD=args.legacy_runtime.resolve();BROWSER=args.chromium.resolve()
spec=importlib.util.spec_from_file_location('audit',args.audit_script);a=importlib.util.module_from_spec(spec);spec.loader.exec_module(a)
hash_=lambda b:hashlib.sha256(b).hexdigest()
url='https://audit.local/voorrang-in-de-stad/#verkeer'
route_q=[10202,10368,9957,9949,10209,10261,10233,10204]
def safe(root,name):
 p=(root/name).resolve();return p if p.is_relative_to(root) and p.is_file() else None
def marker(slug):return json.loads((DATA/'scenery'/slug/'actief.json').read_text())
def member(b,i,j):
 N=struct.unpack_from('<I',b)[0]
 for q in range(N):
  X,Y,o,n=struct.unpack_from('<hhII',b,4+12*q)
  if (X,Y)==(i,j):return b[o:o+n]
 raise ValueError('missing member')
def getpack(slug,active):
 key='kaart/2_3.bin' if slug=='amsterdam' else 'kaart/1_2.bin'
 if active:return (DATA/'scenery'/slug/'releases'/marker(slug)['assets'][key]['release_id']/key).read_bytes()
 return (DATA/slug/key).read_bytes()
def boot(page):
 page.goto(url,wait_until='domcontentloaded',timeout=45000)
 page.wait_for_function("window.__test&&window.__test.w&&window.__test.S.route&&window.__test.beeld",timeout=90000)
def state(page):
 return page.evaluate("""()=>{const t=window.__test,b=t.beeld,p=b.scenery;return {slug:t.S.stad,map:b.map,status:p?.status??'legacy',release:p?.release_id??null,gebouwen:b.geb.l.length,n:t.net.wegen.length,phase:t.S.fase,compat:b.constructor.sceneryCompat??null,markerPin:p?.slug??null};}""")
def choose(page,slug):
 # Real selector used by player.
 page.evaluate("""city=>{const s=document.querySelector('#kaartstad,#kaartkeuze');if(s&&[...s.options].some(o=>o.value===city&&!o.disabled)){s.value=city;s.dispatchEvent(new Event('change',{bubbles:true}));return;}let b=[...document.querySelectorAll('[data-stad]')].find(v=>v.dataset.stad===city);if(b){b.click();return;}throw Error('Kaartkeuze niet beschikbaar');}""",slug)
 page.wait_for_function("city=>window.__test.S.stad===city&&window.__test.w&&window.__test.beeld.map===(city==='groningen'?'':city+'/')",arg=slug,timeout=90000)
def drive_start(page,steps=120):
 page.evaluate(a.ROUTE_JS,{'q':route_q,'roads':8,'seed':53,'round':0,'mode':'auto','traffic':0,'area':[-4000,1100,450],'length':760})
 page.locator('#start').evaluate('(b)=>b.click()')
 for _ in range(120):
  if page.evaluate("()=>{window.__test.stap(0);return window.__test.S.fase==='rit'&&!!window.__test.w?.speler;}"):break
  page.wait_for_timeout(200)
 else:raise RuntimeError('start blocked')
 page.evaluate(a.INIT_JS)
 return page.evaluate(a.BATCH_JS,{'steps':steps,'stopAtRoad':False})
def checks_members(page,slug,active):
 b=getpack(slug,active);x,y=(2,3) if slug=='amsterdam' else (1,2)
 result={}
 for i,j in [(x*2,y*2),(x*2,y*2+1),(x*2+1,y*2),(x*2+1,y*2+1)]:
  key=f'{i}_{j}';v=page.evaluate("""async k=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await window.__test.beeld.pakje(k))),x=>x.toString(16).padStart(2,'0')).join('')""",key)
  assert v==hash_(member(b,i,j)),(slug,key,v,active);result[key]=v
 return result
def setup(browser,which='active',width=390):
 page=browser.new_page(viewport={'width':width,'height':844 if width==390 else 800});page.add_init_script('window.__stil=true')
 calls=[];errors=[];missing=[];mut={'mode':which,'changed':False}
 page.on('pageerror',lambda e:errors.append(str(e)))
 def req(r):
  u=urlparse(r.request.url)
  if u.hostname!='audit.local':missing.append(r.request.url);r.abort();return
  name=u.path.removeprefix('/voorrang-in-de-stad/') or 'index.html';calls.append(name)
  if name.endswith('/kaart-manifest.json'):
   r.fulfill(status=404,content_type='application/json',body='{}');return
  if name=='scenery/groningen/actief.json':
   if which=='marker-404':r.fulfill(status=404,content_type='application/json',body='{}');return
   if mut['changed'] or which=='base-mismatch':
    m=marker('groningen')
    if mut['changed']:m.update(status='basis',release_id=None,basis_net_sha256=None,basis_wegdek_sha256=None,assets={})
    else:m['basis_net_sha256']='f'*64
    r.fulfill(status=200,content_type='application/json',body=json.dumps(m));return
  if '/scenery/' in '/'+name and name.endswith('.webp'):
   if which=='atlas-404':r.fulfill(status=404,body='missing intentional atlas');return
   if which=='atlas-sha':
    b=bytearray((DATA/name).read_bytes());b[-1]^=1;r.fulfill(status=200,content_type='image/webp',body=bytes(b));return
  if name.startswith('scenery/amsterdam/releases/') and name.endswith('.bin') and which=='pack-404':
   r.fulfill(status=404,body='missing intentional pack');return
  root=OLD if which=='old-client' or which=='mixed-old-beeld' and name=='beeld.js' or which=='mixed-old-gebouwen' and name=='gebouwen.js' or which=='old-app-new-renderer' and name=='app.js' else NEW
  f=safe(root,name) or safe(DATA,name)
  if not f:missing.append(name);r.fulfill(status=404,body='missing actual map');return
  r.fulfill(status=200,body=f.read_bytes(),content_type=mimetypes.guess_type(f.name)[0] or 'application/octet-stream')
 page.route('**/*',req);return page,calls,errors,missing,mut
def assert_clean(errors,missing):assert not errors and not missing,(errors,missing)
out={}
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path=str(BROWSER),args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 for width in [390,1280]:
  p,c,e,m,mut=setup(browser,'active',width);boot(p);assert state(p)['status']=='actief',state(p)
  p.evaluate("()=>window.__sceneryFirst=window.__test.beeld.scenery")
  initial=state(p);r=drive_start(p,60);assert r['safety_stop'] is None and r['incident'] is None
  mut['changed']=True;r2=p.evaluate(a.BATCH_JS,{'steps':120,'stopAtRoad':False});assert r2['s']>r['s'] and state(p)['release']==initial['release']
  # Existing menu handler returns player to selection; no manual state/position write.
  p.evaluate('()=>window.__test.menu()')
  choose(p,'amsterdam');A=state(p);assert A['status']=='actief'
  membersA=checks_members(p,'amsterdam',True)
  choose(p,'utrecht');U=state(p);assert U['status']=='actief'
  membersU=checks_members(p,'utrecht',True)
  choose(p,'groningen');G=state(p);assert G['release']==initial['release'];assert p.evaluate('()=>window.__test.beeld.scenery===window.__sceneryFirst')
  assert c.count('scenery/groningen/actief.json')==1 and c.count('scenery/amsterdam/actief.json')==1 and c.count('scenery/utrecht/actief.json')==1
  assert c.count('amsterdam/kaart/2_3.bin')==0 and c.count('utrecht/kaart/1_2.bin')==0
  # Renderer-only LOD diagnostic. No physical movement; all groups disposed
  # and loaded again at same coordinates, shared verified Blob texture.
  p.evaluate("""()=>{const g=window.__test.beeld.geb;for(let i=0;i<100;i++)g.rond(-3920,1115,()=>{});}""")
  p.wait_for_function("""()=>{const G=window.__test.beeld.geb.l.filter(b=>b.naam.startsWith('Magnusstraat'));return G.length===7&&G.every(b=>b.g)&&G.filter(b=>b.foto).every(b=>b.g.children.some(x=>x.material?.map&&x.material.map.image));}""",timeout=20000)
  lod=p.evaluate("""()=>{const G=window.__test.beeld.geb, L=G.l.filter(b=>b.naam.startsWith('Magnusstraat')), roofs=L.filter(b=>b.foto);const mats=roofs.map(b=>b.g.children.find(x=>x.material?.map&&x.material.map.image).material);const ids=new Set(mats.map(m=>m.uuid));const ts=new Set(mats.map(m=>m.map.uuid));const x=mats[0],t=x.map;let md=0,td=0;x.addEventListener('dispose',()=>md++);t.addEventListener('dispose',()=>td++);const pos=window.__test.w?.speler?.s;for(let i=0;i<80;i++)G.rond(99999,99999,()=>{});return {groups:L.length,materials:ids.size,textures:ts.size,freed:L.every(b=>!b.g),md,td,blob:roofs[0].atlasURL?.startsWith('blob:'),vehiclePosUnchanged:pos===window.__test.w?.speler?.s};}""")
  assert lod=={'groups':7,'materials':1,'textures':1,'freed':True,'md':1,'td':1,'blob':True,'vehiclePosUnchanged':True},lod
  p.evaluate("""()=>{const g=window.__test.beeld.geb;for(let i=0;i<100;i++)g.rond(-3920,1115,()=>{});}""")
  p.wait_for_function("""()=>window.__test.beeld.geb.l.filter(b=>b.naam.startsWith('Magnusstraat')).every(b=>b.g)""")
  assert sum(n.endswith('magnusstraat-dakatlas.webp') for n in c)==1
  # Rapid overlapping city switches: older completion must not replace last city.
  p.evaluate("""async()=>{const t=window.__test;await Promise.all([t.naarStad('amsterdam'),t.naarStad('utrecht'),t.naarStad('groningen')]);}""")
  assert state(p)['slug']=='groningen' and state(p)['release']==initial['release'] and state(p)['map']==''
  assert_clean(e,m)
  out[f'active-{width}']={'initial':initial,'afterRide':r2['s'],'amsterdam':A,'utrecht':U,'return':G,'marker_requests':{s:c.count(f'scenery/{s}/actief.json') for s in ['groningen','amsterdam','utrecht']},'amsterdam_members':membersA,'utrecht_members':membersU,'lod':lod,'rapid_switch':state(p),'errors':e,'missing':m};p.close()
 for which in ['marker-404','base-mismatch','atlas-404','atlas-sha','pack-404','old-client','mixed-old-beeld','mixed-old-gebouwen','old-app-new-renderer']:
  p,c,e,m,mut=setup(browser,which,390);boot(p);s=state(p)
  if which=='pack-404':
   assert s['status']=='actief';choose(p,'amsterdam');s=state(p);assert s['status']=='basis';members=checks_members(p,'amsterdam',False);assert c.count('amsterdam/kaart/2_3.bin')==1
  else:
   assert s['status'] in ['basis','legacy'] and s['gebouwen']==25,(which,s);members=None
   if which.startswith('mixed') or which in ['old-client','old-app-new-renderer']:assert not any(n.startswith('scenery/') for n in c),(which,c)
   if which=='base-mismatch':assert not any('/releases/' in n for n in c if n.startswith('scenery/'))
   # Genuine native start with legacy geometry, not only state label.
   if which in ['atlas-404','atlas-sha','mixed-old-beeld','old-app-new-renderer']:
    r=drive_start(p,120);assert r['safety_stop'] is None and r['incident'] is None,r
  assert_clean(e,m);out[which]={'status':s,'asset_calls':[n for n in c if n.startswith('scenery/')],'members':members,'errors':e,'missing':m};p.close()
 browser.close()
args.output.parent.mkdir(parents=True,exist_ok=True);args.output.write_text(json.dumps(out,indent=2));print(json.dumps({k:{'status':v.get('status',v.get('return')),'errors':v['errors'],'missing':v['missing']} for k,v in out.items()},indent=2))
