// Maakt vragen.js voor Doorgeslikt (Speelhal) uit de Oefentoetsen-bank Voeding en vertering.
// Alleen meerkeuze zonder beeld, tabel of opmaak. Gebruik:
//   node bronnen/doorgeslikt/vragen-maken.js site/toetslab/banken site/speelhal/doorgeslikt/vragen.js
const fs = require('fs'), path = require('path');
const [dir, uit] = process.argv.slice(2);
global.window = global;
let bank = null;
global.TOETSLAB = { add: b => { if (b.id === 'voeding-en-vertering') bank = b; } };
require(path.resolve(dir, 'voeding-en-vertering.vragen.js'));
if (!bank) { console.error('bank voeding-en-vertering niet gevonden'); process.exit(1); }
const ok = q => q.type === 'mc' && !q.fig && !q.img && !q.svg && !q.beeld && !q.ctx && Array.isArray(q.opts) && q.opts.length >= 2 && q.opts.length <= 4 &&
  typeof q.a === 'number' && q.q.length <= 150 && q.opts.every(o => typeof o === 'string' && o.length <= 60) &&
  !/afbeelding|figuur|tabel|grafiek|plaatje|hieronder|hierboven|tekening|foto/i.test(q.q) && !/<|\\\(/.test(q.q + q.opts.join(''));
const lijst = (bank.vragen || []).filter(ok).map(q => ({ q: q.q, o: q.opts, a: q.a, u: q.uitleg || '' }));
fs.writeFileSync(uit, '/* Gemaakt met bronnen/doorgeslikt/vragen-maken.js uit de Oefentoetsen-bank Voeding en vertering. Niet met de hand aanpassen. */\nwindow.DG_VRAGEN = ' + JSON.stringify(lijst) + ';\n');
console.log(lijst.length, 'vragen');
