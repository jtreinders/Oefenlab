#!/usr/bin/env python3
"""Take actual native fly-over views on a verified offline snapshot. Never a driven road interval.
The optional test-hook position sets only the before-flight preview; no player is moved.
All actual render controls are original fly-over state/API, with position independent of pitch.
"""
import argparse, base64, hashlib, json, math, mimetypes, re, time
from pathlib import Path
from urllib.parse import unquote,urlparse
from playwright.sync_api import sync_playwright

def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--runtime',type=Path,required=True);p.add_argument('--data',type=Path,required=True);p.add_argument('--output',type=Path,required=True);p.add_argument('--chromium',type=Path)
 p.add_argument('--city',required=True);p.add_argument('--origin-rd',nargs=2,type=float,required=True);p.add_argument('--rd',nargs=2,type=float,required=True);p.add_argument('--bearing',type=float,required=True,help='Degrees clockwise from north');p.add_argument('--altitude',type=float,default=100);p.add_argument('--pitches',type=float,nargs='+',default=[5,71,90]);p.add_argument('--width',type=int,default=1280);p.add_argument('--height',type=int,default=720);p.add_argument('--omit-unrelated-catalog-markers',action='store_true');p.add_argument('--source-note',default='Open-source marking comparison must be recorded independently; game image alone is not proof of actual marks.')
 a=p.parse_args();assert 65<=a.altitude<=145 and 1<=len(a.pitches)<=8 and all(5<=v<=90 for v in a.pitches) and math.isfinite(a.bearing) and all(math.isfinite(v) for v in a.rd+a.origin_rd)
 runtime=a.runtime.resolve();data=a.data.resolve();out=a.output.resolve();out.mkdir(parents=True,exist_ok=True);reqs={};origins={};missing=[];errors=[];omitted=[];frames=[];fatal=None;city_map=None;start=time.monotonic()
 def local(root,name):
  f=(root/name).resolve();return f if f.is_relative_to(root) and f.is_file() else None
 with sync_playwright() as pw:
  launch={'headless':True,'args':['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
  if a.chromium:launch['executable_path']=str(a.chromium)
  browser=pw.chromium.launch(**launch);page=browser.new_page(viewport={'width':a.width,'height':a.height});page.on('pageerror',lambda e:errors.append(str(e)));page.add_init_script('window.__stil=true')
  def request(r):
   u=urlparse(r.request.url)
   if u.hostname!='audit.local':missing.append({'url':r.request.url,'reason':'external network intentionally disabled'});r.abort();return
   n=unquote(u.path.removeprefix('/voorrang-in-de-stad/')) or 'index.html';f=local(runtime,n) or local(data,n)
   if not f:
    m=re.fullmatch(r'(ameland|drachten|lauwersmeer|schiermonnikoog|sneekermeer|veluwe|zuidhorn)/kaart-manifest\.json',n)
    if a.omit_unrelated_catalog_markers and m and m.group(1)!=a.city:omitted.append(n);r.fulfill(status=404,content_type='application/json',body='{}');return
    missing.append({'name':n,'reason':'missing snapshot file'});r.fulfill(status=404,body='missing snapshot file');return
   b=f.read_bytes();reqs[n]={'sha256':hashlib.sha256(b).hexdigest(),'bytes':len(b)}
   if n.endswith('net.bin'):
    import gzip
    origins[n]=json.loads(gzip.decompress(b)).get('o')
   r.fulfill(status=200,body=b,content_type=mimetypes.guess_type(f.name)[0] or 'application/octet-stream')
  page.route('**/*',request)
  try:
   page.goto('http://audit.local/voorrang-in-de-stad/#verkeer',wait_until='domcontentloaded',timeout=45000)
   page.wait_for_function("city=>window.__test?.w&&window.__test?.net?.wegen?.length>0&&[...document.querySelector('#kaartstad').options].some(o=>o.value===city&&!o.disabled)",arg=a.city,timeout=90000)
   # Freeze unrelated random preview; still use the real public dropdown action. No city availability forced.
   page.evaluate("city=>{const s=document.querySelector('#kaartstad');s.value=city;s.dispatchEvent(new Event('change',{bubbles:true}))}",a.city)
   page.wait_for_function("city=>window.__test.S.stad===city&&window.__test.w&&window.__test.net?.wegen.length>0",arg=a.city,timeout=90000)
   city_map=page.evaluate('()=>window.__test.STEDEN[window.__test.S.stad].map');origin=origins.get(city_map+'net.bin')
   if not origin or list(map(float,origin))!=a.origin_rd:raise RuntimeError('RD origin not verified against actual loaded net')
   view=page.evaluate('''v=>{const t=window.__test,n=t.net,x=v[0],y=v[1];if(!n.dek(x,y))throw Error('Kijkpunt buiten werkelijke kaartdekking');const k=n.klik(x,y,'auto',280)||n.klik(x,y,'fiets',280);if(!k)throw Error('Geen nabijgelegen weg voor gemeten referentiehoogte');const z=n.punt(n.wegen[k.w],k.s).z;if(!Number.isFinite(z))throw Error('Geen bruikbare modelhoogte');t.zet(x,y,z);return {x,y,z,reference_road:k.w};}''',[a.rd[0]-origin[0],a.rd[1]-origin[1]])
   for _ in range(120):
    if page.evaluate('''()=>{const t=window.__test;t.stap(0);return t.S.fase==='menu'&&t.beeld.dichtbij(t.kp[0],t.kp[1]);}'''):break
    page.wait_for_timeout(150)
   else:raise RuntimeError('Kijkpunt tile loading timeout')
   page.locator('#meekijken').click();page.wait_for_function('window.__test.vlucht&&window.__test.S.fase==="kijk"',timeout=15000)
   for pitch in a.pitches:
    f=page.evaluate('''async arg=>{const t=window.__test,v=t.vlucht,cam=t.beeld.c;const h=(90-arg.bearing)*Math.PI/180;if(typeof v.zetKijkhoek!=='function')throw Error('Runtime ondersteunt gecontroleerde kijkhoek niet');const prev=[v.x,v.y,v.grond];v.draai(h-v.richting);v.zetHoogte(arg.altitude);v.zetKijkhoek(arg.pitch);t.stap(0);if(v.x!==prev[0]||v.y!==prev[1]||v.grond!==prev[2])throw Error('Fly-over camera verplaatst fysica');if(!t.beeld.dichtbij(v.x,v.y))throw Error('Onvolledige omringende tegels');const D=cam.getWorldDirection(new cam.position.constructor(0,0,0));return {local:[v.x,v.y,v.grond],camera:[cam.position.x,cam.position.y,cam.position.z],direction:[D.x,D.y,D.z],up:[cam.up.x,cam.up.y,cam.up.z],altitude_m:v.hoogte,bearing_deg:(90-v.richting*180/Math.PI+360)%360,pitch_down_deg:v.kijkhoek,measured_pitch_deg:Math.asin(Math.max(-1,Math.min(1,-D.y)))*180/Math.PI,fov:cam.fov,reference_mode:'fly-over camera positioned before flight, no road movement',image:t.beeld.r.domElement.toDataURL('image/jpeg',.9)};}''',{'bearing':a.bearing,'altitude':a.altitude,'pitch':pitch})
    if abs(f['measured_pitch_deg']-pitch)>.001:raise RuntimeError('Camera pitch mismatch')
    name=f'flyover-{a.city}-RD{round(a.rd[0])}_{round(a.rd[1])}-bearing{round(a.bearing%360)}-down{pitch:g}.jpg';b=base64.b64decode(f.pop('image').split(',',1)[1]);(out/name).write_bytes(b);f.update(file=name,sha256=hashlib.sha256(b).hexdigest(),rd=a.rd,reference_road=view['reference_road']);frames.append(f)
  except Exception as e:fatal=str(e)
  finally:browser.close()
 report={'status':'PASS' if not (fatal or missing or errors) and len(frames)==len(a.pitches) else 'PARTIAL_OR_FAILED','method':'actual native fly-over camera only; pre-positioned diagnostic viewpoint, no driven interval or physical route distance','city':a.city,'map_prefix':city_map,'origin_rd':a.origin_rd,'route_distance_m':0,'road_segments_driven':0,'source_note':a.source_note,'request_hashes':reqs,'js_errors':errors,'missing_requests':missing,'omitted_unrelated_markers':omitted,'fatal':fatal,'frames':frames,'wall_seconds':round(time.monotonic()-start,2)}
 (out/'flyoveraudit.json').write_text(json.dumps(report,indent=2,ensure_ascii=False));print(json.dumps({k:report[k] for k in ('status','fatal','road_segments_driven','wall_seconds','missing_requests','js_errors')},ensure_ascii=False));return 0 if report['status']=='PASS' else 1
if __name__=='__main__':raise SystemExit(main())
