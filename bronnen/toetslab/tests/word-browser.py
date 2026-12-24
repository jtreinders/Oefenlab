#!/usr/bin/env python3
"""Maakt in Chromium van elke bank, op elk niveau, een Word-toets met alle vragen en antwoorden.
Controleert: geldig docx-bestand, geen kapotte tekst, elke afbeelding omgezet, niets van buiten geladen.
Duurt ongeveer een halve minuut. Handmatig: python3 bronnen/toetslab/tests/word-browser.py"""
import base64, functools, http.server, io, re, threading, zipfile
from pathlib import Path
from xml.dom import minidom
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[3]
MAAK = '''async ([id, niv]) => {
  const b = TOETSLAB.banken.find(b => b.id === id);
  const st = {niv, n: 0, soort: 'alle', mode: 'oefen', lds: b.leerdoelen.map(l => l.id), jaar: 0, moeilijkheid: 0};
  const w = await maakWord(b, st, true), buf = new Uint8Array(await w.blob.arrayBuffer());
  let s = ''; for (let i = 0; i < buf.length; i += 30000) s += String.fromCharCode(...buf.subarray(i, i + 30000));
  return [w.beeldfouten, btoa(s)];
}'''

class Stil(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_): pass

def main():
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Stil, directory=str(ROOT / 'site')))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    basis = f'http://127.0.0.1:{server.server_port}'
    fouten = []
    with sync_playwright() as p:
        browser = p.chromium.launch(); pagina = browser.new_page()
        pagina.on('pageerror', lambda e: fouten.append(str(e)))
        pagina.on('request', lambda r: None if r.url.startswith((basis, 'data:', 'blob:')) else fouten.append('van buiten: ' + r.url))
        pagina.goto(basis + '/toetslab/toetslab.html')
        toetsen = pagina.evaluate('TOETSLAB.banken.flatMap(b => b.niveaus.map(n => [b.id, n]))')
        assert toetsen
        for bank, niveau in toetsen:
            beeldfouten, data = pagina.evaluate(MAAK, [bank, niveau])
            xml = zipfile.ZipFile(io.BytesIO(base64.b64decode(data))).read('word/document.xml').decode()
            minidom.parseString(xml)
            tekst = re.sub(r'<[^>]+>', '', xml.replace('</w:p>', '\n'))
            for teken in ('undefined', '[object', '= NaN', 'NaN '):
                if teken in tekst: fouten.append(f'{bank} {niveau}: "{teken}" in de tekst')
            if beeldfouten: fouten.append(f'{bank} {niveau}: {beeldfouten} afbeelding(en) niet omgezet')
        pagina.goto(basis + '/toetslab/toetslab.html?toets=zouten')
        with pagina.expect_download() as d: pagina.locator('#word').click()
        assert d.value.suggested_filename == 'Oefentoets Zouten TL.docx', d.value.suggested_filename
        browser.close()
    server.shutdown()
    print('\n'.join(fouten) or f'OK: {len(toetsen)} Word-toetsen gemaakt.')
    return bool(fouten)

if __name__ == '__main__': raise SystemExit(main())
