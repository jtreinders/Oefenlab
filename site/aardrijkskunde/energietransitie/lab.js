import { startLab, toon, vlak, pad, balken, schuif, seg, lijst, koppel, nl, $, B, H, L, R, T, O } from '../fotolab.js';
import { FOTO } from './foto.js';
import { ENERGIE, STROOM } from './data.js';
import { jaar, NU } from './model.js';
import { BRONNEN, UITLEG, ONDERDELEN } from './inhoud.js';
import { HULP } from './uitleghulp.js';
import { genoeg, kringloop, kringbeeld, weekbeeld } from './spelen.js';
import { biobrandstof, biostil } from './bio.js';
import { gasmarkt, watals, gasbeeld, prijsbeeld } from './gas.js';

const V = { wat: 'alles', jaar: 2025, bron: 'wind', ...NU };
const K = { olie: '#5b4636', gas: '#b45309', kolen: '#2b2b2b', hern: '#2f7d32', kern: '#6d28d9', wind: '#1f6f8b', zon: '#b88a00', bio: '#2f7d32' };
const pct = (a, b) => `${nl(100 * a / b, 0)}%`;

/* ---------- 1. Energie en stroom door de jaren ---------- */
function lijnen(alles, nu) {
  // aandeel fossiel (doorgetrokken) en hernieuwbaar (onderbroken) per jaar
  const rij = alles ? ENERGIE.map(r => [r[0], (r[2] + r[3] + r[4]) / r[1], r[5] / r[1]]) : STROOM.map(r => [r[0], (r[2] + r[3]) / r[1], (r[4] + r[5] + r[6]) / r[1]]);
  const a = rij[0][0], z = rij.at(-1)[0], x = j => L + (B - L - R) * (j - a) / (z - a), y = v => H - O - (H - O - T) * v, n = rij.find(r => r[0] === nu), st = z - a > 30 ? 10 : 2;
  const hern = alles ? rij.filter(r => r[0] >= 1990) : rij, tik = []; for (let j = Math.ceil(a / st) * st; j <= z; j += st) tik.push(j);
  return vlak(`<path class="lijn" d="${pad(rij.map(r => [x(r[0]), y(r[1])]))}"/><path class="lijn2" d="${pad(hern.map(r => [x(r[0]), y(r[2])]))}"/><circle class="punt" cx="${x(nu)}" cy="${y(n[1])}" r="6"/>
    ${[0, .5, 1].map(v => `<text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v * 100}%</text>`).join('')}${tik.map(j => `<text x="${Math.min(x(j), B - R - 14)}" y="${H - O + 14}" text-anchor="middle">${j}</text>`).join('')}`, 'jaar', 'aandeel', `Aandeel fossiel in ${nu}: ${pct(n[1], 1)}.`)
    + '<p class="sleutel"><span><i style="border-top:3px solid #7a5a12"></i>' + (alles ? 'olie, gas en kolen' : 'gas en kolen') + '</span><span><i style="border-top:3px dashed #1f6f8b"></i>hernieuwbaar</span></p>';
}
function mix(el) {
  const bouw = () => { const alles = V.wat === 'alles', D = alles ? ENERGIE : STROOM, a = D[0][0], z = D.at(-1)[0]; V.jaar = Math.min(z, Math.max(a, V.jaar));
    el.innerHTML = `<p>Kies eerst <b>alle energie</b> en daarna <b>alleen stroom</b>. Hoe groot is het deel zon en wind?</p>${seg('wat', [['alles', 'Alle energie'], ['stroom', 'Alleen stroom']], 'Waar kijk je naar?', V.wat)}${schuif('jaar', 'Jaar', a, z, 1, V.jaar)}<div id="uit"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
    const f = () => { const r = D.find(q => q[0] === V.jaar), t = r[1]; $('#o-jaar').textContent = V.jaar;
      const rij = alles ? [['aardolie', r[2], K.olie], ['aardgas', r[3], K.gas], ['steenkool', r[4], K.kolen], ['hernieuwbaar', r[5], K.hern], ['kernenergie', r[6], K.kern]] : [['aardgas', r[2], K.gas], ['steenkool', r[3], K.kolen], ['wind', r[4], K.wind], ['zon', r[5], K.zon], ['biomassa', r[6], K.bio], ['kernenergie', r[7], K.kern]];
      const leeg = alles && V.jaar < 1990;
      $('#uit').innerHTML = balken(rij.filter(q => !(leeg && q[0] === 'hernieuwbaar')).map(([n, v, k]) => [n, Math.max(0, v), pct(Math.max(0, v), t), k]), t);
      const h = alles ? r[5] : r[4] + r[5] + r[6];
      $('#zin').innerHTML = leeg ? `<b>In ${V.jaar} draaide Nederland bijna helemaal op fossiele brandstoffen.</b> Hernieuwbare energie telde het CBS toen nog niet apart.` : `<b>In ${V.jaar} was ${pct(h, t)} van ${alles ? 'alle energie' : 'de gemaakte stroom'} hernieuwbaar.</b> ${alles ? 'Wat overblijft tot 100% is vooral afval, en stroom die we kopen of verkopen.' : 'Wat overblijft tot 100% is vooral afval en restgas uit fabrieken.'}`;
      toon(alles ? 'raffinaderij' : 'windzee', { kop: alles ? 'Alle energie in Nederland' : 'Alleen de stroom die Nederland maakt', onder: alles ? 'Dit is energie voor huizen, vervoer, fabrieken en stroom samen. Ook olie als grondstof voor plastic telt mee.' : 'Stroom is maar een deel van alle energie die we gebruiken.', grafiek: lijnen(alles, V.jaar) }); };
    koppel(V, ['jaar'], f); koppel(V, ['wat'], () => { bouw(); $(`#proef [data-wat="${V.wat}"]`).focus(); }); f(); };
  bouw();
}

/* ---------- 2. Bronnen vergelijken ---------- */
function bronnen(el) {
  el.innerHTML = `<p>Kies een bron. Zoek het voordeel dat jij het belangrijkst vindt, en het nadeel.</p>${lijst('bron', Object.entries(BRONNEN).map(([k, b]) => [k, b.naam]), 'Kies een bron', V.bron)}<div id="uit" aria-live="polite"></div>`;
  const f = () => { const b = BRONNEN[V.bron]; $('#uit').innerHTML = `<div class="decide"><div class="a"><b>Voordelen</b><ul>${b.plus.map(x => `<li>${x}</li>`).join('')}</ul></div><div class="b"><b>Nadelen</b><ul>${b.min.map(x => `<li>${x}</li>`).join('')}</ul></div></div><h3>Hoeveel CO₂ per kilowattuur?</h3>${balken(Object.entries(BRONNEN).map(([k, x]) => [k === V.bron ? `<b>${x.naam}</b>` : x.naam, x.kg, `${x.kg} gram`, k === V.bron ? '#7a5a12' : '#b9a67c']))}`;
    toon(b.foto, { kop: b.naam, onder: `${b.hern ? 'Hernieuwbaar.' : V.bron === 'kern' ? 'Niet hernieuwbaar, ook niet fossiel.' : 'Fossiel.'} De CO₂ is geteld over het hele leven: bouwen, brandstof, gebruiken en afbreken. Bij biomassa hangt het sterk af van waar het vandaan komt.` }); };
  koppel(V, ['bron'], f); f();
}

/* ---------- 3. Maak zelf een plan ---------- */
function plan(el) {
  el.innerHTML = `<p>Maak een plan voor de stroom van Nederland. Begin met de stand van nu. Verhoog daarna de vraag: straks rijden meer auto’s op stroom.</p>
    ${schuif('vraag', 'Vraag naar stroom', 100, 240, 10, V.vraag)}${schuif('zee', 'Wind op zee', 0, 40, 1, V.zee)}${schuif('land', 'Wind op land', 0, 12, 1, V.land)}${schuif('zon', 'Zonnepanelen', 0, 100, 1, V.zon)}${schuif('kern', 'Kernenergie', 0, 6, .5, V.kern)}
    <div class="actions"><button type="button" class="btn sec" id="nu">Terug naar nu</button></div>`;
  const ids = ['vraag', 'zee', 'land', 'zon', 'kern'], f = () => { const u = jaar(V); $('#o-vraag').textContent = `${V.vraag} miljard kWh`; for (const k of ids.slice(1)) $('#o-' + k).textContent = `${nl(V[k], 1)} GW`;
    const rij = [['wind op zee', u.uit.zee, K.wind], ['wind op land', u.uit.land, '#5b93a8'], ['zon', u.uit.zon, K.zon], ['kernenergie', u.uit.kern, K.kern], ['nog nodig uit gas', u.rest, K.gas]];
    toon('zonpark', { kop: u.rest ? `Er is nog ${nl(u.rest, 0)} miljard kWh uit gas nodig` : 'Over het hele jaar is er genoeg stroom', onder: `${u.rest ? `Daarbij komt ongeveer ${nl(u.co2, 0)} miljard kilo CO₂ vrij. ` : `Er is ${nl(u.over, 0)} miljard kWh over. Toch heb je opslag nodig, want de zon schijnt niet als jij dat wilt. `}Voor jouw wind op zee zijn ongeveer ${nl(u.molens, 0)} molens van de grootste soort nodig. Alle zonnepanelen samen zijn ongeveer ${nl(u.zonkm2, 0)} km² groot. Ter vergelijking: Texel is ruim 160 km².`,
      grafiek: balken(rij.map(([n, v, k]) => [n, v, `${nl(v, 0)} miljard kWh`, k]), Math.max(V.vraag, u.som)) }); };
  koppel(V, ids, f); f();
  $('#nu').onclick = () => { Object.assign(V, NU); ids.forEach(k => $('#s-' + k).value = V[k]); f(); };
}

for (const u of [...UITLEG, ...ONDERDELEN.flatMap(o => o.vragen)]) if (u.beeld) u.grafiek = { week: weekbeeld, kring: kringbeeld, gas2021: () => gasbeeld('2021-01'), gas2026: () => gasbeeld('2026-10'), prijs: prijsbeeld, bio: () => biostil('koolzaad'), diesel: () => biostil('aardolie') }[u.beeld];
startLab({ app: 'energietransitie', foto: FOTO, begin: 'windzee', uitleg: UITLEG, hulp: HULP, onderdelen: ONDERDELEN,
  proeven: [['genoeg', 'Genoeg stroom, elk uur?', genoeg], ['kringloop', 'De koolstofkringloop', kringloop], ['bio', 'Rijden op planten: biobrandstof', biobrandstof], ['mix', 'Waar komt onze energie vandaan?', mix], ['bronnen', 'Vergelijk zes bronnen', bronnen], ['plan', 'Maak een plan voor een heel jaar', plan], ['gasmarkt', 'Vwo: de wereldmarkt van gas', gasmarkt], ['watals', 'Vwo: wat als de gaskraan dichtgaat?', watals]],
  samen: [['Fossiel', 'olie, gas en kolen · raakt op · veel CO₂'], ['Hernieuwbaar', 'zon, wind, water en biomassa · raakt niet op']],
  verder: [['../../techniek/duurzame-energielab/index.html', 'Techniek: zonnepanelen, wind en waterstof'], ['../../scheikunde/broeikaseffect/', 'Hoe werkt het broeikaseffect?'], ['../verdieping/index.html?proef=klimaat', 'Klimaatverandering']] });
