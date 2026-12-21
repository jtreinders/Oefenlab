// Maakt een vragen.js voor een spel in de Speelhal uit Oefentoetsen-banken (alleen meerkeuze zonder beeld, tabel of opmaak).
// Gebruik: node bronnen/speelhal/vragen-maken.js <map met banken> <uitvoerbestand> <VARIABELE> <bank-id> [bank-id …]
// Voorbeeld: node bronnen/speelhal/vragen-maken.js site/toetslab/banken site/speelhal/zoutentetris/vragen.js ZT_VRAGEN zouten
const fs = require('fs'), path = require('path');
const [dir, uit, naam, ...ids] = process.argv.slice(2);
global.window = global;
const banken = [], perBestand = new Map();
// Dezelfde bronbanken moeten vóór deze twee combinaties worden geladen als in Toetslab.
const bronbanken = new Map([
  ['vmbo-scheidingslab', ['stoffen-onderbouw', 'stoffen-en-mengsels']],
  ['stoffenlab', ['stoffen-onderbouw', 'stoffen-en-mengsels']]
]);
global.TOETSLAB = { banken, add: b => { banken.push(b); } };

function laad(id) {
  if (perBestand.has(id)) return perBestand.get(id);
  for (const bron of bronbanken.get(id) || []) laad(bron);
  const eersteIndex = banken.length;
  require(path.resolve(dir, id + '.vragen.js'));
  const bank = banken[eersteIndex];
  if (!bank) throw new Error('Bestand registreert geen vragenbank');
  perBestand.set(id, bank);
  return bank;
}
ids.forEach(id => { try { laad(id); } catch (e) { console.error('overgeslagen:', id, e.message); } });
const ok = q => q.type === 'mc' && !q.fig && !q.img && !q.svg && !q.beeld && !q.ctx && Array.isArray(q.opts) && q.opts.length >= 2 && q.opts.length <= 4 &&
  typeof q.a === 'number' && q.q.length <= 150 && q.opts.every(o => typeof o === 'string' && o.length <= 60) &&
  !/afbeelding|figuur|tabel|grafiek|plaatje|hieronder|hierboven|tekening|foto/i.test(q.q) && !/<|\\\(/.test(q.q + q.opts.join(''));
const lijst = [];
ids.forEach(id => { const b = perBestand.get(id); if (b) (b.vragen || []).filter(ok).forEach(q => lijst.push({ q: q.q, o: q.opts, a: q.a, u: q.uitleg || '' })); });
fs.writeFileSync(uit, `/* Gemaakt met bronnen/speelhal/vragen-maken.js uit de Oefentoetsen-banken (${ids.join(', ')}). Niet met de hand aanpassen. */\nwindow.${naam} = ` + JSON.stringify(lijst) + ';\n');
console.log(lijst.length, 'vragen');
