/* Kracht-en-bewegingslab – kracht en beweging, vmbo-TL leerjaar 4.
   Labstijl: Oefenen (leerpad) · Vrij proberen · Uitleg. Zes animaties:
   rit (voortstuwen en tegenwerken), trek (F = m · a), puck (traagheid en richting),
   arbeid (W = F · s), val (twee ballen, E_z en E_k) en pijp (skateboarder in een halfpipe). */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/niveau.js';
import {HULP} from './uitleghulp.js';
import {voertuigDefs, teken, wielHoek, omgeving, MATEN} from '../../gedeeld/voertuigen.js';
import * as M from './model.js';
import {maakHavo, G_HAVO} from './havo.js';

const {getal, leesGetal, klopt, stap} = M;
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'kracht-en-beweging';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) {} };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const kies = l => l[Math.floor(Math.random() * l.length)];
const G = (x, d = 2) => getal(x, d);
const SUB = t => String(t).replace(/c_w/g, 'c<sub>w</sub>').replace(/F_a\b/g, 'F<sub>a</sub>').replace(/E_(z|k)/g, 'E<sub>$1</sub>').replace(/v_(gem|e|b)/g, 'v<sub>$1</sub>').replace(/F_(net|z|w|n)\b/g, 'F<sub>$1</sub>');
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const INK = '#1d2433';
const KL = {aandrijf: '#15803d', lucht: '#1d4fd8', rol: '#6d28d9', rem: '#b3261e', net: INK, Ez: '#1d4fd8', Ek: '#c2410c', Q: '#7d8899', W: '#15803d', zw: '#6d28d9', hijs: '#15803d'};

/* Fotolagen maken de scène herkenbaar; de tekening blijft het reservebeeld.
   Ook zonder netwerk blijven meetlatten, raakpunten en bedieningen gelijk. */
const BEELD_MAP = new URL('./beeld/', import.meta.url);
const beeldStatus = new Map();
function beeldBestand(naam) {
  if (!beeldStatus.has(naam)) {
    const url = new URL(naam + '.webp', BEELD_MAP).href;
    const img = new Image();
    beeldStatus.set(naam, false);
    img.onload = () => { beeldStatus.set(naam, img); tekenAlles(); };
    img.src = url;
  }
  return beeldStatus.get(naam)?.src;
}
function foto(naam, x, y, w, h, opacity = 1, exact = false) {
  const url = beeldBestand(naam);
  return url ? `<image aria-hidden="true" data-scene-art="${naam}" pointer-events="none" x="${x}" y="${y}" width="${w}" height="${h}" opacity="${opacity}" preserveAspectRatio="${exact ? 'none' : 'xMidYMid slice'}" href="${esc(url)}"/>` : '';
}

/* ---------- tekenhulpjes ---------- */
function pijl(x, y, dx, dy, kl, tekst, o = {}) {
  let L = Math.hypot(dx, dy); if (L < 2) return '';
  const max = o.max ?? 300, kort = L > max; if (kort) { dx *= max / L; dy *= max / L; L = max; }
  const ux = dx / L, uy = dy / L, kop = Math.min(15, L * .6), w = o.dik || 5, px = -uy, py = ux;
  const bx = x + dx - ux * kop, by = y + dy - uy * kop, ex = x + dx, ey = y + dy;
  let s = `<g class="pijl"><line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(bx)}" y2="${f1(by)}" stroke="#fff" stroke-width="${w + 4}" stroke-linecap="round"/>`;
  s += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(bx)}" y2="${f1(by)}" stroke="${kl}" stroke-width="${w}" stroke-linecap="round"${kort ? ' stroke-dasharray="14 5"' : ''}/>`;
  s += `<path d="M${f1(ex)} ${f1(ey)} L${f1(bx + px * kop * .6)} ${f1(by + py * kop * .6)} L${f1(bx - px * kop * .6)} ${f1(by - py * kop * .6)} Z" fill="${kl}" stroke="#fff" stroke-width="1.5"/>`;
  s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${w * .7}" fill="${kl}"/>`;
  if (tekst) {
    const anker = o.anker || (ux > .3 ? 'start' : ux < -.3 ? 'end' : 'middle');
    const tx = o.tx ?? ex + ux * 8 + (o.lx || 0), ty = o.ty ?? ey + uy * 10 + (Math.abs(uy) < .3 ? 5 : uy > 0 ? 8 : 0) + (o.ly || 0);
    s += `<text x="${f1(tx)}" y="${f1(ty)}" text-anchor="${anker}" fill="${kl}">${tekst}${kort ? ' (ingekort)' : ''}</text>`;
  }
  return s + '</g>';
}
/* Krachtenschaal zoals in Druk: een vast lijntje met het aantal newton (1, 2 of 5 × 10^n). pxN = pixels per newton. */
function schaalLijn(pxN) {
  const m = 10 ** Math.floor(Math.log10(60 / pxN)), n = [5, 2, 1].map(k => Number((k * m).toPrecision(3))).find(v => v * pxN <= 60 + 1e-9);
  return {N: n, px: n * pxN};
}
function krachtenschaal(x, y, pxN) {
  const {N: n, px} = schaalLijn(pxN), t = `${G(n, n < 1 ? 2 : 0)} N`;
  return `<g class="krachtenschaal"><rect x="${x - 8}" y="${y - 13}" width="${f1(px + 26 + t.length * 8.5)}" height="26" rx="5" fill="#fff" opacity=".94"/><path d="M${x} ${y - 5} V${y + 5} M${x} ${y} H${f1(x + px)} M${f1(x + px)} ${y - 5} V${y + 5}" stroke="${INK}" stroke-width="3" fill="none"/><text x="${f1(x + px + 8)}" y="${y + 5}" class="scenetxt" style="font-weight:700">${t}</text></g>`;
}
/* Oefenen: `verberg` in een opgave noemt wat nog gevraagd wordt (#2041). Zo'n waarde wordt '?'. Een gevraagde kracht krijgt
   een vaste pijllengte en het beeld geen krachtenschaal, zodat meten het antwoord niet geeft. Na het goede antwoord is `verberg` leeg. */
const VASTE_PIJL = 70;
const f1 = n => (Math.round(n * 10) / 10).toString();
const N = F => `${G(Math.abs(F), Math.abs(F) < 10 ? 1 : 0)} N`;
const J = E => E >= 100000 ? `${G(E / 1000, 0)} kJ` : `${G(E, E < 10 ? 2 : E < 100 ? 1 : 0)} J`;

/* grafiek: series [{naam, kl, pts:[[x,y]], dash}] */
function grafiek({xnaam, ynaam, xmax, ymax, ymin = 0, series, leeg}) {
  const L = 78, R = 770, B = 186, T = 22;
  if (leeg) { $('#grafiek').innerHTML = `<text x="400" y="115" text-anchor="middle" class="scenetxt">${leeg}</text>`; $('#grafiek').setAttribute('aria-label', `Grafiek: ${leeg}`); return; }
  // Naam voor schermlezers: wat staat er tegen wat, en waar staat elke lijn nu (LABSTIJL §10).
  const nu = se => { const lp = se.pts.at(-1); return lp ? `${se.naam} nu ${G(lp[1], 1)} ${ynaam.replace(/^.*\((.*)\)$/, '$1')}` : se.naam; };
  $('#grafiek').setAttribute('aria-label', `Grafiek van ${ynaam} tegen ${xnaam}: ${series.map(nu).join('; ')}`);
  xmax = Math.max(xmax, 1e-6); ymax = Math.max(ymax, ymin + 1e-6);
  const ys = stap(ymax - ymin, 5); ymax = Math.ceil(ymax / ys) * ys; ymin = Math.floor(ymin / ys) * ys;
  const xs = stap(xmax, 8), X = x => L + x / xmax * (R - L), Y = y => B - (y - ymin) / (ymax - ymin) * (B - T);
  let s = `<g class="as"><rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" fill="#fff"/>`;
  for (let x = 0; x <= xmax + 1e-9; x += xs) s += `<line x1="${f1(X(x))}" y1="${T}" x2="${f1(X(x))}" y2="${B}" stroke="#e3e8ef"/><text x="${f1(X(x))}" y="${B + 20}" text-anchor="middle">${G(x)}</text>`;
  for (let y = ymin; y <= ymax + 1e-9; y += ys) s += `<line x1="${L}" y1="${f1(Y(y))}" x2="${R}" y2="${f1(Y(y))}" stroke="${Math.abs(y) < 1e-9 ? INK : '#e3e8ef'}"/><text x="${L - 8}" y="${f1(Y(y) + 5)}" text-anchor="end">${G(y)}</text>`;
  s += `<line x1="${L}" y1="${T}" x2="${L}" y2="${B}" stroke="${INK}" stroke-width="1.5"/><text x="${R}" y="${B + 40}" text-anchor="end" class="lbl">${xnaam}</text><text x="12" y="${T - 6}" class="lbl">${ynaam}</text></g>`;
  let lx = R;
  series.slice().reverse().forEach(se => {
    if (se.pts.length > 1) s += `<path d="${se.pts.map((p, i) => (i ? 'L' : 'M') + f1(X(p[0])) + ' ' + f1(Y(p[1]))).join('')}" fill="none" stroke="${se.kl}" stroke-width="3.2" stroke-linejoin="round"${se.dash ? ` stroke-dasharray="${se.dash}"` : ''}/>`;
    const lp = se.pts.at(-1); if (lp) s += `<circle cx="${f1(X(lp[0]))}" cy="${f1(Y(lp[1]))}" r="5" fill="${se.kl}"/>`;
  });
  // legenda met tekst (niet alleen kleur)
  let lgx = L + 10; series.forEach(se => { s += `<g transform="translate(${lgx} ${T + 4})"><rect x="0" y="0" width="${18 + se.naam.length * 7.6}" height="20" rx="4" fill="#fff" opacity=".85"/><line x1="4" y1="10" x2="18" y2="10" stroke="${se.kl}" stroke-width="4"${se.dash ? ` stroke-dasharray="${se.dash}"` : ''}/><text x="22" y="15" style="font-size:13px;font-weight:700" fill="${se.kl}">${se.naam}</text></g>`; lgx += 34 + se.naam.length * 7.6; });
  $('#grafiek').innerHTML = s;
}
function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }

/* =====================================================================
   DE ZES ANIMATIES
   ===================================================================== */
const GR = 280; // grondlijn bij rijden

/* ---------- 1. rit: voortstuwen en tegenwerken ---------- */
const VT = {
  fietser: {naam: 'Fietser', m: 85, k: {normaal: .3, strak: .18}, stroom: ['rechtop', 'gebukt (gestroomlijnd)'], crol: .006, Fmax: 80, Fstd: 35, Frem: 200, schaal: .95, pxm: 40, halve: 70, hoogte: 150, npx: 4, paal: 5, wiel: .34},
  auto: {naam: 'Auto', m: 1200, k: {normaal: .5, strak: .36}, stroom: ['met dakkoffer', 'zonder dakkoffer (gestroomlijnd)'], crol: .012, Fmax: 1500, Fstd: 400, Frem: 6000, schaal: .85, pxm: 16, halve: 92, hoogte: 98, npx: .14, paal: 10, wiel: .32},
  vrachtwagen: {naam: 'Vrachtwagen', m: 15000, k: {normaal: 3.8, strak: 3}, stroom: ['zonder spoiler', 'met spoiler (gestroomlijnd)'], crol: .007, Fmax: 8000, Fstd: 3000, Frem: 60000, schaal: .62, pxm: 9, halve: 150, hoogte: 124, npx: .022, paal: 10, wiel: .5},
};
const BANDEN = {hard: ['hard opgepompt', 1], zacht: ['zacht (te weinig lucht)', 1.8]}, WEG = {glad: ['glad asfalt', 1], klinker: ['klinkers', 1.5]};
const rit = {
  naam: 'Voortstuwen en tegenwerken',
  init(D, o) {
    const vt = o.vt || 'fietser', V = VT[vt];
    D.inst = {vt, strak: o.strak ?? false, banden: o.banden || 'hard', weg: o.weg || 'glad'};
    D.V = V; D.vast = o.vast || null;
    D.p = {m: V.m, k: 0, crol: 0, Fa: o.Fa ?? V.Fstd, Frem: 0, g: 9.8};
    rit.zetP(D);
    D.st = {v: o.v ?? 0, s: 0}; D.t = 0; D.hist = [[0, D.st.v]]; D.rem = false;
  },
  zetP(D) { const I = D.inst, V = VT[I.vt]; D.p.k = I.strak ? V.k.strak : V.k.normaal; D.p.crol = V.crol * BANDEN[I.banden][1] * WEG[I.weg][1]; D.p.Frem = D.rem ? V.Frem : 0; },
  krachten(D) {
    if (D.vast) { const k = D.vast, Fnet = k.Fa - k.Fl - k.Fr - (k.Frem || 0); return {Fa: k.Fa, Fl: k.Fl, Fr: k.Fr, Frem: k.Frem || 0, Fnet}; }
    return M.ritKrachten(D.st.v, D.p);
  },
  stap(D, dt) {
    if (D.vast) { const a = rit.krachten(D).Fnet / D.p.m * (D.vastSchaal || 1); const vn = Math.max(0, D.st.v + a * dt); D.st.s += (D.st.v + vn) / 2 * dt; D.st.v = vn; }
    else D.st = M.ritStap(D.st, D.p, dt);
    D.t += dt; if (D.t - D.hist.at(-1)[0] >= .2) D.hist.push([D.t, D.st.v]);
  },
  klaar: D => D.t > 240 || (D.vast && D.t > 8),
  teken(D) {
    const V = D.V, I = D.inst, s = D.st.s, v = D.st.v, pxm = V.pxm, XV = 300, X = wx => XV + (wx - s) * pxm;
    let w = `<rect x="0" y="0" width="800" height="${GR}" fill="${beeldBestand('weg') ? 'none' : '#eef4fa'}"/>`;
    // achtergrond: heuvels en bomen (parallax), lantaarnpalen
    if (!beeldBestand('weg')) w += `<path d="M0 ${GR - 40} Q160 ${GR - 120} 330 ${GR - 60} T660 ${GR - 70} T800 ${GR - 50} V${GR} H0 Z" fill="#dbe7d3"/>`;
    const par = (stapM, p, fn) => { const sp = s * p, k0 = Math.floor((sp - 340 / pxm) / stapM) - 1, k1 = Math.ceil((sp + 520 / pxm) / stapM) + 1; for (let k = k0; k <= k1; k++) w += fn(XV + (k * stapM - sp) * pxm); };
    if (!beeldBestand('weg')) par(V.paal * 3, .5, x => omgeving.boom(x, GR - 18, 90 * Math.min(1, V.schaal + .1)));
    par(V.paal * 4, 1, x => omgeving.lantaarnpaal(x, GR - 2, 150));
    // weg
    w += `<rect x="0" y="${GR - 4}" width="800" height="6" fill="#b7bfca"/><rect x="0" y="${GR + 2}" width="800" height="40" fill="#5f6875"/>`;
    const dash = (s * pxm) % 60; w += `<line x1="${-dash}" y1="${GR + 22}" x2="860" y2="${GR + 22}" stroke="#fff" stroke-width="3" stroke-dasharray="30 30"/>`;
    w += `<rect x="0" y="${GR + 42}" width="800" height="18" fill="#c9d3c0"/>`;
    par(V.paal, 1, x => omgeving.paaltje(x, GR + 56, null).replace('<g ', '<g opacity=".9" '));
    { const k0 = Math.floor((s - 300 / pxm) / V.paal), k1 = Math.ceil((s + 500 / pxm) / V.paal); for (let k = Math.max(0, k0); k <= k1; k++) if (k % 2 === 0) w += `<text x="${f1(X(k * V.paal))}" y="${GR + 18}" text-anchor="middle" style="font-size:11px;font-weight:700;fill:#fff">${k * V.paal} m</text>`; }
    // luchtstroming: hoe sneller, hoe meer en hoe duidelijker
    const K = rit.krachten(D);
    if (v > .3) {
      const op = Math.min(.75, .15 + v / 25), front = XV + V.halve * V.schaal, top = GR - V.hoogte * V.schaal;
      const off = (s * pxm * 1.4) % 46;
      for (const [y, x0] of [[top - 14, XV - V.halve * V.schaal], [top + V.hoogte * V.schaal * .35, front + 6], [top - 34, XV - 40]]) w += `<line x1="${f1(x0)}" y1="${f1(y)}" x2="800" y2="${f1(y)}" stroke="#8aa0b8" stroke-width="2" stroke-dasharray="18 28" stroke-dashoffset="${f1(off)}" opacity="${f1(op)}"/>`;
      const n = I.strak ? 1 : 3, rear = XV - V.halve * V.schaal;
      for (let i = 0; i < n; i++) { const r = 6 + Math.min(10, v * .7) * (1 - i * .2), cx = rear - 18 - i * 26 - (s * pxm * .3) % 8, cy = top + 10 + i * V.hoogte * V.schaal * .25, a = (D.t * v * 40 + i * 70) % 360;
        w += `<g transform="rotate(${f1(a)} ${f1(cx)} ${f1(cy)})" opacity="${f1(op)}"><path d="M${f1(cx + r)} ${f1(cy)} A${f1(r)} ${f1(r)} 0 1 1 ${f1(cx)} ${f1(cy - r)}" fill="none" stroke="#8aa0b8" stroke-width="2"/></g>`; }
    }
    const blur = Math.max(0, Math.min(1, (v - 6) / 14));
    w += teken(I.vt, {x: XV, y: GR + 1, schaal: V.schaal, wiel: wielHoek(s, V.wiel), fase: s / 4.5, remlicht: D.rem && v > 0, wielblur: blur, gebukt: I.strak, dakkoffer: !I.strak, spoiler: I.strak});
    // krachtpijlen
    const h = V.hoogte * V.schaal, front = XV + V.halve * V.schaal;
    // Alle pijlen in dit beeld delen één schaal. Bij remmen is de grootste kracht veel groter: dan hoort er meer newton bij het lijntje.
    const grens = Math.max(D.rem ? 1.45 * V.Frem : V.Fmax, K.Fa, K.Fl, K.Fr, K.Frem, Math.abs(K.Fnet)), np = Math.min(V.npx, 270 / grens);
    const vb = D.verberg || {};
    // De weg duwt het wiel vooruit: de aandrijfkracht begint waar de achterband de weg raakt, de rolwrijving bij de voorband.
    const as = V.halve * V.schaal * .6, FaL = vb.Fa ? VASTE_PIJL : K.Fa * np;
    w += pijl(XV - as, GR - 10, FaL, 0, KL.aandrijf, vb.Fa ? 'aandrijfkracht ?' : `aandrijfkracht ${N(K.Fa)}`, {tx: Math.max(front, XV - as + FaL) + 12, ty: GR - 5, anker: 'start'});
    w += pijl(front, GR - h * .78, vb.Fl ? -VASTE_PIJL : -K.Fl * np, 0, KL.lucht, vb.Fl ? 'luchtwrijving ?' : `luchtwrijving ${N(K.Fl)}`, {ly: -12});
    w += pijl(XV + as, GR + 2, -K.Fr * np, 0, KL.rol, vb.Fr ? 'rolwrijving' : `rolwrijving ${N(K.Fr)}`, {ly: 18});
    if (K.Frem > 0) w += pijl(XV + 20, GR + 14, -K.Frem * np, 0, KL.rem, `remkracht ${N(K.Frem)}`, {anker: 'middle', tx: XV + 20 - K.Frem * np / 2, ty: GR + 34});
    // nettokracht bovenin
    const soort = M.soortBeweging(K.Fnet, v, Math.max(.5, V.m * .002));
    w += `<rect x="12" y="10" width="776" height="52" rx="10" fill="#fff" opacity=".9" stroke="#dbe3ec"/>`;
    w += `<text x="24" y="32" class="scenetxt" style="font-weight:700">Nettokracht ${vb.net ? '?' : N(K.Fnet)}</text><text x="24" y="52" class="scenetxt">${vb.net || vb.soort ? '' : soort === 'stilstand' ? 'staat stil' : soort === 'constante snelheid' ? 'krachten in evenwicht: constante snelheid' : soort === 'versneld' ? 'in de bewegingsrichting: versneld' : 'tegen de bewegingsrichting: vertraagd'}</text>`;
    if (!vb.net) { if (Math.abs(K.Fnet) * np >= 3) w += pijl(K.Fnet > 0 ? 210 : 480, 36, K.Fnet * np, 0, KL.net, '', {dik: 6}); else w += `<text x="210" y="41" class="scenetxt" style="font-weight:700">F<tspan baseline-shift="sub" style="font-size:10px">net</tspan> = 0 N</text>`; }
    if (!vb.Fa && !vb.Fl) w += krachtenschaal(610, 36, np);
    // snelheidsmeter
    w += `<g transform="translate(730 112)"><circle r="34" fill="#fff" stroke="${INK}" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6].map(k => { const a = (-210 + k * 40) * Math.PI / 180; return `<line x1="${f1(Math.cos(a) * 27)}" y1="${f1(Math.sin(a) * 27)}" x2="${f1(Math.cos(a) * 32)}" y2="${f1(Math.sin(a) * 32)}" stroke="${INK}" stroke-width="2"/>`; }).join('')}`;
    const vmaxM = I.vt === 'fietser' ? 60 : 150, an = (-210 + Math.min(1, v * 3.6 / vmaxM) * 240) * Math.PI / 180;
    w += `${vb.v ? '' : `<line x1="0" y1="0" x2="${f1(Math.cos(an) * 25)}" y2="${f1(Math.sin(an) * 25)}" stroke="#c2410c" stroke-width="3.5" stroke-linecap="round"/>`}<circle r="4" fill="${INK}"/><text y="18" text-anchor="middle" style="font-size:14px;font-weight:700">${vb.v ? '?' : G(v * 3.6, 0)}</text><text y="29" text-anchor="middle" style="font-size:9px">km/h</text></g>`;
    return w;
  },
  uitlees(D) { const K = rit.krachten(D), v = D.st.v, vb = D.verberg || {}; return [['snelheid', vb.v || vb.ms ? '?' : `${G(v, 1)} m/s`], ['aandrijfkracht', vb.Fa ? '?' : N(K.Fa)], ['tegenwerkend', vb.net || vb.Fl ? '?' : N(K.Fl + K.Fr + K.Frem)], ['nettokracht', vb.net ? '?' : N(K.Fnet)]]; },
  grafiek(D) { if (D.verberg?.v || D.verberg?.ms) return grafiek({leeg: 'De grafiek verschijnt na je antwoord.'}); const t = D.t; grafiek({xnaam: 't (s)', ynaam: 'v (m/s)', xmax: Math.max(20, Math.ceil(t / 10) * 10), ymax: Math.max(5, ...D.hist.map(p => p[1])) * 1.15, series: [{naam: 'snelheid', kl: '#c2410c', pts: D.hist.concat([[t, D.st.v]])}]}); },
};

/* ---------- 2. trek: F = m · a, traagheid ---------- */
const trek = {
  naam: 'Optrekken en afremmen: F = m · a',
  init(D, o) {
    D.p = {F: o.F ?? 6000, m1: o.m1 ?? 1200, m2: o.m2 ?? 12000, modus: o.modus || 'optrekken', v0: o.v0 ?? 15};
    D.alleen = o.alleen ?? null; // 0 = alleen de auto, 1 = alleen de vrachtwagen
    const P = D.p; D.T = P.modus === 'optrekken' ? 6 : D.alleen === null ? 8 : Math.max(8, P.v0 / trek.a(D, D.alleen) + .5);
    D.st = [P.m1, P.m2].map(() => ({s: 0, v: P.modus === 'optrekken' ? 0 : P.v0})); D.t = 0;
    const sT = m => { const a = P.F / m; if (P.modus === 'optrekken') return .5 * a * D.T * D.T; const ts = Math.min(D.T, P.v0 / a); return P.v0 * ts - .5 * a * ts * ts; };
    D.sMax = Math.max(10, ...[P.m1, P.m2].filter((m, i) => trek.telt(D, i)).map(sT)) * 1.06; D.hist = [[[0, D.st[0].v]], [[0, D.st[1].v]]];
  },
  a: (D, i) => D.p.F / [D.p.m1, D.p.m2][i],
  telt: (D, i) => D.alleen === null || D.alleen === i,
  stap(D, dt) {
    dt = Math.min(dt, D.T - D.t); if (dt <= 0) return;
    D.st.forEach((st, i) => { const a = trek.a(D, i) * (D.p.modus === 'optrekken' ? 1 : -1); let vn = st.v + a * dt; if (vn < 0) vn = 0; st.s += (st.v + vn) / 2 * dt; st.v = vn; });
    D.t += dt; if (D.t - D.hist[0].at(-1)[0] >= .1 || D.t >= D.T) D.st.forEach((st, i) => D.hist[i].push([D.t, st.v]));
  },
  klaar: D => D.t >= D.T - 1e-9,
  teken(D) {
    const P = D.p, vb = D.verberg || {}, np = 110 / ([600, 3000, 12000, 40000].find(v => P.F <= v) ?? P.F), X0 = 120, X1 = 740, X = s => X0 + s / D.sMax * (X1 - X0), lat = stap(D.sMax, 8);
    let w = `<rect x="0" y="0" width="800" height="340" fill="${beeldBestand('weg') ? 'none' : '#eef4fa'}"/>`;
    const banen = [{y: 140, vt: 'auto', m: P.m1, naam: 'auto', schaal: .5, halve: 46}, {y: 300, vt: 'vrachtwagen', m: P.m2, naam: 'vrachtwagen', schaal: .42, halve: 63}];
    banen.forEach((b, i) => {
      if (!trek.telt(D, i)) return;
      const st = D.st[i], a = trek.a(D, i);
      w += `<rect x="0" y="${b.y + 2}" width="800" height="26" fill="#5f6875"/><line x1="0" y1="${b.y + 15}" x2="800" y2="${b.y + 15}" stroke="#fff" stroke-width="2" stroke-dasharray="22 20"/>`;
      for (let k = 0; k * lat <= D.sMax + 1e-9; k++) w += `<line x1="${f1(X(k * lat))}" y1="${b.y + 2}" x2="${f1(X(k * lat))}" y2="${b.y + 10}" stroke="#fff" stroke-width="2"/><text x="${f1(X(k * lat))}" y="${b.y + 26}" text-anchor="middle" style="font-size:11px;font-weight:700;fill:#fff">${G(k * lat)}</text>`;
      w += `<line x1="${X0}" y1="${b.y - 70}" x2="${X0}" y2="${b.y + 2}" stroke="#7d8899" stroke-width="2" stroke-dasharray="4 4"/><text x="792" y="${b.y + 26}" text-anchor="end" style="font-size:11px;font-weight:700;fill:#fff">m</text>`;
      const x = X(st.s);
      w += teken(b.vt, {x, y: b.y + 1, schaal: b.schaal, wiel: wielHoek(st.s, b.vt === 'auto' ? .32 : .5), remlicht: P.modus === 'afremmen' && st.v > 0, wielblur: Math.max(0, Math.min(1, (st.v - 8) / 14))});
      const actief = P.modus === 'optrekken' || st.v > 0;
      const ay = b.y - (b.vt === 'auto' ? 62 : 70), zp = b.y - (b.vt === 'auto' ? 24 : 34), dx = (P.modus === 'optrekken' ? 1 : -1) * (vb.F ? VASTE_PIJL : P.F * np);
      if (actief) w += pijl(x, zp, dx, 0, P.modus === 'optrekken' ? KL.aandrijf : KL.rem, `F<tspan baseline-shift="sub" style="font-size:9px">net</tspan> = ${vb.F ? '?' : N(P.F)}`, {anker: 'middle', tx: x + dx / 2, ty: ay - 12});
      w += `<text x="20" y="${b.y - 122}" class="scenetxt" style="font-weight:700">${b.naam}, m = ${vb.m ? '?' : G(b.m, 0) + ' kg'}</text><text x="20" y="${b.y - 102}" class="scenetxt">${vb.a ? 'a = ?' : `a = F / m = ${G(P.F, 0)} / ${G(b.m, 0)} = ${G(a, 2)} m/s²`} · v = ${vb.v ? '?' : G(st.v, 1) + ' m/s'}</text>`;
    });
    w += `<text x="790" y="20" text-anchor="end" class="scenetxt" style="font-weight:700">${P.modus === 'optrekken' ? 'Optrekken vanuit stilstand' : `Afremmen vanaf ${G(P.v0)} m/s`} · t = ${G(D.t, 1)} s</text>`;
    if (!vb.F) w += krachtenschaal(640, 42, np);
    return w;
  },
  uitlees(D) { const vb = D.verberg || {}; return [['t', `${G(D.t, 1)} s`], ...['v auto', 'v vrachtwagen'].map((naam, i) => [naam, vb.v ? '?' : `${G(D.st[i].v, 1)} m/s`]).filter((x, i) => trek.telt(D, i)), ['F', vb.F ? '?' : N(D.p.F)]]; },
  grafiek(D) { if (D.verberg?.v) return grafiek({leeg: 'De grafiek verschijnt na je antwoord.'}); grafiek({xnaam: 't (s)', ynaam: 'v (m/s)', xmax: D.T, ymax: Math.max(5, D.p.modus === 'optrekken' ? trek.a(D, D.alleen ?? 0) * D.T : D.p.v0) * 1.1, series: [{naam: 'auto', kl: '#c2410c', pts: D.hist[0]}, {naam: 'vrachtwagen', kl: '#1d4fd8', pts: D.hist[1], dash: '10 6'}].filter((x, i) => trek.telt(D, i))}); },
};

/* ---------- 3. puck: traagheid en van richting veranderen (bovenaanzicht) ---------- */
const PXM_PUCK = 40, PUCK_KG = .17, DUW_A = 480, DUW_PX = 48;
/* De duw geeft de puck 480 beeldpunten per s², dus 12 m/s². Met F = m · a is dat ongeveer 2 N; daarmee ligt de krachtenschaal vast. */
const PUCK_NP = DUW_PX / (PUCK_KG * DUW_A / PXM_PUCK);
const RINK = {x0: 34, y0: 34, x1: 766, y1: 306}, RP = 12;
const puck = {
  naam: 'Puck op het ijs: kracht en richting',
  init(D, o) {
    D.p = {wr: o.ruw ? 45 : 2, ruw: !!o.ruw};
    D.st = {x: o.x ?? 160, y: o.y ?? 170, vx: o.vx ?? 0, vy: o.vy ?? 0}; D.t = 0; D.duw = null; D.bots = 0; D.spoor = []; D.laatsteSpoor = -1; D.hist = [[0, Math.hypot(D.st.vx, D.st.vy) / PXM_PUCK]];
    D.script = (o.script || []).map(x => [...x]); D.melding = '';
  },
  duw(D, dx, dy) {
    const v = Math.hypot(D.st.vx, D.st.vy);
    D.duw = {dx, dy, tot: D.t + .35};
    if (v < 8) D.melding = 'Uit stilstand: de puck gaat bewegen in de richting van de kracht.';
    else { const c = (dx * D.st.vx + dy * D.st.vy) / v; D.melding = c > .7 ? 'Kracht in de bewegingsrichting: de puck gaat sneller.' : c < -.7 ? 'Kracht tegen de bewegingsrichting: de puck gaat langzamer.' : 'Kracht van opzij: de puck verandert van richting.'; }
    if (TAB !== 'oefen') caption('Kracht op de puck', D.melding);
  },
  stap(D, dt) {
    const n = Math.max(1, Math.ceil(dt / .004)), h = dt / n, st = D.st;
    for (let i = 0; i < n; i++) {
      while (D.script.length && D.script[0][0] <= D.t) { const [, dx, dy] = D.script.shift(); puck.duw(D, dx, dy); }
      let ax = 0, ay = 0;
      if (D.duw && D.t < D.duw.tot) { ax += D.duw.dx * DUW_A; ay += D.duw.dy * DUW_A; } else D.duw = null;
      const v = Math.hypot(st.vx, st.vy);
      if (v > 1e-3) { const dv = Math.min(v, D.p.wr * h); st.vx -= st.vx / v * dv; st.vy -= st.vy / v * dv; }
      st.vx += ax * h; st.vy += ay * h; st.x += st.vx * h; st.y += st.vy * h;
      const R = RINK;
      if (st.x < R.x0 + RP) { st.x = R.x0 + RP; st.vx = Math.abs(st.vx) * .85; D.bots = D.t + .4; D.botsDir = [1, 0]; }
      if (st.x > R.x1 - RP) { st.x = R.x1 - RP; st.vx = -Math.abs(st.vx) * .85; D.bots = D.t + .4; D.botsDir = [-1, 0]; }
      if (st.y < R.y0 + RP) { st.y = R.y0 + RP; st.vy = Math.abs(st.vy) * .85; D.bots = D.t + .4; D.botsDir = [0, 1]; }
      if (st.y > R.y1 - RP) { st.y = R.y1 - RP; st.vy = -Math.abs(st.vy) * .85; D.bots = D.t + .4; D.botsDir = [0, -1]; }
      D.t += h;
    }
    if (D.t - D.laatsteSpoor >= .15) { D.spoor.push([st.x, st.y]); if (D.spoor.length > 60) D.spoor.shift(); D.laatsteSpoor = D.t; }
    if (D.t - D.hist.at(-1)[0] >= .1) { D.hist.push([D.t, Math.hypot(st.vx, st.vy) / PXM_PUCK]); if (D.hist.length > 400) D.hist.shift(); }
  },
  klaar: () => false,
  teken(D) {
    const R = RINK, st = D.st;
    let w = `<rect x="0" y="0" width="800" height="340" fill="#dde6ef"/>`;
    w += `<rect x="${R.x0 - 6}" y="${R.y0 - 6}" width="${R.x1 - R.x0 + 12}" height="${R.y1 - R.y0 + 12}" rx="70" fill="#f7fbff" stroke="#c2410c" stroke-width="6"/>`;
    w += `<defs><linearGradient id="scene-stroef" x2="0%" y2="100%"><stop stop-color="#f2f1e8"/><stop offset="1" stop-color="#d6dbcd"/></linearGradient><linearGradient id="scene-ijs" x2="16%" y2="100%"><stop stop-color="#fafdff"/><stop offset=".48" stop-color="#e1eef6"/><stop offset=".58" stop-color="#f5fbff"/><stop offset="1" stop-color="#deedf5"/></linearGradient></defs><rect x="${R.x0}" y="${R.y0}" width="${R.x1 - R.x0}" height="${R.y1 - R.y0}" rx="64" fill="${D.p.ruw ? 'url(#scene-stroef)' : 'url(#scene-ijs)'}" stroke="#fff" stroke-width="2"/>`;
    w += `<line x1="400" y1="${R.y0}" x2="400" y2="${R.y1}" stroke="#d1124e" stroke-width="5" opacity=".7"/><line x1="270" y1="${R.y0}" x2="270" y2="${R.y1}" stroke="#1d4fd8" stroke-width="5" opacity=".6"/><line x1="530" y1="${R.y0}" x2="530" y2="${R.y1}" stroke="#1d4fd8" stroke-width="5" opacity=".6"/>`;
    w += `<circle cx="400" cy="170" r="44" fill="none" stroke="#1d4fd8" stroke-width="2" opacity=".5"/><circle cx="400" cy="170" r="4" fill="#1d4fd8" opacity=".6"/>`;
    for (const [x, y] of [[150, 100], [150, 240], [650, 100], [650, 240]]) w += `<circle cx="${x}" cy="${y}" r="34" fill="none" stroke="#d1124e" stroke-width="2" opacity=".45"/><circle cx="${x}" cy="${y}" r="4" fill="#d1124e" opacity=".55"/>`;
    if (D.p.ruw) for (let i = 0; i < 80; i++) w += `<circle cx="${50 + (i * 97) % 700}" cy="${50 + (i * 53) % 240}" r="1.6" fill="#a8b2a0"/>`;
    D.spoor.forEach(([x, y], i) => w += `<circle cx="${f1(x)}" cy="${f1(y)}" r="5" fill="${INK}" opacity="${f1(.1 + .35 * i / D.spoor.length)}"/>`);
    w += `<ellipse cx="${f1(st.x + 2)}" cy="${f1(st.y + 3)}" rx="${RP + 1}" ry="${RP}" fill="#000" opacity=".15"/><circle cx="${f1(st.x)}" cy="${f1(st.y)}" r="${RP}" fill="#1d2433"/><circle cx="${f1(st.x - 3)}" cy="${f1(st.y - 4)}" r="${RP * .45}" fill="#fff" opacity=".18"/>`;
    const v = Math.hypot(st.vx, st.vy);
    const op = D.duw ? 16 / Math.max(v, 1) : 0;            // tijdens een duw schuift de snelheidspijl iets opzij
    if (v > 6) w += pijl(st.x - st.vy * op, st.y + st.vx * op, st.vx * .45, st.vy * .45, '#7d8899', 'snelheid', {dik: 3, lx: 0, ly: 0, max: 140});
    if (D.duw) w += pijl(st.x, st.y, D.duw.dx * DUW_PX, D.duw.dy * DUW_PX, KL.aandrijf, 'duwkracht', {dik: 6, tx: st.x + (D.duw.dy ? 22 : 0), ty: st.y + (D.duw.dx ? -22 : 0), anker: D.duw.dy ? 'start' : 'middle'});
    if (D.t < D.bots) w += pijl(st.x - D.botsDir[0] * RP, st.y - D.botsDir[1] * RP, D.botsDir[0] * 40, D.botsDir[1] * 40, KL.rem, 'kracht van de boarding', {dik: 5, anker: 'middle', tx: Math.min(700, Math.max(100, st.x + D.botsDir[0] * 40)), ty: st.y + (D.botsDir[1] ? D.botsDir[1] * 50 : -22)});
    w += `<text x="455" y="330" text-anchor="middle" class="scenetxt">bovenaanzicht · ${D.p.ruw ? 'ruwe ondergrond: veel wrijving' : 'glad ijs: bijna geen wrijving'} · boarding niet op schaal</text>` + krachtenschaal(60, 326, PUCK_NP);
    return w;
  },
  uitlees(D) { const v = Math.hypot(D.st.vx, D.st.vy) / PXM_PUCK; const r = v < .05 ? '–' : richting(D.st.vx, D.st.vy); return [['snelheid', `${G(v, 1)} m/s`], ['richting', r], ['kracht', D.duw ? 'duwkracht' : D.t < D.bots ? 'boarding' : 'geen (bijna)'], ['t', `${G(D.t, 1)} s`]]; },
  grafiek(D) { const t0 = D.hist[0][0]; grafiek({xnaam: 't (s)', ynaam: 'v (m/s)', xmax: Math.max(10, Math.ceil((D.t - t0) / 5) * 5), ymax: Math.max(3, ...D.hist.map(p => p[1])) * 1.15, series: [{naam: 'snelheid', kl: '#c2410c', pts: D.hist.map(p => [p[0] - t0, p[1]])}]}); },
};
function richting(vx, vy) { const a = Math.atan2(-vy, vx) * 180 / Math.PI; const r = ['naar rechts', 'schuin rechtsboven', 'naar boven', 'schuin linksboven', 'naar links', 'schuin linksonder', 'naar onder', 'schuin rechtsonder']; return r[((Math.round(a / 45) % 8) + 8) % 8]; }

/* ---------- 4. arbeid: kist schuiven of hijsen met een kraan ---------- */
function duwer(x, y, fase) {
  // iemand die voorover leunt en met gestrekte armen duwt; voeten op de grond (y)
  const heup = {x: x - 34, y: y - 72}, sch = {x: x - 8, y: y - 118}, been = (d, achter) => {
    const p = fase * 2 * Math.PI + d, vx = heup.x + Math.sin(p) * 22 - 6, vy = y - Math.max(0, Math.cos(p)) * 8;
    const kx = (heup.x + vx) / 2 + 10, ky = (heup.y + vy) / 2 - 2;
    return `<path d="M${f1(heup.x)} ${f1(heup.y)} L${f1(kx)} ${f1(ky)} L${f1(vx)} ${f1(vy)}" stroke="${achter ? '#22304a' : '#2f3a4f'}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M${f1(vx - 3)} ${f1(vy)} l14 0" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  };
  return been(Math.PI, true) +
    `<path d="M${f1(sch.x)} ${f1(sch.y)} L${f1(x + 2)} ${f1(y - 96)} L${f1(x + 14)} ${f1(y - 59)}" stroke="#b88566" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` +
    `<path d="M${f1(heup.x - 8)} ${f1(heup.y + 4)} Q${f1(heup.x - 6)} ${f1(sch.y + 10)} ${f1(sch.x - 4)} ${f1(sch.y - 6)} L${f1(sch.x + 10)} ${f1(sch.y + 6)} Q${f1(heup.x + 18)} ${f1(heup.y - 12)} ${f1(heup.x + 8)} ${f1(heup.y + 6)} Z" fill="#0f766e" stroke="${INK}" stroke-width="1.8"/>` +
    been(0, false) +
    `<path d="M${f1(sch.x + 2)} ${f1(sch.y + 4)} L${f1(x + 4)} ${f1(y - 94)} L${f1(x + 14)} ${f1(y - 65)}" stroke="url(#vt-huid)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` +
    `<circle cx="${f1(sch.x + 12)}" cy="${f1(sch.y - 16)}" r="11" fill="url(#vt-huid)" stroke="${INK}" stroke-width="1.5"/><path d="M${f1(sch.x + 2)} ${f1(sch.y - 20)} Q${f1(sch.x + 10)} ${f1(sch.y - 34)} ${f1(sch.x + 24)} ${f1(sch.y - 20)}" fill="#3a2a20"/>`;
}
function kraanTekening(xm, top, grond, trolley) {
  let s = `<rect x="${xm - 40}" y="${grond - 14}" width="80" height="14" fill="#7d8899" stroke="${INK}"/>`;
  // vakwerkmast
  s += `<rect x="${xm - 13}" y="${top}" width="26" height="${grond - 14 - top}" fill="none" stroke="#e0a800" stroke-width="4"/>`;
  for (let y = top; y < grond - 30; y += 22) s += `<path d="M${xm - 13} ${y} L${xm + 13} ${y + 22} M${xm + 13} ${y} L${xm - 13} ${y + 22}" stroke="#e0a800" stroke-width="2"/>`;
  // giek en contragiek
  s += `<rect x="${xm - 90}" y="${top - 16}" width="${trolley + 80 - xm + 90}" height="16" fill="none" stroke="#e0a800" stroke-width="3.5"/>`;
  for (let x = xm - 90; x < trolley + 80; x += 20) s += `<path d="M${x} ${top - 16} L${x + 10} ${top} L${x + 20} ${top - 16}" stroke="#e0a800" stroke-width="2" fill="none"/>`;
  s += `<path d="M${xm - 8} ${top - 16} L${xm} ${top - 44} L${xm + 8} ${top - 16} M${xm} ${top - 44} L${trolley + 70} ${top - 16} M${xm} ${top - 44} L${xm - 86} ${top - 16}" stroke="#7d8899" stroke-width="2" fill="none"/>`;
  s += `<rect x="${xm - 96}" y="${top - 2}" width="34" height="28" fill="#5b616b" stroke="${INK}"/><text x="${xm - 79}" y="${top + 17}" text-anchor="middle" style="font-size:10px;font-weight:700;fill:#fff">contra</text>`;
  s += `<rect x="${xm + 13}" y="${top}" width="30" height="24" rx="3" fill="#e0a800" stroke="${INK}"/><rect x="${xm + 18}" y="${top + 4}" width="18" height="12" fill="url(#vt-glas)" stroke="${INK}"/>`;
  s += `<rect x="${trolley - 12}" y="${top - 2}" width="24" height="10" fill="#5b616b" stroke="${INK}"/>`;
  return s;
}
const arbeidD = {
  naam: 'Arbeid: duwen en hijsen',
  init(D, o) {
    D.soort = o.soort || 'kist';
    if (D.soort === 'kist') D.p = {F: o.F ?? 200, s: o.s ?? 6, Fw: o.Fw ?? o.F ?? 200, m: o.m ?? 0}; else D.p = {m: o.m ?? 500, h: o.h ?? 12, g: o.g ?? 9.8};
    D.x = 0; D.v = 0; D.t = 0; D.hist = [[0, 0]];
  },
  doel: D => D.soort === 'kist' ? D.p.s : D.p.h,
  kracht: D => D.soort === 'kist' ? D.p.F : D.p.m * D.p.g,
  stap(D, dt) {
    // Normaal een constante snelheid. Is de duwkracht groter dan de wrijving (Fw en m in de opgave), dan versnelt de kist.
    if (D.soort === 'kist' && D.p.m) D.v += (D.p.F - D.p.Fw) / D.p.m * dt;
    const sp = D.soort !== 'kist' ? 1.2 : D.p.m ? D.v : 1; D.x = Math.min(arbeidD.doel(D), D.x + sp * dt); D.t += dt; if (D.x - D.hist.at(-1)[0] >= .1 || D.x >= arbeidD.doel(D)) D.hist.push([D.x, arbeidD.kracht(D) * D.x]);
  },
  klaar: D => D.x >= arbeidD.doel(D) - 1e-9,
  teken(D) {
    const F = arbeidD.kracht(D), W = F * D.x, vb = D.verberg || {};
    let w = '';
    if (D.soort === 'kist') {
      const gy = 268, X0 = 140, pxm = 56, X = s => X0 + s * pxm, kx = X(D.x);
      w += `<rect x="0" y="0" width="800" height="${gy}" fill="#f1ede6"/><rect x="0" y="${gy}" width="800" height="72" fill="#cdb592"/>`;
      w += foto('werkplaats', 0, 0, 800, gy, .46);
      for (let x = -40; x < 820; x += 80) w += `<line x1="${x}" y1="${gy}" x2="${x + 30}" y2="${gy + 72}" stroke="#b89c75" stroke-width="2"/>`;
      w += `<g class="as"><line x1="${X0}" y1="${gy + 38}" x2="${X(10)}" y2="${gy + 38}" stroke="${INK}" stroke-width="1.5"/>`;
      for (let k = 0; k <= 10; k++) w += `<line x1="${X(k)}" y1="${gy + 30}" x2="${X(k)}" y2="${gy + 46}" stroke="${INK}"/><text x="${X(k)}" y="${gy + 64}" text-anchor="middle">${vb.s ? '' : k}</text>`;
      w += `<text x="${X(10) + 18}" y="${gy + 43}" class="lbl">s (m)</text></g>`;
      if (!vb.s) w += `<line x1="${X(D.p.s)}" y1="${gy - 100}" x2="${X(D.p.s)}" y2="${gy}" stroke="#15803d" stroke-width="2" stroke-dasharray="6 5"/><text x="${X(D.p.s)}" y="${gy - 106}" text-anchor="middle" class="scenetxt" style="font-weight:700;fill:#15803d">eindpunt</text>`;
      // kist
      w += `<g transform="translate(${f1(kx)} ${gy})">${foto('kist', 0, -70, 84, 70, 1, true) || `<rect x="0" y="-70" width="84" height="70" rx="3" fill="#c6a06a" stroke="${INK}" stroke-width="2"/><path d="M0 -47 H84 M0 -23 H84" stroke="#8d6c43" stroke-width="2"/><path d="M4 -66 L80 -4 M80 -66 L4 -4" stroke="#8d6c43" stroke-width="3" opacity=".6"/>`}</g>`;
      w += duwer(kx - 14, gy, D.x / 1.2);
      w += pijl(kx, gy - 40, D.p.F * .45, 0, KL.aandrijf, `duwkracht F = ${N(D.p.F)}`, {anker: 'start', ly: -32, lx: -D.p.F * .45 - 8});
      const wl = vb.Fw ? VASTE_PIJL : D.p.Fw * .45;
      w += pijl(kx + 84, gy - 4, -wl, 0, KL.rem, `wrijvingskracht ${vb.Fw ? '?' : N(D.p.Fw)}`, {anker: 'start', lx: wl + 14, ly: 4});
      w += `<text x="20" y="28" class="scenetxt">${vb.Fw ? 'de kist schuift met constante snelheid' : D.p.F === D.p.Fw ? 'duwkracht = wrijvingskracht, dus nettokracht 0 N: de kist schuift met constante snelheid' : `duwkracht is groter dan wrijvingskracht: de kist versnelt${vb.net ? '' : `, nettokracht ${N(D.p.F - D.p.Fw)}`}`}</text>`;
      if (!vb.Fw) w += krachtenschaal(650, 118, .45);
    } else {
      const grond = 316, top = 70, pxm = 11.5, ly = grond - D.x * pxm, xl = 560;
      w += `<rect x="0" y="0" width="800" height="${grond}" fill="#eef4fa"/><rect x="0" y="${grond}" width="800" height="24" fill="#c9b18a"/>`;
      w += foto('bouwplaats', 0, 0, 800, grond, .45);
      w += `<rect x="640" y="${grond - D.p.h * pxm}" width="150" height="${D.p.h * pxm}" fill="#d9c7a8" stroke="#8d6c43" stroke-width="2"/>`;
      for (let y = grond - D.p.h * pxm + 14; y < grond - 6; y += 26) w += `<rect x="656" y="${y}" width="22" height="14" fill="#dcebf7" stroke="#8d6c43"/><rect x="700" y="${y}" width="22" height="14" fill="#dcebf7" stroke="#8d6c43"/><rect x="744" y="${y}" width="22" height="14" fill="#dcebf7" stroke="#8d6c43"/>`;
      w += `<text x="715" y="${grond - D.p.h * pxm - 8}" text-anchor="middle" class="scenetxt">verdieping op ${vb.h ? '?' : G(D.p.h)} m</text>`;
      w += kraanTekening(170, top, grond, xl);
      w += `<line x1="${xl}" y1="${top + 8}" x2="${xl}" y2="${f1(ly - 46)}" stroke="${INK}" stroke-width="2"/><path d="M${xl - 4} ${f1(ly - 46)} h8 v6 q0 8 -6 8" fill="none" stroke="${INK}" stroke-width="3"/>`;
      w += `<path d="M${xl} ${f1(ly - 40)} L${xl - 32} ${f1(ly - 22)} M${xl} ${f1(ly - 40)} L${xl + 32} ${f1(ly - 22)}" stroke="#5b616b" stroke-width="2"/>`;
      w += `<g transform="translate(${xl} ${f1(ly)})">`;
      const pallet = foto('bakstenen', -38, -32, 76, 32, 1, true);
      if (pallet) w += pallet;
      else {
        w += `<rect x="-38" y="-6" width="76" height="6" fill="#a8835a" stroke="${INK}"/>`;
        for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) w += `<rect x="${-36 + k * 18 + (r % 2) * 4}" y="${-22 - r * 8 + 6}" width="${r % 2 ? 14 : 17}" height="7" fill="#b5523b" stroke="#7a2e1f" stroke-width=".8"/>`;
      }
      w += `<text x="43" y="-10" style="font-size:12px;font-weight:700">${G(D.p.m, 0)} kg</text></g>`;
      // zo gekozen dat ook de pijl van Fz in beeld past als de last nog op de grond staat
      const np = 36 / ([2000, 5000, 10000].find(v => F <= v) || 20000);
      const kl = vb.F ? 26 : F * np;
      w += pijl(xl, ly - 42, 0, -kl, KL.hijs, `hijskracht ${vb.F ? '?' : N(F)}`, {anker: 'end', lx: -12, ly: 14});
      w += pijl(xl, ly - 14, 0, kl, KL.zw, `F<tspan baseline-shift="sub" style="font-size:9px">z</tspan> = m · g = ${vb.F ? '?' : N(F)}`, {anker: 'end', lx: -46, ly: -kl / 2});
      if (!vb.F) w += krachtenschaal(640, 24, np);
      // meetlat
      w += `<g class="as"><line x1="${xl + 90}" y1="${grond}" x2="${xl + 90}" y2="${grond - 20 * pxm}" stroke="${INK}" stroke-width="1.5"/>`;
      for (let k = 0; k <= 20; k += 2) w += `<line x1="${xl + 90}" y1="${f1(grond - k * pxm)}" x2="${xl + (k % 4 ? 96 : 100)}" y2="${f1(grond - k * pxm)}" stroke="${INK}"/>${k % 4 || vb.h ? '' : `<text x="${xl + 104}" y="${f1(grond - k * pxm + 5)}" style="font-size:12px">${k}</text>`}`;
      w += `<text x="${xl + 86}" y="${grond - 20 * pxm - 8}" class="lbl" style="font-size:12px">h (m)</text></g>`;
      w += `<text x="20" y="28" class="scenetxt">${vb.F ? '' : 'hijskracht = zwaartekracht: '}de last gaat met constante snelheid omhoog</text>`;
    }
    // arbeid-teller
    const Wmax = F * arbeidD.doel(D), bw = 300 * W / Wmax;
    w += `<g transform="translate(${D.soort === 'kist' ? 470 : 250} 50)"><rect x="0" y="0" width="${D.soort === 'kraan' ? 420 : 320}" height="${D.soort === 'kraan' ? 74 : 52}" rx="8" fill="#fff" stroke="#dbe3ec"/><text x="10" y="20" class="scenetxt" style="font-weight:700">${vb.W ? 'W = F · s = ?' : `W = F · s = ${N(F)} × ${G(D.x, 1)} m = ${J(W)}`}</text><rect x="10" y="30" width="300" height="12" rx="3" fill="#eef1f5"/>${vb.W ? '' : `<rect x="10" y="30" width="${f1(bw)}" height="12" rx="3" fill="${KL.W}"/>`}`;
    if (D.soort === 'kraan') w += `<text x="10" y="64" class="scenetxt">${vb.W ? '' : `E<tspan baseline-shift="sub" style="font-size:10px">z</tspan> = m · g · h = ${J(D.p.m * D.p.g * D.x)}: de arbeid is opgeslagen als zwaarte-energie`}</text>`;
    return w + '</g>';
  },
  uitlees(D) { const F = arbeidD.kracht(D), vb = D.verberg || {}; return D.soort === 'kist' ? [['kracht F', N(F)], ['afstand s', vb.s ? '?' : `${G(D.x, 1)} m`], ['arbeid W', vb.W ? '?' : J(F * D.x)], ['soort', 'duwen']] : [['hijskracht', vb.F ? '?' : N(F)], ['hoogte h', vb.h ? '?' : `${G(D.x, 1)} m`], ['arbeid W', vb.W ? '?' : J(F * D.x)], ['zwaarte-energie', vb.W ? '?' : J(F * D.x)]]; },
  grafiek(D) { const F = arbeidD.kracht(D), sMax = D.soort === 'kist' ? 10 : 20; if (D.verberg?.W) return grafiek({leeg: 'De grafiek verschijnt na je antwoord.'}); grafiek({xnaam: D.soort === 'kist' ? 's (m)' : 'h (m)', ynaam: 'W (J)', xmax: sMax, ymax: F * sMax, series: [{naam: 'arbeid', kl: KL.W, pts: D.hist}]}); },
};

/* ---------- 5. val: twee ballen van een toren ---------- */
const K_BAL = .5 * 1.2 * .47 * Math.PI * .11 * .11;
const val = {
  naam: 'Vallen: zwaarte-energie wordt bewegingsenergie',
  init(D, o) {
    D.p = {h: o.h ?? 20, g: o.g ?? 9.8, lucht: !!o.lucht, m: o.een ? [o.m1 ?? .5] : [o.m1 ?? .5, o.m2 ?? 5]};
    D.st = D.p.m.map(() => ({y: 0, v: 0, t: 0})); D.t = 0; D.hist = D.p.m.map(() => [[0, 0]]); D.na = 0;
  },
  pp: (D, i) => ({m: D.p.m[i], h: D.p.h, g: D.p.g, k: D.p.lucht ? K_BAL : 0}),
  stap(D, dt) {
    D.st = D.st.map((st, i) => st.y < D.p.h ? M.valStap(st, val.pp(D, i), dt) : st); D.t += dt;
    if (D.st.every(s => s.y >= D.p.h)) D.na += dt;
    if (D.t - D.hist[0].at(-1)[0] >= .05) D.st.forEach((st, i) => { if (st.y < D.p.h || D.hist[i].at(-1)[0] < st.t) D.hist[i].push([Math.min(D.t, st.t), st.v]); });
  },
  klaar: D => D.na > .4,
  teken(D) {
    const P = D.p, top = 50, grond = 306, pxm = (grond - top) / P.h, vb = D.verberg || {};
    let w = `<rect x="0" y="0" width="800" height="${grond}" fill="#eef4fa"/><rect x="0" y="${grond}" width="800" height="34" fill="#9bbf7a"/><path d="M0 ${grond} H800" stroke="#5f8a45" stroke-width="2"/>`;
    w += foto('toren', 0, 0, 800, grond, .30);
    w += `<path d="M60 ${grond} V${top + 14} L76 ${top} H250 V${top + 12} H96 V${grond} Z" fill="#d9c7a8" stroke="#8d6c43" stroke-width="2"/>`;
    for (let y = top + 30; y < grond - 20; y += 50) w += `<rect x="70" y="${y}" width="16" height="24" rx="3" fill="#dcebf7" stroke="#8d6c43"/>`;
    w += `<text x="160" y="${top - 10}" text-anchor="middle" class="scenetxt" style="font-size:13px">toren, ${G(P.h, 1)} m hoog</text>`;
    const kl = ['#f2c230', '#6b7480'], bx = D.st.length === 1 ? [272] : [212, 292], een = D.st.length === 1;
    // meetlat
    const lat = stap(P.h, 6);
    w += `<g class="as"><line x1="340" y1="${top}" x2="340" y2="${grond}" stroke="${INK}" stroke-width="1.5"/>`;
    for (let k = 0; k * lat <= P.h + 1e-9; k++) { const y = grond - k * lat * pxm; w += `<line x1="340" y1="${f1(y)}" x2="352" y2="${f1(y)}" stroke="${INK}"/><text x="356" y="${f1(y + 5)}" style="font-size:12px">${G(k * lat)}</text>`; }
    w += `<text x="356" y="${top - 14}" class="lbl" style="font-size:12px">h (m)</text></g>`;
    D.st.forEach((st, i) => {
      const y = top - 14 + st.y * pxm;
      w += `<g transform="translate(${bx[i]} ${f1(y + 14)})">${teken('bal', {straal: 14, kleur: kl[i], wiel: st.y * 1.5})}</g>`;
      w += `<text x="${bx[i]}" y="${f1(Math.max(top - 34, y - 24))}" text-anchor="middle" style="font-size:12px;font-weight:700">${een ? '' : 'AB'[i] + ': '}${vb.m ? '?' : G(P.m[i])} kg</text>`;
    });
    // energiestaven
    const E = D.st.map((st, i) => M.valEnergie(st, val.pp(D, i))), Emax = Math.max(...E.map(e => e.E0)), H = 210, by = 280;
    w += `<text x="580" y="28" text-anchor="middle" class="scenetxt" style="font-weight:700">${een ? 'Energie van de bal' : 'Energie van elke bal'}</text>`;
    E.forEach((e, i) => {
      const x = een ? 520 : 440 + i * 170, sc = H / Emax; let y = by;
      w += `<rect x="${x}" y="${by - H}" width="56" height="${H}" fill="#f6f8fb" stroke="#dbe3ec"/>`;
      [['Ez', e.Ez, 'E<tspan baseline-shift="sub" style="font-size:9px">z</tspan>'], ['Ek', e.Ek, 'E<tspan baseline-shift="sub" style="font-size:9px">k</tspan>'], ['Q', e.Q, 'warmte']].forEach(([k, val_, lab], j) => {
        const hgt = val_ * sc; y -= hgt;
        if (hgt > .3) w += `<rect x="${x}" y="${f1(y)}" width="56" height="${f1(hgt)}" fill="${KL[k]}"/>`;
        if (k !== 'Q' || P.lucht) w += `<text x="${x + 64}" y="${by - H + 16 + j * 20}" style="font-size:12px;font-weight:700" fill="${KL[k]}">${lab} ${vb.E ? '?' : J(val_)}</text>`;
      });
      w += `<text x="${x + 28}" y="${by + 20}" text-anchor="middle" style="font-size:13px;font-weight:700">${een ? 'de bal' : 'bal ' + 'AB'[i]}</text><text x="${x + 28}" y="${by + 36}" text-anchor="middle" style="font-size:12px">v = ${vb.v ? '?' : G(D.st[i].v, 1) + ' m/s'}</text>`;
    });
    if (P.lucht) w += `<text x="790" y="${grond + 26}" text-anchor="end" class="scenetxt" style="font-size:12px">met luchtwrijving: een deel wordt warmte</text>`;
    return w;
  },
  uitlees(D) { const vb = D.verberg || {}, een = D.st.length === 1; return [['t', `${G(D.t, 2)} s`], [een ? 'snelheid' : 'v bal A', vb.v ? '?' : `${G(D.st[0].v, 1)} m/s`], een ? ['massa', vb.m ? '?' : `${G(D.p.m[0])} kg`] : ['v bal B', vb.v ? '?' : `${G(D.st[1].v, 1)} m/s`], ['gevallen', `${G(D.st[0].y, 1)} m`]]; },
  grafiek(D) { if (D.verberg?.v) return grafiek({leeg: 'De grafiek verschijnt na je antwoord.'}); const T = Math.sqrt(2 * D.p.h / D.p.g) * (D.p.lucht ? 1.4 : 1.05); grafiek({xnaam: 't (s)', ynaam: 'v (m/s)', xmax: T, ymax: M.snelheidUitHoogte(D.p.h, D.p.g) * 1.1, series: D.hist.length === 1 ? [{naam: 'de bal', kl: '#c28a00', pts: D.hist[0]}] : [{naam: 'bal A', kl: '#c28a00', pts: D.hist[0]}, {naam: 'bal B', kl: '#5b616b', pts: D.hist[1], dash: '10 6'}]}); },
};

/* ---------- 6. pijp: skateboarder in een halfpipe ---------- */
const BAAN = M.halfpipe(3.5, 4), PXM_P = 62, CX = 400, GY = 318;
const WR = {geen: ['geen wrijving', 0], weinig: ['een beetje wrijving', .25], veel: ['veel wrijving', .8]};
const pijp = {
  naam: 'Skateboarder in een halfpipe',
  init(D, o) {
    D.p = {m: o.m ?? 50, g: o.g ?? 9.8, wr: WR[o.wr || 'geen'][1], wrKey: o.wr || 'geen'}; D.h0 = o.h ?? 2.5;
    D.st = {s: BAAN.sBijHoogte(D.h0), v: 0, t: 0}; D.t = 0;
    D.E0 = M.zwaarteEnergie(D.p.m, D.h0, D.p.g); D.hist = {Ez: [[0, D.E0]], Ek: [[0, 0]], Q: [[0, 0]]};
  },
  stap(D, dt) {
    D.st = M.pijpStap(D.st, D.p, BAAN, dt); D.t += dt;
    if (D.t - D.hist.Ez.at(-1)[0] >= .05) { const e = M.pijpEnergie(D.st, D.p, BAAN, D.E0); D.hist.Ez.push([D.t, e.Ez]); D.hist.Ek.push([D.t, e.Ek]); D.hist.Q.push([D.t, e.Q]); }
  },
  klaar: D => D.t >= 24 || (D.p.wr > 0 && D.t > 2 && Math.abs(D.st.v) < .02 && Math.abs(BAAN.helling(D.st.s)) < .02),
  teken(D) {
    const X = x => CX + x * PXM_P, Y = y => GY - y * PXM_P, vb = D.verberg || {};
    let w = `<rect x="0" y="0" width="800" height="340" fill="#eef4fa"/><rect x="0" y="${GY}" width="800" height="22" fill="#b9c2cc"/>`;
    w += foto('skatepark', 0, 0, 800, GY, .50);
    // de baan (dwarsdoorsnede), met dek aan beide kanten
    let d = `M${f1(X(-BAAN.vlak / 2 - BAAN.R - .9))} ${f1(Y(BAAN.R))} L${f1(X(-BAAN.vlak / 2 - BAAN.R))} ${f1(Y(BAAN.R))}`;
    for (let k = 0; k <= 80; k++) { const p = BAAN.pos(BAAN.L * k / 80); d += ` L${f1(X(p.x))} ${f1(Y(p.y))}`; }
    d += ` L${f1(X(BAAN.vlak / 2 + BAAN.R + .9))} ${f1(Y(BAAN.R))} V${GY} H${f1(X(-BAAN.vlak / 2 - BAAN.R - .9))} Z`;
    w += `<path d="${d}" fill="#d9c09a" stroke="#6b4a2a" stroke-width="2"/>`;
    const beton = foto('beton', 0, 0, 800, GY, .78);
    if (beton) w += `<defs><clipPath id="scene-halfpipe-mask"><path d="${d}"/></clipPath></defs><g clip-path="url(#scene-halfpipe-mask)">${beton}</g><path d="${d}" fill="none" stroke="#685d50" stroke-width="2"/>`;
    for (let k = 1; k < 8; k++) { const p = BAAN.pos(BAAN.L * k / 8); w += `<line x1="${f1(X(p.x))}" y1="${f1(Y(p.y) + 3)}" x2="${f1(X(p.x))}" y2="${GY}" stroke="#b89c75" stroke-width="2"/>`; }
    w += `<path d="M${f1(X(-BAAN.vlak / 2 - BAAN.R))} ${f1(Y(BAAN.R))} h-2 M${f1(X(BAAN.vlak / 2 + BAAN.R))} ${f1(Y(BAAN.R))}" stroke="#5b616b" stroke-width="6"/>`;
    // starthoogte
    if (!vb.h) w += `<line x1="20" y1="${f1(Y(D.h0))}" x2="780" y2="${f1(Y(D.h0))}" stroke="#c2410c" stroke-width="2" stroke-dasharray="8 6" opacity=".8"/><text x="${CX}" y="${f1(Y(D.h0) - 6)}" text-anchor="middle" style="font-size:12px;font-weight:700;fill:#c2410c;paint-order:stroke;stroke:#eef4fa;stroke-width:4px">starthoogte ${G(D.h0, 1)} m</text>`;
    // hoogteschaal
    w += `<g class="as"><line x1="24" y1="${GY}" x2="24" y2="${f1(Y(3.5))}" stroke="${INK}" stroke-width="1.5"/>`;
    for (let k = 0; k <= 3.5 + 1e-9; k += .5) w += `<line x1="24" y1="${f1(Y(k))}" x2="${k % 1 ? 30 : 34}" y2="${f1(Y(k))}" stroke="${INK}"/>${k % 1 || vb.h ? '' : `<text x="38" y="${f1(Y(k) + 5)}" style="font-size:12px">${k}</text>`}`;
    w += `<text x="20" y="${f1(Y(3.5) - 10)}" class="lbl" style="font-size:12px">h (m)</text></g>`;
    // de skater
    const p = BAAN.pos(D.st.s), r = D.st.v < -1e-3 ? -1 : 1;
    const board = teken('skateboarder', {x: X(p.x), y: Y(p.y), schaal: .85, richting: r, draai: -p.hoek * 180 / Math.PI, wiel: D.st.s / .03});
    const skater = foto('skater', -30, -130, 58, 112, 1, true);
    // Alleen de vaste lichaamshouding vervangen; dek, trucks, wielen en draaipunt blijven exact.
    const lichaam = board.indexOf('<path d="M-2 -62');
    w += skater && lichaam > 0 ? board.slice(0, lichaam) + skater + '</g>' : board;
    // energiestaven bovenin
    const e = M.pijpEnergie(D.st, D.p, BAAN, D.E0), BW = 190;
    w += `<g transform="translate(296 14)"><rect x="-10" y="-4" width="${BW + 140}" height="98" rx="8" fill="#fff" opacity=".92" stroke="#dbe3ec"/>`;
    [['Ez', e.Ez, 'E<tspan baseline-shift="sub" style="font-size:9px">z</tspan>'], ['Ek', e.Ek, 'E<tspan baseline-shift="sub" style="font-size:9px">k</tspan>'], ['Q', e.Q, 'warmte']].forEach(([k, val_, lab], j) => {
      w += `<text x="0" y="${18 + j * 26}" style="font-size:13px;font-weight:700" fill="${KL[k]}">${lab}</text><rect x="54" y="${6 + j * 26}" width="${BW}" height="16" rx="3" fill="#eef1f5"/><rect x="54" y="${6 + j * 26}" width="${f1(BW * val_ / D.E0)}" height="16" rx="3" fill="${KL[k]}"/><text x="${BW + 62}" y="${19 + j * 26}" style="font-size:12px;font-weight:700">${vb.E ? '?' : J(val_)}</text>`;
    });
    w += `</g>`;
    return w;
  },
  uitlees(D) { const e = M.pijpEnergie(D.st, D.p, BAAN, D.E0), vb = D.verberg || {}; return [['hoogte', vb.h ? '?' : `${G(e.h, 2)} m`], ['snelheid', vb.v ? '?' : `${G(Math.abs(D.st.v), 2)} m/s`], ['massa', `${G(D.p.m, 0)} kg`], ['wrijving', WR[D.p.wrKey][0]]]; },
  grafiek(D) { if (D.verberg?.E) return grafiek({leeg: 'De grafiek verschijnt na je antwoord.'}); grafiek({xnaam: 't (s)', ynaam: 'E (J)', xmax: Math.max(8, Math.ceil(D.t / 4) * 4), ymax: D.E0 * 1.08, series: [{naam: 'zwaarte-energie', kl: KL.Ez, pts: D.hist.Ez}, {naam: 'bewegingsenergie', kl: KL.Ek, pts: D.hist.Ek}, {naam: 'warmte', kl: KL.Q, pts: D.hist.Q, dash: '8 5'}]}); },
};

/* ---------- alleen bij Oefenen: één voertuig of persoon uit de vraag (#2415) ---------- */
/* o: vt, naam, m en F (optrekken vanuit stilstand) of v0 (constante snelheid). traag: hoeveel keer vertraagd de film loopt. */
const FIGUUR = {scooter: {schaal: 1, top: 138}, fietser: {schaal: .95, top: 142}, hardloper: {schaal: 1.05, top: 128}, skateboarder: {schaal: 1, top: 138}, bal: {schaal: 1, top: 48}};
const een = {
  naam: 'Bewegen met de waarden uit de vraag',
  init(D, o) {
    D.p = {vt: o.vt, naam: o.naam, m: o.m, F: o.F ?? 0, v0: o.v0 ?? 0, T: o.T ?? 4, traag: o.traag ?? 1};
    const P = D.p; D.a = P.F / P.m; D.st = {s: 0, v: P.v0}; D.t = 0; D.hist = [[0, P.v0]];
    D.sMax = (P.v0 * P.T + .5 * D.a * P.T * P.T) * 1.06;
  },
  stap(D, dt) { D.t = Math.min(D.p.T, D.t + dt / D.p.traag); D.st = {v: D.p.v0 + D.a * D.t, s: D.p.v0 * D.t + .5 * D.a * D.t * D.t}; if (D.t - D.hist.at(-1)[0] >= D.p.T / 60 || D.t >= D.p.T) D.hist.push([D.t, D.st.v]); },
  klaar: D => D.t >= D.p.T - 1e-9,
  teken(D) {
    const P = D.p, vb = D.verberg || {}, fig = FIGUUR[P.vt], y = 300, X0 = 130, X = s => X0 + s / D.sMax * 540, lat = stap(D.sMax, 7), {s, v} = D.st, x = X(s);
    let w = `<rect x="0" y="0" width="800" height="340" fill="${beeldBestand('weg') ? 'none' : '#eef4fa'}"/><rect x="0" y="${y + 2}" width="800" height="38" fill="${P.vt === 'hardloper' ? '#a8553c' : '#5f6875'}"/>`;
    for (let k = 0; k * lat <= D.sMax + 1e-9; k++) w += `<line x1="${f1(X(k * lat))}" y1="${y + 2}" x2="${f1(X(k * lat))}" y2="${y + 12}" stroke="#fff" stroke-width="2"/><text x="${f1(X(k * lat))}" y="${y + 30}" text-anchor="middle" style="font-size:12px;font-weight:700;fill:#fff">${G(k * lat)}</text>`;
    w += `<text x="792" y="${y + 30}" text-anchor="end" style="font-size:12px;font-weight:700;fill:#fff">s (m)</text>`;
    w += teken(P.vt, {x, y: y + 1, schaal: fig.schaal, wiel: wielHoek(s, MATEN[P.vt].wiel || .3), fase: P.vt === 'hardloper' ? s / MATEN.hardloper.pas : s / 5, start: P.vt === 'hardloper' && P.F ? 1 - Math.min(1, D.t / P.T * 2.5) : 0, straal: 18, kleur: P.vt === 'bal' ? '#f2f5f9' : undefined});
    if (P.F) { const np = 110 / [600, 1200].find(f => P.F <= f); w += pijl(x, y - fig.top * .5, P.F * np, 0, KL.aandrijf, `F<tspan baseline-shift="sub" style="font-size:9px">net</tspan> = ${N(P.F)}`, {anker: 'start', tx: x, ty: y - fig.top - 20}) + krachtenschaal(640, 42, np); }
    w += `<text x="20" y="26" class="scenetxt" style="font-weight:700">${P.naam}, m = ${G(P.m)} kg</text><text x="20" y="48" class="scenetxt">${P.F ? `${vb.a ? 'a = ?' : `a = F / m = ${G(P.F, 0)} / ${G(P.m)} = ${G(D.a)} m/s²`} · ` : ''}v = ${vb.v ? '?' : G(v, 1) + ' m/s'}</text>`;
    if (!P.F) w += `<text x="20" y="70" class="scenetxt">E<tspan baseline-shift="sub" style="font-size:9px">k</tspan><tspan> = ½ · m · v² = ${vb.E ? '?' : J(M.bewegingsEnergie(P.m, v))}</tspan></text>`;
    w += `<text x="790" y="20" text-anchor="end" class="scenetxt" style="font-weight:700">t = ${G(D.t, P.T < 1 ? 2 : 1)} s${P.traag > 1 ? ` · ${P.traag} × vertraagd` : ''}</text>`;
    return w;
  },
  uitlees(D) { const P = D.p, vb = D.verberg || {}; return [['t', `${G(D.t, P.T < 1 ? 2 : 1)} s`], ['snelheid', vb.v ? '?' : `${G(D.st.v, 1)} m/s`], ['massa', `${G(P.m)} kg`], P.F ? ['nettokracht', N(P.F)] : ['bewegingsenergie', vb.E ? '?' : J(M.bewegingsEnergie(P.m, D.st.v))]]; },
  grafiek(D) { if (D.verberg?.v) return grafiek({leeg: 'De grafiek verschijnt na je antwoord.'}); grafiek({xnaam: 't (s)', ynaam: 'v (m/s)', xmax: D.p.T, ymax: Math.max(D.p.v0, D.a * D.p.T) * 1.2, series: [{naam: D.p.naam.toLowerCase(), kl: '#c2410c', pts: D.hist}]}); },
};

/* ---------- alleen bij Oefenen: parachutist in vrije val, parachute nog dicht (#2415) ---------- */
/* Bij v = V_EIND is de luchtwrijving even groot als de zwaartekracht: F_l = m · g · (v / V_EIND)². */
const V_EIND = 55;
const para = {
  naam: 'Parachutist in vrije val',
  init(D, o) {
    const m = o.m, g = o.g ?? 9.8, Fz = m * g, Fl = o.Fl ?? Fz;
    D.p = {m, g, Fz, k: Fz / V_EIND ** 2, h: 1e9}; D.t = 0; D.st = {y: 0, v: Math.sqrt(Fl / D.p.k), t: 0}; D.hist = [[0, D.st.v]];
  },
  Fl: D => D.p.k * D.st.v ** 2,
  stap(D, dt) { D.st = M.valStap(D.st, D.p, dt); D.t += dt; if (D.t - D.hist.at(-1)[0] >= .1) D.hist.push([D.t, D.st.v]); },
  klaar: D => D.t >= 8,
  teken(D) {
    const P = D.p, vb = D.verberg || {}, Fl = para.Fl(D), Fn = P.Fz - Fl, np = .1, x = 400, y = 165, g_ = (n, t) => vb[n] ? '?' : t;
    let w = `<defs><linearGradient id="para-lucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9d8f2"/><stop offset="1" stop-color="#eef4fa"/></linearGradient></defs><rect x="0" y="0" width="800" height="340" fill="url(#para-lucht)"/>`;
    // wolken schuiven omhoog: zo zie je dat hij valt
    [[90, 40, 1], [250, 230, .7], [560, 120, .8], [700, 300, 1.1]].forEach(([cx, y0, s]) => { const cy = ((y0 - D.st.y * 6 * s) % 440 + 440) % 440 - 50; w += `<g transform="translate(${cx} ${f1(cy)}) scale(${s})" fill="#fff" opacity=".85"><ellipse rx="52" ry="16"/><circle cx="-18" cy="-10" r="17"/><circle cx="12" cy="-15" r="21"/></g>`; });
    // buik omlaag, armen en benen gespreid, parachute dicht op de rug
    w += `<g transform="translate(${x} ${y})" stroke-linecap="round" stroke-linejoin="round"><path d="M-30 0 L-62 -14 L-84 -34 M-30 4 L-66 -2 L-92 -20" fill="none" stroke="#22304a" stroke-width="12"/><path d="M32 0 L58 -8 L74 -34" fill="none" stroke="#1d4fd8" stroke-width="10"/><path d="M-36 -8 Q0 -16 38 -9 Q44 0 36 9 Q0 16 -36 9 Z" fill="#1d4fd8" stroke="${INK}" stroke-width="2"/><rect x="-22" y="-27" width="44" height="17" rx="6" fill="#c2410c" stroke="${INK}" stroke-width="2"/><circle cx="54" cy="-3" r="13" fill="#f2c230" stroke="${INK}" stroke-width="2"/><path d="M58 -8 h9 v8 h-9 Z" fill="#cfe4f5" stroke="${INK}" stroke-width="1.2"/></g>`;
    if (!vb.pijlen) {
      w += pijl(x, y, 0, vb.Fz ? VASTE_PIJL : P.Fz * np, KL.zw, `F<tspan baseline-shift="sub" style="font-size:9px">z</tspan> = ${g_('Fz', N(P.Fz))}`, {anker: 'start', tx: x + 14, ty: y + 62});
      w += pijl(x, y - 12, 0, -Fl * np, KL.lucht, `luchtwrijving ${N(Fl)}`, {anker: 'start', tx: x + 14, ty: y - 46});
      if (!vb.Fz) w += krachtenschaal(640, 42, np);
    }
    w += `<text x="20" y="26" class="scenetxt" style="font-weight:700">parachutist, m = ${G(P.m)} kg, parachute nog dicht</text><text x="20" y="48" class="scenetxt">${vb.pijlen ? 'constante snelheid' : `nettokracht ${g_('net', N(Fn))} · a = ${g_('a', `${G(Math.max(0, Fn) / P.m)} m/s²`)}`}</text>`;
    return w;
  },
  uitlees(D) { const vb = D.verberg || {}, Fl = para.Fl(D); return [['snelheid', vb.v ? '?' : `${G(D.st.v, 1)} m/s`], ['zwaartekracht', vb.Fz || vb.pijlen ? '?' : N(D.p.Fz)], ['luchtwrijving', vb.pijlen ? '?' : N(Fl)], ['nettokracht', vb.net || vb.pijlen ? '?' : N(D.p.Fz - Fl)]]; },
  grafiek(D) { if (D.verberg?.v) return grafiek({leeg: 'De grafiek verschijnt na je antwoord.'}); grafiek({xnaam: 't (s)', ynaam: 'v (m/s)', xmax: 8, ymax: 60, series: [{naam: 'snelheid', kl: '#c2410c', pts: D.hist}]}); },
};

const DEEL = {rit, trek, puck, arbeid: arbeidD, val, pijp, een, para};
const DKEYS_TL = ['rit', 'trek', 'puck', 'arbeid', 'val', 'pijp']; let DKEYS = DKEYS_TL; // te kiezen bij Vrij proberen

/* ---------- de animatielus ---------- */
let D = null, spelend = false, raf = 0, laatst = 0, tempo = 1;
function zet(key, o = {}) { stopSpel(); D = {key, o, verberg: o.verberg || {}}; DEEL[key].init(D, o); tekenAlles(); }
function tekenAlles() {
  if (!D) return;
  const S = DEEL[D.key];
  const scene = $('#scene');
  scene.innerHTML = voertuigDefs() + S.teken(D);
  // Een vaste wegachtergrond voorkomt dat het raster tijdens snelle SVG-frames flikkert.
  const landschap = (D.key === 'rit' || D.key === 'trek' || D.key === 'een') && beeldBestand('weg');
  const gloed = D.key === 'rit' ? .38 : .61;
  scene.style.backgroundImage = landschap ? `linear-gradient(rgba(238,244,250,${gloed}),rgba(238,244,250,${gloed})),url("${landschap}")` : '';
  scene.style.backgroundSize = landschap ? 'cover' : '';
  scene.style.backgroundPosition = landschap ? 'center bottom' : '';
  scene.setAttribute('aria-label', S.naam);
  $('#uitlees').innerHTML = S.uitlees(D).map(([k, v]) => `<div>${esc(k)}<b>${esc(v)}</b></div>`).join('');
  S.grafiek(D);
}
function stopSpel() { cancelAnimationFrame(raf); raf = 0; spelend = false; $('#speel').textContent = '▶ Afspelen'; }
function speel(aan) {
  if (!D) return;
  if (spelend && aan !== true) { stopSpel(); return; }
  if (spelend) return;
  const S = DEEL[D.key];
  if (S.klaar(D)) { DEEL[D.key].init(D, D.o); }
  if (REDUCED && D.key !== 'puck' && D.key !== 'rit') { let n = 0; while (!S.klaar(D) && n++ < 4000) S.stap(D, .02); tekenAlles(); return; }
  spelend = true; $('#speel').textContent = '❚❚ Pauze'; laatst = performance.now();
  const lus = nu => {
    if (!spelend) return;
    const dt = Math.max(0, Math.min(.05, (nu - laatst) / 1000)) * tempo; laatst = nu; // rAF-tijd kan net vóór performance.now() liggen
    S.stap(D, dt); tekenAlles();
    if (S.klaar(D)) { stopSpel(); naAfloop(); window.OefenlabAfspeel?.klaar('#vgo'); return; }
    raf = requestAnimationFrame(lus);
  };
  raf = requestAnimationFrame(lus);
}
let naAfloop = () => {};
$('#speel').onclick = () => speel();
$('#opnieuw').onclick = () => { stopSpel(); if (D) { const vb = D.verberg; DEEL[D.key].init(D, D.o); D.verberg = vb; tekenAlles(); } };
$('#tempo').onchange = e => { tempo = Number(e.target.value); };
document.addEventListener('visibilitychange', () => { if (document.hidden) stopSpel(); });

/* ---------- tabbladen ---------- */
let TAB = 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => kiesTab(b.dataset.tab));
function kiesTab(t) { TAB = t; stopSpel(); clearTimeout(speelAlles); document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t))); render(); }
function render() { document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q); $('#score').hidden = !(TAB === 'oefen' && Q); ({oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg})[TAB](); }

/* =====================================================================
   OEFENEN – leerpad met negen onderdelen
   ===================================================================== */
const LEVELS_TL = [
  {id: 1, title: 'Voortstuwen en tegenwerken', ex: 'luchtwrijving · rolwrijving', desc: 'Welke krachten werken op een voertuig, en hoe maak je ze kleiner?'},
  {id: 2, title: 'Nettokracht', ex: 'F_net = voortstuwend − tegenwerkend', desc: 'Bereken de nettokracht. Versneld, constant of vertraagd?'},
  {id: 3, title: 'Traagheid', ex: 'grote massa = grote traagheid', desc: 'Optrekken, afremmen en van richting veranderen.'},
  {id: 4, title: 'F = m · a', ex: 'F = m · a', desc: 'Reken met nettokracht, massa en versnelling.'},
  {id: 5, title: 'Arbeid', ex: 'W = F · s', desc: 'Duwen, trekken en hijsen. 1 J = 1 Nm.'},
  {id: 6, title: 'Zwaarte-energie', ex: 'E_z = m · g · h', desc: 'Energie door hoogte.'},
  {id: 7, title: 'Bewegingsenergie', ex: 'E_k = ½ · m · v²', desc: 'Energie door snelheid.'},
  {id: 8, title: 'Energie omzetten', ex: 'E_z boven = E_k onder', desc: 'Halfpipe, vallende bal, twee ballen.'},
  {id: 9, title: 'Alles door elkaar', ex: 'kies zelf de formule', desc: 'Opgaven uit alle onderdelen.'},
];
/* havo en vwo 3: extra onderdelen (eigen opgaven). Havo rekent met g = 9,81 m/s², vwo 3 met 9,8. */
const LEVELS_VWO = [
  {id: 11, title: 'Weerstand uit een tabel', ex: 'constante snelheid: F_a = F_w', desc: 'Luchtwrijving aflezen, topsnelheid en versnelling.'},
  {id: 12, title: 'Vrije val', get ex() { return `a = g = ${gS()} m/s²`; }, desc: 'Vallen met en zonder luchtwrijving.'},
  {id: 13, title: 'Actie, reactie en schuifwrijving', ex: 'actie = −reactie', desc: 'Derde wet van Newton en schuifwrijving.'},
  {id: 14, title: 'Luchtwrijvingsformule (verdieping)', ex: 'F = ½ · c_w · ρ · A · v²', desc: 'Verdieping: rekenen met de luchtwrijving.'},
];
const LEVELS_HAVO = [...LEVELS_VWO.slice(0, 3), {id: 15, title: 'Gewicht en de wetten van Newton', ex: 'F_net = m · a', desc: 'Weegschaal in een lift, en optrekken met wrijving.'}];
const NIVEAUS = [{id: 'tl', naam: 'vmbo-TL', ook: ['vmbo']}, {id: 'havo', naam: 'havo', extra: 'vrije val, actie en reactie, schuifwrijving en gewicht'}, {id: 'vwo', naam: 'vwo 3', ook: ['vwo3'], extra: 'luchtwrijving, vrije val, actie en reactie'}];
let NIV = 'tl';
const gN = () => NIV === 'havo' ? G_HAVO : 9.8, gS = () => NIV === 'havo' ? '9,81' : '9,8';
const levelsVan = n => ({tl: LEVELS_TL, havo: LEVELS_TL.concat(LEVELS_HAVO), vwo: LEVELS_TL.concat(LEVELS_VWO)})[n];
/* Label bij een stap of onderdeel dat niet op elk niveau voorkomt: "vanaf havo", "vwo 3" of alleen "havo". */
const nivLabel = heeft => heeft('havo') && !heeft('vwo') ? ' <span class="nivlabel">havo</span>' : Niveau.label(NIVEAUS, NIV, heeft);
let LEVELS = LEVELS_TL.slice();
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;
const nrVan = id => LEVELS.findIndex(l => l.id === id) + 1;

const num = (l, a, unit, hint, uitleg, tol) => ({l, a, unit, hint, uitleg, tol});
const mc = (l, opts, a, hint, uitleg) => ({l, opts, a, hint, uitleg});
const schud = l => { const c = l.slice(); for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c; };
const mcVraag = (q, beeld) => ({ask: q[0], big: 'Kies het goede antwoord.', t: q[4].split('. ')[0].replace(/\.$/, ''), beeld, stappen: [mc('Kies.', schud(q[1]), q[1][0], q[3], q[4])]});
const gTxt = g => g === 10 ? 'Gebruik g = 10 N/kg.' : 'Gebruik g = 9,8 N/kg.';

const MAAK = {
  1() {
    const q = kies([
      ['Een fietser trapt. Welke kracht zorgt ervoor dat de fiets vooruitgaat?', ['de aandrijfkracht', 'de luchtwrijving', 'de rolwrijving'], 0, 'Welke kracht werkt in de bewegingsrichting?', 'De aandrijfkracht (voortstuwende kracht) werkt in de bewegingsrichting. Luchtwrijving en rolwrijving werken tegen.', ['rit', {vt: 'fietser'}]],
      ['Waardoor ontstaat luchtwrijving?', ['Het voertuig moet de lucht voor zich opzij duwen.', 'De banden en de weg vervormen.', 'De remblokken wrijven tegen het wiel.'], 0, 'Kijk naar de lucht vóór het voertuig.', 'Luchtwrijving ontstaat doordat het voertuig de lucht voor zich opzij moet duwen.', ['rit', {vt: 'auto', v: 20, Fa: 350}]],
      ['Waardoor ontstaat rolwrijving?', ['De banden en de ondergrond vervormen tijdens het rijden.', 'Het voertuig duwt de lucht opzij.', 'De motor wordt warm.'], 0, 'Denk aan wat er met een band gebeurt op de weg.', 'Rolwrijving ontstaat doordat de banden en de ondergrond vervormen tijdens het rijden.', ['rit', {vt: 'auto', banden: 'zacht'}]],
      ['Hoe maakt een fietser de luchtwrijving kleiner?', ['gebukt gaan zitten (stroomlijnen)', 'de banden harder oppompen', 'harder gaan trappen'], 0, 'Luchtwrijving hangt af van de vorm.', 'Gebukt zitten is stroomlijnen: de fietser duwt minder lucht opzij. De luchtwrijving wordt kleiner.', ['rit', {vt: 'fietser', strak: true, v: 8}]],
      ['Hoe maak je de rolwrijving van een fiets kleiner?', ['de banden hard oppompen', 'gebukt gaan zitten', 'een dakkoffer weghalen'], 0, 'Rolwrijving ontstaat doordat banden vervormen.', 'Een harde band vervormt minder. De rolwrijving wordt kleiner. Een glad wegdek helpt ook.', ['rit', {vt: 'fietser'}]],
      ['Een auto rijdt steeds harder. Wat gebeurt er met de luchtwrijving?', ['die wordt groter', 'die blijft gelijk', 'die wordt kleiner'], 0, 'Hoe sneller je gaat, hoe meer lucht je per seconde opzij duwt.', 'De luchtwrijving wordt groter als de snelheid groter wordt. Bij twee keer zo snel is hij zelfs ongeveer vier keer zo groot.', ['rit', {vt: 'auto', Fa: 900}]],
      ['Welke twee krachten zijn tegenwerkende krachten?', ['luchtwrijving en rolwrijving', 'aandrijfkracht en luchtwrijving', 'aandrijfkracht en rolwrijving'], 0, 'Tegenwerkende krachten werken tegen de bewegingsrichting in.', 'Luchtwrijving en rolwrijving werken tegen de beweging in. De aandrijfkracht is voortstuwend.', ['rit', {vt: 'fietser', v: 6}]],
      ['Een vrachtwagen krijgt een spoiler op het dak van de cabine. Welke kracht wordt daardoor kleiner?', ['de luchtwrijving', 'de rolwrijving', 'de aandrijfkracht'], 0, 'Een spoiler verandert de vorm.', 'De spoiler stroomlijnt de vrachtwagen. De luchtwrijving wordt kleiner, dus hij gebruikt minder brandstof.', ['rit', {vt: 'vrachtwagen', strak: true, v: 22}]],
      ['Wat is een ander woord voor voortstuwende kracht?', ['aandrijfkracht', 'wrijvingskracht', 'zwaartekracht'], 0, 'Welke kracht drijft het voertuig aan?', 'Voortstuwende kracht en aandrijfkracht betekenen hetzelfde.', ['rit', {vt: 'fietser'}]],
      ['Op welke ondergrond is de rolwrijving van een fiets het kleinst?', ['glad asfalt', 'klinkers', 'een zandpad'], 0, 'Hoe gladder de weg, hoe minder vervorming.', 'Op glad asfalt is de rolwrijving het kleinst. Op klinkers en zand vervormen band en ondergrond meer.', ['rit', {vt: 'fietser', weg: 'klinker'}]],
    ]);
    return mcVraag(q, {deel: q[5][0], o: q[5][1]});
  },
  2() {
    const vt = kies(['fietser', 'auto', 'vrachtwagen']), soort = kies(['versneld', 'constant', 'vertraagd', 'uitrollen']);
    const T = {fietser: [[8, 10, 12, 15], [4, 5, 6], [10, 15, 20], 6], auto: [[300, 350, 400], [120, 150, 180], [200, 300, 400], 22], vrachtwagen: [[1800, 2200, 2600], [900, 1000, 1200], [1500, 2000, 3000], 22]}[vt];
    const Fl = kies(T[0]), Fr = kies(T[1]), ext = kies(T[2]), tw = Fl + Fr;
    const Fa = soort === 'versneld' ? tw + ext : soort === 'constant' ? tw : soort === 'vertraagd' ? Math.max(T[2][0], tw - ext) : 0;
    const Fn = Fa - tw, naam = {fietser: 'een fietser', auto: 'een auto', vrachtwagen: 'een vrachtwagen'}[vt];
    const juist = Fn > 0 ? 'versneld' : Fn === 0 ? 'met constante snelheid' : 'vertraagd';
    const ask = soort === 'uitrollen' ? `Op ${naam} werken een luchtwrijving van ${G(Fl, 0)} N en een rolwrijving van ${G(Fr, 0)} N. ${vt === 'fietser' ? 'De fietser stopt met trappen' : 'De bestuurder laat het gas los'}: de aandrijfkracht is 0 N.` : `Op ${naam} werken een aandrijfkracht van ${G(Fa, 0)} N, een luchtwrijving van ${G(Fl, 0)} N en een rolwrijving van ${G(Fr, 0)} N.`;
    return {ask, big: 'Bereken de nettokracht. Hoe beweegt het voertuig?', t: `F_net = ${G(Fa, 0)} − ${G(tw, 0)} → ${G(Math.abs(Fn), 0)} N, ${juist}`,
      beeld: {deel: 'rit', o: {vt, v: T[3], vast: {Fa, Fl, Fr}, verberg: {net: 1}}},
      stappen: [num('Totale tegenwerkende kracht in N', tw, 'N', 'Tel de luchtwrijving en de rolwrijving op.', `${G(Fl, 0)} + ${G(Fr, 0)} = ${G(tw, 0)} N.`, .5),
        num('Grootte van de nettokracht in N', Math.abs(Fn), 'N', 'Nettokracht = voortstuwende kracht − tegenwerkende kracht. Vul de grootte in (zonder min).', Fn === 0 ? `${G(Fa, 0)} − ${G(tw, 0)} = 0 N: de krachten zijn in evenwicht.` : `${G(Fa, 0)} − ${G(tw, 0)} = ${G(Fn, 0)} N. De nettokracht is ${G(Math.abs(Fn), 0)} N, ${Fn > 0 ? 'in de bewegingsrichting' : 'tegen de bewegingsrichting in'}.`, .5),
        mc('Hoe beweegt het voertuig?', ['versneld', 'met constante snelheid', 'vertraagd'], juist, 'In de bewegingsrichting: versneld. 0 N: constant. Tegen de bewegingsrichting: vertraagd.', `Een nettokracht ${Fn > 0 ? 'in de bewegingsrichting geeft een versnelde beweging' : Fn === 0 ? 'van 0 N geeft een constante snelheid' : 'tegen de bewegingsrichting geeft een vertraagde beweging'}.`)]};
  },
  3() {
    const q = kies([
      ['Een lege en een volle vrachtwagen trekken op met dezelfde nettokracht. Welke versnelt het snelst?', ['de lege vrachtwagen', 'de volle vrachtwagen', 'ze versnellen even snel'], 0, 'Welke heeft de kleinste massa?', 'De lege vrachtwagen heeft minder massa en dus minder traagheid. Met dezelfde nettokracht krijgt hij een grotere versnelling (a = F / m).', ['trek', {m1: 1200, m2: 12000, verberg: {a: 1}}]],
      ['Wat betekent traagheid?', ['Hoe moeilijk het is om de snelheid of de bewegingsrichting van een voorwerp te veranderen.', 'Hoe langzaam een voorwerp beweegt.', 'Hoe lang een voorwerp doorrolt als de motor uit staat.'], 0, 'Het gaat om veranderen van snelheid of richting.', 'Traagheid geeft aan hoe moeilijk het is om de snelheid of de bewegingsrichting te veranderen. Hoe groter de massa, hoe groter de traagheid.', ['trek', {}]],
      ['Een auto en een vrachtwagen rijden even hard. Ze remmen met dezelfde remkracht. Welke heeft de langste remweg?', ['de vrachtwagen', 'de auto', 'ze hebben dezelfde remweg'], 0, 'Welke heeft de grootste massa?', 'De vrachtwagen heeft een veel grotere massa. Met dezelfde remkracht is zijn vertraging veel kleiner, dus zijn remweg is langer.', ['trek', {modus: 'afremmen', F: 9000, verberg: {a: 1}}]],
      ['Een puck glijdt over glad ijs. Er werkt (bijna) geen kracht op. Wat doet de puck?', ['Hij gaat rechtdoor met constante snelheid.', 'Hij gaat steeds langzamer tot hij stilstaat.', 'Hij gaat steeds sneller.'], 0, 'Zonder nettokracht verandert de snelheid niet.', 'Zonder nettokracht blijft de snelheid gelijk: de puck gaat rechtdoor met constante snelheid.', ['puck', {vx: 140, vy: 0, x: 120}]],
      ['Je geeft een glijdende puck een duw van opzij. Wat gebeurt er?', ['Hij verandert van richting.', 'Hij gaat alleen sneller in dezelfde richting.', 'Er gebeurt niets.'], 0, 'De kracht werkt niet in de bewegingsrichting, maar van opzij.', 'Een nettokracht van opzij laat een voorwerp van richting veranderen.', ['puck', {vx: 150, vy: 0, x: 100, y: 230, script: [[1, 0, -1]]}]],
      ['Een auto rijdt 80 km/h. De nettokracht is 0 N. Wat gebeurt er met de snelheid?', ['Die blijft 80 km/h.', 'Die neemt af.', 'Die neemt toe.'], 0, 'Nettokracht 0 N betekent a = 0 m/s².', 'Als de nettokracht 0 N is, is de versnelling 0 m/s². De snelheid blijft 80 km/h.', ['rit', {vt: 'auto', v: 22.2, vast: {Fa: 400, Fl: 260, Fr: 140}, verberg: {soort: 1}}]],
      ['Wanneer is de versnelling a = 0 m/s²?', ['als de nettokracht 0 N is', 'als de aandrijfkracht 0 N is', 'als de massa heel groot is'], 0, 'Kijk naar F = m · a.', 'a = F / m. Als de nettokracht 0 N is, is ook a = 0 m/s²: de snelheid blijft gelijk.', ['rit', {vt: 'fietser', v: 6, vast: {Fa: 16, Fl: 11, Fr: 5}, verberg: {net: 1}}]],
      ['Welk voorwerp heeft de grootste traagheid?', ['een volgeladen vrachtwagen', 'een fietser', 'een tennisbal'], 0, 'Traagheid hangt af van de massa.', 'Hoe groter de massa, hoe groter de traagheid. De volle vrachtwagen heeft de grootste massa.', ['trek', {m2: 40000}]],
      ['Een auto remt hard. Waarom schuift een tas op de achterbank naar voren?', ['De tas heeft traagheid: hij beweegt door met de oude snelheid.', 'De remkracht duwt de tas naar voren.', 'De luchtwrijving duwt de tas naar voren.'], 0, 'Werkt er een kracht naar voren op de tas?', 'Op de tas werkt geen kracht naar voren. Door zijn traagheid beweegt hij gewoon door met de oude snelheid, terwijl de auto afremt.', ['trek', {modus: 'afremmen'}]],
    ]);
    return mcVraag(q, {deel: q[5][0], o: q[5][1]});
  },
  4() {
    const vorm = kies(['a', 'F', 'm', 'twee', 'rem']);
    if (vorm === 'a') { const c = kies([['Een scooter met berijder', 180, 540, 'scooter'], ['Een auto', 1200, 3000], ['Een vrachtwagen', 15000, 7500], ['Een fietser met fiets', 90, 135, 'fietser']]), a = c[2] / c[1];
      return {ask: `${c[0]} (m = ${G(c[1], 0)} kg) trekt op met een nettokracht van ${G(c[2], 0)} N.`, big: 'Bereken de versnelling.', t: `a = ${G(c[2], 0)} / ${G(c[1], 0)} = ${G(a)} m/s²`, beeld: c[3] ? {deel: 'een', o: {vt: c[3], naam: c[0].replace('Een ', ''), m: c[1], F: c[2], verberg: {a: 1, v: 1}}} : {deel: 'trek', o: {F: c[2], m1: c[1] < 2000 ? c[1] : 1200, m2: c[1] >= 2000 ? c[1] : 12000, verberg: {a: 1, v: 1}}},
        stappen: [num('a in m/s²', a, 'm/s²', 'Schrijf F = m · a om: a = F / m.', `a = ${G(c[2], 0)} / ${G(c[1], 0)} = ${G(a)} m/s².`)]}; }
    if (vorm === 'F') { const m = kies([800, 1000, 1200, 1500]), a = kies([1.5, 2, 2.5, 3]);
      return {ask: `Een auto van ${G(m, 0)} kg versnelt met ${G(a)} m/s².`, big: 'Hoe groot is de nettokracht op de auto?', t: `F = ${G(m, 0)} × ${G(a)} = ${G(m * a, 0)} N`, beeld: {deel: 'trek', o: {F: m * a, m1: m, verberg: {a: 1, F: 1}}},
        stappen: [num('F in N', m * a, 'N', 'F = m · a.', `F = ${G(m, 0)} × ${G(a)} = ${G(m * a, 0)} N.`)]}; }
    if (vorm === 'm') { const a = kies([.5, .8, 1, 1.25]), m = kies([8000, 10000, 12000, 16000]), F = a * m;
      return {ask: `Een vrachtwagen krijgt een nettokracht van ${G(F, 0)} N. De versnelling is ${G(a)} m/s².`, big: 'Hoe groot is de massa van de vrachtwagen?', t: `m = ${G(F, 0)} / ${G(a)} = ${G(m, 0)} kg`, beeld: {deel: 'trek', o: {F, m2: m, alleen: 1, verberg: {a: 1, m: 1}}},
        stappen: [num('m in kg', m, 'kg', 'Schrijf F = m · a om: m = F / a.', `m = ${G(F, 0)} / ${G(a)} = ${G(m, 0)} kg.`)]}; }
    if (vorm === 'twee') { const m = kies([900, 1000, 1200]), ve = kies([15, 20, 25]), t = kies([5, 8, 10]), a = ve / t;
      return {ask: `Een auto van ${G(m, 0)} kg trekt in ${t} s op van 0 tot ${ve} m/s.`, big: 'Bereken de versnelling en daarna de nettokracht.', t: `a = ${G(a)} m/s², F = ${G(m * a, 0)} N`, beeld: {deel: 'trek', o: {F: m * a, m1: m, verberg: {a: 1, F: 1}}},
        stappen: [num('a in m/s²', a, 'm/s²', 'a = Δv / t.', `a = ${ve} / ${t} = ${G(a)} m/s².`), num('F in N', m * a, 'N', 'F = m · a.', `F = ${G(m, 0)} × ${G(a)} = ${G(m * a, 0)} N.`)]}; }
    const m = kies([10000, 12000, 15000]), vb = kies([15, 20]), t = kies([8, 10]), a = vb / t;
    return {ask: `Een vrachtwagen van ${G(m, 0)} kg remt in ${t} s af van ${vb} m/s tot stilstand.`, big: 'Bereken de vertraging en de remkracht (de nettokracht).', t: `a = ${G(a)} m/s², F = ${G(m * a, 0)} N`, beeld: {deel: 'trek', o: {modus: 'afremmen', v0: vb, F: m * a, m2: m, alleen: 1, verberg: {a: 1, F: 1, v: 1}}},
      stappen: [num('vertraging a in m/s²', a, 'm/s²', 'a = Δv / t, met Δv = v_b − 0.', `a = ${vb} / ${t} = ${G(a)} m/s².`), num('F in N', m * a, 'N', 'F = m · a.', `F = ${G(m, 0)} × ${G(a)} = ${G(m * a, 0)} N.`)]};
  },
  5() {
    const vorm = kies(['kist', 'kist', 'hijs', 'fiets', 'terug', 'geen']);
    if (vorm === 'kist') { const F = kies([150, 200, 250, 300]), s = kies([3, 4, 5, 6, 8]);
      return {ask: `Iemand duwt een kist ${s} m over de vloer met een kracht van ${F} N.`, big: 'Bereken de arbeid.', t: `W = ${F} × ${s} = ${G(F * s, 0)} J`, beeld: {deel: 'arbeid', o: {soort: 'kist', F, s, verberg: {W: 1}}},
        stappen: [num('W in J', F * s, 'J', 'W = F · s, met F in N en s in m.', `W = ${F} × ${s} = ${G(F * s, 0)} J.`)]}; }
    if (vorm === 'hijs') { const m = kies([200, 400, 500, 800, 1000]), h = kies([5, 8, 10, 12, 15]), F = m * 10;
      return {ask: `Een kraan hijst een pallet stenen van ${G(m, 0)} kg met constante snelheid ${h} m omhoog. ${gTxt(10)}`, big: 'Bereken de hijskracht en de arbeid.', t: `F = ${G(F, 0)} N, W = ${G(F * h, 0)} J`, beeld: {deel: 'arbeid', o: {soort: 'kraan', m, h, g: 10, verberg: {W: 1, F: 1}}},
        stappen: [num('Hijskracht F in N', F, 'N', 'Bij hijzen met constante snelheid is de hijskracht gelijk aan de zwaartekracht: F = m · g.', `F = ${G(m, 0)} × 10 = ${G(F, 0)} N.`), num('W in J', F * h, 'J', 'W = F · s, met s = de hoogte.', `W = ${G(F, 0)} × ${h} = ${G(F * h, 0)} J.`)]}; }
    if (vorm === 'fiets') { const F = kies([15, 20, 25]), km = kies([2, 3, 5]);
      return {ask: `Een fietser rijdt met constante snelheid ${km} km. De aandrijfkracht is ${F} N.`, big: 'Bereken de arbeid die de fietser verricht.', t: `W = ${F} × ${G(km * 1000, 0)} = ${G(F * km * 1000, 0)} J`, beeld: {deel: 'rit', o: {vt: 'fietser', v: 7, vast: {Fa: F, Fl: F - 5, Fr: 5}}},
        stappen: [num('s in m', km * 1000, 'm', '1 km = 1 000 m.', `${km} km = ${G(km * 1000, 0)} m.`), num('W in J', F * km * 1000, 'J', 'W = F · s.', `W = ${F} × ${G(km * 1000, 0)} = ${G(F * km * 1000, 0)} J.`)]}; }
    if (vorm === 'terug') { const F = kies([200, 250, 300, 400]), s = kies([3, 4, 5, 6]);
      return {ask: `Iemand verricht ${G(F * s, 0)} J arbeid door een kist met een kracht van ${F} N te duwen.`, big: 'Over welke afstand is de kist geduwd?', t: `s = ${G(F * s, 0)} / ${F} = ${s} m`, beeld: {deel: 'arbeid', o: {soort: 'kist', F, s, verberg: {W: 1, s: 1}}},
        stappen: [num('s in m', s, 'm', 'Schrijf W = F · s om: s = W / F.', `s = ${G(F * s, 0)} / ${F} = ${s} m.`)]}; }
    return mcVraag(['In welke situatie verricht je géén arbeid?', ['Je houdt een zware tas stil vast.', 'Je tilt een tas op van de grond.', 'Je duwt een kist over de vloer.'], 0, 'Arbeid = kracht × afgelegde afstand.', 'Als de tas niet beweegt, is de afstand 0 m. Dan is W = F · 0 = 0 J.'], {deel: 'arbeid', o: {soort: 'kraan', m: 300, h: 6}});
  },
  6() {
    const vorm = kies(['skater', 'toren', 'appel', 'terug']), g = kies([10, 9.8]);
    if (vorm === 'skater') { const m = kies([45, 50, 55, 60, 70]), h = kies([2.5, 3, 3.5]), E = m * g * h;
      return {ask: `Een skateboarder (m = ${m} kg) staat stil op de rand van een halfpipe van ${G(h)} m hoog. ${gTxt(g)}`, big: 'Bereken zijn zwaarte-energie ten opzichte van de bodem.', t: `E_z = ${m} × ${G(g)} × ${G(h)} = ${G(E, 0)} J`, beeld: {deel: 'pijp', o: {m, h, g, verberg: {E: 1, v: 1}}},
        stappen: [num('E_z in J', E, 'J', 'E_z = m · g · h.', `E_z = ${m} × ${G(g)} × ${G(h)} = ${G(E, 0)} J.`)]}; }
    if (vorm === 'toren') { const m = kies([.5, 1, 2, 5]), h = kies([10, 20, 25, 40]), E = m * g * h;
      return {ask: `Een bal van ${G(m)} kg ligt bovenop een toren van ${h} m. ${gTxt(g)}`, big: 'Bereken de zwaarte-energie van de bal ten opzichte van de grond.', t: `E_z = ${G(m)} × ${G(g)} × ${h} = ${G(E, 1)} J`, beeld: {deel: 'val', o: {een: true, m1: m, h, g, verberg: {E: 1, v: 1}}},
        stappen: [num('E_z in J', E, 'J', 'E_z = m · g · h.', `E_z = ${G(m)} × ${G(g)} × ${h} = ${G(E, 1)} J.`)]}; }
    if (vorm === 'appel') { const gr = kies([150, 200, 250]), h = kies([2, 3, 4]), m = gr / 1000, E = m * 10 * h;
      return {ask: `Een appel van ${gr} g hangt ${h} m boven de grond. ${gTxt(10)}`, big: 'Bereken de zwaarte-energie van de appel.', t: `E_z = ${G(m, 3)} × 10 × ${h} = ${G(E)} J`, beeld: {deel: 'val', o: {een: true, m1: m, h: Math.max(5, h), g: 10, verberg: {E: 1, v: 1, m: 1}}},
        stappen: [num('m in kg', m, 'kg', '1 kg = 1000 g.', `${gr} g = ${G(m, 3)} kg.`, .001), num('E_z in J', E, 'J', 'E_z = m · g · h.', `E_z = ${G(m, 3)} × 10 × ${h} = ${G(E)} J.`)]}; }
    const m = kies([2, 4, 5, 8]), h = kies([1.5, 2, 2.5]), E = m * 10 * h;
    return {ask: `Een doos van ${m} kg staat op een plank. Hij heeft ${G(E)} J zwaarte-energie ten opzichte van de vloer. ${gTxt(10)}`, big: 'Hoe hoog hangt de plank?', t: `h = ${G(E)} / (${m} × 10) = ${G(h)} m`, beeld: {deel: 'arbeid', o: {soort: 'kraan', m, h, g: 10, verberg: {W: 1, h: 1}}},
      stappen: [num('h in m', h, 'm', 'Schrijf E_z = m · g · h om: h = E_z / (m · g).', `h = ${G(E)} / (${m} × 10) = ${G(h)} m.`)]};
  },
  7() {
    const vorm = kies(['ms', 'ms', 'kmh', 'twee', 'massa']);
    if (vorm === 'ms') { const c = kies([['Een hardloper', 60, 8, 'hardloper'], ['Een fietser met fiets', 80, 6, 'fietser'], ['Een voetbal', .45, 20, 'bal'], ['Een skateboarder', 50, 6, 'skateboarder'], ['Een scooter met berijder', 180, 12, 'scooter']]), E = .5 * c[1] * c[2] ** 2;
      return {ask: `${c[0]} (m = ${G(c[1])} kg) heeft een snelheid van ${c[2]} m/s.`, big: 'Bereken de bewegingsenergie.', t: `E_k = 0,5 × ${G(c[1])} × ${c[2]}² = ${G(E, 1)} J`, beeld: {deel: 'een', o: {vt: c[3], naam: c[0].replace('Een ', ''), m: c[1], v0: c[2], verberg: {E: 1}}},
        stappen: [num('E_k in J', E, 'J', 'E_k = ½ · m · v². Eerst v², dan × m, dan × 0,5.', `E_k = 0,5 × ${G(c[1])} × ${c[2]}² = 0,5 × ${G(c[1])} × ${c[2] ** 2} = ${G(E, 1)} J.`)]}; }
    if (vorm === 'kmh') { const m = kies([800, 1000, 1200]), k = kies([36, 54, 72, 90]), v = k / 3.6, E = .5 * m * v * v;
      return {ask: `Een auto van ${G(m, 0)} kg rijdt ${k} km/h.`, big: 'Bereken de bewegingsenergie.', t: `${k} km/h = ${G(v)} m/s, E_k = ${G(E, 0)} J`, beeld: {deel: 'rit', o: {vt: 'auto', v, vast: {Fa: 300, Fl: 180, Fr: 120}, verberg: {ms: 1}}},
        stappen: [num('v in m/s', v, 'm/s', 'Van km/h naar m/s: deel door 3,6.', `${k} / 3,6 = ${G(v)} m/s.`, .01), num('E_k in J', E, 'J', 'E_k = ½ · m · v², met v in m/s.', `E_k = 0,5 × ${m} × ${G(v)}² = ${G(E, 0)} J.`)]}; }
    if (vorm === 'twee') return mcVraag(['Een auto gaat twee keer zo hard rijden. Hoeveel keer zo groot wordt de bewegingsenergie?', ['4 keer zo groot', '2 keer zo groot', 'even groot'], 0, 'In E_k = ½ · m · v² staat v in het kwadraat.', 'v staat in het kwadraat: 2² = 4. De bewegingsenergie wordt 4 keer zo groot. Daarom is hard rijden zo gevaarlijk.'], {deel: 'rit', o: {vt: 'auto', Fa: 900}});
    return mcVraag(['Een lege en een volle vrachtwagen rijden even hard. De volle heeft twee keer zoveel massa. Hoe groot is zijn bewegingsenergie?', ['2 keer zo groot', '4 keer zo groot', 'even groot'], 0, 'In E_k = ½ · m · v² staat m niet in het kwadraat.', 'E_k is evenredig met de massa: twee keer zoveel massa geeft twee keer zoveel bewegingsenergie.'], {deel: 'trek', o: {}});
  },
  8() {
    const vorm = kies(['pijp', 'pijp', 'toren', 'tweeballen', 'omhoog']);
    if (vorm === 'pijp') { const m = kies([45, 50, 55, 60]), h = kies([2, 2.5, 3, 3.5]), g = 9.8, E = m * g * h, v = Math.sqrt(2 * g * h);
      return {ask: `Een skateboarder (m = ${m} kg) start stilstaand op ${G(h)} m hoogte in een halfpipe. Verwaarloos de wrijving. ${gTxt(g)}`, big: 'Bereken zijn snelheid op het laagste punt.', t: `E_z = ${G(E, 0)} J = E_k onder → v = ${G(v, 1)} m/s`, beeld: {deel: 'pijp', o: {m, h, g, verberg: {E: 1, v: 1}}},
        stappen: [num('E_z bovenaan in J', E, 'J', 'E_z = m · g · h.', `E_z = ${m} × 9,8 × ${G(h)} = ${G(E, 0)} J.`), num('E_k op het laagste punt in J', E, 'J', 'Zonder wrijving is alle zwaarte-energie omgezet in bewegingsenergie.', `E_k onder = E_z boven = ${G(E, 0)} J.`), num('v in m/s', v, 'm/s', 'E_k = ½ · m · v², dus v² = E_k / (0,5 · m). Neem daarna de wortel.', `v² = ${G(E, 0)} / (0,5 × ${m}) = ${G(v * v, 1)}, dus v = √${G(v * v, 1)} = ${G(v, 1)} m/s.`, Math.max(.05, v * .02))]}; }
    if (vorm === 'toren') { const m = kies([.5, 1, 2]), h = kies([20, 45, 80]), g = 10, E = m * g * h, v = Math.sqrt(2 * g * h);
      return {ask: `Een bal van ${G(m)} kg valt van een toren van ${h} m. Verwaarloos de luchtwrijving. ${gTxt(g)}`, big: 'Bereken de snelheid waarmee de bal de grond raakt.', t: `E_z = ${G(E, 0)} J → v = ${G(v, 1)} m/s`, beeld: {deel: 'val', o: {een: true, m1: m, h, g, verberg: {E: 1, v: 1}}},
        stappen: [num('E_z bovenaan in J', E, 'J', 'E_z = m · g · h.', `E_z = ${G(m)} × 10 × ${h} = ${G(E, 0)} J.`), num('E_k vlak boven de grond in J', E, 'J', 'Alle zwaarte-energie wordt bewegingsenergie.', `E_k = ${G(E, 0)} J.`), num('v in m/s', v, 'm/s', 'v² = E_k / (0,5 · m). Neem de wortel.', `v² = ${G(E, 0)} / (0,5 × ${G(m)}) = ${G(v * v, 0)}, v = ${G(v, 1)} m/s.`, Math.max(.05, v * .02))]}; }
    if (vorm === 'tweeballen') { const h = kies([20, 45]), m1 = .5, m2 = 5, g = 10, E1 = m1 * g * h, E2 = m2 * g * h;
      return {ask: `Bal A (${G(m1)} kg) en bal B (${m2} kg) vallen tegelijk van een toren van ${h} m. Verwaarloos de luchtwrijving. ${gTxt(g)}`, big: 'Vergelijk de snelheid en de bewegingsenergie vlak boven de grond.', t: `even snel, maar E_k(B) = ${G(E2, 0)} J en E_k(A) = ${G(E1, 0)} J`, beeld: {deel: 'val', o: {m1, m2, h, g, verberg: {E: 1, v: 1}}},
        stappen: [mc('Welke bal heeft vlak boven de grond de grootste snelheid?', ['bal A', 'bal B', 'ze zijn even snel'], 'ze zijn even snel', 'Reken v uit met m · g · h = ½ · m · v². Wat gebeurt er met m?', 'In m · g · h = ½ · m · v² valt de massa weg: v = √(2 · g · h). Beide ballen zijn even snel.'),
          num('E_k van bal B vlak boven de grond in J', E2, 'J', 'E_k onder = E_z boven = m · g · h.', `E_k = ${m2} × 10 × ${h} = ${G(E2, 0)} J. Bal A heeft maar ${G(E1, 0)} J: tien keer zo weinig.`)]}; }
    const m = kies([40, 50, 60]), v = kies([5, 6, 7]), g = 10, E = .5 * m * v * v, h = E / (m * g);
    return {ask: `Een skateboarder (m = ${m} kg) rijdt onderin een halfpipe met ${v} m/s. Verwaarloos de wrijving. ${gTxt(g)}`, big: 'Hoe hoog komt hij aan de andere kant?', t: `E_k = ${G(E, 0)} J → h = ${G(h)} m`, beeld: {deel: 'pijp', o: {m, h: Math.min(3.5, h), g, verberg: {E: 1, v: 1, h: 1}}},
      stappen: [num('E_k onderin in J', E, 'J', 'E_k = ½ · m · v².', `E_k = 0,5 × ${m} × ${v}² = ${G(E, 0)} J.`), num('h in m', h, 'm', 'Bovenaan is alle bewegingsenergie zwaarte-energie: h = E_z / (m · g).', `h = ${G(E, 0)} / (${m} × 10) = ${G(h)} m.`, .02)]};
  },
};
MAAK[9] = () => MAAK[rnd(2, 8)]();
const tabel = (kop, rijen) => `<table class="vtabel"><tr><th>${kop[0]}</th>${rijen.map(r => `<td>${r[0]}</td>`).join('')}</tr><tr><th>${kop[1]}</th>${rijen.map(r => `<td>${r[1]}</td>`).join('')}</tr></table>`;
MAAK[11] = () => {
  const vt = kies(['auto', 'auto', 'fietser']), A = vt === 'auto' ? {k: kies([.3, .4, .5]), R: kies([150, 200, 250]), vs: [10, 20, 30, 40], m: kies([900, 1000, 1200]), naam: 'een auto'} : {k: kies([.25, .5]), R: kies([4, 5, 6]), vs: [4, 6, 8, 10], m: kies([75, 80, 90]), naam: 'een wielrenner met fiets'};
  const Fl = v => A.k * v * v, rij = A.vs.map(v => [v, G(Fl(v), 0)]), vorm = kies(['top', 'som', 'acc', 'kwadraat']), i = rnd(1, 3), v = A.vs[i];
  const ask = `Voor ${A.naam} is de luchtwrijving gemeten bij verschillende snelheden:${tabel(['v (m/s)', 'F (N)'], rij)}De rolwrijving is steeds ${A.R} N.`;
  const rb = (Fa, vv, meer = {}) => ({deel: 'rit', o: {vt, v: vv, vast: {Fa, Fl: Fl(vv), Fr: A.R}, verberg: {net: 1, ...meer}}}), beeld = rb(Fl(A.vs[1]) + A.R, A.vs[1]);
  if (vorm === 'top') { const Fa = Fl(v) + A.R;
    return {ask: ask + ` De aandrijfkracht is ${G(Fa, 0)} N.`, big: 'Bij welke snelheid rijdt het voertuig met constante snelheid?', t: `F_a = F_w bij ${v} m/s`, beeld: rb(Fa, v, {Fl: 1, v: 1}),
      stappen: [num('Luchtwrijving bij die constante snelheid in N', Fl(v), 'N', 'Constante snelheid: aandrijfkracht = luchtwrijving + rolwrijving. Trek de rolwrijving af.', `${G(Fa, 0)} − ${A.R} = ${G(Fl(v), 0)} N.`, .5),
        num('Snelheid in m/s', v, 'm/s', 'Zoek in de tabel bij welke snelheid de luchtwrijving zo groot is.', `Bij ${v} m/s is de luchtwrijving ${G(Fl(v), 0)} N. Dan is de nettokracht 0 N: constante snelheid.`, .1)]}; }
  if (vorm === 'som') return {ask, big: `Hoe groot is de totale tegenwerkende kracht bij ${v} m/s?`, t: `F_w = ${G(Fl(v) + A.R, 0)} N`, beeld: rb(Fl(v) + A.R, v, {Fa: 1}),
    stappen: [num('Totale tegenwerkende kracht in N', Fl(v) + A.R, 'N', 'Lees de luchtwrijving af en tel de rolwrijving erbij op.', `${G(Fl(v), 0)} + ${A.R} = ${G(Fl(v) + A.R, 0)} N.`, .5)]};
  if (vorm === 'acc') { const Fa = Math.ceil((Fl(A.vs[3]) + A.R) / 10) * 10, Fn = Fa - Fl(v) - A.R, a = Fn / A.m;
    return {ask: ask + ` De massa is ${G(A.m, 0)} kg en de aandrijfkracht is ${G(Fa, 0)} N.`, big: `Bereken de versnelling bij ${v} m/s.`, t: `a = ${G(Fn, 0)} / ${G(A.m, 0)} = ${G(a)} m/s²`, beeld: rb(Fa, v),
      stappen: [num('Nettokracht in N', Fn, 'N', 'Nettokracht = aandrijfkracht − luchtwrijving − rolwrijving.', `${G(Fa, 0)} − ${G(Fl(v), 0)} − ${A.R} = ${G(Fn, 0)} N.`, .5),
        num('Versnelling in m/s²', a, 'm/s²', 'a = F_net : m.', `a = ${G(Fn, 0)} / ${G(A.m, 0)} = ${G(a, 3)} m/s².`, Math.max(.005, a * .02))]}; }
  const q = mcVraag(['Wat gebeurt er met de luchtwrijving als de snelheid twee keer zo groot wordt?', ['die wordt vier keer zo groot', 'die wordt twee keer zo groot', 'die blijft gelijk'], 0, 'Zoek in de tabel twee snelheden waarvan de ene het dubbele is van de andere.', 'De luchtwrijving hangt af van v². Twee keer zo snel geeft 2² = 4 keer zoveel luchtwrijving. De rolwrijving hangt bijna niet af van de snelheid.'], beeld);
  return Object.assign(q, {ask, big: q.ask + ' Kies het goede antwoord.'});
};
MAAK[12] = () => {
  const vorm = kies(['v', 'v', 't', 'para', 'zwaar', 'maan', 'eind']), g = gN();
  if (vorm === 'v') { const tt = kies([.5, 1, 1.5, 2, 2.5, 3]), v = g * tt;
    return {ask: `Je laat een steen vallen vanuit stilstand. Verwaarloos de luchtwrijving. Gebruik g = ${gS()} m/s².`, big: `Hoe groot is de snelheid na ${G(tt)} s?`, t: `v = ${gS()} × ${G(tt)} = ${G(v)} m/s`, beeld: {deel: 'val', o: {een: true, m1: 1, h: 45, g, verberg: {v: 1, E: 1}}},
      stappen: [num('v in m/s', v, 'm/s', `Bij een vrije val is a = g = ${gS()} m/s². Elke seconde komt er ${gS()} m/s bij: v = g · t.`, `v = ${gS()} × ${G(tt)} = ${G(v)} m/s.`, .05)]}; }
  if (vorm === 't') { const v = g * kies([.5, 1, 1.5, 2, 2.5]), tt = v / g;
    return {ask: `Een bal valt vanuit stilstand. Verwaarloos de luchtwrijving. Gebruik g = ${gS()} m/s².`, big: `Na hoeveel seconden is de snelheid ${G(v)} m/s?`, t: `t = ${G(v)} / ${gS()} = ${G(tt)} s`, beeld: {deel: 'val', o: {een: true, m1: .5, h: 45, g, verberg: {v: 1, E: 1}}},
      stappen: [num('t in s', tt, 's', 'v = g · t, dus t = v : g.', `t = ${G(v)} / ${gS()} = ${G(tt)} s.`, .02)]}; }
  if (vorm === 'para') { const m = kies([60, 70, 80, 90]), Fz = m * g, Fl = kies([200, 300, 400, 500]), Fn = Fz - Fl, a = Fn / m;
    return {ask: `Een parachutist (m = ${m} kg, met uitrusting) valt. Op dit moment is de luchtwrijving ${Fl} N. Gebruik g = ${gS()} N/kg.`, big: 'Bereken de versnelling op dit moment.', t: `a = ${G(Fn, 0)} / ${m} = ${G(a)} m/s²`, beeld: {deel: 'para', o: {m, g, Fl, verberg: {Fz: 1, net: 1, a: 1, v: 1}}},
      stappen: [num('F_z in N', Fz, 'N', `F_z = m · g, met g = ${gS()} N/kg.`, `F_z = ${m} × ${gS()} = ${G(Fz, 0)} N.`, .5),
        num('F_net in N', Fn, 'N', 'De zwaartekracht wijst omlaag, de luchtwrijving omhoog. Trek af.', `${G(Fz, 0)} − ${Fl} = ${G(Fn, 0)} N, omlaag.`, .5),
        num('a in m/s²', a, 'm/s²', 'a = F_net : m.', `a = ${G(Fn, 0)} / ${m} = ${G(a)} m/s². Dat is minder dan ${gS()} m/s², door de luchtwrijving.`, .02)]}; }
  if (vorm === 'zwaar') return mcVraag(['Een bal van 0,5 kg en een bal van 5 kg (even groot) vallen tegelijk van dezelfde hoogte. Er is geen luchtwrijving. Welke is het eerst beneden?', ['ze komen tegelijk aan', 'de bal van 5 kg', 'de bal van 0,5 kg'], 0, 'Kijk naar a = F : m. De zware bal heeft een grotere zwaartekracht, maar ook een grotere massa.', 'De zware bal krijgt tien keer zoveel zwaartekracht, maar heeft ook tien keer zoveel massa. a = F : m = g is voor beide gelijk: ze vallen even snel.'], {deel: 'val', o: {m1: .5, m2: 5, h: 20, g}});
  if (vorm === 'maan') return mcVraag(['Een astronaut laat op de maan een hamer en een veer tegelijk vallen. Op de maan is geen lucht. Wat zie je?', ['ze komen tegelijk op de grond', 'de hamer is het eerst beneden', 'de veer blijft zweven'], 0, 'Zonder lucht is er geen luchtwrijving.', 'Zonder luchtwrijving vallen alle voorwerpen met dezelfde versnelling. Op de maan is die 1,6 m/s². Ze komen tegelijk aan.'], {deel: 'val', o: {m1: .1, m2: 2, h: 20, g: 1.6}});
  return mcVraag(['Een parachutist valt al een tijdje met een constante snelheid. Wat is juist?', ['De luchtwrijving is even groot als de zwaartekracht.', 'De zwaartekracht is groter dan de luchtwrijving.', 'Er werkt geen zwaartekracht meer.'], 0, 'Constante snelheid: hoe groot is de nettokracht dan?', 'Bij een constante snelheid is de nettokracht 0 N. De luchtwrijving omhoog is dan even groot als de zwaartekracht omlaag.'], {deel: 'para', o: {m: 80, g, verberg: {pijlen: 1}}});
};
MAAK[13] = () => {
  const vorm = kies(['paar', 'paar', 'constant', 'kist', 'start', 'schaats']);
  const kist = (F, o) => ({deel: 'arbeid', o: {soort: 'kist', F, s: 4, ...o}});
  if (vorm === 'paar') { const q = kies([
      ['Je staat op een skateboard en duwt tegen een muur. Wat gebeurt er?', ['De muur duwt jou even hard terug, dus jij rolt achteruit.', 'De muur duwt niet terug, want hij beweegt niet.', 'Jij duwt harder, dus de muur beweegt.']],
      ['Een raket stoot gassen met grote kracht naar achteren uit. Wat duwt de raket vooruit?', ['de gassen die terugduwen op de raket', 'de lucht achter de raket', 'de zwaartekracht']],
      ['Een appel hangt aan een boom. De aarde trekt aan de appel. Wat is de reactiekracht?', ['de appel trekt aan de aarde', 'de tak trekt aan de appel', 'de normaalkracht op de appel']],
      ['Een vrachtwagen botst op een fietser. Welke kracht is groter: die van de vrachtwagen op de fietser of die van de fietser op de vrachtwagen?', ['ze zijn even groot', 'die op de fietser', 'die op de vrachtwagen']],
    ]); return mcVraag([q[0], q[1], 0, 'Actie en reactie zijn even groot en tegengesteld. Ze werken op twee verschillende voorwerpen.', 'Derde wet van Newton: oefent voorwerp A een kracht uit op B, dan oefent B een even grote, tegengestelde kracht uit op A.' + (q[1][0] === 'ze zijn even groot' ? ' De fietser krijgt wel een veel grotere versnelling, want zijn massa is veel kleiner.' : '')], {deel: 'puck', o: {}}); }
  if (vorm === 'constant') { const F = kies([80, 120, 150, 200, 240]);
    return {ask: `Je duwt een kist met een constante snelheid over de vloer. Je duwt horizontaal met ${F} N.`, big: 'Hoe groot is de schuifwrijving op de kist?', t: `F_w = ${F} N`, beeld: kist(F, {verberg: {W: 1, Fw: 1}}),
      stappen: [num('Schuifwrijving in N', F, 'N', 'Constante snelheid: de nettokracht is 0 N.', `De duwkracht en de schuifwrijving zijn even groot: ${F} N.`, .5)]}; }
  if (vorm === 'kist') { const m = kies([20, 25, 40, 50]), F = kies([150, 200, 250]), Fw = kies([60, 80, 100]), Fn = F - Fw, a = Fn / m;
    return {ask: `Je duwt een kist van ${m} kg horizontaal met ${F} N. De schuifwrijving is ${Fw} N.`, big: 'Bereken de versnelling van de kist.', t: `a = ${Fn} / ${m} = ${G(a)} m/s²`, beeld: kist(F, {Fw, m, verberg: {W: 1, net: 1}}),
      stappen: [num('F_net in N', Fn, 'N', 'Nettokracht = duwkracht − schuifwrijving.', `${F} − ${Fw} = ${Fn} N.`, .5), num('a in m/s²', a, 'm/s²', 'a = F_net : m.', `a = ${Fn} / ${m} = ${G(a)} m/s².`, .02)]}; }
  if (vorm === 'start') { const m = kies([60, 65, 70, 75]), F = kies([600, 750, 900]), a = F / m;
    return {ask: `Een sprinter (${m} kg) duwt bij de start met zijn voeten ${F} N naar achteren tegen het startblok. Verwaarloos de wrijving.`, big: 'Bereken de versnelling van de sprinter.', t: `a = ${F} / ${m} = ${G(a)} m/s²`, beeld: {deel: 'een', o: {vt: 'hardloper', naam: 'sprinter', m, F, T: .4, traag: 8, verberg: {a: 1, v: 1}}},
      stappen: [mc('Welke kracht duwt de sprinter naar voren?', ['het startblok op de sprinter', 'de sprinter op het startblok', 'de zwaartekracht'], 'het startblok op de sprinter', 'Zoek de reactiekracht: wie duwt er terug?', `Het startblok duwt even hard terug: ${F} N naar voren.`),
        num('a in m/s²', a, 'm/s²', 'a = F : m.', `a = ${F} / ${m} = ${G(a)} m/s².`, .05)]}; }
  return mcVraag(['Een schaatser zet zich af. Welke kracht duwt de schaatser vooruit?', ['de kracht van het ijs op de schaats', 'de kracht van de schaats op het ijs', 'de luchtwrijving'], 0, 'De schaats duwt schuin naar achteren tegen het ijs. Wat doet het ijs terug?', 'De schaats duwt tegen het ijs. Het ijs duwt even hard terug op de schaats: die reactiekracht duwt de schaatser vooruit.'], {deel: 'puck', o: {}});
};
MAAK[14] = () => {
  const vorm = kies(['F', 'F', 'v', 'A']), rho = 1.2, beeld = {deel: 'rit', o: {vt: 'fietser', v: 8}};
  if (vorm === 'F') { const cw = kies([.3, .9]), A = cw < .5 ? kies([2, 2.2]) : kies([.4, .5]), v = cw < .5 ? kies([20, 25, 30]) : kies([8, 10, 12]), F = .5 * cw * rho * A * v * v;
    return {ask: `${cw < .5 ? 'Een auto' : 'Een wielrenner'} heeft c_w = ${G(cw)} en een frontaal oppervlak A = ${G(A)} m². De dichtheid van lucht is ρ = 1,2 kg/m³. De snelheid is ${v} m/s.`, big: 'Bereken de luchtwrijving.', t: `F = ${G(F, 1)} N`, beeld: {deel: 'rit', o: {vt: cw < .5 ? 'auto' : 'fietser', v, vast: {Fa: F, Fl: F, Fr: 0}, verberg: {net: 1, Fa: 1, Fl: 1}}},
      stappen: [num('Luchtwrijving in N', F, 'N', 'F = ½ · c_w · ρ · A · v². Reken eerst v² uit.', `F = 0,5 × ${G(cw)} × 1,2 × ${G(A)} × ${v}² = ${G(F, 1)} N.`, Math.max(.1, F * .01))]}; }
  if (vorm === 'v') { const cw = .9, A = .5, Fa = kies([24, 43.2, 67.5]), v = Math.sqrt(Fa / (.5 * cw * rho * A));
    return {ask: `Een wielrenner heeft c_w = 0,9 en A = 0,5 m². De dichtheid van lucht is ρ = 1,2 kg/m³. Hij trapt met een aandrijfkracht van ${G(Fa, 1)} N. Verwaarloos de rolwrijving.`, big: 'Bereken zijn topsnelheid.', t: `v = ${G(v, 1)} m/s`, beeld: {deel: 'rit', o: {vt: 'fietser', v, vast: {Fa, Fl: Fa, Fr: 0}, verberg: {net: 1, Fl: 1, v: 1}}},
      stappen: [num('Luchtwrijving bij de topsnelheid in N', Fa, 'N', 'Bij de topsnelheid is de nettokracht 0 N.', `Luchtwrijving = aandrijfkracht = ${G(Fa, 1)} N.`, .1),
        num('v in m/s', v, 'm/s', 'v² = F : (½ · c_w · ρ · A). Neem daarna de wortel.', `v² = ${G(Fa, 1)} / (0,5 × 0,9 × 1,2 × 0,5) = ${G(v * v, 1)}, dus v = ${G(v, 1)} m/s.`, .1)]}; }
  return mcVraag(['Een fietser gaat rechtop zitten. Zijn frontaal oppervlak A wordt twee keer zo groot. De snelheid blijft gelijk. Wat gebeurt er met de luchtwrijving?', ['die wordt twee keer zo groot', 'die wordt vier keer zo groot', 'die blijft gelijk'], 0, 'Kijk hoe A in F = ½ · c_w · ρ · A · v² staat.', 'A staat niet in het kwadraat. Twee keer zo groot oppervlak geeft twee keer zoveel luchtwrijving.'], beeld);
};
MAAK[15] = () => HV.opgave();

function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const next = LEVELS.find(l => !PROG[l.id]?.mastered) || LEVELS.at(-1);
  zet('pijp', {h: 2.5}); speel(true); caption('Leerpad', 'Kies een onderdeel. In het beeld zie je de situatie van de vraag.');
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Leerpad</h2><details class="info"><summary aria-label="Hoe werkt de hulp?"><span aria-hidden="true">?</span></summary><div><p>Je begint <b>Met hulp</b>: de hint staat bij de vraag. Gaat het goed, dan krijg je <b>Minder hulp</b> (hint achter een knop) en daarna <b>Zelfstandig</b>. Maak je een fout, dan krijg je weer meer hulp.</p></div></details></div>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder.</p>
    <ol class="path">${LEVELS.map(l => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : nrVan(l.id)}</span>
      <div class="lvtxt"><strong>${l.title}${nivLabel(n => levelsVan(n).includes(l))}</strong><span class="small">${l.desc}</span><span class="ex">${SUB(l.ex)}</span></div>
      <div class="lvact"><button type="button" class="btn ${l === next ? '' : 'sec'}" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Een ronde is ${ROUND_LEN} vragen. Heb je er ${MASTER} in één keer goed, dan beheers je het onderdeel. Je voortgang blijft bewaard in deze browser.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = {level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: []}; try { history.replaceState(null, '', '#niveau' + id); } catch (e) {} nieuweVraag(); }
function nieuweVraag() {
  Q = MAAK[R.level](); Q.stap = 0; Q.fout = false;
  const b = Q.beeld; zet(b.deel, b.o);
  caption(DEEL[b.deel].naam, Q.stappen.length > 1 ? `Deze vraag heeft ${Q.stappen.length} stappen. Na je antwoord speelt de animatie af.` : 'Na je antwoord speelt de animatie af.');
  render();
}
function supportDots() { const i = SUPPORT.indexOf(R.support); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`; }
function hint(tekst) {
  if (R.support === 'none') return '';
  if (R.support === 'medium') return `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${tekst}</p></div>`;
  return `<p class="hand">${tekst}</p>`;
}
function renderVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  let html = `<div class="qhead"><span>${nrVan(L.id)}. ${L.title} · vraag ${R.i + 1} van ${ROUND_LEN}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt"><div class="ask">${SUB(Q.ask)}</div><div class="big">${SUB(Q.big)}</div></div>`;
  Q.stappen.forEach((st, i) => {
    if (i > Q.stap) return;
    const klaar = i < Q.stap || Q.af;
    html += `<section class="card step ${klaar ? 'done' : ''}"><h3><span class="num">${i + 1}</span>${SUB(st.l)}</h3>`;
    if (!klaar) html += hint(SUB(st.hint));
    if (st.opts) html += `<div class="choices">${st.opts.map((o, k) => `<button type="button" class="choice ${klaar && o === st.a ? 'ok' : ''}" data-k="${k}" ${klaar ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`;
    else html += `<form class="inrow" data-f="${i}"><input inputmode="decimal" autocomplete="off" aria-label="${esc(st.l.replace(/_/g, ' '))}" ${klaar ? `disabled value="${G(st.a, 3)}"` : ''}><span>${st.unit}</span><button class="btn" ${klaar ? 'disabled' : ''}>Controleer</button></form>`;
    html += `<div class="fb ${klaar ? 'good' : ''}" id="fb${i}" aria-live="polite">${klaar ? `<b>Goed.</b> ${SUB(st.uitleg)}` : ''}</div></section>`;
  });
  html += `<div id="nextwrap"></div>`;
  $('#left').innerHTML = html;
  $('#stop').onclick = () => { R = null; Q = null; try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} render(); };
  $('#left').querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); R.hints++; });
  const st = Q.stappen[Q.stap];
  if (Q.af) return toonVerder();
  const fb = $('#fb' + Q.stap);
  const goed = () => {
    if (Q.stap < Q.stappen.length - 1) { Q.stap++; renderVraag(); $('#left input:not([disabled])')?.focus(); return; }
    Q.af = true; const schoon = !Q.fout; R.res.push({ok: schoon, t: Q.t}); schoon ? R.goed++ : R.fout++;
    Q.melding = adapt(schoon);
    if (D) { D.verberg = {}; DEEL[D.key].init(D, {...D.o, verberg: {}}); D.verberg = {}; speel(true); }
    renderVraag();
  };
  const fout = (txt) => { Q.fout = true; fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${txt}`; };
  if (st.opts) $('#left').querySelectorAll('.choice:not([disabled])').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (st.opts[k] === st.a) goed(); else { b.classList.add('no'); fout(SUB(st.hint)); } });
  else $(`form[data-f="${Q.stap}"]`).addEventListener('submit', e => {
    e.preventDefault(); const inp = e.target.querySelector('input'), v = leesGetal(inp.value);
    if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.innerHTML = 'Vul een getal in. Gebruik een komma of een punt.'; return; }
    if (klopt(v, st.a, st.tol)) goed();
    else { let extra = ''; const punt = M.puntAanwijzing(inp.value, st.a); if (punt) extra = ' ' + punt; else if (st.unit === 'J' && klopt(v, st.a * 2, Math.abs(st.a) * .02)) extra = ' Vergeet je de ½ in E<sub>k</sub> = ½ · m · v²?'; else if (st.unit === 'm/s' && klopt(v, st.a * st.a, st.a * st.a * .02)) extra = ' Vergeet niet de wortel te nemen.'; else if (st.unit === 'J' && klopt(v, st.a / 1000, Math.abs(st.a) * 2e-5)) extra = ' Let op de eenheden: gebruik kg, m en m/s.'; fout(SUB(st.hint) + extra); }
  });
}
function toonVerder() {
  const laatste = R.i === ROUND_LEN - 1;
  $('#nextwrap').innerHTML = `${Q.melding || ''}<div class="actions" style="margin-top:10px"><button class="btn" id="verder">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
  $('#verder').onclick = () => { R.i++; if (R.i >= ROUND_LEN) { R.klaar = true; Q = null; bewaarRonde(); render(); } else nieuweVraag(); };
  $('#verder').focus();
  $('#score').textContent = `${R.goed} van ${R.i + 1} foutloos`;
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
    <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${SUB(esc(r.t))}</li>`).join('')}</ul>
    <div class="actions"><button class="btn" id="terugpad">Naar het leerpad</button><button class="btn sec" id="nogeens">Nog een keer</button></div></section>`;
  $('#terugpad').onclick = () => { R = null; try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} render(); };
  $('#nogeens').onclick = () => startRonde(R.level);
}

/* =====================================================================
   VRIJ PROBEREN – zes onderdelen met eigen instellingen
   ===================================================================== */
let VR = {key: 'rit', o: {rit: {vt: 'fietser'}, trek: {}, puck: {}, arbeid: {soort: 'kist'}, val: {}, pijp: {}, lift: {}}};
const schuif = (id, lab, min, max, st, v, uit) => `<div class="schuif"><span><label for="${id}">${lab}</label><output id="o${id}">${uit}</output></span><input type="range" id="${id}" min="${min}" max="${max}" step="${st}" value="${v}"></div>`;
const keuze = (id, lab, opts, v) => `<div class="keus"><label for="${id}">${lab}</label><select id="${id}">${opts.map(([k, t]) => `<option value="${k}" ${String(k) === String(v) ? 'selected' : ''}>${t}</option>`).join('')}</select></div>`;
const MASSA = [[.1, '0,1 kg'], [.5, '0,5 kg'], [1, '1 kg'], [2, '2 kg'], [5, '5 kg'], [10, '10 kg']];
const VRIJ = {
  rit: {
    uitleg: 'Kies een voertuig en stel de aandrijfkracht in. Kijk naar de pijlen: groen duwt vooruit, blauw (luchtwrijving) en paars (rolwrijving) werken tegen. Bovenin zie je de nettokracht. Verander de aandrijfkracht tijdens het rijden.',
    html(o) { const V = VT[o.vt || 'fietser'], Fa = o.Fa ?? V.Fstd;
      return keuze('rvt', 'Voertuig', Object.entries(VT).map(([k, x]) => [k, x.naam]), o.vt || 'fietser') + keuze('rstroom', 'Vorm', [[0, V.stroom[0]], [1, V.stroom[1]]], o.strak ? 1 : 0) + keuze('rband', 'Banden', Object.entries(BANDEN).map(([k, x]) => [k, x[0]]), o.banden || 'hard') + keuze('rweg', 'Wegdek', Object.entries(WEG).map(([k, x]) => [k, x[0]]), o.weg || 'glad') +
        schuif('rfa', 'Aandrijfkracht', 0, V.Fmax, V.Fmax / 80, Fa, N(Fa)) +
        `<div class="knoppen"><button type="button" class="btn" id="vgo">▶ Rijden</button><button type="button" class="btn sec" id="rlos">${o.vt === 'fietser' || !o.vt ? 'Stop met trappen' : 'Gas los'}</button><button type="button" class="btn sec" id="rrem" aria-pressed="false">Remmen</button></div>`; },
    bind(o) {
      const herstart = () => { zet('rit', o); };
      $('#rvt').onchange = e => { VR.o.rit = {vt: e.target.value}; zet('rit', VR.o.rit); renderVrij(); };
      $('#rstroom').onchange = e => { o.strak = e.target.value === '1'; if (D) { D.inst.strak = o.strak; rit.zetP(D); tekenAlles(); } };
      $('#rband').onchange = e => { o.banden = e.target.value; if (D) { D.inst.banden = o.banden; rit.zetP(D); tekenAlles(); } };
      $('#rweg').onchange = e => { o.weg = e.target.value; if (D) { D.inst.weg = o.weg; rit.zetP(D); tekenAlles(); } };
      $('#rfa').oninput = e => { o.Fa = Number(e.target.value); $('#orfa').textContent = N(o.Fa); if (D) { D.p.Fa = o.Fa; if (!spelend) tekenAlles(); } };
      $('#rlos').onclick = () => { $('#rfa').value = 0; $('#rfa').oninput({target: $('#rfa')}); if (!spelend) speel(true); };
      $('#rrem').onclick = e => { D.rem = !D.rem; e.target.setAttribute('aria-pressed', String(D.rem)); rit.zetP(D); if (!spelend) speel(true); };
      $('#vgo').onclick = () => { if (D.st.v === 0 && D.t > 0) herstart(); speel(true); };
    },
  },
  trek: {
    uitleg: 'Een auto en een vrachtwagen krijgen dezelfde nettokracht. Welke versnelt het snelst? Of: ze remmen met dezelfde remkracht. Welke staat het eerst stil?',
    html(o) { return keuze('tmod', 'Wat gebeurt er?', [['optrekken', 'optrekken vanuit stilstand'], ['afremmen', 'afremmen vanaf 15 m/s']], o.modus || 'optrekken') + schuif('tF', 'Nettokracht F (op allebei)', 1000, 12000, 500, o.F ?? 6000, N(o.F ?? 6000)) + schuif('tm1', 'Massa van de auto', 800, 2000, 50, o.m1 ?? 1200, `${G(o.m1 ?? 1200, 0)} kg`) + schuif('tm2', 'Massa van de vrachtwagen (met lading)', 4000, 40000, 1000, o.m2 ?? 12000, `${G(o.m2 ?? 12000, 0)} kg`) + `<div class="knoppen"><button type="button" class="btn" id="vgo">▶ Start</button></div>`; },
    bind(o) {
      $('#tmod').onchange = e => { o.modus = e.target.value; zet('trek', o); };
      [['tF', 'F', ' N'], ['tm1', 'm1', ' kg'], ['tm2', 'm2', ' kg']].forEach(([id, k, u]) => $('#' + id).oninput = e => { o[k] = Number(e.target.value); $('#o' + id).textContent = G(o[k], 0) + u; zet('trek', o); });
      $('#vgo').onclick = () => { zet('trek', o); speel(true); };
    },
  },
  puck: {
    uitleg: 'Bovenaanzicht van een ijsbaan. Geef de puck een duw met de pijlknoppen. Duw ook eens van opzij terwijl hij glijdt. De stippen laten zien welke weg hij aflegt.',
    html(o) { return `<p class="small">Duw de puck:</p><div class="duw" role="group" aria-label="Duw de puck"><span></span><button type="button" class="btn sec" data-duw="0,-1" aria-label="Duw naar boven">↑</button><span></span><button type="button" class="btn sec" data-duw="-1,0" aria-label="Duw naar links">←</button><span></span><button type="button" class="btn sec" data-duw="1,0" aria-label="Duw naar rechts">→</button><span></span><button type="button" class="btn sec" data-duw="0,1" aria-label="Duw naar onder">↓</button><span></span></div>` + keuze('pond', 'Ondergrond', [['ijs', 'glad ijs (bijna geen wrijving)'], ['ruw', 'ruwe vloer (veel wrijving)']], o.ruw ? 'ruw' : 'ijs') + `<div class="knoppen"><button type="button" class="btn sec" id="pstil">Leg de puck stil in het begin</button></div>`; },
    bind(o) {
      $('#left').querySelectorAll('[data-duw]').forEach(b => b.onclick = () => { const [dx, dy] = b.dataset.duw.split(',').map(Number); puck.duw(D, dx, dy); speel(true); });
      $('#pond').onchange = e => { o.ruw = e.target.value === 'ruw'; D.p.ruw = o.ruw; D.p.wr = o.ruw ? 45 : 2; tekenAlles(); };
      $('#pstil').onclick = () => { zet('puck', o); caption('Puck op het ijs', 'De puck ligt stil. Geef hem een duw.'); };
    },
  },
  arbeid: {
    uitleg: 'Arbeid is kracht × afstand: W = F · s. Kies duwen of hijsen en kijk hoe de arbeid groeit terwijl de afstand groter wordt.',
    html(o) { const k = (o.soort || 'kist') === 'kist';
      return keuze('asoort', 'Situatie', [['kist', 'een kist over de vloer duwen'], ['kraan', 'een last omhoog hijsen met een kraan']], o.soort || 'kist') +
        (k ? schuif('aF', 'Duwkracht F', 50, 400, 10, o.F ?? 200, N(o.F ?? 200)) + schuif('as', 'Afstand s', 1, 10, .5, o.s ?? 6, `${G(o.s ?? 6)} m`)
          : schuif('am', 'Massa van de last', 100, 2000, 50, o.m ?? 500, `${G(o.m ?? 500, 0)} kg`) + schuif('ah', 'Hoogte h', 2, 20, 1, o.h ?? 12, `${G(o.h ?? 12)} m`)) +
        `<div class="knoppen"><button type="button" class="btn" id="vgo">▶ Start</button></div>`; },
    bind(o) {
      $('#asoort').onchange = e => { VR.o.arbeid = {soort: e.target.value}; zet('arbeid', VR.o.arbeid); renderVrij(); };
      [['aF', 'F', ' N'], ['as', 's', ' m'], ['am', 'm', ' kg'], ['ah', 'h', ' m']].forEach(([id, k, u]) => { const el = $('#' + id); if (el) el.oninput = e => { o[k] = Number(e.target.value); $('#o' + id).textContent = G(o[k], 1) + u; zet('arbeid', o); }; });
      $('#vgo').onclick = () => { zet('arbeid', o); speel(true); };
    },
  },
  val: {
    uitleg: 'Twee ballen van dezelfde grootte, maar met een andere massa, vallen tegelijk van een toren. Rechts zie je hoe de zwaarte-energie (E<sub>z</sub>) bewegingsenergie (E<sub>k</sub>) wordt.',
    html(o) { return keuze('vm1', 'Massa bal A', MASSA, o.m1 ?? .5) + keuze('vm2', 'Massa bal B', MASSA, o.m2 ?? 5) + schuif('vh', 'Hoogte van de toren', 5, 80, 5, o.h ?? 20, `${G(o.h ?? 20)} m`) + keuze('vg', 'Valversnelling g', [[9.8, '9,8 N/kg (op aarde)'], [10, '10 N/kg (afgerond)'], [1.6, '1,6 N/kg (op de maan)']], o.g ?? 9.8) +
      `<label class="small" style="display:flex;gap:8px;align-items:center;min-height:44px"><input type="checkbox" id="vlucht" ${o.lucht ? 'checked' : ''} style="width:22px;height:22px"> Met luchtwrijving</label><div class="knoppen"><button type="button" class="btn" id="vgo">▶ Laat los</button></div>`; },
    bind(o) {
      [['vm1', 'm1'], ['vm2', 'm2'], ['vg', 'g']].forEach(([id, k]) => $('#' + id).onchange = e => { o[k] = Number(e.target.value); zet('val', o); });
      $('#vh').oninput = e => { o.h = Number(e.target.value); $('#ovh').textContent = G(o.h) + ' m'; zet('val', o); };
      $('#vlucht').onchange = e => { o.lucht = e.target.checked; zet('val', o); };
      $('#vgo').onclick = () => { zet('val', o); speel(true); };
    },
  },
  pijp: {
    uitleg: 'Een skateboarder start stilstaand op een hoogte die je zelf kiest. Bovenin het beeld zie je de zwaarte-energie, de bewegingsenergie en de warmte door wrijving. Komt hij aan de andere kant even hoog?',
    html(o) { return schuif('ph', 'Starthoogte', .5, 3.5, .25, o.h ?? 2.5, `${G(o.h ?? 2.5)} m`) + schuif('pm', 'Massa', 20, 100, 5, o.m ?? 50, `${G(o.m ?? 50, 0)} kg`) + keuze('pwr', 'Wrijving', Object.entries(WR).map(([k, x]) => [k, x[0]]), o.wr || 'geen') + `<div class="knoppen"><button type="button" class="btn" id="vgo">▶ Start</button></div>`; },
    bind(o) {
      $('#ph').oninput = e => { o.h = Number(e.target.value); $('#oph').textContent = G(o.h) + ' m'; zet('pijp', o); };
      $('#pm').oninput = e => { o.m = Number(e.target.value); $('#opm').textContent = G(o.m, 0) + ' kg'; zet('pijp', o); };
      $('#pwr').onchange = e => { o.wr = e.target.value; zet('pijp', o); };
      $('#vgo').onclick = () => { zet('pijp', o); speel(true); };
    },
  },
};
/* Havo: de lift met weegschaal en het onderdeel gewicht. */
const HV = maakHavo({G, N, kies, num, mc, mcVraag, pijl, krachtenschaal, grafiek, KL, INK, VASTE_PIJL, schuif, keuze, zetBeeld: (k, o) => zet(k, o), speel, $});
DEEL.lift = HV.lift; VRIJ.lift = HV.vrij;
function renderVrij() {
  const k = VR.key, o = VR.o[k], V = VRIJ[k];
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Kies een onderdeel. Stel alles in en klik op de startknop. Onder het beeld lees je de getallen af en zie je de grafiek. Met Tempo kun je de tijd sneller of langzamer laten lopen.</p></div></details></div>
    <p>Hier zijn geen opgaven en geen score.</p>
    <div class="pick"><div class="picklabel">Kies een onderdeel <span>(${DKEYS.length} onderdelen)</span></div>
      <div class="pickrow"><button type="button" class="btn sec" id="vvor" aria-label="Vorig onderdeel">←</button>
        <select id="vkies" aria-label="Onderdeel">${DKEYS.map(x => `<option value="${x}" ${x === k ? 'selected' : ''}>${DEEL[x].naam}</option>`).join('')}</select>
        <button type="button" class="btn sec" id="vvol" aria-label="Volgend onderdeel">→</button></div></div></section>
    <section class="card"><h2>${DEEL[k].naam}</h2><p class="small">${V.uitleg}</p>${V.html(o)}</section>`;
  const kiesD = x => { VR.key = x; zet(x, VR.o[x]); caption(DEEL[x].naam, VRIJ[x].uitleg.split('. ')[0] + '.'); renderVrij(); };
  $('#vkies').onchange = e => kiesD(e.target.value);
  $('#vvor').onclick = () => kiesD(DKEYS[(DKEYS.indexOf(k) - 1 + DKEYS.length) % DKEYS.length]);
  $('#vvol').onclick = () => kiesD(DKEYS[(DKEYS.indexOf(k) + 1) % DKEYS.length]);
  if (!D || D.key !== k) { zet(k, o); caption(DEEL[k].naam, V.uitleg.split('. ')[0] + '.'); }
  tempo = k === 'rit' ? 2 : 1; $('#tempo').value = String(tempo);
  V.bind(o);
}

/* =====================================================================
   UITLEG – stap voor stap, het beeld speelt mee
   ===================================================================== */
const WALK = [
  {id: 'voortstuwen', t: '1. Voortstuwen en tegenwerken', p: 'Een fietser trapt: de <b>aandrijfkracht</b> (voortstuwende kracht) duwt hem vooruit. Zodra hij rijdt, werken er ook <b>tegenwerkende krachten</b>: de <b>luchtwrijving</b> en de <b>rolwrijving</b>.', b: ['rit', {vt: 'fietser', Fa: 40}]},
  {id: 'luchtwrijving', t: '2. Luchtwrijving en stroomlijnen', p: 'De luchtwrijving ontstaat doordat je de lucht voor je opzij moet duwen. Hoe sneller je gaat, hoe groter de luchtwrijving. Je maakt hem kleiner door te <b>stroomlijnen</b>: gebukt zitten, geen dakkoffer, een spoiler op de vrachtwagen.', b: ['rit', {vt: 'fietser', strak: true, Fa: 40}]},
  {id: 'rolwrijving', t: '3. Rolwrijving', p: 'De rolwrijving ontstaat doordat de banden en de weg vervormen. Je maakt hem kleiner met <b>hard opgepompte banden</b> en een <b>glad wegdek</b>. Kijk: met zachte banden op klinkers is de paarse pijl veel langer.', b: ['rit', {vt: 'auto', banden: 'zacht', weg: 'klinker', Fa: 700}]},
  {id: 'nettokracht', t: '4. De nettokracht bepaalt de beweging', p: 'Tel alle krachten samen: dat is de <b>nettokracht</b> (resultante). <div class="drie"><div><b>in de bewegingsrichting</b><br>versneld</div><div><b>0 N</b><br>constante snelheid</div><div><b>tegen de bewegingsrichting</b><br>vertraagd</div></div>Kijk: de luchtwrijving groeit tot hij samen met de rolwrijving even groot is als de aandrijfkracht. Dan rijdt de auto met constante snelheid.', b: ['rit', {vt: 'auto', Fa: 1200, v: 25}], tempo: 4},
  {id: 'traagheid', t: '5. Traagheid', p: 'Een voorwerp met een grote massa heeft een grote <b>traagheid</b>: het is moeilijk in beweging te krijgen, af te remmen en van richting te veranderen. Met dezelfde kracht trekt de auto veel sneller op dan de vrachtwagen.', b: ['trek', {}]},
  {id: 'fma', t: '6. F = m · a', p: '<span class="formule">F = m · a</span><br>F is de nettokracht in N, m de massa in kg en a de versnelling (of vertraging) in m/s². Bij afremmen met dezelfde remkracht: de auto staat snel stil, de vrachtwagen rolt nog lang door.', b: ['trek', {modus: 'afremmen', F: 9000}]},
  {id: 'richting', t: '7. Van richting veranderen', p: 'Zonder nettokracht gaat de puck rechtdoor met constante snelheid. Een kracht <b>in</b> de bewegingsrichting maakt hem sneller, een kracht <b>tegen</b> de bewegingsrichting langzamer. Een kracht <b>van opzij</b> laat hem van richting veranderen.', b: ['puck', {x: 90, y: 250, script: [[.2, 1, 0], [1.6, 0, -1], [3.2, -1, 0]]}]},
  {id: 'arbeid', t: '8. Arbeid: W = F · s', p: '<span class="formule">W = F · s</span><br>De <b>arbeid</b> W in joule (J) is de kracht F in N keer de afgelegde afstand s in m. 1 J = 1 Nm. Bij hijsen met constante snelheid is de hijskracht gelijk aan de zwaartekracht: F = m · g.', b: ['arbeid', {soort: 'kraan', m: 600, h: 12}], tempo: 2},
  {id: 'energie', t: '9. Zwaarte-energie en bewegingsenergie', p: '<span class="formule">E<sub>z</sub> = m · g · h</span> <span class="formule">E<sub>k</sub> = ½ · m · v²</span><br>Tijdens het vallen neemt de zwaarte-energie af en de bewegingsenergie toe. De zware bal heeft tien keer zoveel energie, maar beide ballen zijn even snel!', b: ['val', {m1: .5, m2: 5, h: 20}]},
  {id: 'behoud', t: '10. Energie blijft behouden', p: 'Zonder wrijving geldt: <b>zwaarte-energie op het hoogste punt = bewegingsenergie op het laagste punt</b>. Daarmee bereken je de snelheid onderin: m · g · h = ½ · m · v². De skateboarder komt aan de andere kant weer even hoog. Met wrijving wordt een deel warmte en komt hij steeds minder hoog.', b: ['pijp', {h: 3, m: 50}]},
];
WALK.push(
  {id: 'vrije-val', niv: 'havo vwo', t: '11. Vrije val', p: 'Zonder luchtwrijving werkt alleen de zwaartekracht. Dan geldt voor elk voorwerp <span class="formule">a = g = 9,8 m/s²</span>. Zwaar en licht vallen even snel: de zware bal krijgt meer zwaartekracht, maar heeft ook meer massa. Mét luchtwrijving wordt de versnelling kleiner, tot de luchtwrijving even groot is als de zwaartekracht. Dan valt het voorwerp met constante snelheid.', b: ['val', {m1: .5, m2: 5, h: 45, g: 9.8, lucht: true}]},
  {id: 'newton3', niv: 'havo vwo', t: '12. Luchtwrijving, actie en reactie', p: 'De luchtwrijving groeit met v²: twee keer zo snel geeft vier keer zoveel luchtwrijving.<span data-vwo> Verdieping: <span class="formule">F = ½ · c<sub>w</sub> · ρ · A · v²</span>.</span> Bij de topsnelheid is de aandrijfkracht even groot als alle wrijving samen.<br><b>Derde wet van Newton:</b> duwt A op B, dan duwt B even hard terug op A. Je voet duwt de grond naar achteren; de grond duwt jou naar voren. Actie en reactie werken op verschillende voorwerpen en heffen elkaar dus niet op.', b: ['rit', {vt: 'auto'}]},
  {id: 'gewicht', niv: 'havo', t: '13. Zwaartekracht, normaalkracht en gewicht', p: 'De <b>zwaartekracht</b> is de kracht van de aarde op jou: F<sub>z</sub> = m · g. Jij drukt op de vloer: dat is je <b>gewicht</b>. De vloer duwt even hard terug: de <b>normaalkracht</b> F<sub>n</sub>. In stilstand zijn F<sub>n</sub> en F<sub>z</sub> even groot. Versnelt de lift omhoog, dan is de nettokracht omhoog en is F<sub>n</sub> groter:<br><span class="formule">F<sub>net</sub> = F<sub>n</sub> − F<sub>z</sub> = m · a</span><br>Hier: 70 kg en a = 2 m/s². F<sub>net</sub> = 140 N, dus F<sub>n</sub> = 687 + 140 = 827 N. Bij een vrije val is F<sub>n</sub> = 0 N: je bent gewichtloos, maar de zwaartekracht werkt nog steeds.', b: ['lift', {m: 70, a: 2}]});
const WL = () => WALK.filter(w => !w.niv || w.niv.includes(NIV));
const uitlegTekst = w => NIV === 'havo' ? w.p.replace(/<span data-vwo>.*?<\/span>\.<\/span>/, '').replace(/9,8 m/g, '9,81 m') : w.p;
let W = 0, speelAlles = null;
function renderUitleg() {
  const w = WL()[W];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${WL().length}<span class="wdots">${WL().map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep"><h3>${w.t}${nivLabel(n => !w.niv || w.niv.includes(n))}</h3><p>${uitlegTekst(w)}</p></div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t.replace(/^\d+\. /, ''), laatste: W === WL().length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === WL().length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">▶ Speel alles af</button></div></section>
    <section class="card"><h2>De formules</h2><p><span class="formule">F = m · a</span> <span class="formule">W = F · s</span> <span class="formule">E<sub>z</sub> = m · g · h</span> <span class="formule">E<sub>k</sub> = ½ · m · v²</span></p><p class="small">F in N · m in kg · a in m/s² · s en h in m · v in m/s · W en E in J · g = ${gS()} N/kg (in opgaven soms ${NIV === 'havo' ? '10 of 9,8' : '10'} N/kg)</p></section>`;
  const ga = i => { clearTimeout(speelAlles); W = i; const x = WL()[W]; zet(x.b[0], x.b[1]); tempo = x.tempo || 1; $('#tempo').value = String(tempo); caption(x.t.replace(/^\d+\. /, ''), 'Het beeld speelt mee.'); renderUitleg(); speel(true); };
  $('#wvor').onclick = () => ga(W - 1); $('#wvol').onclick = () => ga(W + 1);
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => ga(+b.dataset.w));
  $('#wspeel').onclick = () => { ga(0); const door = () => { if (W < WL().length - 1) speelAlles = setTimeout(() => { ga(W + 1); door(); }, 11000); }; door(); };
  UitlegHulp.koppel({gaNaar: id => { const i = WL().findIndex(x => x.id === id); if (i >= 0) ga(i); }});
  if (!D || D.key !== w.b[0] || D.o !== w.b[1]) { zet(w.b[0], w.b[1]); speel(true); }
}
/* Afspelen stopt zodra je een hulpknop opent: dan kun je rustig lezen. */
document.addEventListener('click', e => { if (e.target.closest('.uh-knop')) clearTimeout(speelAlles); });
document.addEventListener('keydown', e => { if (TAB !== 'uitleg' || e.target.closest('input,select,textarea')) return;
  if (e.key === 'ArrowRight' && W < WL().length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click(); });

/* ---------- start ---------- */
window.KrachtBeweging = {kiesTab, MAAK, get LEVELS() { return LEVELS; }, zetNiv: n => zetNiv(n, false), zet, speel, M, toestand: () => ({TAB, Q: Q && {stap: Q.stap, af: !!Q.af, stappen: Q.stappen.map(s => s.a)}, R: R && {...R}, D: D && {key: D.key, t: D.t}})};
function zetNiv(n, opslaan) {
  NIV = n; document.body.classList.toggle('niv-vwo', n === 'vwo');
  DKEYS = n === 'havo' ? DKEYS_TL.concat('lift') : DKEYS_TL; if (!DKEYS.includes(VR.key)) VR.key = 'rit';
  document.querySelectorAll('#niv button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.n === n)));
  Niveau.regel(NIVEAUS, n);
  LEVELS = levelsVan(n);
  const ll = document.querySelector('.leren-link'); if (ll) ll.href = '../../leren/index.html?lab=kracht-en-beweging' + (n === 'tl' ? '' : n === 'havo' ? '-havo' : '-vwo3');
  if (W >= WL().length) W = 0;
  if (opslaan) { bewaar('niveau', n); Niveau.bewaar(NIVEAUS, n); }
}
document.querySelectorAll('#niv button').forEach(b => b.onclick = () => {
  if (b.dataset.n === NIV) return;
  zetNiv(b.dataset.n, true); R = null; Q = null; try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} render();
});
const hh = /^#niveau(\d+)$/.exec(location.hash || '');
const startNiv = Niveau.start(NIVEAUS, lees('niveau', null));
zetNiv(hh && !levelsVan(startNiv).some(l => l.id === +hh[1]) ? (+hh[1] === 15 ? 'havo' : +hh[1] > 10 ? 'vwo' : startNiv) : startNiv, false);
let tabUrl = new URLSearchParams(location.search).get('tab');
const terugId = UitlegHulp.hervat();   // terug van een ander lab, bij dezelfde stap (één keer lezen: hervat() wist zichzelf)
if (terugId && WALK.some(x => x.id === terugId)) { const stp = WALK.find(x => x.id === terugId); if (stp.niv && !stp.niv.includes(NIV)) zetNiv(stp.niv.split(' ')[0], false); W = WL().findIndex(x => x.id === terugId); tabUrl = 'uitleg'; }
if (tabUrl !== 'uitleg' && hh && LEVELS.some(l => l.id === +hh[1])) { TAB = 'oefen'; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === 'oefen'))); startRonde(+hh[1]); }
else { if (tabUrl && ['oefen', 'vrij', 'uitleg'].includes(tabUrl)) { TAB = tabUrl; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === TAB))); } render(); }
