/* Quantummechanica: de rekenmodellen achter de drie animaties in de hulpknoppen (issue #2266, ronde 5), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as G from '../../site/natuurkunde/quantummechanicalab/twee-golven.js';
import * as H from '../../site/natuurkunde/quantummechanicalab/hardlopers.js';
import * as B from '../../site/natuurkunde/quantummechanicalab/bolschil.js';
import * as LAB from '../../site/natuurkunde/quantummechanicalab/model.js';
import { radialeVerdeling } from '../../site/natuurkunde/quantummechanicalab/orbitaalmodel.js';
import { keur, tijden, tel } from './animatie-keuring.mjs';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);
const rel = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e * Math.abs(b), `${a} ≠ ${b}`);
const getal = (svg, attribuut) => { const m = svg.match(new RegExp(`${attribuut}="([\\d.-]+)"`)); assert.ok(m, attribuut); return +m[1]; };
const LESSTOF = readFileSync(new URL('../../site/natuurkunde/quantummechanicalab/lesstof.js', import.meta.url), 'utf8');

/* ---------------- Twee golven (stap Twee doorgangen) ---------------- */
const VERDER = { verschillen: [1, 1.5, 2] };
test('twee golven: zinnen en beelden', () => { keur(G); keur(G, VERDER); });
test('twee golven: de som is punt voor punt golf 1 plus golf 2; een hele golflengte versterkt, een halve dooft uit', () => {
  for (const v of [0, .2, .5, .73, 1, 1.5, 2]) {
    for (const x of [0, .1, .37, 1.4]) bijna(G.som(x, v), Math.cos(2 * Math.PI * x) + Math.cos(2 * Math.PI * (x - v)));
    bijna(G.hoogte(v), 2 * Math.abs(Math.cos(Math.PI * v)), 2e-4);     // gemeten aan de lijn; de formule staat alleen hier
  }
  bijna(G.hoogte(0), 2); bijna(G.hoogte(1), 2); bijna(G.hoogte(.5), 0, 1e-9);
});
test('twee golven: dezelfde lichte en donkere plekken als het patroon van het lab', () => {
  const inst = { lambda: 500, d: 0.2, L: 1, a: 1e-7 };                 // heel smalle spleten: alleen de twee golven tellen
  for (const y of [0, 0.4, 0.9, 1.25, 2.5, 3.1]) {
    const verschil = inst.d * y / Math.hypot(inst.L * 1000, y) / (inst.lambda * 1e-6);           // verschil in weglengte, in golflengtes
    const lab = LAB.spleetProfiel(y, { ...inst, modus: 'coherent' }) / LAB.spleetProfiel(y, { ...inst, modus: 'los' });
    bijna((G.hoogte(verschil, 20000) / 2) ** 2, lab, 1e-3);            // kans = (hoogte van de som)², zoals in Leg me meer uit
  }
  bijna(LAB.faseOrde(1, 500, 0.2, 1), 2.5, 1e-3);                      // op y = 2,5 mm is het verschil precies één golflengte
});
test('twee golven: in elk beeld klopt de som met het verschil dat erboven staat', () => {
  for (const inst of [undefined, VERDER]) {
    const V = { ...G.STANDAARD, ...inst }.verschillen;
    assert.deepEqual([0, 1 / 3, 2 / 3, 1].map(t => +G.toestand(t, inst).verschil.toFixed(9)), [V[0], V[0], V[1], V[2]]);
    for (const t of tijden(150)) {
      const svg = G.beeld(t, inst).svg, v = getal(svg, 'data-verschil');
      bijna(v, getal(svg, 'data-golf2'), 1e-9);
      if (svg.includes('data-som=')) bijna(getal(svg, 'data-som'), 2 * Math.abs(Math.cos(Math.PI * v)), 1e-3);
      assert.equal(svg.includes('data-som='), t > G.DRAAIBOEK.som[0]);
    }
  }
  const T = G.teksten(); assert.ok(T[1].includes('versterken') && T[2].includes('doven elkaar uit') && T[3].includes('versterken'));
  assert.ok(G.teksten({ verschillen: [0, .25, 1] })[2].includes('niet precies'));
});

/* ---------------- De hardlopers (stap Het pakket wordt breder) ---------------- */
const TRAAG = { breed: 1.2, smal: 0.6, duur: 30, k: 1.5 };
test('hardlopers: zinnen en beelden', () => { keur(H); keur(H, TRAAG); });
test('hardlopers: de groep is op elk moment even breed als het pakket van het lab, en loopt even hard', () => {
  for (const inst of [undefined, TRAAG]) for (const welk of ['breed', 'smal']) {
    const p = H.pakket(welk, inst), m = { ...H.STANDAARD, ...inst };
    for (const tijd of [0, 1, m.duur / 3, m.duur]) {
      const Gr = H.groep(H.lopers(welk, tijd, inst)), M = LAB.pakketMaten(tijd, p);
      rel(Gr.breedte, M.breedte, 1e-9); bijna(Gr.midden, M.midden, 1e-9);                 // gemeten aan de negen lopers
    }
    const L = H.lopers(welk, 0, inst); assert.equal(L.length, 9);
    for (const l of L) bijna(H.lopers(welk, 7, inst).find(q => q.baan === l.baan && Math.abs(q.x - l.x - 7 * l.v) < 1e-9).v, l.v);   // elke loper houdt zijn eigen snelheid
    bijna(L.filter(l => l.baan === 0)[0].v, LAB.snelheid(p.k, p.massa));
  }
});
test('hardlopers: het pakket komt uit het lab, de oppervlakte blijft 1 en het smalle pakket wordt het breedst', () => {
  for (const inst of [undefined, TRAAG]) {
    const m = { ...H.STANDAARD, ...inst }, eind = w => LAB.pakketMaten(m.duur, H.pakket(w, inst)).breedte;
    assert.ok(m.smal < m.breed && eind('smal') > eind('breed'), 'smal begonnen, breder geëindigd');
    for (const w of ['breed', 'smal']) for (const tijd of [0, m.duur]) {
      const p = H.pakket(w, inst), M = LAB.pakketMaten(tijd, p); let som = 0; const n = 4000, a = M.midden - 10 * M.breedte, stap = 20 * M.breedte / n;
      for (let i = 0; i < n; i++) som += LAB.gauss(a + (i + .5) * stap, tijd, p).kans * stap;
      bijna(som, 1, 1e-6);
    }
    /* snelheid van de groepsspreiding = Δp/m uit het lab: een smal pakket heeft een grotere Δp */
    const dv = w => { const L = H.lopers(w, 0, inst), g = L.reduce((a, l) => a + l.v, 0) / 9; return Math.sqrt(L.reduce((a, l) => a + (l.v - g) ** 2, 0) / 9); };
    for (const w of ['breed', 'smal']) { const p = H.pakket(w, inst); rel(dv(w), LAB.pakketMaten(0, p).impulsSpreiding * 2 * LAB.KINETISCH / (p.massa * LAB.HBAR), 1e-9); }
  }
  assert.deepEqual(['breed', 'smal'].map(w => H.nm(LAB.pakketMaten(20, H.pakket(w)).breedte)), ['1,5 nm', '2,4 nm']);
  assert.ok(LESSTOF.includes("{ sigma: .5 }, 'gp-breder'"), 'het smalle pakket heeft de beginbreedte van het labbeeld bij deze stap');
});
test('hardlopers: in het beeld staan de lopers en de breedtestrepen waar het model ze heeft', () => {
  for (const inst of [undefined, TRAAG]) {
    const K = H.schaal(inst), m = { ...H.STANDAARD, ...inst };
    assert.deepEqual([0, 1 / 3, 2 / 3, 1].map(t => { const S = H.toestand(t, inst); return [S.welk, +S.tijd.toFixed(9)]; }), [['breed', 0], ['breed', m.duur], ['smal', 0], ['smal', m.duur]]);
    for (const t of tijden(150)) {
      const S = H.toestand(t, inst), svg = H.beeld(t, inst).svg, L = H.lopers(S.welk, S.tijd, inst);
      const xs = [...svg.matchAll(/data-loper="-?\d" data-x="([\d.-]+)"/g)].map(q => +q[1]); assert.equal(xs.length, 9);
      xs.forEach((x, i) => { bijna(x, K.x0 + L[i].x * K.s, .06); assert.ok(x > 16 && x < 344 - 70 || x < 344, 'lopers blijven in beeld'); });
      const streep = n => svg.match(new RegExp(`data-breedte="${n}" data-van="([\\d.-]+)" data-tot="([\\d.-]+)"`)).slice(1).map(Number);
      const g = streep('groep'), p = streep('pakket'); bijna(g[0], p[0], .11); bijna(g[1], p[1], .11);       // groep en pakket zijn even breed
      bijna((p[1] - p[0]) / K.s / 2, S.maten.breedte, .01); bijna(getal(svg, 'data-pakket'), S.maten.breedte, 1e-4);
      assert.equal(svg.includes('data-eerder'), S.welk === 'smal');
    }
  }
});

/* ---------------- De bolschil (stap Plaats en afstand) ---------------- */
const HELIUM = { Z: 2 };
test('bolschil: zinnen en beelden', () => { keur(B); keur(B, HELIUM); });
test('bolschil: P(r) is schil maal kans, met Ψ uit het lab; de top is gezocht en ligt waar het lab hem heeft', () => {
  for (const inst of [undefined, HELIUM]) {
    const Z = inst ? inst.Z : 1;
    for (const r of [.1, .5, 1, 2.2, 3.9]) {
      const S = B.opAfstand(r, inst);
      rel(S.kans, Z ** 3 * Math.exp(-2 * Z * r) / Math.PI, 1e-9); rel(S.schil, 4 * Math.PI * r * r); rel(S.P, S.kans * S.schil);
    }
    const T = B.top(inst); bijna(T.r, 1 / Z, 2e-3);                    // de bohrstraal (gedeeld door Z): staat nergens in de tekening
    for (const r of [T.r * .8, T.r * 1.2]) assert.ok(B.opAfstand(r, inst).P < T.P);
  }
  const V = radialeVerdeling(1, 0), i = V.p.indexOf(Math.max(...V.p)); bijna(V.r[i], B.top().r, 5e-3);     // dezelfde top als de radiale verdeling van het lab
  for (const k of [200, 800, 2000]) rel(V.p[k], B.opAfstand(V.r[k]).P, 1e-3);
  let som = 0; for (let k = 0; k < 20000; k++) som += B.opAfstand((k + .5) * 20 / 20000).P * 20 / 20000; bijna(som, 1, 1e-6);   // de kans over alle afstanden samen is 1
});
test('bolschil: in elk beeld zijn de staven het model, en is P(r) het product', () => {
  for (const inst of [undefined, HELIUM]) {
    const m = { ...B.STANDAARD, ...inst }, T = B.top(inst), nul = B.opAfstand(0, inst).kans, eind = m.bereik / m.Z, schilMax = B.opAfstand(eind, inst).schil;
    const stil = [0, 1 / 3, 2 / 3, 1].map(t => B.toestand(t, inst).r);
    bijna(stil[0], m.dichtbij / m.Z); bijna(stil[1], T.r); bijna(stil[2], m.ver / m.Z); bijna(stil[3], T.r);
    for (const t of tijden(150)) {
      const S = B.toestand(t, inst), svg = B.beeld(t, inst).svg, staaf = n => +svg.match(new RegExp(`data-staaf="${n}" data-deel="([\\d.]+)"`))[1];
      bijna(staaf('kans'), S.kans / nul, 1e-4); bijna(staaf('schil'), S.schil / schilMax, 1e-4); bijna(staaf('P'), S.P / T.P, 1e-4);
      bijna(staaf('P'), staaf('kans') * staaf('schil') * nul * schilMax / T.P, 1e-2);       // de derde staaf is het product van de eerste twee (de staven staan op 4 decimalen in het beeld)
      bijna(getal(svg, 'data-schil'), S.r, 1e-4); assert.ok(staaf('P') <= 1 + 1e-9);
      assert.ok(getal(svg, 'data-lijn') >= S.r - 1e-4, 'de lijn is getekend tot waar de schil is of was');
      assert.equal(svg.includes('data-top'), S.fase === 3);
      assert.ok(!/a₀|0,053|bohr/i.test(svg + B.teksten()[S.fase]), 'de afstand van de top staat niet in de tekening');
    }
    const klein = B.opAfstand(m.dichtbij / m.Z, inst).P / T.P, ver = B.opAfstand(m.ver / m.Z, inst).P / T.P;
    assert.ok(klein < .2 && ver < .2, 'in het eerste en het derde beeld is P(r) echt klein');
  }
});
