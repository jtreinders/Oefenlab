import test from 'node:test';
import assert from 'node:assert/strict';
import { AMINOZUREN, aminozuurInWater, isoelektrisch, verdeling, titratie, TITRATIES, zout,
  neerslagEvenwicht, selectief, carbonaatfractie } from '../../site/scheikunde/verdieping/evenwichtsmodel.js';
import { calciumcarbonaat, remming, vrijeEnergie, licht, materiaal, KALK_M, KALK_OXIDE_M } from '../../site/scheikunde/verdieping/modellen.js';
import * as zuur from '../../site/scheikunde/verdieping/zuur-en-zout.js';
import * as organisch from '../../site/scheikunde/verdieping/organisch.js';
import * as meten from '../../site/scheikunde/verdieping/meten-en-rekenen.js';

function nabij(waarde, verwachting, marge = 1e-10) {
  assert.ok(Math.abs(waarde - verwachting) <= marge, `${waarde} ≈ ${verwachting} (±${marge})`);
}

test('aminozuurfracties, alle Kz-verhoudingen, pI en ladingsbalans', () => {
  for (const [id, stelsel] of Object.entries(AMINOZUREN)) {
    const pi = isoelektrisch(stelsel);
    nabij(pi, { glycine: 5.97, glutamaat: 3.22, lysine: 9.74 }[id], 0.006);
    nabij(verdeling(stelsel, pi).lading, 0);
    for (const pH of [0, 3, 5, 7, 9.12, 14]) {
      const { delen } = verdeling(stelsel, pH);
      nabij(delen.reduce((a, b) => a + b, 0), 1);
      delen.slice(1).forEach((deel, i) => {
        const product = 10 ** -pH * deel / delen[i];
        nabij(product / 10 ** -stelsel.pKas[i], 1);
      });
    }
    for (const c of [0.01, 0.001, 1e-5, 1e-8, 0]) {
      const pH = aminozuurInWater(stelsel, c);
      const h = 10 ** -pH;
      nabij(h - 1e-14 / h + c * verdeling(stelsel, pH).lading, 0, 1e-15);
    }
    nabij(aminozuurInWater(stelsel, 0), 7);
  }
});

test('alle titraties zijn monotoon, inclusief de equivalenties en buretgrens', () => {
  for (const [soort, s] of Object.entries(TITRATIES)) {
    for (const c of [0.02, 0.05, 0.08]) {
      let vorige = titratie(soort, 20, c, 0, 0.1);
      for (let v = 0.05; v <= 50; v += 0.05) {
        const p = titratie(soort, 20, c, v, 0.1);
        assert.ok(p > 0 && p < 14);
        assert.ok(soort === 'ammonia' ? p < vorige : p > vorige);
        vorige = p;
      }
      for (let n = 1; n <= s.aantal; n++) {
        const eq = n * 200 * c;
        assert.ok(titratie(soort, 20, c, eq, 0.1) > 0);
      }
    }
  }
  const p = (soort, vol) => titratie(soort, 20, 0.05, vol, 0.1);
  nabij(p('strong', 10), 7, 1e-10);
  nabij(p('weak', 5), 4.76, 0.003);
  nabij(p('ammonia', 5), 9.25, 0.003);
  nabij(p('ammonia', 10), 5.36, 0.01);
  nabij(p('fosfaat', 20), 9.66, 0.05);
});

test('oplospunt, gemeenschappelijk ion, pH en stoichiometrie neerslag', () => {
  const pb = zout('PbCl₂').Ks;
  assert.equal(neerslagEvenwicht(0.001, 0.01, pb, 2).neerslag, 0);
  const meer = neerslagEvenwicht(0.005, 0.19, pb, 2);
  nabij(meer.metaal + meer.neerslag, 0.005);
  nabij(meer.vrijAnion + meer.neerslag * 2, 0.19);
  nabij(meer.metaal * meer.vrijAnion ** 2, pb, 1e-16);
  const ca = zout('CaCO₃').Ks;
  const zuur = neerslagEvenwicht(0.001, 0.01, ca, 1, carbonaatfractie(4));
  const base = neerslagEvenwicht(0.001, 0.01, ca, 1, carbonaatfractie(11));
  assert.equal(zuur.neerslag, 0);
  assert.ok(base.neerslag > 0.0009);
});

test('selectieve neerslag heeft één chloridemassabalans en geldige ionenproducten', () => {
  const ag = 0.001, pb = 0.005;
  for (const c of [0, 1e-6, 0.001, 0.003, 0.01, 0.15, 0.199]) {
    const s = selectief(ag, pb, c);
    nabij(s.vrij + (ag - s.ag) + 2 * (pb - s.pb), c);
    for (const [v, totaal, nr, z] of [[s.ag, ag, 1, 'AgCl'], [s.pb, pb, 2, 'PbCl₂']]) {
      const product = v * s.vrij ** nr;
      assert.ok(v <= totaal);
      assert.ok(product <= zout(z).Ks * 1.000000001);
      if (v < totaal) nabij(product / zout(z).Ks, 1);
    }
  }
  const s = selectief(0.001, 0.001, 0.01);
  assert.ok(s.ag < 0.00001);
  assert.equal(s.pb, 0.001);
});

test('mol- en massabalans bij onzuivere kalksteen en begrensd rendement', () => {
  const s = calciumcarbonaat(120, 75, 80);
  assert.equal(s.zuiver, 90);
  nabij(s.n * KALK_M, s.zuiver);
  nabij(s.theoretisch, s.n * KALK_OXIDE_M);
  nabij(s.theoretisch + s.n * 44.01, 90);
  nabij(s.werkelijk, s.theoretisch * 0.8);
  assert.equal(calciumcarbonaat(120, 0, 80).n, 0);
  assert.equal(calciumcarbonaat(120, 75, 0).werkelijk, 0);
});

test('zuiver competitief behoudt Vmax, zuiver niet-competitief behoudt Km', () => {
  const zonder = remming('competitief', 2, 0, 0.02);
  nabij(zonder.v, zonder.vmax / 2);
  const competitief = remming('competitief', 6, 4, 0.02);
  const noncompetitief = remming('niet-competitief', 2, 4, 0.02);
  nabij(competitief.km, 6);
  nabij(competitief.vmax, zonder.vmax);
  nabij(competitief.v, competitief.vmax / 2);
  nabij(noncompetitief.km, 2);
  nabij(noncompetitief.vmax, zonder.vmax / 3);
  nabij(noncompetitief.v, noncompetitief.vmax / 2);
  assert.equal(remming('competitief', 0, 4, 0.01).v, 0);
});

test('ΔG is nul bij Q = K, verandert teken bij overschrijding en schaalt met de vergelijking', () => {
  const m = vrijeEnergie(-57.2, -175.8, 298, 0);
  nabij(m.standaard, -57.2 + 175.8 * 0.298);
  nabij(m.delta, m.standaard);
  nabij(vrijeEnergie(-57.2, -175.8, 298, m.logK).delta, 0);
  assert.ok(vrijeEnergie(-57.2, -175.8, 298, m.logK + 1).delta > 0);
  assert.ok(vrijeEnergie(-57.2, -175.8, 298, m.logK - 1).delta < 0);
  nabij(vrijeEnergie(114.4, 351.6, 298, 0).logK, -2 * m.logK);
});

test('lichtmodel respecteert grenzen en Lambert-Beer', () => {
  const nul = licht(610, 0, 1);
  assert.equal(nul.transmissie, 100);
  assert.equal(nul.emissie, 0);
  const licht1 = licht(610, 40, 1);
  const licht2 = licht(610, 40, 2);
  nabij(licht1.absorbance, 0.72);
  nabij(licht2.absorbance, licht1.absorbance * 2);
  nabij(licht2.transmissie / 100, (licht1.transmissie / 100) ** 2);
  assert.ok(licht(660, 40, 1).emissie > licht1.emissie);
});

test('structuur bepaalt elastisch bereik en vloeien in het materiaalmodel', () => {
  assert.equal(materiaal('pe', 125, 0.1).spanning, 0);
  assert.equal(materiaal('rubber', 20, 0.30).breekt, false);
  assert.equal(materiaal('epoxy', 100, 0.30).breekt, true);
  assert.ok(materiaal('epoxy', 100, 0.05).spanning > 0);
});

const sub = '₀₁₂₃₄₅₆₇₈₉';
function optellen(kant) {
  const totaal = { lading: 0 };
  for (const molecuul of kant.split(' + ')) {
    totaal.lading += Number(molecuul.includes('⁺')) - Number(molecuul.includes('⁻'));
    const f = molecuul.replace(/[₀-₉]/g, c => String(sub.indexOf(c))).replace(/[–=⁺⁻]/g, '');
    for (const [, atoom, aantal] of f.matchAll(/([A-Z][a-z]?)(\d*)/g)) {
      totaal[atoom] = (totaal[atoom] ?? 0) + Number(aantal || 1);
    }
  }
  return totaal;
}

test('de getoonde organische nettoreacties behouden atomen en lading', () => {
  for (const [soort] of organisch.reacties.invoer[0].opties) {
    const m = organisch.reacties.proef({ soort, fase: 100 });
    const [links, rechts] = m.tekst.split(/ [→⇌] /);
    assert.deepEqual(optellen(links), optellen(rechts), m.tekst);
  }
});

const labs = { ...zuur, ...organisch, ...meten };
for (const [naam, lab] of Object.entries(labs)) {
  test(`${naam}: hoekpunten, uitlegstanden en gevarieerde vragen`, () => {
    const basis = Object.fromEntries(lab.invoer.map(v => [v.id, v.start]));
    const monsters = lab.invoer.flatMap(v => (v.opties ?? [[v.min], [v.max]]).map(([z]) => ({ ...basis, [v.id]: z })));
    monsters.push(...lab.uitleg.map(l => ({ ...basis, ...l.stand })));
    for (const toestand of monsters) {
      const m = lab.proef(toestand);
      assert.ok(m.tekst);
      for (const [, punten] of m.grafiek?.lijnen ?? []) {
        assert.ok(punten.length);
        for (const [x, y] of punten) {
          assert.ok(Number.isFinite(x) && Number.isFinite(y), naam);
        }
      }
      assert.doesNotMatch(JSON.stringify(m.waarden), /NaN|Infinity|undefined/);
    }

    const varianten = new Set();
    for (let i = 0; i < 6; i++) {
      for (const getallen of [true, false]) {
        for (const rand of [(a, b) => a, (a, b) => b, (a, b) => Math.round((a + b) / 2)]) {
          const q = lab.oefen(rand, { i, getallen });
          assert.ok(q.vraag && q.hint && q.feedback);
          if (q.opties) {
            assert.equal(new Set(q.opties).size, q.opties.length);
            assert.ok(q.opties.includes(q.goed) && q.opties.length >= 3);
          } else {
            assert.ok(Number.isFinite(q.goed) && q.marge > 0);
          }
          varianten.add(q.vraag);
        }
      }
    }
    assert.ok(varianten.size >= 6, `${naam}: ${varianten.size} varianten`);
  });
}
