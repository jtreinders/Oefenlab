// Test voor Schakelpuzzel (site/speelhal/schakelpuzzel/model.js).
// 1. Natuurkunde: serie, parallel, kapot lampje, kortsluiting en logische poorten kloppen.
// 2. Elke kamer: de oplossing in model.js speelt af tot door de deur, en par = de kortste oplossing (breedte-eerst zoeken).
// Gebruik: node bronnen/schakelpuzzel/test.js   (met --zoek: druk de kortste oplossing per kamer af)
const path = require('path'), assert = require('assert');
const M = require(path.resolve(__dirname, '../../site/speelhal/schakelpuzzel/model.js'));
let fouten = 0;
const ok = (v, t) => { if (v) console.log('  ✓ ' + t); else { console.log('  ✗ ' + t); fouten++; } };

/* ---------- 1. natuurkunde met losse proefkringen ---------- */
const kring = (kaart, extra) => { const st = M.laad(Object.assign({ kaart, los: [] }, extra || {})); return st; };
const lampen = st => st.comps.filter(c => c.t === 'lamp');
console.log('Natuurkunde');
{ const st = kring(['#######', '#┌-B-┐#', '#|...x#', '#└---┘#', '#######']);
  ok(Math.abs(lampen(st)[0].I - 1) < 0.05 && st.open, 'één lampje in een gesloten kring brandt fel'); }
{ const st = kring(['#######', '#┌-B-┐#', '#|...x#', '#└-.-┘#', '#######']);
  ok(lampen(st)[0].I === 0 && !st.open, 'open kring: geen stroom'); }
{ const st = kring(['#######', '#┌-B-┐#', '#|...x#', '#└-L-┘#', '#######']);
  const [a, b] = lampen(st); ok(Math.abs(a.I - 0.5) < 0.02 && Math.abs(b.I - 0.5) < 0.02, 'twee lampjes in serie: elk de halve stroom (zwakker)'); }
{ const st = kring(['#######', '#┌-B-┐#', '#|...x#', '#└-K-┘#', '#######']);
  ok(lampen(st).every(l => l.I === 0), 'serie met kapot lampje: alles uit'); }
{ const st = kring(['########', '#┌-B--┐#', '#├-X--┤#', '#└-L--┘#', '########']);
  ok(lampen(st).every(l => l.I > 0.9), 'twee lampjes parallel: allebei fel'); }
{ const st = kring(['########', '#┌-B--┐#', '#├-X--┤#', '#└-K--┘#', '########']);
  const x = lampen(st).find(l => l.doel); ok(x.I > 0.9, 'parallel met kapot lampje: de andere tak blijft branden'); }
{ const st = kring(['########', '#┌-B--┐#', '#├-X--┤#', '#└-S--┘#', '########']);
  ok(lampen(st)[0].I > 0.9 && !st.kort, 'parallel met open schakelaar: geen kortsluiting');
  st.comps.find(c => c.t === 'sch').dicht = true; M.reken(st);
  ok(st.kort && !st.open, 'draad van + naar − zonder lampje (schakelaar dicht): kortsluiting'); }
{ const st = kring(['#######', '#┌-B-┐#', '#|...x#', '#└-T-┘#', '#######']);
  ok(st.open && !st.kort, 'gesloten schakelaar in serie: lampje brandt'); }
{ const st = kring(['########', '#┌-B-┐.#', '#|...├┐#', '#|...x|#', '#|...├┘#', '#└-L-┘.#', '########']);
  const x = lampen(st).find(l => l.doel); ok(x.I < 0.01 && st.stroom > 0.9 && !st.kort, 'kortgesloten lampje (draad parallel) brandt niet'); }
{ // stroomrichting: uit + naar buiten
  const st = kring(['#######', '#┌-B-┐#', '#|...x#', '#└---┘#', '#######']);
  const bat = st.comps.find(c => c.t === 'bat'), rechts = M.op(st, bat.x + 1, bat.y);
  ok(bat.flow.E > 0.9 && rechts.flow.W < -0.9, 'stroom loopt buiten de batterij van + naar −'); }
console.log('Logica');
{   const st = M.laad({ logica: true, tabel: (a, b) => a && b, kaart: ['#######', '#1┐...#', '#.E-X.#', '#2┘...#', '#######'], los: [] });
  ok(st.open && st.tabel.length === 4, 'EN-poort: waarheidstabel klopt');
  const st2 = M.laad({ logica: true, tabel: (a, b) => a && b, kaart: ['#######', '#1┐...#', '#.O-X.#', '#2┘...#', '#######'], los: [] });
  ok(!st2.open && st2.tabel.filter(r => r.wil !== r.is).length === 2, 'OF-poort past niet bij EN (twee rijen fout)');
  const st3 = M.laad({ logica: true, tabel: a => !a, kaart: ['#######', '#1NX..#', '#######'], los: [] });
  ok(st3.open, 'NIET-poort draait om'); }

/* ---------- 2. kamers ---------- */
function zoek(k) {
  const st = M.laad(k), sleutel = s => JSON.stringify(M.foto(s).filter((_, i) => i !== 2));
  const start = M.foto(st), gezien = new Set([sleutel(st)]);
  let rij = [[start, '']];
  while (rij.length) {
    const volgende = [];
    for (const [f, pad] of rij) {
      for (const ch of 'URDL') {
        M.herstel(st, f);
        const r = M.stap(st, M.PIJL[ch]);
        if (r.actie === 'uit') return pad + ch;
        if (['muur', 'vast', 'klem', 'dicht'].includes(r.actie)) continue;
        if (st.kort) continue;
        if (k.logica && r.actie === 'schakel') continue;   // de tabel test alle standen al               // kortsluiting: dat spoor telt niet
        const s = sleutel(st); if (gezien.has(s)) continue; gezien.add(s);
        volgende.push([M.foto(st), pad + ch]);
      }
    }
    rij = volgende;
    if (gezien.size > 2000000) return null;
  }
  return null;
}
console.log('Kamers');
for (const k of M.KAMERS) {
  const kort = zoek(k);
  if (process.argv.includes('--zoek')) console.log('   ', k.id, kort, kort && kort.length);
  ok(kort, `${k.id} ${k.naam}: oplosbaar`);
  const st0 = M.laad(k);
  ok(!st0.open, `${k.id}: deur is bij de start dicht`);
  if (k.oplossing) {
    const r = M.speelAf(k, k.oplossing);
    ok(r.gehaald, `${k.id}: oplossing in model.js (${k.oplossing.length} zetten) loopt door de deur`);
    ok(kort && k.par === kort.length && k.oplossing.length === k.par, `${k.id}: par ${k.par} = kortste oplossing ${kort && kort.length}`);
  } else ok(false, `${k.id}: mist oplossing`);
}
console.log(fouten ? `\n${fouten} fout(en)` : '\nAlles goed');
process.exit(fouten ? 1 : 0);
