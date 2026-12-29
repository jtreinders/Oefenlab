"""Actual local WebGL entry-point regression. All URLs intercepted."""
from pathlib import Path
from urllib.parse import urlparse
import datetime as dt, json, hashlib, mimetypes, os
from playwright.sync_api import sync_playwright
ROOT=Path(os.environ.get('NDW_WEB_ROOT',Path(__file__).resolve().parents[3]/'site/voorrang-in-de-stad')).resolve()
BASE=Path(os.environ.get('NDW_WEB_BASE',ROOT))
DATA=Path(os.environ['NDW_WEB_DATA'])
ALT=Path(os.environ.get('NDW_WEB_ALT',DATA))
OUT=Path(os.environ.get('NDW_WEB_OUT','ndw-webgl-proof')); OUT.mkdir(exist_ok=True,parents=True)
prefix='/voorrang-in-de-stad/'
sha=hashlib.sha256((DATA/'net.bin').read_bytes()).hexdigest()
assert sha==os.environ.get('NDW_EXPECTED_SHA','65a656c3589722963872738da7d4a9724f6ca2eda1ec306ccacc3876aa05a9f2')
def stamp(t):return t.isoformat().replace('+00:00','Z')
def fixture(kind):
    now=dt.datetime.now(dt.timezone.utc)
    if kind=='empty':return {'schema':1,'geschat':True,'bron':{'naam':'NDW'},'gebieden':{},'publicatieTijd':None,'vervaltOp':None}
    result={'schema':1,'geschat':True,'bron':{'naam':'NDW'},'publicatieTijd':stamp(now-dt.timedelta(seconds=60)),'vervaltOp':stamp(now+dt.timedelta(seconds=120)),'gebieden':{'Groningen':{'kaartSha256':sha if kind!='wrong-hash' else '0'*64,'wegen':{}}}}
    for k,l in [('snelweg','druk'),('hoofdweg','rustig')]:
        result['gebieden']['Groningen']['wegen'][k]={'status':'geschat','drukte':l,'vertrouwen':'redelijk','meetlocaties':12,'dekkingCellen':10,'metingenVan':stamp(now-dt.timedelta(seconds=120)),'metingenTot':stamp(now-dt.timedelta(seconds=90))}
    result['gebieden']['Groningen']['wegen']['wijkweg']={'status':'onvoldoende-data','drukte':None}
    if kind=='stale':result['vervaltOp']=stamp(now-dt.timedelta(seconds=1))
    return result
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('NDW_CHROMIUM','/tmp/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    outcomes=[]
    for mode,width,entry in [('good',390,''),('empty',1280,''),('wrong-hash',390,''),('stale',390,''),('html-wachtpagina',390,''),('exam',390,'#examen')]:
        page=browser.new_page(viewport={'width':width,'height':844 if width==390 else 900},is_mobile=width==390,has_touch=width==390,device_scale_factor=1)
        errors=[]; ndw_calls=[]; missing=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        def route(r):
            u=urlparse(r.request.url)
            if u.netloc!='jtreinders.nl' or not u.path.startswith(prefix):r.fulfill(status=404,body='blocked external');return
            name=u.path.removeprefix(prefix) or 'index.html'
            if name=='drukte.php':
                ndw_calls.append(name);r.fulfill(status=200,content_type='text/html' if mode=='html-wachtpagina' else 'application/json',body='<html>One moment, please...</html>' if mode=='html-wachtpagina' else json.dumps(fixture(mode)));return
            if name.endswith('/kaart-manifest.json') or (name.startswith('scenery/') and name.endswith('/actief.json')):r.fulfill(status=404,content_type='application/json',body='{}');return
            choices=[ROOT/name,BASE/name,DATA/name,ALT/name]
            f=next((x for x in choices if x.is_file()),None)
            if f is None:missing.append(name);r.fulfill(status=404,body='not in local QA fixture');return
            r.fulfill(status=200,body=f.read_bytes(),content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')
        page.route('**/*',route)
        page.goto('https://jtreinders.nl'+prefix+'index.html'+entry,wait_until='domcontentloaded',timeout=90000)
        page.wait_for_function("window.__test?.S.fase==='menu'",timeout=90000)
        assert page.evaluate('!!__test.beeld.r.getContext()')
        page.evaluate("()=>{__test.beeld.r.shadowMap.enabled=false;__test.beeld.dpr=.55;__test.beeld.r.setPixelRatio(.55);__test.beeld.maat();}")
        if mode=='exam':
            assert not page.locator('#ndwdruk').is_visible()
            assert not ndw_calls
            assert page.locator('#examen').is_visible()
        else:
            assert page.locator('#ndwdruk').is_visible()
            assert page.locator('[data-druk="1"]').get_attribute('aria-pressed')=='true'
            assert not ndw_calls,ndw_calls
            page.locator('#ndwdruk').click()
            page.wait_for_function("document.querySelector('#ndwdruk').getAttribute('aria-pressed')==='true'")
            page.wait_for_function("document.querySelector('#ndwdrukstatus').textContent.length>0")
            page.wait_for_timeout(1200)
            text=page.locator('#ndwdrukstatus').inner_text()
            if mode=='good':
                page.wait_for_function("__test.w.ndwDrukte?.snelweg===1.8 && __test.w.ndwDrukte?.hoofdweg===.4",timeout=15000)
                text=page.locator('#ndwdrukstatus').inner_text()
                assert 'NDW' in text and 'wijkwegen simulatie' in text and 'Geen echte individuele' in text,text
                assert page.evaluate('__test.w.druk.auto===11&&__test.w.druk.fiets===16&&__test.w.druk.voet===26')
                assert page.locator('#dag').is_disabled()
                page.screenshot(path=str(OUT/'ndw-good-390.png'))
                page.locator('[data-druk="2"]').click()
                assert page.evaluate('__test.w.ndwDrukte===null || __test.w.ndwDrukte===undefined')
                assert page.locator('[data-druk="2"]').get_attribute('aria-pressed')=='true'
                assert not page.locator('#dag').is_disabled()
            else:
                assert 'Geen actuele NDW-metingen' in text,text
                assert page.evaluate('__test.w.ndwDrukte===null || __test.w.ndwDrukte===undefined')
                if mode=='empty':page.screenshot(path=str(OUT/'ndw-empty-1280.png'))
            assert len(ndw_calls)==1,ndw_calls
        assert not errors,errors
        outcomes.append({'mode':mode,'width':width,'webgl':True,'requests':len(ndw_calls),'missing_fixture_assets':sorted(set(missing)),'errors':errors})
        print(outcomes[-1],flush=True);page.close()
    browser.close()
(OUT/'webgl-result.json').write_text(json.dumps(outcomes,indent=2))
