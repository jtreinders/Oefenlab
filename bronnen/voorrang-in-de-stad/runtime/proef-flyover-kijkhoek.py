#!/usr/bin/env python3
"""Native desktop and CDP touch flight controls against a local verified map snapshot.
No external requests, no gameplay edits, normal pilot menu and fly-over button.
Physical movement uses genuine input events and existing app steps; no pose writes.
"""
import argparse,hashlib,json,math,mimetypes,re
from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright

def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--runtime',type=Path,required=True);p.add_argument('--data',type=Path,required=True);p.add_argument('--output',type=Path,required=True);p.add_argument('--chromium',type=Path);p.add_argument('--city',default='zuidhorn');p.add_argument('--legacy-dir',type=Path);p.add_argument('--legacy-files',default='',help='Komma-gescheiden oude app.js/index.html/vlucht.js uit dezelfde runtimebasis');p.add_argument('--layout',choices=['desktop','portrait','landscape','all'],default='all');a=p.parse_args();runtime=a.runtime.resolve();data=a.data.resolve();out=a.output.resolve();out.mkdir(parents=True,exist_ok=True)
 layouts={'desktop':(1280,720,False),'portrait':(390,844,True),'landscape':(844,390,True)};wanted=list(layouts) if a.layout=='all' else [a.layout];all_results={};legacy=set(filter(None,a.legacy_files.split(',')));assert legacy<=set(['app.js','index.html','vlucht.js']);assert not legacy or a.legacy_dir
 with sync_playwright() as pw:
  launch={'headless':True,'args':['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
  if a.chromium:launch['executable_path']=str(a.chromium)
  for name in wanted:
   width,height,touch=layouts[name];reqs={};errors=[];missing=[];omitted=[];observations={};fatal=None
   browser=pw.chromium.launch(**launch);ctx=browser.new_context(viewport={'width':width,'height':height},is_mobile=touch,has_touch=touch,device_scale_factor=1);page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));page.add_init_script('window.__stil=true');cdp=ctx.new_cdp_session(page)
   def locate(root,n):
    f=(root/n).resolve();return f if f.is_relative_to(root) and f.is_file() else None
   def req(r):
    u=urlparse(r.request.url)
    if u.hostname!='audit.local':missing.append({'external':r.request.url});r.abort();return
    n=unquote(u.path.removeprefix('/voorrang-in-de-stad/')) or 'index.html';f=locate(a.legacy_dir.resolve(),n) if n in legacy else locate(runtime,n) or locate(data,n)
    if not f:
     m=re.fullmatch(r'(ameland|drachten|lauwersmeer|schiermonnikoog|sneekermeer|veluwe|zuidhorn)/kaart-manifest\.json',n)
     if m and m.group(1)!=a.city:omitted.append(n);r.fulfill(status=404,content_type='application/json',body='{}');return
     missing.append(n);r.fulfill(status=404,body='not in snapshot');return
    b=f.read_bytes();reqs[n]=hashlib.sha256(b).hexdigest();r.fulfill(status=200,body=b,content_type=mimetypes.guess_type(f.name)[0] or 'application/octet-stream')
   page.route('**/*',req)
   def step(n=1,dt=0):page.evaluate('''a=>{const t=window.__test;for(let i=0;i<a.n;i++)t.stap(a.dt)}''',{'n':n,'dt':dt})
   def state():
    return page.evaluate('''()=>{const t=window.__test,v=t.vlucht,c=t.beeld.c,d=c.getWorldDirection(new c.position.constructor(0,0,0));return {x:v.x,y:v.y,grond:v.grond,h:v.richting,height:v.hoogte,pitch:typeof v.zetKijkhoek==='function'?v.kijkhoek:Math.atan2(1,v.kijkhoek)*180/Math.PI,speed:v.snelheid,auto:v.auto,rand:v.rand,camera:[c.position.x,c.position.y,c.position.z],direction:[d.x,d.y,d.z],up:[c.up.x,c.up.y,c.up.z],measured_pitch:Math.asin(Math.max(-1,Math.min(1,-d.y)))*180/Math.PI,finite:[...c.projectionMatrix.elements,...c.quaternion.toArray()].every(Number.isFinite),slider:document.querySelector('#vluchtkijkhoek')?.value??null,label:document.querySelector('#vluchtkijkhoekwaarde')?.textContent??null,coarse:matchMedia('(pointer:coarse)').matches};}''')
   def visible_rect(sel):
    loc=page.locator(sel);loc.scroll_into_view_if_needed();rect=loc.bounding_box();assert rect and rect['width']>0 and rect['height']>0,(name,sel,rect);return rect
   def point(rect,fx=.5,fy=.5):return {'x':rect['x']+rect['width']*fx,'y':rect['y']+rect['height']*fy,'id':1,'radiusX':5,'radiusY':5,'force':1}
   def tap(sel):
    if touch:
     pt=point(visible_rect(sel));cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[pt]});cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    else:page.locator(sel).click()
   def snapshot(tag):
    step();v=state();page.screenshot(path=str(out/f'{name}-{tag}.jpg'),type='jpeg',quality=90);observations[tag]=v;return v
   def same_position(x,y):return all(abs(x[k]-y[k])<1e-8 for k in ('x','y','height','grond','h'))
   def target(v,p):assert v['finite'] and abs(v['pitch']-p)<.001 and abs(v['measured_pitch']-p)<.001,(name,v,p)
   try:
    page.goto('http://audit.local/voorrang-in-de-stad/#verkeer',wait_until='domcontentloaded',timeout=45000)
    page.wait_for_function("city=>window.__test?.w&&window.__test?.net?.wegen?.length>0&&[...document.querySelector('#kaartstad').options].some(o=>o.value===city&&!o.disabled)",arg=a.city,timeout=90000)
    # Freeze random initial unrelated preview; real menu dispatch, then actual tile-ready pilot user entry.
    page.evaluate("city=>{const s=document.querySelector('#kaartstad');s.value=city;s.dispatchEvent(new Event('change',{bubbles:true}))}",a.city)
    page.wait_for_function("city=>window.__test.S.stad===city&&window.__test.w&&window.__test.net?.wegen.length>0",arg=a.city,timeout=90000)
    for _ in range(120):
     if page.evaluate('''()=>{const t=window.__test;t.stap(0);return t.S.fase==='menu'&&t.beeld.dichtbij(t.kp[0],t.kp[1]);}'''):break
     page.wait_for_timeout(150)
    else:raise RuntimeError('Pilot menu could not load')
    assert page.locator('#meekijken').is_visible();tap('#meekijken');page.wait_for_function('window.__test.vlucht&&window.__test.S.fase==="kijk"',timeout=15000)
    initial=snapshot('default');assert abs(initial['pitch']-math.degrees(math.atan2(1,.35)))<1e-6 and initial['finite'];assert initial['coarse']==touch
    if legacy:
     # Mixed deployment/cache: no dead UI controls, finite old default camera, real pan and flight.
     assert page.locator('#kijkhoekregeling').is_visible()==(not legacy.intersection({'app.js','index.html','vlucht.js'}))
     assert page.locator('#vluchtbeeldvrij').is_visible()==(not legacy.intersection({'app.js','index.html'}))
     if touch:
      p0={'x':width*.45,'y':height*.14,'id':1,'radiusX':5,'radiusY':5,'force':1};p1={**p0,'y':p0['y']-35,'x':p0['x']+24};cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[p0]});cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[p1]});cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
     else:page.mouse.move(width*.45,height*.22);page.mouse.down();page.mouse.move(width*.45+24,height*.22-35,steps=4);page.mouse.up()
     drag=snapshot('legacy-drag');assert drag['finite'] and drag['pitch']>initial['pitch'] and abs(drag['measured_pitch']-drag['pitch'])<.001 and abs(drag['h']-initial['h'])>.05,(name,legacy,drag)
     if touch:
      r=visible_rect('#flyjoystick');pt=point(r,.5,.5);up=point(r,.5,.23);cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[pt]});cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[up]})
     else:page.keyboard.down('ArrowUp')
     step(12,.05);moving=state()
     if touch:cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
     else:page.keyboard.up('ArrowUp')
     tap('#touchstop' if touch else '#vluchtstop');step(4,.05);stopped=state();assert stopped['speed']==0 and math.hypot(moving['x']-drag['x'],moving['y']-drag['y'])>.25 and moving['pitch']==drag['pitch'];observations['moving']=moving;observations['stopped']=stopped
     tap('#menuknop');assert not page.locator('#vluchtpaneel').is_visible();observations['menu_restored']=True
     assert not errors and not missing,(errors,missing)
     raise StopIteration()
    tap('#vluchthorizon');horizon=snapshot('horizon');target(horizon,5);assert same_position(initial,horizon)
    if touch and name=='landscape':
     a1=visible_rect('#kijkhoekregeling');a2=visible_rect('#vluchtpaneel .vluchtkop');
     assert a1['y']+a1['height']<=a2['y']+.5,(name,'header overlap',a1,a2)
    if touch:tap('#vluchtbeeldvrij')
    else:page.locator('#vluchtbeeldvrij').focus();page.keyboard.press('Space')
    assert not page.locator('#vluchtpaneel').is_visible() and page.locator('#vluchtbeeldvrij').is_visible() and page.locator('#vluchtbeeldvrij').get_attribute('aria-expanded')=='false';compact=snapshot('horizon-beelvrij');target(compact,5);assert same_position(horizon,compact)
    if touch:tap('#vluchtbeeldvrij')
    else:page.keyboard.press('Enter')
    assert page.locator('#vluchtpaneel').is_visible() and page.locator('#vluchtbeeldvrij').get_attribute('aria-expanded')=='true';step();assert same_position(compact,state());observations['panel_reopened']=True
    tap('#vluchtrechtomlaag');nadir=snapshot('nadir');target(nadir,90);assert same_position(horizon,nadir)
    # Touch uses genuine CDP touch events on native range; desktop tests keyboard and canvas drag.
    if touch:
     r=visible_rect('#vluchtkijkhoek');p0=point(r,.86);p1=point(r,.28);cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[p0]});cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[p1]});cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});step();v=state();assert 5<v['pitch']<85 and same_position(nadir,v),(name,'slider',v);observations['slider_touch']=v
    else:
     page.keyboard.press('PageUp');step();v=state();target(v,85);assert same_position(nadir,v);observations['pageup']=v
     page.keyboard.press('PageDown');step();target(state(),90)
    tap('#vluchthorizon');step();v=state();target(v,5)
    # Drag actual canvas on an exposed upper region vertically up to look further down and separately change direction.
    if touch:
     p0={'x':width*.45,'y':height*.14,'id':1,'radiusX':5,'radiusY':5,'force':1};p1={**p0,'y':p0['y']-35,'x':p0['x']+24};cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[p0]});cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[p1]});cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    else:page.mouse.move(width*.45,height*.22);page.mouse.down();page.mouse.move(width*.45+24,height*.22-35,steps=4);page.mouse.up()
    step();drag=state();assert drag['pitch']>5 and abs(drag['h']-v['h'])>.05 and drag['x']==v['x'] and drag['y']==v['y'] and drag['height']==v['height'],(name,'canvas drag',drag);observations['canvas_drag']=drag
    # Genuine flight movement while pitch remains fixed; keyboard / actual pointer-captured joystick.
    before=drag
    if touch:
     r=visible_rect('#flyjoystick');pt=point(r,.5,.5);up=point(r,.5,.23);cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[pt]});cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[up]});step(12,.05);moving=state();cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});step(4,.05);stopped=state();assert stopped['speed']==0 and abs(stopped['x']-moving['x'])<1e-8 and abs(stopped['y']-moving['y'])<1e-8,(name,'touch release',stopped)
    else:
     page.keyboard.down('ArrowUp');step(12,.05);moving=state();page.keyboard.up('ArrowUp');tap('#vluchtstop');step(4,.05);stopped=state();assert stopped['speed']==0 and abs(stopped['x']-moving['x'])<1e-8 and abs(stopped['y']-moving['y'])<1e-8,(name,'keyboard stop',stopped)
    assert math.hypot(moving['x']-before['x'],moving['y']-before['y'])>.25 and moving['pitch']==before['pitch']==stopped['pitch'] and moving['height']==before['height'],(name,'movement',before,moving,stopped);observations['moving']=moving;observations['stopped']=stopped
    # Actual altitude control independent of pitch; reset only on deliberate user action.
    if touch:
     r=visible_rect('#touchvlucht [data-vlieg="hoger"]');pt=point(r);cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[pt]});step(5,.05);cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    else:page.keyboard.down('e');step(5,.05);page.keyboard.up('e')
    step();heightstate=state();assert heightstate['height']>stopped['height'] and heightstate['pitch']==stopped['pitch'] and heightstate['x']==stopped['x'] and heightstate['y']==stopped['y'];observations['altitude']=heightstate
    tap('#touchreset' if touch else '#vluchtreset');reset=snapshot('reset');assert abs(reset['pitch']-initial['pitch'])<1e-6 and reset['height']==initial['height'] and reset['x']==initial['x'] and reset['y']==initial['y']
    if touch:
     tap('#touchmeer');assert page.locator('#kijkhoekregeling').is_visible() and not page.locator('#flyjoystick').is_visible();tap('#vluchtrechtomlaag');alt=snapshot('touch-buttons-nadir');target(alt,90);tap('#touchmeer');assert page.locator('#flyjoystick').is_visible() and page.locator('#kijkhoekregeling').is_visible();step();target(state(),90)
    # Hide/show must keep auto-flight, pitch and height. Native auto-flight remains moving with controls hidden.
    tap('#vluchthorizon');tap('#touchauto' if touch else '#vluchtauto');step();auto0=state();assert auto0['auto'];tap('#vluchtbeeldvrij');assert not page.locator('#vluchtpaneel').is_visible();step(10,.05);auto1=state();assert auto1['auto'] and auto1['pitch']==auto0['pitch']==5 and auto1['height']==auto0['height'] and math.hypot(auto1['x']-auto0['x'],auto1['y']-auto0['y'])>.25,(name,'auto hidden',auto0,auto1);tap('#vluchtbeeldvrij');step();auto2=state();assert auto2['auto'] and same_position(auto1,auto2);tap('#touchstop' if touch else '#vluchtstop');observations['auto_panel_hidden']=auto1;observations['auto_panel_reopened']=auto2
    # Return to normal menu, pitch control must not appear in terrain/walking or menu.
    tap('#menuknop');page.wait_for_function('window.__test.S.fase==="menu"',timeout=15000);assert not page.locator('#vluchtpaneel').is_visible() and not page.locator('#vluchtbeeldvrij').is_visible();observations['menu_restored']=True
    assert not errors and not missing,(errors,missing)
   except StopIteration:pass
   except Exception as e:fatal=str(e)
   finally:browser.close()
   all_results[name]={'status':'PASS' if not(fatal or errors or missing) else 'PARTIAL_OR_FAILED','fatal':fatal,'js_errors':errors,'missing_requests':missing,'omitted_other_markers':omitted,'observations':observations,'request_hashes':reqs}
   (out/f'{name}-result.json').write_text(json.dumps(all_results[name],indent=2,ensure_ascii=False));print(name,all_results[name]['status'],fatal,missing,errors,flush=True)
 (out/'results.json').write_text(json.dumps(all_results,indent=2,ensure_ascii=False));return 0 if all(x['status']=='PASS' for x in all_results.values()) else 1
if __name__=='__main__':raise SystemExit(main())
