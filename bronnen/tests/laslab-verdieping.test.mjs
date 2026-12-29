/* Verdieping van Lassen (opdracht C2): staal rond de las, hoektaster, keuze van de methode, vergelijken, dichtbij-beeld,
   vragen zonder herhaling en de hulpknoppen met animaties. Draai: node --test bronnen/tests/laslab-verdieping.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const L = '../../site/techniek/laslab/', pad = f => new URL(L + f, import.meta.url), lees = f => readFileSync(pad(f), 'utf8');
const [K, T, S, I, V, F, A, P, O, N] = await Promise.all(['kern', 'toortsen', 'lasstructuur', 'inspectiekeuze', 'vergelijken', 'fotos', 'verdiepinganimaties', 'lasprocessen', 'onderzoek', 'lasinspectie'].map(f => import(L + f + '.js')));
const { HULP } = await import(L + 'verdiepinghulp.js');
const { keur } = await import('./animatie-keuring.mjs');
const MODULES = [P.laserModule, P.gasModule, P.poederModule, P.roerModule, V.vergelijkModule, S.structuurModule, N.lasfoutModule, I.keuzeModule, N.visueelModule, O.penetrantModule, O.magneetModule, O.echoModule, I.hoektasterModule, O.radioModule];
const rng = seed => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
const bijna = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);

test('staal rond de las: richting van warmte, dikte, koolstof en voorverwarmen', () => {
  const m = (staal, warmte, dikte, voorwarm) => S.structuurModel({ staal, warmte, dikte, voorwarm, afstand: 0 }, 11);
  const [zacht, sterk, hard] = Object.keys(S.STALEN);
  const basis = m(sterk, 1.2, 20, 20);
  assert.ok(basis.t85 > 3 && basis.t85 < 12, `t8/5 = ${basis.t85}`);
  assert.ok(m(sterk, 2, 20, 20).t85 > basis.t85, 'meer warmte: langzamer afkoelen');
  assert.ok(m(sterk, 1.2, 10, 20).t85 > basis.t85, 'dunnere plaat: langzamer afkoelen');
  assert.ok(m(sterk, 1.2, 20, 200).t85 > basis.t85, 'voorverwarmen: langzamer afkoelen');
  assert.ok(m(hard, 1.2, 20, 20).hardheid > basis.hardheid && basis.hardheid > m(zacht, 1.2, 20, 20).hardheid, 'meer koolstof: harder');
  assert.ok(m(hard, 1.2, 20, 200).hardheid < m(hard, 1.2, 20, 20).hardheid, 'voorverwarmen maakt minder hard');
});
test('hoektaster: echo bij de juiste hoek en diepte uit de geluidsweg, ook na het kaatsen', () => {
  const best = (fout, hoek) => Math.max(...Array.from({ length: 90 }, (_, a) => I.hoektasterModel({ fout, hoek, afstand: a }, 5).hoogte));
  const [flank, porie] = Object.keys(I.lasfouten);
  assert.ok(best(flank, '60°') > .95, '60° treft de flank van 30° recht'); assert.ok(best(flank, '45°') < .5 * best(flank, '60°'));
  for (const hoek of ['45°', '60°', '70°']) for (let a = 0; a < 90; a++) {
    const s = I.hoektasterModel({ fout: porie, hoek, afstand: a }, 5); if (!s.gezien) continue;
    bijna(s.been ? 2 * I.PLAATDIKTE - s.gevouwen : s.gevouwen, s.fout.z, 1e-9); bijna(s.looptijd * I.SCHUIFGOLF, 2 * s.weg, 1e-9);
  }
  assert.equal(A.vouwdiepte(A.VOUW), 20); assert.equal(A.vouwdiepte({ d: 30, s: 40, cos: .5 }), 20);
});
test('keuze van de methode: elke fout is met een methode te vinden en geen methode vindt alles', () => {
  const k = (fout, methode, materiaal = 'Constructiestaal') => I.keuzeModel({ fout, methode, materiaal }, 5).oordeel, F_ = Object.keys(I.DEFECTEN), M_ = Object.keys(I.METHODEN);
  for (const f of F_) assert.ok(M_.some(m => k(f, m) === 'Goed'), f);
  for (const m of M_) assert.ok(F_.some(f => k(f, m) !== 'Goed'), m);
  assert.equal(k(F_[0], 'Magnetisch (MT)', 'Aluminium'), 'Niet');
});
test('van dichtbij: geldige tekening voor alle methoden en instellingen, meer warmte is dieper', () => {
  for (const m of K.METHODEN) for (const stand of [0, .5, 1]) for (const t of [0, .4, 1.3, 7.7]) for (const namen of [true, false]) {
    const tus = ([a, b]) => a + (b - a) * stand, o = m.id === 'punt' ? { I: tus(m.I), t: tus(m.t) } : { U: tus(m.U), I: tus(m.I), v: tus(m.v), d: 2 + 8 * stand };
    const svg = T.dichtbij({ m: m.id, o, r: K.rups(m, o), t, weg: t * 40, namen });
    assert.ok(!/NaN|undefined|Infinity/.test(svg), `${m.id} ${stand} ${t}`);
    assert.equal((svg.match(/<g[ >]/g) || []).length, (svg.match(/<\/g>/g) || []).length);
    if (namen && t === 0) for (const d of K.DICHTDELEN[m.id].filter(d => !['klont', 'zone', 'boog'].includes(d))) assert.ok(svg.includes(`data-deel="${d}"`), `${m.id}: ${d}`);
  }
  const m = K.methode('mag'), b = I_ => { const o = { U: 20, I: I_, v: 5, d: 8 }; return T.badmaten(o, K.rups(m, o)); };
  assert.ok(b(180).diep > b(100).diep && b(180).zone >= b(180).diep);
  assert.deepEqual([K.boogsoort(18, 130), K.boogsoort(25, 220), K.boogsoort(30, 280)], ['kortsluit', 'tussen', 'sproei']);
  assert.deepEqual([.05, .2, .4, .7, .95].map(f => T.puntfase(f).nr), [0, 1, 2, 3, 4]);
});
test('elke uitleg van een onderdeel bestaat', () => {
  for (const m of K.METHODEN) for (const d of K.DICHTDELEN[m.id]) assert.ok({ ...K.ONDERDELEN[m.id], ...K.DICHTBIJ[m.id] }[d]?.wat, `${m.id}: ${d}`);
});
test('een ronde van tien vragen heeft geen dubbele vraag', () => {
  for (let n = 1; n <= 8; n++) for (let ronde = 0; ronde < 60; ronde++) {
    const r = rng(ronde * 977 + n), gehad = new Set(), l = Array.from({ length: 10 }, () => K.sleutel(K.maakVraag(n, r, gehad)));
    assert.equal(new Set(l).size, 10, `niveau ${n}, ronde ${ronde}`);
  }
});
test('herkennen: het beeld verraadt de methode niet en de fotovragen bestaan', () => {
  const r = rng(5), index = lees('index.html');
  for (let i = 0; i < 400; i++) { const q = K.maakVraag(1, r); assert.ok(q.beeld.leeg || q.beeld.voorAntwoord); if (q.beeld.voorAntwoord) assert.ok(q.beeld.ziet && !/MIG|MAG|TIG|BMBE|puntlas/.test(q.beeld.ziet)); }
  for (const f of K.FOTOVRAGEN) assert.match(index, new RegExp(`\\{id:'${f.foto}'[^\\n]*foto:\\{`));
});
test('foto’s: bestand, licentie en bron zijn vastgelegd', () => {
  const csv = lees('beelden/bronnen.csv').trim().split('\n').slice(1).map(x => x.split(';'));
  for (const rij of csv) { assert.equal(rij.length, 7, rij[0]); assert.ok(existsSync(pad('beelden/' + rij[0])), rij[0]); }
  for (const f of Object.values(F.FOTO)) { const rij = csv.find(x => x[0] === f.bestand); assert.ok(rij, f.bestand); assert.deepEqual([rij[1], rij[2], rij[4], rij[5]], [f.maker, f.bron, f.licentie, f.link]); }
});
test('hulpknoppen: elke uitlegstap is beoordeeld en elke animatie wordt één keer gebruikt', () => {
  const ids = MODULES.flatMap(m => { assert.equal(m.stapIds?.length, m.steps.length, m.id); return m.stapIds; });
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) { const h = HULP[id]; assert.ok(h, id); assert.ok(h.geen || h.snap || h.meer, id); }
  assert.deepEqual(Object.keys(HULP).filter(k => k !== 'vervolg' && !ids.includes(k)), []);
  const tekst = lees('verdiepinghulp.js') + lees('uitleghulp.js'), eigen = Object.values(A).filter(a => a?.beeld), bron = lees('verdiepinganimaties.js');
  eigen.forEach(a => keur(a));
  const namen = [...bron.slice(bron.lastIndexOf('registreer({')).matchAll(/'([a-z0-9-]+)':/g)].map(m => m[1]);
  assert.equal(namen.length, eigen.length);
  for (const n of namen) { assert.ok(window.UitlegHulp.animaties[n], n); assert.equal(tekst.split(`anim('${n}')`).length + tekst.split(`data-uh-anim="${n}"`).length, 3, n); }
});
test('hulptekst met getallen klopt', () => {
  bijna(A.thee(0, 15), 90, 1e-9); assert.ok(A.thee(.5, 55) > A.thee(.5, 15));
  bijna(5900 / 340, 17.4, .1); assert.ok(HULP['ultrasoon-echo'].snap.includes('ruim 17'));
  assert.ok(HULP['hoektaster-diepte'].snap.includes('2 × 30 − 40 = 20 mm'));
});
