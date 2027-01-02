/* Technisch tekenen – koppelt kern, beeld en uitleg aan de motor van de onderbouwroutes. */
import * as K from './kern.js';
import {teken, optie, cameraKnoppen, draai} from './beeld.js';
import {SOORTEN, stippen} from './soorten.js';
import {WALK, VB} from './uitleg.js';
import {startRoute} from '../onderbouw/route.js';
import {komma} from '../onderbouw/vraag.js';
import '../../gedeeld/uitleghulp.js';   // vóór de hulpteksten: die melden er hun animaties aan
import {HULP} from './uitleghulp.js';

const VOORBEELD = {trap: ['Trap', [[1, 1, 1], [2, 2, 2], [3, 3, 3]]], brug: ['Toren en muur', [[3, 1, 1], [0, 0, 1], [0, 0, 2]]], bank: ['Bank', [[1, 1, 1], [2, 2, 2], [0, 0, 0]]], vb: ['Uit de uitleg', [...VB, [0, 0, 0]]], leeg: ['Leeg', [[0, 0, 0], [0, 0, 0], [0, 0, 0]]]};
const kopie = h => h.map(r => [...r]);
const bouwer = V => ({soort: 'eigen',
  html: `<h3>Bouw van boven</h3><p class="small">Klik om te stapelen: 1, 2, 3 en weer 0. De voorkant zit onder.</p><div class="hokjes boven getal" style="--k:3" role="group" aria-label="Bovenkant van je model">${[2, 1, 0].map(y => V.h[y].map((v, x) => `<button type="button" data-v="${y},${x}" class="${v ? 'vol' : ''}" aria-label="Rij ${3 - y} van achter, kolom ${x + 1}: ${v} hoog">${v || ''}</button>`).join('')).join('')}</div><p class="small voorkant">▲ voorkant</p>`,
  koppel: (el, V, bij, hertekenen) => el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const [y, x] = b.dataset.v.split(',').map(Number); V.h[y][x] = (V.h[y][x] + 1) % 4; V.vb = ''; hertekenen(); document.querySelector(`[data-eigen] [data-v="${y},${x}"]`)?.focus(); })});
const teller = h => h.flat().reduce((a, b) => a + b, 0);
const ISOH = {'een': ['Eén blokje', [[1]]], hoek: ['Hoek', [[1, 2], [0, 1]]], muur: ['Muurtje', [[1, 1, 2]]], blok: ['Blok met hap', [[1, 2], [2, 2]]]};
let isoS = {};   // de tekening bij Vrij proberen blijft staan zolang de pagina open is

startRoute({
  app: 'technisch-tekenen', onderdelen: K.ONDERDELEN, soorten: SOORTEN, walk: WALK, hulp: HULP, teken,
  camera: {draai, knoppen: cameraKnoppen},
  maakVraag: (o, r, stand) => K.maakVraag(o, r, stand, optie),
  start: () => ({beeld: {scene: 'blad', h: VB}, titel: 'Voor, links en boven', tekst: 'Kies een onderdeel.'}),
  vrij: {
    begin: {scene: 'bouw', h: kopie(VOORBEELD.vb[1]), vb: 'vb', iso: 'een', B: 90, H: 50, b: 35, hh: 20, d: 15, gat: true, ding: 'een kast', papier: 14, n: 10, hol: 'blind', y: 2},
    scenes: [{id: 'bouw', n: 'Bouw een model', t: 'Stapel blokjes en bekijk de drie aanzichten.'}, {id: 'iso', n: 'Teken in 3D op stippen', t: 'Teken een model na op stippenpapier.'}, {id: 'maat', n: 'Maten zetten', t: 'Verander de plaat en kijk hoe de maatlijnen meegaan.'}, {id: 'schaal', n: 'Tekenen op schaal', t: 'Kies een voorwerp en een schaal.'}, {id: 'snede', n: 'Zaag een blok door', t: 'Schuif het zaagvlak door het blok.'}],
    bediening: (V, s) => s.id === 'bouw' ? [{soort: 'lijst', k: 'vb', label: 'Begin met een voorbeeld', opties: [...(V.vb ? [] : [['', 'Eigen model']]), ...Object.entries(VOORBEELD).map(([k, v]) => [k, v[0]])], na: V => { if (V.vb) V.h = kopie(VOORBEELD[V.vb][1]); }}, bouwer(V)]
      : s.id === 'iso' ? [{soort: 'knoppen', k: 'iso', label: 'Model', opties: Object.entries(ISOH).map(([k, v]) => [k, v[0]]), na: () => { isoS = {}; }}, {soort: 'eigen', html: stippen.html({h: ISOH[V.iso][1], deel: 0}, isoS) + '<div class="fb" data-fb aria-live="polite"></div>', koppel: el => { const fb = el.querySelector('[data-fb]'), zeg = (k, t) => { fb.className = 'fb ' + k; fb.innerHTML = t; }; stippen.koppel(el, {h: ISOH[V.iso][1]}, isoS, {goed: () => zeg('good', '<b>Goed!</b> Je tekening klopt met het model.'), mis: t => zeg('bad', `<b>Nog niet goed.</b> ${t}`), meld: t => zeg('hint', t)}); }}]
      : s.id === 'maat' ? [{soort: 'schuif', k: 'B', label: 'Hele breedte', min: 60, max: 100, step: 5, toon: x => x + ' mm', na: V => { V.b = Math.min(V.b, V.B - 25); }}, {soort: 'schuif', k: 'H', label: 'Hele hoogte', min: 40, max: 60, step: 5, toon: x => x + ' mm'}, {soort: 'schuif', k: 'b', label: 'Breedte van de lage kant', min: 15, max: 60, step: 5, toon: x => x + ' mm', na: V => { V.b = Math.min(V.b, V.B - 25); }}, {soort: 'schuif', k: 'hh', label: 'Hoogte van de lage kant', min: 10, max: 30, step: 5, toon: x => x + ' mm'}, {soort: 'knoppen', k: 'gat', label: 'Gat', opties: [[true, 'met gat'], [false, 'zonder gat']]}]
      : s.id === 'schaal' ? [{soort: 'lijst', k: 'ding', label: 'Voorwerp', opties: K.DINGEN.map(d => [d[0], d[0]]), na: V => { const d = K.DINGEN.find(x => x[0] === V.ding); V.n = d[1]; V.papier = d[2][0]; }}, {soort: 'lijst', k: 'n', label: 'Schaal', opties: [.2, .5, 1, 2, 5, 10, 20, 50, 100].map(n => [n, K.schaalNaam(n)])}, {soort: 'schuif', k: 'papier', label: 'Lengte op papier', min: 3, max: 18, step: .5, toon: x => komma(x) + ' cm'}]
      : [{soort: 'lijst', k: 'hol', label: 'Voorwerp', opties: K.HOL.map(x => [x.id, x.naam[0].toUpperCase() + x.naam.slice(1)])}, {soort: 'schuif', k: 'y', label: 'Zaagvlak', min: 0, max: 4, step: 1, toon: x => x ? `na rij ${x} van 5` : 'nog niet gezaagd'}],
    toestand: (V, s) => {
      if (s.id === 'bouw') { const leeg = !teller(V.h), m = K.stapel(V.h); return {beeld: {scene: 'model', h: V.h, toonA: leeg ? [] : K.AANZICHTEN}, titel: leeg ? 'Zet een blokje neer' : `${teller(V.h)} blokjes`, tekst: 'Draai het model met de knoppen of door te slepen.', rijen: leeg ? [] : [['breed', m.nx - [0, 1, 2].filter(x => !V.h.some(r => r[x])).length], ['diep', V.h.filter(r => r.some(Boolean)).length], ['hoogste stapel', Math.max(...V.h.flat())]], uit: leeg ? '' : 'Verplaats een blokje naar achteren. Het vooraanzicht blijft vaak gelijk, het bovenaanzicht verandert.'}; }
      if (s.id === 'iso') return {beeld: {scene: 'model', h: ISOH[V.iso][1], vast: true}, titel: ISOH[V.iso][0], tekst: 'Zo zie je het model van linksvoor en van boven.'};
      if (s.id === 'maat') { const p = {B: V.B, H: V.H, b: V.b, h: V.hh, d: V.d}; return {beeld: {scene: 'maten', p, maten: ['B', 'H', 'b', 'h'], gat: V.gat}, titel: `Plaat van ${V.B} bij ${V.H}`, tekst: 'Alle maten zijn in millimeter.', rijen: [['breedte van het hoge deel', `${V.B} − ${V.b} = ${V.B - V.b} mm`], ['hoogte van de opstap', `${V.H} − ${V.hh} = ${V.H - V.hh} mm`]], uit: 'Maten die je kunt uitrekenen, zet je er meestal niet bij. Zo kunnen twee maten elkaar nooit tegenspreken.'}; }
      if (s.id === 'schaal') { const e = Math.round(V.papier * V.n * 10) / 10; return {beeld: {scene: 'schaal', papier: V.papier, n: V.n, ding: V.ding, echt: e}, titel: `Schaal ${K.schaalNaam(V.n)}`, tekst: V.n > 1 ? 'De tekening is kleiner dan het voorwerp.' : V.n < 1 ? 'De tekening is groter dan het voorwerp.' : 'De tekening is even groot als het voorwerp.', rijen: [['op papier', komma(V.papier) + ' cm'], ['in het echt', komma(e) + ' cm']], uit: V.n >= 1 ? `1 cm op papier is ${V.n} cm in het echt.` : `${1 / V.n} cm op papier is 1 cm in het echt.`}; }
      const x = K.HOL.find(q => q.id === V.hol); return {beeld: {scene: 'snede', id: V.hol, y: V.y}, titel: x.naam[0].toUpperCase() + x.naam.slice(1), tekst: 'De gearceerde vakken zijn doorgezaagd materiaal.', uit: V.y === 0 ? 'Je kijkt nu tegen de voorkant. Schuif het zaagvlak naar achteren.' : 'Het zaagvlak zit telkens op een andere plek. Kies de plek waar je het gat of de holte het best ziet.'};
    }
  }
});
