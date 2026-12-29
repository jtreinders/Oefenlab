// Drukvat, rook en regenwater, warmte terugwinnen (issue #2759): model, tekening, vragen, hulp en pagina.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {keur} from './animatie-keuring.mjs';
import {sjablonen, modelvragen, maakVraag, maakRng, controleer, juistAntwoord, fmt, metingen} from '../../site/techniek/oefenen/motor.js';
import {vat} from '../../site/techniek/procesindustrielab/veiligheid.js';
import {balans} from '../../site/techniek/gebouwinstallatielab/verspreiding.js';
import {lessen as druk, drukvat} from '../../site/techniek/procesindustrielab/drukvatlessen.js';
import {lessen as huis, rook, regen} from '../../site/techniek/gebouwinstallatielab/rookregenlessen.js';
import {lessen as warmte, terugwinnen} from '../../site/techniek/installatietechnieklab/terugwinlessen.js';
import * as hD from '../../site/techniek/procesindustrielab/drukvathulp.js';
import * as hR from '../../site/techniek/gebouwinstallatielab/rookregenhulp.js';
import * as hT from '../../site/techniek/installatietechnieklab/terugwinhulp.js';

const bijna = (a, b, tol = 1e-6, wat = '') => assert.ok(Math.abs(a - b) <= tol, `${wat} ${a} ≠ ${b}`);
const alle = [...druk, ...huis, ...warmte], begin = m => Object.fromEntries(m.inputs.map(i => [i.id, i.value]));

test('drukvat: gasbalans, stabiel bij doel 3 en ontlasten boven druk 5', () => {
  for (const storing of druk[0].inputs[0].values) for (const doel of [2, 3, 4.5, 5]) for (let tijd = 0; tijd <= 24; tijd++) {
    const s = drukvat({storing, doel, tijd}); bijna(s.p, 3 + s.toe - s.uit - s.veilig); assert.ok(s.p > 1 && s.p <= 5.5 + 1e-9);
  }
  bijna(drukvat({storing: 'Geen', doel: 3, tijd: 10}).p, 3);
  bijna(drukvat({storing: 'Afvoer dicht', doel: 3, tijd: 5}).lift, 0); bijna(drukvat({storing: 'Afvoer dicht', doel: 3, tijd: 6}).lift, .5);
  bijna(drukvat({storing: 'Afvoer dicht', doel: 3, tijd: 24}).p, 5.5);
  // De uitleg zegt dat de veiligheidsklep ook bij een meetfout opent, en de vraag noemt de meting 3,22.
  for (const tijd of [20, 24]) { const s = drukvat({storing: 'Meting te laag', doel: 4, tijd}); assert.ok(s.lift > .1, 'klep open'); bijna(s.meting, 3.22, .005); assert.ok(s.regel > 0 && s.regel < .5); }
});
test('rook en regen: niets verdwijnt en de getallen uit de uitleg kloppen', () => {
  for (const deur of [0, 10, 50, 100]) for (let tijd = 0; tijd <= 40; tijd++) { const s = rook({deur, tijd}); bijna(s.samen, Math.min(tijd, 10)); assert.ok(s.b <= s.a + 1e-9); if (!deur) bijna(s.b, 0); }
  bijna(rook({deur: 100, tijd: 2}).b, .12); assert.ok(rook({deur: 20, tijd: 30}).b > 2);
  for (let r = 0; r <= 100; r += 10) for (let grond = 0; grond <= 60; grond += 5) for (const tijd of [0, 1, 7, 20, 40]) { const s = regen({regen: r, grond, tijd}); bijna(s.vat + s.put + s.bodem + s.straat, s.gevallen, 1e-6); assert.ok(s.rioolNu <= 30 + 1e-6 && s.bodemNu <= grond + 1e-6); }
  bijna(regen({regen: 60, grond: 20, tijd: 20}).vat, 1000, 1e-6); bijna(regen({regen: 60, grond: 20, tijd: 20}).straat, 0, 1e-6); bijna(regen({regen: 60, grond: 20, tijd: 21}).straatNu, 50, 1e-6);
  bijna(regen({regen: 60, grond: 0, tijd: 10}).vat, 700, 1e-6); bijna(regen({regen: 30, grond: 20, tijd: 40}).vat, 0, 1e-6); bijna(regen({regen: 10, grond: 60, tijd: 30}).bodem, 0);
});
test('warmte terugwinnen: energiebalans, grenzen en de drie genoemde vermogens', () => {
  for (let ntu = 0; ntu <= 6; ntu += .25) for (let minimaal = 5; minimaal <= 60; minimaal += 5) { const s = terugwinnen({ntu, minimaal}); bijna(100 - s.warmUit, s.koudUit - 20); assert.ok(s.verschil >= minimaal - 1e-9 && s.rest >= -1e-9 && s.verlies >= -1e-9); }
  for (const [ntu, q] of [[0, 0], [1, 40], [2, 53.333], [3, 60]]) bijna(terugwinnen({ntu, minimaal: 10}).q, q, .001);
  bijna(terugwinnen({ntu: 6, minimaal: 40}).q, 40);
});
test('de losse proef en de pagina gebruiken hetzelfde model; elke tijdstap is één klik op Stap', () => {
  assert.equal(drukvat({storing: 'Geen', doel: 4, tijd: 24}, .08 * 7).stap, 7); assert.equal(drukvat({storing: 'Geen', doel: 4, tijd: 5}, .08 * 7).stap, 5);
  bijna(drukvat({storing: 'Afvoer dicht', doel: 4, tijd: 9}).p, vat(1, 4, 9).p); bijna(rook({deur: 100, tijd: 9}).b, balans(1, 0, 0, 9).b);
});
test('elke proef tekent zonder fouten in elke weergave en elke keuze', () => {
  for (const m of alle) { const p0 = begin(m), keuzes = [p0, ...m.inputs.flatMap(i => (i.values ?? [i.min, i.max]).map(v => ({...p0, [i.id]: v}))), ...m.steps.map(s => ({...p0, ...s[4]}))];
    for (const p of keuzes) for (const overlay of m.overlays) for (const t of [0, .37, 99]) { const r = m.model(p, t), svg = m.draw(p, r, t, {overlay, flow: true, labels: true}); assert.doesNotMatch(svg, /NaN|Infinity|undefined/, `${m.id}/${overlay} ${JSON.stringify(p)}`); for (const q of m.metrics(r, p)) assert.ok(typeof q.value === 'string' || Number.isFinite(q.value), `${m.id}: ${q.name}`); } }
});
test('elke proef heeft minstens 12 eerlijke modelvragen, kloppende rekenvragen en een hint die niets verklapt', () => {
  for (const m of alle) {
    assert.ok(modelvragen(m).length >= 12, `${m.id}: ${modelvragen(m).length}`); const s = sjablonen(m);
    for (const d of m.oefenen.reken) assert.ok(s.some(x => x.id === 'reken:' + d.id), `${m.id}: ${d.id} doet niet mee`);
    for (const x of s) for (const hulp of [0, 1, 2]) for (const zaad of [5, 71]) { const v = maakVraag(m, x.id, hulp, maakRng(hulp * 97 + zaad)); if (!v) continue; assert.doesNotMatch(JSON.stringify(v), /undefined|NaN|Infinity|\[object/, x.id);
      for (const st of v.stappen) if (st.soort === 'keuze') { assert.equal(new Set(st.opties.map(o => o.tekst)).size, st.opties.length); assert.equal(st.opties.filter(o => o.goed).length, 1); for (const [i, o] of st.opties.entries()) if (!o.goed) assert.ok(controleer(st, i).tekst.length > 10); if (x.id.startsWith('eigen:')) assert.ok(!st.hint.includes(juistAntwoord(st)), x.id); } else if (st.soort === 'getal') assert.ok(controleer(st, fmt(st.antwoord, 6)).goed);
      if (x.id.startsWith('reken:')) { const d = m.oefenen.reken.find(r => 'reken:' + r.id === x.id), a = v.stappen.at(-1), w = metingen(m, v.params, v.t).get(d.doel).value; if (d) assert.ok(Math.abs(a.antwoord - w) <= Math.max(a.tol, 1e-9), `${x.id}: ${a.antwoord} ≠ ${w}`); } }
  }
});
test('elke uitlegstap heeft een hulptekst of een reden, en elke animatie is gekeurd en gebruikt', () => {
  for (const [lessen, h] of [[druk, hD], [huis, hR], [warmte, hT]]) {
    for (const m of lessen) { assert.equal(m.stapIds.length, m.steps.length, m.id); for (const id of m.stapIds) { const q = h.HULP[id]; assert.ok(q && (q.snap || q.meer || q.geen), id); } }
    const tekst = JSON.stringify(h.HULP); for (const [naam, a] of Object.entries(h.animaties)) { keur(a); assert.ok(tekst.includes(`data-uh-anim=\\"${naam}\\"`), naam); }
    for (const [, naam] of tekst.matchAll(/data-uh-anim=\\"([^\\]+)/g)) assert.ok(h.animaties[naam], naam);
  }
});
test('de pagina’s hebben de vaste onderdelen, laden niets van buiten en zijn vanaf het lab te vinden', () => {
  for (const [map, f, id] of [['procesindustrielab', 'drukvat', 'drukvat'], ['gebouwinstallatielab', 'rook-en-regenwater', 'rook'], ['installatietechnieklab', 'warmte-terugwinnen', 'terugwinnen']]) {
    const lees = b => readFileSync(new URL(`../../site/techniek/${map}/${b}`, import.meta.url), 'utf8'), s = lees(f + '.html');
    assert.match(s, /\| Oefenlab<\/title>/); assert.match(s, /terug\.js/); assert.match(s, /Voor de docent/); assert.doesNotMatch(s, /src="https?:/);
    for (const [, b] of s.matchAll(/<img src="([^"]+)"/g)) readFileSync(new URL(`../../site/techniek/${map}/${b}`, import.meta.url));
    const lab = lees('index.html'); assert.ok(lab.includes(`${f}.html#${id}/oefen`)); assert.ok(lab.includes('id="proef30"'));
  }
});
