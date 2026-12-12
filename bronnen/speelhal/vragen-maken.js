// Maakt een vragen.js voor een spel in de Speelhal uit Oefentoetsen-banken (alleen meerkeuze zonder beeld, tabel of opmaak).
// Gebruik: node bronnen/speelhal/vragen-maken.js <map met banken> <uitvoerbestand> <VARIABELE> <bank-id> [bank-id …]
// Voorbeeld: node bronnen/speelhal/vragen-maken.js site/toetslab/banken site/speelhal/zoutentetris/vragen.js ZT_VRAGEN zouten
const fs = require('fs'), path = require('path');
const [dir, uit, naam, ...ids] = process.argv.slice(2);
global.window = global;
const banks = {};
global.TOETSLAB = { add: b => { banks[b.id] = b; } };
ids.forEach(id => { try { require(path.resolve(dir, id + '.vragen.js')); } catch (e) { console.error('overgeslagen:', id, e.message); } });
const ok = q => q.type === 'mc' && !q.fig && !q.img && !q.svg && !q.beeld && !q.ctx && Array.isArray(q.opts) && q.opts.length >= 2 && q.opts.length <= 4 &&
  typeof q.a === 'number' && q.q.length <= 150 && q.opts.every(o => typeof o === 'string' && o.length <= 60) &&
  !/afbeelding|figuur|tabel|grafiek|plaatje|hieronder|hierboven|tekening|foto/i.test(q.q) && !/<|\\\(/.test(q.q + q.opts.join(''));
const lijst = [];
ids.forEach(id => { const b = banks[id]; if (b) (b.vragen || []).filter(ok).forEach(q => lijst.push({ q: q.q, o: q.opts, a: q.a, u: q.uitleg || '' })); });
fs.writeFileSync(uit, `/* Gemaakt met bronnen/speelhal/vragen-maken.js uit de Oefentoetsen-banken (${ids.join(', ')}). Niet met de hand aanpassen. */\nwindow.${naam} = ` + JSON.stringify(lijst) + ';\n');
console.log(lijst.length, 'vragen');
