import test from 'node:test';
import assert from 'node:assert/strict';
import { faseOrde, gauss, KINETISCH, pakketMaten, putEnergie, putGolf, spleetProfiel,
  spleetVerdeling, transmissie, trekDetectie, waterstofEnergie } from '../../site/natuurkunde/quantummechanicalab/model.js';
import { barrierePakket } from '../../site/natuurkunde/quantummechanicalab/barriere.js';
import { GRENS, golvenreeks, kleinsteImpulsSpreiding, kleinsteSnelheidSpreiding, macht, normaal, som,
  spreidingVan, toon, toonSpectrum, toonSpreiding } from '../../site/natuurkunde/quantummechanicalab/onbepaaldheid-model.js';
import { lesstof, oefenvragen } from '../../site/natuurkunde/quantummechanicalab/lesstof.js';
import { orbitaalGolf, quantumCombinatie, radialeKnopen, radialeVerdeling,
  REEEL } from '../../site/natuurkunde/quantummechanicalab/orbitaalmodel.js';

const dichtbij = (a, b, fout) => assert.ok(Math.abs(a - b) <= fout, `${a} ≈ ${b} binnen ${fout}`);
const integraal = (a, b, punten, f) => {
  const dx = (b - a) / punten;
  let som = 0;
  for (let i = 0; i < punten; i++) som += f(a + (i + .5) * dx);
  return som * dx;
};
const spleet = { lambda: 500, d: .5, L: 2, a: .1, modus: 'coherent' };

test('dubbele spleet: centrale top, lokale zijtop, interpolatie en donkere minima', () => {
  dichtbij(spleetProfiel(0, spleet), 1, 1e-14);
  const yMin = faseOrde(.5, 500, .5, 2);
  dichtbij(spleetProfiel(yMin, spleet), 0, 1e-29);
  dichtbij(yMin, 1, 2e-7);
  const yFase = faseOrde(1, 500, .5, 2);
  let piek = 1.8;
  for (let y = 1.8; y < 2.2; y += .001) if (spleetProfiel(y, spleet) > spleetProfiel(piek, spleet)) piek = y;
  assert.ok(piek < yFase, 'Eindige breedte trekt de zijtop naar het midden');
  dichtbij(piek, 1.974, .002);
  dichtbij(yFase, 2, 2e-6);
  assert.equal(faseOrde(1, 1000, .001, 1), null);
  dichtbij(spleetProfiel(-1.7, spleet), spleetProfiel(1.7, spleet), 1e-14);
});

test('geometrie λ, d en L en de grenzen van de kleine-hoekbenadering', () => {
  dichtbij(faseOrde(1, 700, .5, 2) / faseOrde(1, 350, .5, 2), 2, 2e-6);
  dichtbij(faseOrde(1, 500, .5, 2) / faseOrde(1, 500, 1, 2), 2, 2e-6);
  dichtbij(faseOrde(1, 500, .5, 4) / faseOrde(1, 500, .5, 2), 2, 1e-14);
  dichtbij(faseOrde(1, 800, .001, 1), 4000 / 3, 1e-10);
});

test('diffractie blijft zonder coherentie, bredere spleet geeft smaller centraal maximum', () => {
  const pad = { ...spleet, modus: 'pad' };
  const een = { ...pad, modus: 'een' };
  const minimum = faseOrde(1, pad.lambda, pad.a, pad.L);
  dichtbij(spleetProfiel(minimum, pad), 0, 1e-29);
  dichtbij(spleetProfiel(faseOrde(1, 500, .2, 2), { ...een, a: .2 }), 0, 1e-29);
  for (const y of [0, 1, 3, 5, 10]) assert.equal(spleetProfiel(y, pad), spleetProfiel(y, een));
  assert.ok(spleetProfiel(faseOrde(.5, 500, .5, 2), pad) > .9);
});

test('schermkansen zijn genormeerd, histogram schat dezelfde verdeling', () => {
  let staat = 1927;
  const rnd = () => ((staat = (Math.imul(1664525, staat) + 1013904223) >>> 0) / 2 ** 32);
  for (const modus of ['coherent', 'pad', 'een']) {
    const tabel = spleetVerdeling({ ...spleet, modus });
    dichtbij(tabel.kansen.reduce((a, b) => a + b), 1, 1e-13);
    dichtbij(tabel.dichtheid.reduce((a, b) => a + b) * tabel.dx, 1, 1e-13);
    const model = tabel.kansen.slice(45, 55).reduce((a, b) => a + b);
    let inMidden = 0;
    for (let i = 0; i < 20_000; i++) {
      const y = trekDetectie(tabel, rnd);
      assert.ok(y >= -15 && y < 15);
      if (Math.abs(y) < 1.5) inMidden++;
    }
    dichtbij(inMidden / 20_000, model, .012);
  }
});

test('Gaussisch pakket: norm, kansdichtheid, positie en onzekerheidsrelatie', () => {
  const p = { sigma: .6, k: -2, massa: 1, x0: 1 };
  for (const t of [0, 2, 10, 32]) {
    const { midden, breedte, impulsSpreiding } = pakketMaten(t, p);
    const limiet = 9 * breedte;
    const integreer = f => integraal(midden - limiet, midden + limiet, 3000, x => f(x, gauss(x, t, p)));
    dichtbij(integreer((x, g) => g.kans), 1, 1e-12);
    dichtbij(integreer((x, g) => g.kans * x), 1 - .231535 * t, 1e-5);
    dichtbij(integreer((x, g) => g.kans * (x - midden) ** 2), breedte ** 2, 1e-10);
    dichtbij(integreer((x, g) => g.re ** 2 + g.im ** 2), 1, 1e-12);
    if (t === 0) assert.equal(breedte * impulsSpreiding, .5);
    else assert.ok(breedte * impulsSpreiding > .5);
  }
  assert.ok(pakketMaten(10, { ...p, massa: 2 }).breedte < pakketMaten(10, p).breedte);
  dichtbij(pakketMaten(0, { ...p, sigma: .3 }).impulsSpreiding, 2 * pakketMaten(0, p).impulsSpreiding, 1e-13);
});

test('de complexe analytische oplossing voldoet aan de vrije Schrödingervergelijking', () => {
  const p = { sigma: .75, massa: 1.3, k: 2.6 };
  const dx = 1e-4, dt = 1e-4, hbar = .65821195695;
  for (const x of [-1, .2, 2]) {
    const t = 2.1;
    const nu = gauss(x, t, p), dan = gauss(x, t + dt, p), voor = gauss(x, t - dt, p);
    const links = gauss(x - dx, t, p), rechts = gauss(x + dx, t, p);
    dichtbij(-hbar * (dan.im - voor.im) / (2 * dt),
      -KINETISCH / p.massa * (links.re - 2 * nu.re + rechts.re) / dx ** 2, 1e-7);
    dichtbij(hbar * (dan.re - voor.re) / (2 * dt),
      -KINETISCH / p.massa * (links.im - 2 * nu.im + rechts.im) / dx ** 2, 1e-7);
  }
});

test('stationaire verstrooiing: verliesvrij, tunneling, drempel en resonantie', () => {
  const breedte = .4;
  const energie = 2;
  for (const e of [.0001, 1, 2 - 1e-8, 2, 2 + 1e-8, 4, 100]) {
    const { T, R } = transmissie(e, energie, breedte, 1);
    assert.ok(T >= 0 && T <= 1 && R >= 0 && R <= 1);
    dichtbij(R + T, 1, 1e-15);
  }
  const drempel = transmissie(2, 2, breedte, 1).T;
  dichtbij(drempel, 1 / (1 + .08 / KINETISCH), 1e-14);
  dichtbij(transmissie(2 - 1e-8, 2, breedte, 1).T, drempel, 1e-8);
  dichtbij(transmissie(2 + 1e-8, 2, breedte, 1).T, drempel, 1e-8);
  dichtbij(transmissie(2 + KINETISCH * (Math.PI / breedte) ** 2, 2, breedte, 1).T, 1, 1e-14);
  assert.ok(transmissie(1, 2, .8, 1).T < transmissie(1, 2, .4, 1).T);
  assert.ok(transmissie(1, 2, .4, 2).T < transmissie(1, 2, .4, 1).T);
  assert.equal(transmissie(1, 0, 2, 1).T, 1);
  assert.equal(transmissie(1, 3, 0, 1).T, 1);
  assert.equal(transmissie(0, 3, 1, 1).T, 0);
  assert.equal(transmissie(1, 3, 1e4, 1).T, 0);
});

function laatsteKader(p, resolutie) {
  const integrator = barrierePakket(p, resolutie);
  let einde;
  for (let i = 0; i < integrator.kaders; i++) einde = integrator.volgend();
  return { integrator, einde };
}

test('tijdontwikkeling zonder barrière: analytische oplossing bij lage en hoge energie', () => {
  for (const p of [
    { energie: 2, hoogte: 0, breedte: .3, massa: 1, sigma: 1.5 },
    { energie: 6, hoogte: 0, breedte: 1.5, massa: 2, sigma: .8 },
    { energie: .5, hoogte: 0, breedte: .1, massa: .5, sigma: .8 }
  ]) {
    const { integrator, einde } = laatsteKader(p);
    const k = Math.sqrt(p.energie * p.massa / KINETISCH);
    let l1 = 0;
    einde.beeld.forEach((dichtheid, j) => {
      const referentie = gauss(einde.xMin + j * einde.dx, integrator.eindtijd, {
        ...p, k, x0: integrator.x0
      }).kans;
      l1 += Math.abs(referentie - dichtheid) * einde.dx;
    });
    assert.ok(l1 < .04, 'Discretisatiefout in vrije propagatie: ' + l1);
    dichtbij(einde.kansen.reduce((a, b) => a + b), 1, 5e-9);
    assert.ok(einde.rand < 1e-6);
  }
});

test('tijdontwikkeling bij barrière: norm, randmassa en spectraal gewogen transmissie', () => {
  const p = { energie: 2, hoogte: 2.6, breedte: .35, massa: 1, sigma: 1.7 };
  const k0 = Math.sqrt(p.energie / KINETISCH);
  const sigmaK = .5 / p.sigma;
  const verwacht = integraal(k0 - 8 * sigmaK, k0 + 8 * sigmaK, 6000, k =>
    Math.exp(-.5 * ((k - k0) / sigmaK) ** 2) / (sigmaK * Math.sqrt(2 * Math.PI)) *
    transmissie(KINETISCH * k ** 2 / p.massa, p.hoogte, p.breedte, p.massa).T);
  const simulatie = barrierePakket(p);
  let kader = simulatie.meet();
  assert.ok(kader.kansen[0] > .99999);
  for (let i = 0; i < simulatie.kaders; i++) {
    kader = simulatie.volgend();
    dichtbij(kader.kansen.reduce((a, b) => a + b), 1, 5e-9);
    assert.ok(kader.rand < 1e-8);
  }
  dichtbij(kader.kansen[2], verwacht, .004);
  assert.ok(kader.kansen[1] < 1e-5);
  const fijn = laatsteKader(p, { dx: .0078125, maximaleStap: .012, kaders: 120 }).einde;
  dichtbij(fijn.kansen[2], verwacht, .0015);
  assert.ok(Math.abs(fijn.kansen[2] - verwacht) < Math.abs(kader.kansen[2] - verwacht));
});

test('barrière: numerieke stabiliteit bij zware, smalle en langzame pakketten', () => {
  for (const p of [
    { energie: 6, hoogte: 6, breedte: 1.5, massa: 2, sigma: .8 },
    { energie: .5, hoogte: 6, breedte: 1.5, massa: 2, sigma: .8 },
    { energie: .5, hoogte: 0, breedte: .1, massa: .5, sigma: .8 }
  ]) {
    const { einde } = laatsteKader(p);
    dichtbij(einde.kansen.reduce((a, b) => a + b), 1, 1e-8);
    assert.ok(einde.rand < 1e-6);
    assert.ok(einde.beeld.every(Number.isFinite));
  }
});

test('oneindige put: grensvoorwaarden, knopen, orthogonaliteit en SI-energie', () => {
  const L = 1.37, massa = 1.4;
  for (let n = 1; n <= 6; n++) {
    assert.equal(putGolf(0, n, L), 0);
    assert.equal(putGolf(L, n, L), 0);
    for (let i = 1; i < n; i++) dichtbij(putGolf(i * L / n, n, L), 0, 1e-14);
    dichtbij(integraal(0, L, 2000, x => putGolf(x, n, L) ** 2), 1, 1e-13);
    dichtbij(integraal(0, L, 2000, x => putGolf(x, n, L) * putGolf(x, n + 1, L)), 0, 1e-13);
    dichtbij(putEnergie(n, L, massa), n ** 2 * 6.62607015e-34 ** 2 /
      (8 * massa * 9.1093837139e-31 * (L * 1e-9) ** 2) / 1.602176634e-19, 1e-13);
    dichtbij(putEnergie(n, 2 * L, massa) / putEnergie(n, L, massa), .25, 1e-13);
  }
});

test('alle geldige quantumcombinaties en waterstofachtige energieschaal', () => {
  for (let n = 1; n <= 5; n++) {
    let aantal = 0;
    for (let l = -1; l <= n; l++) for (let m = -n; m <= n; m++) {
      for (const s of [-1, -.5, .5, 1]) if (quantumCombinatie(n, l, m, s) === null) aantal++;
    }
    assert.equal(aantal, 2 * n ** 2);
  }
  assert.notEqual(quantumCombinatie(2.5, 1, 0, .5), null);
  assert.notEqual(quantumCombinatie(3, 1, .1, .5), null);
  assert.notEqual(quantumCombinatie(0, 0, 0, .5), null);
  dichtbij(waterstofEnergie(1, 1), -13.605693, 2e-7);
  dichtbij(waterstofEnergie(2, 2), waterstofEnergie(1, 1), 1e-13);
});

test('waterstofachtige orbitalen: radiale en ruimtelijke norm, analytische waarden en knopen', () => {
  const wortelPi = Math.sqrt(Math.PI);
  dichtbij(orbitaalGolf(1, 0, 0, 1)(0, 0, 0), 1 / wortelPi, 1e-14);
  dichtbij(orbitaalGolf(1, 0, 0, 2)(.5, 0, 0), Math.sqrt(8) * Math.exp(-1) / wortelPi, 1e-14);
  dichtbij(orbitaalGolf(2, 0, 0, 1)(1, 0, 0), Math.exp(-.5) / (4 * Math.sqrt(2 * Math.PI)), 1e-14);
  dichtbij(orbitaalGolf(2, 1, 2, 1)(0, 0, 1), Math.exp(-.5) / (4 * Math.sqrt(2 * Math.PI)), 1e-14);
  const dxy = orbitaalGolf(3, 2, 0, 1);
  dichtbij(dxy(0, .5, 1), 0, 1e-15);
  dichtbij(dxy(-.5, .5, 1), -dxy(.5, .5, 1), 1e-15);
  dichtbij(orbitaalGolf(3, 2, 4, 1)(Math.SQRT2, 0, 1), 0, 1e-15);
  for (let n = 1; n <= 3; n++) for (let l = 0; l < n; l++) {
    const verdeling = radialeVerdeling(n, l);
    dichtbij(verdeling.p.reduce((a, p) => a + p) * verdeling.dr, 1, 1e-8);
    const nodes = radialeKnopen(n, l, 2);
    assert.equal(nodes.length, n - l - 1);
    for (const [i] of REEEL[l].entries()) {
      const psi = orbitaalGolf(n, l, i, 2);
      for (const r of nodes) dichtbij(psi(r / Math.sqrt(3), r / Math.sqrt(3), r / Math.sqrt(3)), 0, 1e-14);
      const aantalHoeken = 4000;
      let norm = 0;
      // Voor één r valt het hoekintegraal te scheiden van de radiale integraal.
      const r = .8;
      let referentie = [0, 0, 0], grootste = 0;
      for (let j = 0; j < aantalHoeken; j++) {
        const z = 1 - 2 * (j + .5) / aantalHoeken, phi = j * 2.3999632297;
        const richting = [Math.sqrt(1 - z ** 2) * Math.cos(phi), Math.sqrt(1 - z ** 2) * Math.sin(phi), z];
        const q = psi(...richting.map(v => v * r)) ** 2;
        if (q > grootste) { grootste = q; referentie = richting; }
        norm += q;
      }
      const radialeNorm = integraal(0, 35, 5000, rr => psi(...referentie.map(v => v * rr)) ** 2 * rr ** 2);
      dichtbij(4 * Math.PI * norm / aantalHoeken / grootste * radialeNorm, 1, 3e-5);
    }
  }
});

test('onbepaaldheid: toon en spectrum horen bij elkaar en halen 1/(4π)', () => {
  for (const dt of [.001, .004, .02]) {
    const top = integraal(-8 * dt, 8 * dt, 8000, t => toon(t, dt) * Math.cos(2 * Math.PI * 440 * t));
    for (const afwijking of [.5, 1, 2]) {
      const f = 440 + afwijking * toonSpreiding(dt);
      const deel = integraal(-8 * dt, 8 * dt, 8000, t => toon(t, dt) * Math.cos(2 * Math.PI * f * t));
      dichtbij((deel / top) ** 2, toonSpectrum(f, dt), 2e-3);
    }
    dichtbij(dt * toonSpreiding(dt), 1 / (4 * Math.PI), 1e-15);
  }
});

test('onbepaaldheid: som van golven heeft zijn piek in het midden en herhaalt zich', () => {
  for (const aantal of [3, 5, 9, 15]) for (const spreiding of [.04, .1, .2]) {
    const reeks = golvenreeks(aantal, spreiding);
    assert.equal(reeks.golven.length, aantal);
    dichtbij(som(0, reeks), 1, 1e-14);
    // De omhullende op de herhaalafstand is weer 1.
    const omhullende = x => Math.hypot(...['cos', 'sin'].map(f =>
      reeks.golven.reduce((a, g) => a + g.gewicht * Math[f](2 * Math.PI * (g.p - 1) * x), 0))) / reeks.totaal;
    dichtbij(omhullende(reeks.herhaling), 1, 1e-10);
    assert.ok(omhullende(reeks.herhaling / 2) < .5);
  }
  assert.equal(golvenreeks(1, .1).dp, 0);
  assert.ok(golvenreeks(15, .2).dp > golvenreeks(15, .1).dp);
});

test('onbepaaldheid: metingen volgen de toestand en voorbeelden kloppen', () => {
  let staat = 1927;
  const rnd = () => ((staat = (Math.imul(1664525, staat) + 1013904223) >>> 0) / 2 ** 32);
  const reeks = Array.from({ length: 20000 }, () => normaal(rnd));
  dichtbij(spreidingVan(reeks), 1, .02);
  dichtbij(kleinsteImpulsSpreiding(1e-10) * 1e25, 5.273, .001);
  dichtbij(kleinsteSnelheidSpreiding(1e-10, 9.1093837139e-31), 5.789e5, 100);
  assert.equal(macht(kleinsteSnelheidSpreiding(1e-10, .43)), '1,2 × 10⁻²⁴');
  assert.equal(macht(GRENS), '5,3 × 10⁻³⁵');
});

test('onbepaaldheid: de rekenvraag en zijn varianten hebben het juiste antwoord', () => {
  for (let i = 0; i < 40; i++) for (const vervolg of [false, true]) {
    const vraag = oefenvragen('onbepaaldheid', vervolg)[4];
    const dx = Number(vraag.vraag.match(/Δx = ([\d,]+) nm/)[1].replace(',', '.'));
    dichtbij(vraag.goed, 6.63e-34 / (4 * Math.PI * dx * 1e-9) * 1e25, .006);
  }
  for (const les of Object.values(lesstof)) { assert.equal(les.stappen.length, 4); assert.equal(les.vragen.length, 6); }
});
