"""Gerichte browserregressies; start vooraf een HTTP-server voor site/."""
import argparse
import re
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

parser=argparse.ArgumentParser()
parser.add_argument('--url',default='http://127.0.0.1:8766')
parser.add_argument('--browser',default=None)
parser.add_argument('--screenshots',type=Path,default=None)
args=parser.parse_args()
if args.screenshots:args.screenshots.mkdir(parents=True,exist_ok=True)
errors=[]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=args.browser,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    page=browser.new_page(viewport={'width':1280,'height':900},locale='nl-NL')
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(args.url+'/toetslab/toetslab.html')
    labels=page.locator('#niveau option').all_text_contents() if page.locator('#niveau').count() else page.evaluate('NIVEAUS.map(n=>n[1])')
    assert labels==['vmbo basis','vmbo kader/TL','TL','havo/vwo','mbo 2/3','mbo 4','hbo/wo'],labels
    print('PASS niveaunamen en ongewijzigde codes')
    page.goto(args.url+'/wiskunde/vlakke-figuren/driehoeken-tekenen.html#hzh')
    page.click('#views [data-v=oefen]');page.evaluate('window.__solve()')
    expect(page.locator('#stage .meter')).to_have_count(1)
    for name in ['N','NO','O','ZO','Z','ZW','W','NW']:
        assert name in page.locator('#stage .meter text').all_text_contents()
    assert page.locator('#stage .meter text').count()==45
    before=page.locator('#stage .meter').get_attribute('transform')
    # De meter kan onder de vouw staan: eerst in beeld scrollen, anders mist de muis hem (#1095).
    page.locator('#stage .m-hub').scroll_into_view_if_needed()
    hub=page.locator('#stage .m-hub').bounding_box();assert hub
    page.mouse.move(hub['x']+hub['width']/2,hub['y']+hub['height']/2)
    page.mouse.down();page.mouse.move(hub['x']+hub['width']/2+30,hub['y']+hub['height']/2+15,steps=6);page.mouse.up()
    assert page.locator('#stage .meter').get_attribute('transform')!=before
    page.click('.tb-bar [data-a=zero]');expect(page.locator('#stage .meter>g').last).to_have_attribute('transform','rotate(0)')
    page.locator('[data-meter-size]').fill('150');page.locator('[data-meter-size]').dispatch_event('input')
    assert 'scale(0.882' in page.locator('#stage .meter').get_attribute('transform')
    page.click('.tb-bar [data-r="0.5"]');page.click('.tb-bar [data-l="0.5"]')
    page.locator('[data-meter-snap]').uncheck();page.locator('[data-meter-snap]').check()
    rotation=page.locator('#stage .meter').get_attribute('transform')
    page.locator('#stage svg.fg').focus();page.keyboard.press('a')
    assert page.locator('#stage .meter').get_attribute('transform')!=rotation
    arm=page.locator('#stage .meter>g').last.get_attribute('transform');page.keyboard.press('e')
    assert page.locator('#stage .meter>g').last.get_attribute('transform')!=arm

    page.click('.tb-bar [data-a=point]');expect(page.locator('#stage .pinkdot')).to_have_count(1)
    page.click('.tb-bar [data-a=lens]');expect(page.locator('.tb-bar [data-a=lens]')).to_have_attribute('aria-pressed','true')
    if args.screenshots:page.screenshot(path=str(args.screenshots/'driehoek.png'),full_page=True)
    # Een echte hoek construeren via pointerbediening, zonder de solve-helper.
    import math
    page.click('.tb-bar [data-a=lens]')
    angle=int(re.search(r'∠A = (\d+)°',page.locator('.som').inner_text()).group(1))
    def center(selector):
        box=page.locator(selector).first.bounding_box();assert box
        return (box['x']+box['width']/2,box['y']+box['height']/2)
    def drag(selector,to):
        start=center(selector);page.mouse.move(*start);page.mouse.down();page.mouse.move(*to,steps=12);page.mouse.up()
    drag('#stage .m-hub',center('#stage .fd.pt'))
    cx,cy=center('#stage .m-hub')
    radius=page.locator('#stage .m-disc').bounding_box()['width']/2*184/170
    drag('#stage .m-grip',(cx-radius,cy))
    drag('#stage .m-knob',(cx+radius*math.cos(math.radians(angle)),cy-radius*math.sin(math.radians(angle))))
    page.click('.tb-bar [data-a=point]');page.click('.tb-bar [data-a=ok]')
    expect(page.locator('#stage .steps li.ok')).to_have_count(2)
    print('PASS volledige koershoekmeter: slepen, draaien, grootte, tekenpunt en vergrootglas; correcte hoek met echte bediening')
    page.goto(args.url+'/wiskunde/koershoekmeter.html')
    expect(page.locator('.meter')).to_have_count(3)
    print('PASS losse koershoekmeter gebruikt hetzelfde instrument')
    page.goto(args.url+'/natuurkunde/hefbomen-katrollen.html')
    page.evaluate("Hefbomen.select(5);Hefbomen.mode('free')")
    for kind in ['fixed','loose','two','four']:
        page.select_option('#kind',kind)
        for amount in ['0','0.5','1']:
            page.locator('#pull').fill(amount);page.locator('#pull').dispatch_event('input')
            result=page.evaluate('''()=>{const g=document.querySelector('#drawing');const hand=[...g.querySelectorAll('circle')].find(n=>n.getAttribute('r')==='7');const f=g.querySelector('line[marker-end="url(#arrow)"]');return [+hand.getAttribute('cx'),+hand.getAttribute('cy'),+f.getAttribute('x1'),+f.getAttribute('y1')]}''')
            assert result[:2]==result[2:],result
    page.evaluate("Hefbomen.mode('explain')");page.click('#nextExplain')
    expect(page.locator('.ol-uitleg-frame #explainStep')).to_be_visible()
    page.wait_for_timeout(650)
    assert page.locator('#drawing').count()==1
    if args.screenshots:page.screenshot(path=str(args.screenshots/'katrollen.png'),full_page=True)
    print('PASS aangrijpingspunt bij vier opstellingen en drie touwstanden; uitleg bij beeld')
    page.goto(args.url+'/natuurkunde/verkeerslab.html')
    for vehicle in ['car','train']:
        page.select_option('#vehicle',vehicle)
        page.select_option('#mode','fixed');page.fill('#speed','300');page.click('#start')
        assert page.locator('#settings').evaluate('(el)=>el.disabled') is True
        page.wait_for_timeout(350);speed=float(page.locator('#liveSpeed').inner_text().replace(',','.'))
        assert speed==300,speed
        # Het vernieuwde lab (Remweg en veiligheid) tekent de rit opnieuw in #scene; er is geen #road-patroon meer.
        before=page.locator('#scene').inner_html();page.wait_for_timeout(150)
        assert page.locator('#scene').inner_html()!=before
        page.click('#reset')
    page.select_option('#vehicle','bike');assert page.locator('#speed').get_attribute('max')=='60'
    print('PASS 300 km/u bij auto en trein; bewegend beeld; fietslimiet behouden')
    for path,note in [('natuurkunde/druk.html','#stepText'),('natuurkunde/gaslab.html','.ol-uitleg-notitie'),('scheikunde/massalab.html','#walkSceneNote')]:
        page.goto(args.url+'/'+path)
        if path.endswith('druk.html'):
            page.locator('#tab-explain').click()  # De uitlegnotitie staat alleen in Uitleg (geen standaardtab meer).
        if path.endswith('gaslab.html'):
            page.locator('#tab-uitleg').click()
        if path.endswith('massalab.html'):
            page.locator('#tab-uitleg').click()
        expect(page.locator(note).first).to_be_visible()
    page.set_viewport_size({'width':390,'height':844})
    for path in ['wiskunde/vlakke-figuren/driehoeken-tekenen.html#hzh','natuurkunde/druk.html','natuurkunde/hefbomen-katrollen.html','natuurkunde/verkeerslab.html']:
        page.goto(args.url+'/'+path);page.wait_for_timeout(150)
        assert page.evaluate('document.documentElement.scrollWidth')<=392,path
    print('PASS uitlegtekst nabij beelden en geen pagina-overloop bij 390 px')
    page.emulate_media(reduced_motion='reduce')
    page.goto(args.url+'/natuurkunde/hefbomen-katrollen.html');page.click('#nextExplain')
    assert page.evaluate('document.querySelector("#drawing").getAnimations().length')==0
    print('PASS voorkeur voor minder beweging')
    browser.close()
assert not errors,errors
print('Alle gerichte browsercontroles geslaagd; geen JavaScript-fouten.')
