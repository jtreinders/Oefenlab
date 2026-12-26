#!/usr/bin/env python3
"""Browsertest van Digitaal examen oefenen (examentrainer/digitaal.html), met de echte data in site/.

Gebruik: python3 tests/examentrainer/digitaal.py [map-voor-schermafbeeldingen]

Getest:
1. vraagsoorten worden herkend in alle KB-vragen (meerkeuze, keuzelijst, rekenen, open, tekenen);
2. examen KB 2023 openen, meerkeuze en keuzelijst beantwoorden, markeren, antwoord typen met het letterplankje,
   rekenmachine (eigen parser) en uitkomst invoegen, formulekaart, meetlat, vergroten;
3. antwoorden blijven bewaard na herladen;
   uitwerkbijlage als invulvakken en markeerstift; tekenen op de uitwerkbijlage (pijl, punt, gum, symbolen, tekst; toetsenbord) op examengrootte;
4. inleveren: meerkeuze en keuzelijst automatisch nagekeken, rubric-vinkjes, zelf punten geven, score in het overzicht,
   punten ook in Mijn voortgang van de Examentrainer;
5. op 1280 en 390 px: geen JavaScript-fouten, niets van een ander domein, geen horizontaal scrollen;
6. werkt als localStorage geblokkeerd is.
"""
import asyncio, functools, http.server, os, socketserver, sys, threading
from playwright.async_api import async_playwright

HIER = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.normpath(os.path.join(HIER, '..', '..', 'site'))
SCHERM = sys.argv[1] if len(sys.argv) > 1 else None
EX = 'NA1-KB-2023-1'
fouten = []


def server():
    class Stil(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Stil, directory=SITE))
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{httpd.server_address[1]}'


def check(ok, tekst):
    print(('  ok   ' if ok else '  FOUT ') + tekst)
    if not ok: fouten.append(tekst)


async def pagina(b, basis, breedte, blokkeer=False, ctx=None):
    ctx = ctx or await b.new_context(viewport={'width': breedte, 'height': 860})
    pg = await ctx.new_page()
    pg._fouten, pg._extern = [], []
    pg.on('console', lambda m: m.type == 'error' and pg._fouten.append(m.text))
    pg.on('pageerror', lambda e: pg._fouten.append(str(e)))
    pg.on('request', lambda r: not r.url.startswith(basis) and not r.url.startswith(('data:', 'blob:')) and pg._extern.append(r.url))
    if blokkeer:
        await pg.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('geblokkeerd')}})")
    return pg


async def foto(pg, naam):
    if SCHERM:
        os.makedirs(SCHERM, exist_ok=True)
        await pg.screenshot(path=os.path.join(SCHERM, naam + '.png'))


async def geen_hscroll(pg, wat):
    w = await pg.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
    check(w <= 0, f'{wat}: geen horizontaal scrollen ({w} px te breed)')


async def naar_vraag(pg, nr):
    # op een breed scherm staan er vijf nummers in beeld; de rest is verborgen
    await pg.evaluate('n=>[...document.querySelectorAll("#dg-numlijst button")].find(b=>b.textContent===n).click()', str(nr))
    await pg.wait_for_selector('#dg-vraagscherm:not([hidden])')


async def hoofd(b, basis):
    url = basis + '/examentrainer/digitaal.html?vak=nask1-kb'
    print('1. vraagsoorten')
    pg = await pagina(b, basis, 1280)
    await pg.goto(url); await pg.wait_for_selector('#kies:not([hidden])')
    tel = await pg.evaluate('''()=>{const c={};DGTest.staat().bank.vragen.forEach(q=>{const t=DGTest.soort(q).type;c[t]=(c[t]||0)+1});return c}''')
    print('     ', tel)
    check(tel.get('mk', 0) > 300 and tel.get('kl', 0) > 40 and tel.get('reken', 0) > 300, 'meerkeuze, keuzelijsten en rekenvragen herkend')
    s24 = await pg.evaluate(f'''()=>{{const q=DGTest.staat().bank.byId["{EX}-24"];return DGTest.soort(q)}}''')
    check(s24['type'] == 'kl' and s24['goed'] == [1, 0, 1], 'KB 2023 vraag 24: keuzelijst met goede keuzes versneld / 0 N / omhoog gericht')
    for som, uit in [('2,5×4', 10), ('0,5·2·3^2', 9), ('√(16)+2', 6), ('2(3+1)', 8), ('1E3/4', 250)]:
        w = await pg.evaluate('s=>DGTest.reken(s)', som)
        check(w is not None and abs(w - uit) < 1e-9, f'rekenmachine: {som} = {uit}')
    check(await pg.evaluate('DGTest.reken("2+")') is None, 'rekenmachine: onvolledige som geeft een fout')

    print('2. examen maken (1280 px)')
    await pg.evaluate('()=>{for(const k of Object.keys(localStorage)) if(k.startsWith("examendigitaal_")||k.startsWith("examentrainer_")) localStorage.removeItem(k)}')
    await pg.check('#met-tijd')
    await pg.click(f'#ex-lijst button[data-ex="{EX}"]')
    await pg.wait_for_selector('#dg-info:not([hidden])')
    check(await pg.is_visible('#dg-klok'), 'klok loopt bij "met examentijd"')
    await foto(pg, '1280-info')
    await pg.click('#dg-begin')
    check('Vraag 1 van 35' in await pg.inner_text('#dg-vrnr'), 'vraag 1 van 35 in de kopbalk')
    check(not await pg.evaluate('document.getElementById("dg-vraagscherm").classList.contains("zonder-bron")'), 'bron links, vraag rechts')
    await foto(pg, '1280-vraag1')
    # meerkeuze
    await naar_vraag(pg, '9')
    await pg.click('.dg-optie:has(input[value="C"])')
    check(await pg.evaluate('document.querySelector("#dg-numlijst [data-i=\'8\']").classList.contains("is-antw")'), 'meerkeuze: vraag 9 staat op beantwoord')
    await pg.click('#t-markeer')
    check(await pg.evaluate('document.querySelector("#dg-numlijst [data-i=\'8\']").classList.contains("is-mark")'), 'markeren: vlag bij vraag 9')
    await naar_vraag(pg, '10')
    await pg.click('.dg-optie:has(input[value="A"])')   # fout antwoord
    # keuzelijst
    await naar_vraag(pg, '24')
    gaten = await pg.query_selector_all('select.dg-gat')
    check(len(gaten) == 3, 'keuzelijst: drie keuzelijsten in de zinnen')
    await gaten[0].select_option('1'); await gaten[1].select_option('0'); await gaten[2].select_option('2')
    await foto(pg, '1280-keuzelijst')
    # rekenvraag + rekenmachine + letterplankje
    reken = await pg.evaluate('DGTest.staat().vragen.findIndex(q=>DGTest.soort(q).type==="reken")')
    await pg.evaluate('i=>document.querySelector(`#dg-numlijst [data-i="${i}"]`).click()', reken)
    await pg.click('#t-reken')
    await pg.fill('#rk-invoer', '12×3,5'); await pg.press('#rk-invoer', 'Enter')
    check(await pg.inner_text('#rk-uit') == '42', 'rekenmachine: 12×3,5 = 42')
    await pg.click('#veld'); await pg.type('#veld', 'm = ')
    await pg.click('#neem-over')
    await pg.click('#t-letter')
    await pg.click('#lp-toetsen button:text-is("μ")')
    check('m = 42μ' in await pg.input_value('#veld'), 'uitkomst invoegen en letterplankje zetten tekst in het antwoordvak')
    await foto(pg, '1280-rekenen')
    await pg.click('#p-letter .dg-sluit'); await pg.click('#p-reken .dg-sluit')
    # formulekaart, meetlat, vergroten, uitleg
    await pg.click('#t-formule')
    await pg.click('#fk-inhoud button:has-text("Beweging en kracht")')
    check('kinetische energie' in await pg.inner_text('#fk-inhoud'), 'formulekaart: Beweging en kracht')
    await foto(pg, '1280-formulekaart')
    await pg.keyboard.press('Escape')
    check(await pg.is_hidden('#p-formule'), 'Esc sluit de formulekaart')
    await pg.click('#t-meetlat')
    breed = await pg.evaluate('document.getElementById("lat").querySelector("svg line:last-of-type").x1.baseVal.value - 12')
    check(abs(breed - 10 * 96 / 2.54) < 0.5, 'meetlat: 10 cm = 378 px (examengrootte)')
    await pg.focus('#meetlat'); await pg.keyboard.press('r')
    check('1 graden' in (await pg.get_attribute('#meetlat', 'aria-valuetext')), 'meetlat draait met R')
    await foto(pg, '1280-meetlat')
    await pg.click('#t-meetlat')
    await pg.click('#t-loep')
    check(await pg.evaluate('document.getElementById("dg-inhoud").style.zoom') == '1.25', 'vergroten naar 125%')
    await pg.click('#t-loep'); await pg.click('#t-loep')
    await pg.click('#t-help'); check('Maak de zin compleet' not in await pg.inner_text('#help-inhoud') and 'Rekenvraag' in await pg.inner_text('#help-inhoud'), 'uitleg past bij de vraagsoort')
    await pg.click('#p-help .dg-sluit')
    print('2b. tekenen en invullen op de uitwerkbijlage')
    await naar_vraag(pg, '3')
    await pg.wait_for_selector('.dg-doek img')
    await pg.wait_for_function('document.querySelector(".dg-doek img").complete')
    breedte = await pg.evaluate('document.querySelector(".dg-doek").getBoundingClientRect().width')
    check(abs(breedte - 1051 * 0.64) < 2, f'uitwerkbijlage op examengrootte ({breedte:.0f} px)')
    check(await pg.get_attribute('.dg-tk[data-tool="pijl"]', 'aria-pressed') == 'true', 'tekenvraag start met de pijl')
    doos = await pg.eval_on_selector('.dg-doek', 'd=>{const r=d.getBoundingClientRect();return [r.left,r.top]}')
    x0, y0 = doos[0] + 300, doos[1] + 100
    await pg.mouse.move(x0, y0); await pg.mouse.down(); await pg.mouse.move(x0, y0 + 60, steps=5); await pg.mouse.move(x0, y0 + 3 * 96 / 2.54, steps=5); await pg.mouse.up()
    vorm = await pg.evaluate(f'(()=>{{const a=DGTest.staat().st.antw["{EX}-03"];return a&&a.b&&Object.values(a.b)[0]}})()')
    check(bool(vorm) and vorm[0]['t'] == 'a' and abs((vorm[0]['y2'] - vorm[0]['y1']) - 3 * 150 / 2.54) < 3, 'pijl van 3,0 cm getekend en bewaard')
    await pg.click('.dg-tk[data-tool="gum"]')
    await pg.mouse.click(x0, y0 + 50)
    check(await pg.evaluate(f'Object.values(DGTest.staat().st.antw["{EX}-03"].b)[0].length') == 0, 'gum haalt de pijl weg')
    await pg.click('[data-actie="terug"]')
    await pg.click('.dg-tk[data-tool="punt"]')
    await pg.focus('.dg-doek'); await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('Enter')
    check(await pg.evaluate(f'Object.values(DGTest.staat().st.antw["{EX}-03"].b)[0].length') == 1, 'toetsenbord: Enter zet een punt')
    await pg.click('.dg-tk[data-tool="pijl"]')
    await pg.mouse.move(x0, y0); await pg.mouse.down(); await pg.mouse.move(x0, y0 + 3 * 96 / 2.54, steps=8); await pg.mouse.up()
    await foto(pg, '1280-tekenen')
    # schakelschema met symbolen
    await naar_vraag(pg, '15')
    await pg.wait_for_selector('.dg-doek img')
    check(await pg.get_attribute('.dg-tk[data-tool="symbool"]', 'aria-pressed') == 'true', 'schakelvraag: symbolen beschikbaar')
    check(await pg.evaluate('document.querySelectorAll(".dg-palet button").length') >= 30, 'symbolenpalet met alle symbolen')
    await pg.click('.dg-palet button[data-sym="weerstand"]')
    d = await pg.eval_on_selector('.dg-doek', 'd=>{const r=d.getBoundingClientRect();return [r.left,r.top]}')
    await pg.mouse.click(d[0] + 200, d[1] + 120)
    await pg.click('.dg-keuzeknoppen [data-k="rechts"]')
    await pg.mouse.click(d[0] + 300, d[1] + 120)
    v15 = await pg.evaluate(f'Object.values(DGTest.staat().st.antw["{EX}-15"].b)[0]')
    check(len(v15) == 2 and v15[0]['naam'] == 'weerstand' and v15[0]['r'] == 90 and v15[1]['r'] == 90, 'weerstand geplaatst en gedraaid met ↷; de volgende komt ook gedraaid')
    # draad klikt vast aan de aansluiting van de eerste weerstand (gedraaid: aansluiting 30 px onder het midden)
    await pg.click('.dg-tk[data-tool="lijn"]')
    ax, ay = v15[0]['x'] * 0.64, (v15[0]['y'] + 30) * 0.64
    await pg.mouse.move(d[0] + ax + 3, d[1] + ay + 2); await pg.mouse.down(); await pg.mouse.move(d[0] + ax + 3, d[1] + ay + 60, steps=4); await pg.mouse.up()
    v15 = await pg.evaluate(f'Object.values(DGTest.staat().st.antw["{EX}-15"].b)[0]')
    check(v15[-1]['t'] == 'l' and abs(v15[-1]['x1'] - v15[0]['x']) < 0.2 and abs(v15[-1]['y1'] - (v15[0]['y'] + 30)) < 0.2, 'draad klikt vast aan de aansluiting van het symbool')
    # selecteren en verplaatsen
    await pg.click('.dg-tk[data-tool="kies"]')
    await pg.mouse.move(d[0] + 300, d[1] + 120); await pg.mouse.down(); await pg.mouse.move(d[0] + 340, d[1] + 120, steps=4); await pg.mouse.up()
    v15b = await pg.evaluate(f'Object.values(DGTest.staat().st.antw["{EX}-15"].b)[0]')
    check(abs(v15b[1]['x'] - v15[1]['x'] - 40 / 0.64) < 2, 'symbool verplaatsen door te slepen')
    await foto(pg, '1280-schakelschema')
    # leeg vlak met hokjes (schakelschema zonder uitwerkbijlage)
    p2 = await pagina(b, basis, 1280)
    await p2.goto(url + '&ex=NA1-KB-2005-1'); await p2.wait_for_selector('#dg-info:not([hidden])')
    await p2.click('#dg-begin'); await naar_vraag(p2, '26'); await p2.wait_for_selector('.dg-doek')
    check(await p2.evaluate('!document.querySelector(".dg-hokjes").hidden'), 'leeg schakelschema: hokjes aan')
    await p2.click('.dg-palet button[data-sym="lamp"]')
    d2 = await p2.eval_on_selector('.dg-doek', 'd=>{const r=d.getBoundingClientRect();return [r.left,r.top]}')
    await p2.mouse.click(d2[0] + 100, d2[1] + 70); await p2.click('.dg-palet button[data-sym="hoek"]'); await p2.mouse.click(d2[0] + 148, d2[1] + 70)
    v = await p2.evaluate('Object.values(DGTest.staat().st.antw["NA1-KB-2005-1-26"].b)[0]')
    check([(x['x'] % 75, x['y'] % 75, x.get('g')) for x in v] == [(37.5, 37.5, 1.25)] * 2 and v[1]['x'] - v[0]['x'] == 75, 'symbolen vallen in een hokje, vullen het hokje en sluiten aan')
    await p2.keyboard.press('r')
    check(await p2.evaluate('Object.values(DGTest.staat().st.antw["NA1-KB-2005-1-26"].b)[0][1].r') == 90, 'R draait het gekozen symbool')
    await foto(p2, '1280-hokjes')
    check(not p2._fouten, f'geen fouten bij hokjes ({p2._fouten[:2]})')
    await p2.close()
    # invullen in het schema van de uitwerkbijlage: echte invulvakken (digitaal-vormen.js)
    await naar_vraag(pg, '16')
    vakken = pg.locator('#dg-vorm .dg-opbeeld')
    check(await vakken.count() == 3, 'uitwerkbijlage als invulvakken: drie vakken in het energieschema')
    await vakken.nth(0).fill('chemische energie')
    v16 = await pg.evaluate(f'DGTest.staat().st.antw["{EX}-16"].f')
    check(v16 == ['chemische energie', None, None], 'antwoord in het invulvak bewaard')
    check(await pg.evaluate('document.querySelector("#dg-numlijst [data-i=\'15\']").classList.contains("is-antw")'), 'invulvraag staat op beantwoord')
    await foto(pg, '1280-invullen')
    # markeerstift: selecteren maakt geel, klikken haalt het weg
    if await pg.is_enabled('#t-stift'):
        await pg.click('#t-stift')
        r = await pg.eval_on_selector('#dg-vraaginhoud p:not(.dg-vraagnr)', 'p=>{const r=p.getBoundingClientRect();return [r.left,r.top]}')
        await pg.mouse.move(r[0] + 3, r[1] + 10); await pg.mouse.down(); await pg.mouse.move(r[0] + 120, r[1] + 10, steps=5); await pg.mouse.up()
        await pg.wait_for_timeout(80)
        check(len(await pg.evaluate(f'(DGTest.staat().st.stift||{{}})["{EX}-16"]||[]')) == 1, 'markeerstift: selectie wordt geel')
        await pg.mouse.click(r[0] + 40, r[1] + 10); await pg.wait_for_timeout(80)
        check(await pg.evaluate(f'DGTest.staat().st.stift["{EX}-16"].length') == 0, 'markeerstift: klik haalt het geel weg')
        await pg.click('#t-stift')
    # kromme zoals bij het digitale examen: eerst recht van punt naar punt, dan het midden opzij trekken
    await naar_vraag(pg, '21'); await pg.wait_for_selector('.dg-doek img')
    await pg.click('.dg-tk[data-tool="kromme"]')
    d = await pg.eval_on_selector('.dg-doek', 'd=>{const r=d.getBoundingClientRect();return [r.left,r.top]}')
    await pg.mouse.move(d[0] + 150, d[1] + 300); await pg.mouse.down(); await pg.mouse.move(d[0] + 350, d[1] + 100, steps=6); await pg.mouse.up()
    k = await pg.evaluate(f'Object.values(DGTest.staat().st.antw["{EX}-21"].b)[0]')
    check(len(k) == 1 and k[0]['t'] == 'q' and abs(k[0]['cx'] - (k[0]['x1'] + k[0]['x2']) / 2) < 0.2, 'kromme begint als rechte lijn')
    check(await pg.is_visible('.dg-greep'), 'kromme: greep in het midden zichtbaar')
    g = await pg.eval_on_selector('.dg-greep', 'c=>{const r=c.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}')
    await pg.mouse.move(g[0], g[1]); await pg.mouse.down(); await pg.mouse.move(g[0] - 60, g[1] - 40, steps=6); await pg.mouse.up()
    k = await pg.evaluate(f'Object.values(DGTest.staat().st.antw["{EX}-21"].b)[0]')
    mx = (k[0]['x1'] + 2 * k[0]['cx'] + k[0]['x2']) / 4 * 0.64 + d[0]; my = (k[0]['y1'] + 2 * k[0]['cy'] + k[0]['y2']) / 4 * 0.64 + d[1]
    check(len(k) == 1 and abs(mx - (g[0] - 60)) < 3 and abs(my - (g[1] - 40)) < 3, 'midden opzij getrokken: de kromme gaat door dat punt')
    await foto(pg, '1280-kromme')
    # meetlat groeit mee met vergroten
    await pg.click('#t-meetlat'); await pg.click('#t-loep')
    check('scale(1.25)' in await pg.evaluate('document.getElementById("meetlat").style.transform'), 'meetlat wordt mee groter bij vergroten')
    await pg.click('#t-loep'); await pg.click('#t-loep'); await pg.click('#t-meetlat')
    check(not pg._fouten, f'geen JavaScript-fouten ({pg._fouten[:2]})')
    check(not pg._extern, f'niets van een ander domein ({pg._extern[:2]})')

    print('3. bewaard na herladen')
    await pg.reload(); await pg.wait_for_selector('#dg-info:not([hidden])')
    await naar_vraag(pg, '24')
    waarden = await pg.eval_on_selector_all('select.dg-gat', 'l=>l.map(s=>s.value)')
    check(waarden == ['1', '0', '2'], 'keuzelijsten bewaard')
    await naar_vraag(pg, '9')
    check(await pg.is_checked('input[value="C"]'), 'meerkeuze bewaard')
    await naar_vraag(pg, '3'); await pg.wait_for_selector('.dg-doek img')
    check(await pg.evaluate('document.querySelectorAll(".dg-tekensvg g[data-i]").length') == 2, 'tekening bewaard (punt en pijl)')

    print('4. inleveren en nakijken')
    await pg.click('#n-overzicht')
    await foto(pg, '1280-overzicht')
    check('nog <b>' not in (await pg.inner_html('#dg-inlever')) or 'niet beantwoord' in await pg.inner_text('#dg-inlever'), 'overzicht meldt onbeantwoorde vragen')
    await pg.click('#lever-in'); await pg.click('#lever-ja')
    tekst = await pg.inner_text('#dg-inlever')
    check('Score: 3 van' in tekst, f'automatische score: vraag 9 (1) + vraag 24 (2 van 3) = 3 ({tekst[:40]!r})')
    await naar_vraag(pg, '10')
    check('Het goede antwoord is C' in await pg.inner_text('#dg-nakijk'), 'nakijken: goede antwoord bij een foute meerkeuze')
    check(await pg.is_disabled('input[value="A"]'), 'na inleveren kun je niets meer veranderen')
    await pg.evaluate('i=>document.querySelector(`#dg-numlijst [data-i="${i}"]`).click()', reken)
    await pg.click('#score button[data-p="1"]')
    await foto(pg, '1280-nakijken')
    await naar_vraag(pg, '3'); await pg.wait_for_selector('.dg-teken')
    check(await pg.evaluate('!!document.querySelector(".dg-teken.is-lezen") && !document.querySelector(".dg-tekenbalk")'), 'na inleveren: tekening alleen bekijken')
    rub = await pg.query_selector_all('.dg-rubric input[type="checkbox"]')
    check(len(rub) == 2, 'rubric: twee scoreregels als vinkjes')
    await rub[0].check()
    check(await pg.get_attribute('#score button[data-p="1"]', 'aria-pressed') == 'true', 'rubric: één vinkje = 1 punt')
    await foto(pg, '1280-rubric')
    await pg.click('#n-overzicht')
    check('Score: 5 van' in await pg.inner_text('#dg-inlever'), 'zelf gegeven punten tellen mee')
    vg = await pg.evaluate('JSON.parse(localStorage.getItem("examentrainer_voortgang_nask1-kb")||"{}")')
    check(vg.get(f'{EX}-09', [None])[0] == 1, 'punten staan ook in Mijn voortgang van de Examentrainer')
    await pg.click('#stop'); await pg.wait_for_selector('#kies:not([hidden])')
    check('nagekeken: 5 van' in await pg.inner_text(f'#ex-lijst button[data-ex="{EX}"]'), 'startscherm toont de score')
    await pg.close()

    print('5. telefoon (390 px)')
    pg = await pagina(b, basis, 390)
    await pg.goto(url); await pg.wait_for_selector('#kies:not([hidden])')
    await geen_hscroll(pg, 'startscherm')
    await foto(pg, '390-start')
    await pg.click(f'#ex-lijst button[data-ex="{EX}"]'); await pg.click('#dg-begin')
    await geen_hscroll(pg, 'vraag 1')
    await foto(pg, '390-vraag1')
    await naar_vraag(pg, '24'); await geen_hscroll(pg, 'keuzelijst')
    await foto(pg, '390-keuzelijst')
    await pg.click('#t-reken'); await foto(pg, '390-rekenmachine'); await pg.click('#p-reken .dg-sluit')
    await naar_vraag(pg, '3'); await pg.wait_for_selector('.dg-doek img'); await geen_hscroll(pg, 'tekenvraag')
    await foto(pg, '390-tekenen')
    await pg.click('#n-overzicht'); await geen_hscroll(pg, 'overzicht'); await foto(pg, '390-overzicht')
    knoppen = await pg.evaluate('[...document.querySelectorAll(".dg-tool,.dg-navknop,.dg-num")].filter(b=>b.offsetParent).map(b=>b.getBoundingClientRect().height).filter(h=>h<44).length')
    check(knoppen == 0, 'knoppen in de balken minstens 44 px hoog')
    check(not pg._fouten, f'geen JavaScript-fouten op 390 px ({pg._fouten[:2]})')
    await pg.close()

    print('6. localStorage geblokkeerd')
    pg = await pagina(b, basis, 1280, blokkeer=True)
    await pg.goto(url + '&ex=' + EX); await pg.wait_for_selector('#dg-info:not([hidden])')
    await pg.click('#dg-begin'); await naar_vraag(pg, '9'); await pg.click('.dg-optie:has(input[value="B"])')
    check(not pg._fouten, f'werkt zonder localStorage ({pg._fouten[:2]})')
    await pg.close()


async def main():
    basis = server()
    async with async_playwright() as p:
        b = await p.chromium.launch()
        try:
            await hoofd(b, basis)
        finally:
            await b.close()
    print('\nGESLAAGD' if not fouten else f'\n{len(fouten)} FOUT(EN)')
    sys.exit(1 if fouten else 0)


if __name__ == "__main__":
    asyncio.run(main())
