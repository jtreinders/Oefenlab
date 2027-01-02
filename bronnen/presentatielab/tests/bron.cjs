/* Presentaties die hun leerdoelen, vragen en beelden uit een vragenbank en een lab halen (bank:'…'):
   bestaan alle verwijzingen nog, en past elke vraag bij het leerdoel en het niveau? Zonder browser. */
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), assert = require('node:assert/strict');
const site = path.resolve(__dirname, '../../../site'), map = path.join(site, 'presentatielab');
const index = fs.readFileSync(path.join(map, 'index.html'), 'utf8');

function laad(bestand, naam) {
  const uit = [], ctx = { console, [naam]: { add: x => uit.push(x) } };
  ctx.window = ctx;
  vm.runInNewContext(fs.readFileSync(bestand, 'utf8'), ctx, { filename: bestand });
  return uit;
}
let n = 0, vragen = 0, beelden = 0;
for (const naam of fs.readdirSync(path.join(map, 'dias')).filter(f => f.endsWith('.dias.js'))) {
  if (!/\bbank\s*:/.test(fs.readFileSync(path.join(map, 'dias', naam), 'utf8'))) continue;
  for (const r of laad(path.join(map, 'dias', naam), 'PRESENTATIELAB').filter(r => r.bank)) {
    n++;
    assert(index.includes(`dias/${naam}`), naam + ' staat niet in index.html');
    const bank = laad(path.join(site, 'toetslab/banken', r.bank + '.vragen.js'), 'TOETSLAB').find(b => b.id === r.bank);
    assert(bank, r.id + ': vragenbank ' + r.bank + ' niet gevonden');
    for (const l of r.leerdoelen) {
      assert(bank.leerdoelen.some(x => x.id === l.id), `${r.id}: leerdoel ${l.id} staat niet in de bank`);
      for (const [niv] of r.niveaus || [['']]) assert(r.dias.some(d => d.ld === l.id && (!d.lv || d.lv.indexOf(niv) >= 0)), `${r.id}: geen dia bij ${l.id} op niveau ${niv}`);
    }
    for (const d of r.dias) {
      const waar = `${r.id}, dia "${d.titel || d.bankvraag}"`;
      assert(r.leerdoelen.some(l => l.id === d.ld), waar + ': onbekend leerdoel ' + d.ld);
      assert(d.titel || d.bankvraag, waar + ': geen titel');
      if (d.bankvraag) {
        vragen++;
        const q = bank.vragen.find(q => q.id === d.bankvraag);
        assert(q, waar + ': vraag bestaat niet');
        assert.equal(q.ld, d.ld, waar + ': vraag hoort bij een ander leerdoel');
        assert(['mc', 'getal', 'jo'].includes(q.type), waar + ': soort ' + q.type + ' kan niet op een dia');
        assert(!q.fig && !q.ctx, waar + ': een vraag met een figuur of inleiding kan nog niet op een dia');
        for (const [niv, , code] of r.niveaus || []) if (!d.lv || d.lv.indexOf(niv) >= 0) assert(!q.niv || q.niv.includes(code), `${waar}: vraag is er niet op niveau ${niv}`);
      }
      if (d.beeld) {
        beelden++;
        const lab = fs.readFileSync(path.resolve(map, d.beeld.lab), 'utf8');
        assert(new RegExp(`\\bid:\\s*'${d.beeld.stap}'`).test(lab), `${waar}: stap ${d.beeld.stap} staat niet in het lab`);
        assert(d.beeld.alt, waar + ': beschrijving van het beeld ontbreekt');
      }
    }
  }
}
assert(n > 0, 'geen presentatie met een bank gevonden');
console.log(`PASS: ${n} presentatie(s) uit een lab en vragenbank: ${vragen} vragen en ${beelden} beelden gevonden.`);
