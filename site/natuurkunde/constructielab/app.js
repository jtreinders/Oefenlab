/* Constructielab — schermen en beeld. De mechanica staat in model.js. */
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';
import {
  los, soortKracht, vakwerkbrug, VAKWERKEN, tuibrug, eigenGewicht, staafNaam, voertuigLast, MATERIALEN, benutting,
  balk, BALK, leesGetal, nl, klopt, puntAanwijzing, maakVraag, LEVELS, constructieVan, G, OVERSPANNING,
} from './model.js';

/* ---------- hulpjes ---------- */
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'constructielab';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) {} };
const RUSTIG = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } })();
const VAKKLEUR = (getComputedStyle(document.body).getPropertyValue('--vak') || '#155e75').trim() || '#155e75';
const KL = {trek: '#2563eb', druk: '#c0392b', geen: '#94a3b8', inkt: '#16233b', grijs: '#64748b', licht: '#cbd5e1', grond: '#a8a29e', water: '#dbeafe', fout: '#b3261e', goed: '#17703f', markeer: '#facc15'};

/* =====================================================================
   TOESTAND
   ===================================================================== */
const S = {
  scene: ['vakwerk', 'tui', 'balk'].includes(lees('scene', 'vakwerk')) ? lees('scene', 'vakwerk') : 'vakwerk',
  diag: lees('diag', VAKWERKEN.pratt.diag), mat: 'staal',
  ton: 20, pos: 12,                         // vrachtwagen: massa (ton) en plek (m)
  balkMat: 'hout', opKant: false, kg: 100,
  getallen: lees('getallen', false),
  markeer: null, vraagteken: false,        // staaf die in een opgave gemarkeerd is
  rijden: false,
};
/* Doorzakken bij breuk of bij een brug zonder schoren: 0 = heel, 1 = eindstand. `zakSoort` onthoudt waarvoor de teller loopt. */
const BREUK_ZAK = 34, INKLAP = 46;
let zakDeel = 0, zakSoort = '', balkNu = null, balkDoel = 0;
let gepauzeerd = RUSTIG, klok = 0, laatste = performance.now();

function constructie() { return S.scene === 'tui' ? tuibrug() : vakwerkbrug(S.diag); }
function lasten(c) { return [...eigenGewicht(c), ...(S.ton > 0 ? voertuigLast(c, S.pos, S.ton * G) : [])]; }

/* =====================================================================
   HET BEELD
   ===================================================================== */
const SVG = $('#beeld'), TEKEN = $('#teken'), KLIK = $('#klik');
const X0 = 60, SC = 520 / OVERSPANNING;                  // 24 m → 520 px
const px = x => X0 + x * SC;
const Y0 = () => S.scene === 'tui' ? 330 : 270;
const py = y => Y0() - y * SC;

/* Krachtenschaal zoals in Druk: een vast lijntje met de kracht erbij. De last is hoogstens 40 ton (400 kN). */
const LAST_PX = 0.15, SCHAAL_KN = 200;
function krachtenschaal(x, y) {
  const px = SCHAAL_KN * LAST_PX;
  return `<g class="krachtenschaal"><path d="M${x} ${y - 6} V${y + 6} M${x} ${y} H${x + px} M${x + px} ${y - 6} V${y + 6}" stroke="${KL.inkt}" stroke-width="3" fill="none"/><text x="${x + px + 8}" y="${y + 5}" font-size="16" font-weight="700" fill="${KL.inkt}" ${halo}>${SCHAAL_KN} kN</text></g>`;
}
function pijl(x1, y1, x2, y2, kleur, dik = 3, kop = 10) {
  const a = Math.atan2(y2 - y1, x2 - x1), xb = x2 - kop * Math.cos(a), yb = y2 - kop * Math.sin(a);
  return `<line x1="${x1}" y1="${y1}" x2="${xb}" y2="${yb}" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round"/><path d="M${x2} ${y2}L${xb - kop * .55 * Math.sin(a)} ${yb + kop * .55 * Math.cos(a)}L${xb + kop * .55 * Math.sin(a)} ${yb - kop * .55 * Math.cos(a)}Z" fill="${kleur}"/>`;
}
const halo = 'paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round"';
const VB = {vakwerk: [0, 70, 640, 400], tui: [0, 40, 640, 400], balk: [0, 40, 640, 400]};
function titel(t) { return `<text class="beeldtitel" x="16" y="${VB[S.scene][1] + 26}" font-size="18" font-weight="700" fill="${KL.inkt}">${t}</text>`; }

// Decor en materiaal blijven onder de interactieve krachtenlaag. De modelcoördinaten
// bepalen alle knopen, staven, lastpunten en de vorm van de doorbuiging.
SVG.insertAdjacentHTML('afterbegin', `<defs>
  <linearGradient id="cl-lucht" x2="0" y2="100%"><stop stop-color="#f8fbff"/><stop offset="1" stop-color="#dce8f1"/></linearGradient>
  <linearGradient id="cl-water" x2="0" y2="100%"><stop stop-color="#a8bfcb"/><stop offset=".25" stop-color="#d5e4eb"/><stop offset="1" stop-color="#a3bfcd"/></linearGradient>
  <pattern id="cl-rimpels" width="100" height="28" patternUnits="userSpaceOnUse"><path d="M5 5h31m23 12h34M3 25h19" stroke="#fff" opacity=".42"/><path d="M47 6h29m-42 14h21m27 6h12" stroke="#718997" opacity=".42"/></pattern>
  <pattern id="cl-metsel" width="56" height="32" patternUnits="userSpaceOnUse">
    <rect width="56" height="32" fill="#9c9991"/><path d="M0 .8H56M0 16H56M28 0v16M0 16v16" stroke="#6b6862" stroke-width="1.3"/><path d="M0 2H56M0 17.5H56" stroke="#d7d4ca" opacity=".75"/><path d="m6 11 8-2 8 1m16 2 7-2 5 1M9 29l8-5 8 2m12 2h13" fill="none" stroke="#6b6862" opacity=".25"/>
  </pattern>
  <pattern id="cl-beton" width="22" height="44" patternUnits="userSpaceOnUse"><rect width="22" height="44" fill="#bcbfba"/><path d="M0 1H22M4 13h2m12 14h2m-11 8h1" stroke="#707673" opacity=".55"/><path d="M1 3H21M10 19h2m-7 11h2" stroke="#e9e9df" opacity=".8"/></pattern>
  <pattern id="cl-hout" width="94" height="22" patternUnits="userSpaceOnUse"><rect width="94" height="22" fill="#cfa56f"/><path d="M0 3c18 3 49-2 94 0M0 9c24 5 30-7 66-1 9 2 17 2 28 1M0 15c35-4 60 7 94 0M0 20c22 2 58-4 94 0" fill="none" stroke="#8a5f3b" opacity=".58"/><path d="M0 5c25 3 53-2 94 0M0 17c24-3 60 5 94 0" fill="none" stroke="#f4d8ac" opacity=".85"/></pattern>
  <pattern id="cl-staal" width="92" height="14" patternUnits="userSpaceOnUse"><rect width="92" height="14" fill="#aeb7bd"/><path d="M0 1h92M0 5h92M0 11h92" stroke="#dbe4e9" opacity=".82"/><path d="M0 7h92M0 13h92" stroke="#7d8992" opacity=".68"/></pattern>
  <pattern id="cl-baksteen" width="38" height="18" patternUnits="userSpaceOnUse"><rect width="38" height="18" fill="#b76e58"/><path d="M0 .5H38M0 9H38M19 0v9M.5 9v9" stroke="#f5dbbd"/><path d="M3 4h9m11 2h8M6 13h18m6 2h4" stroke="#814634" opacity=".48"/></pattern>
</defs>`);
const beton = 'url(#cl-beton)';

function omgeving(c) {
  const y0 = Y0(), water = y0 + 26;
  const land = `M0 ${y0 + 6} H${px(0) + 4} V500 H0 Z M640 ${y0 + 6} H${px(OVERSPANNING) - 4} V500 H640 Z`;
  let s = `<g aria-hidden="true"><rect y="64" width="640" height="436" fill="url(#cl-lucht)"/>
    <rect y="${water}" width="640" height="${500 - water}" fill="url(#cl-water)"/>
    <rect y="${water + 3}" width="640" height="${497 - water}" fill="url(#cl-rimpels)"/>
    <path d="${land}" fill="url(#cl-metsel)" stroke="#676968" stroke-width="2"/>
    <path d="M0 ${y0 + 9} H${px(0) + 4} M${px(OVERSPANNING) - 4} ${y0 + 9} H640" stroke="#d4d1c9" stroke-width="5"/>`;
  if (c.soort === 'tuibrug') s += `<rect x="${px(12) - 22}" y="${y0 + 6}" width="44" height="${500 - y0 - 6}" fill="${beton}" stroke="#737b7b" stroke-width="1.5"/>`;
  return s + '</g>';
}

const WAGEN_URL = './beelden/vrachtwagen.webp';
let wagenKlaar = false;
const wagenBeeld = new Image();
wagenBeeld.addEventListener('load', () => { wagenKlaar = true; teken(); });
wagenBeeld.src = WAGEN_URL;

function steun(k) {
  const x = px(k.x), y = py(k.y);
  if (k.steun === 'scharnier') return `<path d="M${x} ${y + 5} L${x - 13} ${y + 26} L${x + 13} ${y + 26} Z" fill="#e2e8f0" stroke="${KL.inkt}" stroke-width="2"/>`;
  if (k.steun === 'rol') return `<path d="M${x} ${y + 5} L${x - 13} ${y + 20} L${x + 13} ${y + 20} Z" fill="#e2e8f0" stroke="${KL.inkt}" stroke-width="2"/><circle cx="${x - 7}" cy="${y + 24}" r="4" fill="#fff" stroke="${KL.inkt}" stroke-width="2"/><circle cx="${x + 7}" cy="${y + 24}" r="4" fill="#fff" stroke="${KL.inkt}" stroke-width="2"/>`;
  return '';
}
function vrachtwagen(x, ton, zak = 0, hoek = 0) {
  if (!ton) return '';
  const X = px(x), y = Y0() - 6 + zak, w = 3.4 * SC;
  const x0 = X - w / 2, h = w * 169 / 420;
  const wagen = wagenKlaar
    ? `<image href="${WAGEN_URL}" x="${x0}" y="${y + 4 - h}" width="${w}" height="${h}" data-voertuig="foto"/>`
    : `<g transform="translate(${x0} ${y}) scale(${w / 74} 1)" data-voertuig="vector">
      <path d="M1 -10H73V1H1Z" fill="#37434b" stroke="${KL.inkt}"/><rect x="2" y="-31" width="49" height="25" rx="1" fill="#dbe0e3" stroke="#596670" stroke-width="1.5"/>
      <path d="M5 -28H48M5 -10H48M8 -24v11m13-11v11m13-11v11" stroke="#9ba8b1"/>
      <path d="M53 -9V-27H64L71 -19L73 -17V-4H54Z" fill="#cb4b34" stroke="#583c39" stroke-width="1.4"/>
      <path d="M56 -24H63L68 -18H56Z" fill="#bde1ed" stroke="#465b64"/><path d="M67 -10h6" stroke="#ffe0a2" stroke-width="2"/>
      <circle cx="12" cy="2" r="6" fill="#202c35"/><circle cx="62" cy="2" r="6" fill="#202c35"/>
      <circle cx="12" cy="2" r="2.7" fill="#9aa5aa"/><circle cx="62" cy="2" r="2.7" fill="#9aa5aa"/></g>`;
  // Lastpijl op schaal: hij begint in het zwaartepunt van de wagen en de lengte volgt de kracht.
  const lang = ton * G * LAST_PX, van = y - h * .45, tot = van + lang;
  const last = lang > 0 ? `<line x1="${X}" y1="${van}" x2="${X}" y2="${tot}" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="${X}" cy="${van}" r="5" fill="${KL.inkt}" stroke="#fff" stroke-width="2"/>${pijl(X, van, X, tot, KL.inkt, 3, Math.min(10, lang * .6))}` : '';
  const links = X > 560;
  return `<g aria-hidden="true" transform="rotate(${hoek} ${X} ${y + 4})">${wagen}</g>
    ${last}<text class="lastlabel" x="${X + (links ? -10 : 10)}" y="${Math.max(tot, Y0() + zak + 24)}" font-size="16" font-weight="700" text-anchor="${links ? 'end' : 'start'}" fill="${KL.inkt}" ${halo}>${nl(ton * G)} kN</text>`;
}

/** Is staaf n een van de twee schoren van een kruis? Dan valt zijn midden samen met dat van een andere staaf. */
const KRUIS_LABEL = .75;
function kruist(c, n) {
  const midden = ([i, j]) => [c.knopen[i].x + c.knopen[j].x, c.knopen[i].y + c.knopen[j].y], [x, y] = midden(c.staven[n]);
  return c.staven.some((s, m) => { const [u, v] = midden(s); return m !== n && u === x && v === y; });
}

/** Teken een vakwerk of tuibrug met de krachten. */
function tekenConstructie() {
  const c = constructie(), res = los(c, lasten(c));
  const max = Math.max(300, ...res.krachten.map(Math.abs));
  const mode = res.stabiel ? null : res.mode;
  // Welke staven zijn te zwaar belast? Dan zakt de brug door bij de zwaarst belaste staaf. Tijdens een vraag blijft het beeld neutraal.
  const teZwaar = res.stabiel && c.soort === 'vakwerk' && !S.vraagteken ? c.staven.map((_, n) => n).filter(n => benutting(res.krachten[n], S.mat) > 1) : [];
  const soortZak = mode ? 'los' + S.diag : teZwaar.length ? 'breuk' + S.diag + S.mat : '';
  if (soortZak !== zakSoort) { zakSoort = soortZak; zakDeel = 0; }
  if (soortZak && S.rijden) S.rijden = false;               // de rit stopt zodra de brug het begeeft
  const deel = gepauzeerd && !zakDeel ? 1 : zakDeel, eind = 1 - (1 - deel) ** 2;
  const ergste = teZwaar.length ? teZwaar.reduce((a, n) => benutting(res.krachten[n], S.mat) > benutting(res.krachten[a], S.mat) ? n : a) : -1;
  const knik = ergste < 0 ? 12 : Math.min(20, Math.max(4, (c.knopen[c.staven[ergste][0]].x + c.knopen[c.staven[ergste][1]].x) / 2));
  const doorzak = x => ergste < 0 ? 0 : BREUK_ZAK * eind * Math.max(0, x < knik ? x / knik : (OVERSPANNING - x) / (OVERSPANNING - knik));
  // Een brug zonder schoren zakt naar beneden weg, nooit omhoog: kies de kant waar de wagen daalt.
  const naar = mode ? c.dek.reduce((som, i) => som + mode[2 * i + 1] * Math.exp(-(((c.knopen[i].x - S.pos) / 4) ** 2)), 0) : 0;
  const amp = mode ? (naar > 0 ? -1 : 1) * INKLAP * eind : 0;
  const pos = c.knopen.map((k, i) => ({x: px(k.x) + (mode ? mode[2 * i] * amp : 0), y: py(k.y) + doorzak(k.x) - (mode ? mode[2 * i + 1] * amp : 0)}));
  let s = omgeving(c) + titel(c.soort === 'tuibrug' ? 'Tuibrug' : `Vakwerkbrug · ${MATERIALEN[S.mat].naam}`);
  const dek = c.dek.map(i => `${pos[i].x} ${pos[i].y + 3}`).join(' L');
  s += `<path d="M${dek}" fill="none" stroke="#293640" stroke-width="13"/><path d="M${dek}" fill="none" stroke="#a3adb2" stroke-width="9"/>`;
  if (c.soort === 'tuibrug') s += `<rect x="${px(12) - 28}" y="${Y0() + 6}" width="56" height="16" fill="#78716c"/>`;
  const staafMateriaal = S.mat === 'hout' ? 'url(#cl-hout)' : S.mat === 'staal' ? 'url(#cl-staal)' : beton;
  const breuk = [];
  c.staven.forEach(([i, j], n) => {
    const a = pos[i], b = pos[j], f = res.krachten[n];
    const soort = res.stabiel ? soortKracht(f, max) : 'geen';
    // Tijdens een trek-of-druk-vraag zijn alle staven grijs en even dik: het beeld verklapt het antwoord niet.
    const dik = S.vraagteken ? 5 : 3 + 7 * Math.min(1, Math.abs(f) / max);
    const kapot = res.stabiel && c.soort === 'vakwerk' && benutting(f, S.mat) > 1;
    if (kapot) breuk.push({n, f});
    if (S.markeer === n) s += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${KL.markeer}" stroke-width="${dik + 12}" stroke-linecap="round"/>`;
    const kleur = S.vraagteken ? (S.markeer === n ? KL.inkt : KL.geen) : KL[soort];
    const kabel = c.soort === 'tuibrug' && c.namen[n] === 'kabel';
    const pyloon = c.soort === 'tuibrug' && c.namen[n] === 'pyloon';
    const slag = kabel ? Math.max(2, dik * .6) : dik;
    const lijn = `x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke-linecap="round"`;
    if (!kapot && !S.vraagteken) {
      // De neutrale constructielaag is ondergeschikt aan de oorspronkelijke krachtkleur en -dikte.
      const boord = kabel ? 2 : pyloon ? 18 : 6;
      s += `<line ${lijn} stroke="#485660" stroke-width="${slag + boord + 1}"/>
        <line ${lijn} stroke="${kabel ? '#c4ccd0' : (pyloon ? beton : staafMateriaal) + ' #c4ccd0'}" stroke-width="${slag + boord - 1}"/>`;
      if (!kabel && !pyloon) {
        const hoek = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
        s += `<g transform="translate(${a.x} ${a.y}) rotate(${hoek})"><path d="M7 ${-slag / 2 - 1.4} H${Math.hypot(b.x - a.x, b.y - a.y) - 7}" stroke="#edf0f1" stroke-width=".75"/></g>`;
      }
    }
    s += `<line ${lijn} stroke="${kleur}" stroke-width="${slag}" ${kapot ? 'stroke-dasharray="8 6"' : ''}/>`;
    // In een kruis delen beide schoren hun midden. Zet elk getal daarom in de bovenste helft van zijn eigen staaf: daar blijft het ook vrij van de wagen.
    const deelB = !kruist(c, n) ? .5 : c.knopen[j].y > c.knopen[i].y ? KRUIS_LABEL : 1 - KRUIS_LABEL;
    const mx = a.x + (b.x - a.x) * deelB, my = a.y + (b.y - a.y) * deelB;
    if (kapot) s += `<text x="${mx}" y="${my + 7}" font-size="22" font-weight="700" text-anchor="middle" fill="${KL.fout}" ${halo}>✗</text>`;
    if (S.markeer === n && S.vraagteken) s += `<text class="vraagteken" x="${mx}" y="${my + 8}" font-size="24" font-weight="700" text-anchor="middle" fill="${KL.inkt}" ${halo}>?</text>`;
    else if (S.getallen && !S.vraagteken && res.stabiel && soort !== 'geen') s += `<text x="${mx}" y="${my + 5}" font-size="14" font-weight="700" text-anchor="middle" fill="${KL[soort]}" ${halo}>${soort === 'trek' ? 'T' : 'D'} ${nl(Math.abs(f))}</text>`;
  });
  if (!S.vraagteken && c.soort === 'vakwerk') for (const {x, y} of pos) {
    s += `<g transform="translate(${x} ${y})" aria-hidden="true"><path d="M-9 -5l5-4h8l5 4v10l-5 4h-8l-5-4z" fill="#a6b0b6" stroke="#56646e" stroke-width="1.2"/><circle cx="-6" cy="-4" r="1.25" fill="#48555d"/><circle cx="6" cy="4" r="1.25" fill="#48555d"/></g>`;
  }
  c.knopen.forEach((k, i) => { s += `<circle cx="${pos[i].x}" cy="${pos[i].y}" r="5" fill="#fff" stroke="${KL.inkt}" stroke-width="2"/>`; if (!mode) s += steun(k); });
  if (mode) c.knopen.forEach(k => { s += steun(k); });
  // De wagen volgt het wegdek: hoogte en helling komen uit de getekende knopen.
  const opDek = c.dek.map(i => pos[i]).sort((a, b) => a.x - b.x), wx = px(S.pos);
  const na = Math.max(1, opDek.findIndex(q => q.x >= wx - .01)), [da, db] = [opDek[na - 1], opDek[na]];
  const helling = (db.y - da.y) / (db.x - da.x || 1);
  s += vrachtwagen(S.pos, S.ton, da.y + helling * (wx - da.x) - Y0(), Math.atan(helling) * 180 / Math.PI);
  if (S.ton) s += krachtenschaal(515, VB[S.scene][1] + 20);
  if (!res.stabiel) s += `<text class="beeldoordeel" x="320" y="${Y0() + 118}" font-size="20" font-weight="700" text-anchor="middle" fill="${KL.fout}" ${halo}>Niet stevig: deze brug klapt in</text>`;
  else if (breuk.length) s += `<text class="beeldoordeel" x="320" y="${Y0() + 118}" font-size="20" font-weight="700" text-anchor="middle" fill="${KL.fout}" ${halo}>Te zwaar: ${breuk.length === 1 ? 'een staaf' : `${breuk.length} staven`} ${breuk.length === 1 ? (breuk[0].f < 0 ? 'knikt of breekt' : 'breekt') : (breuk.some(b => b.f < 0) ? 'knikken of breken' : 'breken')}</text>`;
  if (soortZak) s += `<text class="beeldnoot" x="320" y="${Y0() + 140}" font-size="14" text-anchor="middle" fill="${KL.inkt}" ${halo}>Hoe ver de brug zakt, is schematisch getekend.</text>`;
  return {s, res, c, breuk};
}

/** De balk zakt in ongeveer een halve seconde naar zijn nieuwe doorbuiging; het blok zakt mee. */
function balkStand(doel) { balkDoel = doel; if (balkNu === null || gepauzeerd) balkNu = doel; return balkNu; }
function tekenBalk() {
  const r = balk(S.balkMat, S.opKant, S.kg), m = MATERIALEN[S.balkMat];
  const x0 = 80, x1 = 560, L = x1 - x0, h = (S.opKant ? BALK.b : BALK.h) * 0.22, y0 = 230;
  const vergroot = 3, pxPerMm = L / BALK.L;
  const d = balkStand(Math.min(90, r.doorbuiging * pxPerMm * vergroot));
  const zak = t => { const x = t <= .5 ? t : 1 - t; return d * (3 * x - 4 * x ** 3) / 1; };   // vorm van de doorbuiging, max d in het midden
  let s = titel(`Balk van ${m.naam} · ${S.opKant ? 'op zijn kant' : 'plat'}`);
  s += `<rect x="${x0 - 30}" y="${y0 + h / 2 + 24}" width="60" height="120" fill="${beton}" stroke="#737b7b" stroke-width="1.5"/><rect x="${x1 - 30}" y="${y0 + h / 2 + 24}" width="60" height="120" fill="${beton}" stroke="#737b7b" stroke-width="1.5"/>`;
  const boven = [], onder = [];
  for (let k = 0; k <= 40; k++) { const t = k / 40, x = x0 + t * L, y = y0 + zak(t); boven.push(`${x} ${y - h / 2}`); onder.push(`${x} ${y + h / 2}`); }
  const materiaalVulling = `url(#cl-${S.balkMat === 'gewapend' ? 'beton' : S.balkMat})`;
  s += `<path d="M${boven.join(' L')} L${onder.reverse().join(' L')} Z" fill="${materiaalVulling}" stroke="${KL.inkt}" stroke-width="2"/>`;
  if (S.balkMat === 'gewapend') { const pts = []; for (let k = 0; k <= 40; k++) { const t = k / 40; pts.push(`${x0 + 6 + t * (L - 12)} ${y0 + zak(t) + h / 2 - Math.max(3, h * .18)}`); } s += `<path d="M${pts.join(' L')}" fill="none" stroke="#475569" stroke-width="3" stroke-dasharray="10 4"/>`; }
  // trek en druk in de balk
  if (S.kg > 0) {
    const ym = y0 + d;
    const blok = Math.min(80, 56 + Math.sqrt(S.kg) * 0.5), rand = blok / 2 + 8, yb = x => y0 + zak((x - x0) / L) - h / 2 - 10;
    s += pijl(320 - rand - 34, yb(320 - rand - 34), 320 - rand, yb(320 - rand), KL.druk, 3, 9) + pijl(320 + rand + 34, yb(320 + rand + 34), 320 + rand, yb(320 + rand), KL.druk, 3, 9);
    s += `<text class="balklabel" x="${320 + rand + 42}" y="${yb(320 + rand + 34) - 6}" font-size="16" font-weight="700" fill="${KL.druk}" ${halo}>druk (ingedrukt)</text>`;
    s += pijl(320 - 8, ym + h / 2 + 14, 320 - 40, ym + h / 2 + 14, KL.trek, 3, 9) + pijl(320 + 8, ym + h / 2 + 14, 320 + 40, ym + h / 2 + 14, KL.trek, 3, 9);
    s += `<text class="balklabel" x="${370}" y="${ym + h / 2 + 20}" font-size="16" font-weight="700" fill="${KL.trek}" ${halo}>trek (uitgerekt)</text>`;
    // last
    s += `<rect x="${320 - blok / 2}" y="${ym - h / 2 - blok}" width="${blok}" height="${blok}" rx="4" fill="#64748b"/><text x="320" y="${ym - h / 2 - blok / 2 + 6}" font-size="15" font-weight="700" text-anchor="middle" fill="#fff">${S.kg} kg</text>`;
  }
  s += `<path d="M${x0} ${y0 + h / 2} L${x0 - 14} ${y0 + h / 2 + 24} L${x0 + 14} ${y0 + h / 2 + 24} Z" fill="#e2e8f0" stroke="${KL.inkt}" stroke-width="2"/><path d="M${x1} ${y0 + h / 2} L${x1 - 14} ${y0 + h / 2 + 24} L${x1 + 14} ${y0 + h / 2 + 24} Z" fill="#e2e8f0" stroke="${KL.inkt}" stroke-width="2"/>`;
  if (r.breekt) {
    const ym = y0 + d;
    if (r.waar === 'onder') s += `<path d="M314 ${ym + h / 2} L322 ${ym + h / 2 - h * .45} L317 ${ym + h / 2 - h * .7}" fill="none" stroke="${KL.fout}" stroke-width="4"/>`;
    else s += `<path d="M300 ${ym - h / 2} L310 ${ym - h / 2 + 8} L320 ${ym - h / 2} L330 ${ym - h / 2 + 8} L340 ${ym - h / 2}" fill="none" stroke="${KL.fout}" stroke-width="4"/>`;
    s += `<text x="320" y="352" font-size="20" font-weight="700" text-anchor="middle" fill="${KL.fout}" ${halo}>Breekt: ${r.waar === 'onder' ? 'scheur aan de onderkant (trek)' : 'verbrijzeld aan de bovenkant (druk)'}</text>`;
  }
  // doorsnede
  const bw = (S.opKant ? BALK.h : BALK.b) * .22, bh = h;
  s += `<text x="620" y="124" font-size="14" text-anchor="end" fill="${KL.grijs}">doorsnede</text><rect x="${620 - bw}" y="${132}" width="${bw}" height="${bh}" fill="${materiaalVulling}" stroke="${KL.inkt}" stroke-width="1.5"/>`;
  s += `<text x="16" y="425" font-size="14" fill="${KL.grijs}">Doorbuiging in het beeld 3 keer vergroot.</text>`;
  if (S.kg > 0) s += `<text x="16" y="407" font-size="14" fill="${KL.grijs}" ${halo}>Pijlen voor trek en druk: niet op schaal.</text>`;
  return {s, r};
}

let laatsteRes = null;
function teken() {
  SVG.setAttribute('viewBox', VB[S.scene].join(' '));
  if (S.scene === 'balk') { const {s, r} = tekenBalk(); TEKEN.innerHTML = s; laatsteRes = {balk: r}; }
  else { const t = tekenConstructie(); TEKEN.innerHTML = t.s; laatsteRes = t; }
  SVG.setAttribute('aria-label', S.scene === 'balk' ? 'Balk op twee steunpunten die doorbuigt' : S.scene === 'tui' ? 'Tuibrug met pyloon, kabels en dek' : 'Vakwerkbrug met staven op trek en druk');
  werkStatusBij();
}
/** Klikvakken: alleen opnieuw opbouwen als de constructie verandert, zodat klikken en focus blijven werken. */
function tekenKlik() {
  if (S.scene !== 'vakwerk' || TAB === 'oefen') { KLIK.innerHTML = ''; return; }
  let s = '';
  for (let v = 0; v < 4; v++) {
    const x = px(4 + 4 * v), w = 4 * SC, y = py(4);
    s += `<g class="vakklik" data-vak="${v}" tabindex="0" role="button" aria-label="Vak ${v + 1}: schoor wisselen (nu ${diagNaam(S.diag[v])})"><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${4 * SC - 6}" fill="#fff" fill-opacity="0" rx="6"/></g>`;
  }
  KLIK.innerHTML = s;
}
const DIAG_VOLGORDE = ['/', '\\', 'X', '-'];
const diagNaam = d => ({'/': 'schoor /', '\\': 'schoor \\', X: 'kruis', '-': 'geen schoor'}[d]);
function wisselVak(v) {
  const d = [...S.diag]; d[v] = DIAG_VOLGORDE[(DIAG_VOLGORDE.indexOf(d[v]) + 1) % 4]; S.diag = d.join(''); bewaar('diag', S.diag);
  if (TAB === 'vrij') { renderVrij(); tekenKlik(); teken(); $(`.vakklik[data-vak="${v}"]`)?.focus(); }
}
KLIK.addEventListener('click', e => { const g = e.target.closest('.vakklik'); if (g) wisselVak(+g.dataset.vak); });
KLIK.addEventListener('keydown', e => { const g = e.target.closest('.vakklik'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); wisselVak(+g.dataset.vak); } });

/* ---------- animatie: inklappen en rijden ---------- */
function frame(nu) {
  const dt = Math.min(64, nu - laatste) / 1000; laatste = nu;
  if (!gepauzeerd && !document.hidden) {
    klok += dt;
    let opnieuw = false;
    if (zakSoort && zakDeel < 1 && S.scene !== 'balk') { zakDeel = Math.min(1, zakDeel + dt / 1.4); opnieuw = true; }
    if (S.scene === 'balk' && balkNu !== null && balkNu !== balkDoel) { const v = balkDoel - balkNu; balkNu = Math.abs(v) < .3 ? balkDoel : balkNu + v * Math.min(1, dt * 7); opnieuw = true; }
    if (S.rijden) {
      S.pos += dt * 3; opnieuw = true;
      if (S.pos >= OVERSPANNING) { S.pos = OVERSPANNING; S.rijden = false; window.OefenlabAfspeel?.klaar('#vRij'); }
      const r = $('#vPos'); if (r) { r.value = S.pos; $('#vPosw').textContent = nl(S.pos) + ' m'; }
    }
    if (opnieuw) teken();
  }
  requestAnimationFrame(frame);
}

/* ---------- bediening onder het beeld ---------- */
function zetScene(s, opslaan = true) {
  S.scene = s; if (opslaan) bewaar('scene', s); S.rijden = false;
  document.querySelectorAll('#scenekeuze button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.s === s)));
  legenda();
}
document.querySelectorAll('#scenekeuze button').forEach(b => b.onclick = () => { zetScene(b.dataset.s); if (TAB === 'vrij') render(); else { tekenKlik(); teken(); } });
$('#chipGetal').onclick = () => { S.getallen = !S.getallen; bewaar('getallen', S.getallen); $('#chipGetal').setAttribute('aria-pressed', String(S.getallen)); teken(); };
$('#chipGetal').setAttribute('aria-pressed', String(S.getallen));
function zetPauze(p) { gepauzeerd = p; $('#pauze').setAttribute('aria-pressed', String(p)); $('#pauze').textContent = p ? 'Afspelen' : 'Pauzeren'; }
$('#pauze').onclick = () => zetPauze(!gepauzeerd);
zetPauze(gepauzeerd);
function legenda() {
  $('#legenda').innerHTML = S.scene === 'balk'
    ? `<span style="color:${KL.druk};font-weight:700">→← druk: ingedrukt</span><span style="color:${KL.trek};font-weight:700">←→ trek: uitgerekt</span><span>▲ steunpunt</span>`
    : `<span style="color:${KL.trek};font-weight:700">━ T trek: uitgerekt</span><span style="color:${KL.druk};font-weight:700">━ D druk: ingedrukt</span><span style="color:${KL.grijs}">━ geen kracht</span><span>○ scharnier</span><span>dikker = grotere kracht</span>`;
}
function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }

/* =====================================================================
   TABBLADEN
   ===================================================================== */
let TAB = 'vrij';
function kiesTab(t) {
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  try { history.replaceState(null, '', location.pathname + location.search + '#' + t); } catch (e) {}
  clearTimeout(speelUit); S.rijden = false;
  render();
}
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => kiesTab(b.dataset.tab));
document.querySelector('nav.tabs').addEventListener('keydown', e => {
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const bs = [...document.querySelectorAll('nav.tabs button')], i = bs.findIndex(b => b.dataset.tab === TAB);
  const j = (i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length; kiesTab(bs[j].dataset.tab); bs[j].focus();
});
function render() {
  document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
  $('#score').hidden = !(TAB === 'oefen' && Q);
  if (TAB !== 'oefen' || !Q) { S.markeer = null; S.vraagteken = false; }
  ({oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg})[TAB]();
  legenda(); tekenKlik(); teken();
}

/* =====================================================================
   VRIJ PROBEREN
   ===================================================================== */
function schuif(id, label, min, max, stap, waarde, fmt) {
  return `<div class="schuif"><label for="${id}"><span>${label}</span><span class="waarde" id="${id}w">${fmt(waarde)}</span></label><input type="range" id="${id}" min="${min}" max="${max}" step="${stap}" value="${waarde}"></div>`;
}
function renderVrij() {
  let html = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
    <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Er zijn geen opgaven en geen score. Kies onder het beeld een vakwerkbrug, een tuibrug of een balk. Verander de last en kijk welke delen worden uitgerekt (trek) en welke worden ingedrukt (druk).</p></div></details></div>`;
  if (S.scene === 'vakwerk') {
    const preset = Object.entries(VAKWERKEN).find(([, v]) => v.diag === S.diag)?.[0] || '';
    html += `<p>Een vakwerkbrug bestaat uit staven die met scharnieren aan elkaar zitten. Klik in het beeld op een vak om de schoor te veranderen.</p>
      <p><label for="vPreset"><b>Kies een brug</b></label><br><select id="vPreset"><option value="" ${preset ? '' : 'selected'}>Eigen ontwerp</option>${Object.entries(VAKWERKEN).map(([k, v]) => `<option value="${k}" ${k === preset ? 'selected' : ''}>${v.naam}</option>`).join('')}</select></p>
      <div class="vakken">${[0, 1, 2, 3].map(v => `<label>Vak ${v + 1}<select data-v="${v}">${DIAG_VOLGORDE.map(d => `<option value="${esc(d)}" ${S.diag[v] === d ? 'selected' : ''}>${diagNaam(d)}</option>`).join('')}</select></label>`).join('')}</div>
      <p><b>Materiaal van de staven</b></p>
      <span class="seg" id="vMat" role="group" aria-label="Materiaal">${['staal', 'hout', 'beton', 'gewapend'].map(m => `<button type="button" data-m="${m}" aria-pressed="${S.mat === m}">${MATERIALEN[m].naam}</button>`).join('')}</span>`;
  } else if (S.scene === 'tui') {
    html += `<p>Bij een tuibrug hangt het dek aan kabels. De kabels zitten vast aan een hoge pyloon. Kijk welke delen trek en welke druk krijgen.</p>`;
  } else {
    html += `<p>Een plank ligt op twee steunpunten. In het midden staat een last. Wat gebeurt er met de bovenkant en de onderkant?</p>
      <p><b>Materiaal</b></p><span class="seg" id="bMat" role="group" aria-label="Materiaal van de balk">${['hout', 'staal', 'beton', 'gewapend'].map(m => `<button type="button" data-m="${m}" aria-pressed="${S.balkMat === m}">${MATERIALEN[m].naam}</button>`).join('')}</span>
      <p><b>Hoe ligt de plank?</b></p><span class="seg" id="bKant" role="group" aria-label="Plat of op zijn kant"><button type="button" data-k="0" aria-pressed="${!S.opKant}">Plat</button><button type="button" data-k="1" aria-pressed="${S.opKant}">Op zijn kant</button></span>
      ${schuif('bKg', 'Last in het midden', 0, 2000, 10, S.kg, v => `${v} kg`)}`;
  }
  if (S.scene !== 'balk') html += `${schuif('vTon', 'Massa van de vrachtwagen', 0, 40, 1, S.ton, v => `${v} ton (Fz = ${nl(v * G)} kN)`)}
      ${schuif('vPos', 'Plek op de brug', 0, OVERSPANNING, 0.5, S.pos, v => `${nl(v, 1)} m`)}
      <div class="knoprij"><button type="button" class="btn" id="vRij">▶ Rij over de brug</button></div>`;
  html += `<table class="meters" id="vStatus" aria-live="polite"></table></section>
    <section class="card"><h2>Materialen vergelijken</h2>
    <div class="tabelvak"><table class="mattabel"><thead><tr><th>materiaal</th><th>dichtheid</th><th>op trek</th><th>op druk</th><th>brand</th><th>isolatie</th><th>prijs</th><th>milieu</th><th>gebruik</th></tr></thead><tbody>
    ${Object.values(MATERIALEN).map(m => `<tr><td>${m.naam}</td><td>${m.rho.toLocaleString('nl-NL').replace(/\./g,'\u00a0')} kg/m³</td><td>${sterkteWoord(m.trek)}</td><td>${sterkteWoord(m.druk)}</td><td>${m.brand}</td><td>${m.isolatie}</td><td>${m.prijs}</td><td>${m.milieu}</td><td>${m.gebruik}</td></tr>`).join('')}
    </tbody></table></div><p class="small">Dichtheden afgerond. Sterkte: orde van grootte. Prijs en milieu zijn een globale vergelijking.</p></section>`;
  $('#left').innerHTML = html;
  const k = id => $('#' + id);
  if (S.scene === 'vakwerk') {
    k('vPreset').onchange = e => { if (e.target.value) { S.diag = VAKWERKEN[e.target.value].diag; bewaar('diag', S.diag); } renderVrij(); tekenKlik(); teken(); };
    document.querySelectorAll('.vakken select').forEach(sel => sel.onchange = () => { const d = [...S.diag]; d[+sel.dataset.v] = sel.value; S.diag = d.join(''); bewaar('diag', S.diag); renderVrij(); tekenKlik(); teken(); });
    document.querySelectorAll('#vMat button').forEach(b => b.onclick = () => { S.mat = b.dataset.m; renderVrij(); teken(); });
  }
  if (S.scene === 'balk') {
    document.querySelectorAll('#bMat button').forEach(b => b.onclick = () => { S.balkMat = b.dataset.m; renderVrij(); teken(); });
    document.querySelectorAll('#bKant button').forEach(b => b.onclick = () => { S.opKant = b.dataset.k === '1'; renderVrij(); teken(); });
    k('bKg').oninput = e => { S.kg = +e.target.value; k('bKgw').textContent = `${S.kg} kg`; teken(); };
  } else {
    k('vTon').oninput = e => { S.ton = +e.target.value; k('vTonw').textContent = `${S.ton} ton (Fz = ${nl(S.ton * G)} kN)`; teken(); };
    k('vPos').oninput = e => { S.pos = +e.target.value; S.rijden = false; k('vPosw').textContent = `${nl(S.pos, 1)} m`; teken(); };
    k('vRij').onclick = () => { S.pos = 0; S.rijden = true; if (gepauzeerd) zetPauze(false); };
  }
  captionVrij();
}
const sterkteWoord = v => v >= 100 ? 'heel sterk' : v >= 15 ? 'sterk' : v >= 5 ? 'redelijk' : v >= 1 ? 'zwak' : 'heel zwak';
function captionVrij() {
  if (S.scene === 'balk') caption('Een balk buigt door', 'De bovenkant wordt ingedrukt, de onderkant uitgerekt.');
  else if (S.scene === 'tui') caption('Tuibrug', 'De kabels trekken het dek omhoog. De pyloon wordt ingedrukt.');
  else caption('Vakwerkbrug', 'Blauw (T) wordt uitgerekt: trek. Rood (D) wordt ingedrukt: druk.');
}
function werkStatusBij() {
  const t = $('#vStatus'); if (!t || TAB !== 'vrij' || !laatsteRes) return;
  let rijen = [];
  if (laatsteRes.balk) {
    const r = laatsteRes.balk;
    rijen = [['Doorbuiging in het midden', `${nl(r.doorbuiging, r.doorbuiging < 10 ? 1 : 0)} mm`], ['Onderkant (trek): benut', `${Math.round(r.trekBenut * 100)} %`], ['Bovenkant (druk): benut', `${Math.round(r.drukBenut * 100)} %`], ['Draagt maximaal', `ongeveer ${Math.round(r.maxKg)} kg`], ['Uitkomst', r.breekt ? (r.waar === 'onder' ? 'breekt aan de onderkant' : 'breekt aan de bovenkant') : 'houdt het']];
  } else {
    const {res, c, breuk} = laatsteRes;
    if (!res.stabiel) rijen = [['Uitkomst', 'niet stevig: er ontbreekt een schoor']];
    else {
      const kr = res.krachten, it = kr.reduce((b, f, i) => f > kr[b] ? i : b, 0), id = kr.reduce((b, f, i) => f < kr[b] ? i : b, 0);
      rijen = [['Grootste trekkracht', kr[it] > 0.5 ? `${nl(kr[it])} kN (${staafNaam(c, it)})` : '–'], ['Grootste drukkracht', kr[id] < -0.5 ? `${nl(-kr[id])} kN (${staafNaam(c, id)})` : '–']];
      if (c.soort === 'vakwerk') { const b = Math.max(...kr.map(f => benutting(f, S.mat))); rijen.push(['Zwaarst belaste staaf', `${Math.round(b * 100)} % van wat hij kan dragen`]); rijen.push(['Uitkomst', breuk.length ? 'te zwaar: een staaf bezwijkt' : 'houdt het']); }
      else rijen.push(['Let op', 'inclusief het gewicht van het dek']);
    }
  }
  t.innerHTML = rijen.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('');
}

/* =====================================================================
   OEFENEN
   ===================================================================== */
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;
const nrVan = id => LEVELS.findIndex(l => l.id === id) + 1;

function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const next = LEVELS.find(l => !PROG[l.id]?.mastered) || LEVELS.at(-1);
  caption('Leerpad', 'Kies een onderdeel. Het beeld hoort bij de vraag.');
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <ol class="path">${LEVELS.map((l, i) => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : i + 1}</span>
      <div class="lvtxt"><strong>${l.title}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best != null ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = {level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: []}; $('#score').textContent = ''; nieuweVraag(); }
function zetVraagScene(v) {
  S.markeer = null; S.vraagteken = false; S.rijden = false;
  if (v.soort === 'constructie') {
    const c = constructieVan(v.constructie);
    zetScene(c.soort === 'tuibrug' ? 'tui' : 'vakwerk', false);
    if (c.soort !== 'tuibrug') S.diag = c.diag;
    S.mat = 'staal'; S.ton = v.kN / G; S.pos = v.pos;
    if (v.staaf != null) { S.markeer = v.staaf; S.vraagteken = v.level === 1; }
  } else if (v.scene) {
    const [sc, extra] = v.scene.split(':');
    if (sc === 'balk') { zetScene('balk', false); S.balkMat = extra === 'kant' ? 'hout' : extra; S.opKant = extra === 'kant'; S.kg = extra === 'beton' ? 60 : 300; }
    else if (sc === 'tui') { zetScene('tui', false); S.ton = 20; S.pos = 8; }
    else { zetScene('vakwerk', false); S.diag = VAKWERKEN[sc].diag; S.mat = 'staal'; S.ton = 20; S.pos = 12; }
  } else if (v.soort === 'reken') { zetScene('vakwerk', false); S.diag = VAKWERKEN.pratt.diag; S.mat = 'staal'; S.ton = 20; S.pos = 12; }
}
function nieuweVraag() {
  const v = maakVraag(R.level);
  Q = {...v, stap: 0, fout: false, invoer: []};
  zetVraagScene(v);
  caption(esc(v.onderwerp), v.level === 1 ? 'De staven hebben nog geen kleur. Die zie je na je antwoord.' : 'Werk de stappen links uit.');
  render();
  ($('#left input') || $('#left .choice'))?.focus({preventScroll: true});
  vraagInBeeld();
}

function supportDots() { const i = SUPPORT.indexOf(R.support); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`; }
function hint(tekst) {
  if (R.support === 'none') return '';
  if (R.support === 'medium') return `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${tekst}</p></div>`;
  return `<p class="hand">${tekst}</p>`;
}
function renderVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  let html = `<div class="qhead"><span>${nrVan(R.level)}. ${L.title} · vraag ${R.i + 1} van ${ROUND_LEN}</span><span class="tag">${esc(Q.onderwerp)}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt"><div class="ask">${Q.ask}</div><div class="big">${Q.big}</div></div>`;
  let nr = 0;
  Q.stappen.forEach((s, i) => {
    if (s.tussen && R.support === 'none' && i === Q.stap) Q.stap++;
    if (s.tussen && R.support === 'none') return;
    if (i > Q.stap) return;
    nr++;
    const af = i < Q.stap, id = `s${i}`;
    html += `<section class="card step ${af ? 'done' : ''}"><h3><span class="num">${nr}</span>${esc(s.label)}</h3>${!af ? hint(s.hint) : ''}`;
    if (s.keuze) html += `<div class="choices">${s.keuze.map(k => `<button type="button" class="choice ${af && k === s.antwoord ? 'ok' : ''}" data-i="${i}" data-k="${esc(k)}" ${af ? 'disabled' : ''}>${esc(k)}</button>`).join('')}</div>`;
    else html += `<form class="inrow" data-i="${i}"><label class="small" for="${id}" style="width:100%">${esc(s.label)} in ${esc(s.eenheid)}</label>
        <input id="${id}" inputmode="decimal" autocomplete="off" ${af ? `disabled value="${esc(Q.invoer[i] ?? '')}"` : ''}><span class="eenheid">${esc(s.eenheid)}</span><button class="btn" ${af ? 'disabled' : ''}>Controleer</button></form>`;
    html += `<div class="fb ${af ? 'good' : ''}" id="fb${i}" aria-live="polite">${af ? `<b>Goed!</b> ${s.uitleg}` : ''}</div></section>`;
  });
  html += `<div id="nextwrap"></div>`;
  $('#left').innerHTML = html;
  $('#stop').onclick = () => { R = null; Q = null; render(); };
  $('#left').querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); R.hints++; });
  $('#left').querySelectorAll('.choice:not(:disabled)').forEach(b => b.onclick = () => beoordeel(+b.dataset.i, b.dataset.k, b));
  $('#left').querySelectorAll('form.inrow').forEach(f => f.onsubmit = e => { e.preventDefault(); const i = +f.dataset.i; beoordeel(i, $('#s' + i).value); });
  if (Q.stap >= Q.stappen.length) klaarMetVraag();
}
function beoordeel(i, waarde, knop) {
  const s = Q.stappen[i], fb = $('#fb' + i);
  if (s.keuze) {
    if (waarde === s.antwoord) { Q.stap = i + 1; return volgendeStap(); }
    knop?.classList.add('no'); if (knop) knop.disabled = true; Q.fout = true; fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${s.hint}`; return;
  }
  const v = leesGetal(waarde);
  if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.textContent = 'Vul een getal in, bijvoorbeeld 180.'; return; }
  if (klopt(v, s.antwoord)) { Q.invoer[i] = waarde; Q.stap = i + 1; return volgendeStap(); }
  Q.fout = true; fb.className = 'fb bad';
  let extra = '';
  const punt = puntAanwijzing(waarde, s.antwoord);
  if (punt) extra = punt + ' ';
  else if (klopt(v * 1000, s.antwoord) || klopt(v / 1000, s.antwoord)) extra = 'Je zit er een factor 1000 naast: let op ton en kg, of N en kN. ';
  else if (klopt(v * 10, s.antwoord) || klopt(v / 10, s.antwoord)) extra = 'Je zit er een factor 10 naast: vergeet g = 10 N/kg niet. ';
  fb.innerHTML = `<b>Niet goed.</b> ${extra}${s.hint}`;
}
function volgendeStap() { renderVraag(); ($('#left input:not([disabled])') || $('#left .choice:not(:disabled)'))?.focus(); }
function klaarMetVraag() {
  if (Q.afgerond) return toonVolgende();
  Q.afgerond = true;
  const schoon = !Q.fout; R.res.push({ok: schoon, t: `${Q.onderwerp}: ${Q.big}`}); schoon ? R.goed++ : R.fout++;
  Q.melding = adapt(schoon);
  S.vraagteken = false;
  if (Q.naAntwoord) Object.assign(S, Q.naAntwoord);
  if (Q.soort === 'constructie') { S.getallen = true; $('#chipGetal').setAttribute('aria-pressed', 'true'); caption('Kijk in het beeld', 'Blauw (T) is trek, rood (D) is druk. De getallen zijn de krachten in kN.'); }
  teken();
  $('#score').textContent = `${R.goed} van ${R.i + 1} foutloos`;
  toonVolgende();
}
function toonVolgende() {
  const laatsteVraag = R.i === ROUND_LEN - 1;
  $('#nextwrap').innerHTML = `${Q.melding || ''}<div class="actions" style="margin-top:10px"><button class="btn" id="verder">${laatsteVraag ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
  $('#verder').onclick = () => { R.i++; if (R.i >= ROUND_LEN) { R.klaar = true; Q = null; bewaarRonde(); render(); } else nieuweVraag(); };
  $('#verder').focus();
}
function adapt(schoon) {
  const i = SUPPORT.indexOf(R.support);
  if (schoon) { R.streak++; const nodig = R.support === 'full' ? 2 : 3; if (i < 2 && R.streak >= nodig) { R.support = SUPPORT[i + 1]; R.streak = 0; return `<div class="fb good">Goed bezig! Bij de volgende vraag krijg je minder hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
  else { R.streak = 0; if (i > 0) { R.support = SUPPORT[i - 1]; return `<div class="fb info">Bij de volgende vraag krijg je weer meer hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
  return '';
}
function bewaarRonde() { const p = PROG[R.level] || {}; p.best = Math.max(p.best || 0, R.goed); if (R.goed >= MASTER) p.mastered = true; PROG[R.level] = p; bewaar('voortgang', PROG); }
function renderResultaat() {
  $('#score').textContent = '';
  $('#left').innerHTML = `<section class="card"><h2>Resultaat</h2>
    <div class="sumgrid"><div><b>${R.goed}</b>goed</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>
    ${R.goed >= MASTER ? `<div class="fb good"><b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.</div>` : `<div class="fb bad"><b>Nog niet gehaald:</b> je hebt ${MASTER} van de ${ROUND_LEN} vragen foutloos nodig. Oefen dit onderdeel nog een keer.</div>`}
    <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${esc(r.t)}</li>`).join('')}</ul>
    <div class="actions"><button class="btn" id="terug">Naar het leerpad</button></div></section>`;
  $('#terug').onclick = () => { R = null; render(); };
}

/* =====================================================================
   UITLEG
   ===================================================================== */
const brug = (diag, ton = 20, pos = 12, mat = 'staal') => { zetScene('vakwerk', false); Object.assign(S, {diag, ton, pos, mat, getallen: true}); };
const WALK = [
  {id: 'br-trekdruk', t: '1. Trek en druk', p: 'Een kracht kan een voorwerp <b>uitrekken</b>: dat heet <b>trek</b>. Denk aan een touw of een kabel. Een kracht kan een voorwerp ook <b>indrukken</b>: dat heet <b>druk</b>. Denk aan een pilaar die een dak draagt. Bij de tuibrug trekken de kabels (blauw) en wordt de pyloon ingedrukt (rood).', doe: () => { zetScene('tui', false); Object.assign(S, {ton: 20, pos: 8, getallen: true}); }},
  {id: 'br-balk', t: '2. Een balk buigt door', p: 'Leg je een last op een plank, dan buigt hij door. De <b>bovenkant</b> wordt korter: druk. De <b>onderkant</b> wordt langer: trek. In het midden zit een laag zonder trek of druk.', doe: () => { zetScene('balk', false); Object.assign(S, {balkMat: 'hout', opKant: false, kg: 100}); }},
  {id: 'br-kant', t: '3. Plat of op zijn kant', p: 'Dezelfde plank op zijn kant buigt veel minder door. Een balk die twee keer zo hoog is, is acht keer zo stijf. Daarom zijn balken in een huis hoog en smal.', doe: () => { zetScene('balk', false); Object.assign(S, {balkMat: 'hout', opKant: true, kg: 100}); }},
  {id: 'br-beton', t: '4. Beton en gewapend beton', p: '<b>Beton</b> kan veel druk aan, maar weinig trek. Een betonnen balk scheurt al snel aan de onderkant. Daarom legt men onderin <b>staven van staal</b>: dat is <b>gewapend beton</b>. Het staal neemt de trek op, het beton de druk.', doe: () => { zetScene('balk', false); Object.assign(S, {balkMat: 'beton', opKant: false, kg: 60}); }},
  {id: 'br-vierkant', t: '5. Een vierkant klapt in', p: 'Maak je een frame van staven met scharnieren in de vorm van een <b>vierkant</b>, dan kan het scheef gaan staan. Geen enkele staaf wordt dan langer of korter. Het frame is niet stevig.', doe: () => brug('----', 10)},
  {id: 'br-driehoek', t: '6. Een driehoek is stevig', p: 'Zet je een schuine staaf in het vierkant, een <b>schoor</b>, dan maak je twee <b>driehoeken</b>. Een driehoek kan niet van vorm veranderen zonder dat een staaf langer of korter wordt. Daarom zie je driehoeken in bruggen, kranen, dakspanten en hoogspanningsmasten.', doe: () => brug(VAKWERKEN.pratt.diag)},
  {id: 'br-vakwerk', t: '7. De vakwerkbrug', p: 'Een vakwerkbrug is een balk van driehoeken. Net als bij de plank wordt de <b>bovenrand</b> ingedrukt en de <b>onderrand</b> uitgerekt. Hoe zwaarder de last, hoe groter alle krachten. Een last in het midden geeft de grootste krachten.', doe: () => brug(VAKWERKEN.pratt.diag, 30, 12)},
  {id: 'br-tui', t: '8. De tuibrug', p: 'Bij een <b>tuibrug</b> hangt het dek aan kabels. Een kabel kan alleen trekken. De kabels hangen aan een hoge <b>pyloon</b>, die wordt ingedrukt. De schuine kabels trekken het dek ook naar de pyloon toe: het dek wordt ingedrukt.', doe: () => { zetScene('tui', false); Object.assign(S, {ton: 30, pos: 4, getallen: true}); }},
  {id: 'br-materiaal', t: '9. Het juiste materiaal', p: 'Kies voor trek een materiaal dat sterk is op trek, zoals <b>staal</b>. Voor druk kun je ook <b>beton</b> of <b>baksteen</b> nemen. <b>Hout</b> is licht, isoleert goed en groeit na, maar is brandbaar. Lange staven op druk kunnen opzij uitbuigen: <b>knikken</b>.', doe: () => brug(VAKWERKEN.pratt.diag, 30, 12, 'hout')},
  {id: 'br-ontwerp', t: '10. Ontwerpen', p: 'Een ontwerper kijkt eerst welke <b>lasten</b> er op een constructie komen. Daaruit volgen de krachten in elk onderdeel. Dan kiest hij een vorm en een materiaal. Hij let op <b>sterkte</b>, <b>dichtheid</b>, <b>prijs</b>, <b>uiterlijk</b>, <b>isolatie</b>, <b>brandbaarheid</b>, <b>duurzaamheid</b> en het <b>milieu</b>. En hij rekent met een ruime veiligheidsmarge.', doe: () => brug(VAKWERKEN.pratt.diag, 20, 12, 'staal')},
];
let W = 0, speelUit = null;
function renderUitleg() {
  const w = WALK[W];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${WALK.length}<span class="wdots">${WALK.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep"><h3>${w.t}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t.replace(/^\d+\. /, ''), laatste: W === WALK.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === WALK.length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">▶ Speel alles af</button></div></section>
    <section class="card"><h2>Trek of druk?</h2><div class="decide trekdruk"><div class="a"><b>Trek</b><br>uitgerekt · kabel, touw, onderrand van een brug</div><div class="b"><b>Druk</b><br>ingedrukt · pilaar, pyloon, bovenrand van een brug</div></div>
    <p class="small">Tip: denk de staaf weg. Gaan de uiteinden uit elkaar? Dan hield de staaf ze bij elkaar: trek. Gaan ze naar elkaar toe? Dan duwde de staaf ze uit elkaar: druk.</p></section>`;
  const ga = i => { clearTimeout(speelUit); W = i; WALK[W].doe(); $('#chipGetal').setAttribute('aria-pressed', String(S.getallen)); caption(WALK[W].t, WALK[W].p.replace(/<[^>]+>/g, '')); renderUitleg(); legenda(); tekenKlik(); teken(); };
  $('#wvor').onclick = () => ga(W - 1); $('#wvol').onclick = () => ga(W + 1);
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => ga(+b.dataset.w));
  $('#wspeel').onclick = () => { ga(0); const door = () => { if (W < WALK.length - 1) speelUit = setTimeout(() => { if (TAB === 'uitleg') { ga(W + 1); door(); } }, 7000); }; door(); };
  UitlegHulp.koppel({gaNaar: id => { const i = WALK.findIndex(x => x.id === id); if (i >= 0) ga(i); }});
  caption(w.t, w.p.replace(/<[^>]+>/g, ''));
}
document.addEventListener('click', e => { if (e.target.closest('.uh-knop')) clearTimeout(speelUit); });   // lezen gaat voor afspelen
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea,nav.tabs')) return;
  if (e.key === 'ArrowRight' && W < WALK.length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click();
});

/* =====================================================================
   START
   ===================================================================== */
let qs = ''; try { qs = (new URLSearchParams(location.search).get('scene') || '').toLowerCase(); } catch (e) {}
zetScene(['vakwerk', 'tui', 'balk'].includes(qs) ? qs : S.scene, false);
const start = (location.hash || '').slice(1);
const vandaan = UitlegHulp.hervat(), terug = WALK.findIndex(x => x.id === vandaan);   // terug van een ander lab
if (terug >= 0) W = terug;
const begin = terug >= 0 ? 'uitleg' : ['oefen', 'vrij', 'uitleg'].includes(start) ? start : 'vrij';
if (begin === 'uitleg') WALK[W].doe();
kiesTab(begin);
requestAnimationFrame(t => { laatste = t; frame(t); });

/* testhaak (alleen lezen en sturen voor browsertests) */
window.Constructielab = {
  toestand: () => ({TAB, scene: S.scene, diag: S.diag, pos: S.pos, stabiel: laatsteRes?.res?.stabiel ?? null, krachten: laatsteRes?.res?.krachten ?? null, balk: laatsteRes?.balk ?? null,
    Q: Q && {level: Q.level, stap: Q.stap, soort: Q.soort, stappen: Q.stappen.map(s => s.antwoord), keuze: Q.stappen.map(s => !!s.keuze)}, R: R && {i: R.i, goed: R.goed, klaar: !!R.klaar}}),
  kiesTab, startRonde, zetScene: s => { zetScene(s, false); render(); }, zetPauze,
};
