import { startLab, toon, schuif, seg, lijst, koppel, balken, nl, $, $$ } from '../fotolab.js';
import { filmvak, film, klok, echt, legenda } from '../beweging.js';
import { FOTO } from './foto.js';
import { UITLEG, ONDERDELEN } from './inhoud.js';
import { HULP } from './uitleghulp.js';
import { REIS, WAAR, vracht, ROUTE, LADING, keur, LAND, kosten, goedkoopst, ruilvoet, zakken, TIJD, EXPORT, WIE } from './model.js';
import { krimpbeeld, laden, vrachtbeeld, routekaart, fabrieken, ruil, macht, kernen, keten } from './beeld.js';

const V = { jaar: 0, wie: 'reiziger', waar: 'shirt', tarief: 2000, lading: 'jas', route: 'suez', kanaal: 'open', uren: 2, loonSemi: 6, vervoer: 2, heffing: 0, robot: 0, start: 'a', koffie: 100, tractor: 100, branden: 'nee', tijdvak: 0 };
const pas = (id, t) => { $('#o-' + id).textContent = t; }, eur = (x, d = 2) => '€ ' + (x < 10 ? x.toFixed(d).replace('.', ',') : nl(Math.round(x)));
const zin = (html, soort = 'info') => { $('#zin').className = 'fb ' + soort; $('#zin').innerHTML = html; }, vak = '<div class="fb info" id="zin" aria-live="polite"></div>';

/* 1. krimpende wereld */
function proefKrimp(el) {
  el.innerHTML = `<p>Reis van Amsterdam naar Jakarta. Hoe groot voelt de wereld in elk jaar? Voorspel eerst hoe klein de bol in 2026 is.</p>${seg('wie', [['reiziger', 'Reiziger met geld'], ['dorp', 'Dorp zonder weg']], 'Voor wie?', V.wie)}${seg('jaar', REIS.map((r, i) => [i, r.jaar]), 'Jaar', V.jaar)}${vak}`;
  const f = () => { const i = +V.jaar, d = V.wie === 'dorp', r = REIS[i];
    zin(d ? '<b>De wereld krimpt hier niet.</b> Zonder weg, bus of pomp loop je nog steeds 12 kilometer naar water. Dat kost drie uur, in elk jaar.' : i ? `<b>${r.tijd[0].toUpperCase() + r.tijd.slice(1)} per ${r.naam}.</b> De absolute afstand bleef gelijk. De relatieve afstand werd ${nl(Math.round(REIS[0].dagen / r.dagen))} keer zo klein.` : '<b>Ongeveer acht maanden per zeilschip.</b> Een brief met antwoord kostte anderhalf jaar.');
    toon('', { kop: d ? 'Niet voor iedereen' : `De wereld in ${r.jaar}`, onder: 'De doorsnede van de bol hoort bij de reistijd. De reistijden zijn afgerond en gelden zonder tegenslag.', grafiek: filmvak(d ? 'Een persoon loopt drie uur naar water. De wereldbol blijft even groot.' : `Reis Amsterdam–Jakarta in ${r.jaar} per ${r.naam}: ${r.tijd}. De wereldbol krimpt mee.`, 430) + (i === 0 && !d ? echt(FOTO.voc) : '') }); film(t => krimpbeeld(i, d, t)); };
  koppel(V, ['wie', 'jaar'], f); f();
}
/* 2. container */
function proefVracht(el) {
  el.innerHTML = `<p>Je laat een container van China naar Nederland varen. Hoeveel kost het vervoer per stuk? Schat het eerst voor een T-shirt.</p>${lijst('waar', Object.entries(WAAR).map(([k, w]) => [k, w.naam]), 'Wat zit erin?', V.waar)}${schuif('tarief', 'Prijs voor de container', 1000, 14000, 500, V.tarief)}${vak}<details class="stappen"><summary>Bekijk de berekening</summary><div id="som"></div></details>`;
  const f = () => { const w = WAAR[V.waar], v = vracht(V.waar, V.tarief), p = v.deel * 100; pas('tarief', '€ ' + nl(V.tarief));
    zin(`<b>${v.per < 1 ? nl(v.per * 100, 0) + ' cent' : eur(v.per)} per ${w.stuk}.</b> Dat is ${p < 1 ? 'minder dan 1' : nl(p, 0)} procent van de waarde. ${p > 25 ? 'Zo ver vervoeren loont bijna nooit. Je zoekt een leverancier dichterbij.' : p > 6 ? 'Dat merk je. Een duurdere container kan de productie minder aantrekkelijk maken.' : 'Bijna niets. De afstand houdt de handel hier niet tegen.'}`, p > 25 ? 'bad' : 'info');
    $('#som').innerHTML = `<p>€ ${nl(V.tarief)} : ${nl(w.aantal)} stuks = ${eur(v.per)} per stuk</p><p>${eur(v.per)} : ${eur(w.waarde)} × 100 = ${nl(p, 1)} procent</p>`; };
  const beeld = () => { toon('', { kop: 'Wat kost de reis per stuk?', onder: 'De aantallen en prijzen zijn afgeronde voorbeelden. Zware lading zoals bakstenen vult een container niet: het gewicht is de grens.', grafiek: filmvak('Een containerschip en een staaf die laat zien welk deel van de prijs vervoer is.', 430) + echt(FOTO.terminal) }); film(t => vrachtbeeld(V.waar, vracht(V.waar, V.tarief), t)); };
  koppel(V, ['waar', 'tarief'], () => { f(); if (document.querySelector('.filmknop')?.textContent.includes('Afspelen')) document.querySelector('.film svg').innerHTML = vrachtbeeld(V.waar, vracht(V.waar, V.tarief), klok()); }); f(); beeld();
}
/* 3. routes */
function proefRoute(el) {
  el.innerHTML = `<p>Breng een lading van Shenzhen naar Rotterdam. Kies de goedkoopste manier die op tijd komt. Blokkeer daarna het kanaal.</p>${lijst('lading', Object.entries(LADING).map(([k, l]) => [k, l.naam]), 'Lading', V.lading)}${seg('kanaal', [['open', 'Open'], ['dicht', 'Geblokkeerd']], 'Suezkanaal', V.kanaal)}${lijst('route', Object.entries(ROUTE).map(([k, r]) => [k, r.naam]), 'Vervoer', V.route)}${vak}
    <div class="tabelvak"><table class="telling"><thead><tr><th>Vervoer</th><th>Dagen</th><th>Per kilo</th></tr></thead><tbody>${Object.values(ROUTE).map(r => `<tr><th scope="row">${r.kort[0].toUpperCase() + r.kort.slice(1)}</th><td>${r.dagen}</td><td>${eur(r.prijs)}</td></tr>`).join('')}</tbody></table></div>`;
  const f = () => { const l = LADING[V.lading], r = ROUTE[V.route], dicht = V.kanaal === 'dicht', k = keur(V.lading, V.route, dicht);
    const T = { dicht: ['bad', '<b>Je schip ligt stil.</b> Dit gebeurde in maart 2021, toen een containerschip dwars in het kanaal vastliep. Kies een andere weg.'], laat: ['bad', `<b>Te laat.</b> De reis duurt ${r.dagen} dagen, maar je hebt er ${l.max}.`], duur: ['bad', `<b>Te duur.</b> Vervoer kost ${eur(r.prijs)} per kilo. De lading is zelf ${eur(l.waarde)} per kilo waard. ${V.lading === 'zand' ? 'Bij zand loont geen enkele route. Zand haal je dichtbij: dat is een tussenliggende mogelijkheid.' : ''}`], kan: ['info', `<b>Op tijd, maar het kan goedkoper.</b> Je betaalt ${eur(r.prijs)} per kilo.`], goed: ['good', `<b>Goede keuze.</b> ${r.dagen} dagen voor ${eur(r.prijs)} per kilo. ${V.route === 'kaap' ? 'Omvaren kost ongeveer tien dagen extra en veel meer brandstof.' : V.route === 'vlieg' ? 'Vliegen is duur, maar een stilstaande fabriek kost meer.' : 'Snelheid was hier niet zo belangrijk als de prijs.'}`] }[k];
    zin(T[1], T[0]); toon('', { kop: r.naam, onder: 'Routes zijn geschetst. De prijzen per kilo zijn afgeronde voorbeelden. De trein gaat door Rusland; door de oorlog in Oekraïne kiezen veel bedrijven die route niet meer.', grafiek: filmvak(`Wereldkaart met de route van Shenzhen naar Rotterdam: ${r.naam}, ${r.dagen} dagen.`, 385) + (dicht ? echt(FOTO.wachten) : '') }); film(t => routekaart(V.route, dicht, t)); };
  koppel(V, ['lading', 'kanaal', 'route'], f); f();
}
/* 4. waar maak je het? */
const START = { a: ['1980: open grenzen', { uren: 2, loonSemi: 6, vervoer: 2, heffing: 0, robot: 0 }], b: ['Lonen in Semia stijgen', { uren: 2, loonSemi: 16, vervoer: 2, heffing: 0, robot: 0 }], c: ['Vervoer wordt heel duur', { uren: .5, loonSemi: 8, vervoer: 14, heffing: 0, robot: 0 }], d: ['Centria heft invoerrecht', { uren: 1, loonSemi: 14, vervoer: 6, heffing: 100, robot: 0 }], e: ['Robots nemen het over', { uren: 1, loonSemi: 14, vervoer: 4, heffing: 0, robot: 90 }] };
function proefFabriek(el) {
  let van = 'centrum', naar = 'centrum', begin = -9;
  el.innerHTML = `<p>Een bedrijf uit Centria verkoopt alles in Centria. Waar zet het de fabriek neer? Kies een gebeurtenis en voorspel waar de fabriek heen gaat.</p>${lijst('start', Object.entries(START).map(([k, s]) => [k, s[0]]), 'Gebeurtenis', V.start)}${vak}${schuif('uren', 'Handwerk per product', .5, 6, .5, V.uren)}${schuif('loonSemi', 'Uurloon in Semia', 3, 30, 1, V.loonSemi)}${schuif('vervoer', 'Vervoer over zee', 0, 20, 1, V.vervoer)}${schuif('heffing', 'Invoerrecht', 0, 100, 10, V.heffing)}${schuif('robot', 'Werk door robots', 0, 90, 10, V.robot)}`;
  const set = () => { const o = START[V.start][1]; for (const k in o) { V[k] = o[k]; $('#s-' + k).value = o[k]; } };
  const R = () => Object.fromEntries(Object.keys(LAND).map(k => [k, kosten(k, V)])), teken = t => fabrieken(R(), naar, { van, u: Math.min(1, (t - begin) / 1.6) }, t);
  const f = id => { if (id === 'start') set(); const b = goedkoopst(V); if (b !== naar) { van = naar; naar = b; begin = klok(); }
    pas('uren', `${nl(V.uren, 1)} uur`); pas('loonSemi', `€ ${V.loonSemi}`); pas('vervoer', `€ ${V.vervoer} per stuk`); pas('heffing', `${V.heffing} procent`); pas('robot', `${V.robot} procent`);
    zin({ centrum: `<b>In Centria is het nu het goedkoopst.</b> ${V.robot >= 50 ? 'Robots maken het loon minder belangrijk.' : V.heffing >= 40 ? 'Het invoerrecht maakt buitenlandse productie duur.' : V.vervoer >= 8 ? 'Het vervoer eet het loonvoordeel op.' : 'Het loonverschil is te klein.'} Stond de fabriek eerst elders, dan heet dit <b>reshoring</b>.`, semi: '<b>De fabriek gaat naar Semia.</b> Het lagere loon is meer waard dan de vervoerskosten. Dit is <b>uitschuiven</b>.', peri: '<b>De fabriek gaat naar Perifa.</b> Het loon is daar het laagst, ook al zijn er meer storingen en gaat het werk langzamer. Verhuist hij vanuit Semia, dan heet dat <b>doorschuiven</b>.' }[b]);
    if (document.querySelector('.filmknop')?.textContent.includes('Afspelen')) { begin = -9; document.querySelector('.film svg').innerHTML = teken(klok()); } };
  toon('', { kop: 'Waar staat de fabriek?', onder: 'Verzonnen landen en bedragen. In het echt tellen ook opleiding, wegen, bestuur, arbeidsomstandigheden en milieuregels mee.', grafiek: filmvak('Drie landen met de kosten per product. De fabriek staat waar het product het goedkoopst is.', 450) + legenda([['#e0a33a', 'loon'], ['#7d93b8', 'machines'], ['#5aa9cf', 'vervoer'], ['#8a94a0', 'slechte wegen, stroomuitval'], ['#b3261e', 'invoerrecht']]) + echt(FOTO.kleding) }); film(teken);
  koppel(V, ['start', 'uren', 'loonSemi', 'vervoer', 'heffing', 'robot'], f); set(); f();
}
/* 5. ruilvoet */
function proefRuil(el) {
  el.innerHTML = `<p>Een land verkoopt koffie en koopt tractoren. Hoeveel zakken kost één tractor? Zoek een manier om er minder te hoeven geven.</p>${schuif('koffie', 'Prijs van koffie', 50, 200, 10, V.koffie)}${schuif('tractor', 'Prijs van een tractor', 50, 200, 10, V.tractor)}${seg('branden', [['nee', 'Ruwe bonen'], ['ja', 'Zelf branden']], 'Wat verkoopt het land?', V.branden)}${vak}`;
  const f = () => { const b = V.branden === 'ja', r = ruilvoet(V.koffie, V.tractor), n = zakken(V.koffie, V.tractor, b); pas('koffie', `index ${V.koffie}`); pas('tractor', `index ${V.tractor}`);
    zin(`<b>Ruilvoet: ${V.koffie} : ${V.tractor} × 100 = ${nl(Math.round(r))}.</b> Eén tractor kost ${n} zakken. ${r < 100 ? 'De ruilvoet is slechter dan in het beginjaar (100).' : r > 100 ? 'De ruilvoet is beter dan in het beginjaar (100).' : 'De ruilvoet is gelijk aan die in het beginjaar (100).'} ${b ? 'Gebrande koffie levert hier drie keer zoveel op. Een land heeft daar wel fabrieken en toegang tot klanten voor nodig.' : ''}`, r < 100 && !b ? 'bad' : 'info'); if (document.querySelector('.filmknop')?.textContent.includes('Afspelen')) document.querySelector('.film svg').innerHTML = ruil(n, b, 0); };
  toon('', { kop: 'Koffie ruilen voor een tractor', onder: 'Verzonnen aantallen. Prijzen zijn indexcijfers: het beginjaar is 100. Er staan nooit meer dan 240 zakken in beeld.', grafiek: filmvak('Een stapel zakken koffie naast een tractor. Hoe slechter de ruilvoet, hoe groter de stapel.', 430) + echt(FOTO.koffie) }); film(t => ruil(zakken(V.koffie, V.tractor, V.branden === 'ja'), V.branden === 'ja', t));
  koppel(V, ['koffie', 'tractor', 'branden'], f); f();
}
/* 6. machtscentra */
function proefMacht(el) {
  el.innerHTML = `<p>Schuif door vijf eeuwen. Waar ligt de macht, en waar lopen de handelsroutes?</p>${schuif('tijdvak', 'Tijd', 0, TIJD.length - 1, 1, V.tijdvak)}${vak}<h3>Aandeel in de uitvoer van goederen</h3>${lijst('expjaar', Object.keys(EXPORT).map(j => [j, j]), 'Jaar', V.expjaar || '1970')}<div id="exp"></div>`;
  const ex = () => { const r = EXPORT[V.expjaar || 1970]; $('#exp').innerHTML = balken(WIE.map((n, i) => [n, r[i], nl(r[i], 1) + '%', i ? '' : '#b3261e']), 15); };
  const f = () => { const m = TIJD[V.tijdvak]; pas('tijdvak', m.jaar); zin(`<b>${m.kop}: ${m.orde}.</b> ${m.t}`);
    toon('', { kop: m.kop, onder: 'De cirkels en lijnen zijn een schets, geen meting. Historici leggen de grenzen tussen de perioden soms anders.', grafiek: filmvak(`Wereldkaart rond ${m.jaar}. Machtscentrum: ${m.kop}.`, 385) + (V.tijdvak === 2 ? echt(FOTO.rijk) : V.tijdvak === 5 ? echt(FOTO.shanghai) : '') }); film(t => macht(V.tijdvak, t)); };
  koppel(V, ['tijdvak'], f); koppel(V, ['expjaar'], ex); f(); ex();
}

const FILMS = {
  krimp: ['De wereldbol krimpt van zeilschip tot vliegtuig', 430, t => krimpbeeld(Math.floor(t / 4) % 4, false, t % 4 + .4)], laden: ['Links dragen havenarbeiders zakken aan boord. Rechts laadt een kraan containers.', 430, laden],
  keten: ['Een telefoon ontstaat in vier landen en reist de wereld over', 385, keten], ruil: ['De stapel koffiezakken voor één tractor groeit', 430, t => ruil(Math.round(120 + 90 * Math.min(1, (t % 9) / 6)), false, t)],
  macht: ['Machtscentra op de wereldkaart van 1500 tot nu', 385, t => macht(Math.floor(t / 3.5) % TIJD.length, t)], kernen: ['Goederenstromen tussen Noord-Amerika, Europa en Oost-Azië', 385, kernen]
};
for (const u of UITLEG) if (u.film) { const [naam, h, teken] = FILMS[u.film]; u.grafiek = () => filmvak(naam, h); u.na = () => film(teken); u.onder = 'Schematische tekening. Bij Vrij proberen kun je hem zelf bedienen.'; }

startLab({ app: 'globalisering', foto: FOTO, begin: 'schip', uitleg: UITLEG, hulp: HULP, onderdelen: ONDERDELEN,
  proeven: [['krimp', 'De wereld krimpt', proefKrimp], ['vracht', 'Wat kost de reis van een T-shirt?', proefVracht], ['route', 'Door het kanaal of om Afrika?', proefRoute], ['fabriek', 'Waar zet je de fabriek?', proefFabriek], ['ruil', 'Koffie ruilen voor een tractor', proefRuil], ['macht', 'Vijf eeuwen macht', proefMacht]],
  samen: [['Verbindt', 'sneller vervoer, internet, vrijhandel, multinationals · afstanden krimpen'], ['Verdeelt', 'lage lonen, slechte ruilvoet, backwash · niet elk gebied doet mee']],
  verder: [['../grondstof-tot-product/index.html', 'Van grondstof tot product'], ['../wereldcijferslab/index.html', 'Wereld in cijfers'], ['../../geschiedenis/handelslab/index.html', 'Handelsroutes door de tijd']] });
