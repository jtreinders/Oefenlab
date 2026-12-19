// Maakt site/speelhal/outlabrun/vragen.js uit de Oefentoetsen-banken.
// Alleen meerkeuze zonder beeld, met korte antwoorden (die moeten op een verkeersbord passen).
// Gebruik: node bronnen/outlabrun/vragen-maken.js site/toetslab/banken site/speelhal/outlabrun/vragen.js
const fs = require('fs'), path = require('path');
const [dir, uit] = process.argv.slice(2);
const ETAPPE = {
  1: ['stoffen-onderbouw', 'stoffen-en-deeltjes', 'nask-start'],
  2: ['water', 'water-3tl'], 3: ['stoffen-en-mengsels'],
  4: ['periodiek-systeem', 'atoombouw'], 5: ['ademhaling-en-verbranding'], 6: ['zuren-basen', 'zuren-basen-vwo'],
  7: ['constructies', 'bewegingen'], 8: ['geluid'], 9: ['metalen', 'elektrochemie'], 10: ['schakelingen', 'logische-schakelingen'],
  11: ['magnetisme', 'elektromotoren'], 12: ['broeikaseffect', 'stoom-en-warmte'], 13: ['zouten', 'reactielab'],
  14: ['radioactief-verval', 'kernsplijting', 'isotopen'], 15: ['heelal']
};
global.window = global;
const banks = {};
const noop = () => [];
global.TOETSLAB = new Proxy({ add: b => { banks[b.id] = b; } }, { get: (t, k) => (k in t ? t[k] : noop) });
const nodig = new Set(Object.values(ETAPPE).flat());
for (const f of fs.readdirSync(dir)) {
  const id = f.replace('.vragen.js', '');
  if (f.endsWith('.vragen.js') && nodig.has(id)) { try { require(path.resolve(dir, f)); } catch (e) { console.error('overgeslagen:', f, e.message); } }
}
const kort = o => typeof o === 'string' && o.length <= 34 && !/<|\\\(/.test(o);
const ok = q => q.type === 'mc' && !q.fig && !q.img && !q.svg && !q.beeld && Array.isArray(q.opts) && q.opts.length >= 3 &&
  typeof q.a === 'number' && q.q.length <= 140 && q.opts.every(kort) &&
  !/afbeelding|figuur|tabel|grafiek|plaatje|hieronder|hierboven|tekening|foto|<|\\\(/i.test(q.q);
const out = {};
for (const e in ETAPPE) {
  out[e] = [];
  ETAPPE[e].forEach(id => {
    const b = banks[id]; if (!b) { console.error('bank niet gevonden:', id); return; }
    (b.vragen || []).filter(ok).forEach(q => out[e].push({ q: q.q, o: q.opts, a: q.a, u: q.uitleg || '' }));
  });
  console.log('etappe', e, out[e].length);
}
fs.writeFileSync(uit, '/* Gemaakt met bronnen/outlabrun/vragen-maken.js uit de Oefentoetsen-banken. Niet met de hand aanpassen. */\nwindow.OLR_VRAGEN = ' + JSON.stringify(out) + ';\n');
