import { startLab, toon, vlak, pad, balken, schuif, seg, lijst, koppel, nl, $, B, H, L, R, T, O } from '../fotolab.js';
import { FOTO } from './foto.js';
import { LANDEN, WERELD, HDI, SPULLEN, MENU, TEST, WIE } from './data.js';
import { NU, aardes, totaal, opdag, bord, nodig, test, naarAardes, vakVan, GOED } from './model.js';
import { laad, teken } from './kaart.js';
import { UITLEG, ONDERDELEN } from './inhoud.js';
import { HULP } from './uitleghulp.js';

const V = { ol: 'NLD', oef: 0, ohdi: 0, a: 'NLD', b: 'IND', kijk: 'persoon', ding: 'shirt', gok: 100, hoofd: 'rund', bij: 'aardappel', drink: 'melk', jaar: 1961, land: 'NLD', schat: 1 };
const K1 = '#7a5a12', K2 = '#1f6f8b';
const LIJST = Object.entries(LANDEN).map(([k, l]) => [k, l[0]]).sort((x, y) => x[1].localeCompare(y[1], 'nl'));

/* Een rij aardbollen; de laatste is een deel van een bol. */
const bollen = (n, naam) => { const vol = Math.floor(n + .05), rest = n - vol; return `<div class="bollen" role="img" aria-label="${naam}: ${nl(n, 1)} aardes">${'<span><img src="foto/bol.webp" alt=""></span>'.repeat(vol)}${rest > .05 ? `<span><img class="leeg" src="foto/bol.webp" alt=""><img src="foto/bol.webp" alt="" style="clip-path:inset(0 ${(100 - 100 * rest).toFixed(0)}% 0 0)"></span>` : ''}</div>`; };
const bolrij = rijen => rijen.map(([naam, n]) => `<p class="bolnaam"><b>${naam}</b> ${nl(n, 1)} ${nl(n, 1) === '1' ? 'aarde' : 'aardes'}</p>${bollen(n, naam)}`).join('');

/* ---------- Hoe groot moet een land zijn? ---------- */
const kaartzin = (l, x) => x >= 1 ? `${l[0]} heeft ${nl(x, 1)} keer zoveel natuur nodig als het zelf heeft.` : `${l[0]} houdt natuur over. ${nl(100 * x)}% van de eigen natuur is genoeg.`;
function opblazen(el) {
  el.innerHTML = `<p>Kies een land. Hoe groot moet het zijn om zelf alles te leveren wat de inwoners gebruiken? Schuif de stippellijn en kijk daarna.</p>
    ${lijst('land', LIJST, 'Land', V.land)}${schuif('schat', 'Jouw schatting', .1, 8, .1, V.schat)}
    <div class="actions"><button type="button" class="btn" id="kijkland">Laat het zien</button></div><div id="uit" aria-live="polite"></div>`;
  let open = false, beurt = 0;
  const f = async id => { const code = V.land, mijn = ++beurt; if (id === 'land' || !id) { open = false; $('#uit').innerHTML = ''; }
    $('#o-schat').textContent = V.schat === 1 ? 'even groot' : `${nl(V.schat, 1)} keer zo groot`;
    const k = await laad(code); if (mijn !== beurt || !$('#kijkland')) return;
    const l = LANDEN[code], x = nodig(l), ruim = Math.max(open ? x : 1, V.schat);
    toon('', { kop: open ? kaartzin(l, x) : l[0], onder: open ? `${x >= 1 ? 'Rood: zo groot zou het land moeten zijn.' : 'Licht: dit deel is genoeg.'} Stippellijn: jouw schatting.` : 'Bruin: het land zoals het is. Stippellijn: jouw schatting.',
      grafiek: teken(k, { keer: open ? x : null, schat: V.schat, ruim, naam: open ? kaartzin(l, x) : `Kaart van ${l[0]} met jouw schatting als stippellijn.` }) });
    if (open) { const v = V.schat / x; $('#uit').innerHTML = `<div class="fb info"><b>${v > .75 && v < 1.33 ? 'Goed geschat!' : v < 1 ? 'Het is meer dan je dacht.' : 'Het is minder dan je dacht.'}</b> ${kaartzin(l, x)} ${x >= 1 ? 'De rest komt uit andere landen, of de natuur gaat achteruit.' : 'Dat komt vooral door veel natuur per inwoner.'}</div>
      <h3>Als iedereen zo leeft</h3>${bolrij([[l[0], aardes(l[1])]])}`; } };
  koppel(V, ['land', 'schat'], f); $('#kijkland').onclick = () => { open = true; f('kijk'); }; f();
}

/* ---------- Voetafdruktest ---------- */
let TT = null; // alleen in het geheugen: er wordt niets bewaard
function testbeeld(klaar) { const r = test(TT.a), n = naarAardes(r.kg), wie = WIE[TT.wie]?.naam;
  toon('', { kop: klaar ? `Leeft iedereen zo, dan zijn er ${nl(n, 1)} aardes nodig.` : 'De bollen tellen mee', onder: klaar ? 'Dit is een schatting. Het gaat om de verschillen, niet om het precieze getal.' : 'Vragen die je nog niet hebt gedaan, tellen als gemiddeld.',
    grafiek: `<div class="bolvak">${bolrij([[wie || 'Jij', n], ['Gemiddeld in Nederland', aardes(LANDEN.NLD[1])], ...(klaar ? [['Gemiddeld op de wereld', aardes(NU[1])]] : [])])}</div>` }); return { r, n }; }
function vragenlijst(el) {
  const ga = () => { vragenlijst(el); ($('#proef h3') || $('#proef')).focus?.(); };
  if (!TT) {
    el.innerHTML = `<p>Beantwoord zeven vragen. Dan zie je hoeveel aardes er nodig zijn als iedereen zo leeft.</p><p>Wil je niets over jezelf invullen? Kies dan Sam of Noor. Zij zijn verzonnen.</p>
      <div class="choices kolom">${[['zelf', 'Voor mezelf'], ['sam', 'Voor Sam'], ['noor', 'Voor Noor']].map(([k, t]) => `<button type="button" class="choice" data-wie="${k}">${t}</button>`).join('')}</div><p class="small">Je antwoorden worden niet bewaard en niet verstuurd.</p>`;
    toon('aarde', { kop: 'Hoeveel aardes?', onder: 'Er is er maar één.' });
    el.querySelectorAll('[data-wie]').forEach(b => b.onclick = () => { TT = { wie: b.dataset.wie, a: {}, i: 0 }; ga(); }); return;
  }
  const w = WIE[TT.wie], verhaal = w ? `<div class="fb info">${w.tekst}</div>` : '', ster = t => t.replace(' *', '');
  if (TT.i < TEST.length) {
    const v = TEST[TT.i];
    el.innerHTML = `${verhaal}<p class="small">Vraag ${TT.i + 1} van ${TEST.length}</p><h3 tabindex="-1">${w ? v.over.replace('#', w.naam) : v.vraag}</h3>
      <div class="choices kolom">${v.keuzes.map(([t], i) => `<button type="button" class="choice" data-antw="${i}" aria-pressed="${TT.a[v.id] === i}">${ster(t)}</button>`).join('')}</div>
      <div class="actions"><button type="button" class="btn sec" id="tvor">← Terug</button></div>`;
    testbeeld(false);
    el.querySelectorAll('[data-antw]').forEach(b => b.onclick = () => { TT.a[v.id] = +b.dataset.antw; TT.i++; ga(); });
    $('#tvor').onclick = () => { if (TT.i) TT.i--; else TT = null; ga(); }; return;
  }
  el.innerHTML = `${verhaal}<h3 tabindex="-1">De uitslag${w ? ` van ${w.naam}` : ''}</h3><div id="uit"></div><div class="fb info" id="zin" aria-live="polite"></div>
    <h3>Wat als?</h3><p>Verander een antwoord en kijk wat het scheelt.</p>${TEST.map(v => `<label class="keuze" for="t-${v.id}"><span class="small">${w ? v.kort + (v.factor ? ': gedrag' : v.id === 'huis' ? ': het huis' : '') : v.vraag}</span><select id="t-${v.id}">${v.keuzes.map(([t], i) => `<option value="${i}" ${TT.a[v.id] === i ? 'selected' : ''}>${ster(t)}</option>`).join('')}</select></label>`).join('')}
    <div class="actions"><button type="button" class="btn sec" id="topnieuw">Opnieuw beginnen</button></div>`;
  const begin = naarAardes(test(TT.a).kg);
  const f = () => { const { r, n } = testbeeld(true), d = n - begin, rij = Object.entries(r.delen).sort((x, y) => (x[0].startsWith('wat') - y[0].startsWith('wat')) || y[1] - x[1]);
    $('#uit').innerHTML = balken(rij.map(([t, kg]) => [t, kg, `${nl(naarAardes(kg), 1)}`, t.startsWith('wat') ? '#8a8172' : K1])) + '<p class="small">De getallen zijn aardes.</p>';
    const top = TEST.map(v => [v, naarAardes(test(TT.a).kg - test({ ...TT.a, [v.id]: v.keuzes.reduce((m, k, i) => k[1] < v.keuzes[m][1] ? i : m, 0) }).kg)]).sort((x, y) => y[1] - x[1])[0];
    $('#zin').innerHTML = Math.abs(d) > .04 ? `<b>Dat is ${nl(Math.abs(d), 1)} aarde ${d < 0 ? 'minder' : 'meer'} dan eerst.</b> ${n > 1.05 ? 'Eén aarde haal je niet alleen. Ook de overheid en bedrijven moeten iets veranderen.' : ''}` : `<b>De meeste winst zit hier bij: ${top[0].kort}.</b> Het grijze deel kies je niet zelf. Denk aan wegen, ziekenhuizen en het gebouw waarin je woont.`; };
  TEST.forEach(v => $('#t-' + v.id).onchange = e => { TT.a[v.id] = +e.target.value; f(); }); $('#topnieuw').onclick = () => { TT = null; ga(); }; f();
}

/* ---------- 1. Landen vergelijken ---------- */
function landen(el) {
  const namen = LIJST;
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
    toon(V.hoofd === 'rund' ? 'vee' : { rijst: 'rijst', brood: 'brood' }[V.bij] || 'aarde', { kop: r.delen.map(d => d[0]).join(' · '), onder: 'Dit zijn wereldgemiddelden. Van boerderij tot boerderij verschilt het veel.' }); };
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

/* ---------- Duurzame ontwikkeling: goed leven binnen één aarde ---------- */
function puntenkaart(land, pijl, zoek) {
  const HH = 330, x = e => 62 + e / 8 * 480, y = h => HH - 44 - (h - .35) / .65 * (HH - 70), naam = `Grafiek met veertig landen. Van links naar rechts: voetafdruk per persoon. Van onder naar boven: hoe goed mensen gemiddeld leven.${land ? ` ${LANDEN[land][0]}: voetafdruk ${nl(LANDEN[land][1], 1)}, HDI ${nl(HDI[land], 2)}.` : ''}`;
  const [ex, hy] = land ? [LANDEN[land][1], HDI[land]] : [0, 0], n = pijl ? [Math.max(.3, ex * (1 + pijl.e / 100)), Math.min(1, hy + pijl.h)] : null, rechts = x(ex) > 400;
  return `<svg class="punten" viewBox="0 0 560 ${HH}" role="img" aria-label="${naam}"><rect x="${x(0)}" y="${y(1)}" width="${x(NU[2]) - x(0)}" height="${y(GOED) - y(1)}" fill="#cfe8d2" stroke="#2f7d32" stroke-width="2" stroke-dasharray="6 4"/>
    <line class="as" x1="${x(0)}" x2="${x(8)}" y1="${y(.35)}" y2="${y(.35)}"/><line class="as" x1="${x(0)}" x2="${x(0)}" y1="${y(1)}" y2="${y(.35)}"/>${[0, 2, 4, 6, 8].map(v => `<text x="${x(v)}" y="${y(.35) + 17}" text-anchor="middle">${v}</text>`).join('')}${[.4, .7, 1].map(v => `<text x="${x(0) - 6}" y="${y(v) + 4}" text-anchor="end">${nl(v, 1)}</text>`).join('')}
    <text x="${x(4)}" y="${HH - 6}" text-anchor="middle">voetafdruk per persoon (gha)</text><text transform="rotate(-90)" x="${-(HH - 60) / 2}" y="14" text-anchor="middle">ontwikkeling (HDI)</text>
    ${Object.keys(LANDEN).map(c => `<circle data-punt="${c}" cx="${x(LANDEN[c][1]).toFixed(1)}" cy="${y(HDI[c]).toFixed(1)}" r="${c === land ? 9 : 5.5}" fill="${c === land ? '#b3261e' : '#1f6f8b'}" stroke="#fff" stroke-width="1.5"/>`).join('')}
    ${n ? `<path d="M${x(ex)} ${y(hy)}L${x(n[0])} ${y(n[1])}" stroke="#b3261e" stroke-width="3" stroke-dasharray="5 4"/><circle cx="${x(n[0])}" cy="${y(n[1])}" r="9" fill="#fff" stroke="#b3261e" stroke-width="4"/>` : ''}
    ${land && !zoek ? `<text class="zt halo" x="${x(ex) + (rechts ? -13 : 13)}" y="${y(hy) + 22}" text-anchor="${rechts ? 'end' : 'start'}">${LANDEN[land][0]}</text>` : ''}</svg><p class="sleutel"><span><i class="rond" style="background:#cfe8d2;border:2px dashed #2f7d32"></i>goed leven binnen één aarde</span><span><i class="rond" style="background:#1f6f8b"></i>een land</span></p>`;
}
function ontwikkeling(el) {
  el.innerHTML = `<p>Elk punt is een land. In het groene vak leven mensen goed <b>en</b> past het binnen één aarde. Welke landen liggen erin? Kies een land of tik op een punt.</p>
    ${lijst('ol', LIJST, 'Land', V.ol)}<h3>Breng dit land in het groene vak</h3>${schuif('oef', 'Voetafdruk', -90, 50, 5, V.oef)}${schuif('ohdi', 'Gezondheid, onderwijs en inkomen', -.1, .4, .02, V.ohdi)}<div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = id => { const c = V.ol, l = LANDEN[c], h = HDI[c]; if (id === 'ol') { V.oef = 0; V.ohdi = 0; $('#s-oef').value = 0; $('#s-ohdi').value = 0; }
    const e2 = Math.max(.3, l[1] * (1 + V.oef / 100)), h2 = Math.min(1, h + V.ohdi), weg = V.oef || V.ohdi, in2 = e2 <= NU[2] + .05 && h2 >= GOED;
    $('#o-oef').textContent = V.oef ? `${V.oef > 0 ? '+' : '−'}${Math.abs(V.oef)}%: ${nl(e2, 1)} gha` : `zoals nu: ${nl(l[1], 1)} gha`; $('#o-ohdi').textContent = V.ohdi ? `${nl(h2, 2)}` : `zoals nu: ${nl(h, 2)}`;
    const nu = { 'goed-binnen': 'ligt nu al in het groene vak. Dat zegt niets over water, vrijheid of ongelijkheid.', 'goed-boven': 'is ver ontwikkeld, maar gebruikt te veel. De voetafdruk moet omlaag.', 'arm-binnen': 'past binnen één aarde. Maar mensen leven er gemiddeld korter en gaan korter naar school.', 'arm-boven': 'heeft twee opgaven tegelijk: beter leven en minder gebruiken.' }[vakVan(c)];
    $('#zin').innerHTML = !weg ? `<b>${l[0]}</b> ${nu}` : in2 ? `<b>Gelukt.</b> ${l[1] > NU[2] ? `De voetafdruk gaat van ${nl(l[1], 1)} naar ${nl(e2, 1)} gha.` : 'De voetafdruk blijft klein en mensen leven beter.'} Dit is wat men <b>duurzame ontwikkeling</b> noemt.` : e2 > NU[2] + .05 && h2 < GOED ? '<b>Nog niet.</b> Beide moeten nog veranderen.' : e2 > NU[2] + .05 ? '<b>Nog niet.</b> De voetafdruk is nog te groot.' : '<b>Nog niet.</b> Mensen leven nog niet goed genoeg.';
    toon('', { kop: 'Goed leven binnen één aarde', onder: `HDI telt levensduur, onderwijs en inkomen samen tot een getal van 0 tot 1. Vanaf 0,7 noemt de VN dat hoog. Cijfers van 2023.${c === 'NLD' ? ' De voetafdruk van Nederland is van 2022, uit een andere editie.' : ''}`, grafiek: puntenkaart(c, weg ? { e: V.oef, h: V.ohdi } : null) });
    document.querySelectorAll('[data-punt]').forEach(p => p.onclick = () => { V.ol = p.dataset.punt; $('#k-ol').value = V.ol; f('ol'); }); };
  koppel(V, ['ol', 'oef', 'ohdi'], f); f();
}

UITLEG[2].grafiek = () => `<div class="bolvak">${bolrij([['We gebruiken', aardes(NU[1])], ['Er is', 1]])}</div>`;
UITLEG[3].grafiek = () => jaargrafiek(2023);
const PAAR = [LANDEN.IND, LANDEN.NLD];
UITLEG[4].grafiek = () => `<h3>Per persoon</h3>${balken(PAAR.map(l => [l[0], l[1], `${nl(l[1], 1)} gha`, K1]))}<h3>Heel het land</h3>${balken(PAAR.map(l => [l[0], totaal(l), `${nl(totaal(l))} mln gha`, K2]))}`;
const [KN, KB] = await Promise.all([laad('NLD'), laad('BRA')]), xn = nodig(LANDEN.NLD), xb = nodig(LANDEN.BRA);
UITLEG.at(-1).grafiek = () => puntenkaart('');
UITLEG[9].grafiek = () => teken(KN, { keer: xn, ruim: xn, naam: kaartzin(LANDEN.NLD, xn) });
const vragen = Object.fromEntries(ONDERDELEN.flatMap(o => o.vragen).filter(v => v.kaart).map(v => [v.kaart, v]));
ONDERDELEN.find(o => o.id === 'ontwikkeling').vragen.forEach(v => { if (v.land) v.grafiek = () => puntenkaart(v.land, null, true); });
vragen.NLD.grafiek = () => teken(KN, { keer: xn, ruim: xn, naam: 'Kaart. Nederland is bruin. Een rode vorm eromheen is ruim vijf keer zo groot.' });
vragen.BRA.grafiek = () => teken(KB, { keer: xb, ruim: 1, naam: 'Kaart. Brazilië is bruin. Binnenin ligt een kleinere, lichte vorm.' });
// De kaart van Nederland en van Brazilië staan ook in de uitleg en bij twee vragen.
startLab({ app: 'voetafdruk', foto: FOTO, begin: 'aarde', uitleg: UITLEG, hulp: HULP, onderdelen: ONDERDELEN,
  proeven: [['opblazen', 'Hoe groot moet een land zijn?', opblazen], ['test', 'Doe de voetafdruktest', vragenlijst], ['ontwikkeling', 'Goed leven binnen één aarde', ontwikkeling], ['landen', 'Vergelijk twee landen', landen], ['water', 'Schat het verborgen water', water], ['eten', 'Stel je bord samen', eten], ['jaren', 'De aarde door de jaren', jaren]],
  samen: [['Vraag', 'voetafdruk: wat mensen gebruiken'], ['Aanbod', 'biocapaciteit: wat de natuur levert']],
  verder: [['../wereldcijferslab/index.html#landen', 'Vergelijk twee landen op meer cijfers'], ['../boerenlab-sahel.html', 'Boer in de Sahel'], ['../../scheikunde/broeikaseffect/', 'Broeikaseffect']] });
