// Snelle modeltests voor Meetkundig construeren: node --test bronnen/construeren/tests/model.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../../site/wiskunde/construeren/model.js';

const zaad = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const lijn = (a, b) => ({soort: 'lijn', a, b});
const cirkel = (m, r) => ({soort: 'cirkel', m, r});
const lood = (p, o) => { const d = {x: o.b.x - o.a.x, y: o.b.y - o.a.y}; return lijn(p, {x: p.x - d.y, y: p.y + d.x}); };
const vind = (objs, naam) => objs.find(o => o.soort === 'punt' && o.naam === naam);

/** Bouw een opdracht na zoals een leerling dat zou doen, en controleer elke stap en de foutmeldingen. */
function speel(opdr, acties) {
  const objs = [...opdr.gegeven];
  for (const a of acties) {
    assert.equal(opdr.fout(objs, a), null, `${opdr.soort}: goede handeling wordt afgekeurd`);
    objs.push(a);
  }
  return objs;
}
function middelloodlijn(A, B) {
  const r = M.afst(A, B) * 0.7, c1 = cirkel(A, r), c2 = cirkel(B, r), s = M.snijpunten(c1, c2);
  return [c1, c2, lijn(s[0], s[1])];
}
function bissectrice(A, P, Q) {
  const c = cirkel(A, 2.5), p = M.snijpunten(c, {soort: 'straal', a: A, b: P})[0], q = M.snijpunten(c, {soort: 'straal', a: A, b: Q})[0];
  const r = M.afst(p, q) * 0.8, c1 = cirkel(p, r), c2 = cirkel(q, r);
  const S = M.snijpunten(c1, c2).sort((u, v) => M.afst(v, A) - M.afst(u, A))[0];
  return [c, c1, c2, lijn(A, S)];
}

test('snijpunten', () => {
  const s = M.snijpunten(cirkel({x: 0, y: 0}, 5), cirkel({x: 6, y: 0}, 5));
  assert.equal(s.length, 2); assert.ok(Math.abs(s[0].x - 3) < 1e-9 && Math.abs(Math.abs(s[0].y) - 4) < 1e-9);
  assert.equal(M.snijpunten(cirkel({x: 0, y: 0}, 2), cirkel({x: 6, y: 0}, 2)).length, 0);
  assert.equal(M.snijpunten({soort: 'lijnstuk', a: {x: 0, y: 0}, b: {x: 2, y: 0}}, lijn({x: 3, y: -1}, {x: 3, y: 1})).length, 0, 'buiten het lijnstuk');
  assert.equal(M.snijpunten({soort: 'straal', a: {x: 0, y: 0}, b: {x: 1, y: 0}}, cirkel({x: 0, y: 0}, 2)).length, 1, 'straal snijdt één keer');
});

test('alle opdrachten zijn op te lossen, stap voor stap', () => {
  const r = zaad(5);
  for (let i = 0; i < 60; i++) {
    for (const level of [1, 2, 3, 4, 5, 6]) {
      const o = M.maakOpdracht(level, r);
      const P = n => vind(o.gegeven, n);
      let acties = [];
      if (o.soort === 'afstand') acties = [lood(P('P'), o.gegeven[0])];
      if (o.soort === 'middelloodlijn') acties = middelloodlijn(P('A'), P('B'));
      if (o.soort === 'bissectrice') { const benen = o.gegeven.filter(g => g.soort === 'straal'); acties = bissectrice(P('A'), benen[0].b, benen[1].b); }
      if (o.soort === 'omgeschreven') { const [A, B, C] = ['A', 'B', 'C'].map(P), m = M.omMiddelpunt(A, B, C); acties = [...middelloodlijn(A, B), ...middelloodlijn(B, C), cirkel(m, M.afst(m, A))]; }
      if (o.soort === 'ingeschreven') { const [A, B, C] = ['A', 'B', 'C'].map(P), I = M.inMiddelpunt(A, B, C), zijde = {a: A, b: B}; acties = [...bissectrice(A, B, C), ...bissectrice(B, A, C), lood(I, zijde), cirkel(I, M.afstandTotLijn(I, zijde))]; }
      if (o.soort === 'zwaartelijn' || o.soort === 'hoogtelijn') {
        const hoek = ['A', 'B', 'C'].map(P).find(p => o.opdracht.includes('uit ' + p.naam));
        const [p, q] = ['A', 'B', 'C'].map(P).filter(x => x !== hoek);
        acties = o.soort === 'zwaartelijn' ? [...middelloodlijn(p, q), lijn(hoek, M.midden(p, q))] : [lood(hoek, {a: p, b: q})];
      }
      const objs = speel(o, acties);
      const nodig = o.vraag ? o.stappen.length - 1 : o.stappen.length;
      assert.ok(M.stapNu(o, objs) >= nodig, `${o.soort}: niet af (stap ${M.stapNu(o, objs)})`);
      assert.equal(M.stapNu(o, o.gegeven), 0, `${o.soort}: begint niet bij stap 0`);
      if (o.vraag) assert.ok(Math.abs(o.vraag.antwoord - M.afstandTotLijn(P('P'), o.gegeven[0])) <= 0.06);
    }
  }
});

test('foute handelingen krijgen gerichte feedback', () => {
  const o = M.maakOpdracht(2, zaad(9)), A = vind(o.gegeven, 'A'), B = vind(o.gegeven, 'B'), d = M.afst(A, B);
  assert.match(o.fout(o.gegeven, cirkel(A, d * 0.3)), /te klein/);
  assert.match(o.fout(o.gegeven, cirkel({x: 1, y: 1}, 3)), /in A of in B/);
  assert.match(o.fout([...o.gegeven, cirkel(A, d * 0.7)], cirkel(B, d * 0.9)), /dezelfde opening/);
  assert.match(o.fout(o.gegeven, lijn(A, B)), /niet de middelloodlijn/);
  const b = M.maakOpdracht(3, zaad(4)), Ab = vind(b.gegeven, 'A'), benen = b.gegeven.filter(g => g.soort === 'straal');
  assert.match(b.fout(b.gegeven, lijn(Ab, benen[0].b)), /niet in twee gelijke delen/);
});

test('meetkundige punten van een driehoek', () => {
  const T = M.driehoek(zaad(2)), {A, B, C} = T, O = M.omMiddelpunt(A, B, C), I = M.inMiddelpunt(A, B, C);
  assert.ok(Math.abs(M.afst(O, A) - M.afst(O, B)) < 1e-9 && Math.abs(M.afst(O, A) - M.afst(O, C)) < 1e-9);
  const z = [{a: A, b: B}, {a: B, b: C}, {a: C, b: A}].map(s => M.afstandTotLijn(I, s));
  assert.ok(Math.abs(z[0] - z[1]) < 1e-9 && Math.abs(z[0] - z[2]) < 1e-9);
  const S = M.driehoek(zaad(2), true);
  assert.ok(Math.max(M.hoekIn(S.A, S.B, S.C), M.hoekIn(S.B, S.A, S.C), M.hoekIn(S.C, S.A, S.B)) > 90, 'stompe driehoek');
});

test('kennisvragen en demo’s', () => {
  const r = zaad(13);
  for (let i = 0; i < 100; i++) { const v = M.maakOpdracht(7, r); assert.ok(v.keuze.includes(v.antwoord)); assert.equal(new Set(v.keuze).size, v.keuze.length); }
  for (const s of ['afstand', 'middelloodlijn', 'bissectrice', 'omgeschreven', 'ingeschreven', 'zwaartelijn', 'hoogtelijn']) assert.ok(M.demo(s).stappen.length >= 1, s);
});
