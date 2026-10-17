"""Echte 2D/3D-regressies. Serveer site/ vooraf via HTTP."""
import argparse
from playwright.sync_api import sync_playwright, expect

parser=argparse.ArgumentParser()
parser.add_argument('--url',default='http://127.0.0.1:8766')
parser.add_argument('--browser',default=None)
args=parser.parse_args()
PAGES=[
    'natuurkunde/druk.html','natuurkunde/hefbomen-katrollen.html','natuurkunde/verkeerslab.html',
    'natuurkunde/krachten/krachten-tekenen.html','natuurkunde/krachten/krachten-samenstellen.html',
    'scheikunde/stoffenlab.html','scheikunde/scheidingslab.html','scheikunde/meetlab.html','scheikunde/deeltjeslab.html',
    'natuurkunde/gaslab.html','natuurkunde/materialenlab.html','scheikunde/massalab.html','scheikunde/titreerlab.html',
    'natuurkunde/schakelingenlab/schakelingenlab.html','natuurkunde/schakelingenlab/practicum.html',
    'natuurkunde/reflections.html','natuurkunde/reflections-en.html','natuurkunde/reflections-kleur.html','natuurkunde/reflections-kleur-en.html',
    'natuurkunde/straling/animatie.html#1ob4nke1m9xqye'
]

def choose3d(page):
    page.locator('.ol-ruimte [data-view="3d"]').click()
    page.wait_for_function('window.OefenlabRuimte?.el.dataset.ready==="true"',timeout=30000)
    assert page.locator('.ol-ruimte').get_attribute('data-error') is None

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=args.browser,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    errors=[]
    for path in PAGES:
        page=browser.new_page(viewport={'width':1280,'height':900},locale='nl-NL')
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(args.url+'/'+path)
        if 'massalab' in path:page.click('#tab-verken')
        choose3d(page)
        assert page.locator('.ol-ruimte canvas').count()==1,path
        assert page.evaluate('OefenlabRuimte.renderer.info.render.calls')>0,path
        if 'practicum.html' not in path:
            assert page.evaluate('(()=>{let n=0;OefenlabRuimte.current.g.traverse(o=>{if(o.isMesh)n++;});return n>0;})()'),path
        page.evaluate('window.olCameraKeyLeaks=0;window.addEventListener("keydown",e=>{if(e.key==="ArrowRight")window.olCameraKeyLeaks++;})')
        pos=page.evaluate('OefenlabRuimte.camera.position.toArray()')
        page.locator('.ol-ruimte canvas').focus();page.keyboard.press('ArrowRight')
        assert pos!=page.evaluate('OefenlabRuimte.camera.position.toArray()'),path
        assert page.evaluate('window.olCameraKeyLeaks')==0,path
        page.locator('[data-labels]').uncheck()
        assert page.evaluate('(OefenlabRuimte.current.labels||[]).every(n=>!n.visible)'),path
        page.locator('[data-labels]').check()
        page.locator('[data-pause]').click();time=page.evaluate('OefenlabRuimte.time');page.wait_for_timeout(120)
        assert page.evaluate('OefenlabRuimte.time')==time,path
        page.locator('[data-pause]').click()
        page.set_viewport_size({'width':390,'height':844})
        page.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))')
        width=page.locator('.ol-ruimte').bounding_box()['width'];assert width<=390,path
        if 'schakelingenlab/' not in path:assert page.evaluate('document.documentElement.scrollWidth')<=392,path
        page.locator('.ol-ruimte [data-view="2d"]').click()
        expect(page.locator('.ol-ruimte [data-panel]')).to_be_hidden()
        assert not errors,errors
        print('PASS 2D/3D, GPU-beeld, toetsen, labels, pauze en 390px: '+path,flush=True)
        page.close()

    page=browser.new_page(viewport={'width':1280,'height':900})
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(args.url+'/natuurkunde/hefbomen-katrollen.html')
    page.evaluate("Hefbomen.select(5);Hefbomen.mode('free')");choose3d(page)
    for kind,n in [('fixed',1),('loose',2),('two',2),('four',4)]:
        page.select_option('#kind',kind)
        for pull in ['0','0.5','1']:
            page.locator('#pull').fill(pull);page.locator('#pull').dispatch_event('input')
            page.wait_for_timeout(300)
            data=page.evaluate('OefenlabRuimte.current.g.userData')
            assert abs(data['lift']-float(pull)/n)<1e-9,(kind,data)
            assert data['freeEnd']==data['forceOrigin'],(kind,data)
    print('PASS vier 3D-katrolopstellingen: kracht bij touwuiteinde en juiste hijsverhouding',flush=True)
    page.evaluate("Hefbomen.select(4);Hefbomen.mode('practice')")
    page.wait_for_function('OefenlabRuimte.current.g.name==="hefboom-model"')
    assert page.evaluate('Hefbomen.getState().task.hide')=='Z'
    assert not page.evaluate('OefenlabRuimte.current.labels.some(n=>n.userData.text==="Fz")')
    print('PASS de 3D-hefboom geeft een gevraagd zwaartepunt niet vooraf prijs',flush=True)

    page.goto(args.url+'/natuurkunde/druk.html');page.evaluate("Druk.mode('free')");choose3d(page)
    areas=page.evaluate('OefenlabRuimte.current.g.children.filter(n=>n.name.startsWith("contact-")).map(n=>n.geometry.parameters.width*n.geometry.parameters.depth)')
    assert abs(areas[1]/areas[0]-2)<1e-9,areas
    for context in ['blocks','snow','foundation','knife','pin']:
        page.select_option('#context',context);page.wait_for_timeout(300)
        ratios=page.evaluate('''()=>{const c=Druk.getState().c;const areas=OefenlabRuimte.current.g.children.filter(n=>n.name.startsWith('contact-')).map(n=>{const p=n.geometry.parameters;return n.geometry.type==='CylinderGeometry'?Math.PI*p.radiusTop**2:p.width*p.depth;});return [areas[1]/areas[0],c.A2/c.A1];}''')
        assert abs(ratios[0]-ratios[1])<1e-9,(context,ratios)
    page.evaluate("Druk.mode('practice')");page.wait_for_timeout(300)
    assert not page.evaluate('OefenlabRuimte.current.labels.some(n=>n.userData.text.startsWith("F ="))')
    print('PASS oppervlakteratio en behoud van antwoordmaskering bij Druk',flush=True)

    page.goto(args.url+'/scheikunde/massalab.html');page.click('#tab-verken');choose3d(page)
    page.select_option('#vf','CH4');page.wait_for_timeout(300)
    actual=page.evaluate('OefenlabRuimte.current.g.children.filter(n=>n.geometry?.type==="SphereGeometry").length')
    assert actual==5,actual
    print('PASS Massalab: methaan heeft ook in 3D één C en vier H-atomen',flush=True)

    page.evaluate("""()=>{const rx=ML.RX_OK.find(r=>r.L.some(t=>t.f==='CH4')&&r.R.some(t=>t.f==='CO2')&&r.R.some(t=>t.f==='H2O'));VK={type:'rx',rx,showAll:true};renderView();}""")
    page.wait_for_timeout(300);page.click('#vPlay')
    page.wait_for_function('OefenlabRuimte.current.g.userData.atomCount===9')
    print('PASS 3D-reactie methaanverbranding: negen atomen behouden tijdens herschikken',flush=True)

    page.goto(args.url+'/scheikunde/titreerlab.html')
    page.locator('nav.tabs [data-tab="vrij"]').click()
    page.locator('#left .vseg [data-v="tit"]').click();choose3d(page)
    page.evaluate('TL.addVolume(12)');page.wait_for_timeout(300)
    colors=page.evaluate("""()=>{let solution;OefenlabRuimte.current.g.traverse(n=>{if(n.name==='vloeistof-erlenmeyer')solution=n;});return [solution.material.color.getStyle().replaceAll(' ',''),document.querySelector('#flaskLiq').getAttribute('fill').replaceAll(' ','')]}""")
    assert colors[0]==colors[1],colors
    print('PASS Titreerlab: 3D-vloeistof volgt de werkelijke indicatorkleur na titreren',flush=True)
    page.locator('#left .vseg [data-v="ind"]').click()
    page.locator('#phs').fill('14');page.locator('#phs').dispatch_event('input');page.wait_for_timeout(300)
    assert page.evaluate('OefenlabRuimte.current.labels.some(n=>n.userData.text==="Indicatoren bij pH 14")')
    print('PASS Titreerlab: terug naar indicatoren toont de actuele pH en geen oude titratie',flush=True)

    page.goto(args.url+'/natuurkunde/straling/animatie.html#1ob4nke1m9xqye');choose3d(page)
    for kind,expected in [('alpha',210),('beta',15),('gamma',60),('shield',0)]:
        page.select_option('.ol-ruimte select',kind)
        actual=page.evaluate('OefenlabRuimte.current.g.children.filter(n=>n.geometry?.type==="SphereGeometry").length')
        assert actual==expected,(kind,actual)
    print('PASS alfa-, bèta-, gamma- en afschermingsmodel; aantallen nucleonen en elektron',flush=True)

    # De bestaande viewers blijven functioneren met de lokaal opgeloste three-import.
    page.goto(args.url+'/scheikunde/formulelab.html');page.wait_for_selector('#stage canvas')
    page.goto(args.url+'/scheikunde/reactielab.html');page.click('#m3d');page.wait_for_selector('#stage canvas')
    print('PASS bestaande 3D in Formulelab en 2D/3D in Reactielab',flush=True)

    reduced=browser.new_page(reduced_motion='reduce')
    reduced.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('geblokkeerd')}})")
    reduced.goto(args.url+'/natuurkunde/gaslab.html');choose3d(reduced)
    time=reduced.evaluate('OefenlabRuimte.time');reduced.wait_for_timeout(150)
    assert reduced.evaluate('OefenlabRuimte.time')==time
    reduced.close()
    print('PASS minder beweging en geblokkeerde lokale opslag',flush=True)
    page.close();browser.close()
    # Geen WebGL: de leerling houdt toegang tot de gewone app.
    fallback=p.chromium.launch(executable_path=args.browser,args=['--disable-webgl'])
    page=fallback.new_page();page.goto(args.url+'/natuurkunde/druk.html');page.locator('.ol-ruimte [data-view="3d"]').click()
    expect(page.locator('[data-status]')).to_contain_text('verder werken in 2D')
    expect(page.locator('#scene')).to_be_visible();page.click('#tab-free');expect(page.locator('#apply')).to_be_visible()
    fallback.close()
    print('PASS zonder WebGL blijft de 2D-proef bruikbaar',flush=True)
    assert not errors,errors
