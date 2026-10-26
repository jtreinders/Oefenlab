"""Aanvullende browseremulatie van pen, touchcancel, geodriehoek en 3D-gebaren."""
from pathlib import Path
import functools,http.server,threading
from playwright.sync_api import sync_playwright
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(Path(__file__).resolve().parents[3]/'site')));threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader']);ctx=b.new_context(viewport={'width':768,'height':1000},has_touch=True);page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(f'http://127.0.0.1:{server.server_port}/natuurkunde/hefbomen-katrollen.html');page.wait_for_function('window.Hefbomen && window.OefenlabRuimte')
 def free(topic):page.evaluate('(t)=>{Hefbomen.select(t);Hefbomen.mode("free")}',topic);page.locator('#scene').scroll_into_view_if_needed()
 def xy(x,y):return page.locator('#scene').evaluate('(el,p)=>{const t=el.createSVGPoint();t.x=p[0];t.y=p[1];const q=t.matrixTransform(el.getScreenCTM());return [q.x,q.y]}',[x,y])
 def touch(c,kind,points):c.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[{'x':x,'y':y,'id':i} for i,x,y in points]})
 free(2);page.wait_for_timeout(200);a=xy(210,277);z=xy(260,277);cdp=ctx.new_cdp_session(page)
 cdp.send('Input.dispatchMouseEvent',{'type':'mousePressed','x':a[0],'y':a[1],'button':'left','buttons':1,'clickCount':1,'pointerType':'pen'})
 cdp.send('Input.dispatchMouseEvent',{'type':'mouseMoved','x':z[0],'y':z[1],'button':'left','buttons':1,'pointerType':'pen'})
 cdp.send('Input.dispatchMouseEvent',{'type':'mouseReleased','x':z[0],'y':z[1],'button':'left','buttons':0,'pointerType':'pen'})
 assert abs(page.evaluate('Hefbomen.getState().c.weights[0].x')-.75)<.051
 # Touch afbreken laat geen actieve sleepactie achter.
 a=xy(260,277);z=xy(280,277);touch(cdp,'touchStart',[(1,*a)]);touch(cdp,'touchMove',[(1,*z)]);touch(cdp,'touchCancel',[]);after=page.evaluate('Hefbomen.getState().c.weights[0].x');page.mouse.move(*xy(330,277));assert page.evaluate('Hefbomen.getState().c.weights[0].x')==after
 # Draaipunt met pen slepen, met behoud van de aanwijsoffset.
 a=xy(400,270);z=xy(440,270)
 for kind,point,buttons in [('mousePressed',a,1),('mouseMoved',z,1),('mouseReleased',z,0)]:cdp.send('Input.dispatchMouseEvent',{'type':kind,'x':point[0],'y':point[1],'button':'left','buttons':buttons,'clickCount':1,'pointerType':'pen'})
 assert abs(page.evaluate('Hefbomen.getState().c.pivot')-1.7)<.051
 free(0);page.click('#geoToggle');page.locator('#scene').scroll_into_view_if_needed();a=xy(390,365);z=xy(420,385);old=page.locator('#geo').get_attribute('transform');touch(cdp,'touchStart',[(1,*a)]);touch(cdp,'touchMove',[(1,*z)]);touch(cdp,'touchEnd',[]);assert page.locator('#geo').get_attribute('transform')!=old
 free(5);page.locator('[data-view="3d"]').click();page.wait_for_function('OefenlabRuimte.el.dataset.ready==="true"');canvas=page.locator('.ol-ruimte-beeld canvas');canvas.scroll_into_view_if_needed();box=canvas.bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
 before=page.evaluate('OefenlabRuimte.camera.position.toArray()');touch(cdp,'touchStart',[(1,x,y)])
 for i in range(1,7):touch(cdp,'touchMove',[(1,x+i*8,y)])
 touch(cdp,'touchEnd',[]);assert before!=page.evaluate('OefenlabRuimte.camera.position.toArray()')
 distance=page.evaluate('OefenlabRuimte.camera.position.distanceTo(OefenlabRuimte.controls.target)');touch(cdp,'touchStart',[(1,x-30,y),(2,x+30,y)])
 for i in range(1,7):touch(cdp,'touchMove',[(1,x-30-i*5,y),(2,x+30+i*5,y)])
 touch(cdp,'touchEnd',[]);assert abs(distance-page.evaluate('OefenlabRuimte.camera.position.distanceTo(OefenlabRuimte.controls.target)'))>.01
 page.locator('[data-view="2d"]').click()
 page.select_option('#kind','six');page.locator('[data-view="3d"]').click();page.wait_for_function('OefenlabRuimte.current.g.userData.n===6');page.screenshot(path='/tmp/hefbomen-zes-3d.png',full_page=True)
 page.locator('[data-view="2d"]').click();free(4)
 for i in range(6):page.click('#addWeight')
 page.evaluate('document.querySelectorAll("input[id^=weight-]").forEach(el=>{el.value=1.5;el.dispatchEvent(new Event("input",{bubbles:true}))})')
 assert page.locator('[data-weight]').count()==8
 assert page.locator('#drawing').evaluate('(el)=>{const rect=el.getBBox(),v=document.querySelector("#scene").viewBox.baseVal;return rect.y+rect.height<=v.height}')
 page.screenshot(path='/tmp/hefbomen-acht-gewichten.png',full_page=True)
 page.locator('[data-view="3d"]').click();page.wait_for_function('OefenlabRuimte.current.g.name==="hefboom-model"');assert not page.locator('.ol-ruimte').get_attribute('data-error')
 # Lifecycle cancellation: blur, navigation and secondary touch; drag does not scroll.
 free(2);a=xy(200,277);z=xy(250,277)
 scroll=page.evaluate('window.scrollY');touch(cdp,'touchStart',[(1,*a)]);touch(cdp,'touchMove',[(1,*z)])
 assert page.evaluate('window.scrollY')==scroll
 before=page.evaluate('Hefbomen.getState().c.weights[0].x')
 touch(cdp,'touchStart',[(1,*z),(2,*xy(500,270))])
 assert page.evaluate('Hefbomen.getState().c.weights[0].x')==before
 page.evaluate('window.dispatchEvent(new Event("blur"))')
 touch(cdp,'touchMove',[(1,*xy(300,277)),(2,*xy(520,270))]);touch(cdp,'touchEnd',[])
 assert page.evaluate('Hefbomen.getState().c.weights[0].x')==before
 # Navigating with capture must leave the next scene unchanged.
 touch(cdp,'touchStart',[(1,*xy(200+200*(before-.5),277))]);free(5);touch(cdp,'touchMove',[(1,*xy(500,300))]);touch(cdp,'touchEnd',[])
 assert page.evaluate('Hefbomen.getState().c.pull')==0
 g=page.evaluate('Hefbomen.model.pulleyGeometry("two",0)');a=xy(g['free']['x'],g['free']['y'])
 touch(cdp,'touchStart',[(1,*a)]);page.evaluate('window.dispatchEvent(new Event("blur"))');touch(cdp,'touchMove',[(1,a[0],a[1]+40)]);touch(cdp,'touchEnd',[])
 assert page.evaluate('Hefbomen.getState().c.pull')==0
 assert not errors,errors;ctx.close();b.close()
print('PASS browseremulatie: pen verplaatst gewicht en D; touchcancel ruimt op; geodriehoek slepen; 3D draaien en pinch-zoom. Geen fysieke touch-/pentest.')
