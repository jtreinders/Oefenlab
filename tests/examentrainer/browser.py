#!/usr/bin/env python3
"""Browsertest van de examentrainer (Playwright + Chromium).

Gebruik: python3 tests/examentrainer/browser.py [datamap]
Zonder datamap worden de proefdata in tests/examentrainer/proefdata gebruikt. De data worden via de browser
'ingeprikt' op examentrainer/data/, zodat site/ zelf niet verandert.

Getest:
1. kiezen → oefenronde van 5 vragen met zelf nakijken → einde ronde; voortgang staat in localStorage;
2. oefentoets (Word): correctievoorschriften staan achteraan, na de laatste vraag, met bronvermelding;
3. heel examen: alle vragen van één examen in de oorspronkelijke volgorde, met klok;
4. op 1280 en 390 px: geen JavaScript-fouten, niets van een ander domein, geen horizontaal scrollen;
5. werkt als localStorage geblokkeerd is;
6. update van de data: een vervallen vraag wordt overgeslagen, de rest van de voortgang blijft staan.
"""
import asyncio, functools, http.server, io, json, os, re, shutil, socketserver, sys, tempfile, threading, zipfile

HIER = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.normpath(os.path.join(HIER, '..', '..', 'site'))
DATA = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(HIER, 'proefdata')
fouten = []


def server():
    class Stil(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Stil, directory=SITE))
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{httpd.server_address[1]}/examentrainer/index.html'


def check(ok, tekst):
    print(('  ok   ' if ok else '  FOUT ') + tekst)
    if not ok: fouten.append(tekst)


async def prik_data(pg, map_):
    async def route(r):
        rel = r.request.url.split('/examentrainer/data/', 1)[1].split('?')[0]
        pad = os.path.join(map_, *[p for p in __import__('urllib.parse').parse.unquote(rel).split('/')])
        if os.path.isfile(pad):
            await r.fulfill(path=pad)
        else:
            await r.fulfill(status=404, body='')
    await pg.route('**/examentrainer/data/**', route)


async def nieuwe_pagina(b, url, breedte, map_=DATA, blokkeer_opslag=False, ctx=None):
    ctx = ctx or await b.new_context(viewport={'width': breedte, 'height': 900}, accept_downloads=True)
    pg = await ctx.new_page()
    pg._fouten, pg._extern = [], []
    pg.on('console', lambda m: m.type == 'error' and pg._fouten.append(m.text))
    pg.on('pageerror', lambda e: pg._fouten.append(str(e)))
    pg.on('request', lambda r: not r.url.startswith(url.split('/examentrainer')[0]) and not r.url.startswith('blob:') and not r.url.startswith('data:') and pg._extern.append(r.url))
    if blokkeer_opslag:
        await pg.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('geblokkeerd')}})")
    await prik_data(pg, map_)
    await pg.goto(url)
    await pg.wait_for_selector('#s-kiezen:not([hidden])', timeout=15000)
    return pg


async def ronde(pg, n):
    await pg.click(f'#aantal button[data-n="{n}"]')
    await pg.click('#knop-oefenen')
    await pg.wait_for_selector('#s-oefenen:not([hidden])')
    for i in range(n):
        await pg.click('#knop-cv')
        knoppen = await pg.query_selector_all('#score button')
        await knoppen[-1 if i % 2 else 0].click()   # om en om alles goed / niets goed
        await pg.click('#knop-volgende')
    await pg.wait_for_selector('#s-einde:not([hidden])')


async def main():
    from playwright.async_api import async_playwright
    url = server()
    print(f'Examentrainer, data uit {os.path.relpath(DATA)}')
    bank = json.load(open(os.path.join(DATA, json.load(open(os.path.join(DATA, 'index.json')))['vakken'][0]['bestand']), encoding='utf-8'))
    async with async_playwright() as p:
        kw = {}
        if not os.environ.get('PLAYWRIGHT_CHROMIUM') and os.path.exists('/usr/bin/google-chrome'):
            kw['executable_path'] = '/usr/bin/google-chrome'
        b = await p.chromium.launch(**kw)

        for breedte in (1280, 390):
            print(f'Breedte {breedte} px')
            pg = await nieuwe_pagina(b, url, breedte)
            teller = await pg.inner_text('#teller')
            check(str(len(bank['vragen'])) in teller, f'teller toont alle vragen ({teller})')
            await ronde(pg, 5)
            score = await pg.inner_text('#eind-score')
            check(' van ' in score, 'einde ronde toont de score')
            vg = await pg.evaluate("JSON.parse(localStorage.getItem('examentrainer_voortgang_nask2-gt')||'{}')")
            check(len(vg) == 5, f'voortgang van 5 vragen bewaard ({len(vg)})')
            sw = await pg.evaluate('document.documentElement.scrollWidth')
            check(sw <= breedte, f'geen horizontaal scrollen (breedte {sw})')

            # Word
            await pg.click('#knop-nogeen')
            await pg.click('#aantal button[data-n="10"]')
            async with pg.expect_download() as d:
                await pg.click('#knop-word')
            pad = await (await d.value).path()
            xml = zipfile.ZipFile(pad).read('word/document.xml').decode('utf-8')
            tekst = re.sub(r'<[^>]+>', ' ', re.sub(r'</w:p>', '\n', xml))
            i_einde, i_cv = tekst.find('Einde van de oefentoets'), tekst.find('Correctievoorschriften')
            check(0 < i_einde < i_cv, 'Word: correctievoorschriften staan na de laatste vraag')
            check(tekst.count('Examenblad.nl') >= 1 + 2 * 10, 'Word: bronvermelding bij elke vraag en elk correctievoorschrift')
            check(tekst[i_cv:].count('Vraag ') == 10, 'Word: tien correctievoorschriften')

            # Heel examen
            await pg.click('#knop-examen')
            eerste = await pg.get_attribute('#ex-lijst button >> nth=0', 'data-ex')
            await pg.click('#ex-lijst button >> nth=0')
            await pg.wait_for_selector('#s-oefenen:not([hidden])')
            n_ex = len(bank['examens'][eerste]['vragen'])
            vt = await pg.inner_text('#vr-teller')
            check(f'van {n_ex}' in vt, f'heel examen: {n_ex} vragen ({vt})')
            nrs = []
            for _ in range(min(n_ex, 6)):
                nrs.append((await pg.inner_text('#vr-tekst')).split('\n')[0])
                await pg.click('#knop-volgende')
            verwacht = ['Vraag ' + q['nr'] for q in bank['vragen'] if q['ex'] == eerste][:len(nrs)]
            check(nrs == verwacht, 'heel examen: oorspronkelijke volgorde')
            await pg.click('#knop-stop')

            check(not pg._fouten, 'geen JavaScript-fouten ' + '; '.join(pg._fouten[:3]))
            check(not pg._extern, 'niets van een ander domein ' + ' '.join(pg._extern[:3]))
            await pg.context.close()

        # ander vak kiezen: heel examen toont alleen examens van dat niveau, Word werkt ook met WebP
        idx = json.load(open(os.path.join(DATA, 'index.json')))
        if len(idx['vakken']) > 1:
            pg = await nieuwe_pagina(b, url, 1280)
            for v in idx['vakken'][1:]:
                await pg.check(f'#niveaus input[value="{v["niveau"]}"]')
                await pg.wait_for_selector(f'#vakken button[data-vak="{v["id"]}"]')
                await pg.click(f'#vakken button[data-vak="{v["id"]}"]')
                await pg.wait_for_function(f'document.querySelector(\'#vakken button[data-vak="{v["id"]}"]\').getAttribute("aria-pressed")==="true"')
                bk = json.load(open(os.path.join(DATA, v['bestand']), encoding='utf-8'))
                n_met_bron = sum(1 for q in bk['vragen'] if (bk['examens'].get(q['ex']) or {}).get('bron'))
                teller = await pg.inner_text('#teller')
                check(str(n_met_bron) in teller, f'{v["id"]}: teller {teller} (vragen met bron: {n_met_bron})')
                # formules: bij een vak met LaTeX staat de formule als KaTeX in beeld, niet als $…$
                if any('\\frac' in q['tekst'] + q['cv'] for q in bk['vragen'][:400]):
                    await pg.click('#knop-oefenen')
                    await pg.wait_for_selector('#s-oefenen:not([hidden])')
                    tekst = await pg.inner_text('#vr-tekst')
                    for _ in range(5):
                        if await pg.query_selector('#s-oefenen .katex'): break
                        await pg.click('#knop-volgende'); tekst = await pg.inner_text('#vr-tekst')
                    check(await pg.query_selector('#s-oefenen .katex') is not None, f'{v["id"]}: formules als KaTeX in beeld')
                    await pg.click('#knop-stop'); await pg.click('#knop-nogeen')
                if not await pg.is_disabled('#knop-examen'):
                    await pg.click('#knop-examen')
                    ids = [await x.get_attribute('data-ex') for x in await pg.query_selector_all('#ex-lijst button')]
                    niveau = v['id'].split('-')[-1].upper()
                    check(ids and all(not bk['examens'][i].get('soort') for i in ids), f'{v["id"]}: heel examen zonder losse verzamelingen ({len(ids)} examens)')
                    if any(i.split('-')[1] == niveau for i in bk['examens']):
                        check(all(i.split('-')[1] == niveau for i in ids), f'{v["id"]}: heel examen alleen niveau {niveau}')
                    await pg.click('#s-examen [data-terug]')
            # Word met vragen die een (WebP-)afbeelding hebben: die moet als PNG in het Word-bestand staan
            v0 = idx['vakken'][0]
            async with pg.expect_download() as d:
                await pg.evaluate("""async (v) => {
                  const bank = ETKern.prepare(await (await fetch('data/' + v.bestand)).json());
                  const met = bank.vragen.filter(q => ETKern.imgNames(q.tekst).length).slice(0, 2);
                  await ETWord.maak(bank, v, met, 0);
                }""", v0)
            z = zipfile.ZipFile(await (await d.value).path())
            media = [n for n in z.namelist() if n.startswith('word/media/') and not n.endswith('/')]
            check(media and all(n.endswith('.png') for n in media), f'Word: afbeeldingen als PNG in het bestand ({len(media)})')
            await pg.reload(); await pg.wait_for_selector('#s-kiezen:not([hidden])')
            # Word met formules: echte Word-vergelijkingen (m:oMath)
            vf = [v for v in idx['vakken'] if '\\frac' in open(os.path.join(DATA, v['bestand']), encoding='utf-8').read()]
            if vf:
                async with pg.expect_download() as d:
                    await pg.evaluate("""async (v) => {
                      const bank = ETKern.prepare(await (await fetch('data/' + v.bestand)).json());
                      const met = bank.vragen.filter(q => /\\\\frac|\\\\sqrt|\\^\\{/.test(q.tekst + q.cv)).slice(0, 4);
                      await ETWord.maak(bank, v, met, 0);
                    }""", vf[-1])
                xml = zipfile.ZipFile(await (await d.value).path()).read('word/document.xml').decode('utf-8')
                check(xml.count('<m:oMath') >= 4 and '<m:f>' in xml, f'Word: formules als Word-vergelijkingen ({xml.count("<m:oMath")})')
            # NaSk2 op KB: melding dat het vak niet meer bestaat
            if any(v['niveau'] == 'KB' for v in idx['vakken']):
                await pg.check('#niveaus input[value="KB"]')
                await pg.wait_for_selector('#vakken button.is-vervallen')
                await pg.click('#vakken button.is-vervallen')
                melding = await pg.inner_text('#vervallen')
                check('bestaat niet meer' in melding and await pg.is_hidden('#keuze-rest'), 'NaSk2 op KB: melding dat het vak niet meer bestaat')
                await pg.click('#vakken button[data-vak]')
                await pg.wait_for_selector('#keuze-rest:not([hidden])', timeout=10000)
                check(await pg.is_hidden('#vervallen') and not await pg.is_hidden('#keuze-rest'), 'na een ander vak verdwijnt de melding')
                await pg.check(f'#niveaus input[value="{idx["vakken"][-1]["niveau"]}"]')
                await pg.click(f'#vakken button[data-vak="{idx["vakken"][-1]["id"]}"]')
                # alleen KB aangevinkt: alleen KB-vakken in beeld
                for waarde in [await x.get_attribute('value') for x in await pg.query_selector_all('#niveaus input')]:
                    if waarde != 'KB' and await pg.is_checked(f'#niveaus input[value="{waarde}"]'):
                        await pg.uncheck(f'#niveaus input[value="{waarde}"]')
                        await pg.wait_for_timeout(700)
                namen = [await x.get_attribute('data-vak') for x in await pg.query_selector_all('#vakken button[data-vak]')]
                check(namen and all(next(v for v in idx['vakken'] if v['id'] == n)['niveau'] == 'KB' for n in namen), f'alleen KB aangevinkt: alleen KB-vakken ({namen})')
                await pg.check(f'#niveaus input[value="{idx["vakken"][-1]["niveau"]}"]')
                await pg.click(f'#vakken button[data-vak="{idx["vakken"][-1]["id"]}"]')
                await pg.wait_for_timeout(500)
            gekozen = await pg.get_attribute('#vakken button[aria-pressed="true"]', 'data-vak')
            check(gekozen == idx['vakken'][-1]['id'], f'gekozen vak blijft bewaard na herladen ({gekozen})')
            check(not pg._fouten, 'vakken wisselen: geen fouten ' + '; '.join(pg._fouten[:2]))
            await pg.context.close()

        # tijdslimiet
        pg = await nieuwe_pagina(b, url, 1280)
        await pg.click('#knop-kenmerken')
        await pg.click('#tijd button[data-w="30"]')
        await pg.click('#km-toepassen')
        await pg.click('#knop-examen')
        await pg.click('#ex-lijst button >> nth=0')
        check(not await pg.is_hidden('#klok') and (await pg.inner_text('#klok')).startswith('30:'), 'tijdslimiet: klok loopt')
        await pg.context.close()

        # localStorage geblokkeerd
        pg = await nieuwe_pagina(b, url, 390, blokkeer_opslag=True)
        await ronde(pg, 5)
        await pg.click('#knop-voortgang')
        check(not pg._fouten, 'werkt zonder localStorage ' + '; '.join(pg._fouten[:2]))
        await pg.context.close()

        # update: één vraag vervalt, versie verandert; voortgang blijft kloppen
        tmp = tempfile.mkdtemp()
        try:
            shutil.copytree(DATA, os.path.join(tmp, 'v2'))
            v2 = os.path.join(tmp, 'v2')
            ctx = await b.new_context(viewport={'width': 1280, 'height': 900})
            pg = await nieuwe_pagina(b, url, 1280, ctx=ctx)
            await ronde(pg, 5)
            vg = await pg.evaluate("JSON.parse(localStorage.getItem('examentrainer_voortgang_nask2-gt'))")
            weg = sorted(vg)[0]
            b2 = json.load(open(os.path.join(v2, 'nask2-gt.json'), encoding='utf-8'))
            b2['vragen'] = [q for q in b2['vragen'] if q['id'] != weg]
            for e in b2['examens'].values(): e['vragen'] = [x for x in e['vragen'] if x != weg]
            b2['versie'] = 'update-test'
            json.dump(b2, open(os.path.join(v2, 'nask2-gt.json'), 'w', encoding='utf-8'), ensure_ascii=False)
            idx = json.load(open(os.path.join(v2, 'index.json'))); idx['versie'] = 'update-test'
            json.dump(idx, open(os.path.join(v2, 'index.json'), 'w'))
            await pg.unroute('**/examentrainer/data/**')
            await prik_data(pg, v2)
            gevraagd = []
            pg.on('request', lambda r: 'nask2-gt.json' in r.url and gevraagd.append(r.url))
            await pg.reload()
            await pg.wait_for_selector('#s-kiezen:not([hidden])')
            check(any('v=update-test' in u for u in gevraagd), 'update: nieuwe versie wordt geladen (versie in het adres)')
            await pg.click('#knop-voortgang')
            inhoud = await pg.inner_text('#vg-inhoud')
            check('4 vragen' in inhoud, f'update: vervallen vraag overgeslagen, rest blijft ({inhoud.splitlines()[0]})')
            check(not pg._fouten, 'update: geen fouten')
            await ctx.close()
        finally:
            shutil.rmtree(tmp)
        await b.close()

    print('KLAAR: ' + ('ALLES GESLAAGD' if not fouten else f'{len(fouten)} FOUT(EN)'))
    sys.exit(1 if fouten else 0)

asyncio.run(main())
