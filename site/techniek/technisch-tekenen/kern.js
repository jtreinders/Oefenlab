/* Technisch tekenen – rekenkern. Geen DOM; getest in bronnen/techniek-onderbouw/tests/technisch-tekenen.test.mjs.

   Assen: x naar rechts, y naar achteren, z omhoog. Vakje (x, y, z) is een kubus met zijde 1.
   Een model is {nx, ny, nz, vol(x, y, z)}. Een bouwsel van gestapelde blokjes komt uit een hoogtekaart h[y][x]; y = 0 is de voorste rij.
   Aanzichten: voor (kijken naar +y), links (kijken naar +x, de voorkant zit dan rechts) en boven (de voorkant zit onder).
   Op het blad staan ze volgens de Europese methode: links staat rechts van voor, boven staat onder voor. */
import {keuze, getal, kies, schud, komma} from '../onderbouw/vraag.js';

export const NAAM = {voor: 'vooraanzicht', links: 'linkerzijaanzicht', boven: 'bovenaanzicht'};
export const RICHTING = {voor: 'van voren', links: 'van links', boven: 'van boven'};
export const AANZICHTEN = ['voor', 'links', 'boven'];

export function stapel(h) {
  const ny = h.length, nx = h[0].length, nz = Math.max(1, ...h.flat());
  return {nx, ny, nz, h, vol: (x, y, z) => x >= 0 && y >= 0 && z >= 0 && x < nx && y < ny && z < h[y][x]};
}
export function voxels(nx, ny, nz, f) { return {nx, ny, nz, vol: (x, y, z) => x >= 0 && y >= 0 && z >= 0 && x < nx && y < ny && z < nz && f(x, y, z)}; }
export const aantal = m => { let n = 0; for (let x = 0; x < m.nx; x++) for (let y = 0; y < m.ny; y++) for (let z = 0; z < m.nz; z++) n += m.vol(x, y, z) ? 1 : 0; return n; };

/** Aanzicht als raster van rij 0 (boven op het blad) naar beneden. Elk vakje is -1 (leeg) of de diepte van het eerste blokje dat je ziet. */
export function aanzicht(m, wat) {
  const R = wat === 'boven' ? m.ny : m.nz, K = wat === 'links' ? m.ny : m.nx, uit = [];
  for (let r = 0; r < R; r++) {
    const rij = [];
    for (let k = 0; k < K; k++) {
      let d = -1;
      if (wat === 'voor') { for (let y = 0; y < m.ny && d < 0; y++) if (m.vol(k, y, R - 1 - r)) d = y; }
      else if (wat === 'links') { for (let x = 0; x < m.nx && d < 0; x++) if (m.vol(x, m.ny - 1 - k, R - 1 - r)) d = x; }
      else for (let z = m.nz - 1; z >= 0 && d < 0; z--) if (m.vol(k, m.ny - 1 - r, z)) d = m.nz - 1 - z;
      rij.push(d);
    }
    uit.push(rij);
  }
  return uit;
}
export const gevuld = a => a.map(r => r.map(d => d >= 0));
export const zelfde = (a, b) => JSON.stringify(gevuld2(a)) === JSON.stringify(gevuld2(b));
const gevuld2 = a => a.map(r => r.map(d => d === true || (typeof d === 'number' && d >= 0)));
export const spiegel = a => a.map(r => [...r].reverse());

/** Hoogtekaart van een bouwsel: aaneengesloten, zonder lege rij of kolom aan de rand. */
export function bouwsel(r = Math.random, {nx = 3, ny = 3, max = 3, min = 5, tot = 11} = {}) {
  for (;;) {
    const h = Array.from({length: ny}, () => Array.from({length: nx}, () => r() < .3 ? 0 : 1 + Math.floor(r() * max)));
    const n = h.flat().reduce((a, b) => a + b, 0);
    if (n < min || n > tot || Math.max(...h.flat()) < 2) continue;
    if ([0, ny - 1].some(y => !h[y].some(Boolean)) || [0, nx - 1].some(x => !h.some(q => q[x]))) continue;
    const start = [h[0].findIndex(Boolean), 0], gezien = new Set([start.join()]), rij = [start];
    while (rij.length) { const [x, y] = rij.pop(); for (const [a, b] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) if (h[b]?.[a] && !gezien.has([a, b].join())) { gezien.add([a, b].join()); rij.push([a, b]); } }
    if (gezien.size === h.flat().filter(Boolean).length) return h;
  }
}

/* ---------- projectie ---------- */
/** Kijkrichting: az = 0 van voren, 90 van links; el = 0 recht vooruit, 90 recht naar beneden (graden). */
export function camera(az, el) {
  const a = az * Math.PI / 180, e = el * Math.PI / 180, s = Math.sin, c = Math.cos;
  const r = [c(a), -s(a), 0], u = [s(a) * s(e), c(a) * s(e), c(e)], d = [-s(a) * c(e), -c(a) * c(e), s(e)];
  const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
  return {plat: p => [dot(p, r), -dot(p, u)], diepte: p => dot(p, d), d};
}
export const ISO = {az: 45, el: 35.264};
const VLAKKEN = [
  ['voor', [0, -1, 0], [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]]], ['achter', [0, 1, 0], [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]]],
  ['links', [-1, 0, 0], [[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1]]], ['rechts', [1, 0, 0], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]],
  ['boven', [0, 0, 1], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]], ['onder', [0, 0, -1], [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]]]];
/** Zichtbare vlakken van ver naar dichtbij: {soort, p: [[x, y], …], y}. Bij gelijke kubussen op een rooster is die volgorde altijd goed. */
export function vlakken(m, az, el) {
  const C = camera(az, el), uit = [];
  for (let x = 0; x < m.nx; x++) for (let y = 0; y < m.ny; y++) for (let z = 0; z < m.nz; z++) if (m.vol(x, y, z)) for (const [soort, n, hoek] of VLAKKEN) {
    if (n[0] * C.d[0] + n[1] * C.d[1] + n[2] * C.d[2] < 1e-6 || m.vol(x + n[0], y + n[1], z + n[2])) continue;
    uit.push({soort, y, z, x, d: C.diepte([x + .5, y + .5, z + .5]), p: hoek.map(q => C.plat([x + q[0], y + q[1], z + q[2]]))});
  }
  return uit.sort((a, b) => a.d - b.d);
}

/* ---------- isometrisch tekenen op stippen ----------
   Kijkend van linksvoor-boven valt punt (x, y, z) op roosterpunt (i, j) = (x + z, y + z): twee punten op één kijklijn krijgen hetzelfde paar.
   i loopt schuin omhoog naar rechts, j schuin omhoog naar links, i en j samen recht omhoog. */
export const roosterpunt = (x, y, z) => [x + z, y + z];
const driehoek = (i, j, s) => s === 'R' ? [[i, j], [i + 1, j], [i + 1, j + 1]] : [[i, j], [i, j + 1], [i + 1, j + 1]];
export const lijnsleutel = (a, b) => (a[0] - b[0] || a[1] - b[1]) <= 0 ? `${a}|${b}` : `${b}|${a}`;
/** De lijnen (stukjes van lengte 1) van de isometrische tekening: elke rand tussen twee vlakken die niet in elkaars verlengde liggen. */
export function isolijnen(m) {
  const T = new Map(), rij = [];
  for (let x = 0; x < m.nx; x++) for (let y = 0; y < m.ny; y++) for (let z = 0; z < m.nz; z++) if (m.vol(x, y, z)) rij.push([x, y, z]);
  rij.sort((a, b) => (a[2] - a[0] - a[1]) - (b[2] - b[0] - b[1]));
  for (const [x, y, z] of rij) {
    const zet = (i, j, s, v) => T.set(`${i},${j},${s}`, v);
    if (!m.vol(x, y, z + 1)) { const [i, j] = roosterpunt(x, y, z + 1); zet(i, j, 'R', 'boven' + z); zet(i, j, 'L', 'boven' + z); }
    if (!m.vol(x, y - 1, z)) { const [i, j] = roosterpunt(x, y, z); zet(i, j, 'R', 'voor' + y); zet(i + 1, j, 'L', 'voor' + y); }
    if (!m.vol(x - 1, y, z)) { const [i, j] = roosterpunt(x, y, z); zet(i, j, 'L', 'links' + x); zet(i, j + 1, 'R', 'links' + x); }
  }
  const rand = new Map();
  for (const [k, v] of T) { const [i, j, s] = k.split(','), p = driehoek(+i, +j, s); for (let q = 0; q < 3; q++) { const e = lijnsleutel(p[q], p[(q + 1) % 3]); rand.set(e, [...(rand.get(e) || []), v]); } }
  return new Set([...rand].filter(([, v]) => v.length === 1 || v[0] !== v[1]).map(([e]) => e));
}
/** Knip een lijn tussen twee stippen in stukjes van 1. Geeft null als de lijn niet langs het rooster loopt. */
export function stukjes(a, b) {
  const di = b[0] - a[0], dj = b[1] - a[1], n = Math.max(Math.abs(di), Math.abs(dj));
  if (!n || !(di === 0 || dj === 0 || di === dj)) return null;
  const s = [di / n, dj / n]; return Array.from({length: n}, (_, k) => lijnsleutel([a[0] + s[0] * k, a[1] + s[1] * k], [a[0] + s[0] * (k + 1), a[1] + s[1] * (k + 1)]));
}
const punten = set => [...set].map(e => e.split('|').map(p => p.split(',').map(Number)));
/** Schuif de tekening naar een vaste plek, zodat het niet uitmaakt waar op het blad iemand begint. */
export function normaal(set) {
  const P = punten(set).flat(); if (!P.length) return new Set();
  // schuif zo dat de onderste stip (kleinste i + j, dan de meest linkse) op 0,0 valt
  const o = P.reduce((a, b) => (b[0] + b[1] - a[0] - a[1] || b[0] - a[0]) < 0 ? b : a);
  return new Set(punten(set).map(([a, b]) => lijnsleutel([a[0] - o[0], a[1] - o[1]], [b[0] - o[0], b[1] - o[1]])));
}
/** Vergelijk een tekening met het model: {goed, mist, teveel}. */
export function kijkNa(getekend, doel) {
  const a = normaal(getekend), b = normaal(doel); let mist = 0, teveel = 0;
  for (const e of b) if (!a.has(e)) mist++; for (const e of a) if (!b.has(e)) teveel++;
  return {goed: !mist && !teveel, mist, teveel};
}

/* ---------- doorsneden ---------- */
/** Doorsnede op rij y, gezien van voren: true waar materiaal is doorgesneden. */
export const doorsnede = (m, y) => Array.from({length: m.nz}, (_, r) => Array.from({length: m.nx}, (_, x) => m.vol(x, y, m.nz - 1 - r)));
export const gesneden = (m, y) => ({...m, vol: (a, b, c) => b >= y && m.vol(a, b, c)});
const rand = (x, n) => x === 0 || x === n - 1;
export const HOL = [
  {id: 'bak', naam: 'een open bak', m: voxels(5, 5, 3, (x, y, z) => z === 0 || rand(x, 5) || rand(y, 5))},
  {id: 'doos', naam: 'een dichte, holle doos', m: voxels(5, 5, 4, (x, y, z) => z === 0 || z === 3 || rand(x, 5) || rand(y, 5))},
  {id: 'gat', naam: 'een blok met een gat dat er helemaal doorheen gaat', m: voxels(5, 5, 3, (x, y) => !(x === 2 && y === 2))},
  {id: 'blind', naam: 'een blok met een gat dat halverwege stopt', m: voxels(5, 5, 4, (x, y, z) => !(x === 2 && y === 2 && z >= 2))},
  {id: 'trap', naam: 'een trapvormig blok met een gat', m: voxels(5, 5, 4, (x, y, z) => z < (x < 3 ? 2 : 4) && !(x === 1 && y === 2))},
  {id: 'goot', naam: 'een blok met een gleuf van voor naar achter', m: voxels(5, 5, 3, (x, y, z) => !(x === 2 && z >= 1))},
  {id: 'dubbel', naam: 'een blok met twee gaten', m: voxels(5, 5, 3, (x, y, z) => !((x === 1 || x === 3) && y === 2 && z >= (x === 1 ? 0 : 1)))}
];
export const MIDDEN = 2;
export const ROND = [
  {id: 'buis', naam: 'een buis', vraag: 'Een stuk buis: van binnen hol en aan twee kanten open.'},
  {id: 'beker', naam: 'een beker', vraag: 'Een beker: van binnen hol en onderaan dicht.'},
  {id: 'as', naam: 'een massieve as', vraag: 'Een massieve as: van binnen helemaal vol.'},
  {id: 'blindas', naam: 'een as met een boorgat', vraag: 'Een as waar iemand van boven een gat in boorde, tot halverwege.'}
];

/* ---------- vragen ---------- */
export const ONDERDELEN = [
  {id: 'herkennen', titel: 'Aanzichten herkennen', desc: 'Welk aanzicht hoort bij welke kant?', ex: 'van voren, van links, van boven'},
  {id: 'tekenen', titel: 'Aanzichten tekenen', desc: 'Kleur de hokjes van elk aanzicht.', ex: 'blokjes → voor, links, boven'},
  {id: 'terug', titel: 'Van aanzicht naar model', desc: 'Bouw het model na uit drie aanzichten.', ex: 'voor + links + boven → blokjes'},
  {id: 'iso', titel: 'Isometrisch tekenen', desc: 'Teken het blokje in 3D op stippenpapier.', ex: 'drie richtingen, geen lijn schuin ertussen'},
  {id: 'maten', titel: 'Maatlijnen', desc: 'Lees maten af en zet ze op de goede plek.', ex: 'alle maten in mm'},
  {id: 'schaal', titel: 'Schaal', desc: 'Reken van tekening naar werkelijkheid en terug.', ex: '1 : 10 en 2 : 1'},
  {id: 'doorsnede', titel: 'Doorsneden', desc: 'Kijk in een voorwerp alsof je het doorzaagt.', ex: 'arceren wat je doorzaagt', vanaf: 'vanaf tl/havo'}
];
const plaatjes = m => Object.fromEntries(AANZICHTEN.map(w => [w, aanzicht(m, w)]));
const inWoorden = {voor: 'Kijk recht van voren. Per kolom telt alleen de hoogste stapel.', links: 'Ga in gedachten links van het model staan. De voorkant zit dan rechts.', boven: 'Kijk recht naar beneden. De hoogte zie je dan niet meer.'};

/* opt(a, w) maakt van een aanzicht een svg voor een keuzeknop; beeld.js levert die functie. */
export function maakVraag(ond, r = Math.random, stand = 'veel', opt = () => '') {
  if (ond === 'herkennen') {
    if (r() < .4) {
      let h, A; do { h = bouwsel(r); A = plaatjes(stapel(h)); } while (zelfde(A.voor, A.links) || zelfde(A.voor, A.boven) || zelfde(A.links, A.boven) || zelfde(A.voor, spiegel(A.links)));
      const w = kies(AANZICHTEN, r);
      return {tag: 'aanzicht → kant', prompt: 'Hiernaast zie je een model en één aanzicht. Welk aanzicht is het?', sleutel: 'k' + JSON.stringify(h) + w, beeld: {scene: 'model', h, los: w}, zie: 'Draai het model om het van alle kanten te bekijken.',
        stappen: [keuze('Van welke kant is het getekend?', [w, ...AANZICHTEN.filter(x => x !== w)].map(x => [RICHTING[x][0].toUpperCase() + RICHTING[x].slice(1), `Dan zou je dit zien als je ${RICHTING[x]} kijkt. Tel de hokjes per kolom nog eens.`]), 'Vergelijk de hoogste stapel in elke kolom met het aanzicht.', {}, r)],
        samen: `Dit is het <b>${NAAM[w]}</b>: het model ${RICHTING[w]} gezien.`};
    }
    let h, w, A, fout;
    do { h = bouwsel(r); w = kies(AANZICHTEN, r); A = plaatjes(stapel(h)); fout = [spiegel(A[w]), ...AANZICHTEN.filter(x => x !== w).map(x => A[x]), aanzicht(stapel(bouwsel(r)), w)].filter((a, i, L) => !zelfde(a, A[w]) && L.findIndex(b => zelfde(a, b)) === i); } while (fout.length < 2);
    const wat = a => zelfde(a, spiegel(A[w])) ? 'Dit is het spiegelbeeld: links en rechts zijn verwisseld.' : AANZICHTEN.some(x => x !== w && zelfde(a, A[x])) ? `Dit is het ${NAAM[AANZICHTEN.find(x => x !== w && zelfde(a, A[x]))]}.` : 'Dit hoort bij een ander model.';
    return {tag: 'model → aanzicht', prompt: `Welk plaatje is het <b>${NAAM[w]}</b>?`, sleutel: w + JSON.stringify(h), beeld: {scene: 'model', h}, zie: 'Draai het model met de knoppen of door te slepen.',
      stappen: [keuze(`Kies het ${NAAM[w]}.`, [{svg: opt(A[w], w), t: ''}, ...fout.slice(0, 2).map(a => ({svg: opt(a, w), t: '', fout: wat(a)}))], inWoorden[w], {toon: {los: w}}, r)], samen: `Zo ziet het model eruit als je het recht ${RICHTING[w]} bekijkt.`};
  }
  if (ond === 'tekenen') {
    const h = bouwsel(r, stand === 'veel' ? {ny: 2, max: 2, min: 5, tot: 8} : {}), m = stapel(h), lijst = stand === 'veel' ? [kies(AANZICHTEN, r)] : stand === 'minder' ? schud(AANZICHTEN, r).slice(0, 2) : AANZICHTEN;
    return {tag: 'zelf tekenen', prompt: `Teken ${lijst.length === 1 ? 'het ' + NAAM[lijst[0]] : lijst.length === 2 ? `het ${NAAM[lijst[0]]} en het ${NAAM[lijst[1]]}` : 'de drie aanzichten'}.`, sleutel: JSON.stringify(h), beeld: {scene: 'model', h, toonA: []}, zie: 'Draai het model met de knoppen of door te slepen.',
      stappen: lijst.map((w, i) => ({soort: 'raster', vraag: `Kleur de hokjes van het ${NAAM[w]}.`, hint: inWoorden[w], doel: gevuld(aanzicht(m, w)), wat: w, toon: {toonA: lijst.slice(0, i + 1)}, goedtekst: `Dit is het ${NAAM[w]}.`})),
      samen: `Je kijkt telkens recht op één kant. De diepte zie je niet.`};
  }
  if (ond === 'terug') {
    const h = bouwsel(r, stand === 'veel' ? {nx: 2, ny: 2, max: 3, min: 4, tot: 8} : stand === 'minder' ? {nx: 3, ny: 2, max: 3, min: 5, tot: 10} : {});
    return {tag: 'aanzichten → model', prompt: 'Bouw een model dat bij alle drie de aanzichten past.', sleutel: JSON.stringify(h), kop: 'Drie aanzichten van één model', zie: 'Rechts zie je wat jij bouwt.', beeld: {scene: 'bouwblad', h, eigen: h.map(q => q.map(() => 0))},
      stappen: [{soort: 'bouw', vraag: 'Hoeveel blokjes staan er op elke plek?', hint: 'Begin met het bovenaanzicht: waar staat iets? Kijk dan van voren hoe hoog elke kolom hoogstens is, en van links hoe hoog elke rij is.', h, voor: {eigen: h}}],
      samen: 'Jouw model past bij het vooraanzicht, het linkerzijaanzicht en het bovenaanzicht. Soms passen er meer modellen bij dezelfde drie aanzichten.'};
  }
  if (ond === 'iso') {
    const h = stand === 'veel' ? kies([[[1, 1]], [[2, 1]], [[1, 2]], [[2]], [[1], [1]], [[1], [2]], [[2, 2]], [[1, 1], [2, 2]], [[1, 1], [1, 2]], [[1, 1], [1, 1]]], r) : bouwsel(r, {nx: 2 + Math.floor(r() * 2), ny: 2, max: 2, min: 4, tot: 8});
    const deel = stand === 'veel' ? .6 : stand === 'minder' ? .3 : 0;
    return {tag: 'isometrisch', prompt: deel ? 'Maak de isometrische tekening af.' : 'Teken dit model isometrisch.', sleutel: JSON.stringify(h), beeld: {scene: 'model', h, vast: true}, zie: 'Zo zie je het model van linksvoor en van boven.',
      stappen: [{soort: 'stippen', vraag: 'Trek lijnen van stip naar stip.', hint: 'Teken alleen de randen die je echt ziet. Rechte randen blijven recht omhoog. Alle andere randen lopen schuin langs de stippen.', h, deel}],
      samen: 'Alle randen lopen in drie richtingen: recht omhoog, schuin naar links en schuin naar rechts. Tussen twee blokjes die vlak naast elkaar liggen staat geen lijn.'};
  }
  if (ond === 'maten') return maatVraag(r, opt);
  if (ond === 'schaal') return schaalVraag(r);
  return snedeVraag(r, stand, opt);
}

/* ---------- maatlijnen ---------- plaat met een trede: breedte B, hoogte H, trede b breed en h hoog; gat met middelpunt (gx, gy) en middellijn d */
export function plaat(r = Math.random) { const s = (a, b) => 5 * (a + Math.floor(r() * (b - a + 1))); const B = s(14, 20), H = s(8, 12), b = s(5, 9), h = s(3, 5); return {B, H, b, h, d: kies([8, 10, 12, 15], r)}; }
export const MAATFOUT = [
  {id: 'goed', t: 'De maatlijn staat buiten de tekening. Het getal staat boven de maatlijn.'},
  {id: 'eenheid', fout: 'Bij elk getal staat “mm”. Dat laat je weg: op een technische tekening staan maten in millimeter, tenzij er iets anders staat.'},
  {id: 'binnen', fout: 'De maatlijn loopt door het voorwerp heen. Zet maatlijnen buiten de tekening.'},
  {id: 'hulplijn', fout: 'Hier ontbreken de dunne hulplijnen. Je ziet niet precies waar de maat begint en eindigt.'}
];
function maatVraag(r, opt) {
  const p = plaat(r), soort = kies(['lees', 'rest', 'rest', 'kies', 'gat'], r), S = p.B + 'x' + p.H + 'x' + p.b + soort;
  const fout = (w, t) => [w, t];
  if (soort === 'kies') return {tag: 'goede maatlijn', prompt: 'In welke tekening staat de maat goed?', sleutel: S, beeld: {scene: 'maten', p, maten: []}, zie: 'Deze plaat heeft nog geen maten.',
    stappen: [keuze('Kies de tekening die klopt.', MAATFOUT.slice(0, 1).concat(schud(MAATFOUT.slice(1), r)).map(x => ({svg: opt(p, 'maat-' + x.id), t: '', fout: x.fout})), 'Let op vier dingen: hulplijnen, pijltjes, de plek van het getal en de eenheid.', {}, r)], samen: MAATFOUT[0].t + ' “mm” laat je weg.'};
  if (soort === 'gat') return {tag: 'Ø = middellijn', prompt: `In de plaat zit een rond gat. Erbij staat <b>Ø ${p.d}</b>.`, sleutel: S, beeld: {scene: 'maten', p, maten: ['B', 'H'], gat: true},
    stappen: [keuze('Wat betekent het teken Ø?', [['De middellijn van het gat'], ['De straal van het gat', 'De straal is de helft. Die geef je aan met een R.'], ['De diepte van het gat', 'De diepte zie je niet in dit aanzicht.']], 'Een boor koop je ook op deze maat.', {}, r), getal('Welke boor gebruik je?', p.d, 'mm', 'De boor is even breed als het gat.', {fouten: [fout(p.d / 2, 'Dat is de straal.'), fout(p.d * 2, 'Je hebt verdubbeld. Ø is al de hele breedte van het gat.')]})],
    samen: `Ø ${p.d} betekent: een rond gat met een middellijn van ${p.d} mm.`};
  if (soort === 'lees') { const [k, wat] = kies([['B', 'hoe breed is de hele plaat'], ['H', 'hoe hoog is de hele plaat'], ['b', 'hoe breed is de lage kant']], r); return {tag: 'maten lezen', prompt: `Lees de tekening: ${wat}?`, sleutel: S + k, beeld: {scene: 'maten', p, maten: ['B', 'H', 'b']},
    stappen: [getal('Welke maat hoort erbij?', p[k], 'mm', 'Volg de dunne hulplijnen van het voorwerp naar de maatlijn.', {fouten: ['B', 'H', 'b'].filter(x => x !== k).map(x => fout(p[x], 'Die maat hoort bij een ander stuk. Volg de hulplijnen.'))})], samen: `De maat is ${p[k]} mm.`}; }
  const breed = r() < .5, [heel, deel] = breed ? [p.B, p.b] : [p.H, p.h];
  return {tag: 'maat uitrekenen', prompt: `Hoe ${breed ? 'breed is het hoge deel' : 'hoog is de opstap'} (het vraagteken)?`, sleutel: S + breed, beeld: {scene: 'maten', p, maten: breed ? ['B', 'b', '?b'] : ['H', 'h', '?h']},
    stappen: [getal('Reken de ontbrekende maat uit.', heel - deel, 'mm', 'De hele maat is de twee delen samen.', {fouten: [fout(heel + deel, 'Je hebt opgeteld. De hele maat staat er al.'), fout(heel, 'Dat is de hele maat.'), fout(deel, 'Dat is de maat van het andere deel.')]})], samen: `${heel} − ${deel} = ${heel - deel} mm.`};
}

/* ---------- schaal ---------- lengtes in cm op papier, echt in cm */
export const DINGEN = [['een kast', 10, [12, 18]], ['een tafel', 20, [5, 9]], ['een deur', 20, [10, 11]], ['een schuurtje', 50, [4, 8]], ['een fiets', 20, [8, 9]], ['een moer', .5, [3, 5]], ['een schroefje', .2, [5, 10]], ['een horlogewijzer', .2, [5, 9]], ['een boekenplank', 5, [12, 18]]];
export const schaalNaam = n => n >= 1 ? `1 : ${n}` : `${1 / n} : 1`;
export function schaalVraag(r = Math.random) {
  const [ding, n, [a, b]] = kies(DINGEN, r), papier = a + Math.floor(r() * (b - a + 1)), echt = Math.round(papier * n * 10) / 10, S = schaalNaam(n), groter = n < 1;
  const kleiner = groter ? `Bij ${S} is de tekening ${1 / n} keer zo groot als het voorwerp.` : `Bij ${S} is het voorwerp ${n} keer zo groot als de tekening.`;
  const basis = {tag: S, beeld: {scene: 'schaal', papier, n, ding}, sleutel: ding + papier}, soort = kies(['echt', 'echt', 'papier', 'welke'], r);
  if (soort === 'welke') return {...basis, tag: 'schaal bepalen', sleutel: basis.sleutel + 'w', beeld: {...basis.beeld, echt, geenSchaal: true}, prompt: `Op papier is ${ding} ${komma(papier)} cm. In het echt ${komma(echt)} cm.`,
    stappen: [keuze('Welke schaal is dit?', [S, [groter ? `1 : ${1 / n}` : `${n} : 1`, 'Je hebt de getallen omgedraaid. Eerst komt de tekening, dan het echte voorwerp.'], ['1 : 1', 'Dan zou de tekening precies even groot zijn als het voorwerp.'], [schaalNaam(groter ? n / 2 : n * 2), 'Reken na: echte lengte gedeeld door de lengte op papier.']], 'Schrijf: tekening : werkelijkheid. Maak daarna het kleinste getal 1.', {}, r)], samen: `${komma(papier)} : ${komma(echt)} is hetzelfde als ${S}.`};
  if (soort === 'papier') return {...basis, sleutel: basis.sleutel + 'p', beeld: {scene: 'schaal', papier: null, n, ding, echt}, prompt: `${ding[0].toUpperCase() + ding.slice(1)} is in het echt <b>${komma(echt)} cm</b>. Je tekent op schaal <b>${S}</b>.`,
    stappen: [keuze('Wordt de tekening groter of kleiner dan het voorwerp?', groter ? [['Groter'], ['Kleiner', kleiner]] : [['Kleiner'], ['Groter', kleiner]], 'Het eerste getal is de tekening, het tweede getal is het echte voorwerp.', {}, r), getal('Hoe lang wordt de lijn op papier?', papier, 'cm', groter ? `Keer ${1 / n}.` : `Deel door ${n}.`, {toon: {papier}, fouten: [[Math.round(echt * n * 100) / 100, 'Je rekende de verkeerde kant op.'], [echt, 'Dat is de echte lengte.']]})], samen: `${komma(echt)} ${groter ? '×' : ':'} ${groter ? 1 / n : n} = ${komma(papier)} cm.`};
  return {...basis, prompt: `De tekening van ${ding} heeft schaal <b>${S}</b>.`, stappen: [getal('Hoe lang is de tekening? Lees de liniaal af.', papier, 'cm', 'De tekening begint bij 0.'), getal(`Hoe lang is ${ding} in het echt?`, echt, 'cm', groter ? `De tekening is vergroot. Deel door ${1 / n}.` : `Elke centimeter op papier is ${n} cm in het echt.`, {toon: {echt}, fouten: [[Math.round(papier / n * 100) / 100, 'Je rekende de verkeerde kant op. ' + kleiner], [papier, 'Dat is de lengte op papier.']]})], samen: `${komma(papier)} ${groter ? ':' : '×'} ${groter ? 1 / n : n} = ${komma(echt)} cm.`};
}

/* ---------- doorsnede ---------- */
function snedeVraag(r, stand, opt) {
  if (r() < .4) { const x = kies(ROND, r); return {tag: 'ronde vorm', prompt: `${x.vraag} Je zaagt het van boven naar beneden midden door.`, sleutel: 'rond' + x.id, beeld: {scene: 'rond', id: x.id}, stappen: [keuze('Welke doorsnede hoort erbij?', [x, ...schud(ROND.filter(y => y !== x), r).slice(0, 2)].map(y => ({svg: opt(y.id, 'rond'), t: '', fout: `Dit is de doorsnede van ${y.naam}.`})), 'Gearceerd is alleen het materiaal waar de zaag doorheen gaat. Een holte blijft wit.', {toon: {open2: true}}, r)], samen: `Bij ${x.naam} arceer je alleen het materiaal dat je doorzaagt.`}; }
  const x = kies(HOL, r); return {tag: 'doorsnede A–A', prompt: `Dit is ${x.naam}. We zagen langs lijn A–A.`, sleutel: 'hol' + x.id, beeld: {scene: 'snede', id: x.id, y: 0, lijn: true}, zie: 'Draai het blok en bekijk waar de lijn A–A loopt.',
    stappen: [{soort: 'raster', vraag: 'Kleur het materiaal dat je doorzaagt.', wat: 'snede', doel: doorsnede(x.m, MIDDEN), hint: 'Kijk van voren tegen het zaagvlak. Een gat of holte laat je wit.', toon: {y: MIDDEN, lijn: false, toonSnede: true}}], samen: 'De gearceerde vakken zijn doorgezaagd materiaal. Wit is lucht.'};
}
