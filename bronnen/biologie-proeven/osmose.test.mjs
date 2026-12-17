// Tests voor het lab Osmose: model, tekening en Oefenen.
// Draai met: node --test bronnen/biologie-proeven/osmose.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { baden, celToestand, eindVolume, osmoseStap, richting, waterpotentiaal } from '../../site/biologie/osmose/model.mjs';
import { badPaneel, dierGeometrie, membraan, plantGeometrie } from '../../site/biologie/osmose/beeld.mjs';
import { niveaus, voorspelVraag } from '../../site/biologie/osmose/vragen.mjs';
import { trekRonde, getalGoed } from '../../site/aardrijkskunde/oefenmotor.mjs';

const overlapt = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
const kernVak = k => ({ x0: k.cx - k.rx, x1: k.cx + k.rx, y0: k.cy - k.ry, y1: k.cy + k.ry });

test('drie baden: turgor, niets en plasmolyse bij de plantencel; barsten en krimpen bij de dierlijke cel', () => {
  const plant = Object.fromEntries(Object.entries(baden).map(([k, c]) => [k, celToestand(true, eindVolume(true, c))]));
  assert.deepEqual(plant, { zoet: 'turgor', gelijk: 'slap', zout: 'plasmolyse' });
  const dier = Object.fromEntries(Object.entries(baden).map(([k, c]) => [k, celToestand(false, eindVolume(false, c))]));
  assert.deepEqual(dier, { zoet: 'gebarsten', gelijk: 'normaal', zout: 'gekrompen' });
  assert.equal(richting(true, 1, baden.zout), 'uit');
  assert.equal(richting(true, 1, baden.zoet), 'in');
  assert.equal(richting(false, 1, baden.gelijk), 'geen');
});

test('plasmolyse bij hypertoon is zichtbaar: de celinhoud laat ruim los van de celwand', () => {
  for (const c of [450, 500, 600]) {
    const v = eindVolume(true, c);
    assert.equal(celToestand(true, v), 'plasmolyse', `${c} mOsm/L`);
    const g = plantGeometrie(v);
    const wandBreedte = g.binnen.x1 - g.binnen.x0;
    const ruimte = g.inhoud.x0 - g.binnen.x0;
    assert.ok(ruimte / wandBreedte >= 0.15, `ruimte ${ruimte.toFixed(1)} px bij ${c} mOsm/L`);
    assert.ok(g.inhoud.y0 - g.binnen.y0 >= 6, 'ook boven en onder zit ruimte');
  }
  // Bij turgor vult de celinhoud de wand helemaal.
  const turgor = plantGeometrie(eindVolume(true, baden.zoet));
  assert.equal(turgor.inhoud.x0, turgor.binnen.x0);
  assert.ok(turgor.bolling > 0);
});

test('de kern valt nooit onder de waterpijlen en blijft in de cel', () => {
  for (let v = 0.5; v <= 1.15; v += 0.05) {
    const g = plantGeometrie(v);
    const kern = kernVak(g.kern);
    for (const pijl of g.pijlen) assert.ok(!overlapt(kern, pijl), `plant ${v.toFixed(2)}`);
    assert.ok(kern.x0 >= g.inhoud.x0 && kern.x1 <= g.inhoud.x1 && kern.y0 >= g.inhoud.y0 && kern.y1 <= g.inhoud.y1, `kern in celinhoud bij ${v.toFixed(2)}`);
  }
  for (let v = 0.5; v <= 1.5; v += 0.05) {
    const g = dierGeometrie(v);
    for (const pijl of g.pijlen) assert.ok(!overlapt(kernVak(g.kern), pijl), `dier ${v.toFixed(2)}`);
    assert.ok(142 - g.ry > 93 && 142 + g.ry < 191, 'de dierlijke cel blijft tussen de pijlen');
  }
});

test('tekening: pijlen verbergen kan, gebarsten cel heeft geen pijlen', () => {
  assert.doesNotMatch(badPaneel({ plant: true, bad: 600, volume: 1, pijlen: false }), /stroke="#1e526e"/);
  assert.match(badPaneel({ plant: true, bad: 600, volume: 1 }), /stroke="#1e526e"/);
  assert.match(badPaneel({ plant: false, bad: 20, volume: 1.5 }), /gebarsten/);
  assert.doesNotMatch(badPaneel({ plant: false, bad: 20, volume: 1.5 }), /stroke="#1e526e"/);
});

test('waterpotentiaal: gelijk bij evenwicht met turgor, ψs ongeveer −0,73 MPa bij 300 mOsm/L', () => {
  const v = eindVolume(true, 100);
  const psi = waterpotentiaal(true, v, 100);
  assert.ok(Math.abs(psi.binnen - psi.buiten) < 0.01);
  assert.ok(psi.druk > 0);
  assert.ok(Math.abs(waterpotentiaal(false, 1, 300).osmotisch + 0.731) < 0.005);
});

const alleVragen = Object.entries(niveaus).flatMap(([n, { levels }]) => levels.map((l, i) => [`${n}/${i + 1} ${l.title}`, l.vragen()]));

test('elke vraag is na te kijken: één goed antwoord, unieke opties en eigen feedback', () => {
  for (const [naam, pool] of alleVragen) {
    assert.ok(pool.length >= 10, `${naam}: minstens 10 vragen (${pool.length})`);
    const ids = pool.map(q => q.id);
    assert.equal(new Set(ids).size, ids.length, `${naam}: unieke id's`);
    assert.equal(new Set(pool.map(q => q.v + '|' + (q.goed ?? q.antwoord))).size, pool.length, `${naam}: geen dubbele vragen`);
    for (const q of pool) {
      assert.ok(q.v && q.uitleg && q.hint, q.id);
      if (q.soort === 'getal') {
        assert.ok(Number.isFinite(q.antwoord), q.id);
        assert.ok(getalGoed(q.antwoord, q.antwoord, q.marge), q.id);
        for (const [fout] of q.fouten || []) assert.ok(!getalGoed(fout, q.antwoord, q.marge ?? 0.02), `${q.id}: fout ${fout} telt niet als goed`);
      } else {
        const opties = [q.goed, ...q.fout.map(([o]) => o)];
        assert.ok(opties.length >= 2, q.id);
        assert.equal(new Set(opties).size, opties.length, `${q.id}: unieke opties`);
        for (const [o, fb] of q.fout) assert.ok(fb && fb.length > 15, `${q.id}: feedback bij "${o}"`);
        assert.equal(new Set(q.fout.map(([, fb]) => fb)).size >= 1, true);
      }
    }
  }
});

test('voorspelvragen volgen het model; plasmolyse is het goede antwoord bij hypertoon', () => {
  assert.equal(voorspelVraag(true, 'zout').goed, 'De celinhoud krimpt en laat los van de celwand');
  assert.equal(voorspelVraag(true, 'zoet').goed, 'De cel neemt water op en wordt stevig');
  assert.equal(voorspelVraag(false, 'zoet').goed, 'De cel zwelt op en barst');
  assert.equal(voorspelVraag(false, 'zout').goed, 'De cel krimpt en krijgt een rimpelige rand');
  // Het beeld bij de vraag verklapt niets: beginstand, zonder pijlen.
  for (const k of Object.keys(baden)) {
    const q = voorspelVraag(true, k);
    assert.equal(q.beeld.voor[0].volume, 1);
    assert.equal(q.beeld.voor[0].pijlen, false);
  }
  // Afleesvragen: geen badnamen of opgeloste deeltjes in het beeld vóór het antwoord.
  const lees = niveaus.bk.levels[0].vragen().filter(q => q.id.startsWith('welkbad'));
  for (const q of lees) for (const p of q.beeld.voor) {
    assert.match(p.naam, /^Bad [ABC]$/);
    assert.equal(p.deeltjes, false);
  }
});

test('oefenen: nooit twee keer dezelfde vraag na elkaar, ook niet over rondes heen', () => {
  for (const [naam, pool] of alleVragen) {
    let vorige = [], laatste = null;
    for (let r = 0; r < 60; r++) {
      const ronde = trekRonde(pool, 6, vorige, laatste);
      assert.equal(ronde.length, 6, naam);
      assert.notEqual(ronde[0].id, laatste, `${naam}: ronde ${r} begint met de laatste vraag`);
      for (let i = 1; i < ronde.length; i++) assert.notEqual(ronde[i].id, ronde[i - 1].id, naam);
      assert.equal(new Set(ronde.map(q => q.id)).size, 6, `${naam}: geen herhaling binnen een ronde`);
      if (pool.length >= 12) assert.ok(ronde.every(q => !vorige.includes(q.id)), `${naam}: nieuwe ronde geeft andere vragen`);
      vorige = ronde.map(q => q.id);
      laatste = ronde.at(-1).id;
    }
  }
});

test('niveaus: vmbo zonder mOsm of waterpotentiaal, havo/vwo met', () => {
  for (const n of ['bk', 'gt']) {
    const tekst = JSON.stringify(niveaus[n].levels.map(l => l.vragen().map(q => [q.v, q.goed, q.fout, q.uitleg, q.beeld?.metingen])));
    assert.doesNotMatch(tekst, /mOsm|ψ|potentiaal|hypert|hypot|isoto/i, n);
  }
  const hv = JSON.stringify(niveaus.hv.levels.map(l => l.vragen().map(q => q.v)));
  assert.match(hv, /mOsm/);
  assert.match(hv, /ψ/);
});

test('klein concentratieverschil geeft nog netto stroming totdat het volume stilstaat', () => {
  assert.equal(richting(false, 1, 299), 'in');
  assert.ok(osmoseStap(false, 1, 299) > 1);
  for (const plant of [true, false]) {
    for (const bad of [0, 20, 200, 290, 300, 310, 600]) {
      const volume = eindVolume(plant, bad);
      assert.equal(osmoseStap(plant, volume, bad), volume);
      assert.equal(richting(plant, volume, bad), 'geen');
    }
  }
});

test('na barsten toont de membraanweergave geen intact kanaal of osmosepijlen', () => {
  assert.match(membraan(false, 1.5, 0), /gebarsten/);
  assert.doesNotMatch(membraan(false, 1.5, 0), /Membraan met een waterkanaal|stroke="#1e526e"/);
  assert.match(membraan(false, 1.4, 0), /Membraan met een waterkanaal/);
});
