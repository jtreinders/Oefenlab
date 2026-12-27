import { startLab, toon, vlak, pad, balken, schuif, seg, lijst, koppel, nl, $, $$, B, H, L, R, T, O } from '../fotolab.js';
import { FOTO } from './foto.js';
import { PERIODEN, BOUW, DEEL, JAREN, LANDEN } from './data.js';
import { PLAN, wijk } from './model.js';
import { WIJKEN, UITLEG, ONDERDELEN } from './inhoud.js';
import { HULP } from './uitleghulp.js';
import { filmvak, film, echt, legenda } from '../beweging.js';
import { straat, KL } from './beeld.js';

const V = { jaar: 1900, wijk: 'rond1900', tijd: '', a: 'NLD', b: 'NGA', plan: 'vrij', later: 0 };
const BR = '#7a5a12', BL = '#1f6f8b';

/* ---------- 1. Groeikaart: elk gebouw heeft een grijswaarde: 1 = voor 1900, 2 = 1900, 127 = 2025 (keer 2) ---------- */
let codes = null, laden = null, KW = 0, KH = 0;
const haal = () => laden ??= new Promise((goed, fout) => { const im = new Image(); im.onerror = fout; im.onload = () => { const c = document.createElement('canvas'); KW = c.width = im.width; KH = c.height = im.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, KW, KH).data; codes = new Uint8Array(KW * KH); for (let i = 0; i < codes.length; i++) codes[i] = Math.round(d[i * 4] / 2); goed(); }; im.src = 'foto/groei.png'; });
function verf(jaar) {
  let c = $('#stage canvas'); if (!c) { $('#stage').insertAdjacentHTML('beforeend', '<canvas class="op" aria-hidden="true"></canvas>'); c = $('#stage canvas'); c.width = KW; c.height = KH; }
  const x = c.getContext('2d'), p = x.createImageData(KW, KH), g = new Uint32Array(p.data.buffer), grens = jaar - 1898; // kleur als 0xAABBGGRR
  for (let i = 0; i < codes.length; i++) { const k = codes[i]; if (k && k <= grens) g[i] = grens - k < 20 && k > 1 ? 0xff1f2bc4 : k === 1 ? 0xff1a1208 : 0xff2f6f9a; }
  x.putImageData(p, 0, 0);
}
function groei(el) {
  el.innerHTML = `<p>Dit is Groningen. Schuif door de tijd. Waar kwamen de nieuwe huizen? Elk vlekje is een gebouw dat er nu nog staat.</p>${schuif('jaar', 'Jaar', 1900, 2025, 1, V.jaar)}
    <div class="actions"><button type="button" class="btn sec" id="speel">▶ Speel af</button></div><div class="fb info" id="zin"></div>`;
  let klok = 0; const stop = () => { clearInterval(klok); klok = 0; if ($('#speel')) $('#speel').textContent = '▶ Speel af'; };
  const f = () => { $('#o-jaar').textContent = V.jaar; const d = DEEL[V.jaar - 1899];
    $('#zin').innerHTML = `<b>Van de gebouwen van nu stond in ${V.jaar} ${nl(d)}% er al.</b> ${V.jaar < 1920 ? 'De stad is klein en rond.' : V.jaar < 1945 ? 'Er komen wijken net buiten het centrum bij.' : V.jaar < 1960 ? 'Na de oorlog begint het bouwen opnieuw.' : V.jaar < 1980 ? 'Grote nieuwe wijken met flats komen in het westen en zuiden.' : V.jaar < 2000 ? 'In het noordoosten komen wijken met woonerven.' : 'Er wordt aan de randen gebouwd, en ook tussen de oude gebouwen.'}`;
    toon('kaart', { kop: `Groningen in ${V.jaar}`, onder: 'Gebouwen die gesloopt zijn, ontbreken. Vroeger stonden er dus meer oude huizen.', grafiek: '<p class="sleutel"><span><i style="border-top:12px solid #08121a"></i>van vóór 1900</span><span><i style="border-top:12px solid #9a6f2f"></i>ouder dan 20 jaar</span><span><i style="border-top:12px solid #c42b1f"></i>nieuw: afgelopen 20 jaar</span></p>' });
    if (codes) verf(V.jaar); else haal().then(() => { if ($('#s-jaar') && $('#stage img')) verf(V.jaar); }).catch(() => {}); };
  koppel(V, ['jaar'], () => { stop(); f(); }); f();
  $('#speel').onclick = () => { if (klok) return stop(); if (V.jaar >= 2025) V.jaar = 1900; $('#speel').textContent = 'Pauzeren'; klok = setInterval(() => { if (!$('#s-jaar')) return clearInterval(klok); V.jaar = Math.min(2025, V.jaar + 5); $('#s-jaar').value = V.jaar; f(); if (V.jaar >= 2025) stop(); }, 700); };
}

/* ---------- 2. Hoe oud is deze wijk? ---------- */
function oud(el) {
  const namen = ['Wijk 1', 'Wijk 2', 'Wijk 3', 'Wijk 4', 'Wijk 5', 'Wijk 6'], volg = ['rond1900', 'flats', 'nieuw', 'oud', 'woonerf', 'interbellum'];
  el.innerHTML = `<p>Zes plekken in Groningen, recht van boven. Uit welke tijd komen de meeste gebouwen? Kijk naar de straten, de daken en het groen.</p>${lijst('wijk', volg.map((k, i) => [k, namen[i]]), 'Kies een luchtfoto', V.wijk)}<div id="gok"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const nieuw = () => { const w = WIJKEN[V.wijk], h = BOUW[V.wijk], som = h.reduce((a, b) => a + b, 0); V.tijd = '';
    $('#gok').innerHTML = seg('tijd', PERIODEN.map((p, i) => [i, p]).filter(p => p[0] !== 3), 'Mijn keuze', ''); $('#zin').textContent = 'Kies eerst zelf. Daarna zie je de echte bouwjaren.';
    toon(V.wijk, { kop: namen[volg.indexOf(V.wijk)], onder: 'De foto is ongeveer 400 meter breed.' });
    koppel(V, ['tijd'], () => { const goed = (w.goed || [w.p]).includes(+V.tijd); $('#zin').innerHTML = `<b>${goed ? 'Goed gezien!' : `Nee. De meeste gebouwen zijn van ${PERIODEN[w.p]}.`} ${w.t}.</b> ${w.uit}`;
      toon(V.wijk, { kop: w.t, onder: `Hieraan herken je hem: ${w.ken}.`, grafiek: `<h3>Bouwjaar van de gebouwen op de foto</h3>${balken(PERIODEN.map((p, i) => [p, h[i], `${nl(100 * h[i] / som)}%`, i === w.p ? BR : '#b9a67c']))}` }); }); };
  koppel(V, ['wijk'], nieuw); nieuw();
}

/* ---------- 3. Verstedelijking ---------- */
function lijnen(a, b) {
  const x = i => L + 6 + (B - L - R - 12) * i / (JAREN.length - 1), y = v => H - O - (H - O - T) * v / 100, A = LANDEN[a], C = LANDEN[b];
  return vlak(`<path class="lijn" d="${pad(A.u.map((v, i) => [x(i), y(v)]))}"/><path class="lijn2" d="${pad(C.u.map((v, i) => [x(i), y(v)]))}"/>${[0, 50, 100].map(v => `<text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v}%</text>`).join('')}${JAREN.map((j, i) => i % 4 ? '' : `<text x="${x(i)}" y="${H - O + 14}" text-anchor="middle">${j}</text>`).join('')}`, 'jaar', 'in de stad', `Deel van de bevolking in steden. ${A.naam}: ${A.u[0]} procent in 1960 en ${A.u.at(-1)} procent in 2025. ${C.naam}: ${C.u[0]} en ${C.u.at(-1)} procent.`) + `<p class="sleutel"><span><i style="border-top:3px solid ${BR}"></i>${A.naam}</span><span><i style="border-top:3px dashed ${BL}"></i>${C.naam}</span></p>`;
}
function wereld(el) {
  const n = Object.entries(LANDEN).map(([k, l]) => [k, l.naam]).sort((p, q) => p[1].localeCompare(q[1], 'nl'));
  el.innerHTML = `<p>Vergelijk twee landen. Waar wonen de meeste mensen in een stad? En waar ging het het snelst?</p><div class="tweeling">${lijst('a', n, 'Eerste land', V.a)}${lijst('b', n, 'Tweede land', V.b)}</div><div id="uit"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => { const p = [LANDEN[V.a], LANDEN[V.b]], k = [BR, BL];
    $('#uit').innerHTML = `<h3>Graad: in de stad in 2025</h3>${balken(p.map((l, i) => [l.naam, l.u.at(-1), `${l.u.at(-1)}%`, k[i]]), 100)}<h3>Tempo: erbij sinds 1960</h3>${balken(p.map((l, i) => [l.naam, l.u.at(-1) - l.u[0], `${l.u.at(-1) - l.u[0]} procentpunt`, k[i]]), 60)}<h3>Deel van de stadsbewoners in de grootste stad</h3>${balken(p.map((l, i) => [l.stad, l.groot, `${l.groot}%`, k[i]]), 50)}`;
    $('#zin').innerHTML = p.filter((l, i) => !i || p[0] !== l).map(l => l.groot >= 25 ? `<b>${l.stad}</b> overheerst: een kwart of meer van alle stadsbewoners van ${l.naam} woont er.` : `In ${l.naam} zijn de stadsbewoners verdeeld over meer steden.`).join(' ');
    toon('centrum', { kop: 'Verstedelijkingsgraad', onder: 'Elk land telt steden op zijn eigen manier. Kleine verschillen zeggen dus weinig.', grafiek: lijnen(V.a, V.b) }); };
  koppel(V, ['a', 'b'], f); f();
}

/* ---------- 4. Opknappen ---------- */
function opknap(el) {
  el.innerHTML = `<p>Een verzonnen oude wijk met 100 huishoudens wordt populair. Jij bent de gemeente. Kies een plan en kijk na twintig jaar wie er woont.</p>${lijst('plan', Object.entries(PLAN).map(([k, p]) => [k, p.naam]), 'Plan', V.plan)}${schuif('later', 'Jaren later', 0, 20, 1, V.later)}<button type="button" class="btn sec" id="speel">▶ Speel 20 jaar af</button><div id="uit"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => { const w = wijk(V.plan, V.later); $('#o-later').textContent = V.later;
    $('#uit').innerHTML = `<h3>Wie woont er?</h3>${balken([['laag inkomen', w.laag, `${w.laag}`, KL.laag], ['midden', w.midden, `${w.midden}`, KL.midden], ['hoog inkomen', w.hoog, `${w.hoog}`, KL.hoog]], 70)}<h3>Hoe staat de wijk ervoor?</h3>${balken([['opgeknapt', w.netjes, `${w.netjes}%`, '#3f7d3a']], 100)}${balken([['huur per maand', w.huur, `€ ${nl(w.huur)}`, '#b45309']], 1300)}`;
    $('#zin').innerHTML = V.later < 10 ? 'Schuif verder door de jaren.' : { vrij: '<b>De wijk is mooi, maar duur.</b> Veel oude bewoners zijn vertrokken. Dit is gentrificatie.', mix: '<b>De wijk is opgeknapt en gemengd.</b> Een deel van de bewoners is wel vertrokken. De gemeente moet meebetalen.', vast: '<b>Bijna iedereen kon blijven.</b> De helft van de huizen is nog niet opgeknapt.' }[V.plan];
    const vorig = wijk(V.plan, Math.max(0, V.later - 1)), vertrek = vorig.laag > w.laag;
    toon('', { kop: PLAN[V.plan].naam, onder: 'Elk raam is één huishouden. Er is geen plan zonder nadeel. Wat vind jij het belangrijkst?', grafiek: filmvak(`Straat na ${V.later} jaar: ${w.netjes} procent opgeknapt, ${w.laag} huishoudens met een laag, ${w.midden} met een midden- en ${w.hoog} met een hoog inkomen.`, 430) + (vertrek ? '<p class="small" style="padding:0 14px">De verhuiswagen rijdt: dit jaar vertrekken er mensen met een laag inkomen.</p>' : '') + legenda([[KL.laag, 'laag inkomen'], [KL.midden, 'midden'], [KL.hoog, 'hoog inkomen']]) + echt(FOTO.gentri) });
    film(t => straat(w, vorig, t)); };
  koppel(V, ['plan', 'later'], f); f();
  const s = $('#s-later'), knop = $('#speel'); let klok = 0; const stop = () => { clearInterval(klok); klok = 0; if (knop.isConnected) knop.textContent = '▶ Speel 20 jaar af'; };
  const zet = j => { s.value = j; s.dispatchEvent(new Event('input', { bubbles: true })); };
  knop.onclick = () => { if (klok) return stop(); if (+s.value >= 20) zet(0); knop.textContent = 'Stop'; klok = setInterval(() => { if (!s.isConnected || +s.value >= 20) return stop(); zet(+s.value + 1); }, 700); };
}

for (const u of UITLEG) if (u.land) u.grafiek = () => lijnen(...u.land);
startLab({ app: 'destad', foto: FOTO, begin: 'stad', uitleg: UITLEG, hulp: HULP, onderdelen: ONDERDELEN,
  proeven: [['groei', 'Zie een stad groeien', groei], ['oud', 'Hoe oud is deze wijk?', oud], ['wereld', 'Steden in de wereld', wereld], ['opknap', 'Een wijk opknappen', opknap]],
  samen: [['Van binnen naar buiten', 'oude binnenstad · rond 1900 · flats · woonerven · nieuwe wijken'], ['Groei', 'graad: hoeveel mensen in de stad · tempo: hoe snel dat verandert']],
  verder: [['../verdieping/index.html?proef=migratie', 'Migratie en verstedelijking'], ['../bevolkingslab/index.html', 'Bevolking'], ['../wereldcijferslab/index.html#landen', 'Vergelijk twee landen op meer cijfers']] });
