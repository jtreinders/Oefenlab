// Maakt vragen.js voor Deeltjesstorm uit de Oefentoetsen-banken (alleen meerkeuze zonder beeld).
// Gebruik: node vragen-maken.js <pad naar site/toetslab/banken> <uitvoerbestand>
const fs = require('fs'), path = require('path');
const [dir, uit] = process.argv.slice(2);
const WERELD = {
  1: ['water', 'stoffen-en-deeltjes'],
  2: ['zuren-basen'],
  3: ['metalen', 'elektrochemie'],
  4: ['broeikaseffect', 'weer-en-klimaat'],
  5: ['cellen', 'hart-en-bloedvaten', 'ademhaling-en-verbranding'],
  6: ['magnetisme', 'schakelingen'],
  7: ['isotopen', 'atoombouw'],
  8: ['heelal'],
  9: ['zouten']
};
global.window = global;
const banks = {};
global.TOETSLAB = { add: b => { banks[b.id] = b; } };
const nodig = new Set(Object.values(WERELD).flat());
for (const f of fs.readdirSync(dir)) {
  if (!f.endsWith('.vragen.js')) continue;
  const id = f.replace('.vragen.js', '');
  if (!nodig.has(id)) continue;
  try { require(path.resolve(dir, f)); } catch (e) { console.error('overgeslagen:', f, e.message); }
}
const ok = q => q.type === 'mc' && !q.fig && !q.img && !q.svg && !q.beeld && Array.isArray(q.opts) && q.opts.length >= 2 && q.opts.length <= 4 &&
  typeof q.a === 'number' && q.q.length <= 150 && q.opts.every(o => typeof o === 'string' && o.length <= 60) &&
  !/afbeelding|figuur|tabel|grafiek|plaatje|hieronder|hierboven|tekening|foto/i.test(q.q) && !/<|\\\(/.test(q.q + q.opts.join(''));
const uitvoer = {};
for (const w in WERELD) {
  uitvoer[w] = [];
  WERELD[w].forEach(id => {
    const b = Object.values(banks).find(x => x.id === id);
    if (!b) { console.error('bank niet gevonden:', id); return; }
    (b.vragen || []).filter(ok).forEach(q => uitvoer[w].push({ q: q.q, o: q.opts, a: q.a, u: q.uitleg || '', b: b.titel }));
  });
  console.log('wereld', w, uitvoer[w].length, 'vragen');
}
fs.writeFileSync(uit, '/* Gemaakt met hulp/vragen-maken.js uit de Oefentoetsen-banken. Niet met de hand aanpassen. */\nwindow.DS_VRAGEN = ' + JSON.stringify(uitvoer) + ';\n');
