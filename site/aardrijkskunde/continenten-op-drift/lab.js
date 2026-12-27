import { startLab, toon, balken, schuif, seg, lijst, koppel, nl, $, $$ } from '../fotolab.js';
import { filmvak, film, echt as foto, legenda } from '../beweging.js';
import { FOTO } from './foto.js';
import { UITLEG, ONDERDELEN, BEWIJS, REIS, VERHAAL, MOMENT, PLATEN } from './inhoud.js';
import { HULP } from './uitleghulp.js';
import { MAX, plekOp, snelheid, afstand, zone, tijdperk, tempo, binnenin, klem } from './model.js';
import { bol, motor, druk, rek, lift, KL } from './beeld.js';

const echt = f => foto(f).replace('Zo ziet het er in het echt uit', `Foto: ${f.titel}`);
const V = { tijd: 0, lon: -20, grens: 'ja', soort: 'fossiel', reis: 'nl', slab: 40, oud: 100, kracht: 'rek', mate: 0, km: 0 };
const pas = (id, t) => { $('#o-' + id).textContent = t; };
const geleden = t => t < 1 ? 'nu' : `${Math.round(t)} miljoen jaar geleden`;
const dicht = (rij, t) => rij.reduce((a, b) => Math.abs(b[0] - t) < Math.abs(a[0] - t) ? b : a);
const breedte = b => `${nl(Math.abs(b), 0)}° ${b >= 0 ? 'noorderbreedte' : 'zuiderbreedte'}`;
const kleuren = [[KL.na, 'Noord-Amerika'], [KL.za, 'Zuid-Amerika'], [KL.eu, 'Europa'], [KL.az, 'Azië'], [KL.af, 'Afrika'], [KL.in, 'India en Arabië'], [KL.au, 'Australië'], [KL.an, 'Antarctica']];

/* speelknop bij een tijdschuif: loopt van vroeger naar nu */
function speler(id, zet) {
  let loop = 0; const s = $('#s-' + id), stop = () => { clearInterval(loop); loop = 0; if ($('#speel')) $('#speel').textContent = '▶ Speel naar nu'; };
  $('#speel').onclick = () => { if (loop) return stop(); if (V.tijd < 5) V.tijd = 250; $('#speel').textContent = 'Stop'; loop = setInterval(() => { if (!s.isConnected) return clearInterval(loop); if (V.tijd <= 0) return stop(); V.tijd = Math.max(0, V.tijd - 1); s.value = V.tijd; zet(); }, 60); };
  return stop;
}
/* met muis of vinger aan de wereldbol draaien */
function draaibaar(zet) {
  const s = $('.film svg'); let x0 = null; s.style.cursor = 'grab'; s.style.touchAction = 'pan-y';
  s.onpointerdown = e => { x0 = e.clientX; s.setPointerCapture(e.pointerId); }; s.onpointerup = s.onpointercancel = () => { x0 = null; };
  s.onpointermove = e => { if (x0 === null) return; V.lon = ((V.lon - (e.clientX - x0) * .45 + 540) % 360) - 180; x0 = e.clientX; const r = $('#s-lon'); if (r) r.value = V.lon; zet(); };
}
/* de tekening hoeft alleen opnieuw als er iets verandert */
const zuinig = (sleutel, teken) => { let oud = '', beeld = ''; return () => { const k = sleutel(); if (k !== oud) { oud = k; beeld = teken(); } return beeld; }; };

/* ---------- 1. terug naar Pangea ---------- */
function proefTijd(el) {
  el.innerHTML = `<p>Schuif terug in de tijd. Wanneer lag bijna al het land bij elkaar?</p>${schuif('tijd', 'Tijd', 0, MAX, 1, V.tijd)}<div class="actions"><button type="button" class="btn" id="speel">▶ Speel naar nu</button></div>${schuif('lon', 'Draai de aarde', -180, 180, 1, V.lon)}${seg('grens', [['ja', 'Aan'], ['nee', 'Uit']], 'Plaatgrenzen', V.grens)}<div class="fb info" id="zin" aria-live="polite"></div><div id="uit"></div>`;
  const zin = () => { pas('tijd', geleden(V.tijd)); pas('lon', `${nl(Math.abs(V.lon))}° ${V.lon < 0 ? 'west' : 'oost'}`); const h = `<b>${tijdperk(V.tijd)}.</b> ${dicht(MOMENT, V.tijd)[1]}`; if ($('#zin').innerHTML !== h) $('#zin').innerHTML = h;
    $('#uit').innerHTML = `<p>New York en Marokko lagen toen <b>${nl(Math.round(afstand(plekOp('newyork', V.tijd), plekOp('marokko', V.tijd)) / 100) * 100)} km</b> uit elkaar.</p>`; };
  toon('', { kop: 'De aarde door de tijd', onder: 'Je kunt de bol ook met je vinger of muis draaien. De omtrek van nu is meegedraaid; vroeger lag de kust vaak ergens anders. Hoe verder terug, hoe onzekerder.', grafiek: filmvak('Wereldbol met continenten en plaatgrenzen die door de tijd bewegen.', 470) + legenda([['#e8552b', 'platen gaan uit elkaar'], ['#1d211c', 'een plaat duikt onder']]) + legenda(kleuren) });
  film(zuinig(() => [V.tijd, V.lon, V.grens].join(), () => bol(V.tijd, { lon: V.lon, grenzen: V.grens === 'ja' }))); draaibaar(zin);
  const stop = speler('tijd', zin); koppel(V, ['tijd', 'lon', 'grens'], id => { if (id === 'tijd') stop(); zin(); }); zin();
}
/* ---------- 2. bewijs ---------- */
function proefBewijs(el) {
  V.lon = -5; el.innerHTML = `<p>Kies een soort bewijs. Bekijk de kaart van nu en schuif daarna terug. Wat valt op?</p>${seg('soort', Object.entries(BEWIJS).map(([k, b]) => [k, b.naam]), 'Bewijs', V.soort)}${schuif('tijd', 'Tijd', 0, MAX, 1, V.tijd)}<div class="actions"><button type="button" class="btn sec" id="pangea">Naar Pangea</button><button type="button" class="btn sec" id="nu">Naar nu</button></div>${schuif('lon', 'Draai de aarde', -180, 180, 1, V.lon)}<div class="fb info" id="zin" aria-live="polite"></div>`;
  const KIJK = { pas: [-15, 5], fossiel: [25, -40], ijs: [15, -50], berg: [-30, 35] };
  const zin = () => { pas('tijd', geleden(V.tijd)); pas('lon', `${nl(Math.abs(V.lon))}° ${V.lon < 0 ? 'west' : 'oost'}`); const h = `<b>${BEWIJS[V.soort].naam}.</b> ${V.tijd < 120 ? 'Schuif terug tot ongeveer 250 miljoen jaar geleden. Liggen de sporen dan bij elkaar?' : BEWIJS[V.soort].t}`; if ($('#zin').innerHTML !== h) $('#zin').innerHTML = h; };
  const beeld = () => { toon('', { kop: BEWIJS[V.soort].naam, onder: 'De tekens staan bij bekende vindplaatsen, sterk vereenvoudigd.', grafiek: filmvak(`Wereldbol met ${BEWIJS[V.soort].naam.toLowerCase()}.`, 470) + (V.soort === 'fossiel' ? echt(FOTO.glossopteris) : V.soort === 'berg' ? echt(FOTO.appalachen) : '') }); film(zuinig(() => [V.tijd, V.lon, V.soort].join(), () => bol(V.tijd, { lon: V.lon, lat: KIJK[V.soort][1], grenzen: false, namen: V.soort !== 'fossiel', punten: BEWIJS[V.soort].punten || [] }))); draaibaar(zin); };
  koppel(V, ['soort', 'tijd', 'lon'], id => { if (id === 'soort') { V.lon = $('#s-lon').value = KIJK[V.soort][0]; beeld(); } zin(); });
  const ga = t => { V.tijd = t; $('#s-tijd').value = t; zin(); }; $('#pangea').onclick = () => ga(V.soort === 'ijs' ? 300 : 250); $('#nu').onclick = () => ga(0);
  V.lon = $('#s-lon').value = KIJK[V.soort][0]; beeld(); zin();
}
/* ---------- 3. reis van een plek ---------- */
const TT = Array.from({ length: MAX / 5 + 1 }, (_, i) => i * 5);
function lijntje(id, t) { // breedtegraad tegen de tijd; links is vroeger
  const X = v => 66 + (MAX - v) / MAX * 480, Y = b => 118 - b * 1.12, p = TT.map(v => `${X(v).toFixed(1)} ${Y(plekOp(id, v)[1]).toFixed(1)}`).join('L'), [, b] = plekOp(id, t);
  const vak = [[90, 60, '#e4edf3'], [60, 35, '#dcebd2'], [35, 20, '#f6e6bd'], [20, -20, '#cfe3c8'], [-20, -35, '#f6e6bd'], [-35, -60, '#dcebd2'], [-60, -90, '#e4edf3']].map(([a, c, k]) => `<rect x="66" y="${Y(a)}" width="480" height="${Y(c) - Y(a)}" fill="${k}"/>`).join('');
  return `<svg viewBox="0 0 560 262" role="img" aria-label="Breedtegraad door de tijd">${vak}<path d="M${p}" fill="none" stroke="#1d3a4d" stroke-width="4"/><circle cx="${X(t)}" cy="${Y(b)}" r="8" fill="#b3261e" stroke="#fff" stroke-width="3"/>${[60, 0, -60].map(q => `<text x="60" y="${Y(q) + 6}" text-anchor="end">${q ? Math.abs(q) + (q > 0 ? '° N' : '° Z') : '0°'}</text>`).join('')}${[300, 200, 100].map(q => `<text x="${X(q)}" y="238" text-anchor="middle">${q}</text>`).join('')}<text x="546" y="238" text-anchor="end">nu</text><text x="306" y="258" text-anchor="middle">miljoen jaar geleden</text></svg>`;
}
function proefReis(el) {
  el.innerHTML = `<p>Volg één plek op aarde. Op welke breedte lag hij? Wat betekende dat voor het klimaat?</p>${lijst('reis', Object.entries(REIS), 'Plek', V.reis)}${schuif('tijd', 'Tijd', 0, MAX, 1, V.tijd)}<div class="actions"><button type="button" class="btn" id="speel">▶ Speel naar nu</button></div><div id="uit"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const zin = () => { const [lon, b] = plekOp(V.reis, V.tijd), z = zone(b), v = snelheid(V.reis, V.tijd); V.lon = lon; pas('tijd', geleden(V.tijd));
    $('#uit').innerHTML = `${lijntje(V.reis, V.tijd)}<p>Ligging: <b>${breedte(b)}</b>, ${z[0]}. Snelheid: ongeveer <b>${nl(v, 0) === '0' ? 'minder dan 1' : nl(v, 0)} cm per jaar</b>.</p>`;
    const h = `<b>${REIS[V.reis]}, ${tijdperk(V.tijd)}.</b> ${dicht(VERHAAL[V.reis], V.tijd)[1]}`; if ($('#zin').innerHTML !== h) $('#zin').innerHTML = h; };
  toon('', { kop: 'Reis van één plek', onder: 'De rode stip is de plek die je volgt. De kijkrichting reist mee. Het klimaat hangt niet alleen af van de breedte: in sommige tijden was de hele aarde warmer.', grafiek: filmvak('Wereldbol met een rode stip op de gekozen plek.', 470) });
  film(zuinig(() => [V.tijd, V.reis].join(), () => { const [lon, b] = plekOp(V.reis, V.tijd); return bol(V.tijd, { lon, lat: klem(b * .5, -45, 45), grenzen: false, volg: V.reis }); }));
  const stop = speler('tijd', zin); koppel(V, ['reis', 'tijd'], id => { if (id === 'tijd') stop(); zin(); }); zin();
}
/* ---------- 4. de motor ---------- */
function proefMotor(el) {
  el.innerHTML = `<p>Verander de plaat. Wat maakt hem snel? Voorspel eerst welke regelaar het meest doet.</p>${schuif('slab', 'Deel van de rand dat wegduikt', 0, 100, 5, V.slab)}${schuif('oud', 'Ouderdom van de zeebodem bij de trog', 20, 180, 10, V.oud)}<div class="fb info" id="zin" aria-live="polite"></div><h3>Echte platen: snelheid</h3>${balken(PLATEN.map(([n, v, t]) => [n, v, `${v} cm/jr`, t.startsWith('met') ? '#b3261e' : '#8a8172']))}<p class="small">Rood: platen met een duikende rand. Grijs: bijna geen duikende rand.</p>`;
  const f = () => { const v = tempo(V.slab, V.oud); pas('slab', `${V.slab}%`); pas('oud', `${V.oud} miljoen jaar`);
    $('#zin').innerHTML = `<b>Ongeveer ${nl(v, 1)} cm per jaar.</b> ${V.slab < 5 ? 'Alleen ridge push werkt. De plaat beweegt langzaam, zoals de Noord-Amerikaanse.' : v > 7 ? 'Een lang, koud en zwaar stuk trekt hard. Zo snel gaan de platen in de Grote Oceaan.' : V.oud < 50 ? 'De bodem is nog jong en warm. Hij is licht en trekt niet hard.' : 'Slab pull helpt al flink mee.'}`;
    toon('', { kop: 'Duwen en trekken', onder: 'Schematisch model. De snelheid is geschat met een eenvoudig verband, geen meting.', grafiek: filmvak(`Plaat tussen rug en trog, snelheid ongeveer ${nl(v, 1)} centimeter per jaar.`, 430) }); film(t => motor(V.slab, V.oud, v, t)); };
  koppel(V, ['slab', 'oud'], f); f();
}
/* ---------- 5. druk en rek ---------- */
function proefVervorm(el) {
  el.innerHTML = `<p>Duw de korst in elkaar of trek hem uit elkaar. Hoe ver kun je gaan?</p>${seg('kracht', [['druk', 'Druk'], ['rek', 'Rek']], 'Kracht', V.kracht)}${schuif('mate', 'Hoe lang?', 0, 100, 1, V.mate)}<div class="actions"><button type="button" class="btn" id="speel2">▶ Speel af</button></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  let loop = 0; const s = $('#s-mate'), stop = () => { clearInterval(loop); loop = 0; if ($('#speel2')) $('#speel2').textContent = '▶ Speel af'; };
  const zin = () => { const m = V.mate / 100, d = V.kracht === 'druk'; pas('mate', V.mate < 6 ? 'begin' : V.mate < 40 ? 'enkele miljoenen jaren' : V.mate < 75 ? 'tientallen miljoenen jaren' : 'nog langer');
    const h = d ? (m < .06 ? 'Vlakke lagen gesteente. Kies een langere tijd.' : m < .6 ? '<b>Plooien.</b> De korst wordt korter en dikker. Er groeit een plooiingsgebergte.' : '<b>Overschuiving.</b> Een pakket gesteente schoof over een ander heen. Zoek een plek waar een oudere laag bovenop een jongere ligt.')
      : m < .06 ? 'Een rustige korst. Kies een langere tijd.' : m < .3 ? '<b>Horst en slenk.</b> Het midden zakt langs breuken. Vergelijk met de Roerdalslenk in Limburg en Brabant.' : m < .605 ? '<b>Riftvallei.</b> De mantel welft op en duwt de randen omhoog. Er komen vulkanen en meren. Vergelijk met Oost-Afrika.' : m < .78 ? '<b>Smalle zee.</b> Zeewater stroomt binnen en er ontstaat oceaanbodem. Vergelijk met de Rode Zee.' : '<b>Jonge oceaan.</b> Aan de rug komt steeds nieuwe bodem bij. Vergelijk met de Atlantische Oceaan.';
    if ($('#zin').innerHTML !== h) $('#zin').innerHTML = h; };
  const teken = t => V.kracht === 'druk' ? druk(V.mate / 100, t) : rek(V.mate / 100, t);
  const beeld = () => { const d = V.kracht === 'druk'; toon('', { kop: d ? 'Convergentie: druk' : 'Divergentie: rek', onder: 'Doorsnede van de korst, sterk vereenvoudigd en in de hoogte uitgerekt.', grafiek: filmvak(d ? 'Lagen worden in elkaar gedrukt en plooien.' : 'De korst rekt uit, breekt en wordt een oceaan.', 430) + (d ? echt(FOTO.plooi) + echt(FOTO.overschuiving) : echt(FOTO.horst) + echt(FOTO.afar) + echt(FOTO.rodezee2)) }); film(teken); };
  koppel(V, ['kracht', 'mate'], id => { stop(); if (id === 'kracht') { V.mate = $('#s-mate').value = 0; beeld(); } zin(); if (document.querySelector('.filmknop')?.textContent.includes('Afspelen')) document.querySelector('.film svg').innerHTML = teken(3); });
  $('#speel2').onclick = () => { if (loop) return stop(); if (V.mate >= 100) V.mate = 0; $('#speel2').textContent = 'Stop'; loop = setInterval(() => { if (!s.isConnected) return clearInterval(loop); if (V.mate >= 100) return stop(); s.value = ++V.mate; zin(); if (document.querySelector('.filmknop')?.textContent.includes('Afspelen')) document.querySelector('.film svg').innerHTML = teken(3); }, 110); };
  beeld(); zin();
}
/* ---------- 6. lift ---------- */
function proefLift(el) {
  el.innerHTML = `<p>Neem de lift naar het midden van de aarde. Let op twee momenten waarop alles ineens verandert.</p>${schuif('km', 'Diepte', 0, 6371, 1, V.km)}<div class="keuze"><span class="small">Spring naar</span><span class="seg" role="group" aria-label="Spring naar een laag">${[['Korst', 20], ['Lithosfeer', 80], ['Asthenosfeer', 200], ['Mantel', 1500], ['Buitenkern', 4000], ['Binnenkern', 6000]].map(([n, k]) => `<button type="button" data-spring="${k}">${n}</button>`).join('')}</span></div><div class="fb info" id="zin" aria-live="polite"></div><div id="uit"></div>`;
  const f = () => { const l = binnenin(V.km); pas('km', `${nl(V.km)} km`);
    $('#zin').innerHTML = `<b>Naar samenstelling: ${l.ch}. Naar hardheid: ${l.fy}.</b> ${l.t}`;
    $('#uit').innerHTML = `<h3>Op deze diepte</h3>${balken([['temperatuur', l.T, `${nl(l.T)} °C`, '#c8452b']], 5400)}${balken([['dichtheid', l.dichtheid, `${nl(l.dichtheid, 1)} g/cm³`, '#8a6a3c']], 13.1)}${balken([['P-golf', l.P, `${nl(l.P, 1)} km/s`, '#2f7da6'], ['S-golf', l.S, l.S ? `${nl(l.S, 1)} km/s` : 'komt er niet door', '#6f8f4a']], 13.7)}`; };
  toon('', { kop: 'De aarde in doorsnede', onder: 'De dikte van de lagen is op schaal. Daardoor zie je de korst bijna niet. Temperaturen diep in de aarde zijn schattingen.', grafiek: filmvak('Taartpunt van de aarde met korst, mantel, buitenkern en binnenkern en een lift.', 980) }); film(t => lift(V.km, binnenin(V.km), t));
  koppel(V, ['km'], f); $$('[data-spring]').forEach(b => b.onclick = () => { const doel = +b.dataset.spring, van = V.km; const s = $('#s-km'); let i = 0; const stap = setInterval(() => { if (!s.isConnected) return clearInterval(stap); i++; V.km = Math.round(van + (doel - van) * i / 14); s.value = V.km; f(); if (i >= 14) clearInterval(stap); }, 45); }); f();
}

/* films in de uitleg gebruiken dezelfde tekeningen als de proeven */
const terugloop = (t, van, duur) => Math.max(0, van - (t % (duur + 3)) * van / duur);
const stap = v => Math.round(v * 2) / 2;
const FILMS = {
  drift: ['Pangea valt uiteen tot de continenten van nu', 470, t => bol(stap(terugloop(t, 250, 16)), { lon: -20 }), 'De bol speelt 250 miljoen jaar af in 16 seconden. Oranje: platen gaan uit elkaar. Zwart: een plaat duikt onder.'],
  bewijs: ['Fossielen en gebergten liggen op Pangea bij elkaar', 470, t => bol(stap(260 * Math.min(1, (t % 14) / 9)), { lon: 5, lat: -15, grenzen: false, namen: false, punten: [...BEWIJS.berg.punten, ...BEWIJS.fossiel.punten] }), 'Van nu terug naar Pangea. Bruin: gebergten van dezelfde leeftijd. Groen: Glossopteris. Rood: Mesosaurus. Geel: Lystrosaurus.'],
  india: ['India reist naar het noorden en botst op Azië', 470, t => bol(stap(terugloop(t, 130, 14)), { lon: 70, lat: 0, volg: 'india' }), 'De rode stip volgt India van 130 miljoen jaar geleden tot nu.'],
  nl: ['Nederland reist van de evenaar naar 52 graden noorderbreedte', 470, t => { const q = stap(terugloop(t, 320, 16)), [lon] = plekOp('nl', q); return bol(q, { lon, lat: 20, grenzen: false, volg: 'nl' }); }, 'De rode stip is Nederland. De dikke witte lijn is de evenaar.'],
  motor: ['Een plaat wordt geduwd bij de rug en getrokken bij de trog', 430, t => motor(70, 120, tempo(70, 120), t)], druk: ['Lagen plooien en schuiven over elkaar', 430, t => druk(Math.min(1, (t % 15) / 11), t)], rek: ['Een continent scheurt open', 430, t => rek(Math.min(1, (t % 18) / 14), t)],
  lift: ['Een lift door korst, mantel en kern', 980, t => { const km = Math.min(6371, Math.round((t % 17) / 14 * 6371)); return lift(km, binnenin(km), t); }]
};
for (const u of UITLEG) if (u.film) { const [naam, h, teken, onder] = FILMS[u.film]; u.grafiek = () => filmvak(naam, h); u.na = () => film(teken); u.onder = onder || 'Schematische tekening. Bij Vrij proberen kun je hem zelf bedienen.'; }

startLab({ app: 'continenten-op-drift', foto: FOTO, begin: 'rodezee', uitleg: UITLEG, hulp: HULP, onderdelen: ONDERDELEN,
  proeven: [['tijd', 'Terug naar Pangea', proefTijd], ['bewijs', 'Zoek het bewijs', proefBewijs], ['reis', 'Volg een plek op aarde', proefReis], ['motor', 'Wat maakt een plaat snel?', proefMotor], ['vervorm', 'Duw en trek aan de korst', proefVervorm], ['lift', 'Lift naar het midden van de aarde', proefLift]],
  samen: [['Naar elkaar toe (convergentie)', 'druk · plooien, overschuivingen, subductie · slab pull'], ['Uit elkaar (divergentie)', 'rek · horsten, slenken, rift, nieuwe oceaanbodem · ridge push']],
  verder: [['../platentektonieklab/index.html', 'Platentektoniek en aardbevingen'], ['../vulkanen/index.html', 'Vulkanen'], ['../gesteentekringloop/index.html', 'Gesteentekringloop']] });
