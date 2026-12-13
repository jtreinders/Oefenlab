"""Gerichte leerlingroutes voor sessie 18. Vereist Playwright en een lokale site-server."""
import os
from pathlib import Path
import tempfile

from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get('OEFENLAB_TEST_URL', 'http://127.0.0.1:3000').rstrip('/')
DEST = Path(os.environ.get('OEFENLAB_SCREENSHOTS', tempfile.gettempdir() + '/oefenlab-lo'))
DEST.mkdir(parents=True, exist_ok=True)
LABS = {
    'beweging': ('natuurkunde/bewegingsanalyselab/', ['lopen','springen','werpen','kracht','balans','practicum']),
    'tactiek': ('natuurkunde/tactieklab/', ['voetbal','basketbal','volleybal','hockey','handbal']),
    'training': ('biologie/trainingslab/', ['energiesystemen','hartslag','belasting','interval','adaptatie']),
}


def open_lab(page, lab, module=None, mode='vrij'):
    route, _ = LABS[lab]
    page.goto(BASE + '/' + route + (f'#{module}/{mode}' if module else ''))
    expect(page.locator('#' + mode + '-tab')).to_have_attribute('aria-selected', 'true')
    expect(page.locator('#meetwaarden .sport-caption')).to_be_visible()


def choose(page, module):
    page.locator('#onderdeel').select_option(module)


def measured(page, label):
    return page.locator('#meetwaarden dt').get_by_text(label, exact=True).locator('xpath=following-sibling::dd').inner_text()


def press(page, name):
    role = 'tab' if name in ('Vrij proberen','Oefenen','Uitleg') else 'button'
    page.get_by_role(role, name=name, exact=True).press('Enter')


def measure_at(page, selector, value):
    page.locator(selector).evaluate('(el, x) => { el.value = x; el.dispatchEvent(new Event("input")); }', value)


def screenshot(page, name, tile=False):
    page.evaluate('document.fonts.ready')
    page.evaluate('window.scrollTo(0,0)')
    page.screenshot(path=DEST / f'{name}.jpg', type='jpeg', quality=84, full_page=False)
    if tile:
        page.locator('#beeld canvas:visible').screenshot(path=DEST / f'{name}-tegel.png')


def motion(page, width):
    open_lab(page, 'beweging', 'lopen')
    expect(page.get_by_role('link', name='← Terug naar Lichamelijke opvoeding')).to_have_attribute('href', BASE + '/index.html#vak-lichamelijke-opvoeding')
    # Even snel, andere pasfrequentie: B landt verder vóór de heup en remt meer.
    assert measured_row(page, 'Snelheid') == ['3,3 m/s', '3,3 m/s']
    a, b = measured_row(page, 'Voet landt vóór heup')
    assert int(a.split()[0]) < int(b.split()[0])
    press(page, 'Knie')
    expect(page.get_by_role('button', name='Knie', exact=True)).to_have_attribute('aria-pressed', 'true')
    expect(page.locator('.sb-legend')).to_contain_text('Vierhoofdige dijbeenspier')
    page.get_by_role('slider', name='Pasfrequentie').press('End')
    assert measured_row(page, 'Pasfrequentie')[0] == '220 per min'
    choose(page, 'werpen')
    keten, arm = measured_row(page, 'Bereik')
    assert float(keten.split()[0].replace(',', '.')) > float(arm.split()[0].replace(',', '.'))
    choose(page, 'springen')
    press(page, 'Vooraanzicht')
    screenshot(page, f'bewegingsanalyselab-{width}')
    if width == 1280:
        page.locator('#beeld .sb-panels').screenshot(path=DEST / 'bewegingsanalyselab-1280-tegel.png')
    choose(page, 'practicum')
    page.get_by_label('Grootheid').select_option('snelheid')
    page.get_by_role('slider', name='Tijd', exact=True).press('End')
    expect(page.locator('#meetwaarden')).to_contain_text('Afgelopen')
    # Oefenen: een fout antwoord, een hint en daarna het goede antwoord.
    page.goto(BASE + '/natuurkunde/bewegingsanalyselab/#kracht/oefen')
    page.get_by_role('button', name='Start Krachtoefeningen', exact=True).click()
    for _ in range(10):
        if page.locator('#vraaghint').count():
            page.locator('#vraaghint').click()
        solved = False
        if page.locator('#getal').count():
            for value in ('1', '50', '100'):
                page.fill('#getal', value)
                page.locator('#getalform button').click()
                if 'Goed!' in page.locator('#vraagfb').inner_text():
                    solved = True
                    break
        else:
            selector = '[data-opt]:not([disabled])' if page.locator('[data-opt]').count() else '[data-pick]:not([disabled])'
            for _ in range(6):
                page.locator(selector).first.click()
                if 'Goed!' in page.locator('#vraagfb').inner_text():
                    solved = True
                    break
                expect(page.locator('#vraagfb')).to_contain_text('Niet goed.')
        assert solved
        page.locator('#verder').click()
    expect(page.locator('#oefen')).to_contain_text('Resultaat')
    page.reload()
    expect(page.locator('#oefen')).to_contain_text('beste:')


def measured_row(page, label):
    row = page.locator('#meetwaarden tr').filter(has=page.locator('th', has_text=label)).first
    return [cell.inner_text() for cell in row.locator('td').all()]


def tactics(page, width):
    open_lab(page, 'tactiek')
    # Start: opstelling tegen opstelling met overtal per zone (4-3-3 tegen 4-4-2).
    expect(page.locator('#meetwaarden')).to_contain_text('Centrum · middenveld: A 3 tegen 2 B, overtal voor A.')
    page.get_by_label('Opstelling team B (oranje)').select_option('4-3-3')
    expect(page.locator('#meetwaarden')).to_contain_text('Centrum · middenveld: A 3 tegen 3 B, gelijk.')
    page.get_by_label('Startsituatie').select_option('0')
    press(page, 'Opname starten')
    board = page.locator('#beeld canvas')
    board.scroll_into_view_if_needed()
    box = board.bounding_box()
    # Scenario start: team A's bal staat op (24%, 50%) van het veld.
    start = (box['x'] + box['width']*(400-105*400/68*.26)/800,
             box['y'] + box['height']*.5)
    end = (start[0]+box['width']*.09, start[1]-box['height']*.1)
    if width == 1280:
        page.mouse.move(*start)
        page.mouse.down()
        page.mouse.move(*end, steps=8)
        page.mouse.up()
    else:
        cdp = page.context.new_cdp_session(page)
        for event, point in [('touchStart', start), ('touchMove', end), ('touchEnd', None)]:
            cdp.send('Input.dispatchTouchEvent', {'type':event, 'touchPoints': [] if point is None else [{'x':point[0],'y':point[1]}]})
    assert measured(page, 'x vanaf linkerlijn') != '25,2 m'
    press(page, 'Stop opname')
    press(page, 'Bekijk opname')
    assert measured(page, 'x vanaf linkerlijn') == '25,2 m'
    press(page, 'Stap vooruit')
    assert measured(page, 'x vanaf linkerlijn') != '25,2 m'
    at = page.locator('#sport-tijd').input_value()
    choose(page,'basketbal')
    choose(page,'voetbal')
    assert page.locator('#sport-tijd').input_value() == at
    press(page, 'Bewerken')
    page.get_by_label('Speler of bal').select_option('A4')
    press(page, 'Route tekenen')
    press(page, 'Naar rechts')
    press(page, 'Omhoog')
    press(page, 'Bekijk routes')
    page.locator('#sport-tijd').press('End')
    expect(page.locator('#meetwaarden')).to_contain_text('Speler A4')
    choose(page,'hockey')
    page.get_by_label('Startsituatie').select_option('1')
    press(page, 'Laad voorbeeldroutes')
    screenshot(page,f'tactieklab-{width}', tile=width == 1280)
    choose(page,'volleybal')
    expect(page.locator('#meetwaarden')).to_contain_text('Links aan het net (positie 4): A 1 tegen 1 B')
    for _ in range(3):
        press(page,'Roteer team A')
    expect(page.locator('#meetwaarden')).to_contain_text('Links aan het net (positie 4): A 0 tegen 1 B')
    page.get_by_label('Startsituatie').select_option('0')
    page.get_by_label('Speler of bal').select_option('A2')
    assert measured(page,'Dichtstbijzijnde startplek') == '2'
    press(page,'Roteer team A')
    assert measured(page,'Dichtstbijzijnde startplek') == '1'
    choose(page,'handbal')
    page.get_by_label('Startsituatie').select_option('0')
    press(page, 'Pass naar de cirkelspeler')
    expect(page.locator('#vrij .fb')).to_contain_text('opening')
    if width == 390:
        expect(page.get_by_role('button',name='Afspelen')).to_be_hidden()
    # Oefenen: een vakvraag op het bord, eerst fout, dan een hint en dan goed.
    page.goto(BASE + '/natuurkunde/tactieklab/index.html#voetbal/oefen')
    for _ in range(30):
        page.get_by_role('button', name='Start ronde 2', exact=True).press('Enter')
        index = int(page.locator('#oefen [data-vraag]').get_attribute('data-vraag'))
        if page.evaluate('async i => (await import("./vragen.js")).vragen.voetbal[i].type', index) == 'zone':
            break
        press(page, 'Stoppen')
    good = page.evaluate('async i => { const v = await import("./vragen.js"); const q = v.vragen.voetbal[i];'
                         ' const b = v.bordVoor("voetbal", q.bord); return v.correcteZones("voetbal", q, b.actors, b.roles); }', index)
    wrong = next(i for i in range(9) if i not in good)
    page.locator(f'[data-zone="{wrong}"]').click()
    press(page, 'Controleer')
    expect(page.locator('#vraagfb')).to_contain_text('Nog niet')
    press(page, 'Hint')
    expect(page.locator('#vraagfb')).to_contain_text('Hint')
    page.locator(f'[data-zone="{good[0]}"]').click()
    press(page, 'Controleer')
    expect(page.locator('#vraagfb')).to_contain_text('Goed.')
    expect(page.locator('#meetwaarden')).to_contain_text('tegen')
    press(page, 'Stoppen')


def training(page, width):
    open_lab(page,'training')
    expect(page.get_by_role('link', name='← Terug naar Lichamelijke opvoeding')).to_be_visible()
    assert page.locator('#meetwaarden dt').count() == 3
    page.get_by_role('slider',name='Meetmoment').press('End')
    assert measured(page,'Aeroob') != '9%'
    choose(page,'hartslag')
    press(page,'Bewaar als referentie')
    page.get_by_label('Fictieve sporter').select_option('sam')
    assert measured(page,'Sporter') == 'Sam'
    assert measured(page,'Referentie · Hartslag') == '65 bpm'
    choose(page,'belasting')
    base = measured(page,'Week totaal')
    peak = measured(page,'Hoogste restbelasting')
    page.get_by_label('Verdeling').select_option('cluster')
    assert measured(page,'Week totaal') == base
    assert measured(page,'Hoogste restbelasting') != peak
    choose(page,'interval')
    measure_at(page,'#beeld input',35)
    assert measured(page,'Fase') == 'Herstel'
    assert measured(page,'Geleverd') == '0 W'
    page.get_by_label('Herstelvorm').select_option('true')
    assert measured(page,'Geleverd') != '0 W'
    screenshot(page,f'trainingslab-{width}', tile=width == 1280)
    choose(page,'adaptatie')
    page.get_by_role('slider',name='Meetmoment').press('End')
    expect(page.locator('#meetwaarden')).to_contain_text('Netto-index')
    press(page,'Oefenen')
    page.get_by_role('button',name='Start Trainingsadaptatie',exact=True).press('Enter')
    page.get_by_role('radio',name='100 + aanpassing + vermoeidheid',exact=True).press('Space')
    press(page,'Controleer')
    expect(page.locator('#vraagfb')).to_contain_text('Probeer opnieuw')
    press(page,'Vrij proberen')
    assert measured(page,'Doel') == 'Kracht'
    press(page,'Oefenen')
    expect(page.locator('#vraagfb')).to_contain_text('Probeer opnieuw')
    answers = ['100 + aanpassing − vermoeidheid','De index komt tijdelijk boven 100','Vermoeidheid',
               'Bijdragen van beide prikkels kunnen overlappen','De gekozen modelparameters verschillen',
               'Wat de gekozen aannames doen met een fictieve herstelcurve']
    for index, answer in enumerate(answers):
        page.get_by_role('radio',name=answer,exact=True).press('Space')
        press(page,'Controleer')
        expect(page.locator('#vraagfb')).to_contain_text('Goed.')
        press(page,'Bekijk je resultaat' if index==5 else 'Volgende vraag →')
    expect(page.locator('#oefen')).to_contain_text('5 van 6 foutloos')
    page.reload()
    expect(page.locator('#oefen')).to_contain_text('Beste ronde: 5 van 6 foutloos')


def run():
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('OEFENLAB_CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
        for width in (1280,390,320):
            errors = []
            context = browser.new_context(viewport={'width':width,'height':1000},is_mobile=width<500,has_touch=width<500,
                                          reduced_motion='reduce' if width<500 else 'no-preference')
            page = context.new_page()
            page.set_default_timeout(4500)
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.on('console', lambda message: errors.append(message.text) if message.type=='error' else None)
            page.on('response', lambda response: errors.append(f'{response.status} · {response.url}') if response.status >= 400 else None)
            page.on('request', lambda request: errors.append(f'Extern verzoek · {request.url}') if not request.url.startswith(BASE + '/') else None)
            for lab, exercise in [('beweging',motion),('tactiek',tactics),('training',training)]:
                if width != 320:
                    exercise(page,width)
                for module in LABS[lab][1]:
                    open_lab(page,lab,module,'uitleg')
                    if lab == 'tactiek':
                        # Elke opstellingskaart helemaal doorbladeren.
                        for kaart in range(page.locator('[data-kaart]').count()):
                            page.locator(f'[data-kaart="{kaart}"]').click()
                            while page.locator('#stap-verder').is_enabled():
                                press(page,'Volgende →')
                            assert page.evaluate('document.documentElement.scrollWidth === innerWidth'), (width,lab,module,kaart)
                        open_lab(page,lab,module)
                        assert page.evaluate('document.documentElement.scrollWidth === innerWidth'), (width,lab,module,'vrij')
                        continue
                    for step in (2,3,4):
                        press(page,'Volgende →')
                        expect(page.locator('.walk .hand')).to_contain_text(f'Stap {step} van ')
                    assert page.evaluate('document.documentElement.scrollWidth === innerWidth'), (width,lab,module,'uitleg')
                    open_lab(page,lab,module)
                    assert page.evaluate('document.documentElement.scrollWidth === innerWidth'), (width,lab,module,'vrij')
                print(f'Chromium {width} px · {lab} geslaagd',flush=True)
            assert not errors, errors
            context.close()
        blocking = browser.new_page()
        blocking.add_init_script("Object.defineProperty(window, 'localStorage', { get(){ throw Error('opslag geblokkeerd') } });")
        open_lab(blocking,'training')
        expect(blocking.locator('#meetwaarden')).to_contain_text('ATP-CP')
        print('Geblokkeerde lokale opslag · geslaagd')


if __name__ == '__main__':
    run()
