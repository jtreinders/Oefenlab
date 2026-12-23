import { startLab, toon, vlak, pad, balken, schuif, seg, lijst, koppel, nl, $, B, H, L, R, T, O } from '../fotolab.js';
import { FOTO } from './foto.js';
import { LANDEN, WERELD, SPULLEN, MENU } from './data.js';
import { NU, aardes, totaal, opdag, bord } from './model.js';
import { UITLEG, ONDERDELEN } from './inhoud.js';

const V = { a: 'NLD', b: 'IND', kijk: 'persoon', ding: 'shirt', gok: 100, hoofd: 'rund', bij: 'aardappel', drink: 'melk', jaar: 1961 };
const K1 = '#7a5a12', K2 = '#1f6f8b';

/* ---------- 1. Landen vergelijken ---------- */
function landen(el) {
  const namen = Object.entries(LANDEN).map(([k, l]) => [k, l[0]]).sort((x, y) => x[1].localeCompare(y[1], 'nl'));
  el.innerHTML = `<p>Kies twee landen. Wie gebruikt de meeste ruimte? Kijk per persoon én in totaal.</p>
    <div class="tweeling">${lijst('a', namen, 'Eerste land', V.a)}${lijst('b', namen, 'Tweede land', V.b)}</div>
    ${seg('kijk', [['persoon', 'Per persoon'], ['totaal', 'Heel het land']], 'Wat vergelijk je?', V.kijk)}
    <div id="uit"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => { const a = LANDEN[V.a], b = LANDEN[V.b], pp = V.kijk === 'persoon';
    const w = l => pp ? l[1] : totaal(l), bc = l => pp ? l[2] : l[2] * l[3], t = x => pp ? `${nl(x, 1)} gha` : `${nl(Math.round(x))} mln gha`;
    const max = Math.max(w(a), w(b), bc(a), bc(b), pp ? NU[1] : 0);
    $('#uit').innerHTML = `<h3>Voetafdruk: wat mensen gebruiken</h3>${balken([[a[0], w(a), t(w(a)), K1], [b[0], w(b), t(w(b)), K2]], max)}<h3>Biocapaciteit: wat de natuur er levert</h3>${balken([[a[0], bc(a), t(bc(a)), K1], [b[0], bc(b), t(bc(b)), K2]], max)}`;
    const s = l => `${l[0]} ${l[2] >= l[1] ? 'houdt natuur over (reserve)' : 'gebruikt meer dan de eigen natuur levert (tekort)'}`;
    $('#zin').innerHTML = pp ? `Leeft iedereen zoals in ${a[0]}, dan zijn er <b>${nl(aardes(a[1]), 1)}</b> aardes nodig. Zoals in ${b[0]}: <b>${nl(aardes(b[1]), 1)}</b>.` : `${s(a)}. ${s(b)}.`;
    const nld = V.a === 'NLD' || V.b === 'NLD';
    toon('aarde', { kop: 'Hoeveel aarde gebruiken we?', onder: `gha = globale hectare. Gemiddeld is er 1,5 gha per persoon op de wereld. Cijfers van 2023.${nld ? ' Nederland: 2022, uit een andere editie. Vergelijk dat land dus voorzichtig.' : ''}` }); };
  koppel(V, ['a', 'b', 'kijk'], f); f();
}

/* ---------- 2. Verborgen water ---------- */
function water(el) {
  el.innerHTML = `<p>Hoeveel water was nodig om dit te maken? Schat eerst.</p>
    ${lijst('ding', SPULLEN.map(s => [s.id, s.naam]), 'Kies iets', V.ding)}${schuif('gok', 'Jouw schatting', 0, 10000, 50, V.gok)}
    <div class="actions"><button type="button" class="btn" id="kijkna">Laat het zien</button></div><div id="uit" aria-live="polite"></div>`;
  const emmers = l => `${nl(l)} liter · ${nl(l / 10)} emmers`;
  const klaar = () => { const s = SPULLEN.find(x => x.id === V.ding); $('#o-gok').textContent = emmers(V.gok); $('#uit').innerHTML = '';
    toon(s.geenfoto ? 'aarde' : s.foto, { kop: s.naam[0].toUpperCase() + s.naam.slice(1), onder: `${nl(s.kg * 1000)} gram. Hoeveel verborgen water zit erin?` }); };
  koppel(V, ['ding', 'gok'], klaar); klaar();
  $('#kijkna').onclick = () => { const s = SPULLEN.find(x => x.id === V.ding), l = Math.round(s.kg * s.water / 10) * 10, som = s.delen?.reduce((x, y) => x + y, 0), v = V.gok / l;
    $('#uit').innerHTML = `${balken([['jouw schatting', V.gok, `${nl(V.gok)} liter`, K2], ['nodig', l, `${nl(l)} liter`, K1]])}
      <div class="fb info"><b>${v > .67 && v < 1.5 ? 'Goed geschat!' : v < 1 ? 'Het is meer dan je dacht.' : 'Het is minder dan je dacht.'}</b> Ongeveer ${nl(l / 10)} emmers van 10 liter. ${s.weet}</div>
      ${s.delen ? `<h3>Waar komt het water vandaan?</h3>${balken([['regen', s.delen[0], `${nl(100 * s.delen[0] / som)}%`, '#3f7d3a'], ['rivier of grond', s.delen[1], `${nl(100 * s.delen[1] / som)}%`, K2], ['tegen vervuiling', s.delen[2], `${nl(100 * s.delen[2] / som)}%`, '#6b6250']], som)}` : ''}`; };
}

/* ---------- 3. Stel je bord samen ---------- */
function eten(el) {
  const opt = k => Object.entries(MENU[k]).map(([i, m]) => [i, m[0]]);
  el.innerHTML = `<p>Kies een warme maaltijd. Hoeveel land en water kost die? Probeer het verschil zo groot mogelijk te maken.</p>
    ${seg('hoofd', opt('hoofd'), 'Hoofdgerecht', V.hoofd)}${seg('bij', opt('bij'), 'Erbij', V.bij)}${seg('drink', opt('drink'), 'Drinken', V.drink)}
    <div id="uit"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => { const r = bord(V), z = bord({ hoofd: 'bonen', bij: 'aardappel', drink: 'water' }), m = bord({ hoofd: 'rund', bij: 'brood', drink: 'melk' });
    $('#uit').innerHTML = `<h3>Water</h3>${balken(r.delen.map(([n, w]) => [n, w, `${nl(Math.round(w))} liter`, K2]), m.water)}<h3>Land, een jaar lang</h3>${balken(r.delen.map(([n, , l]) => [n, l, `${nl(l, 1)} m²`, K1]), m.land)}`;
    const k = r.water / z.water;
    $('#zin').innerHTML = `<b>Samen ${nl(Math.round(r.water / 10) * 10)} liter water en ${nl(r.land, 1)} m² land.</b> ${k < 1.15 ? 'Dit bord kost het minste water.' : `Dat is ${nl(k, 1)} keer zoveel water als bonen met aardappelen en water.`}`;
    toon({ rund: 'vee', varken: 'vee', kip: 'vee', ei: 'vee', bonen: V.bij === 'rijst' ? 'rijst' : 'brood' }[V.hoofd], { kop: r.delen.map(d => d[0]).join(' · '), onder: 'Dit zijn wereldgemiddelden. Van boerderij tot boerderij verschilt het veel.' }); };
  koppel(V, ['hoofd', 'bij', 'drink'], f); f();
}

/* ---------- 4. De aarde door de jaren ---------- */
function jaargrafiek(j) {
  const X = t => L + (B - L - R) * (t - 1961) / 64, Y = v => H - O - (H - O - T) * v / 3.5, w = WERELD.find(x => x[0] === j);
  return vlak(`<path class="lijn" d="${pad(WERELD.map(r => [X(r[0]), Y(r[1])]))}"/><path class="lijn2" d="${pad(WERELD.map(r => [X(r[0]), Y(r[2])]))}"/>
    ${[1961, 1980, 2000, 2025].map((k, i) => `<text x="${X(k)}" y="${H - O + 14}" text-anchor="${i === 0 ? 'start' : i === 3 ? 'end' : 'middle'}">${k}</text>`).join('')}${[1, 2, 3].map(v => `<text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
    <circle class="punt" cx="${X(j)}" cy="${Y(w[1])}" r="7"/><circle class="punt" cx="${X(j)}" cy="${Y(w[2])}" r="7"/>`, 'jaar', 'gha per persoon', `Voetafdruk en biocapaciteit per persoon van 1961 tot 2025. In ${j}: voetafdruk ${nl(w[1], 1)} en biocapaciteit ${nl(w[2], 1)}.`)
    + `<p class="sleutel"><span><i style="border-top:3px solid ${K1}"></i>voetafdruk: wat we gebruiken</span><span><i style="border-top:3px dashed ${K2}"></i>biocapaciteit: wat er is</span></p>`;
}
function jaren(el) {
  el.innerHTML = `<p>Schuif door de tijd. Wanneer gingen we meer gebruiken dan de aarde levert?</p>${schuif('jaar', 'Jaar', 1961, 2025, 1, V.jaar)}<div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => { const w = WERELD.find(x => x[0] === V.jaar), d = opdag(w); $('#o-jaar').textContent = V.jaar + (V.jaar > 2023 ? ' (schatting)' : '');
    const t = d ? `Rond <b>${d.toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', timeZone: 'UTC' })}</b> was het budget van dat jaar op. We gebruikten ${nl(w[1] / w[2], 1)} aarde.` : 'We gebruikten minder dan de aarde kon leveren.';
    $('#zin').innerHTML = t; toon('aarde', { kop: `De wereld in ${V.jaar}`, onder: 'De dag waarop het jaarbudget op is, heet Earth Overshoot Day.', grafiek: jaargrafiek(V.jaar) }); };
  koppel(V, ['jaar'], f); f();
}

UITLEG[3].grafiek = () => jaargrafiek(2023);
startLab({ app: 'voetafdruk', foto: FOTO, begin: 'aarde', uitleg: UITLEG, onderdelen: ONDERDELEN,
  proeven: [['landen', 'Vergelijk twee landen', landen], ['water', 'Schat het verborgen water', water], ['eten', 'Stel je bord samen', eten], ['jaren', 'De aarde door de jaren', jaren]],
  samen: [['Vraag', 'voetafdruk: wat mensen gebruiken'], ['Aanbod', 'biocapaciteit: wat de natuur levert']],
  verder: [['../wereldcijferslab/index.html#landen', 'Vergelijk twee landen op meer cijfers'], ['../boerenlab-sahel.html', 'Boer in de Sahel'], ['../../scheikunde/broeikaseffect/', 'Broeikaseffect']] });
