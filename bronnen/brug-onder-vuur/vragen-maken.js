// Maakt vragen.js voor Brug onder vuur (Speelhal) uit de Oefentoetsen-banken over constructies en krachten.
// Alleen meerkeuze zonder beeld, tabel of opmaak. Gebruik:
//   node bronnen/brug-onder-vuur/vragen-maken.js site/toetslab/banken site/speelhal/brug-onder-vuur/vragen.js
const fs = require('fs'), path = require('path');
const [dir, uit] = process.argv.slice(2);
const BANKEN = ['constructies', 'krachten', 'materiaaleigenschappen'];
global.window = global;
const banks = {};
global.TOETSLAB = { add: b => { banks[b.id] = b; } };
BANKEN.forEach(id => { try { require(path.resolve(dir, id + '.vragen.js')); } catch (e) { console.error('overgeslagen:', id, e.message); } });
const ok = q => q.type === 'mc' && !q.fig && !q.img && !q.svg && !q.beeld && !q.ctx && Array.isArray(q.opts) && q.opts.length >= 2 && q.opts.length <= 4 &&
  typeof q.a === 'number' && q.q.length <= 150 && q.opts.every(o => typeof o === 'string' && o.length <= 60) &&
  !/afbeelding|figuur|tabel|grafiek|plaatje|hieronder|hierboven|tekening|foto/i.test(q.q) && !/<|\\\(/.test(q.q + q.opts.join(''));
const lijst = [];
BANKEN.forEach(id => { const b = banks[id]; if (b) (b.vragen || []).filter(ok).forEach(q => lijst.push({ q: q.q, o: q.opts, a: q.a, u: q.uitleg || '' })); });
fs.writeFileSync(uit, '/* Gemaakt met bronnen/brug-onder-vuur/vragen-maken.js uit de Oefentoetsen-banken. Niet met de hand aanpassen. */\nwindow.BR_VRAGEN = ' + JSON.stringify(lijst) + ';\n');
console.log(lijst.length, 'vragen');
