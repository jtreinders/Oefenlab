// Modeltests bij opdracht C1: overbrengingen, wankelmotor, compoundmachine, raketmotor, schoepen, scrollcompressor en expansieventiel.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {keur} from '../tests/animatie-keuring.mjs';
import {sjablonen, modelvragen, maakVraag, maakRng, controleer, juistAntwoord, fmt, metingen} from '../../site/techniek/oefenen/motor.js';
import * as A from '../../site/techniek/transmissielab/aandrijfmodel.js';
import * as W from '../../site/techniek/motorenlab/wankelmodel.js';
import * as K from '../../site/techniek/stoomlab/kern.js';
import * as C from '../../site/techniek/stoomlab/compoundmodel.js';
import * as R from '../../site/techniek/turbinelab/raketmodel.js';
import {TRAP, schoepView} from '../../site/techniek/turbinelab/schoepbeeld.js';
import * as S from '../../site/techniek/warmtepomplab/scrollmodel.js';
import {druk} from '../../site/techniek/warmtepomplab/kern.js';
import {lessen as aandrijf} from '../../site/techniek/transmissielab/aandrijflessen.js';
import {lessen as wankel} from '../../site/techniek/motorenlab/wankellessen.js';
import {lessen as compound} from '../../site/techniek/stoomlab/compoundlessen.js';
import {lessen as scroll} from '../../site/techniek/warmtepomplab/scrolllessen.js';
import {modules} from '../../site/techniek/turbinelab/modules.js';
import * as hA from '../../site/techniek/transmissielab/aandrijfhulp.js';
import * as hW from '../../site/techniek/motorenlab/wankelhulp.js';
import * as hC from '../../site/techniek/stoomlab/compoundhulp.js';
import * as hS from '../../site/techniek/warmtepomplab/scrollhulp.js';
import {HULP as hT} from '../../site/techniek/turbinelab/uitleghulp.js';
import {animaties as aR} from '../../site/techniek/turbinelab/raketanimaties.js';

const bijna = (a, b, tol = .01, wat = '') => assert.ok(Math.abs(a - b) <= Math.abs(b) * tol + 1e-9, `${wat} ${a} ≠ ${b}`);
const turbine = modules.filter(m => ['stoomturbine', 'gasturbine', 'straalmotor', 'turboprop', 'raketmotor'].includes(m.id));
const alle = [...aandrijf, ...wankel, ...compound, ...scroll, ...turbine];
const begin = m => Object.fromEntries(m.inputs.map(i => [i.id, i.value]));

test('planeetwielstel: Willis, koppelevenwicht en vermogensbalans in elke stand', () => {
  for (const stand of A.STANDEN) for (const zon of ['24', '30', '36']) {
    const p = A.planeet({zon, stand, rpm: 1200, koppel: 50});
    bijna(50 * 1200, p.uitKoppel * p.uit, .001, 'vermogen'); bijna(p.i, 1200 / p.uit, .001);
  }
  bijna(A.planeet({zon: '36', stand: A.STANDEN[0], rpm: 1200, koppel: 50}).i, 3);
  assert.ok(A.planeet({zon: '36', stand: A.STANDEN[2], rpm: 1200, koppel: 50}).uit < 0);
});
test('koppelomvormer, CVT en glijlager houden zich aan hun balansen', () => {
  const o = A.omvormer({pomp: 2000, verhouding: 40, brug: 'Open'});
  bijna(o.rendement, o.K * .4); assert.equal(A.versterking(.95), 1);
  const L0 = A.cvt({i: 1, rpm: 2000, koppel: 100}), lengte = q => A.bandlengte(q.r1, q.r2);
  for (const i of [.5, .8, 1.5, 2.4]) { const q = A.cvt({i, rpm: 2000, koppel: 100}); bijna(q.r2 / q.r1, i, .001); bijna(lengte(q), lengte(L0), .001, 'band'); }
  // Integreer de filmdruk over het lager: de resultante moet de belasting zijn.
  for (const kracht of [1000, 6000]) {
    const g = A.glijlager({rpm: 1500, kracht, olie: 40}), {R, L} = A.LAGER; let fx = 0, fy = 0; const n = 2000;
    for (let k = 0; k < n; k++) { const h = Math.PI * (k + .5) / n, q = A.filmdruk(h, g.e, .04, g.U) * 2 / 3 * L * R * Math.PI / n; fx += q * Math.cos(h); fy += q * Math.sin(h); }
    bijna(Math.hypot(fx, fy), kracht, .01, 'draagkracht'); bijna(Math.atan2(fy, -fx), g.stand, .01, 'stand');
  }
});
test('wankelmotor: slagvolume uit de vorm, topveren op de wand en één arbeidsslag per omwenteling', () => {
  bijna(W.SLAG, 654.7, .001); bijna((W.RUST + W.SLAG) / W.RUST, W.W.eps, .001);
  for (let th = 0; th < 1080; th += 7) {
    const a = th * Math.PI / 180, som = [0, 1, 2].reduce((s, k) => s + W.volume(W.kamerhoek(th, k)), 0);
    bijna(som, 3 * (W.RUST + W.SLAG / 2), .001, 'som van de kamers');
    for (const k of [0, 1, 2]) { const phi = a / 3 + k * 2 * Math.PI / 3, top = [W.W.e * Math.cos(a) + W.W.R * Math.cos(phi), W.W.e * Math.sin(a) + W.W.R * Math.sin(phi)], h = W.huis(phi); bijna(Math.hypot(top[0] - h[0], top[1] - h[1]) + 1, 1, 1e-6); }
  }
  const p = {rpm: 3000, gas: 80, veren: 'Goed', kamer: 'A'};
  assert.ok(W.wankel({...p, veren: 'Versleten'}).gemiddeld < W.wankel(p).gemiddeld); assert.ok(W.wankel(p).gemiddeld > 0);
  // Inlaat open tijdens inlaat, dicht tijdens compressie en arbeid.
  assert.ok(W.poortOpen('inlaat', 135)); for (const c of [420, 540, 660]) for (const n of ['inlaat', 'uitlaat']) assert.ok(!W.poortOpen(n, c));
  assert.ok(W.poortOpen('uitlaat', 945));
});
test('compoundmachine: stoombalans, schuiven en drukken passen bij elkaar', () => {
  for (const ketel of [8, 10, 15]) for (const vulling of [30, 45, 70]) for (const ratio of [2, 3, 4]) for (const uitlaat of Object.keys(C.CONDENSOR)) {
    const b = C.balans({ketel, vulling, ratio, uitlaat}); assert.ok(b.pr > b.pc && b.pr < ketel);
    bijna(C.stoomPV(b.sH, ketel, b.pr), ratio * C.stoomPV(b.sL, b.pr, b.pc), .001, 'stoombalans'); bijna(b.swingH + b.swingL, b.swingEen);
    assert.ok(b.arbeidH > 0 && b.arbeidH + b.arbeidL > 0);   // bij weinig stoom en geen condensor remt de grote zuiger een beetje
  }
  for (let t = 0; t < 1; t += .013) { const r = C.compound({ketel: 10, vulling: 45, ratio: 3, uitlaat: Object.keys(C.CONDENSOR)[0], rpm: 100}, t); for (const c of [r.H, r.L]) for (const z of ['links', 'rechts']) { const open = K.poort(z, c.theta, c.s), f = c[z].fase; if (f === 'stoom' || f === 'uitlaat') assert.equal(open, f); } }
});
test('raketmotor: keel op mach 1, massabehoud en orde van grootte', () => {
  const p = {stof: 'Waterstof en zuurstof', pc: 115, eps: 58, hoogte: 60, klep: 100}, r = R.raket(p);
  bijna(R.vlak(1, 1.2), 1, 1e-6); bijna(R.vlak(R.mach(20, 1.2), 1.2), 20, .001);
  const Rs = 8314.5 / r.s.M; bijna(r.uit.p / (Rs * r.uit.T) * r.uit.v * r.Ae, r.massa, .001, 'massa bij de uitgang');
  assert.ok(r.isp > 400 && r.isp < 470, 'waterstof in de ruimte ligt rond 430 s'); assert.ok(R.raket({...p, hoogte: 0}).kracht < r.kracht);
  assert.equal(R.raket({...p, eps: 90, hoogte: 0}).los, true); assert.equal(R.raket({...p, eps: 12, hoogte: 0}).los, false);
});
test('schoepen: snelheidsdriehoeken sluiten en de rotor krijgt of geeft energie', () => {
  for (const [naam, s] of Object.entries(TRAP)) { bijna(s.w1 + 5, s.c1 - s.u + 5, 1e-9); bijna(s.w2 + 5, s.c2 - s.u + 5, 1e-9); const arbeid = s.u * (s.c1 - s.c2); assert.ok(naam === 'compressor' ? arbeid < 0 : arbeid > 0); assert.doesNotMatch(schoepView(naam, .4), /NaN|undefined/); }
});
test('scrollcompressor: raakpunten sluiten de kamers en het volume neemt lineair af', () => {
  assert.ok(S.INGEBOUWD > 1.8 && S.INGEBOUWD < 2.3);
  for (const t of [.05, .3, .62, .9]) {
    const r = S.scroll({koud: 0, warm: 45, rpm: 3000}, t); assert.ok(r.kamers.length);
    for (const k of r.kamers) for (const w of [0, 1]) { const q = S.kamer(k.c, w, r.dx, r.dy, 200), n = q.length; bijna(Math.hypot(q[0][0] - q[n - 1][0], q[0][1] - q[n - 1][1]) + 1, 1, 1e-6, 'binnenste raakpunt'); bijna(Math.hypot(q[n / 2 - 1][0] - q[n / 2][0], q[n / 2 - 1][1] - q[n / 2][1]) + 1, 1, 1e-6, 'buitenste raakpunt');
      const opp = Math.abs(q.reduce((s, [x, y], i) => { const [u, v] = q[(i + 1) % n]; return s + x * v - u * y; }, 0)) / 2; bijna(opp, S.kameropp(k.c), .005, 'kamer'); }
  }
});
test('expansieventiel: krachten in evenwicht en de fouten werken de goede kant op', () => {
  const p = {warmte: 60, veer: 4, tv: 0, fout: S.FOUT[0]};
  for (const warmte of [30, 60, 100]) for (const veer of [2, 6, 10]) { const r = S.ventiel({...p, warmte, veer}); bijna(r.pv, r.pe + r.veer, .01); assert.ok(r.open > 0 && !r.vloeistof); bijna(r.pe, druk(0)); }
  assert.ok(S.ventiel({...p, warmte: 90}).open > S.ventiel(p).open); assert.ok(S.ventiel({...p, veer: 8}).sh > S.ventiel(p).sh);
  assert.ok(S.ventiel({...p, fout: S.FOUT[1]}).vloeistof); assert.equal(S.ventiel({...p, fout: S.FOUT[2]}).open, 0);
});

test('elke proef tekent zonder fouten in elke weergave en elke keuze', () => {
  for (const m of alle) { const p0 = begin(m), keuzes = [p0, ...m.inputs.flatMap(i => (i.values ?? [i.min, i.max]).map(v => ({...p0, [i.id]: v})))];
    for (const p of keuzes) for (const overlay of m.overlays) for (const t of [0, .37]) { const r = m.model(p, t), svg = m.draw(p, r, t, {overlay, flow: true, labels: true}); assert.doesNotMatch(svg, /NaN|Infinity|undefined/, `${m.id}/${overlay} ${JSON.stringify(p)}`); for (const q of m.metrics(r, p)) assert.ok(typeof q.value === 'string' || Number.isFinite(q.value), `${m.id}: ${q.name}`); } }
});
test('elke proef heeft minstens 12 eerlijke modelvragen en kloppende rekenvragen', () => {
  for (const m of alle) {
    assert.ok(modelvragen(m).length >= 12, m.id); const s = sjablonen(m);
    for (const d of m.oefenen?.reken ?? []) assert.ok(s.some(x => x.id === 'reken:' + d.id), `${m.id}: ${d.id} doet niet mee`);
    for (const x of s) for (const hulp of [0, 1, 2]) { const v = maakVraag(m, x.id, hulp, maakRng(hulp * 97 + 5)); if (!v) continue; assert.doesNotMatch(JSON.stringify(v), /undefined|NaN|Infinity|\[object/, x.id);
      for (const st of v.stappen) if (st.soort === 'keuze') { assert.equal(new Set(st.opties.map(o => o.tekst)).size, st.opties.length); assert.equal(st.opties.filter(o => o.goed).length, 1); juistAntwoord(st); } else if (st.soort === 'getal') assert.ok(controleer(st, fmt(st.antwoord, 6)).goed);
      if (x.id.startsWith('reken:') && hulp === 2) { const d = m.oefenen.reken.find(r => 'reken:' + r.id === x.id); if (d) bijna(v.stappen.at(-1).antwoord, metingen(m, v.params, v.t).get(d.doel).value, .03, x.id); } }
  }
});
test('elke uitlegstap heeft een hulptekst of een reden, en elke animatie is gekeurd en gebruikt', () => {
  for (const [lessen, h, anim] of [[aandrijf, hA.HULP, hA.animaties], [wankel, hW.HULP, hW.animaties], [compound, hC.HULP, hC.animaties], [scroll, hS.HULP, hS.animaties], [turbine, hT, aR]]) {
    for (const m of lessen) { assert.equal(m.stapIds.length, m.steps.length, m.id); for (const id of m.stapIds) { const q = h[id]; assert.ok(q && (q.snap || q.meer || q.geen), id); } }
    const tekst = JSON.stringify(h); for (const [naam, a] of Object.entries(anim)) { keur(a); assert.ok(tekst.includes(`data-uh-anim=\\"${naam}\\"`), naam); }
    for (const v of h.vervolg) assert.ok(v.naar && v.waarom);
  }
});
test('de nieuwe pagina’s hebben de vaste onderdelen en laden niets van buiten', () => {
  for (const f of ['transmissielab/aandrijflijn', 'motorenlab/wankel', 'stoomlab/compound', 'warmtepomplab/scroll-en-ventiel']) {
    const s = readFileSync(new URL(`../../site/techniek/${f}.html`, import.meta.url), 'utf8');
    assert.match(s, /\| Oefenlab<\/title>/); assert.match(s, /terug\.js/); assert.match(s, /Voor de docent/); assert.doesNotMatch(s, /src="https?:/);
    for (const [, b] of s.matchAll(/<img src="([^"]+)"/g)) readFileSync(new URL(`../../site/techniek/${f.split('/')[0]}/${b}`, import.meta.url));
  }
});
