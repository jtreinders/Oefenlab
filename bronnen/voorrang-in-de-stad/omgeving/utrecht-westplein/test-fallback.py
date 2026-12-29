#!/usr/bin/env python3
"""Read-only, offline WebGL routeaudit. No game code or production files edited.
Drive via existing private test hook and Wereld.piloot/stap at 1/60s; sampled
real WebGL frames. No teleport, position write, collision recovery or fake mileage.
"""
import argparse, base64, csv, gzip, hashlib, json, math, mimetypes, re, time
from pathlib import Path
from urllib.parse import unquote,urlparse
from playwright.sync_api import sync_playwright

ROUTE_JS=r"""arg => {
  const t=window.__test,n=t.net,S=t.S;
  if (!n || !S || !n.wegen?.length || typeof n.maakRoute!=='function') throw Error('Geen bruikbaar landnet');
  if (n.water || arg.mode!=='auto'&&arg.mode!=='fiets') throw Error('Alleen landaudit');
  const st=t.STEDEN[S.stad];if (!st || !st.rondes?.length) throw Error('Geen kaartconfig');
  let r=st.rondes[Math.min(arg.round,st.rondes.length-1)];
  const area=arg.area??r.slice(1,4),target=arg.length??Math.min(800,r[4]);
  const mulberry=z=>()=>{z|=0;z=z+0x6D2B79F5|0;let a=Math.imul(z^z>>>15,1|z);a=a+Math.imul(a^a>>>7,61|a)^a;return((a^a>>>14)>>>0)/4294967296};
  let q=arg.q,usedSeed=null;
  if (!q) {
    for(let i=0;i<60;i++){let seed=arg.seed+i,rt=n.maakRoute(arg.mode,mulberry(seed),area,target);
      if(rt?.q?.length>=arg.roads){let sub=rt.q.slice(0,arg.roads);if(new Set(sub.map(x=>x>>1)).size===sub.length){q=sub;usedSeed=seed;break;}}}
  }
  if(!q||q.length<5||q.length>10||new Set(q.map(x=>x>>1)).size!==q.length) throw Error('Geen vaste 5–10 unieke wegdelen geselecteerd');
  if(q.some(v=>!Number.isInteger(v)||v<0||!n.wegen[v>>1]||!n.mag(n.wegen[v>>1],v&1,arg.mode))) throw Error('Onwettige modelrichting');
  const steps=n.stappen(q);
  if(steps.some(s=>s.i<0||s.j<0||!n.keuzes(s.k,s.i,arg.mode).includes(s.j)))throw Error('Geen aaneengesloten modelroute');
  S.route={q,m:q.reduce((a,x)=>a+n.wegen[x>>1].L,0),st:steps};S.zaad=arg.seed;
  S.soort=arg.mode;S.stuur=false;S.druk=arg.traffic;S.los=false;S.les=null;S.blad='';
  t.scherm();
  return {city:S.stad,map_prefix:st.map,mode:arg.mode,seed:arg.seed,route_seed:usedSeed,area,round:arg.round,traffic_index:arg.traffic,route_m_model:S.route.m,q,
    roads:q.map(v=>{const w=n.wegen[v>>1];return {id:w.i,direction:v&1,name:w.n||'',type:w.t,width_m:w.w,model_lanes:w.bn??null,model_limit:w.sn??null,length_m:w.L,
     endpoints_local:[[w.x[0],w.y[0]],[w.x.at(-1),w.y.at(-1)]],vehicle_flags:{auto:!!w.au,fiets:!!w.fi,one_way:!!w.e,bicycle_counterflow:!!w.ft}};})};
}"""
INIT_JS=r"""() => {
 const t=window.__test,w=t.w,p=w.speler;
 if(!p||p.vrij||t.S.los||t.S.fase!=='rit'||typeof w.piloot!=='function'||typeof w.stap!=='function')throw Error('Routegebonden bestuurder ontbreekt');
 if(!p.st||p.st.length!==t.S.route.q.length||p.pas.length!==t.S.route.q.length-1)throw Error('Wegintervallen niet eenduidig');
 window.__stil=true; // existing test freeze; no physics until explicit stepping
 const z=window.__routeaudit={s0:p.s,t0:w.t,steps:0,last_s:p.s,events:[],samples:[],brakeFrames:0,gasFrames:0,safetyStop:null};
 const coords=w.pos(p);
 return {s:p.s,t:w.t,pos:[coords.x,coords.y,coords.z],camera:t.S.cam,
  intervals:p.st.map(([a,b,van],i)=>({index:i,a,b,initial_offset_m:van,road_id:t.S.route.q[i]>>1,direction:t.S.route.q[i]&1})),
  intersections:p.pas.map(q=>({s0:q.s0,s1:q.s1,node:q.k.id,incoming:q.k.ar[q.i].e,outgoing:q.k.ar[q.j].e})),end_s:w.eindS};
}"""
BATCH_JS=r"""arg => {
 const t=window.__test,w=t.w,p=w.speler,z=window.__routeaudit;
 if(!window.__stil||!z||p.vrij||t.S.los)throw Error('Auditmodus gewijzigd');
 const interval=s=>p.st.findIndex(([a,b])=>s>=a-.001&&s<=b+.001);
 let previous=interval(p.s),crossed=false;
 for(let i=0;i<arg.steps;i++){
   if(w.voorval||w.aankomst()||z.safetyStop)break;
   // Same built-in "Voorbeeldige bestuurder, voor automatische proefritten".
   w.piloot(); if(p.gas)z.gasFrames++;else z.brakeFrames++;
   const prior=p.s;w.stap(1/60);z.steps++;
   const q=w.pos(p); const ds=p.s-prior,bound=Math.max(.5,Math.abs(p.v)/60+.2);
   if(!Number.isFinite(p.s)||ds<-.00001||ds>bound||!Number.isFinite(q.x)||!Number.isFinite(q.y)||!Number.isFinite(q.z)){
      z.safetyStop={reason:'ongeldige of niet-continue positie',prior,after:p.s,ds,bound};break;
   }
   if(typeof t.net.dek==='function'&&!t.net.dek(q.x,q.y)){z.safetyStop={reason:'buiten geladen kaartdekking',x:q.x,y:q.y,s:p.s};break;}
   const si=interval(p.s);
   if(si!==previous){if(si>=0)z.events.push({s:p.s,t:w.t-z.t0,road_index:si,road_id:t.S.route.q[si]>>1,direction:t.S.route.q[si]&1});previous=si;crossed=si>=0;}
   if(z.steps%30===0||crossed||w.voorval||w.aankomst())z.samples.push({sim_t_s:w.t-z.t0,s_m:p.s,x:q.x,y:q.y,z:q.z,road_index:si,speed_m_s:p.v,gas:p.gas,phase:t.S.fase});
   z.last_s=p.s;
   if(crossed&&arg.stopAtRoad)break;
 }
 const q=w.pos(p);
 const result={s:p.s,t:w.t-z.t0,pos:[q.x,q.y,q.z],speed:p.v,road_index:interval(p.s),step_count:z.steps,gas_frames:z.gasFrames,brake_frames:z.brakeFrames,
  reached:w.aankomst(),incident:w.voorval?{reason:w.voorval.reden??'voorval'}:null,safety_stop:z.safetyStop,crossed,
  events:z.events.splice(0),samples:z.samples.splice(0)};
 // The engine advances in exact 1/60s increments; render in a separate checkpoint.
 return result;
}"""
FRAME_JS=r"""arg=>{
 const t=window.__test,w=t.w,p=w.speler,q=w.pos(p);
 if(!window.__stil)throw Error('Auditframe zonder freeze');
 t.S.cam=arg.cam;t.beeld.ogen=arg.cam===1;
 // Camera interpolates using dt, so dt=0 leaves the camera frozen at the start.
 // Pause only the app phase during camera settling; physics state must remain unchanged.
 const phase=t.S.fase, beforeS=p.s,beforeT=w.t;
 try { t.S.fase='audit-pauze'; t.stap(.25); }
 finally {t.S.fase=phase;}
 if(w.t!==beforeT||p.s!==beforeS)throw Error('Camera heeft fysica verplaatst');

 if(!t.beeld.dichtbij(w.mid[0],w.mid[1]))return {ready:false,position:[q.x,q.y,q.z]};
 let canvas=t.beeld.r.domElement;
 const cam=t.beeld.c, dir=cam.getWorldDirection(new cam.position.constructor(0,0,0));
 const bearing=(Math.atan2(dir.x,-dir.z)*180/Math.PI+360)%360;
 return {ready:true,position:[q.x,q.y,q.z],s:p.s,sim_t:w.t-window.__routeaudit.t0,camera:t.S.cam,camera_bearing_deg:bearing,camera_position:[cam.position.x,cam.position.y,cam.position.z],
  image:canvas.toDataURL('image/jpeg',.84),render:{calls:t.beeld.r.info.render.calls,triangles:t.beeld.r.info.render.triangles,textures:t.beeld.r.info.memory.textures,geometries:t.beeld.r.info.memory.geometries},fov:cam.fov};
}"""

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def writejson(p,x):p.write_text(json.dumps(x,ensure_ascii=False,indent=2))
def csvfile(p,rows,keys):
    with p.open('w',newline='',encoding='utf-8') as f:
        w=csv.DictWriter(f,fieldnames=keys,extrasaction='ignore');w.writeheader();w.writerows(rows)

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--runtime',type=Path,required=True,help='Local verified runtime snapshot; no internet fallback')
    p.add_argument('--data',type=Path,required=True,help='Local map directory (net.bin etc) or a local whole-site data root')
    p.add_argument('--output',type=Path,required=True);p.add_argument('--chromium',type=Path)
    p.add_argument('--entry',choices=['proef','verkeer'],default='proef');p.add_argument('--city',help='Existing runtime city selector (only verkeer entry)')
    p.add_argument('--map-prefix',default='proef/',help='Path in browser for single-map data root; e.g. proef/')
    p.add_argument('--map-root',action='store_true',help='Data contains every city prefix; no stripping')
    p.add_argument('--defer-preview',action='store_true',help='Local snapshot only: freeze initial random city unrelated preview; choose fixed route via existing test hook before true start. Not for switching city.')
    p.add_argument('--omit-unrelated-catalog-markers',action='store_true',help='For isolated existing-city audit only: record omitted unrelated map manifests as unavailable, never as playable')
    p.add_argument('--mode',choices=['auto','fiets'],default='auto');p.add_argument('--roads',type=int,choices=range(5,11),default=8)
    p.add_argument('--route-q',help='JSON array of integer road_id*2+direction; runtime-specific stable seed replay')
    p.add_argument('--seed',type=int,default=53);p.add_argument('--round',type=int,default=0);p.add_argument('--area',nargs=3,type=float)
    p.add_argument('--length',type=float);p.add_argument('--traffic',type=int,choices=[0,1,2],default=0)
    p.add_argument('--max-seconds',type=float,default=300);p.add_argument('--batch-seconds',type=float,default=3)
    p.add_argument('--origin-rd',nargs=2,type=float,required=True,help='Verified map origin from net.bin; no inferred map location')
    p.add_argument('--width',type=int,default=960);p.add_argument('--height',type=int,default=650)
    x=p.parse_args();assert 0<x.batch_seconds<=5 and 10<=x.max_seconds<=900
    runtime=x.runtime.resolve();data=x.data.resolve();out=x.output.resolve();out.mkdir(parents=True,exist_ok=True)
    assert (runtime/'index.html').is_file() and (runtime/'app.js').is_file()
    request=[];missing=[];optional=[];errors=[];frames=[];samples=[];events=[];last=None;route=None;initial=None;fatal=None;requested_origins={}
    start=time.monotonic()
    def safe(root,name):
        f=(root/name).resolve()
        return f if f.is_relative_to(root) and f.is_file() else None
    with sync_playwright() as pw:
        launch={'headless':True,'args':['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
        if x.chromium:launch['executable_path']=str(x.chromium)
        browser=pw.chromium.launch(**launch);page=browser.new_page(viewport={'width':x.width,'height':x.height})
        page.on('pageerror',lambda e:errors.append(str(e)))
        if x.defer_preview:page.add_init_script('window.__stil=true')
        page.add_init_script('window.__fallbackCalls=0; window.createImageBitmap=async()=>{window.__fallbackCalls++; throw new Error("forced bitmap fallback test");}')
        def route_req(r):
            u=urlparse(r.request.url)
            if u.hostname!='audit.local':missing.append({'url':r.request.url,'reason':'external network intentionally disabled'});r.abort();return
            name=unquote(u.path.removeprefix('/voorrang-in-de-stad/')) or 'index.html'
            f=safe(runtime,name)
            if not f:
                if x.map_root:f=safe(data,name)
                elif name.startswith(x.map_prefix):f=safe(data,name[len(x.map_prefix):])
            if not f:
                # The catalog asynchronously requests other maps' availability markers. An existing city
                # audit can explicitly omit them, but the selected map's data is always mandatory.
                marker=re.fullmatch(r'(ameland|drachten|lauwersmeer|schiermonnikoog|sneekermeer|veluwe|zuidhorn)/kaart-manifest\.json',name)
                if x.omit_unrelated_catalog_markers and marker and marker.group(1)!=x.city:
                    optional.append({'name':name,'reason':'unrelated manifest intentionally not in isolated snapshot'})
                    r.fulfill(status=404,content_type='application/json',body='{}');return
                missing.append({'url':r.request.url,'reason':'snapshot file unavailable'});r.fulfill(status=404,body='missing snapshot file');return
            request.append({'name':name,'sha256':sha(f),'bytes':f.stat().st_size})
            if name.endswith('net.bin'):
                try:requested_origins[name]=json.loads(gzip.decompress(f.read_bytes())).get('o')
                except Exception:requested_origins[name]=None
            r.fulfill(status=200,body=f.read_bytes(),content_type=mimetypes.guess_type(f.name)[0] or 'application/octet-stream')
        page.route('**/*',route_req)
        try:
            page.goto('http://audit.local/voorrang-in-de-stad/#'+x.entry,wait_until='domcontentloaded',timeout=45000)
            page.wait_for_function("window.__test && window.__test.S.route && window.__test.net?.wegen.length>0" if x.defer_preview else "window.__test && window.__test.S.fase==='menu' && window.__test.net?.wegen.length>0",timeout=90000)
            if x.city and x.entry=='verkeer':
                # Same user-visible selector when available; only known existing id.
                page.evaluate("""city=>{let b=[...document.querySelectorAll('[data-stad]')].find(v=>v.dataset.stad===city);if(b){b.click();return;}let s=document.querySelector('#kaartstad,#kaartkeuze');if(s&&[...s.options].some(o=>o.value===city&&!o.disabled)){s.value=city;s.dispatchEvent(new Event('change',{bubbles:true}));return;}if(window.__test.S.stad!==city)throw Error('Kaartkeuze niet beschikbaar');}""",x.city)
                page.wait_for_function("city=>window.__test.S.stad===city&&window.__test.w&&window.__test.S.route&&window.__test.net?.wegen.length>0" if x.defer_preview else "city=>window.__test.S.stad===city&&window.__test.S.fase==='menu'",arg=x.city,timeout=90000)
            # Browser-visible route and mode selected before start, not a position change.
            route=page.evaluate(ROUTE_JS,{'q':json.loads(x.route_q) if x.route_q else None,'roads':x.roads,'seed':x.seed,'round':x.round,'mode':x.mode,'traffic':x.traffic,'area':x.area,'length':x.length})
            origin=requested_origins.get(route['map_prefix']+'net.bin')
            if not origin or list(map(float,origin))!=list(x.origin_rd):raise RuntimeError('Opgegeven RD-nulpunt stemt niet overeen met werkelijk geladen net.bin')
            # Freeze before start, then call real game setup/render with dt=0 until ready.
            # No initial real-time frame may advance physics before measurement.
            page.evaluate("()=>{window.__stil=true}")
            page.locator('#start').evaluate('(b)=>b.click()') # existing native start handler
            for _ in range(120):
                if page.evaluate("()=>{window.__test.stap(0);return window.__test.S.fase==='rit'&&!!window.__test.w?.speler;}"):break
                page.wait_for_timeout(200)
            else:raise RuntimeError('Game start / tegel laden duurde te lang')
            initial=page.evaluate(INIT_JS)
            def capture(label,index,cam):
                for _ in range(60):
                    z=page.evaluate(FRAME_JS,{'cam':cam})
                    if z['ready']:
                        road=route['roads'][index];street=re.sub(r'[^a-zA-Z0-9_-]+','-',road['name']).strip('-')[:36] or 'naamloos'
                        rx=z['position'][0]+x.origin_rd[0];ry=z['position'][1]+x.origin_rd[1]
                        name=f"{len(frames):02d}-{label}-{road['id']}-{street}-RD{round(rx)}_{round(ry)}-cam{cam}.jpg";f=out/name;f.write_bytes(base64.b64decode(z.pop('image').split(',',1)[1]))
                        z.update(file=name,road_index=index,sha256=sha(f),rd_x=z['position'][0]+x.origin_rd[0],rd_y=z['position'][1]+x.origin_rd[1]);frames.append(z);return
                    page.wait_for_timeout(250)
                raise RuntimeError('WebGL tegel buiten tijdslimiet / ontbrekende snapshot')
            capture('start',0,1)
            seen={0}; checks=[129.,133.,136.,140.]
            while True:
                steps=round(x.batch_seconds*60)
                if checks: steps=min(steps,max(1,round(checks[0]*60)-(last['step_count'] if last else 0)))
                last=page.evaluate(BATCH_JS,{'steps':steps,'stopAtRoad':True})
                samples.extend(last.pop('samples'));events.extend(last.pop('events'))
                if last['road_index']>=0 and last['road_index'] not in seen:
                    seen.add(last['road_index']);capture('weg',last['road_index'],1 if last['road_index']%3 else 0)
                if checks and last['step_count']>=round(checks[0]*60):
                    t_check=checks.pop(0); capture('checkpoint-'+str(t_check),max(0,last['road_index']),0 if t_check in (133.,136.) else 1)
                if last['incident'] or last['safety_stop'] or last['reached'] or last['t']>=x.max_seconds or errors or missing:break
            capture('einde',max(0,last['road_index']),1)
            # Diagnostic of actual native cache lifecycle; no vehicle teleport or mileage claim.
            q=page.evaluate("""()=>{const t=window.__test,b=t.beeld,e=b.blok.get('3_5');if(e?.st!=='klaar')throw Error('target tile not loaded');window.__qaOld=e;window.__qaDisposed=0;e.foto.addEventListener('dispose',()=>window.__qaDisposed++);b.rond(1000000,1000000,false);return {firstFallback:window.__fallbackCalls,disposed:window.__qaDisposed,evicted:!b.blok.has('3_5')};}""")
            for _ in range(120):
                done=page.evaluate("""()=>{const b=window.__test.beeld;b.rond(-875,375,false);return b.blok.get('3_5')?.st==='klaar'&&b.blok.get('3_5')!==window.__qaOld;}""")
                if done:break
                page.wait_for_timeout(200)
            else:raise RuntimeError('reload failed')
            q.update(page.evaluate("""()=>{const b=window.__test.beeld,e=b.blok.get('3_5');return {reloaded:!!e.foto,dimensions:[e.foto.image.width,e.foto.image.height],fallbackCalls:window.__fallbackCalls,oldDisposed:window.__qaDisposed,subCount:e.subs.length};}"""));writejson(out/'cache-fallback.json',q)
            if not(q['disposed'] and q['evicted'] and q['reloaded'] and q['dimensions']==[1024,1024] and q['fallbackCalls']>q['firstFallback']):raise RuntimeError('cache texture fallback evidence failed')
        except Exception as e:fatal=str(e)
        finally:browser.close()
    # Report only distance actually advanced; selected route is not covered route.
    segments=[]
    if initial and last and route:
      for i,row in enumerate(initial['intervals']):
        start_s=max(initial['s'],row['a']);end_s=min(last['s'],row['b']);travel=max(0,end_s-start_s)
        segments.append({**row,'street':route['roads'][i]['name'],'model_width_m':route['roads'][i]['width_m'],'model_lane_data':json.dumps(route['roads'][i]['model_lanes']),'model_speed_limit':route['roads'][i]['model_limit'],
          'actual_distance_m':round(travel,3),'interval_m':round(row['b']-row['a'],3),'covered_fraction':round(travel/max(.001,row['b']-row['a']),4),'status':'covered' if travel>1 else 'not-covered'})
    for s in samples:s.update(rd_x=s['x']+x.origin_rd[0],rd_y=s['y']+x.origin_rd[1])
    status='PASS' if not (fatal or errors or missing) and last and last['reached'] and not (last['incident'] or last['safety_stop']) and len(segments)>=5 and all(s['actual_distance_m']>1 for s in segments) else 'PARTIAL_OR_FAILED'
    manifest={'status':status,'method':'offline WebGL entry, built-in Wereld.piloot, physics batch 1/60s, sampled WebGL frames, no teleport/no forced recovery; not real-time full-frame rendering or human driving','snapshot_app_sha256':sha(runtime/'app.js'),'snapshot_index_sha256':sha(runtime/'index.html'),'snapshot_root':str(runtime.name),'deferred_initial_unrelated_preview':x.defer_preview,'origin_rd':x.origin_rd,'route':route,'initial':initial,'last':last,'actual_distance_m':round(last['s']-initial['s'],3) if last and initial else 0,'simulated_seconds':last['t'] if last else None,'wall_seconds':round(time.monotonic()-start,2),'fatal':fatal,'js_errors':errors,'missing_requests':missing,'omitted_unrelated_catalog_markers':optional,'requests':list({r['name']:r for r in request}.values()),'segments':segments,'frames':frames,'events':events,'limitations':'This does not validate traffic rules, current lane marking, building likeness, or road permissions.'}
    writejson(out/'audit.json',manifest);writejson(out/'trajectory.json',samples)
    csvfile(out/'wegdelen.csv',segments,['index','road_id','direction','street','a','b','initial_offset_m','actual_distance_m','interval_m','covered_fraction','status','model_width_m','model_lane_data','model_speed_limit'])
    csvfile(out/'trajectory.csv',samples,['sim_t_s','s_m','x','y','z','rd_x','rd_y','road_index','speed_m_s','gas','phase'])
    csvfile(out/'frames.csv',frames,['file','road_index','camera','camera_bearing_deg','s','sim_t','rd_x','rd_y','sha256','ready'])
    # Human source comparisons intentionally blank; source references must be separately recorded.
    csvfile(out/'bronvergelijking.csv',[{'road_id':s['road_id'],'street':s['street'],'direction':s['direction'],'road_sample_rd_x':next((f['rd_x'] for f in frames if f['road_index']==s['index']),''),'road_sample_rd_y':next((f['rd_y'] for f in frames if f['road_index']==s['index']),''),'status':'te-vergelijken'} for s in segments],['road_id','street','direction','road_sample_rd_x','road_sample_rd_y','status','actual_lane_count','marking','geometry_issue','source_url','source_date','verification_notes'])
    # Reserve 3–5 actual sampled viewpoints for a separate, manual building comparison.
    # Position is the camera/vehicle location, NOT a building's address or an automatic likeness verdict.
    choices=[i for i,f in enumerate(frames) if f['road_index']>=0]
    if len(choices)>5:choices=[choices[round(i*(len(choices)-1)/4)] for i in range(5)]
    refs=[]
    for i in choices:
        f=frames[i];refs.append({'frame':f['file'],'road_id':route['roads'][f['road_index']]['id'] if route else '', 'viewpoint_rd_x':f['rd_x'],'viewpoint_rd_y':f['rd_y'],'camera':f['camera'],'camera_bearing_deg':f['camera_bearing_deg'],'status':'te-vergelijken'})
    csvfile(out/'gebouwreferenties.csv',refs,['frame','road_id','viewpoint_rd_x','viewpoint_rd_y','camera','camera_bearing_deg','status','building_RD_x','building_RD_y','bag_id','source_url','source_date','licence','visible_discrepancy','proposal'])
    print(json.dumps({k:manifest[k] for k in ('status','actual_distance_m','simulated_seconds','wall_seconds','fatal','js_errors','missing_requests')},ensure_ascii=False))
    return 0 if status=='PASS' else 1
if __name__=='__main__':raise SystemExit(main())

