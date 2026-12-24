/* Contractcontrole van de PowerPoint-download (#2084), zonder browser:
   knop en status op het keuzescherm, code en bibliotheek lokaal en pas geladen bij een klik,
   licentie aanwezig, niets van buiten, en de opschoonstap voor alinea's werkt.
   De echte omzetting test je met pptx-browser.py (vraagt een browser). */
const fs = require('node:fs'), assert = require('node:assert/strict'), path = require('node:path');
const root = path.resolve(__dirname, '../../..'), map = path.join(root, 'site/presentatielab');
const index = fs.readFileSync(path.join(map, 'index.html'), 'utf8');
const code = fs.readFileSync(path.join(map, 'pptx.js'), 'utf8');

assert(index.includes('id="export-pptx"') && index.includes('Download dia’s als PowerPoint'), 'knop voor PowerPoint ontbreekt');
assert(index.includes('id="export"') && index.includes('Download dia’s als HTML'), 'de HTML-download moet blijven');
assert(/id="export-status"[^>]*role="status"/.test(index), 'zichtbare statusregel ontbreekt');
assert(!/<script[^>]+src="(pptx\.js|lib\/)/.test(index), 'pptx.js en de bibliotheek mogen pas laden bij een klik');
assert(index.includes("s.src = 'pptx.js'"), 'index.html laadt pptx.js niet bij een klik');

const lib = code.match(/const LIB = '([^']+)'/);
assert(lib && !/^(https?:)?\/\//.test(lib[1]) && !lib[1].startsWith('/'), 'de bibliotheek moet een relatief, lokaal pad hebben');
assert(fs.statSync(path.join(map, lib[1])).size > 100000, 'bibliotheek ontbreekt');
const licentie = fs.readFileSync(path.join(map, 'lib/pptxgenjs-LICENSE.txt'), 'utf8');
assert(/MIT License/.test(licentie) && /Brent Ely/.test(licentie) && /JSZip/.test(licentie), 'licentie van PptxGenJS en JSZip ontbreekt');
assert(fs.readFileSync(path.join(map, lib[1]), 'utf8').startsWith('/* PptxGenJS 4.0.1'), 'onverwachte versie van PptxGenJS');

const adressen = [...code.matchAll(/https?:\/\/[^\s'"`)]+/g)].map(m => m[0]);
assert(adressen.every(a => a.startsWith('https://jtreinders.nl/') || a.startsWith('http://www.w3.org/')), 'vreemd adres in pptx.js: ' + adressen.join(' '));
assert(!/\b(XMLHttpRequest|sendBeacon|localStorage|WebSocket)\b/.test(code), 'pptx.js mag niets versturen of opslaan');
assert.equal((code.match(/\bfetch\(/g) || []).length, 1, 'fetch alleen voor een lokaal plaatje in een tekening');

/* de opschoonstap: alinea-eigenschappen alleen aan het begin van een alinea */
const regex = code.match(/const schoon = xml\.replace\((\/.+\/g), '\$1'\);/);
assert(regex, 'opschoonstap niet gevonden');
const schoon = xml => xml.replace(eval(regex[1]), '$1');
const voor = '<a:p><a:pPr marL="1"><a:buChar char="x"/></a:pPr><a:r><a:t>a</a:t></a:r><a:pPr indent="0"><a:buNone/></a:pPr><a:r><a:t>b</a:t></a:r><a:br/><a:pPr/><a:r><a:t>c</a:t></a:r></a:p><a:p><a:pPr algn="l"/><a:r><a:t>d</a:t></a:r></a:p>';
assert.equal(schoon(voor), '<a:p><a:pPr marL="1"><a:buChar char="x"/></a:pPr><a:r><a:t>a</a:t></a:r><a:r><a:t>b</a:t></a:r><a:br/><a:r><a:t>c</a:t></a:r></a:p><a:p><a:pPr algn="l"/><a:r><a:t>d</a:t></a:r></a:p>');

for (const vorm of ['tekst', 'regel', 'punten', 'som', 'tabel', 'grafiek', 'figuur', 'live', 'vraag', 'klasvraag', 'stap'])
  assert(fs.readFileSync(path.join(map, 'dias/LEESMIJ.txt'), 'utf8').split('als PowerPoint worden gedownload')[1].includes(vorm), 'LEESMIJ zegt niet hoe "' + vorm + '" in PowerPoint komt');
console.log('PASS: PowerPoint-download: knop, lokaal en pas bij een klik geladen, licentie, niets van buiten, opschoonstap.');
