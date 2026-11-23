import assert from 'node:assert/strict';
import { test } from 'node:test';
import { kandidaten } from '../index.mjs';
import { beoordeel } from '../opgave.mjs';
import { wijzerpunt, wijzertekst } from '../beeld.mjs';
import { minuten, orakel } from './orakel.mjs';

const seeds = [0, 1, 2, 42, 0xffffffff, ...Array.from({length: 24}, (_, i) => Math.imul(2654435761, i + 1) >>> 0)];

for (const maker of kandidaten) {
  for (const variant of maker.vormen) {
    for (let tier = 1; tier <= 5; tier++) {
      test(`${maker.id} · tier ${tier} · ${variant}`, () => {
        for (const seed of seeds) {
          const model = maker.generate(tier, variant, seed);
          assert.deepEqual(model, maker.generate(tier, variant, seed));
          const vraag = JSON.parse(JSON.stringify(model.vraag));
          assert.equal(vraag.id, maker.id);
          assert.equal(vraag.variant, variant);
          assert.equal(vraag.tier, tier);
          assert.equal(model.hints.length, 3);
          assert.equal(new Set(model.hints).size, 3);
          assert.ok(model.hints.every(hint => typeof hint === 'string' && hint.length > 15));
          assert.ok(!JSON.stringify(vraag).match(/"oplossingen"|"fouten"|"hints"|"uitleg"|"signalen"/));
          const juist = orakel(vraag);
          assert.ok(juist.length > 0);
          assert.deepEqual(model.oplossingen, juist);
          for (const antwoord of juist) {
            assert.equal(beoordeel(model, antwoord).correct, true);
            assert.equal(beoordeel(model, {...antwoord, verborgen: 'extra'}).correct, false);
            for (const veld of vraag.velden) {
              assert.ok(beoordeel(model, {...antwoord, [veld.id]: '???'}).feedback[veld.id]);
              assert.equal(beoordeel(model, {...antwoord, [veld.id]: []}).correct, false);
            }
          }
          assert.equal(beoordeel(model, null).correct, false);
        }
      });
    }
  }
}

test('00:00 en 12:00 gebruiken dezelfde wijzerstand en verschillende digitale notaties', () => {
  const klok = kandidaten[0];
  const uren = [0, 12].map(uur => {
    const trek = (van, tot) => tot === 23 ? uur : van;
    return klok.make(5, 'aflezen', trek);
  });
  assert.equal(uren[0].vraag.visual.stand, uren[1].vraag.visual.stand);
  assert.equal(beoordeel(uren[0], {tijd: '00:00'}).correct, true);
  assert.equal(beoordeel(uren[1], {tijd: '12:00'}).correct, true);
  assert.match(beoordeel(uren[1], {tijd: '00:00'}).feedback.tijd, /twaalf uur/);
  assert.equal(beoordeel(uren[0], {tijd: '0:00'}).correct, false);
});

test('om half drie staat de uurwijzer op 75° en de minuutwijzer op 180°', () => {
  const kort = wijzerpunt(150, 720, 48);
  const lang = wijzerpunt(30, 60, 66);
  const hoek = p => Math.atan2(p[0] - 100, 100 - p[1]) * 180 / Math.PI;
  assert.ok(Math.abs(hoek(kort) - 75) < 1e-9);
  assert.ok(Math.abs(hoek(lang) - 180) < 1e-9);
  assert.match(wijzertekst(150), /tussen 2 en 3.*op de 6/);
});

test('kalenders gebruiken echte maandlengtes, inclusief februari in schrikkeljaren en december', () => {
  const maker = kandidaten[1];
  const dagenPerMaand = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  for (const jaar of [2024, 2025]) {
    for (let maand = 0; maand < 12; maand++) {
      const waarden = [jaar, maand, 0, 2, 3, 3, 8];
      const model = maker.make(4, 'kalender', () => waarden.shift());
      const [huidig, volgend] = model.vraag.visual.tafels;
      const lengte = maand === 1 && jaar === 2024 ? 29 : dagenPerMaand[maand];
      assert.deepEqual(huidig.rows.flat().filter(Boolean).map(Number), Array.from({ length: lengte }, (_, i) => i + 1));
      assert.ok(volgend.rows.flat().includes('1'));
      assert.deepEqual(model.oplossingen, orakel(model.vraag));
      assert.deepEqual([model.oplossingen[0].dag, model.oplossingen[0].jaar], [3, jaar + Number(maand === 11)]);
    }
  }
});

test('dienstregeling bevat juiste keuzes bij grens, dagwissel en geen rit', () => {
  const maker = kandidaten[1];
  let grens = false;
  let wachtOverMiddernacht = false;
  let ongeschikt = false;
  for (const seed of Array.from({length: 96}, (_, i) => Math.imul(i, 2654435761) >>> 0)) {
    for (const tier of [4, 5]) {
      const model = maker.generate(tier, 'dienstregeling', seed);
      const [antwoord] = orakel(model.vraag);
      const rij = model.vraag.visual.tafels[0].rows.find(([rit]) => rit === antwoord.rit);
      if (rij) {
        grens ||= minuten(rij[1]) === model.vraag.visual.gereed;
        wachtOverMiddernacht ||= minuten(rij[1]) >= 1440 && model.vraag.visual.gereed < 1440;
      } else ongeschikt = true;
      assert.equal(beoordeel(model, antwoord).correct, true);
    }
  }
  assert.ok(grens && wachtOverMiddernacht && ongeschikt);
});

test('stompe driehoek bevat een loodlijn buiten de basis en wijst schuine zijde af', () => {
  const model = kandidaten[2].generate(4, 'driehoek', 1);
  const [antwoord] = orakel(model.vraag);
  const lijn = model.vraag.visual.lijnen.find(lijn => lijn.label === antwoord.hoogtelijn);
  assert.ok(lijn.punten[0][0] > model.vraag.visual.figuur[1][0]);
  const andere = model.vraag.visual.lijnen.find(kandidaat => kandidaat !== lijn);
  assert.match(beoordeel(model, {...antwoord, hoogtelijn: andere.label}).feedback.hoogtelijn, /rechte hoek/);
  assert.equal(beoordeel(model, {...antwoord, oppervlakte: 2 * antwoord.oppervlakte}).components.oppervlakte, false);
  assert.equal(beoordeel(model, {...antwoord, eenheid: model.vraag.visual.eenheid}).components.eenheid, false);
});

test('ontleden onderscheidt correcte sneden, overlap, gemist vlak en omtrek', () => {
  const model = kandidaten[3].generate(5, 'ontleden', 123456);
  const keuzes = model.vraag.visual.plannen;
  const geldige = orakel(model.vraag);
  assert.equal(geldige.length, 2);
  for (const plan of keuzes.filter(plan => !geldige.some(antwoord => antwoord.indeling === plan.id))) {
    const antwoord = {...geldige[0], indeling: plan.id};
    assert.match(beoordeel(model, antwoord).feedback.indeling, /overlap|ontbreekt/);
  }
  const [antwoord] = geldige;
  const [, , b, h] = model.vraag.visual.geheel;
  assert.match(beoordeel(model, {...antwoord, totaal: 2 * (b + h)}).feedback.totaal, /buitenrand/);
  assert.equal(beoordeel(model, {...antwoord, a: ''}).correct, false);
});
