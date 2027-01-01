/* Statica – Vrij proberen. */
import * as K from './kern.js';
const {komma} = K, k = x => komma(x).replace('-', '−'), schuif = (kk, label, min, max, step, toon) => ({soort: 'schuif', k: kk, label, min, max, step, toon}), knoppen = (kk, label, opties) => ({soort: 'knoppen', k: kk, label, opties}), eh = e => x => `${k(x)} ${e}`;
const last = V => { const mid = V.knoop; return {[mid]: V.Fv}; };
export const start = () => ({beeld: {scene: 'balk', L: 6, F: [[2, 10]], q: [[0, 6, 2]]}, titel: 'Waar breekt de balk het eerst?', tekst: 'Let op het diepste punt van de M-lijn.'});
export const vrij = {
  begin: {scene: 'balk', steun: 'twee', F: 10, xF: 2, q: 2, soort: 'pratt', knoop: 2, hv: 3, Fv: 12, rij: 0, h: 60, Fs: 100, l: .3, hl: 65, s: 75, mu: .4, ml: 12, mM: 75, mup: .3, slag: 2, F1: 100},
  scenes: [
    {id: 'balk', n: 'Een balk belasten', t: 'Verplaats de last en kies de steunpunten.'},
    {id: 'vakwerk', n: 'Een vakwerkbrug', t: 'Kies een vorm en een hoogte. Welke staven staan op druk?'},
    {id: 'sleutel', n: 'Een schuine kracht', t: 'Verander de hoek. Wanneer is het moment het grootst?'},
    {id: 'ladder', n: 'Blijft de ladder staan?', t: 'Klim hoger, of zet de ladder schuiner.'},
    {id: 'paal', n: 'Touw om een paal', t: 'Maak meer slagen. Wat kun je tegenhouden?'}
  ],
  bediening: (V, nv, s) => ({
    balk: [knoppen('steun', 'Steunpunten', [['twee', 'aan de einden'], ['overstek', 'met overstek'], ['vast', 'ingeklemd']]), schuif('xF', 'Plaats van de last', 0, 6, .25, eh('m')), schuif('F', 'Puntlast', 0, 20, 1, eh('kN')), schuif('q', 'Verdeelde last', 0, 5, .5, eh('kN/m'))],
    vakwerk: [knoppen('soort', 'Vorm', [['pratt', 'met verticalen'], ['warren', 'zigzag']]), knoppen('rij', 'Last', [[0, 'op één knoop'], [1, 'een rijdende wagen']]), ...(V.rij ? [] : [schuif('knoop', 'Knoop', 1, 3, 1, x => `${x} van 3`)]), schuif('hv', 'Hoogte', 1, 4.5, .5, eh('m')), schuif('Fv', 'Last', 2, 30, 2, eh('kN'))],
    sleutel: [schuif('h', 'Hoek met de sleutel', 20, 150, 5, x => `${x}°`), schuif('Fs', 'Kracht', 20, 200, 10, eh('N')), schuif('l', 'Lengte van de sleutel', .1, .6, .05, eh('m'))],
    ladder: [schuif('hl', 'Hoek met de vloer', 45, 80, 1, x => `${x}°`), schuif('s', 'Hoe hoog sta je?', 0, 100, 5, x => `${x} % van de lengte`), schuif('mu', 'Wrijvingscoëfficiënt van de vloer', .1, .9, .05, k), schuif('mM', 'Jouw massa', 40, 120, 5, eh('kg'))],
    paal: [schuif('slag', 'Slagen', .5, 5, .5, k), schuif('mup', 'Wrijvingscoëfficiënt', .1, .5, .05, k), schuif('F1', 'Kracht van je hand', 10, 200, 10, eh('N'))]
  })[s.id],
  toestand: (V, nv, s) => ({
    balk: () => { const b = {L: 6, ...(V.steun === 'vast' ? {vast: true} : V.steun === 'overstek' ? {b: 4.5} : {}), F: V.F ? [[V.xF, V.F]] : [], q: V.q ? [[0, 6, V.q]] : []}, Z = K.balk(b), m = Math.abs(Z.Mmax[1]) > Math.abs(Z.Mmin[1]) ? Z.Mmax : Z.Mmin; return {beeld: {scene: 'balk', ...b}, rijen: [['R_A', `${k(Z.RA)} kN`], V.steun === 'vast' ? ['inklemmoment', `${k(-Z.MA)} kN·m`] : ['R_B', `${k(Z.RB)} kN`], ['grootste M', `${k(Math.abs(m[1]))} kN·m op x = ${k(m[0])} m`]], titel: Z.som === 0 ? 'Geen belasting' : m[1] > 0 ? 'Grootste moment: onderkant op trek' : 'Grootste moment: bovenkant op trek', tekst: 'De M-lijn ligt aan de kant die op trek staat.', uit: {twee: 'Zet de last in het midden. Dan is het moment F·L/4. Met alleen de verdeelde last is het q·L²/8.', overstek: 'Steunpunt B staat op 4,5 m. Zet de last op het vrije eind. Boven B staat de bovenkant op trek. Bij een grote last wordt R_A negatief.', vast: 'Het moment in de inklemming is F·x + q·L²/2. Zet de last verder weg en het moment groeit mee.'}[V.steun]}; },
    vakwerk: () => { const T = K.VAKWERK[V.soort].maak(4, 3, V.hv), R = K.vakwerk(T, {2: V.Fv}); return {beeld: {scene: 'vakwerk', soort: V.soort, n: 4, a: 3, h: V.hv, last: V.rij ? {2: V.Fv} : last(V), rijdt: !!V.rij}, rijen: [['staven', String(T.staven.length)], ['knopen', String(T.knopen.length)], ['grootste trek bij last in het midden', `${k(Math.max(...R.N))} kN`], ['grootste druk bij last in het midden', `${k(-Math.min(...R.N))} kN`]], titel: V.rij ? 'De diagonalen wisselen van kracht' : 'Boven druk, onder trek', tekst: 'De staafkrachten zijn in kN.', uit: 'Maak het vakwerk twee keer zo hoog. De krachten in de boven- en onderrand halveren. Lange drukstaven kunnen wel eerder uitknikken.'}; },
    sleutel: () => { const a = V.l * Math.sin(V.h * Math.PI / 180); return {beeld: {scene: 'sleutel', F: V.Fs, l: V.l, h: V.h}, rijen: [['arm', `${k(a)} m`], ['component loodrecht', `${k(V.Fs * Math.sin(V.h * Math.PI / 180))} N`]], titel: `M = ${k(V.Fs * a)} N·m`, tekst: 'Loodrecht trekken geeft het grootste moment.', uit: 'Bij 30° en bij 150° is het moment even groot, want sin 30° = sin 150°.'}; },
    ladder: () => { const Z = K.ladder(V.ml, V.mM, V.hl, V.s / 100), ok = Z.mu <= V.mu; return {beeld: {scene: 'ladder', m: V.ml, M: V.mM, h: V.hl, s: V.s / 100, mu: V.mu}, rijen: [['nodig', `μ_s = ${k(Z.mu)}`], ['aanwezig', `μ_s = ${k(V.mu)}`]], titel: ok ? 'De ladder blijft staan' : 'De ladder schuift weg', tekst: ok ? 'Er is genoeg wrijving.' : 'De vloer kan niet genoeg wrijving leveren.', uit: 'De ladder weegt 12 kg en de muur is glad. De lengte van de ladder doet er niet toe.'}; },
    paal: () => { const v = K.paal(V.mup, 2 * Math.PI * V.slag); return {beeld: {scene: 'paal', mu: V.mup, n: V.slag, F1: V.F1}, rijen: [['omslaghoek', `${k(2 * Math.PI * V.slag)} rad`], ['versterking', `${k(v)} keer`], ['dat is het gewicht van', `${k(V.F1 * v / K.G)} kg`]], titel: `Houdt ${k(V.F1 * v)} N tegen`, tekst: 'Bij een grotere kracht slipt het touw.', uit: 'Bij heel veel slagen geeft de formule enorme krachten. In het echt breekt het touw of de paal dan al.'}; }
  })[s.id]()
};
