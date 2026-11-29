#!/usr/bin/env python3
"""Leerlingroutes voor de vier banken van #646 in Chromium."""
import functools
import http.server
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[3]
BANKEN = {
    'massalab': ('Massa en chemisch rekenen', ('vmbo-gt',), (3, 4)),
    'reactielab': ('Reacties en reactievergelijkingen', ('vmbo-gt',), (3, 4)),
    'stoffenlab': ('Stoffenlab', ('vmbo-bk', 'vmbo-kgt', 'vmbo-gt'), (2, 3)),
    'scheidingslab': ('Scheidingsmethoden', ('vmbo-bk', 'vmbo-kgt', 'vmbo-gt'), (2, 3)),
}

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

def binnen_viewport(pagina):
    assert pagina.evaluate('document.documentElement.scrollWidth <= innerWidth'), pagina.url

def kies(pagina, groep, waarde):
    pagina.locator(f'#{groep} button[data-v="{waarde}"]').click()

def bankroute(pagina, url, bank, titel, niveaus, jaren):
    pagina.goto(url)
    kies(pagina, 'fvak', 'scheikunde')
    kaart = pagina.locator('.toetskaart').filter(has=paginakop(pagina, titel))
    for jaar in jaren:
        kies(pagina, 'fjaar', jaar)
        for niveau in niveaus:
            kies(pagina, 'fniv', niveau)
            assert kaart.is_visible(), (bank, niveau, jaar)
    pagina.locator(f'[data-open="{bank}"]').click()
    assert tuple(pagina.locator('#tniv button').evaluate_all('bs => bs.map(b => b.dataset.v)')) == niveaus
    binnen_viewport(pagina)
    for niveau in niveaus:
        kies(pagina, 'tniv', niveau)
        for soort in ('alle', 'open', 'gesloten'):
            kies(pagina, 'tsoort', soort)
            for n in (10, 15, 25):
                kies(pagina, 'tn', n)
                verwacht = pagina.evaluate("""([bank, niveau, soort, n]) => {
                    const b=TOETSLAB.banken.find(b=>b.id===bank);
                    const jaar=b.jaarKeuze ? SEL.jaar : undefined;
                    return Math.min(n,new Set(beschikbareVragen(b,{niv:niveau,soort,jaar,lds:b.leerdoelen.map(l=>l.id)}).map(vraagfamilie)).size);
                }""", [bank, niveau, soort, n])
                assert pagina.locator('#go').is_enabled() == bool(verwacht)
                if verwacht:
                    pagina.locator('#go').click()
                    assert pagina.evaluate('CUR.qs.length') == verwacht
                    binnen_viewport(pagina)
                    stop = pagina.locator('#stop')
                    stop.click()
                    if stop.is_visible():
                        stop.click()
                if bank == 'scheidingslab':
                    assert verwacht == n
    kies(pagina, 'tsoort', 'alle')
    kies(pagina, 'tmode', 'toets')
    kies(pagina, 'tn', 10)
    pagina.locator('#go').click()
    for _ in range(10):
        pagina.locator('#next').click()
    if pagina.locator('#next').is_visible():
        pagina.locator('#next').click()
    percentage, cijfer = pagina.evaluate('''() => {
        const t=totals();
        return [Math.round(t.pt/t.mx*100)+'%',nl(Math.round((t.pt/t.mx*9+1)*10)/10)];
    }''')
    assert pagina.locator('#tot .ol-score b').all_text_contents()[1:] == [percentage, cijfer]

def paginakop(pagina, titel):
    return pagina.get_by_role('heading', name=titel, exact=True)

def voorbeeld(pagina, vraag_id, extra=None):
    pagina.evaluate("""([id,extra])=>{
      const q=prepare(CUR.b.vragen.find(q=>q.id===id));
      if(extra) Object.assign(q,extra);
      Object.assign(CUR,{qs:[q],i:0,ans:{},res:{},done:false});
      renderQ();
    }""", [vraag_id, extra])

def controleer_scheidingslab(pagina, basis):
    pagina.goto(basis+'/scheikunde/scheidingslab.html')
    pagina.get_by_role('link', name='Oefentoets Scheidingsmethoden').press('Enter')
    assert pagina.url.endswith('?toets=scheidingslab')
    pagina.locator('#ldnone').press('Enter')
    assert pagina.locator('#go').is_disabled()
    assert 'Kies een leerdoel' in pagina.locator('#beschikbaar').inner_text()
    pagina.locator('[data-ld=filter]').press('Space')
    kies(pagina, 'tn', 25)
    assert 'van de 25 gevraagde vragen' in pagina.locator('#beschikbaar').inner_text()
    kies(pagina, 'tmode', 'oefen')
    pagina.locator('#go').press('Enter')

    voorbeeld(pagina, 'dest-schema')
    assert pagina.get_by_role('img', name='A is een kolf', exact=False).is_visible()
    verbinding = pagina.get_by_role('combobox', name='kies bij A')
    verbinding.focus()
    assert verbinding.evaluate('el => document.activeElement === el')
    verbinding.select_option(label='Hier verwarm je het mengsel.')
    pagina.locator('#chk').press('Enter')
    assert 'Deels goed (1 van 3)' in pagina.locator('#fb').inner_text()
    binnen_viewport(pagina)

    voorbeeld(pagina, 'dest-fasen-volgorde', {'_ord': [1, 2, 0]})
    pagina.get_by_role('button', name='Stap 3 omhoog').press('Enter')
    assert pagina.evaluate('document.activeElement.getAttribute("aria-label")') == 'Stap 2 omhoog'
    pagina.keyboard.press('Enter')
    assert pagina.evaluate('document.activeElement.getAttribute("aria-label")') == 'Stap 1 omlaag'
    pagina.locator('#chk').press('Enter')
    assert 'Goed!' in pagina.locator('#fb').inner_text()

    voorbeeld(pagina, 'dest-grafiek-opwarmen')
    assert pagina.get_by_role('img', name='Opgevangen water in gram', exact=False).is_visible()
    pagina.get_by_role('button', name='Het opvangglas loopt de eerste twee minuten leeg.').press('Enter')
    pagina.locator('#chk').press('Enter')
    assert 'opwarmtijd' in pagina.locator('#fb').inner_text()

    voorbeeld(pagina, 'chrom-afstand-verschil')
    figuur = pagina.get_by_role('img', name='Baan A heeft vlekken op 20 en 55 millimeter', exact=False)
    assert figuur.is_visible() and '55 mm' in figuur.text_content()
    pagina.get_by_role('textbox', name='antwoord in mm').fill('3,5 cm')
    pagina.locator('#chk').press('Enter')
    assert 'Goed!' in pagina.locator('#fb').inner_text()
    binnen_viewport(pagina)

    voorbeeld(pagina, 'bezink-procesmetingen')
    assert pagina.get_by_role('table', name='Vaste stof in de bovenlaag').is_visible()
    assert pagina.get_by_role('columnheader', name='Vaste stof (mg/L)').is_visible()
    pagina.get_by_role('textbox', name='jouw antwoord').fill('20 mg/L is meer dan 10 mg/L.')
    pagina.locator('#chk').press('Enter')
    assert pagina.get_by_text('Antwoordmodel', exact=True).is_visible()
    pagina.locator('[data-pp="0"]').press('Space')
    pagina.locator('#oke-0').press('Enter')
    pagina.locator('#next').press('Enter')
    assert pagina.locator('#tot .ol-score b').all_text_contents() == ['1 / 2', '50%', '5,5']
    pagina.get_by_role('link', name='Bekijk de uitleg in het Scheidingslab').press('Enter')
    assert pagina.url.endswith('niveau=vmbo&onderdeel=sf&tab=uitleg')
    assert pagina.locator('#tab-uitleg').get_attribute('aria-selected') == 'true'
    assert pagina.locator('#partsel').input_value() == 'sf'

    for onderdeel in ('se', 'sk', 'sch'):
        pagina.goto(basis+f'/scheikunde/scheidingslab.html?niveau=vmbo&onderdeel={onderdeel}&tab=uitleg')
        assert pagina.locator('#tab-uitleg').get_attribute('aria-selected') == 'true'
        assert pagina.locator('#partsel').input_value() == onderdeel
        binnen_viewport(pagina)

if __name__ == '__main__':
    server = http.server.ThreadingHTTPServer(
        ('127.0.0.1', 0), functools.partial(Handler, directory=str(ROOT/'site')))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    basis = f'http://127.0.0.1:{server.server_port}'
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path='/usr/bin/chromium', headless=True)
            for breedte in (390, 1280):
                fouten = []
                context = browser.new_context(viewport={'width': breedte, 'height': 900})
                pagina = context.new_page()
                pagina.set_default_timeout(5000)
                pagina.on('dialog', lambda dialoog: dialoog.accept())
                pagina.on('pageerror', lambda fout: fouten.append(str(fout)))
                pagina.on('console', lambda m: fouten.append(m.text) if m.type == 'error' else None)
                pagina.on('request', lambda r: fouten.append(r.url) if not r.url.startswith((basis+'/', 'data:', 'blob:')) else None)
                pagina.on('response', lambda r: fouten.append(f'{r.status} {r.url}') if r.status >= 400 else None)
                for bank, (titel, niveaus, jaren) in BANKEN.items():
                    bankroute(pagina, basis+'/toetslab/toetslab.html', bank, titel, niveaus, jaren)
                controleer_scheidingslab(pagina, basis)
                assert not fouten, fouten
                context.close()
                print(f'PASS {breedte} px: vier banken, score, tekstalternatieven, bediening en lablinks.',flush=True)
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
