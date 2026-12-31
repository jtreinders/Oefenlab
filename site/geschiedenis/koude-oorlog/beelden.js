// Tekent alle beelden van Koude Oorlog op het canvas (780 x 438). Een toestand is {beeld: 'kaart' | 'foto' | ..., ...}.
// t loopt van 0 naar 1 bij een beeld dat je kunt afspelen; stilstaand is t = 1 (het eindbeeld).
import {projection, path, text, point, legendDot, sea} from '../kaart.js';
import wereld from '../land.js';
import {landen, gordijn} from './landen.js';
import {blok, BLOKNAAM, JAREN, NAMEN, RAKETTEN, bereik, cirkel, dagBij, WAPENS, KLEURLAND, kleurGoed, VLIEGTUIGEN, NODIG, luchtbrug, VAST, stemming} from './kern.js';

const B = 780, H = 438, INKT = '#203443', GRIJS = '#5b6b78';
export const WEST = '#1f5fa8', OOST = '#b4500b';
const KLEUR = {navo: '#8fb7e6', west: '#d3e3f6', pact: '#f0a35e', oost: '#fad9b8', eigen: '#e4dcae', geen: '#eeeae0', nieuw: '#fad9b8'};
const EUROPA = [-24, 35, 50, 62], DUITSLAND = [4, 49.2, 19.8, 54.6], CARIBEN = [-100, 10, -52, 37];
const nl = new Intl.NumberFormat('nl-NL').format;
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const deel = (t, i, n) => klem(t * n - i);                      // hoe ver is stap i van n?
const tussen = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];

/** Van lengte- en breedtegraad naar een punt in het beeld. */
export const kaartVan = (canvas, s) => projection(canvas, s.beeld === 'raketten' ? RAKETTEN[s.raket].bounds : ['dagen', 'crisis'].includes(s.beeld) ? CARIBEN : ['luchtbrug', 'zones'].includes(s.beeld) ? DUITSLAND : EUROPA);

function vlak(ctx, p, vlakken) {
  ctx.beginPath();
  for (const v of vlakken) for (const ring of v) { ring.forEach((q, i) => { const [x, y] = p(q); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); }
}
function land(ctx, p, sleutel, kleur, rand = '#7f8b93', dik = 1) {
  vlak(ctx, p, landen[sleutel]); ctx.fillStyle = kleur; ctx.fill('evenodd'); ctx.strokeStyle = rand; ctx.lineWidth = dik; ctx.lineJoin = 'round'; ctx.stroke();
}
/** Schuine strepen: zo zie je het Warschaupact ook zonder kleur. */
function strepen(ctx, p, sleutel) {
  ctx.save(); vlak(ctx, p, landen[sleutel]); ctx.clip('evenodd'); ctx.strokeStyle = 'rgba(150,62,0,.38)'; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = -H; x < B; x += 13) { ctx.moveTo(x, H); ctx.lineTo(x + H, 0); }
  ctx.stroke(); ctx.restore();
}
function zee(ctx, p, eigenLand) {
  ctx.fillStyle = sea; ctx.fillRect(0, 0, B, H);
  vlak(ctx, p, wereld); ctx.fillStyle = eigenLand ? '#eeeae0' : '#f6f1e5'; ctx.fill('evenodd');
  if (!eigenLand) { ctx.strokeStyle = '#a9987d'; ctx.lineWidth = 1.2; ctx.stroke(); }
}
function pijl(ctx, a, b, {color = INKT, width = 6, t = 1} = {}) {
  const e = tussen(a, b, t), l = Math.hypot(e[0] - a[0], e[1] - a[1]); if (l < 12) return;
  const u = [(e[0] - a[0]) / l, (e[1] - a[1]) / l], k = width * 2.6, voet = [e[0] - u[0] * k, e[1] - u[1] * k];
  path(ctx, [a, voet], {color: '#fff', width: width + 4}); path(ctx, [a, voet], {color, width});
  path(ctx, [e, [voet[0] - u[1] * k * .6, voet[1] + u[0] * k * .6], [voet[0] + u[1] * k * .6, voet[1] - u[0] * k * .6]], {color: '#fff', width: 1.5, closed: true, fill: color});
}
function doos(ctx, x, y, b, h, {fill = '#fff', rand = INKT, dik = 2} = {}) {
  ctx.beginPath(); ctx.roundRect(x, y, b, h, 8); ctx.fillStyle = fill; ctx.fill(); if (rand) { ctx.strokeStyle = rand; ctx.lineWidth = dik; ctx.stroke(); }
}
function kaartje(ctx, tekst, x, y, {size = 21, color = INKT, fill = '#fff', rand = INKT} = {}) {
  ctx.font = `700 ${size}px "Atkinson Hyperlegible", sans-serif`;
  const b = ctx.measureText(tekst).width + 20, links = klem(x - b / 2, 4, B - b - 4);
  doos(ctx, links, y - size * .8, b, size * 1.6, {fill, rand}); text(ctx, tekst, links + b / 2, y + size * .36, {size, color, align: 'center', halo: false});
}
const leeg = (ctx, kleur = '#fbf8f1') => { ctx.fillStyle = kleur; ctx.fillRect(0, 0, B, H); };

/* ---------- Kaart van Europa ---------- */
const PLEK = {navo: [-6, 47.6], de: [10.6, 51.4], brd: [9.3, 50.6], ddr: [12.9, 52.3], pl: [19.3, 52.2], cs: [17, 49.3], hu: [19.4, 47], ro: [25, 45.8], bg: [25.2, 42.7], yu: [18.6, 44.2], al: [20, 41], at: [14.4, 47.5],
  fr: [2.3, 46.8], gb: [-1.6, 52.6], nl: [5.4, 52.3], be: [4.6, 50.7], it: [12.3, 43], es: [-4, 40], tr: [33.5, 39.2], gr: [22, 39.4], se: [15, 60.5], no: [8.5, 61], dk: [9.3, 56.1], pt: [-8.2, 39.6], ch: [8.2, 46.8],
  'su-ua': [32, 49], 'su-by': [28, 53.4], 'su-lt': [23.8, 55.4], 'su-lv': [25.4, 56.9], 'su-ee': [25.8, 58.7], 'su-ru': [40, 56.5], 'su-kz': [49, 48.5], 'su-ge': [43.4, 42.2], 'su-md': [28.6, 47]};
const LABEL = {de: 'Duitsland', 'su-ua': 'Oekraïne', 'su-by': 'Belarus', 'su-lt': 'Litouwen', 'su-lv': 'Letland', 'su-ee': 'Estland', 'su-ru': 'Rusland', 'su-kz': 'Kazachstan', 'su-ge': 'Georgië', 'su-md': 'Moldavië'};
export const plek = id => PLEK[id];

function kaart(ctx, s, t) {
  const p = kaartVan(ctx.canvas, s); zee(ctx, p, true);
  const sleutels = Object.keys(landen), su = s.jaar < 1991;
  for (const k of sleutels) {
    const soort = s.kaal ? 'geen' : blok(k, s.jaar), rand = su && k.startsWith('su-') ? KLEUR[soort] : '#7f8b93';
    land(ctx, p, k, KLEUR[soort], rand);
    if (soort === 'pact') strepen(ctx, p, k);
  }
  for (const k of s.licht ?? []) land(ctx, p, k, 'rgba(255,221,87,.55)', INKT, 3.5);
  if (s.gordijn) {
    const lijn = s.jaar < 1948 ? ['noord', 'triest'] : ['noord', 'zuid'];
    ctx.save();
    if (t < 1) { ctx.beginPath(); ctx.rect(0, 0, B, H * t); ctx.clip(); }
    for (const d of lijn) for (const l of gordijn[d]) { path(ctx, l.map(p), {color: '#fff', width: 11}); path(ctx, l.map(p), {color: '#2b2f36', width: 6}); }
    ctx.restore();
  }
  const wb = p([13.3, 52.5]);
  if (s.berlijn) { point(ctx, wb, 9, '#fff', INKT); point(ctx, wb, 5, WEST, WEST); }
  (s.pijlen ?? []).forEach(([a, b, kleur], i, l) => pijl(ctx, p(a), p(b), {color: kleur ?? OOST, t: deel(t, i, l.length)}));
  for (const k of s.labels ?? []) if (!(k === 'ddr' && s.jaar >= 1990)) { const [x, y] = p(PLEK[k]); text(ctx, k === 'brd' && s.jaar >= 1990 ? 'Duitsland' : LABEL[k] ?? NAMEN[k], klem(x, 70, B - 70), y + 7, {size: 20, align: 'center'}); }
  if (s.stad) for (const [naam, waar] of s.stad) { const [x, y] = p(waar); point(ctx, [x, y], 7, INKT); text(ctx, naam, x + 12, y + 7, {size: 20}); }
  (s.data ?? []).forEach(([naam, waar, wanneer, bij], i, l) => { if (deel(t, i, l.length) > .3) { const [x, y] = p(waar), q = p(PLEK[bij]); path(ctx, [[x, y], q], {color: INKT, width: 3}); point(ctx, q, 8, INKT); kaartje(ctx, `${naam}: ${wanneer}`, x, y, {size: 19}); } });
  if (s.namen !== false && !s.kaal) {
    if (s.jaar >= 1949) kaartje(ctx, 'NAVO', 215, 268, {color: '#123f73', rand: WEST});
    else text(ctx, 'het Westen', 150, 300, {size: 22, color: '#123f73'});
    if (s.jaar >= 1955 && s.jaar < 1991) kaartje(ctx, 'Warschaupact', 590, 150, {color: '#7c3604', rand: OOST});
    else if (s.jaar < 1991) text(ctx, 'Sovjet-Unie', 590, 150, {size: 22, color: '#7c3604', align: 'center'});
  }
  if (s.amerika) kaartje(ctx, '← Amerika', 70, 215, {color: '#123f73', rand: WEST});
  if (s.toonJaar !== false) kaartje(ctx, String(s.jaar), 50, 32, {size: 28, fill: INKT, color: '#fff'});
}
/* De kaart van 1955 die de leerling zelf kleurt: N = NAVO, W = Warschaupact, – = geen van beide. */
function kleur(ctx, s) {
  const p = kaartVan(ctx.canvas, s), TEKENS = {navo: 'N', pact: 'W', geen: '–'}; zee(ctx, p, true);
  for (const k of Object.keys(landen)) { const mee = KLEURLAND.includes(k), su = k.startsWith('su-'), w = su ? 'pact' : mee ? s.kleuring[k] : null; land(ctx, p, k, w ? (w === 'geen' ? '#d9cfae' : KLEUR[w]) : mee ? '#fff' : '#eeeae0', su ? KLEUR.pact : '#7f8b93'); if (w === 'pact') strepen(ctx, p, k); }
  if (s.kleurland) land(ctx, p, s.kleurland, 'rgba(255,221,87,.35)', INKT, 3.5);
  for (const k of KLEURLAND) { const [x, y] = p(PLEK[k]), w = s.kleuring[k]; text(ctx, w ? TEKENS[w] + (s.nagekeken ? (w === kleurGoed(k) ? ' ✓' : ' ✗') : '') : '?', x, y + 8, {size: 22, align: 'center', color: s.nagekeken && w && w !== kleurGoed(k) ? '#b3261e' : INKT}); }
  kaartje(ctx, 'Sovjet-Unie: Warschaupact', 610, 110, {size: 19, color: '#7c3604', rand: OOST}); kaartje(ctx, '1955', 50, 32, {size: 28, fill: INKT, color: '#fff'});
}
function kaartLegenda(s) {
  if (s.kaal) return '';
  const soorten = [...new Set(Object.keys(landen).map(k => blok(k, s.jaar)))];
  return ['navo', 'west', 'pact', 'oost', 'eigen', 'nieuw', 'geen'].filter(k => soorten.includes(k)).map(k => legendDot(KLEUR[k], BLOKNAAM[k] + (k === 'pact' ? ' (strepen)' : ''))).join('');
}

/* ---------- Foto's ---------- */
const F = 'Foto: Fortepan / ', NA = 'Foto: U.S. National Archives';
export const FOTOS = {
  'hongarije-betoging': ['Boedapest, 23 oktober 1956', 'Duizenden mensen lopen mee in een betoging.', F + 'Faragó György, CC BY-SA 3.0'],
  'stalin-voetstuk': ['Boedapest, oktober 1956', 'Betogers trokken het grote beeld van Stalin om. Alleen het voetstuk en de laarzen bleven staan.', F + 'Faragó György, CC BY-SA 3.0'],
  'hongarije-tanks': ['Boedapest, 1956', 'Tanks in een winkelstraat.', F + 'Juricza Tibor, CC BY-SA 3.0'],
  'hongarije-tank-kapot': ['Boedapest, 1956', 'Een uitgebrande tank van de Sovjet-Unie.', F + 'Bor Ambrus, CC BY-SA 3.0'],
  'muur-reichstag': ['Berlijn, 1962', 'De Muur bij de Rijksdag, een jaar na de bouw.', F + 'Nagy Gyula, CC BY-SA 3.0'],
  'muur-slachtoffers': ['West-Berlijn, 1968', 'Een bord bij de Muur. Er staat: Slachtoffers van de Muur, 63 doden.', F + 'BL, CC BY-SA 3.0'],
  'muur-brandenburger-tor': ['Berlijn, 1963', 'De Muur bij de Brandenburger Tor.', F + 'Sattler Katalin, CC BY-SA 3.0'],
  'potsdamer-platz': ['Berlijn, november 1989', 'Mensen bij de Muur op de Potsdamer Platz, een paar dagen na 9 november.', F + 'Szebeni András, CC BY-SA 3.0'],
  muuropening: ['Berlijn, 14 november 1989', 'Een nieuwe opening in de Muur op de Potsdamer Platz.', NA + ', publiek domein'],
  muurdoorgang: ['Berlijn, 14 november 1989', 'Agenten uit Oost-Duitsland kijken hoe mensen door de open Muur lopen.', NA + ', publiek domein'],
  'inf-verdrag': ['Washington, 8 december 1987', 'Gorbatsjov (links) en Reagan (rechts) tekenen het INF-verdrag.', NA + ' / Reagan Library, publiek domein'],
  'cuba-luchtfoto': ['Cuba, 14 oktober 1962', 'Een luchtfoto van een lanceerplaats, gemaakt door een Amerikaans spionagevliegtuig. De Engelse woorden zijn er later op gezet.', NA + ' / U.S. Air Force, publiek domein']
};
const beelden = new Map();
let klaar = () => {};
export const alsFotoKlaar = terug => { klaar = terug; };
function haal(naam) {
  if (!beelden.has(naam)) { const i = new Image(); i.onload = () => klaar(); i.src = new URL(`./beeld/${naam}.jpg`, import.meta.url).href; beelden.set(naam, i); }
  return beelden.get(naam);
}
function foto(ctx, s) {
  leeg(ctx, '#20262c'); const i = haal(s.foto);
  if (!i.complete || !i.naturalWidth) { text(ctx, 'De foto wordt geladen …', B / 2, H / 2, {align: 'center', halo: false, color: '#fff'}); return; }
  if (s.foto !== 'cuba-luchtfoto') { ctx.drawImage(i, 0, 0, B, H); return; }
  const b = H * i.naturalWidth / i.naturalHeight; ctx.drawImage(i, 0, 0, b, H);
  text(ctx, 'Op de foto staat:', b + 14, 40, {size: 21, color: '#fff', halo: false});
  [['erector / launcher', 'lanceerinstallatie'], ['missile trailers', 'raketwagens'], ['tent areas', 'tenten'], ['equipment', 'apparatuur'], ['construction', 'bouwplaats']].forEach(([en, ned], j) => {
    text(ctx, en, b + 14, 86 + j * 70, {size: 18, color: '#d5dde4', halo: false}); text(ctx, '= ' + ned, b + 14, 112 + j * 70, {size: 21, color: '#fff', halo: false});
  });
}

/* ---------- Twee ideeën ---------- */
const IDEE = [['Kapitalisme', 'Communisme'], ['Fabrieken zijn van', 'Fabrieken zijn'], ['ondernemers', 'van de staat'], ['Democratie:', 'Dictatuur:'], ['vrij kiezen uit', 'één partij heeft'], ['meer partijen', 'alle macht'], ['Vrije kranten', 'Censuur']];
function ideeen(ctx, s, t) {
  leeg(ctx);
  [[20, 'Amerika', WEST, '#e3edf9'], [400, 'Sovjet-Unie', OOST, '#fdebd9']].forEach(([x, naam, kleur, licht], k) => {
    doos(ctx, x, 14, 360, 410, {fill: licht, rand: kleur, dik: 3}); ctx.fillStyle = kleur; ctx.beginPath(); ctx.roundRect(x, 14, 360, 58, 8); ctx.fill();
    text(ctx, naam, x + 180, 53, {size: 30, color: '#fff', align: 'center', halo: false});
    const y = [112, 150, 180, 238, 268, 298, 360];
    IDEE.forEach((r, i) => { const stap = [0, 0, 0, 1, 1, 1, 2][i]; if (deel(t, stap, 3) <= .2 && t < 1) return; const kop = [0, 3, 6].includes(i); text(ctx, r[k], x + 180, y[i], {size: kop ? 27 : 23, color: kop ? kleur : INKT, align: 'center', halo: false}); });
    text(ctx, k ? 'de staat controleert het nieuws' : 'ook met kritiek op de regering', x + 180, 390, {size: 20, align: 'center', halo: false, color: deel(t, 2, 3) > .2 || t === 1 ? INKT : licht});
  });
}

/* ---------- Duitsland en Berlijn in vier delen ---------- */
function duitsland(ctx, s) {
  const p = kaartVan(ctx.canvas, s); ctx.fillStyle = sea; ctx.fillRect(0, 0, B, H);
  for (const k of Object.keys(landen)) land(ctx, p, k, k === 'ddr' ? KLEUR.pact : k === 'brd' ? KLEUR.navo : '#eeeae0');
  return p;
}
function zones(ctx, s) {
  const p = duitsland(ctx, s);
  for (const [naam, waar] of [['Brits', [8.6, 52.7]], ['Frans', [7.1, 49.75]], ['Amerikaans', [10.3, 50.1]], ['van de', [12.4, 51.75]], ['Sovjet-Unie', [12.5, 51.25]]]) { const [x, y] = p(waar); text(ctx, naam, x, y, {size: 21, align: 'center'}); }
  const b = p([13.4, 52.5]), m = [630, 225], r = 142;
  path(ctx, [b, [m[0] - 88, m[1] - 94]], {color: INKT, width: 2}); path(ctx, [b, [m[0] - 88, m[1] + 94]], {color: INKT, width: 2}); point(ctx, b, 8, '#fff', INKT);
  const stuk = (a, z, kleur, naam, lx, ly) => { ctx.beginPath(); ctx.moveTo(...m); ctx.arc(...m, r, a * Math.PI, z * Math.PI); ctx.closePath(); ctx.fillStyle = kleur; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke(); text(ctx, naam, m[0] + lx, m[1] + ly, {size: 20, align: 'center', halo: false}); };
  stuk(1.5, 2.5, KLEUR.pact, 'Sovjet-Unie', 62, 8); stuk(1.18, 1.5, KLEUR.navo, 'Frans', -38, -76); stuk(.86, 1.18, KLEUR.navo, 'Brits', -88, 6); stuk(.5, .86, KLEUR.navo, 'Amerikaans', -62, 72);
  ctx.beginPath(); ctx.arc(...m, r, 0, 7); ctx.strokeStyle = INKT; ctx.lineWidth = 3; ctx.stroke();
  kaartje(ctx, 'Berlijn', m[0], 60, {size: 24}); kaartje(ctx, 'Duitsland', 300, 32, {size: 24});
}

/* ---------- Luchtbrug ---------- */
const VELD = {Hamburg: [10, 53.6], Hannover: [9.7, 52.4], Frankfurt: [8.6, 50.05]}, BERLIJN = [13.35, 52.5];
function vliegtuig(ctx, [x, y], hoek, m) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(hoek); ctx.scale(m, m); ctx.fillStyle = INKT; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(9, -3); ctx.lineTo(3, -3); ctx.lineTo(0, -14); ctx.lineTo(-4, -14); ctx.lineTo(-3, -3); ctx.lineTo(-10, -2); ctx.lineTo(-12, -6); ctx.lineTo(-14, -6); ctx.lineTo(-13, 0); ctx.lineTo(-14, 6); ctx.lineTo(-12, 6); ctx.lineTo(-10, 2); ctx.lineTo(-3, 3); ctx.lineTo(-4, 14); ctx.lineTo(0, 14); ctx.lineTo(3, 3); ctx.lineTo(9, 3); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
}
function lucht(ctx, s, t, tijd = 0) {
  const p = duitsland(ctx, s), b = p(BERLIJN), u = luchtbrug(s.vluchten, s.soort), n = Math.max(1, Math.round(s.vluchten / 110));
  for (const [naam, waar] of Object.entries(VELD)) {
    const a = p(waar), uit = naam === 'Hannover', van = uit ? b : a, naar = uit ? a : b, hoek = Math.atan2(naar[1] - van[1], naar[0] - van[0]);
    path(ctx, [a, b], {color: 'rgba(255,255,255,.85)', width: 24}); path(ctx, [a, b], {color: '#7a8792', width: 2, dash: [6, 6]});
    const aantal = uit ? n : Math.max(1, Math.round(n / 2));
    for (let i = 0; i < aantal; i++) vliegtuig(ctx, tussen(van, naar, .06 + .88 * (((i + .5) / aantal + tijd / 9) % 1)), hoek, s.soort === 'c54' ? 1.05 : .75);
    point(ctx, a, 7, INKT); text(ctx, naam, a[0], a[1] + (naam === 'Hamburg' ? -14 : 30), {size: 20, align: 'center'});
  }
  point(ctx, b, 14, '#fff', INKT); point(ctx, b, 9, WEST, WEST); text(ctx, 'West-Berlijn', b[0] - 20, b[1] - 24, {size: 21, align: 'center'});
  doos(ctx, 560, 16, 206, 406); text(ctx, 'Per dag', 663, 48, {size: 22, align: 'center', halo: false});
  const max = 14000, y = v => 372 - 300 * Math.min(1, v / max);
  ctx.fillStyle = '#e9e4d8'; ctx.fillRect(588, 72, 58, 300);
  if (!s.verberg) { ctx.fillStyle = u.genoeg ? WEST : '#8a5a00'; ctx.fillRect(588, y(u.ton), 58, 372 - y(u.ton)); }
  path(ctx, [[580, y(NODIG)], [654, y(NODIG)]], {color: INKT, width: 3, dash: [7, 4]});
  text(ctx, 'nodig', 660, y(NODIG) - 4, {size: 19, halo: false}); text(ctx, `${nl(NODIG)} ton`, 660, y(NODIG) + 20, {size: 19, halo: false});
  text(ctx, s.verberg ? '? ton' : `${nl(u.ton)} ton`, 663, 404, {size: 24, align: 'center', halo: false});
}

/* ---------- De Muur in doorsnede ---------- */
function muur(ctx, s, t) {
  leeg(ctx, '#e8eff4'); ctx.fillStyle = '#cdbf9f'; ctx.fillRect(0, 330, B, H - 330);
  ctx.fillStyle = '#efe2bd'; ctx.fillRect(330, 330, 170, 16);
  text(ctx, 'Oost-Berlijn', 14, 36, {size: 24, color: '#7c3604', halo: false}); text(ctx, 'West-Berlijn', B - 14, 36, {size: 24, color: '#123f73', align: 'right', halo: false});
  const delen = [
    () => { ctx.fillStyle = '#b9bec2'; ctx.fillRect(66, 236, 14, 94); ctx.strokeRect(66, 236, 14, 94); text(ctx, 'eerste muur', 73, 390, {size: 20, align: 'center', halo: false}); },
    () => { for (let i = 0; i < 9; i++) path(ctx, [[152, 250 + i * 10], [188, 250 + i * 10]], {color: '#59636b', width: 1.5}); path(ctx, [[152, 244], [152, 330]], {color: INKT, width: 4}); path(ctx, [[188, 244], [188, 330]], {color: INKT, width: 4}); text(ctx, 'hek met alarm', 176, 420, {size: 20, align: 'center', halo: false}); },
    () => { ctx.fillStyle = '#c9cdd0'; ctx.fillRect(246, 170, 26, 160); ctx.strokeRect(246, 170, 26, 160); ctx.fillStyle = '#8b959c'; ctx.fillRect(230, 120, 58, 52); ctx.strokeRect(230, 120, 58, 52); ctx.fillStyle = '#dff0f8'; ctx.fillRect(238, 130, 42, 18); text(ctx, 'wachttoren', 262, 390, {size: 20, align: 'center', halo: false}); },
    () => { for (let x = 336; x < 495; x += 12) path(ctx, [[x, 334], [x + 5, 342]], {color: '#b39a5c', width: 1.5}); text(ctx, 'zand: je ziet elke voetstap', 415, 420, {size: 20, align: 'center', halo: false}); },
    () => { path(ctx, [[536, 330], [560, 376], [580, 376], [580, 330]], {color: INKT, width: 2, closed: true, fill: '#e8eff4'}); text(ctx, 'greppel', 556, 316, {size: 20, align: 'center', halo: false}); },
    () => { ctx.fillStyle = '#d6d9db'; ctx.fillRect(676, 214, 15, 116); ctx.strokeRect(676, 214, 15, 116); ctx.beginPath(); ctx.arc(683, 211, 13, 0, 7); ctx.fill(); ctx.stroke(); text(ctx, 'de Muur', 684, 390, {size: 22, align: 'center', halo: false}); text(ctx, '3,6 meter', 684, 416, {size: 20, align: 'center', halo: false}); }
  ];
  ctx.strokeStyle = INKT; ctx.lineWidth = 2;
  delen.forEach((f, i) => { ctx.strokeStyle = INKT; ctx.lineWidth = 2; if (t >= 1 || deel(t, i, delen.length) > .15) f(); });
}

/* ---------- Kernwapens ---------- */
function wapens(ctx, s, t) {
  leeg(ctx); const tot = s.tot ?? 1945 + 46 * t, X = j => 84 + (j - 1945) / 46 * 560, Y = v => 380 - v / 42000 * 320;
  for (const v of [0, 10000, 20000, 30000, 40000]) { path(ctx, [[84, Y(v)], [650, Y(v)]], {color: '#d5d0c3', width: 1.5}); text(ctx, nl(v), 76, Y(v) + 7, {size: 19, align: 'right', halo: false, color: GRIJS}); }
  for (const j of [1950, 1960, 1970, 1980, 1990]) text(ctx, String(j), X(j), 412, {size: 20, align: 'center', halo: false, color: GRIJS});
  text(ctx, 'Aantal kernwapens', 84, 34, {size: 23, halo: false});
  for (const [k, naam, kleur, dash] of [[1, 'Amerika', WEST, []], [2, 'Sovjet-Unie', OOST, [12, 6]]]) {
    const pt = []; for (let i = 0; i < WAPENS.length && WAPENS[i][0] <= tot; i++) pt.push([X(WAPENS[i][0]), Y(WAPENS[i][k])]);
    const v = WAPENS.findIndex(w => w[0] > tot);
    if (v > 0) { const u = (tot - WAPENS[v - 1][0]) / (WAPENS[v][0] - WAPENS[v - 1][0]); pt.push([X(tot), Y(WAPENS[v - 1][k] + u * (WAPENS[v][k] - WAPENS[v - 1][k]))]); }
    path(ctx, pt, {color: kleur, width: 5, dash}); const e = pt.at(-1); point(ctx, e, 7, kleur); text(ctx, naam, Math.min(e[0] + 12, 652), e[1] + (k === 2 && tot < 1956 ? 24 : 6) - (k === 1 && tot < 1956 ? 12 : 0), {size: 21, color: kleur});
  }
  if (s.cuba && tot >= 1962) { path(ctx, [[X(1962), 70], [X(1962), 380]], {color: INKT, width: 2, dash: [4, 5]}); text(ctx, 'Cubacrisis', X(1962) - 8, 88, {size: 20, align: 'right', halo: false}); }
}

/* ---------- Raketten ---------- */
function raketten(ctx, s, t) {
  const r = RAKETTEN[s.raket], p = kaartVan(ctx.canvas, s); zee(ctx, p);
  const kleur = r.van === 'Cuba' ? OOST : WEST;
  ctx.save(); vlak(ctx, p, [[cirkel(r.plek, r.km * t)]]); ctx.fillStyle = r.van === 'Cuba' ? 'rgba(180,80,11,.2)' : 'rgba(31,95,168,.2)'; ctx.fill(); ctx.strokeStyle = kleur; ctx.lineWidth = 4; ctx.setLineDash([10, 6]); ctx.stroke(); ctx.restore();
  for (const {naam, plek: q, raak} of bereik(s.raket)) {
    const [x, y] = p(q), links = x > 600; point(ctx, [x, y], 9, raak && !s.verberg ? kleur : '#fff', INKT);
    if (raak && !s.verberg) path(ctx, [[x - 4, y - 4], [x + 4, y + 4]], {color: '#fff', width: 2}), path(ctx, [[x + 4, y - 4], [x - 4, y + 4]], {color: '#fff', width: 2});
    text(ctx, naam, x + (links ? -14 : 14), y + (naam === 'Washington' ? 18 : 6), {size: 20, align: links ? 'right' : 'left'});
  }
  const [x, y] = p(r.plek); path(ctx, [[x, y - 15], [x + 13, y + 9], [x - 13, y + 9]], {color: '#fff', width: 2, closed: true, fill: kleur});
  kaartje(ctx, r.van, x + (r.van === 'Cuba' ? -10 : 0), y + 34, {rand: kleur});
}

/* ---------- Dertien dagen ---------- */
const CUBA = [-79.5, 21.7], MOSKOU_KANT = [-53, 33];
function dagen(ctx, s, t) {
  const p = kaartVan(ctx.canvas, s), dag = s.dag ?? 14 + 14 * t, op = d => klem(dag - d + 1); zee(ctx, p);
  const c = p(CUBA);
  const boog = Array.from({length: 13}, (_, i) => cirkel(CUBA, 1250, 90)[8 + i * 2]).map(p);
  text(ctx, 'Amerika', ...p([-90, 33.5]), {size: 24, align: 'center'});
  if (dag >= 14 && dag < 28) { const [x, y] = p([-82.9, 22.5]); path(ctx, [[x, y - 16], [x + 11, y + 6], [x - 11, y + 6]], {color: '#fff', width: 2, closed: true, fill: OOST}); }
  kaartje(ctx, 'Cuba', c[0] + 6, c[1] + 34, {rand: OOST});
  if (dag >= 22) { path(ctx, boog, {color: WEST, width: 3, dash: [8, 6]}); const u = op(22); for (let i = 0; i < boog.length; i += 2) schip(ctx, tussen(p([-78, 29.5]), boog[i], u), WEST); if (dag >= 23) text(ctx, 'zeeblokkade', boog[7][0] + 16, boog[7][1] + 44, {size: 20, color: '#123f73'}); }
  // Schepen van de Sovjet-Unie: ze varen naar Cuba, stoppen op 24 oktober en keren om.
  const heen = klem((dag - 16) / 8), terug = klem((dag - 24.5) / 3.5), ver = .4 * heen - .4 * terug;
  for (const dy of [-3.5, 0, 3.5]) schip(ctx, tussen(p([MOSKOU_KANT[0], MOSKOU_KANT[1] + dy - 4]), c, ver), OOST, dag > 24.5 ? 1 : -1);
  if (dag >= 27 && dag < 28) { const [x, y] = p([-75.8, 20.7]); text(ctx, '✗ vliegtuig neergeschoten', x - 40, y + 66, {size: 20}); }
  const nu = dagBij(Math.floor(dag + 1e-6)); doos(ctx, 10, 10, 356, 60, {fill: INKT, rand: null});
  text(ctx, `${Math.floor(dag + 1e-6)} oktober 1962`, 22, 34, {size: 21, color: '#fff', halo: false}); text(ctx, nu[1], 22, 59, {size: 20, color: '#ffe39a', halo: false});
}
function schip(ctx, [x, y], kleur, kant = 1) { path(ctx, [[x - 14, y - 2], [x + 14, y - 2], [x + 9, y + 7], [x - 9, y + 7]], {color: '#fff', width: 1.5, closed: true, fill: kleur}); ctx.fillStyle = kleur; ctx.fillRect(x - (kant < 0 ? 0 : 7), y - 10, 7, 8); }

/* ---------- De Veiligheidsraad ---------- */
function raad(ctx, s) {
  leeg(ctx); const m = [390, 330], uit = stemming(s.vast, s.andere), merk = {voor: '✓', tegen: '✗', onthouding: '–'};
  const stoel = (h, r, stand, groot) => { const q = [m[0] + Math.cos(h) * r * 1.22, m[1] - Math.sin(h) * r]; ctx.beginPath(); ctx.arc(...q, groot ? 27 : 19, 0, 7); ctx.fillStyle = s.leeg ? (groot ? '#e8d3c2' : '#fff') : stand === 'voor' ? '#8a4826' : stand === 'tegen' ? '#fff' : '#d8d4ca'; ctx.fill(); ctx.lineWidth = stand === 'tegen' ? 5 : 2.5; ctx.strokeStyle = INKT; ctx.stroke(); if (!s.leeg) text(ctx, merk[stand], q[0], q[1] + 9, {size: groot ? 28 : 22, align: 'center', halo: false, color: stand === 'voor' ? '#fff' : INKT}); return q; };
  VAST.forEach(([id, naam], i) => { const h = Math.PI * (.93 - i * .215), q = stoel(h, 236, s.vast[id], true); text(ctx, naam === 'Groot-Brittannië' ? 'VK' : naam, q[0], q[1] + (i === 2 ? 50 : 50), {size: 20, align: 'center'}); });
  for (let i = 0; i < 10; i++) stoel(Math.PI * (.99 - i * .109), 136, i < s.andere ? 'voor' : 'onthouding', false);
  text(ctx, '5 vaste leden', 14, 34, {size: 22, halo: false}); text(ctx, '10 leden voor twee jaar', 390, 306, {size: 20, align: 'center', halo: false});
  if (!s.leeg) kaartje(ctx, s.verberg ? 'Gaat het plan door?' : uit.aangenomen ? `${uit.voor} stemmen voor: het plan gaat door` : uit.veto.length ? `Veto van ${uit.veto.map(n => /^(VS|Sov)/.test(n) ? 'de ' + n : n).join(' en ')}: het plan gaat niet door` : `${uit.voor} stemmen voor: te weinig (9 nodig)`, 390, 402, {size: 22});
}

/* ---------- Tijdbalk ---------- */
const BALK = [[1945, 'einde oorlog'], [1949, 'NAVO, BRD en DDR'], [1961, 'Muur gebouwd'], [1962, 'Cubacrisis'], [1989, 'Muur open'], [1991, 'einde Sovjet-Unie']];
function tijdbalk(ctx, s) {
  leeg(ctx); const X = j => 50 + (j - 1945) / 46 * 680; path(ctx, [[36, 220], [744, 220]], {color: INKT, width: 6});
  for (const j of [1950, 1960, 1970, 1980, 1990]) { path(ctx, [[X(j), 212], [X(j), 228]], {color: INKT, width: 3}); text(ctx, String(j), X(j), 252, {size: 20, align: 'center', halo: false, color: GRIJS}); }
  if (s.leeg) { text(ctx, 'De Koude Oorlog: ongeveer 1945 tot 1991', 390, 120, {size: 25, align: 'center', halo: false}); return; }
  BALK.forEach(([j, wat], i) => { const y = [150, 330, 95, 385, 150, 330][i]; path(ctx, [[X(j), 220], [X(j), y]], {color: '#8a4826', width: 2.5}); point(ctx, [X(j), 220], 9, '#8a4826'); kaartje(ctx, `${j}: ${wat}`, X(j), y, {size: 19}); });
}

const TEKEN = {kaart, foto, ideeen, zones, luchtbrug: lucht, muur, wapens, raketten, dagen, kleur, crisis: (ctx, s) => dagen(ctx, {beeld: 'dagen', dag: s.dag}, 1), raad, tijdbalk};
/** Hoeveel seconden duurt het afspelen van dit beeld? 0 = een stilstaand beeld. */
export const duur = s => ({ideeen: 6, muur: 9, dagen: 21, wapens: s.tot ? 0 : 9, kaart: s.gordijn && s.speel ? 4 : s.data ? 9 : s.pijlen ? 5 : 0, luchtbrug: 12})[s.beeld] ?? 0;
export function paint(ctx, s, fase) {
  const d = duur(s), t = fase === undefined || !d ? 1 : klem(fase / d);
  ctx.save(); TEKEN[s.beeld](ctx, s, t, fase); ctx.restore();
}

export function caption(s) {
  if (s.beeld === 'kaart') {
    const j = JAREN.filter(r => r.jaar <= s.jaar).at(-1);
    return [s.titel ?? `Europa in ${s.jaar}: ${j.titel.charAt(0).toLowerCase() + j.titel.slice(1)}`, s.uitleg ?? j.tekst, kaartLegenda(s) + (s.gordijn ? legendDot('#2b2f36', 'IJzeren Gordijn') : '') + (s.berlijn ? legendDot(WEST, 'West-Berlijn') : '')];
  }
  if (s.beeld === 'foto') { const [titel, wat, bron] = FOTOS[s.foto]; return [titel, `${s.zonder ? '' : wat + ' '}${bron}.`, '']; }
  if (s.beeld === 'ideeen') return ['Twee ideeën over een land', 'Links het idee van Amerika. Rechts het idee van de Sovjet-Unie. Het is een schema: in het echt waren er veel verschillen per land.', ''];
  if (s.beeld === 'zones') return ['Duitsland en Berlijn in vier delen (1945)', 'Berlijn ligt midden in het deel van de Sovjet-Unie. De stad is getekend als een schema. De grenzen tussen de drie westelijke delen van Duitsland staan niet op de kaart.', legendDot(KLEUR.navo, 'de drie westelijke delen') + legendDot(KLEUR.pact, 'deel van de Sovjet-Unie')];
  if (s.beeld === 'luchtbrug') { const u = luchtbrug(s.vluchten, s.soort); return ['De luchtbrug naar West-Berlijn', s.verberg ? 'Reken uit hoeveel ton er aankomt.' : `${nl(s.vluchten)} vluchten per dag met de ${VLIEGTUIGEN[s.soort].naam}. Samen ${nl(u.ton)} ton. ${u.genoeg ? 'Dat is genoeg voor de stad.' : 'Dat is te weinig.'} De heenreis gaat via Hamburg en Frankfurt, de terugreis via Hannover.`, legendDot(KLEUR.navo, 'westelijke delen') + legendDot(KLEUR.pact, 'deel van de Sovjet-Unie')]; }
  if (s.beeld === 'muur') return ['De Muur van opzij (rond 1980)', 'De Muur was niet één muur, maar een brede strook met hindernissen. De tekening is een schema en niet op schaal.', ''];
  if (s.beeld === 'wapens') return ['De wapenwedloop', 'Schattingen van het aantal kernwapens per land. Bron: Federation of American Scientists via Our World in Data.', legendDot(WEST, 'Amerika (doorgetrokken lijn)') + legendDot(OOST, 'Sovjet-Unie (streeplijn)')];
  if (s.beeld === 'raketten') { const r = RAKETTEN[s.raket]; return [`${r.naam}: ongeveer ${nl(r.km)} km ver`, `${r.tekst} De streeplijn laat zien hoe ver een raket van ${r.land} kon komen.`, s.verberg ? '' : legendDot(r.van === 'Cuba' ? OOST : WEST, 'stad binnen bereik (kruisje)') + legendDot('#fff;border:2px solid #203443', 'stad buiten bereik')]; }
  if (s.beeld === 'dagen') { const d = dagBij(s.dag ?? 28); return [`${s.dag ?? 28} oktober 1962: ${d[1].charAt(0).toLowerCase() + d[1].slice(1)}`, `${d[2]} De plekken van de schepen zijn een schema.`, legendDot(WEST, 'schepen van Amerika') + legendDot(OOST, 'schepen en raketten van de Sovjet-Unie')]; }
  if (s.beeld === 'kleur') return ['Kleur de kaart van 1955', 'Kies een blok en klik de witte landen aan. Klik nog een keer voor een ander blok. De Sovjet-Unie staat er al op.', legendDot(KLEUR.navo, 'N: NAVO') + legendDot(KLEUR.pact, 'W: Warschaupact (strepen)') + legendDot('#d9cfae', '–: geen van beide')];
  if (s.beeld === 'crisis') return [`${s.dag} oktober 1962`, 'Het beeld volgt wat er echt gebeurde. De plekken van de schepen zijn een schema.', legendDot(WEST, 'schepen van Amerika') + legendDot(OOST, 'schepen en raketten van de Sovjet-Unie')];
  if (s.beeld === 'raad') return ['De Veiligheidsraad van de VN', s.leeg ? 'Vijftien landen zitten aan tafel. Vijf zitten er altijd: dat zijn de vaste leden.' : 'Een plan heeft negen stemmen nodig. Een vast lid dat tegen stemt, houdt het plan tegen.', s.leeg ? '' : '<span>✓ voor</span><span>✗ tegen</span><span>– onthouding (stemt niet voor en niet tegen)</span>'];
  return ['Tijdbalk van de Koude Oorlog', 'Van het einde van de Tweede Wereldoorlog tot het einde van de Sovjet-Unie.', ''];
}

