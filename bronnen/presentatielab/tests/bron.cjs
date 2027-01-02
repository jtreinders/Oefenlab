/* Presentaties die hun leerdoelen, vragen en beelden uit een vragenbank en een lab halen (bank:'…'):
   bestaan alle verwijzingen nog, en past elke vraag bij het leerdoel en het niveau? Zonder browser. */
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), assert = require('node:assert/strict');
const site = path.resolve(__dirname, '../../../site'), map = path.join(site, 'presentatielab');
const index = fs.readFileSync(path.join(map, 'index.html'), 'utf8');

function laad(bestand, naam, eerst = []) {
  const uit = [], ctx = { console, [naam]: { banken: uit, add: x => uit.push(x) } };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const b of [...eerst, bestand]) vm.runInContext(fs.readFileSync(b, 'utf8'), ctx, { filename: b });
  return uit;
}
const bankpad = b => path.join(site, 'toetslab/banken', b + '.vragen.js');
let n = 0, vragen = 0, beelden = 0, fotos = 0;
for (const naam of fs.readdirSync(path.join(map, 'dias')).filter(f => f.endsWith('.dias.js'))) {
  if (!/\bbank\s*:/.test(fs.readFileSync(path.join(map, 'dias', naam), 'utf8'))) continue;
  for (const r of laad(path.join(map, 'dias', naam), 'PRESENTATIELAB').filter(r => r.bank)) {
    n++;
    assert(index.includes(`dias/${naam}`), naam + ' staat niet in index.html');
    const bank = laad(bankpad(r.bankBestand || r.bank), 'TOETSLAB', (r.bankVoor || []).map(bankpad)).find(b => b.id === r.bank);
    assert(bank, r.id + ': vragenbank ' + r.bank + ' niet gevonden');
    for (const l of r.leerdoelen) {
      assert(bank.leerdoelen.some(x => x.id === l.id), `${r.id}: leerdoel ${l.id} staat niet in de bank`);
      for (const [niv, , bn] of r.niveaus || [['']]) if (!(l.alleen && !l.alleen.includes(niv)) && bank.vragen.some(v => v.ld === l.id && (!v.niv || v.niv.includes(bn)))) assert(r.dias.some(d => d.ld === l.id && (!d.lv || d.lv.indexOf(niv) >= 0)), `${r.id}: geen dia bij ${l.id} op niveau ${niv}`);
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
      if (d.foto) {
        fotos++;
        assert(fs.existsSync(path.resolve(map, d.foto.src)), `${waar}: foto ${d.foto.src} bestaat niet`);
        assert(d.foto.alt && /(CC|publiek domein|geen bekende beperkingen|vrij te gebruiken|afbeeldingenbank van Oefenlab)/.test(d.foto.bron || ''), waar + ': beschrijving of bron van de foto ontbreekt');
      }
      if (d.beeld) {
        beelden++;
        /* de stappen en de extra animaties staan in de html of in een js-bestand van het lab */
        const pad = path.resolve(map, d.beeld.lab), los = path.basename(pad) !== 'index.html';
        const dir = path.dirname(pad);
        const bestanden = fs.readdirSync(dir).filter(f => (los ? f.startsWith(path.basename(pad, '.html')) : true) && /\.(html|js)$/.test(f)).map(f => path.join(dir, f));
        /* een losse pagina: ook de js-bestanden die de pagina zelf laadt */
        if (los) for (const f of bestanden) for (const m of fs.readFileSync(f, 'utf8').matchAll(/['"]((?:\.\.?\/)*(?:[\w-]+\/)*[\w-]+\.js)(?:\?[^'"]*)?['"]/g)) {
          const g = path.join(path.dirname(f), m[1]);
          if (!bestanden.includes(g) && fs.existsSync(g)) bestanden.push(g);
        }
        const lab = bestanden.map(f => fs.readFileSync(f, 'utf8')).join('\n');
        assert(fs.existsSync(pad), `${waar}: lab ${d.beeld.lab} bestaat niet`);
        const staat = id => new RegExp(`['"\`]${id}['"\`]|(^|[\\s{,])${id}\\s*:`, 'm').test(lab);
        assert(staat(d.beeld.stap), `${waar}: stap ${d.beeld.stap} staat niet in het lab`);
        if (d.beeld.hulp) assert(staat(d.beeld.hulp), `${waar}: animatie ${d.beeld.hulp} staat niet in het lab`);
        assert(d.beeld.alt, waar + ': beschrijving van het beeld ontbreekt');
      }
    }
  }
}
assert(n > 0, 'geen presentatie met een bank gevonden');
console.log(`PASS: ${n} presentatie(s) uit een lab en vragenbank: ${vragen} vragen en ${beelden} beelden en ${fotos} foto's gevonden.`);
