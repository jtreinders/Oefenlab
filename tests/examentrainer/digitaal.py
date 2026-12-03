#!/usr/bin/env python3
"""Browsertest van Digitaal examen oefenen (examentrainer/digitaal.html), met de echte data in site/.

Gebruik: python3 tests/examentrainer/digitaal.py [map-voor-schermafbeeldingen]

Getest:
1. vraagsoorten worden herkend in alle KB-vragen (meerkeuze, keuzelijst, rekenen, open, tekenen);
2. examen KB 2023 openen, meerkeuze en keuzelijst beantwoorden, markeren, antwoord typen met het letterplankje,
   rekenmachine (eigen parser) en uitkomst invoegen, formulekaart, meetlat, vergroten;
3. antwoorden blijven bewaard na herladen;
4. inleveren: meerkeuze en keuzelijst automatisch nagekeken, zelf punten geven, score in het overzicht,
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
    await pg.click(f'#dg-numlijst button:text-is("{nr}")')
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
    await pg.click(f'#dg-numlijst [data-i="{reken}"]')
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
    check(not pg._fouten, f'geen JavaScript-fouten ({pg._fouten[:2]})')
    check(not pg._extern, f'niets van een ander domein ({pg._extern[:2]})')

    print('3. bewaard na herladen')
    await pg.reload(); await pg.wait_for_selector('#dg-info:not([hidden])')
    await naar_vraag(pg, '24')
    waarden = await pg.eval_on_selector_all('select.dg-gat', 'l=>l.map(s=>s.value)')
    check(waarden == ['1', '0', '2'], 'keuzelijsten bewaard')
    await naar_vraag(pg, '9')
    check(await pg.is_checked('input[value="C"]'), 'meerkeuze bewaard')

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
    await pg.click(f'#dg-numlijst [data-i="{reken}"]')
    await pg.click('#score button[data-p="1"]')
    await foto(pg, '1280-nakijken')
    await pg.click('#n-overzicht')
    check('Score: 4 van' in await pg.inner_text('#dg-inlever'), 'zelf gegeven punt telt mee')
    vg = await pg.evaluate('JSON.parse(localStorage.getItem("examentrainer_voortgang_nask1-kb")||"{}")')
    check(vg.get(f'{EX}-09', [None])[0] == 1, 'punten staan ook in Mijn voortgang van de Examentrainer')
    await pg.click('#stop'); await pg.wait_for_selector('#kies:not([hidden])')
    check('nagekeken: 4 van' in await pg.inner_text(f'#ex-lijst button[data-ex="{EX}"]'), 'startscherm toont de score')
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


asyncio.run(main())
