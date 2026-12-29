/* Elektromotorlab — schermen, beeld en animatie. De natuurkunde staat in model.js. */
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';
import {
  DC, BL, RICHTING_TEKST, TEGEN, lorentz, stroomZijdeA, dcStap, dcBelastingsproef, warmte, omwPerMin, bldcStap,
  dsStap, dsStroom, nSync, wikkelSpanning, juisteSchakeling, leesGetal, nl, klopt, maakVraag, LEVELS,
} from './model.js';
import { startMeetonderzoek } from '../oefenen/meetonderzoek.js';

/* ---------- hulpjes ---------- */
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'elektromotorlab';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) {} };
const meetblad = lees('onderzoek', {});
const RUSTIG = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } })();
// Korte route voor NaSk (?route=nask, via de natuurkundetegel): alleen de gelijkstroommotor.
const NASK = (() => { try { return new URLSearchParams(location.search).get('route') === 'nask'; } catch (e) { return false; } })();
const NIVEAUS = NASK ? LEVELS.filter(l => [2, 3, 4].includes(l.id)) : LEVELS;
const ROUTEREGEL = NASK ? '<p class="small">Dit is de korte route voor NaSk, over de gelijkstroommotor. In <a href="index.html">het hele onderdeel</a> vind je ook de borstelloze motor en de draaistroommotor.</p>' : '';
if (NASK) { document.body.classList.add('route-nask'); $('.logo small').textContent = 'de gelijkstroommotor'; }
const TRAAG = 40;                                   // het beeld draait 40 keer vertraagd
const VAK = (getComputedStyle(document.body).getPropertyValue('--vak') || '#c2410c').trim() || '#c2410c';
const KLEUR = {N: '#c0392b', Z: '#2f7d4a', koper: '#b45309', koperLicht: '#f3c48b', lijn: '#94a3b8', inkt: '#16233b', grijs: '#64748b', ijzer: '#cbd5e1', goed: '#17703f', fout: '#b3261e'};
const PI = Math.PI, TAU = 2 * PI;
const px = (cx, r, a) => cx + r * Math.cos(a);
const py = (cy, r, a) => cy - r * Math.sin(a);      // y in het beeld wijst omlaag

/* =====================================================================
   TOESTAND VAN DE MOTOREN
   ===================================================================== */
const B = {
  soort: ['dc', 'bl', 'ds'].includes(lees('motor', 'dc')) ? lees('motor', 'dc') : 'dc',
  veld: lees('veld', true), kracht: lees('kracht', true),
  scene: 'motor',              // 'motor' of 'regel' (losse draad voor de rechterhandregel)
  regel: null,                 // {B, I, F, toonF}
  bevroren: false,             // motor stil in een opgave
  toonKrachten: true,
};
const DCS = {a: 0.5, w: 0, I: 0, T: 20, Igem: 0, wgem: 0};
const DCP = {U: 6, pol: 1, mag: 1, last: 0, commutator: true, contact: 1, open: false, vast: false};
const BLS = {a: 0, w: 0, I: 0, T: 20, Igem: 0, wgem: 0, veld: 0, veldVast: 0};
const BLP = {U: 6, dir: 1, last: 0, elektronica: true, sensorDefect: false, open: false};
const DSS = {w: 0, slip: 1, veldhoek: PI / 2, fase: 0, rotorhoek: 0, T: 20, Irel: 0};
const DSP = {aan: true, dir: 1, fasen: 3, schakeling: 'ster', plaat: [230, 400], net: 400, last: 0.6};
let storing = null, vonk = 0, borstelKlok = 0, sensorKlok = 0;
let gepauzeerd = RUSTIG, laatste = performance.now();

function dsU() { return wikkelSpanning(DSP.net, DSP.schakeling) / DSP.plaat[0]; }
function dsLijnstromen() {
  if (!DSP.aan) return [0, 0, 0];
  const I = dsStroom(DSS.slip, dsU()) * 4.6;                         // motor van 2,2 kW: 4,6 A nominaal
  if (DSP.fasen === 3) return [I, I, I];
  const f = 0.87 + (1.73 - 0.87) * Math.min(1, Math.max(0, 1 - DSS.slip));
  return [I * f, I * f, 0];
}

/* =====================================================================
   ANIMATIE
   ===================================================================== */
function stap(dtw) {
  const dtr = dtw / TRAAG;
  if (B.scene !== 'motor' || B.bevroren) return;
  if (B.soort === 'dc') {
    if (storing === 'borstels') { borstelKlok -= dtw; if (borstelKlok <= 0) { DCP.contact = Math.random() < 0.35 ? 0 : 1; borstelKlok = 0.04 + Math.random() * 0.12; if (!DCP.contact) vonk = 0.12; } }
    const n = Math.max(1, Math.ceil(dtr / 2.5e-5)), h = dtr / n;
    for (let i = 0; i < n; i++) dcStap(DCS, DCP, h);
    warmte(DCS, DC.R, dtw);
    const k = Math.min(1, dtw * 3); DCS.Igem += (DCS.I - DCS.Igem) * k; DCS.wgem += (DCS.w - DCS.wgem) * k;
  } else if (B.soort === 'bl') {
    if (BLP.sensorDefect) { sensorKlok -= dtw; if (sensorKlok <= 0) { BLS.veldVast = Math.floor(Math.random() * 6) * PI / 3; sensorKlok = 0.12 + Math.random() * 0.2; } }
    const n = Math.max(1, Math.ceil(dtr / 2.5e-5)), h = dtr / n;
    for (let i = 0; i < n; i++) bldcStap(BLS, BLP, h);
    warmte(BLS, BL.R, dtw);
    const k = Math.min(1, dtw * 3); BLS.Igem += (BLS.I - BLS.Igem) * k; BLS.wgem += (BLS.w - BLS.wgem) * k;
  } else {
    const n = Math.max(1, Math.ceil(dtr / 1e-4)), h = dtr / n;
    const u = DSP.aan ? dsU() : 0;
    for (let i = 0; i < n; i++) dsStap(DSS, {dir: DSP.dir, fasen: DSP.fasen, u, last: DSP.last}, h);
    if (!DSP.aan) DSS.slip = 1 - DSS.w * DSP.dir;
    const wv = TAU * 50 * dtr;
    if (DSP.aan) DSS.fase += wv;
    DSS.rotorhoek += DSS.w * wv;
    const I = dsLijnstromen(), Irel = Math.max(...I) / 4.6;
    DSS.Irel = Irel;
    DSS.Iwarm = (DSS.Iwarm ?? 0) + (Irel - (DSS.Iwarm ?? 0)) * Math.min(1, dtw / 2);
    DSS.T += (20 + 50 * DSS.Iwarm * DSS.Iwarm - DSS.T) / 10 * dtw;
  }
  if (vonk > 0) vonk -= dtw;
}
function frame(nu) {
  const dtw = Math.min(64, nu - laatste) / 1000; laatste = nu;
  if (!gepauzeerd && !document.hidden) {
    // De meters in het beeld en de tabel Meetwaarden lopen gelijk: allebei hoogstens 4 keer per seconde nieuw.
    const vers = performance.now() - meterKlok >= 250;
    houdMeters = !vers;
    stap(dtw); teken();
    houdMeters = false;
    if (vers) werkMetersBij(true);
  }
  requestAnimationFrame(frame);
}

/* =====================================================================
   HET BEELD
   ===================================================================== */
const SVG = $('#beeld');
const CX = 320, CY = 190;

function pijl(x1, y1, x2, y2, kleur, dik = 4, kop = 12) {
  const a = Math.atan2(y2 - y1, x2 - x1), l = Math.hypot(x2 - x1, y2 - y1);
  if (l < 2) return '';
  const xb = x2 - kop * Math.cos(a), yb = y2 - kop * Math.sin(a);
  return `<line x1="${x1}" y1="${y1}" x2="${xb}" y2="${yb}" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round"/>
    <path d="M${x2} ${y2} L${xb - kop * .55 * Math.sin(a)} ${yb + kop * .55 * Math.cos(a)} L${xb + kop * .55 * Math.sin(a)} ${yb - kop * .55 * Math.cos(a)} Z" fill="${kleur}"/>`;
}
function stroomteken(x, y, r, s) {   // s: +1 ⊙, −1 ⊗, 0 niets
  let t = `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${KLEUR.koper}" stroke-width="4"/>`;
  if (s > 0) t += `<circle cx="${x}" cy="${y}" r="${r * .28}" fill="${KLEUR.inkt}"/>`;
  if (s < 0) { const d = r * .5; t += `<path d="M${x - d} ${y - d}L${x + d} ${y + d}M${x + d} ${y - d}L${x - d} ${y + d}" stroke="${KLEUR.inkt}" stroke-width="3.5" stroke-linecap="round"/>`; }
  return t;
}
function magneet(x, y, w, h, pool, tekst = pool) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${KLEUR[pool]}"/><text x="${x + w / 2}" y="${y + h / 2 + 15}" font-size="44" font-weight="700" text-anchor="middle" fill="#fff">${tekst}</text>`;
}
function draaipijl(cx, cy, r, w) {
  if (Math.abs(w) < 1e-3) return '';
  const tegen = w > 0, a0 = tegen ? PI * .15 : PI * .85, a1 = tegen ? PI * .55 : PI * .45;
  const x0 = px(cx, r, a0), y0 = py(cy, r, a0), x1 = px(cx, r, a1), y1 = py(cy, r, a1);
  const kop = 12, ra = a1 + (tegen ? PI / 2 : -PI / 2);
  const tx = Math.cos(ra), ty = -Math.sin(ra);
  return `<path d="M${x0} ${y0} A${r} ${r} 0 0 ${tegen ? 0 : 1} ${x1} ${y1}" fill="none" stroke="${KLEUR.grijs}" stroke-width="3"/>
    <path d="M${x1 + tx * kop} ${y1 + ty * kop} L${x1 - ty * 7} ${y1 + tx * 7} L${x1 + ty * 7} ${y1 - tx * 7} Z" fill="${KLEUR.grijs}"/>`;
}
function titel(t) { return `<text x="20" y="28" font-size="18" font-weight="700" fill="${KLEUR.inkt}">${t}</text>`; }

/* ---------- gelijkstroommotor ---------- */
function tekenDC(st = DCS, pr = DCP, opties = {}) {
  const {krachten = B.kracht && B.toonKrachten, meters = true} = opties;
  const links = pr.mag > 0 ? 'N' : 'Z', rechts = pr.mag > 0 ? 'Z' : 'N';
  let s = titel(`Gelijkstroommotor, van voren gezien${B.bevroren ? '' : ` · ${TRAAG}× vertraagd`}`);
  s += magneet(24, 50, 110, 280, links) + magneet(506, 50, 110, 280, rechts);
  if (B.veld) for (let y = 78; y <= 302; y += 44) {
    s += `<line x1="140" y1="${y}" x2="500" y2="${y}" stroke="${KLEUR.lijn}" stroke-width="1.5" stroke-dasharray="6 5"/>`;
    const xm = 170, d = pr.mag > 0 ? 1 : -1;
    s += `<path d="M${xm + 8 * d} ${y} L${xm - 6 * d} ${y - 6} L${xm - 6 * d} ${y + 6} Z" fill="${KLEUR.lijn}"/>`;
  }
  const r = 100, a = st.a;
  const xA = px(CX, r, a), yA = py(CY, r, a), xB = px(CX, r, a + PI), yB = py(CY, r, a + PI);
  const geenStroom = Math.abs(st.I) < 0.02 && !opties.forceerStroom;
  const sA = geenStroom ? 0 : stroomZijdeA(a, pr.pol, pr.commutator) * Math.sign(st.I || 1);
  s += `<circle cx="${CX}" cy="${CY}" r="${r}" fill="none" stroke="${KLEUR.ijzer}" stroke-width="1.5" stroke-dasharray="3 6"/>`;
  s += `<line x1="${xA}" y1="${yA}" x2="${xB}" y2="${yB}" stroke="${KLEUR.koper}" stroke-width="7" stroke-linecap="round" opacity=".55"/>`;
  s += `<circle cx="${CX}" cy="${CY}" r="9" fill="${KLEUR.inkt}"/>`;
  s += stroomteken(xA, yA, 18, sA) + stroomteken(xB, yB, 18, -sA);
  s += `<text x="${xA + 22}" y="${yA - 16}" font-size="18" font-weight="700" fill="${KLEUR.koper}">A</text><text x="${xB + 22}" y="${yB - 16}" font-size="18" font-weight="700" fill="${KLEUR.koper}">B</text>`;
  if (krachten && sA !== 0) {
    const L = Math.min(80, 25 + Math.abs(st.I) / 3 * 55);
    for (const [x, y, sz] of [[xA, yA, sA], [xB, yB, -sA]]) {
      const dir = sz * pr.mag;               // +1 omhoog in het model
      s += pijl(x, y - dir * 20, x, y - dir * (20 + L), VAK, 5);
      s += `<text x="${x - 30}" y="${y - dir * (20 + L / 2) + 6}" font-size="20" font-weight="700" fill="${VAK}">F</text>`;
    }
  }
  if (!B.bevroren) s += draaipijl(CX, CY, 140, st.wgem ?? st.w);
  if (!B.bevroren && Math.abs(st.w) < 1e-6 && pr.U > 0 && !pr.vast && !pr.open && Math.abs(Math.cos(a)) < 0.12)
    s += `<text x="${CX}" y="${CY + 150}" font-size="18" font-weight="700" text-anchor="middle" fill="${KLEUR.fout}">Dode punt: de krachten draaien niet</text>`;
  if (pr.vast) s += `<text x="${CX}" y="${CY + 150}" font-size="18" font-weight="700" text-anchor="middle" fill="${KLEUR.fout}">De as zit vast</text>`;
  // inzet: commutator en borstels
  s += `<g transform="translate(0,0)">${commutatorInzet(st, pr)}</g>`;
  if (meters) s += meterInzet([
    ['U', `${nl(pr.U, 1)} V`],
    ['I', `${nl(Math.abs(st.Igem ?? st.I), 2)} A`],
    ['toerental', `${Math.round(omwPerMin(st.wgem ?? st.w))} omw/min`],
    ['temperatuur', `${Math.round(st.T)} °C`, st.T > 100],
  ]);
  return s;
}
function commutatorInzet(st, pr) {
  const cx = 110, cy = 455, r = 30;
  let s = `<rect x="14" y="368" width="300" height="160" rx="12" fill="#f8fafc" stroke="${KLEUR.ijzer}"/>
    <text x="28" y="392" font-size="16" font-weight="700" fill="${KLEUR.grijs}">commutator en borstels</text>`;
  const a = st.a, gat = 0.16;
  const boog = (m, kleur) => {
    const a0 = m - PI / 2 + gat, a1 = m + PI / 2 - gat;
    return `<path d="M${px(cx, r, a0)} ${py(cy, r, a0)} A${r} ${r} 0 0 0 ${px(cx, r, a1)} ${py(cy, r, a1)}" fill="none" stroke="${kleur}" stroke-width="12"/>`;
  };
  if (pr.commutator) s += boog(a, KLEUR.koper) + boog(a + PI, '#92400e');
  else s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${KLEUR.koper}" stroke-width="12"/><text x="${cx}" y="${cy + 58}" font-size="14" text-anchor="middle" fill="${KLEUR.grijs}">sleepringen: geen omkering</text>`;
  const plusRechts = pr.pol > 0;
  s += `<rect x="${cx + r + 4}" y="${cy - 9}" width="22" height="18" rx="3" fill="${KLEUR.inkt}"/><rect x="${cx - r - 26}" y="${cy - 9}" width="22" height="18" rx="3" fill="${KLEUR.inkt}"/>`;
  // draden naar de batterij
  const bx = 250;
  s += `<path d="M${cx + r + 26} ${cy} H${bx} V${cy - 26}" fill="none" stroke="${KLEUR.inkt}" stroke-width="2.5"/><path d="M${cx - r - 26} ${cy} H${cx - r - 40} V505 H${bx} V${cy + 26}" fill="none" stroke="${KLEUR.inkt}" stroke-width="2.5"/>`;
  // batterij: lange streep = plus
  const yPlus = plusRechts ? cy - 6 : cy + 6, yMin = plusRechts ? cy + 6 : cy - 6;
  s += `<line x1="${bx - 20}" y1="${yPlus}" x2="${bx + 20}" y2="${yPlus}" stroke="${KLEUR.inkt}" stroke-width="3"/><line x1="${bx - 10}" y1="${yMin}" x2="${bx + 10}" y2="${yMin}" stroke="${KLEUR.inkt}" stroke-width="6"/>`;
  s += `<line x1="${bx}" y1="${cy - 26}" x2="${bx}" y2="${yPlus - (plusRechts ? 0 : 0)}" stroke="${KLEUR.inkt}" stroke-width="2.5"/><line x1="${bx}" y1="${cy + 26}" x2="${bx}" y2="${yMin}" stroke="${KLEUR.inkt}" stroke-width="2.5"/>`;
  s += `<text x="${bx + 26}" y="${yPlus + 6}" font-size="20" font-weight="700" fill="${KLEUR.inkt}">+</text><text x="${bx + 26}" y="${yMin + 7}" font-size="20" font-weight="700" fill="${KLEUR.inkt}">−</text>`;
  s += `<text x="${cx + r + 15}" y="${cy - 16}" font-size="17" font-weight="700" text-anchor="middle" fill="${KLEUR.inkt}">${plusRechts ? '+' : '−'}</text><text x="${cx - r - 15}" y="${cy - 16}" font-size="17" font-weight="700" text-anchor="middle" fill="${KLEUR.inkt}">${plusRechts ? '−' : '+'}</text>`;
  if (vonk > 0) for (let i = 0; i < 5; i++) { const h = i * 1.25; s += `<line x1="${cx + r + 2}" y1="${cy}" x2="${cx + r + 2 + 16 * Math.cos(h)}" y2="${cy - 16 * Math.sin(h) - 4}" stroke="#eab308" stroke-width="3"/>`; }
  return s;
}
// Tijdens het afspelen houdt het beeld de meterstanden vast tot de tabel ook ververst (zie frame).
let houdMeters = false;
const meterGeheugen = new Map();
function meterInzet(rijen, titelTekst = 'meters') {
  const sleutel = titelTekst + '|' + rijen.map(r => r[0]).join('|');
  if (houdMeters && meterGeheugen.has(sleutel)) rijen = meterGeheugen.get(sleutel);
  else meterGeheugen.set(sleutel, rijen);
  let s = `<rect x="330" y="368" width="296" height="160" rx="12" fill="#f8fafc" stroke="${KLEUR.ijzer}"/><text x="344" y="392" font-size="16" font-weight="700" fill="${KLEUR.grijs}">${titelTekst}</text>`;
  rijen.forEach(([k, v, alarm], i) => {
    const y = 422 + i * 30;
    s += `<text x="344" y="${y}" font-size="18" fill="${KLEUR.grijs}">${k}</text><text x="612" y="${y}" font-size="20" font-weight="700" text-anchor="end" fill="${alarm ? KLEUR.fout : KLEUR.inkt}">${v}${alarm ? ' !' : ''}</text>`;
  });
  return s;
}

/* ---------- borstelloze motor ---------- */
function stator(polen, opties = {}) {
  // polen: [{hoek, pool:'N'|'Z'|null, sterkte 0..1, label}]
  let s = `<circle cx="${CX}" cy="${CY}" r="160" fill="none" stroke="${KLEUR.ijzer}" stroke-width="22"/>`;
  for (const p of polen) {
    const a = p.hoek, w = 17;
    const x1 = px(CX, 150, a), y1 = py(CY, 150, a), x2 = px(CX, 96, a), y2 = py(CY, 96, a);
    const nx = -Math.sin(a) * w, ny = -Math.cos(a) * w;
    const kleur = p.pool ? KLEUR[p.pool] : '#94a3b8', op = p.pool ? 0.35 + 0.65 * (p.sterkte ?? 1) : 1;
    s += `<path d="M${x1 + nx} ${y1 + ny} L${x2 + nx} ${y2 + ny} L${x2 - nx} ${y2 - ny} L${x1 - nx} ${y1 - ny} Z" fill="${kleur}" fill-opacity="${op}" stroke="#475569" stroke-width="1.5"/>`;
    for (let k = 0; k < 4; k++) { const rr = 108 + k * 10; s += `<line x1="${px(CX, rr, a) + nx * 1.35}" y1="${py(CY, rr, a) + ny * 1.35}" x2="${px(CX, rr, a) - nx * 1.35}" y2="${py(CY, rr, a) - ny * 1.35}" stroke="${KLEUR.koper}" stroke-width="5" stroke-linecap="round" opacity=".8"/>`; }
    if (p.pool) s += `<text x="${px(CX, 82, a)}" y="${py(CY, 82, a) + 7}" font-size="20" font-weight="700" text-anchor="middle" fill="${KLEUR[p.pool]}">${p.pool}</text>`;
    if (p.label) s += `<text x="${px(CX, 185, a)}" y="${py(CY, 185, a) + 6}" font-size="16" font-weight="700" text-anchor="middle" fill="${KLEUR.grijs}">${p.label}</text>`;
  }
  return s;
}
const SCHAAL = `transform="translate(${CX},205) scale(0.8) translate(${-CX},${-CY})"`;
function tekenBL() {
  let s = titel(`Borstelloze motor, van voren gezien · ${TRAAG}× vertraagd`) + `<g ${SCHAAL}>`;
  const veld = BLP.sensorDefect ? BLS.veldVast : BLS.veld;
  const ks = ((Math.round(veld / (PI / 3)) % 6) + 6) % 6, kn = (ks + 3) % 6;
  const aan = !BLP.open && Math.abs(BLS.I) > 0.01;
  s += stator([0, 1, 2, 3, 4, 5].map(k => ({hoek: k * PI / 3, pool: aan && k === ks ? 'Z' : aan && k === kn ? 'N' : null, label: 'UVWUVW'[k]})));
  // rotor: magneet, noordpool in richting a
  const a = BLS.a, r = 66;
  const x0 = px(CX, r, a + PI / 2), y0 = py(CY, r, a + PI / 2), x1 = px(CX, r, a - PI / 2), y1 = py(CY, r, a - PI / 2);
  s += `<path d="M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z" fill="${KLEUR.N}"/>`;
  s += `<path d="M${x1} ${y1} A${r} ${r} 0 0 1 ${x0} ${y0} Z" fill="${KLEUR.Z}"/>`;
  s += `<text x="${px(CX, 38, a)}" y="${py(CY, 38, a) + 9}" font-size="26" font-weight="700" text-anchor="middle" fill="#fff">N</text><text x="${px(CX, 38, a + PI)}" y="${py(CY, 38, a + PI) + 9}" font-size="26" font-weight="700" text-anchor="middle" fill="#fff">Z</text>`;
  s += `<circle cx="${CX}" cy="${CY}" r="7" fill="${KLEUR.inkt}"/>`;
  if (B.veld && aan) s += pijl(px(CX, 60, veld + PI), py(CY, 60, veld + PI), px(CX, 60, veld), py(CY, 60, veld), VAK, 4, 14) + `<text x="${px(CX, 76, veld + .35)}" y="${py(CY, 76, veld + .35) + 6}" font-size="17" font-weight="700" text-anchor="middle" fill="${VAK}">B</text>`;
  s += `<rect x="${CX - 26}" y="${CY + 178}" width="52" height="16" rx="3" fill="${KLEUR.inkt}"/><text x="${CX + 34}" y="${CY + 192}" font-size="15" fill="${KLEUR.grijs}">sensor</text>`;
  s += draaipijl(CX, CY, 205, BLS.wgem) + '</g>';
  // inzet elektronica
  s += `<rect x="14" y="368" width="300" height="160" rx="12" fill="#f8fafc" stroke="${KLEUR.ijzer}"/><text x="28" y="392" font-size="16" font-weight="700" fill="${KLEUR.grijs}">elektronica: welk spoelpaar staat aan?</text>`;
  ['U', 'V', 'W'].forEach((f, i) => {
    const on = aan && ks % 3 === i, teken = ks < 3 ? 'stroom +' : 'stroom −';
    s += `<rect x="${30 + i * 94}" y="410" width="82" height="56" rx="10" fill="${on ? VAK : '#fff'}" stroke="${on ? VAK : KLEUR.ijzer}" stroke-width="2"/><text x="${71 + i * 94}" y="436" font-size="20" font-weight="700" text-anchor="middle" fill="${on ? '#fff' : KLEUR.grijs}">${f}</text><text x="${71 + i * 94}" y="457" font-size="14" text-anchor="middle" fill="${on ? '#fff' : KLEUR.grijs}">${on ? teken : 'uit'}</text>`;
  });
  s += `<text x="28" y="502" font-size="15" fill="${KLEUR.grijs}">${BLP.sensorDefect ? 'sensor defect: de elektronica gokt' : BLP.elektronica ? 'zet het paar 90° vóór de rotor aan' : 'elektronica uit: één paar vast aan'}</text>`;
  s += meterInzet([['U', `${nl(BLP.U, 1)} V`], ['I', `${nl(Math.abs(BLS.Igem), 2)} A`], ['toerental', `${Math.round(omwPerMin(BLS.wgem))} omw/min`], ['temperatuur', `${Math.round(BLS.T)} °C`, BLS.T > 100]]);
  return s;
}

/* ---------- draaistroommotor ---------- */
const FASE_AS = [PI / 2, PI / 2 + 2 * PI / 3, PI / 2 + 4 * PI / 3];      // L1, L2, L3
function faseStromen() {
  if (!DSP.aan) return [0, 0, 0];
  const t = DSS.fase;
  let i = [Math.cos(t), Math.cos(t - 2 * PI / 3), Math.cos(t - 4 * PI / 3)];
  if (DSP.dir < 0) i = [i[0], i[2], i[1]];                           // twee fasen omgewisseld
  if (DSP.fasen === 2) i = [Math.cos(t), -Math.cos(t), 0];             // L3 weg: wisselveld
  return i;
}
/* Het draaiveld haalt de rotor in (slip) en wekt stroom op in de staven: e = v × B. De kracht F = I × B wijst met het veld mee.
   Zonder slip is er geen stroom en geen kracht. De pijllengte is kwalitatief (wortel van de slip), zodat ook kleine slip zichtbaar is. */
function staafKrachten(bx, by) {
  let s = '';
  const voor = DSP.dir * DSS.slip, sterk = Math.min(1, Math.sqrt(Math.abs(voor)) * 2.2);
  if (Math.abs(voor) < 0.003) return s;
  for (let k = 0; k < 14; k++) {
    const a = DSS.rotorhoek + k * TAU / 14, bn = bx * Math.cos(a) + by * Math.sin(a), I = voor * bn;
    if (Math.abs(bn) < 0.45) continue;
    const x = px(CX, 58, a), y = py(CY, 58, a);
    const L = 34 * sterk * bn * bn, naar = a + Math.sign(voor) * PI / 2;
    if (L > 5) s += pijl(px(x, 7, naar), py(y, 7, naar), px(x, 7 + L, naar), py(y, 7 + L, naar), '#1d4f9e', 3, 8);
    s += `<circle cx="${x}" cy="${y}" r="6.5" fill="#fff" stroke="${KLEUR.koper}" stroke-width="2"/>` + (I > 0
      ? `<circle cx="${x}" cy="${y}" r="2.4" fill="#7c2d12"/>` : `<path d="M${x - 3} ${y - 3}l6 6m0 -6l-6 6" stroke="#7c2d12" stroke-width="2"/>`);
  }
  return s;
}
function tekenDS() {
  let s = titel(`Draaistroommotor, van voren gezien · ${TRAAG}× vertraagd`) + `<g ${SCHAAL}>`;
  const i = faseStromen();
  const polen = [];
  FASE_AS.forEach((as, k) => {
    const sterk = Math.abs(i[k]) * (DSP.aan ? Math.min(1.4, dsU()) : 0);
    polen.push({hoek: as, pool: sterk > .05 ? (i[k] > 0 ? 'N' : 'Z') : null, sterkte: Math.min(1, sterk), label: `L${k + 1}`});
    polen.push({hoek: as + PI, pool: sterk > .05 ? (i[k] > 0 ? 'Z' : 'N') : null, sterkte: Math.min(1, sterk), label: `L${k + 1}`});
  });
  s += stator(polen);
  // kooianker
  s += `<circle cx="${CX}" cy="${CY}" r="70" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>`;
  for (let k = 0; k < 14; k++) { const a = DSS.rotorhoek + k * TAU / 14; s += `<circle cx="${px(CX, 58, a)}" cy="${py(CY, 58, a)}" r="6" fill="#a8a29e" stroke="#57534e"/>`; }
  s += `<line x1="${px(CX, 40, DSS.rotorhoek)}" y1="${py(CY, 40, DSS.rotorhoek)}" x2="${px(CX, 40, DSS.rotorhoek + PI)}" y2="${py(CY, 40, DSS.rotorhoek + PI)}" stroke="#57534e" stroke-width="4"/>`;
  s += `<circle cx="${CX}" cy="${CY}" r="9" fill="${KLEUR.inkt}"/>`;
  // resulterend veld: van de N-polen naar de S-polen = tegengesteld aan de as met positieve stroom
  let bx = 0, by = 0; FASE_AS.forEach((as, k) => { bx -= i[k] * Math.cos(as); by -= i[k] * Math.sin(as); });
  const bl = Math.hypot(bx, by);
  if (B.veld && DSP.aan && bl > 0.05) { const a = Math.atan2(by, bx), L = 52 * Math.min(1.6, bl / 1.5); s += pijl(px(CX, -L, a), py(CY, -L, a), px(CX, L, a), py(CY, L, a), VAK, 5, 15); }
  if (DSP.aan && DSP.fasen === 3) s += staafKrachten(bx / 1.5, by / 1.5);
  s += draaipijl(CX, CY, 205, DSS.w) + '</g>';
  // inzet: fasen en klemmenbord
  s += `<rect x="14" y="368" width="300" height="160" rx="12" fill="#f8fafc" stroke="${KLEUR.ijzer}"/><text x="28" y="392" font-size="16" font-weight="700" fill="${KLEUR.grijs}">stroom in L1, L2, L3</text>`;
  const gx0 = 28, gx1 = 168, gy = 455, gh = 40;
  ['#c0392b', '#15803d', '#2563eb'].forEach((kl, k) => {
    let d = '';
    for (let x = 0; x <= 60; x++) {
      const t = DSS.fase - TAU + x / 60 * TAU;
      let v = [Math.cos(t), Math.cos(t - 2 * PI / 3), Math.cos(t - 4 * PI / 3)];
      if (DSP.dir < 0) v = [v[0], v[2], v[1]];
      if (DSP.fasen === 2) v = [Math.cos(t), -Math.cos(t), 0];
      if (!DSP.aan) v = [0, 0, 0];
      d += `${x ? 'L' : 'M'}${gx0 + (gx1 - gx0) * x / 60} ${gy - gh * v[k]}`;
    }
    s += `<path d="${d}" fill="none" stroke="${kl}" stroke-width="2.5"/><text x="${gx1 + 4}" y="${gy - gh * (DSP.aan ? [Math.cos(DSS.fase), DSP.fasen === 2 ? -Math.cos(DSS.fase) : Math.cos(DSS.fase - (DSP.dir < 0 ? 4 : 2) * PI / 3), DSP.fasen === 2 ? 0 : Math.cos(DSS.fase - (DSP.dir < 0 ? 2 : 4) * PI / 3)][k] : 0) + 5}" font-size="13" font-weight="700" fill="${kl}">L${k + 1}</text>`;
  });
  s += `<line x1="${gx0}" y1="${gy}" x2="${gx1}" y2="${gy}" stroke="${KLEUR.ijzer}"/>`;
  s += klemmenbord(206, 404);
  const I = dsLijnstromen();
  s += meterInzet([
    ['draaiveld', DSP.fasen === 3 && DSP.aan ? `${nSync()} omw/min` : 'staat stil'],
    ['rotor', `${Math.round(Math.abs(DSS.w) * nSync())} omw/min`],
    ['I per lijn', I.every(x => Math.abs(x - I[0]) < 0.05) ? `${nl(I[0], 1)} A` : I.map(x => nl(x, 1)).join(' · ') + ' A', DSS.Irel > 1.3],
    ['temperatuur', `${Math.round(DSS.T)} °C`, DSS.T > 100],
  ]);
  return s;
}
function klemmenbord(x, y) {
  const dx = 30, boven = ['U1', 'V1', 'W1'], onder = ['W2', 'U2', 'V2'];
  let s = `<text x="${x}" y="${y - 6}" font-size="13" font-weight="700" fill="${KLEUR.grijs}">${DSP.schakeling === 'ster' ? 'ster (Y)' : 'driehoek (Δ)'}</text>`;
  s += `<rect x="${x - 6}" y="${y}" width="${2 * dx + 22}" height="104" rx="6" fill="#fff" stroke="${KLEUR.ijzer}"/>`;
  const p = (k, rij) => [x + 5 + k * dx, y + (rij ? 74 : 30)];
  if (DSP.schakeling === 'ster') s += `<rect x="${p(0, 1)[0] - 6}" y="${p(0, 1)[1] - 5}" width="${2 * dx + 12}" height="10" rx="3" fill="${KLEUR.koper}"/>`;
  else for (let k = 0; k < 3; k++) s += `<rect x="${p(k, 0)[0] - 5}" y="${p(k, 0)[1] - 6}" width="10" height="${74 - 30 + 12}" rx="3" fill="${KLEUR.koper}"/>`;
  boven.forEach((t, k) => { const [cx, cy] = p(k, 0); s += `<circle cx="${cx}" cy="${cy}" r="6" fill="#475569"/><text x="${cx}" y="${cy - 10}" font-size="11" text-anchor="middle" fill="${KLEUR.inkt}">${t}</text>`; });
  onder.forEach((t, k) => { const [cx, cy] = p(k, 1); s += `<circle cx="${cx}" cy="${cy}" r="6" fill="#475569"/><text x="${cx}" y="${cy + 20}" font-size="11" text-anchor="middle" fill="${KLEUR.inkt}">${t}</text>`; });
  return s;
}

/* ---------- losse draad: rechterhandregel ---------- */
function tekenRegel(R) {
  let s = titel('Stroomdraad in een magneetveld');
  const cx = 320, cy = 220;
  const pos = {rechts: [[24, 70, 110, 300, 'N'], [506, 70, 110, 300, 'Z']], links: [[24, 70, 110, 300, 'Z'], [506, 70, 110, 300, 'N']],
    omhoog: [[120, 400, 400, 80, 'N'], [120, 34, 400, 80, 'Z']], omlaag: [[120, 400, 400, 80, 'Z'], [120, 34, 400, 80, 'N']]};
  if (pos[R.B]) {
    for (const [x, y, w, h, p] of pos[R.B]) s += magneet(x, y, w, h, p);
    const hor = R.B === 'rechts' || R.B === 'links', d = R.B === 'rechts' || R.B === 'omlaag' ? 1 : -1;
    for (let k = -2; k <= 2; k++) {
      if (hor) { const y = cy + k * 50; s += `<line x1="140" y1="${y}" x2="500" y2="${y}" stroke="${KLEUR.lijn}" stroke-width="1.5" stroke-dasharray="6 5"/><path d="M${170 + 8 * d} ${y} L${170 - 6 * d} ${y - 6} L${170 - 6 * d} ${y + 6} Z" fill="${KLEUR.lijn}"/>`; }
      else { const x = cx + k * 70; s += `<line x1="${x}" y1="120" x2="${x}" y2="394" stroke="${KLEUR.lijn}" stroke-width="1.5" stroke-dasharray="6 5"/><path d="M${x} ${150 + 8 * d} L${x - 6} ${150 - 6 * d} L${x + 6} ${150 - 6 * d} Z" fill="${KLEUR.lijn}"/>`; }
    }
  } else {
    s += `<rect x="60" y="60" width="520" height="330" rx="14" fill="#f1f5f9"/>`;
    for (let x = 100; x <= 540; x += 55) for (let y = 95; y <= 370; y += 55) {
      if (Math.hypot(x - cx, y - cy) < 60 || Math.hypot(x - cx - 90, y - cy + 70) < 45) continue;
      s += R.B === 'uit' ? `<circle cx="${x}" cy="${y}" r="4" fill="${KLEUR.grijs}"/>` : `<path d="M${x - 6} ${y - 6}L${x + 6} ${y + 6}M${x + 6} ${y - 6}L${x - 6} ${y + 6}" stroke="${KLEUR.grijs}" stroke-width="2.5"/>`;
    }
    s += `<text x="80" y="420" font-size="17" fill="${KLEUR.grijs}">${R.B === 'uit' ? '· = veld komt uit het scherm (N achter het scherm)' : '× = veld gaat het scherm in (N vóór het scherm)'}</text>`;
  }
  s += `<text x="${pos[R.B] ? 560 : 520}" y="${pos[R.B] ? 360 : 84}" font-size="22" font-weight="700" fill="${KLEUR.grijs}">B</text>`;
  // de draad
  const v = {rechts: [1, 0], links: [-1, 0], omhoog: [0, -1], omlaag: [0, 1]};
  if (v[R.I]) {
    const [ux, uy] = v[R.I];
    s += `<line x1="${cx - ux * 150 - uy * 0}" y1="${cy - uy * 150}" x2="${cx + ux * 150}" y2="${cy + uy * 150}" stroke="${KLEUR.koper}" stroke-width="12" stroke-linecap="round"/>`;
    s += pijl(cx + ux * 40 + uy * 26, cy + uy * 40 - ux * 26 * 0 + (ux ? 26 : 0), cx + ux * 110 + uy * 26, cy + uy * 110 + (ux ? 26 : 0), KLEUR.inkt, 3.5, 12);
    s += `<text x="${cx + ux * 75 + (uy ? 40 : 0)}" y="${cy + uy * 75 + (ux ? 58 : 6)}" font-size="22" font-weight="700" fill="${KLEUR.inkt}">I</text>`;
  } else {
    s += stroomteken(cx, cy, 30, R.I === 'uit' ? 1 : -1) + `<text x="${cx + 38}" y="${cy + 46}" font-size="22" font-weight="700" fill="${KLEUR.inkt}">I</text>`;
  }
  // de kracht
  const fv = {rechts: [1, 0], links: [-1, 0], omhoog: [0, -1], omlaag: [0, 1]};
  if (R.toonF && R.F) {
    if (fv[R.F]) { const [ux, uy] = fv[R.F]; s += pijl(cx + ux * 36, cy + uy * 36, cx + ux * 140, cy + uy * 140, VAK, 7, 18) + `<text x="${cx + ux * 100 + (uy ? 22 : 0)}" y="${cy + uy * 100 + (ux ? -18 : 6)}" font-size="24" font-weight="700" fill="${VAK}">F</text>`; }
    else s += `<g>${stroomteken(cx + 100, cy - 90, 22, R.F === 'uit' ? 1 : -1).replaceAll(KLEUR.koper, VAK)}<text x="${cx + 130}" y="${cy - 82}" font-size="24" font-weight="700" fill="${VAK}">F</text></g>`;
  } else if (R.F) s += `<text x="${cx + 70}" y="${cy - 60}" font-size="40" font-weight="700" fill="${VAK}">F ?</text>`;
  return s;
}

function teken() {
  SVG.setAttribute('viewBox', B.scene === 'regel' ? '10 8 620 430' : '0 0 640 540');
  if (B.scene === 'regel' && B.regel) SVG.innerHTML = tekenRegel(B.regel);
  else SVG.innerHTML = B.soort === 'dc' ? tekenDC() : B.soort === 'bl' ? tekenBL() : tekenDS();
  SVG.setAttribute('aria-label', B.scene === 'regel' ? 'Stroomdraad tussen magneetpolen' : {dc: 'Gelijkstroommotor van voren gezien, met commutator en meters', bl: 'Borstelloze motor van voren gezien', ds: 'Draaistroommotor met draaiveld en klemmenbord'}[B.soort]);
  $('#chipKracht').hidden = B.soort !== 'dc' || B.scene !== 'motor';
}

/* ---------- bediening onder het beeld ---------- */
function zetSoort(m, opslaan = true) {
  B.soort = m; if (opslaan) bewaar('motor', m);
  document.querySelectorAll('#motorkeuze button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === m)));
  legenda();
}
document.querySelectorAll('#motorkeuze button').forEach(b => b.onclick = () => {
  zetSoort(b.dataset.m); storing = null; herstelStoring();
  if (TAB === 'vrij') render(); else teken();
});
$('#chipVeld').onclick = () => { B.veld = !B.veld; bewaar('veld', B.veld); $('#chipVeld').setAttribute('aria-pressed', String(B.veld)); teken(); };
$('#chipKracht').onclick = () => { B.kracht = !B.kracht; bewaar('kracht', B.kracht); $('#chipKracht').setAttribute('aria-pressed', String(B.kracht)); teken(); };
$('#chipVeld').setAttribute('aria-pressed', String(B.veld)); $('#chipKracht').setAttribute('aria-pressed', String(B.kracht));
function zetPauze(p) { gepauzeerd = p; $('#pauze').setAttribute('aria-pressed', String(p)); $('#pauze').textContent = p ? 'Afspelen' : 'Pauzeren'; }
$('#pauze').onclick = () => zetPauze(!gepauzeerd);
zetPauze(gepauzeerd);
function legenda() {
  const items = {
    dc: `<span><i class="dot" style="background:${KLEUR.N}"></i>noordpool</span><span><i class="dot" style="background:${KLEUR.Z}"></i>zuidpool</span><span>⊙ stroom naar je toe</span><span>⊗ stroom van je af</span><span style="color:${VAK};font-weight:700">→ F kracht</span>`,
    bl: `<span><i class="dot" style="background:${KLEUR.N}"></i>noordpool</span><span><i class="dot" style="background:${KLEUR.Z}"></i>zuidpool</span><span>U, V, W: spoelparen</span><span style="color:${VAK};font-weight:700">→ B veld van de stator</span>`,
    ds: `<span>L1, L2, L3: de drie fasen</span><span><i class="dot" style="background:${KLEUR.N}"></i>N</span><span><i class="dot" style="background:${KLEUR.Z}"></i>Z</span><span style="color:${VAK};font-weight:700">→ draaiveld</span>`,
  };
  $('#legenda').innerHTML = B.scene === 'regel' ? `<span><i class="dot" style="background:${KLEUR.N}"></i>noordpool</span><span><i class="dot" style="background:${KLEUR.Z}"></i>zuidpool</span><span>⊙ naar je toe</span><span>⊗ van je af</span><span style="color:${VAK};font-weight:700">F kracht</span>` : items[B.soort];
}
function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }

/* =====================================================================
   TABBLADEN
   ===================================================================== */
let TAB = 'vrij';
function kiesTab(t) {
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  try { history.replaceState(null, '', location.pathname + location.search + '#' + t); } catch (e) {}
  clearTimeout(speelUit);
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
  if (TAB !== 'oefen' || !Q) { B.bevroren = false; if (TAB !== 'uitleg') B.scene = 'motor'; B.toonKrachten = true; }
  ({oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg})[TAB]();
  legenda(); teken();
}

/* =====================================================================
   VRIJ PROBEREN
   ===================================================================== */
const STORINGEN = {
  dc: [
    {id: 'borstels', naam: 'Storing 1', merk: 'De motor hapert. Bij de borstels zie je vonken. De stroom springt heen en weer.', oorzaak: 'Versleten koolborstels', uitleg: 'De borstels maken slecht contact met de commutator. Telkens als het contact wegvalt, stopt de stroom en ontstaat een vonk.', aanpak: 'Vervang de koolborstels. Kijk of de commutator schoon en rond is.'},
    {id: 'wikkeling', naam: 'Storing 2', merk: 'Er staat spanning op de motor, maar er loopt 0 A. De as draait niet.', oorzaak: 'Onderbroken wikkeling', uitleg: 'De stroomkring is open. Zonder stroom is er geen kracht op de spoel.', aanpak: 'Meet de weerstand van de wikkeling (spanning eraf!). Oneindig groot: onderbroken. Laat de motor opnieuw wikkelen of vervang hem.'},
    {id: 'zwaar', naam: 'Storing 3', merk: 'De motor draait langzaam, trekt veel stroom en wordt steeds warmer.', oorzaak: 'Te zwaar belast', uitleg: 'De last remt de motor. Hij draait langzamer, dus de tegenspanning daalt en de stroom stijgt. Meer stroom geeft meer warmte (P = I² · R).', aanpak: 'Verminder de belasting of kies een sterkere motor. Laat een motorbeveiliging hem uitschakelen bij te veel stroom.'},
    {id: 'lager', naam: 'Storing 4', merk: 'De as draait niet. Er loopt een heel grote stroom en de temperatuur loopt snel op.', oorzaak: 'Vastgelopen lager', uitleg: 'Stilstaand is er geen tegenspanning. Alleen de weerstand van de wikkeling beperkt de stroom: I = U / R.', aanpak: 'Zet de motor direct uit. Draai de as met de hand: zit hij vast, vervang dan het lager.'},
  ],
  bl: [
    {id: 'sensor', naam: 'Storing 1', merk: 'De motor schokt heen en weer en komt niet goed op gang.', oorzaak: 'Defecte positiesensor', uitleg: 'De elektronica weet niet waar de rotor staat. Ze zet de verkeerde spoelparen aan.', aanpak: 'Controleer de sensor en de stekker naar de elektronica. Vervang de sensor of de regelaar.'},
  ],
  ds: [
    {id: 'lijn', naam: 'Storing 1', merk: 'De motor loopt door, maar langzamer. Hij wordt warm en in één lijn loopt geen stroom. Schakel hem uit en weer in: dan bromt hij en start hij niet.', oorzaak: 'Lijnonderbreking: één fase valt weg', uitleg: 'Met twee fasen is er geen draaiveld meer, maar een veld dat heen en weer gaat. Dat geeft geen aanloopkoppel. De andere twee lijnen krijgen meer stroom.', aanpak: 'Schakel uit. Controleer zekeringen, schakelaar en aansluitingen. Een motorbeveiliging hoort hem bij een lijnonderbreking uit te schakelen.'},
    {id: 'om', naam: 'Storing 2', merk: 'De motor draait goed, maar de verkeerde kant op.', oorzaak: 'Twee fasen omgewisseld', uitleg: 'De volgorde L1-L2-L3 bepaalt de draairichting van het veld.', aanpak: 'Wissel twee fasen om (spanning eraf!).'},
    {id: 'driehoek', naam: 'Storing 3', merk: 'De motor draait, maar trekt veel te veel stroom en wordt heel heet.', oorzaak: 'Verkeerd aangesloten: driehoek in plaats van ster', uitleg: 'Op het plaatje staat 230/400 V Δ/Y. Op een net van 400 V hoort ster. In driehoek krijgt elke wikkeling 400 V in plaats van 230 V.', aanpak: 'Leg de bruggen op het klemmenbord om naar ster.'},
  ],
};
function herstelStoring() {
  Object.assign(DCP, {contact: 1, open: false, vast: false});
  Object.assign(BLP, {sensorDefect: false});
  if (DSP.fasen === 2 || storing === null) DSP.fasen = 3;
}
function zetStoring(id) {
  herstelStoring(); storing = id; vonk = 0;
  // elke storing begint met een koude motor die net wordt aangezet
  Object.assign(DCS, {w: 0, wgem: 0, I: 0, Igem: 0, Iwarm: 0, T: 20});
  Object.assign(BLS, {w: 0, wgem: 0, I: 0, Igem: 0, Iwarm: 0, T: 20});
  Object.assign(DSS, {w: id === 'lijn' ? 0.95 : 0, Iwarm: 0, T: 20});
  if (id === 'borstels') DCP.contact = 1;
  if (id === 'wikkeling') DCP.open = true;
  if (id === 'zwaar') { DCP.last = 0.018; DCP.U = 6; DCS.a = 0; }
  if (id === 'lager') DCP.vast = true;
  if (id === 'sensor') { BLP.sensorDefect = true; BLS.w = 0; }
  if (id === 'lijn') { DSP.fasen = 2; DSP.aan = true; }
  if (id === 'om') { DSP.dir = -1; DSP.aan = true; DSP.fasen = 3; DSP.schakeling = 'ster'; DSP.plaat = [230, 400]; }
  if (id === 'driehoek') { DSP.schakeling = 'driehoek'; DSP.plaat = [230, 400]; DSP.fasen = 3; DSP.aan = true; DSP.dir = 1; }
  if (id === null) { DSP.fasen = 3; if (DSP.dir < 0) DSP.dir = 1; }
}
let storingOnthuld = false;

function schuif(id, label, min, max, stap, waarde, eenheid, fmt = v => nl(v, 1)) {
  return `<div class="schuif"><label for="${id}"><span>${label}</span><span class="waarde" id="${id}w">${fmt(waarde)} ${eenheid}</span></label><input type="range" id="${id}" min="${min}" max="${max}" step="${stap}" value="${waarde}"></div>`;
}
function onderzoekDC() {
  const detail = document.createElement('details');
  detail.className = 'card uitklap';
  detail.innerHTML = '<summary>Open het onderzoek</summary><div id="onderzoek"></div>';
  $('#left').append(detail);
  const model = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  model.setAttribute('viewBox', '0 0 640 540');
  model.setAttribute('role', 'img');
  model.setAttribute('aria-label', 'Gelijkstroommotor bij de gekozen asbelasting');
  startMeetonderzoek($('#onderzoek'), {
    vraag: 'Hoe verandert de gemiddelde motorstroom als de as meer koppel moet leveren?',
    xLabel: 'Tegenwerkend koppel (mNm)', punten: [0, 3, 6, 9, 12], yLabel: 'Gemiddelde stroom (A)', digits: 2,
    constant: 'De bron blijft 6 V. De motor start steeds vanuit dezelfde stand met werkende commutator. De meter neemt het gemiddelde van 0,50 tot 0,60 s na het starten.'
  }, meetblad, {
    model, bewaar: () => bewaar('onderzoek', meetblad),
    meet(last, gemeten) {
      model.style.display = gemeten ? '' : 'none';
      if (!gemeten) return null;
      const {stand, params} = dcBelastingsproef(6, last / 1000);
      model.innerHTML = tekenDC({...stand, T: 20}, params, {meters: false});
      return stand.Igem;
    }
  });
}

function renderVrij() {
  const m = B.soort;
  let html = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Er zijn geen opgaven en geen score. ${NASK ? '' : 'Kies onder het beeld een motor. '}Verander de spanning en de belasting en kijk wat er gebeurt met de stroom, het toerental en de temperatuur. Zoek daarna een storing op.</p></div></details></div>`;
  if (m === 'dc') {
    html += `<p>Een spoel tussen twee magneetpolen. Er loopt stroom door de spoel, dus werken er krachten op de zijden A en B. De commutator draait mee en keert steeds de stroom om.</p>
      ${schuif('vU', 'Spanning U', 0, 12, 0.5, DCP.U, 'V')}
      ${schuif('vL', 'Belasting', 0, 100, 5, Math.round(DCP.last / 0.03 * 100), '%', v => String(Math.round(v)))}
      <div class="knoprij"><button type="button" class="btn sec" id="vPol">Ompolen (+ en −)</button><button type="button" class="btn sec" id="vMag">Magneet omdraaien</button>
      <button type="button" class="btn sec" id="vCom" aria-pressed="${!DCP.commutator}">${DCP.commutator ? 'Commutator weghalen' : 'Commutator terugzetten'}</button></div>
      <div class="knoprij"><button type="button" class="btn sec" id="vDood">Zet de spoel in het dode punt</button><button type="button" class="btn sec" id="vZet">Geef een zetje</button></div>`;
  } else if (m === 'bl') {
    html += `<p>De rotor is een magneet. De spoelen zitten vast in de stator. De elektronica zet telkens het spoelpaar aan dat de rotor verder trekt. Er zijn geen koolborstels.</p>
      ${schuif('vU', 'Spanning U', 0, 12, 0.5, BLP.U, 'V')}
      ${schuif('vL', 'Belasting', 0, 100, 5, Math.round(BLP.last / 0.03 * 100), '%', v => String(Math.round(v)))}
      <div class="knoprij"><button type="button" class="btn sec" id="vDir">Andere draairichting</button><button type="button" class="btn sec" id="vEl" aria-pressed="${!BLP.elektronica}">${BLP.elektronica ? 'Elektronica uit (één paar vast aan)' : 'Elektronica weer aan'}</button></div>`;
  } else {
    const goed = juisteSchakeling(DSP.plaat, DSP.net);
    html += `<p>Drie spoelparen, elk aan een fase (L1, L2, L3). Samen maken ze een magneetveld dat ronddraait: het draaiveld. De rotor wordt meegesleept, maar draait iets langzamer.</p>
      <div class="knoprij"><button type="button" class="btn" id="vAan">${DSP.aan ? 'Uitschakelen' : 'Inschakelen'}</button><button type="button" class="btn sec" id="vWissel">Wissel twee fasen</button></div>
      ${schuif('vL', 'Belasting', 0, 150, 10, Math.round(DSP.last * 100), '% van nominaal', v => String(Math.round(v)))}
      <p><label for="vPlaat"><b>Motorplaatje</b></label><br><select id="vPlaat"><option value="230,400" ${DSP.plaat[0] === 230 ? 'selected' : ''}>230/400 V Δ/Y</option><option value="400,690" ${DSP.plaat[0] === 400 ? 'selected' : ''}>400/690 V Δ/Y</option></select> <span class="small">net: 400 V tussen twee fasen</span></p>
      <span class="seg" id="vSch" role="group" aria-label="Schakeling"><button type="button" data-s="ster" aria-pressed="${DSP.schakeling === 'ster'}">Ster (Y)</button><button type="button" data-s="driehoek" aria-pressed="${DSP.schakeling === 'driehoek'}">Driehoek (Δ)</button></span>
      <p class="small" id="vSchUitleg">Spanning op één wikkeling: <b>${nl(wikkelSpanning(DSP.net, DSP.schakeling), 0)} V</b>. Gemaakt voor ${DSP.plaat[0]} V. ${DSP.schakeling === goed ? 'Dat klopt.' : `Dat klopt niet: kies ${goed}.`}</p>
      <p><a href="../vermogenselektronicalab/#aanloop/vrij">Relais, contactors en ster-driehoekaanloop</a></p>`;
  }
  html += `<table class="meters" id="vMeters" aria-live="off"></table>`;
  const lijst = STORINGEN[m];
  html += `<div class="storing"><h3>Storing zoeken</h3><p class="small">Kies een storing. Kijk naar het beeld en de meters. Bedenk zelf wat er mis is. Klik dan pas op <b>Toon de oorzaak</b>.</p>
    <select id="vSt" aria-label="Kies een storing"><option value="">Geen storing: de motor is in orde</option>${lijst.map(x => `<option value="${x.id}" ${storing === x.id ? 'selected' : ''}>${x.naam}</option>`).join('')}</select>
    <div id="vStTekst"></div></div>${ROUTEREGEL}</section>`;
  $('#left').innerHTML = html;
  if (m === 'dc') onderzoekDC();
  const k = id => $('#' + id);
  if (m === 'dc') {
    k('vU').oninput = e => { DCP.U = +e.target.value; k('vUw').textContent = nl(DCP.U, 1) + ' V'; };
    k('vL').oninput = e => { DCP.last = +e.target.value / 100 * 0.03; k('vLw').textContent = e.target.value + ' %'; };
    k('vPol').onclick = () => { DCP.pol *= -1; caption('Omgepoold', 'Plus en min zijn gewisseld. De stroom loopt andersom, dus de krachten draaien om.'); teken(); };
    k('vMag').onclick = () => { DCP.mag *= -1; caption('Magneet omgedraaid', 'Noord en zuid zijn gewisseld. Het veld wijst andersom, dus de krachten draaien om.'); teken(); };
    k('vCom').onclick = () => { DCP.commutator = !DCP.commutator; caption(DCP.commutator ? 'Met commutator' : 'Zonder commutator', DCP.commutator ? 'De stroom keert elke halve slag om. De spoel draait rond.' : 'De stroom keert niet meer om. Na een halve slag trekken de krachten de spoel terug: hij slingert en blijft dan staan. Er loopt wel de volle stroom, dus de spoel wordt warm.'); renderVrij(); teken(); };
    k('vDood').onclick = () => { DCS.a = PI / 2; DCS.w = 0; DCS.wgem = 0; caption('Het dode punt', 'De zijden staan boven en onder. De krachten trekken de spoel uit elkaar, maar draaien hem niet. Geef hem een zetje.'); teken(); };
    k('vZet').onclick = () => { DCS.w += (DCP.pol * DCP.mag > 0 ? -1 : 1) * 40; caption('Een zetje', 'Na een klein stukje draaien werken de krachten weer goed.'); };
  } else if (m === 'bl') {
    k('vU').oninput = e => { BLP.U = +e.target.value; k('vUw').textContent = nl(BLP.U, 1) + ' V'; };
    k('vL').oninput = e => { BLP.last = +e.target.value / 100 * 0.03; k('vLw').textContent = e.target.value + ' %'; };
    k('vDir').onclick = () => { BLP.dir *= -1; caption('Andere draairichting', 'De elektronica zet nu het spoelpaar áchter de rotor aan. Je hoeft niets om te polen.'); };
    k('vEl').onclick = () => { BLP.elektronica = !BLP.elektronica; BLP.vasteRichting = Math.round(BLS.veld / (PI / 3)) * PI / 3; caption(BLP.elektronica ? 'Elektronica aan' : 'Elektronica uit', BLP.elektronica ? 'De spoelparen gaan weer om de beurt aan.' : 'Eén spoelpaar blijft aan. De rotor draait tot hij in het veld staat en blijft dan staan, net als een kompasnaald.'); renderVrij(); };
  } else {
    k('vAan').onclick = () => { DSP.aan = !DSP.aan; renderVrij(); };
    k('vWissel').onclick = () => { DSP.dir *= -1; caption('Twee fasen gewisseld', 'Het draaiveld draait nu de andere kant op. De rotor remt af en draait dan mee de andere kant op.'); };
    k('vL').oninput = e => { DSP.last = +e.target.value / 100; k('vLw').textContent = e.target.value + ' % van nominaal'; };
    k('vPlaat').onchange = e => { DSP.plaat = e.target.value.split(',').map(Number); renderVrij(); };
    document.querySelectorAll('#vSch button').forEach(b => b.onclick = () => { DSP.schakeling = b.dataset.s; renderVrij(); teken(); });
  }
  k('vSt').onchange = e => { zetStoring(e.target.value || null); storingOnthuld = false; renderVrij(); teken(); };
  toonStoringTekst();
  werkMetersBij(true);
  if (!storing) caption({dc: 'Gelijkstroommotor', bl: 'Borstelloze motor', ds: 'Draaistroommotor'}[m], {dc: 'Verander de spanning of de belasting en kijk naar de stroom.', bl: 'De elektronica zet de spoelparen om de beurt aan.', ds: 'Het veld draait 3000 keer per minuut rond. De rotor iets langzamer.'}[m]);
}
function toonStoringTekst() {
  const el = $('#vStTekst'); if (!el) return;
  const x = (STORINGEN[B.soort] || []).find(s => s.id === storing);
  if (!x) { el.innerHTML = ''; return; }
  el.innerHTML = `<div class="fb info"><b>Wat merk je?</b> ${x.merk}</div>` + (storingOnthuld
    ? `<div class="fb good"><b>Oorzaak: ${x.oorzaak}.</b> ${x.uitleg} <br><b>Wat doe je?</b> ${x.aanpak}</div>`
    : `<div class="actions"><button type="button" class="btn" id="vOnthul">Toon de oorzaak</button></div>`);
  $('#vOnthul') && ($('#vOnthul').onclick = () => { storingOnthuld = true; toonStoringTekst(); });
  caption(x.naam, x.merk);
}
let meterKlok = 0;
function werkMetersBij(nu = false) {
  const t = $('#vMeters'); if (!t || TAB !== 'vrij') return;
  const tijd = performance.now(); if (!nu && tijd - meterKlok < 250) return; meterKlok = tijd;
  let rijen;
  if (B.soort === 'dc' || B.soort === 'bl') {
    const S = B.soort === 'dc' ? DCS : BLS, P = B.soort === 'dc' ? DCP : BLP;
    const U = P.U, I = Math.abs(S.Igem), Pin = U * I, Pn = (P.last || 0) * Math.abs(S.wgem);
    rijen = [['Stroom I', `${nl(I, 2)} A`], ['Toerental', `${Math.round(omwPerMin(S.wgem))} omw/min`], ['Opgenomen vermogen P = U · I', `${nl(Pin, 1)} W`], ['Nuttig vermogen (aan de last)', `${nl(Pn, 1)} W`], ['Rendement η', Pin > 0.05 && Pn > 0.01 ? `${Math.round(Pn / Pin * 100)} %` : '–'], ['Temperatuur wikkeling', `${Math.round(S.T)} °C${S.T > 100 ? ' (te heet!)' : ''}`]];
  } else {
    const I = dsLijnstromen();
    rijen = [['Draaiveld', DSP.aan && DSP.fasen === 3 ? `${nSync()} omw/min` : DSP.aan ? 'wisselveld, draait niet' : 'uit'], ['Rotor', `${Math.round(Math.abs(DSS.w) * nSync())} omw/min${DSS.w < -0.01 ? ' (andersom)' : ''}`], ['Slip', DSP.aan && DSP.fasen === 3 ? `${nl(Math.max(0, DSS.slip) * 100, 1)} %` : '–'], ['Stroom L1 · L2 · L3', I.map(x => nl(x, 1)).join(' · ') + ' A (normaal 4,6 A)'], ['Temperatuur wikkeling', `${Math.round(DSS.T)} °C${DSS.T > 100 ? ' (te heet!)' : ''}`]];
  }
  t.innerHTML = rijen.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('');
}

/* =====================================================================
   OEFENEN
   ===================================================================== */
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;
const nrVan = id => NIVEAUS.findIndex(l => l.id === id) + 1;

function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const next = NIVEAUS.find(l => !PROG[l.id]?.mastered) || NIVEAUS.at(-1);
  caption('Leerpad', 'Kies een onderdeel. Het beeld helpt je bij de vragen.');
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    ${NASK ? '<p>Ken je de rechterhandregel nog niet? Bekijk dan eerst stap 1 en 2 bij <b>Uitleg</b>.</p>' : ''}
    <ol class="path">${NIVEAUS.map((l, i) => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : i + 1}</span>
      <div class="lvtxt"><strong>${l.title}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best != null ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser.</p>${ROUTEREGEL}</section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = {level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: []}; $('#score').textContent = ''; nieuweVraag(); }
function motorBijVraag(v) {
  const t = v.big + ' ' + v.stappen.map(s => s.antwoord).join(' ');
  if (/borstelloze|positiesensor/i.test(t)) return 'bl';
  if (/draaistroom|fase|plaatje|\bster\b|driehoek|draaiveld|asynchron/i.test(t)) return 'ds';
  return 'dc';
}
function nieuweVraag() {
  const v = maakVraag(R.level);
  Q = {...v, stap: 0, fout: false, invoer: []};
  herstelStoring(); storing = null;
  if (v.soort === 'regel') { B.scene = 'regel'; B.regel = {...v.regel, toonF: false}; B.bevroren = true; caption('Stroomdraad in een magneetveld', 'Gebruik je rechterhand.'); }
  else if (v.soort === 'motor') {
    B.scene = 'motor'; zetSoort('dc', false); B.bevroren = true; B.toonKrachten = false;
    Object.assign(DCP, {pol: v.motor.pol, mag: v.motor.mag, commutator: true, U: 6, last: 0}); Object.assign(DCS, {a: v.motor.a, w: 0, wgem: 0, I: 1, Igem: 1});
    caption('Van voren gezien', 'De krachten zie je pas na je antwoord.');
  } else {
    B.scene = 'motor'; B.bevroren = false; B.toonKrachten = true;
    zetSoort(motorBijVraag(v), false);
    if (B.soort === 'ds') Object.assign(DSP, {aan: true, dir: 1, fasen: 3, schakeling: 'ster', plaat: [230, 400], last: 0.6});
    if (B.soort === 'dc') Object.assign(DCP, {U: 6, pol: 1, mag: 1, last: 0.005, commutator: true});
    caption(esc(v.onderwerp), 'Werk de stappen links uit.');
  }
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
  if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.textContent = 'Vul een getal in, bijvoorbeeld 4,5.'; return; }
  if (klopt(v, s.antwoord)) { Q.invoer[i] = waarde; Q.stap = i + 1; return volgendeStap(); }
  Q.fout = true; fb.className = 'fb bad';
  let extra = '';
  if (klopt(v * 1000, s.antwoord) || klopt(v / 1000, s.antwoord)) extra = 'Je zit er een factor 1000 naast: let op W en kW. ';
  else if (klopt(v * 100, s.antwoord) || klopt(v / 100, s.antwoord)) extra = 'Je zit er een factor 100 naast: geef het rendement in procent. ';
  else if (s.eenheid === 'V' && klopt(v, s.antwoord * 3)) extra = 'Deel door √3, niet door 3. ';
  fb.innerHTML = `<b>Niet goed.</b> ${extra}${s.hint}`;
}
function volgendeStap() {
  renderVraag();
  ($('#left input:not([disabled])') || $('#left .choice:not(:disabled)'))?.focus();
}
function klaarMetVraag() {
  if (Q.afgerond) return toonVolgende();
  Q.afgerond = true;
  const schoon = !Q.fout; R.res.push({ok: schoon, t: `${Q.onderwerp}: ${Q.big}`}); schoon ? R.goed++ : R.fout++;
  Q.melding = adapt(schoon);
  if (Q.soort === 'regel') { B.regel.toonF = true; caption(`F wijst ${RICHTING_TEKST[Q.regel.F].split(' ').slice(1).join(' ')}`, 'Vingers langs B, duim langs I, de kracht uit je handpalm.'); }
  if (Q.soort === 'motor' && !/Je poolt|Je draait|Je maakt/.test(Q.ask)) { B.toonKrachten = true; B.bevroren = false; DCS.w = 0; caption('Kijk: zo draait hij', 'De krachten op A en B draaien de spoel samen rond.'); }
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
function motor(soort, dc = {}, st = {}) { B.scene = 'motor'; B.bevroren = false; zetSoort(soort, false); herstelStoring(); storing = null; Object.assign(DCP, {U: 6, pol: 1, mag: 1, last: 0, commutator: true}, dc); Object.assign(DCS, st); }
const WALK = [
  {id: 'mo-kracht', t: '1. Stroom in een magneetveld', p: 'Loopt er stroom door een draad in een magneetveld, dan werkt er een kracht op de draad: de <b>lorentzkracht</b>. De kracht staat loodrecht op het veld én op de stroom. Hier komt de stroom naar je toe (⊙) en wijst het veld naar rechts: de draad wordt omhoog geduwd.', doe: () => { B.scene = 'regel'; B.regel = {B: 'rechts', I: 'uit', F: 'omhoog', toonF: true}; }},
  {id: 'mo-hand', t: '2. De rechterhandregel', p: 'Strek je <b>rechterhand</b>. Je vingers wijzen in de richting van het magneetveld B (van N naar Z). Je duim wijst in de richting van de stroom I. De kracht F komt loodrecht uit je <b>handpalm</b>. Hier gaat de stroom van je af (⊗): de kracht wijst omlaag.', doe: () => { B.scene = 'regel'; B.regel = {B: 'rechts', I: 'in', F: 'omlaag', toonF: true}; }},
  {id: 'mo-spoel', t: '3. Een spoel gaat draaien', p: 'Maak van de draad een spoel die kan draaien. In de ene zijde (A) gaat de stroom van je af, in de andere (B) naar je toe. De ene zijde wordt omlaag geduwd, de andere omhoog. Samen geven ze een draaiing: een <b>koppel</b>.', doe: () => motor('dc', {}, {a: 0.4, w: 0})},
  {id: 'mo-dodepunt', t: '4. Het dode punt', p: 'Staan de zijden boven en onder, dan trekken de krachten de spoel uit elkaar. Ze draaien hem niet. Dat is het <b>dode punt</b>. Draait de spoel door, dan zouden de krachten hem terugtrekken. Behalve als de stroom op tijd omkeert.', doe: () => motor('dc', {}, {a: PI / 2, w: 0, wgem: 0})},
  {id: 'mo-commutator', t: '5. De commutator', p: 'De <b>commutator</b> is een ring van twee koperen helften die meedraait met de spoel. Twee <b>koolborstels</b> drukken ertegen en voeren de stroom aan. Precies in het dode punt wisselen de helften van borstel: de stroom in de spoel keert om. Zo blijft de kracht de spoel dezelfde kant op draaien.', doe: () => motor('dc', {}, {a: 1.1, w: -200})},
  {id: 'mo-stroom', t: '6. Stroom, toerental en belasting', p: 'Een draaiende motor werkt ook als dynamo: hij wekt een <b>tegenspanning</b> op. Daardoor daalt de stroom als hij op toeren komt. Belast je hem zwaarder, dan draait hij langzamer en stijgt de stroom. Zit de as vast, dan is de stroom maximaal: I = U / R. Dan wordt de wikkeling snel heet.', doe: () => motor('dc', {last: 0.016}, {w: -300})},
  {id: 'mo-echt', t: '7. Echte gelijkstroommotoren', p: 'Een echte motor heeft veel spoelen op een ijzeren kern (het <b>anker</b>) en een commutator met veel lamellen. Er staat dan altijd een spoel goed: geen dood punt en een gelijkmatig koppel. Je keert de draairichting om door de spanning om te polen.', doe: () => motor('dc', {}, {w: -400})},
  {id: 'mo-borstelloos', t: '8. De borstelloze motor', p: 'Bij een <b>borstelloze motor</b> zit de magneet op de rotor en zitten de spoelen vast in de stator. Een sensor meet de stand van de rotor. De <b>elektronica</b> zet telkens het spoelpaar aan dat de rotor verder trekt. Geen borstels die slijten of vonken: daarom zit hij in drones, ventilatoren en elektrische auto’s.', doe: () => { motor('bl'); Object.assign(BLP, {U: 6, dir: 1, last: 0, elektronica: true}); }},
  {id: 'mo-draaistroom', t: '9. De draaistroommotor', p: 'Een <b>draaistroommotor</b> heeft drie spoelparen, elk op een fase: L1, L2 en L3. De fasen hebben na elkaar hun maximum. Samen maken ze een <b>draaiveld</b>: 3000 omwentelingen per minuut bij 50 Hz. Het veld wekt stroom op in het kooianker en sleept het mee. De rotor draait iets langzamer: dat verschil heet <b>slip</b>. In het beeld zie je de stroom in de staven (punt: naar je toe, kruisje: van je af) en de kracht als blauwe pijl. Zonder slip is er geen kracht. Wissel je twee fasen, dan draait hij andersom.', doe: () => { motor('ds'); Object.assign(DSP, {aan: true, dir: 1, fasen: 3, schakeling: 'ster', plaat: [230, 400], last: 0.6}); }},
  {id: 'mo-ster', t: '10. Ster en driehoek', p: 'Op het <b>motorplaatje</b> staat bijvoorbeeld 230/400 V Δ/Y. Het lage getal hoort bij driehoek (Δ), het hoge bij ster (Y). Op een net van 400 V sluit je deze motor dus in <b>ster</b> aan: elke wikkeling krijgt 400 / √3 = 230 V. Grote motoren starten soms in ster en schakelen dan naar driehoek: dan is de aanloopstroom kleiner.', doe: () => { motor('ds'); Object.assign(DSP, {aan: true, dir: 1, fasen: 3, schakeling: 'ster', plaat: [230, 400], last: 0.6}); }},
  {id: 'mo-vergelijken', t: '11. Elektromotor of verbrandingsmotor?', p: 'Een elektromotor geeft al vanaf stilstand veel koppel, is stil en heeft weinig onderhoud. Een elektrische auto zet meer dan driekwart van de energie uit het net om in aandrijving; een benzineauto ongeveer 12 tot 30% van de energie in de brandstof (bron: fueleconomy.gov). Bij het remmen kan de elektromotor als dynamo werken en de accu weer opladen: <b>terugwinnend remmen</b>.', doe: () => motor('dc', {}, {w: -400})},
];
const STAPPEN = NASK ? WALK.slice(0, 7) : WALK;      // NaSk: tot en met de echte gelijkstroommotor
let W = 0, speelUit = null;
function renderUitleg() {
  const w = WALK[W];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${STAPPEN.length}<span class="wdots">${STAPPEN.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep"><h3>${w.t}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t.replace(/^\d+\. /, ''), laatste: W === STAPPEN.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === STAPPEN.length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">▶ Speel alles af</button></div></section>
    <section class="card"><div class="kop"><h2>Formules</h2><details class="info"><summary aria-label="Wat betekenen de letters?"><span aria-hidden="true">?</span></summary><div><p>U spanning (V), I stroom (A), P vermogen (W), R weerstand (Ω), E energie, t tijd, η rendement.</p></div></details></div>
      <div class="formules"><div><b>P = U · I</b>vermogen</div><div><b>η = P<sub>nuttig</sub> / P<sub>in</sub> × 100%</b>rendement</div><div><b>E = P · t</b>energie (kWh = kW × uur)</div><div><b>I = U / R</b>motor die vastzit</div>${NASK ? '' : '<div><b>U<sub>wikkeling</sub> = U<sub>net</sub> / √3</b>in ster</div>'}</div></section>
    ${NASK ? `<section class="card"><h2>Meer weten?</h2><p class="small">Veldlijnen, de elektromagneet en de dynamo staan in het lab <a href="../../natuurkunde/magnetismelab/">Magnetisme</a>.</p>${ROUTEREGEL}</section>` : `<section class="card"><h2>Drie soorten motoren</h2><div class="decide"><div class="a"><b>Gelijkstroom</b><br>spoel draait, commutator en koolborstels</div><div class="b"><b>Borstelloos</b><br>magneet draait, elektronica schakelt de spoelen</div></div><p class="small"><b>Draaistroom</b>: drie fasen maken een draaiveld; het kooianker draait mee met een beetje slip. Basis: veldlijnen, de elektromagneet en de dynamo staan in het lab <a href="../../natuurkunde/magnetismelab/">Magnetisme</a>.</p></section>`}`;
  const ga = i => { clearTimeout(speelUit); W = i; WALK[W].doe(); caption(WALK[W].t, WALK[W].p.replace(/<[^>]+>/g, '')); renderUitleg(); legenda(); teken(); };
  $('#wvor').onclick = () => ga(W - 1); $('#wvol').onclick = () => ga(W + 1);
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => ga(+b.dataset.w));
  $('#wspeel').onclick = () => { ga(0); const door = () => { if (W < STAPPEN.length - 1) speelUit = setTimeout(() => { if (TAB === 'uitleg') { ga(W + 1); door(); } }, 7000); }; door(); };
  UitlegHulp.koppel({gaNaar: id => { const i = STAPPEN.findIndex(x => x.id === id); if (i >= 0) ga(i); }});
  caption(w.t, w.p.replace(/<[^>]+>/g, ''));
}
document.addEventListener('click', e => { if (e.target.closest('.uh-knop')) clearTimeout(speelUit); });   // lezen gaat voor afspelen
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea,nav.tabs')) return;
  if (e.key === 'ArrowRight' && W < STAPPEN.length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click();
});

/* =====================================================================
   START
   ===================================================================== */
let qm = ''; try { qm = (new URLSearchParams(location.search).get('motor') || '').toLowerCase(); } catch (e) {}
zetSoort(NASK ? 'dc' : ['dc', 'bl', 'ds'].includes(qm) ? qm : B.soort, false);
const start = (location.hash || '').slice(1);
const vandaan = UitlegHulp.hervat(), terug = STAPPEN.findIndex(x => x.id === vandaan);   // terug van een ander lab
if (terug >= 0) W = terug;
const begin = terug >= 0 ? 'uitleg' : ['oefen', 'vrij', 'uitleg'].includes(start) ? start : 'vrij';
if (begin === 'uitleg') WALK[W].doe();
kiesTab(begin);
requestAnimationFrame(t => { laatste = t; frame(t); });

/* testhaak (alleen lezen en sturen voor browsertests) */
window.Elektromotorlab = {
  toestand: () => ({TAB, soort: B.soort, scene: B.scene, dc: {a: DCS.a, w: DCS.w, I: DCS.I, T: DCS.T}, ds: {w: DSS.w, fasen: DSP.fasen}, storing,
    Q: Q && {level: Q.level, stap: Q.stap, soort: Q.soort, stappen: Q.stappen.map(s => s.antwoord), keuze: Q.stappen.map(s => !!s.keuze), tussen: Q.stappen.map(s => !!s.tussen)}, R: R && {i: R.i, goed: R.goed, klaar: !!R.klaar, support: R.support}}),
  kiesTab, startRonde, zetSoort: m => { zetSoort(m, false); render(); }, zetPauze,
};
