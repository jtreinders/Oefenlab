import { startLab, toon, balken, schuif, seg, lijst, koppel, nl, $ } from '../fotolab.js';
import { WERELDDATA } from '../weerlab/beeld/werelddata.js';
import { FOTO } from './foto.js';
import { STOF, MIJN, CHINA, FABRIEK, ROTTERDAM, ACCRA, ZEE, FASEN, PERJAAR, ACCU } from './data.js';
import { lengte, kring } from './model.js';
import { UITLEG, ONDERDELEN } from './inhoud.js';
import { HULP } from './uitleghulp.js';
import { filmvak, film, echt, legenda, vaart, vaartknop } from '../beweging.js';
import { zuiver, kringbeeld } from './beeld.js';

const V = { stof: 'koper', stap: 0, welk: 'kobalt', deel: 'mijn', uitval: 0, jaren: 3, duur: 3, inzamel: 22 };
const K1 = '#7a5a12', K2 = '#1f6f8b', GROEN = '#3f7d3a', ROOD = '#b3261e';

/* ---------- kaart: gewone lengte-breedtekaart van 1440 bij 720 ---------- */
const X = lon => (lon + 180) * 4, Y = lat => (90 - lat) * 4;
const lijn = (r, aan) => `<path d="M${r.map(p => `${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join('L')}" fill="none" stroke="${aan ? ROOD : '#8a8172'}" stroke-width="${aan ? 7 : 4}" stroke-linejoin="round" stroke-linecap="round"/>${aan ? `<path class="vaart" d="M${r.map(p => `${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join('L')}" fill="none" stroke="#fff" stroke-width="15" stroke-dasharray="1 45" stroke-linecap="round"/><path class="vaart" d="M${r.map(p => `${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join('L')}" fill="none" stroke="#111" stroke-width="9" stroke-dasharray="1 45" stroke-linecap="round"/>` : ''}`;
const stip = ([lon, lat], naam, links, dy = 14) => `<circle cx="${X(lon)}" cy="${Y(lat)}" r="12" fill="#fff" stroke="#111" stroke-width="6"/><text style="font-size:50px;font-weight:700;fill:#111;stroke:#fff;stroke-width:9px;paint-order:stroke" x="${X(lon) + (links ? -22 : 22)}" y="${Y(lat) + dy}" text-anchor="${links ? 'end' : 'start'}">${naam}</text>`;
const wereld = (binnen, naam) => `<svg viewBox="0 60 1440 540" role="img" aria-label="${naam}"><rect y="60" width="1440" height="540" fill="#dbe8ee"/><path d="${WERELDDATA.land.join('')}" fill="#e6dfcc" stroke="#b9ad92" stroke-width="1"/>${binnen}</svg>`;

/* ---------- 1. De reis van een telefoon ---------- */
const REIS = [
  { naam: 'De mijn', foto: s => s, t: s => `Mensen en machines halen gesteente of zout water met ${s.naam} erin uit de grond. ${s.waarvoor}` },
  { naam: 'Zuiver maken', foto: () => 'smelter', t: () => 'Uit het erts of het zout haal je zuiver metaal. Dat heet raffineren. Het kost veel energie en geeft afval. Veel fabrieken hiervoor staan in China.' },
  { naam: 'Onderdelen maken', foto: () => 'onderdelen', t: () => 'Van metalen, glas en plastic maken fabrieken de batterij, het scherm, de chips en de camera. Die fabrieken staan vaak in verschillende landen.' },
  { naam: 'In elkaar zetten', foto: () => 'fabriek', t: () => 'In een fabriek komen de onderdelen samen. In deze hal in Shenzhen werken veel mensen naast elkaar. Hier maken ze onderdelen voor elektronica.' },
  { naam: 'Naar de winkel', foto: () => 'schip', t: () => 'Producten gaan met een containerschip of een vliegtuig naar de klant. Telefoons zijn licht en duur. Daarom gaan ze vaak met het vliegtuig. Grote, zware spullen gaan per schip.' },
  { naam: 'Gebruiken en repareren', foto: () => 'reparatie', t: () => 'Jij gebruikt de telefoon een paar jaar. Gaat er iets kapot? Repareren kan de reis van een nieuwe telefoon besparen.' },
  { naam: 'Oude telefoon', foto: () => 'oud', t: () => 'Een deel wordt ingezameld. Fabrieken halen er metaal uit voor nieuwe spullen. Veel oude apparaten blijven in een la liggen of worden ergens gestort. Een deel gaat naar andere landen, bijvoorbeeld Ghana.' }
];
function routes(stof) { return [stof === 'kobalt' ? [ZEE.kobalt] : [ZEE[stof], ZEE[stof + '2']], [[CHINA, FABRIEK]], [ZEE.europa], [ZEE.ghana]]; }
const TOT = [0, 1, 2, 2, 3, 3, 4]; // zoveel routes zijn er bij elke stap afgelegd
function reiskaart() {
  const r = routes(V.stof), n = TOT[V.stap], m = MIJN[V.stof];
  const km = r.slice(0, n).flat().reduce((s, p) => s + lengte(p), 0);
  return { km, svg: wereld(r.slice(0, n).map((d, i) => d.map(p => lijn(p, i === n - 1)).join('')).join('') + stip(m.plek, m.land, V.stof === 'kobalt') + (n > 0 ? stip(CHINA, 'China', false, -4) : '') + (n > 2 ? stip(ROTTERDAM, 'Rotterdam', true, -8) : '') + (n > 3 ? stip(ACCRA, 'Ghana', false) : ''),
    `Wereldkaart met de reis tot nu toe: ${[m.land, 'China', 'fabriek in China', 'Rotterdam', 'Ghana'].slice(0, n + 1).join(', ')}.`) };
}
function reis(el) {
  el.innerHTML = `<p>Kies een grondstof en volg de reis. Hoeveel kilometer legt hij af, denk je?</p>
    ${seg('stof', Object.entries(STOF).map(([k, s]) => [k, s.naam]), 'Grondstof', V.stof)}${schuif('stap', 'Stap in de keten', 0, REIS.length - 1, 1, V.stap)}<div class="fb info" id="zin" aria-live="polite"></div><div id="uit"></div>`;
  const f = () => { const s = REIS[V.stap], g = STOF[V.stof], k = reiskaart(); $('#o-stap').textContent = `${V.stap + 1}. ${s.naam}`;
    $('#zin').innerHTML = `<b>${s.naam}.</b> ${s.t(g)}`; $('#uit').innerHTML = `<h3 style="margin-top:16px">Afgelegd: ${k.km ? `ongeveer ${nl(Math.round(k.km / 1000) * 1000)} km` : '0 km'}</h3><p class="small">${k.km > 42000 ? 'Dat is verder dan een rondje om de aarde (40\u202f000 km).' : k.km > 38000 ? 'Dat is ongeveer een rondje om de aarde.' : 'Een rondje om de aarde is 40\u202f000 km.'}</p>`;
    const foto = s.foto(V.stof), route = 'De route is een voorbeeld en gaat over zee. De rode lijn is de laatste stap.', kaart = V.stap === 1 ? k.svg.replaceAll('class="vaart"', '') : k.svg + (V.stap ? vaartknop() : '');
    if (V.stap === 1) { toon('', { kop: `Zo krijg je ${g.naam}`, onder: `Schematische tekening. ${route}`, grafiek: filmvak(`Van ${V.stof === 'lithium' ? 'zout water' : 'gesteente'} naar bijna zuiver ${g.naam}.`, 430) + kaart + (V.stof === 'koper' ? echt(FOTO[foto]) : '') }); film(t => zuiver(V.stof, t)); }
    else toon(foto, { kop: FOTO[foto].titel, onder: route, grafiek: kaart });
    vaart(); };
  koppel(V, ['stof', 'stap'], f); f();
}

/* ---------- 2. Wie levert de grondstof? ---------- */
function landen(el) {
  el.innerHTML = `<p>Welk land levert het meest? En wat gebeurt er als dat land minder levert?</p>
    ${seg('welk', Object.entries(STOF).map(([k, s]) => [k, s.naam]), 'Grondstof', V.welk)}<div id="kies"></div>${schuif('uitval', 'Het grootste land levert minder', 0, 100, 10, V.uitval)}<div id="uit"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = id => { const s = STOF[V.welk]; if (!s.raffinage) V.deel = 'mijn';
    if (id !== 'uitval' && id !== 'deel') { $('#kies').innerHTML = s.raffinage ? seg('deel', [['mijn', 'uit de mijn'], ['raffinage', 'zuiver gemaakt']], 'Stap in de keten', V.deel) : '<p class="small">Voor zuiver lithium is er geen precies cijfer. China is ook daar de grootste.</p>'; koppel(V, ['deel'], f); }
    const rij = s[V.deel], [land, deel] = rij[0], rest = 100 - rij.reduce((a, r) => a + r[1], 0), weg = deel * V.uitval / 100;
    $('#o-uitval').textContent = `${V.uitval}% minder`;
    $('#uit').innerHTML = `<h3>Deel van de wereld, ${s.jaar[V.deel]}</h3>${balken([...rij.map(([n, p], i) => { const w = i ? p : p - weg; return [n, w, `${nl(w)}%`, i ? K2 : K1]; }), ['andere landen', rest, `${nl(rest)}%`, '#8a8172']], 80)}`;
    $('#zin').innerHTML = V.uitval ? `<b>De wereld mist ${nl(weg)}% van alle ${s.naam}.</b> ${weg > 35 ? 'Andere landen kunnen dat niet snel opvangen. De prijs stijgt en fabrieken komen stil te liggen.' : weg > 12 ? 'Dat is een flink tekort. De prijs stijgt waarschijnlijk.' : 'Andere landen kunnen een deel opvangen.'}` : `<b>${land} levert ongeveer ${deel}%.</b> ${deel > 60 ? 'De wereld is erg afhankelijk van één land.' : 'Er zijn meerdere grote leveranciers.'}`;
    const foto = V.deel === 'raffinage' ? 'smelter' : V.welk; toon(foto, { kop: FOTO[foto].titel, onder: 'Schattingen, afgerond.' }); };
  koppel(V, ['welk', 'uitval'], f); f('welk');
}

/* ---------- 3. Hoelang doe je met een telefoon? ---------- */
function duur(el) {
  el.innerHTML = `<p>Wat levert langer gebruiken op? Vergelijk de uitstoot van broeikasgas per jaar.</p>${seg('jaren', [3, 5, 8, 10].map(j => [j, `${j} jaar`]), 'Je gebruikt de telefoon', V.jaren)}<div id="uit"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => { const p = PERJAAR[V.jaren], m = 100 - 100 * p / PERJAAR[3], n = 30 / V.jaren, tot = FASEN.reduce((s, x) => s + x[1], 0);
    $('#uit').innerHTML = `<h3>Uitstoot per jaar gebruik</h3>${balken(Object.entries(PERJAAR).map(([j, v]) => [`${j} jaar`, v, `${nl(v, 1)} kg`, +j === +V.jaren ? K1 : '#b9ad92']))}<h3>Waar komt de uitstoot vandaan? (3 jaar)</h3>${balken(FASEN.map(([t, v]) => [t, v, `${nl(100 * v / tot, 1)}%`, K2]))}`;
    $('#zin').innerHTML = `<b>${m ? `${nl(m)}% minder uitstoot per jaar dan bij 3 jaar.` : 'De meeste uitstoot komt van het maken.'}</b> In 30 jaar heb je zo ${nl(n, 1).replace(',0', '')} telefoons nodig. ${ACCU[V.jaren] === 'geen' ? '' : `Je hebt per telefoon wel ${ACCU[V.jaren]} nieuwe ${V.jaren > 5 ? 'batterijen' : 'batterij'} nodig. Die is meegerekend.`.replace('Die is', V.jaren > 5 ? 'Die zijn' : 'Die is')}`;
    toon('modules', { kop: 'Een telefoon die je zelf uit elkaar haalt', onder: 'De cijfers horen bij één telefoon met losse onderdelen. Bij andere telefoons zijn de getallen anders.' }); };
  koppel(V, ['jaren'], f); f();
}

/* ---------- 4. Rechte lijn of kring ---------- */
function rond(el) {
  el.innerHTML = `<p>In een stad zijn 1000 telefoons in gebruik. Is een telefoon op, dan komt er een nieuwe. Zorg dat er zo weinig mogelijk uit de mijn nodig is.</p>
    ${schuif('duur', 'Een telefoon gaat mee', 1, 10, 1, V.duur)}${schuif('inzamel', 'Oude telefoons ingezameld', 0, 100, 1, V.inzamel)}<div id="uit"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => { const r = kring({ jaren: V.duur, inzamel: V.inzamel }), i = v => nl(Math.round(v));
    $('#o-duur').textContent = `${V.duur} jaar`; $('#o-inzamel').textContent = `${V.inzamel}%`;
    $('#uit').innerHTML = `<h3>Porties metaal per jaar</h3>${balken([['nodig', r.nodig, i(r.nodig), '#8a8172'], ['uit de mijn', r.mijn, i(r.mijn), K1], ['uit oude telefoons', r.terug, i(r.terug), GROEN]], Math.max(350, r.nodig))}`;
    $('#zin').innerHTML = V.inzamel === 100 ? '<b>Zelfs nu is er nog een mijn nodig.</b> Bij recyclen gaat altijd wat metaal verloren.' : r.mijn < 60 ? '<b>Bijna rond!</b> Lang gebruiken én goed inzamelen werken samen het best.' : `<b>${i(r.weg)} porties metaal gaan elk jaar verloren.</b> ${V.duur < 5 ? 'Wat gebeurt er als telefoons langer meegaan?' : 'Kun je meer inzamelen?'}`;
    toon('', { kop: V.inzamel < 40 ? 'Zonder goede inzameling' : 'Ingezameld', onder: V.inzamel < 40 ? 'In Accra, in Ghana, verbranden mensen kabels om koper te verkopen. De rook is giftig.' : 'Uit deze telefoons kun je weer metaal halen. Het model rekent met 10% verlies.', grafiek: filmvak(`Per jaar ${i(r.mijn)} porties metaal uit de mijn, ${i(r.terug)} uit oude telefoons.`, 430) + legenda([['#7a5a12', 'uit de mijn'], ['#3f7d3a', 'terug in de kring'], ['#b3261e', 'verloren']]) + echt(FOTO[V.inzamel < 40 ? 'kabels' : 'oud']) }); film(t => kringbeeld(r, V.inzamel, V.duur, t)); };
  koppel(V, ['duur', 'inzamel'], f); f();
}

startLab({ app: 'grondstof-tot-product', foto: FOTO, begin: 'onderdelen', uitleg: UITLEG, hulp: HULP, onderdelen: ONDERDELEN,
  proeven: [['reis', 'De reis van een telefoon', reis], ['landen', 'Wie levert de grondstof?', landen], ['duur', 'Hoelang doe je ermee?', duur], ['rond', 'Van rechte lijn naar kring', rond]],
  samen: [['Rechte lijn (lineair)', 'grondstof → maken → gebruiken → weggooien'], ['Kring (circulair)', 'gebruiken → repareren → opnieuw gebruiken → recyclen']],
  verder: [['../voetafdruk/', 'Voetafdruk en verborgen water'], ['../energietransitie/', 'Energietransitie'], ['../verdieping/?proef=handel', 'Meer over grondstoffen en wereldhandel (vooral vwo)']] });
