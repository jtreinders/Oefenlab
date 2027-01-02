#!/usr/bin/env python3
"""Zet alle presentaties in de browser om naar PowerPoint en controleert de bestanden (#2084).

Gebruik:  python3 bronnen/presentatielab/tests/pptx-browser.py [--beeld] [--uit MAP] [id ...]

Per presentatie en per niveau, met antwoorden:
- het bestand opent met python-pptx en heeft 16:9;
- elke dia heeft een titel, elk vak ligt binnen de dia, elk plaatje heeft alternatieve tekst;
- geen dia waar de inhoud niet op past, geen mislukt plaatje, geen 'undefined' of 'NaN';
- geen consolefouten en geen verzoeken naar buiten.
Met --beeld (vraagt LibreOffice en pdftotext): elke dia wordt echt getekend en elk woord moet
binnen de dia staan. Dit is geen onderdeel van de snelle controles: draai het na een wijziging
aan site/presentatielab/pptx.js of aan de dia-vormen.
Nodig: playwright en python-pptx. Chromium van Playwright, of anders Google Chrome op het systeem.
"""
import base64, functools, http.server, re, shutil, subprocess, sys, tempfile, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
from pptx import Presentation
from pptx.util import Emu

ROOT = Path(__file__).resolve().parents[3]
args = sys.argv[1:]
beeld = '--beeld' in args
uit = Path(args[args.index('--uit') + 1]) if '--uit' in args else Path(tempfile.mkdtemp(prefix='presentaties-pptx-'))
ids = [a for i, a in enumerate(args) if not a.startswith('--') and (i == 0 or args[i - 1] != '--uit')]
uit.mkdir(parents=True, exist_ok=True)

class Stil(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Stil, directory=str(ROOT / 'site')))
threading.Thread(target=server.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{server.server_port}'

MAAK = '''async ([id, niv]) => {
  const r = PRESENTATIELAB.reeksen.find(r => r.id === id);
  location.hash = '#' + id;                       // het keuzescherm zet ook de vakkleur
  await new Promise(ok => setTimeout(ok, 30));
  if (!window.PresentatiePptx) await new Promise((ok, fout) => { const s = document.createElement('script'); s.src = 'pptx.js'; s.onload = ok; s.onerror = fout; document.head.appendChild(s); });
  const u = await PresentatiePptx.maak(await PRESENTATIELAB.pptxInvoer(id, niv, true));
  const b = new Uint8Array(await u.blob.arrayBuffer()); let s = '';
  for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode.apply(null, b.subarray(i, i + 32768));
  return { naam: u.naam, rapport: u.rapport, vak: r.vak, b64: btoa(s) };
}'''

fouten, meldingen, totaal = [], [], dict(bestanden=0, dias=0, tekst=0, tabel=0, beeld=0)
def controleer(pad, naam, rapport):
    p = Presentation(str(pad))
    W, H = p.slide_width, p.slide_height
    if abs(W / H - 16 / 9) > 0.01: fouten.append(f'{naam}: geen 16:9')
    if len(p.slides) != rapport['dias']: fouten.append(f'{naam}: {len(p.slides)} dia\'s in het bestand, {rapport["dias"]} gemaakt')
    for k in ('pastNiet', 'zonderTitel'):
        for d in rapport[k]: fouten.append(f'{naam}: {k}: dia {d}')
    if rapport['beeldfouten']: fouten.append(f'{naam}: {rapport["beeldfouten"]} plaatje(s) niet omgezet')
    if rapport['losseTekst']: fouten.append(f'{naam}: {rapport["losseTekst"]} blok(ken) met losse tekst die niet is meegenomen')
    for d in rapport['klein']: meldingen.append(f'{naam}: kleine letter op dia {d}')
    for n, s in enumerate(p.slides, 1):
        if s.shapes.title is None or not s.shapes.title.text_frame.text.strip(): fouten.append(f'{naam}: dia {n} zonder titel')
        for sh in s.shapes:
            if sh.is_placeholder and sh.placeholder_format.type is not None and 'SLIDE_NUMBER' in str(sh.placeholder_format.type): continue
            l, t, w, h = sh.left or 0, sh.top or 0, sh.width or 0, sh.height or 0
            if l < -Emu(9525) or t < -Emu(9525) or l + w > W + Emu(9525) or t + h > H + Emu(9525):
                fouten.append(f'{naam}: dia {n}: "{sh.name}" valt buiten de dia')
            if sh.shape_type is not None and 'PICTURE' in str(sh.shape_type):
                if not (sh._element.xpath('.//p:cNvPr/@descr') or [''])[0].strip(): fouten.append(f'{naam}: dia {n}: plaatje zonder alternatieve tekst')
            if sh.has_text_frame and re.search(r'undefined|NaN|\[object', sh.text_frame.text): fouten.append(f'{naam}: dia {n}: kapotte tekst')
    return len(p.slides)

def teken(pad, naam):
    """Echt tekenen met LibreOffice en per woord kijken of het binnen de dia staat."""
    map_ = pad.parent / (pad.stem + '-beeld'); map_.mkdir(exist_ok=True)
    subprocess.run(['soffice', '--headless', '--convert-to', 'pdf', '--outdir', str(map_), str(pad)], capture_output=True, timeout=900)
    pdf = map_ / (pad.stem + '.pdf')
    if not pdf.exists(): fouten.append(f'{naam}: LibreOffice kon het bestand niet openen'); return
    html = subprocess.run(['pdftotext', '-bbox', str(pdf), '-'], capture_output=True, text=True).stdout
    for n, blok in enumerate(re.findall(r'<page width="([\d.]+)" height="([\d.]+)">(.*?)</page>', html, flags=re.S), 1):
        w, h, inhoud = float(blok[0]), float(blok[1]), blok[2]
        for m in re.finditer(r'<word xMin="([\d.-]+)" yMin="([\d.-]+)" xMax="([\d.-]+)" yMax="([\d.-]+)">(.*?)</word>', inhoud):
            x0, y0, x1, y1 = map(float, m.groups()[:4])
            if x0 < -1 or y0 < -1 or x1 > w + 1 or y1 > h + 1: fouten.append(f'{naam}: dia {n}: "{m.group(5)}" staat buiten de dia (getekend)'); break

with sync_playwright() as pw:
    try: browser = pw.chromium.launch()
    except Exception: browser = pw.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'), args=['--no-sandbox'])
    pagina = browser.new_page(viewport={'width': 1280, 'height': 800})
    pagina.on('pageerror', lambda e: fouten.append('paginafout: ' + str(e)))
    pagina.on('console', lambda m: fouten.append(m.type + ': ' + m.text) if m.type in ('error', 'warning') and 'GL Driver Message' not in m.text else None)  # snelheidsmelding van de testbrowser bij 3D
    pagina.on('response', lambda r: fouten.append(f'{r.status}: {r.url}') if r.status >= 400 else None)
    pagina.on('request', lambda r: fouten.append('extern: ' + r.url) if not r.url.startswith((BASE + '/', 'data:', 'blob:')) else None)
    pagina.goto(BASE + '/presentatielab/index.html')
    alle = pagina.evaluate('PRESENTATIELAB.reeksen.map(r => [r.id, r.niveaus ? r.niveaus.map(n => n[0]) : [""]])')
    geladen = pagina.evaluate('[!!window.PptxGenJS, !!window.PresentatiePptx]')
    assert geladen == [False, False], 'de PowerPoint-code mag pas laden bij een klik'
    for id_, nivs in alle:
        if ids and id_ not in ids: continue
        for niv in nivs:
            r = pagina.evaluate(MAAK, [id_, niv])
            naam = id_ + ('-' + niv if niv else '')
            pad = uit / (naam + '.pptx'); pad.write_bytes(base64.b64decode(r['b64']))
            totaal['bestanden'] += 1; totaal['dias'] += controleer(pad, naam, r['rapport'])
            for k in ('tekst', 'tabel', 'beeld'): totaal[k] += r['rapport'][k]
            if beeld: teken(pad, naam)
    # de knop zelf: klikken geeft een download
    pagina.goto(BASE + '/presentatielab/index.html#' + (ids[0] if ids else alle[0][0])); pagina.reload()
    pagina.locator('details.exportkeuze summary').click()
    with pagina.expect_download(timeout=90000) as dl: pagina.locator('#export-pptx').click()
    assert dl.value.suggested_filename.endswith('.pptx'), dl.value.suggested_filename
    pagina.wait_for_function('document.querySelector("#export-status").textContent.includes("gedownload")')
    browser.close()

for m in meldingen: print('LET OP:', m)
if fouten:
    print('\n'.join('FOUT: ' + f for f in fouten[:80])); print(f'{len(fouten)} fout(en). Bestanden in {uit}')
    sys.exit(1)
print(f'PASS: {totaal["bestanden"]} PowerPoint-bestanden, {totaal["dias"]} dia\'s ({totaal["tekst"]} tekstvakken, {totaal["tabel"]} tabellen, {totaal["beeld"]} plaatjes)'
      + (', elke dia getekend en nagekeken' if beeld else '') + f'. Bestanden in {uit}')
