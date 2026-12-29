#!/usr/bin/env python3
"""Actual game entry, mixed-cache + fallback and real Gebouwen texture reuse.
All HTTP intercepted locally. No production requests or map writes.
"""
import argparse,hashlib,json,mimetypes,re
from pathlib import Path
from urllib.parse import unquote,urlparse
from playwright.sync_api import sync_playwright

def main(base,new,data,chromium,out):
    root='/voorrang-in-de-stad/';results={};out.mkdir()
    cases={
      'all-new':set(), 'all-old':{'app.js','beeld.js','gebouwen.js','scenery.js'},
      'cached-old-app':{'app.js'},'cached-old-beeld':{'beeld.js'},'cached-old-gebouwen':{'gebouwen.js'},'cached-old-scenery':{'scenery.js'},
      '404':set(),'corrupt':set(),'short':set(),
    }
    with sync_playwright() as pw:
      browser=pw.chromium.launch(executable_path=str(chromium),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
      for case,old in cases.items():
        page=browser.new_page(viewport={'width':390,'height':844});page.add_init_script('window.__stil=true');errors=[];calls=[];missing=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        def route(r):
            u=urlparse(r.request.url)
            if u.hostname!='localhost':missing.append(u.hostname);r.abort();return
            name=unquote(u.path.removeprefix(root)) or 'index.html';f=(base if name in old else new)/name
            if not f.is_file():f=data/name
            if not f.is_file():
                if re.fullmatch(r'(ameland|drachten|lauwersmeer|schiermonnikoog|sneekermeer|veluwe|zuidhorn)/kaart-manifest\.json|scenery/(groningen|utrecht)/actief\.json',name):r.fulfill(status=404,content_type='application/json',body='{}');return
                missing.append(name);r.fulfill(status=404,body='not in snapshot');return
            b=f.read_bytes();calls.append(dict(name=name,sha256=hashlib.sha256(b).hexdigest()))
            if name.endswith('oefenlab-posters.webp'):
              if case=='404':r.fulfill(status=404,body='missing');return
              if case=='corrupt':b=b[:-1]+bytes([b[-1]^1])
              if case=='short':b=b[:-1]
            r.fulfill(status=200,body=b,content_type=mimetypes.guess_type(f.name)[0] or 'application/octet-stream')
        page.route('**/*',route);page.goto('http://localhost'+root+'#verkeer',wait_until='domcontentloaded');page.wait_for_function("window.__test?.S?.route && window.__test?.net?.wegen.length>0",timeout=90000)
        # Same actual user-visible city selector; no route/coordinate change.
        page.evaluate("async()=>{await window.__test.naarStad('amsterdam')}");page.wait_for_function("window.__test.S.stad==='amsterdam'&&window.__test.w&&window.__test.S.route&&window.__test.net?.wegen.length>0",timeout=90000)
        info=page.evaluate("()=>{const t=window.__test,b=t.beeld.geb.l.find(x=>x.naam.startsWith('Reclamezuil Nieuwezijds Voorburgwal'));return {status:t.beeld.scenery?.status??null,compat:t.beeld.scenery?.compat??null,column:!!b,poster:!!b?.posterFoto,neutralKeys:Object.keys(b?.d||{}),siteApp:t.S.fase}}")
        p=[x for x in calls if x['name'].endswith('oefenlab-posters.webp')];assert info['siteApp'] in ('laden','menu') and info['column'] and not errors and not missing,(case,info,errors,missing)
        if case=='all-new':
            assert info['status']=='actief' and info['compat']=='scenery-poster-v1' and info['poster'] and len(p)==1,(case,info,p)
            # Test the actual candidate renderer, not the earlier prototype adapter.
            shared=page.evaluate("""async()=>{
             const {Gebouwen,posterCacheState}=await import('./gebouwen.js');const THREE=await import('./three.module.min.js');
             const t=window.__test,pin=t.beeld.scenery,base=pin.gebouwen.find(b=>b.posterFoto),scene=new THREE.Scene(),gb=new Gebouwen(scene);
             const prior=posterCacheState();if(prior.length!==0)throw Error('cache test requires no prior viewer');
             let texDisposals=0,matDisposals=0;const dt=THREE.Texture.prototype.dispose,dm=THREE.Material.prototype.dispose;let observedTexture=null,observedMaterial=null;
             THREE.Texture.prototype.dispose=function(){if(this===observedTexture)texDisposals++;return dt.call(this);};THREE.Material.prototype.dispose=function(){if(this===observedMaterial)matDisposals++;return dm.call(this);};
             try{
              gb.stad([{...base,x:0,y:0},{...base,x:3,y:0}],pin);gb.rond(0,0,()=>{});gb.rond(0,0,()=>{});
              const wait=async()=>{for(let i=0;i<100;i++){if(gb.l.every(x=>x.posterMesh?.visible))return;await new Promise(r=>setTimeout(r,20));}throw Error('poster texture not loaded');};await wait();
              const [a,b]=gb.l;const initial=posterCacheState();observedMaterial=a.posterMesh.material;observedTexture=observedMaterial.map;
              if(!observedTexture||observedMaterial!==b.posterMesh.material||initial.length!==1||initial[0].refs!==2)throw Error('atlas not actually shared');
              gb.ruim(a);const one=posterCacheState();if(one[0].refs!==1||texDisposals||matDisposals)throw Error('early dispose');
              gb.ruim(b);const last=posterCacheState();if(last.length||texDisposals!==1||matDisposals!==1)throw Error('late dispose');
              // Reentry then immediate unload while asynchronous blob decode pending.
              gb.rond(0,0,()=>{});gb.ruim(gb.l[0]);await new Promise(r=>setTimeout(r,250));if(posterCacheState().length)throw Error('stale callback resurrected cache');
              // Legacy records containing poster data without an approved pin are neutral.
              gb.stad([{...base,x:0,y:0}],null);gb.rond(0,0,()=>{});if(gb.l[0].posterMesh||gb.l[0].g.children.length!==2)throw Error('legacy bypass');gb.ruim(gb.l[0]);
              return {initial,one,last,texDisposals,matDisposals,sharedMaterial:true,legacyNeutral:true,staleCallbackSafe:true};
             }finally{THREE.Texture.prototype.dispose=dt;THREE.Material.prototype.dispose=dm;}
            }""")
            info['shared_renderer']=shared
        else:
            assert info['status']=='basis' and not info['poster'] and set(info['neutralKeys'])=={'metaal','verf'},(case,info)
            assert len(p)==(1 if case in ('404','corrupt','short') else 0),(case,p)
        results[case]={'info':info,'errors':errors,'missing':missing,'poster_requests':len(p),'request_count':len(calls)};print(case,json.dumps(results[case]),flush=True);page.close()
      browser.close()
    (out/'native-cache-fallback.json').write_text(json.dumps(results,indent=2));print('PASS',len(results),'native actual game cases',flush=True)
if __name__=='__main__':
    a=argparse.ArgumentParser();
    for k in ('base','new','data','chromium','out'):a.add_argument('--'+k,type=Path,required=True)
    n=a.parse_args();main(**vars(n))
