/* Controle van de wiskundebanken met families (#749, #752, #758):
   unieke id's, geldige leerdoelen en RTTI, juiste antwoordindexen, eindige getallen,
   en per familie meerdere verschillende versies. Draai: node bronnen/toetslab/tests/wiskunde-banken.cjs */
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict'), path = require('node:path');
const root = path.resolve(__dirname, '../../..');
const ids = ['parabolen','pythagoras','goniometrie','gelijkvormigheid','herleiden','ongelijkheden','lijnen','groei','verbanden','statistiek','procenten','kans','kwadratische-vergelijkingen','ruimtemeetkunde','eenheden','oppervlakte','imaginaire-getallen','complexe-getallen','poolvorm-euler','complexe-vergelijkingen',
  // Eén bestand per lab: bank_<naam>.py
  ...fs.readdirSync(path.join(root, 'bronnen/toetslab/wiskunde')).filter(f => /^bank_.*\.py$/.test(f)).map(f => fs.readFileSync(path.join(root, 'bronnen/toetslab/wiskunde', f), 'utf8').match(/bid='([^']+)'/)[1])];
let totaal = 0, fams = 0;
for (const id of ids) {
  let b; vm.runInNewContext(fs.readFileSync(path.join(root, 'bronnen/toetslab/src/banken', id + '.vragen.js'), 'utf8'), {TOETSLAB:{add:x=>b=x}});
  assert.equal(b.id, id);
  assert.equal(new Set(b.vragen.map(q=>q.id)).size, b.vragen.length, id + ': dubbele id');
  const lds = new Set(b.leerdoelen.map(l=>l.id));
  for (const q of b.vragen) {
    assert(lds.has(q.ld), q.id + ': leerdoel');
    assert(['R','T1','T2','I'].includes(q.rtti), q.id + ': RTTI');
    assert(q.uitleg && !/NaN|undefined|Infinity|None/.test(JSON.stringify(q)), q.id + ': tekst');
    if (q.type === 'mc') { assert(q.a >= 0 && q.a < q.opts.length, q.id + ': antwoord'); assert.equal(new Set(q.opts).size, q.opts.length, q.id + ': dubbele optie'); }
    if (q.type === 'getal') { assert(Number.isFinite(q.a), q.id + ': getal');
      for (const [w] of q.fouten || []) assert(Math.abs(w - q.a) > (q.tol ?? 0.05), q.id + ': foutmelding gelijk aan het antwoord'); }
    if (q.type === 'jo') assert(q.rij.length >= 2, q.id + ': rijen');
  }
  for (const l of lds) assert(b.vragen.some(q=>q.ld===l), id + '/' + l + ': geen vraag');
  const per = {};
  for (const q of b.vragen) (per[q.familie || q.id] ||= []).push(q);
  for (const [f, vs] of Object.entries(per)) {
    if (vs.length > 1) {
      assert(vs.every(v=>v.ld===vs[0].ld && v.type===vs[0].type), f + ': versies verschillen in leerdoel of soort');
      assert.equal(new Set(vs.map(v=>v.q + JSON.stringify(v.opts || v.rij || ''))).size, vs.length, f + ': gelijke versies');
    }
  }
  // Losse vragen (bij1, bij2, ...) zijn bewust één keer geschreven; de gemaakte families hebben versies.
  const gemaakt = Object.values(per).filter(v=>!/^bij\d/.test(v[0].id));
  assert(gemaakt.filter(v=>v.length >= 3).length >= gemaakt.length - 1, id + ': te weinig families met versies');
  totaal += b.vragen.length; fams += Object.keys(per).length;
}
console.log(`PASS: ${ids.length} wiskundebanken, ${fams} families, ${totaal} vragen.`);
