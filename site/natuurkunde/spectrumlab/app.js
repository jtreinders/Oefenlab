/* Spectrumlab — schermen, beeld en animatie. De natuurkunde staat in model.js. */
import {overgang, alleLijnen, niveauEV, NMAX, css, kleurnaam, wet, nl, klopt, leesGetal, maakVraag, GEBIED_TEKST, EV, GEMETEN, bohrZichtbaar} from './model.js';
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/niveau.js';
import {HULP} from './uitleghulp.js';

/* ---------- hulpjes ---------- */
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'spectrumlab';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) {} };
const RUSTIG = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } })();
const sleutel = o => `${o.hoog}-${o.laag}`;

/* =====================================================================
   HET BEELD
   ===================================================================== */
const SVG = $('#beeld');
const CX = 300, CY = 178;                               // midden van het atoom
const straal = n => 16 + 23 * n;                        // niet op schaal (zie Voor de docent)
const LMIN = Math.log10(80), LMAX = Math.log10(2000);
const SX0 = 40, SX1 = 610, SY = 418, SH = 78;           // spectrumstrook
const xVan = nm => SX0 + (SX1 - SX0) * (Math.log10(nm) - LMIN) / (LMAX - LMIN);
const EY0 = 300, EY1 = 40;                              // energieschema: −13,6 eV → y 300, 0 eV → y 40
const yVanE = e => EY0 + (EY1 - EY0) * (e + 13.6) / 13.6;

const B = {
  weergave: lees('weergave', 'atoom'),
  n: 2, hoek: 0,                       // elektron
  sprong: null,                        // {van, naar, t0, duur}
  fotonen: [],                         // {o, t0, duur, richting:'uit'|'in', kleur:boolean}
  lijnen: new Map(),                   // sleutel → {o, kleur:boolean}
  modus: 'emissie',                    // spectrum: emissie (donker) of absorptie (regenboog met donkere lijnen)
  pijl: null,                          // {o, kleur} : pijl in het energieschema
  klik: true,                          // banen aanklikbaar
  verborgen: false,                    // kleur verbergen (tijdens een vraag)
  gemeten: null,                       // #846: {rijen:[{sym|'bohr', label}], titel} toont gemeten spectra in plaats van het atoom
};
let gepauzeerd = false, klok = 0, laatste = performance.now();

function tekenAtoom() {
  let s = '';
  for (let n = NMAX; n >= 1; n--) {
    const r = straal(n), actief = n === B.n;
    s += `<g class="baan" data-n="${n}" ${B.klik ? `tabindex="0" role="button" aria-label="Baan n = ${n}"` : ''}>
      <circle cx="${CX}" cy="${CY}" r="${r}" fill="none" stroke="transparent" stroke-width="16"/>
      <circle class="ring" cx="${CX}" cy="${CY}" r="${r}" fill="none" stroke="${actief ? '#94a3b8' : '#cbd5e1'}" stroke-width="${actief ? 2 : 1.3}" ${n > 1 ? '' : ''}/>
      <text x="${CX + r * 0.71 + 4}" y="${CY - r * 0.71 - 4}" font-size="16" fill="#64748b">n = ${n}</text></g>`;
  }
  // kern
  s += `<g pointer-events="none"><circle cx="${CX}" cy="${CY}" r="11" fill="#ef6a6a" stroke="#16233b" stroke-width="1.5"/><text x="${CX}" y="${CY + 4}" font-size="14" text-anchor="middle" fill="#16233b" font-weight="700">p⁺</text></g>`;
  return s;
}
function tekenAtoomBeweeg() {
  let s = '';
  // geel kringetje waar de sprong gebeurt (vervaagt in ongeveer 1,5 s)
  if (B.flits) {
    const t = (klok - B.flits.t0) / 1500;
    if (t >= 0 && t < 1) { const q = elektronPos(); s += `<circle cx="${q.x}" cy="${q.y}" r="${10 + 16 * t}" fill="none" stroke="rgba(240,180,20,${(1 - t).toFixed(2)})" stroke-width="3"/>`; }
  }
  // elektron
  const p = elektronPos();
  s += `<circle cx="${p.x}" cy="${p.y}" r="7" fill="#4d8fe0" stroke="#16233b" stroke-width="1.5"/><text x="${p.x}" y="${p.y + 3.5}" font-size="10" text-anchor="middle" fill="#fff" font-weight="700">e⁻</text>`;
  return s;
}
function elektronPos() {
  let r = straal(B.n);
  if (B.sprong) {
    const t = Math.min(1, (klok - B.sprong.t0) / B.sprong.duur), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    r = straal(B.sprong.van) + (straal(B.sprong.naar) - straal(B.sprong.van)) * e;
  }
  return {x: CX + r * Math.cos(B.hoek), y: CY + r * Math.sin(B.hoek)};
}
function tekenNiveaus() {
  let s = `<text x="40" y="24" font-size="16" fill="#64748b">energie (eV)</text><line x1="96" y1="${EY1 - 10}" x2="96" y2="${EY0 + 6}" stroke="#94a3b8"/>`;
  s += `<line x1="96" y1="${EY1}" x2="460" y2="${EY1}" stroke="#cbd5e1" stroke-dasharray="4 4"/><text x="466" y="${EY1 + 4}" font-size="15" fill="#64748b">n = ∞ · 0 eV</text>`;
  for (let n = 1; n <= NMAX; n++) {
    const y = yVanE(niveauEV(n)), actief = n === B.n;
    s += `<g class="baan" data-n="${n}" ${B.klik ? `tabindex="0" role="button" aria-label="Niveau n = ${n}"` : ''}>
      <rect x="96" y="${y - 8}" width="364" height="16" fill="transparent"/>
      <line class="ring" x1="100" y1="${y}" x2="456" y2="${y}" stroke="${actief ? '#4d8fe0' : '#64748b'}" stroke-width="${actief ? 3 : 1.6}"/>
      ${n <= 3 ? `<text x="466" y="${y + 4}" font-size="15" fill="#334155">n = ${n} · ${nl(niveauEV(n), 2)}</text>` : ''}</g>`;
  }
  s += `<text x="90" y="${yVanE(niveauEV(1)) + 4}" font-size="14" text-anchor="end" fill="#64748b">−13,6</text>`;
  if (B.pijl) {
    const o = B.pijl.o, x = 150 + ((o.laag * 7 + o.hoog * 13) % 9) * 30, y1 = yVanE(niveauEV(o.van)), y2 = yVanE(niveauEV(o.naar));
    const kl = B.pijl.kleur ? css(o.nm) : '#94a3b8';
    s += `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 + (y2 > y1 ? -6 : 6)}" stroke="#16233b" stroke-width="2.4"/>
      <path d="M${x - 6} ${y2 + (y2 > y1 ? -10 : 10)} L${x} ${y2} L${x + 6} ${y2 + (y2 > y1 ? -10 : 10)}" fill="none" stroke="#16233b" stroke-width="2.4"/>
      <path d="${golf(x + 12, (y1 + y2) / 2, 70, 0, 6, 14)}" fill="none" stroke="${kl}" stroke-width="3" stroke-linecap="round"/>`;
  }
  return s;
}
function tekenNiveausBeweeg() {
  let s = '';
  const e = B.sprong ? (() => { const t = Math.min(1, (klok - B.sprong.t0) / B.sprong.duur); return niveauEV(B.sprong.van) + (niveauEV(B.sprong.naar) - niveauEV(B.sprong.van)) * t; })() : niveauEV(B.n);
  s += `<circle cx="${110}" cy="${yVanE(e)}" r="7" fill="#4d8fe0" stroke="#16233b" stroke-width="1.5"/>`;
  return s;
}
/** Een golfje (foton) als pad: start (x,y), lengte L, richting a (rad), amplitude A, golflengte w. */
function golf(x, y, L, a, A, w) {
  const pts = [], ca = Math.cos(a), sa = Math.sin(a);
  for (let i = 0; i <= 40; i++) {
    const u = i / 40 * L, env = Math.sin(Math.PI * i / 40), v = A * env * Math.sin(2 * Math.PI * u / w);
    pts.push(`${(x + u * ca - v * sa).toFixed(1)} ${(y + u * sa + v * ca).toFixed(1)}`);
  }
  return 'M' + pts.join('L');
}
function tekenFotonen() {
  let s = '';
  for (const f of B.fotonen) {
    const t = Math.min(1, (klok - f.t0) / f.duur);
    if (t < 0) continue;
    const kl = f.kleur ? css(f.o.nm) : '#94a3b8';
    const w = Math.max(8, Math.min(30, 6 + Math.log10(f.o.nm) * 4 + (f.o.nm > 750 ? 8 : 0) - (f.o.nm < 380 ? 4 : 0)));
    const lengte = 96;
    if (B.weergave === 'niveaus') continue;           // in het energieschema staat het foton bij de pijl
    if (f.richting === 'uit') {
      const r0 = straal(f.bij) + 8, d = r0 + t * 260, a = f.hoek;
      const d0 = golf(CX + d * Math.cos(a), CY + d * Math.sin(a), lengte, a, 9, w), op = 1 - Math.max(0, t - .85) / .15;
      s += `<path d="${d0}" fill="none" stroke="${kl}" stroke-width="9" stroke-linecap="round" opacity="${.35 * op}" filter="url(#gloed)"/><path d="${d0}" fill="none" stroke="${kl}" stroke-width="3.4" stroke-linecap="round" opacity="${op}"/>`;
    } else {
      const r1 = straal(f.bij) + 10, d = r1 + (1 - t) * 260, a = f.hoek;
      const d0 = golf(CX + (d + lengte) * Math.cos(a), CY + (d + lengte) * Math.sin(a), lengte, a + Math.PI, 9, w), op = t < .97 ? 1 : 0;
      s += `<path d="${d0}" fill="none" stroke="${kl}" stroke-width="9" stroke-linecap="round" opacity="${.35 * op}" filter="url(#gloed)"/><path d="${d0}" fill="none" stroke="${kl}" stroke-width="3.4" stroke-linecap="round" opacity="${op}"/>`;
    }
  }
  return s;
}
function tekenSpectrum() {
  const vis0 = xVan(380), vis1 = xVan(750), em = B.modus === 'emissie';
  let s = `<defs><linearGradient id="regenboog" x1="0" x2="1">${[380, 420, 450, 480, 510, 550, 580, 610, 650, 700, 750].map(nm => `<stop offset="${((xVan(nm) - vis0) / (vis1 - vis0)).toFixed(3)}" stop-color="${css(nm)}"/>`).join('')}</linearGradient>
    <filter id="gloed" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter></defs>`;
  s += `<text x="${SX0}" y="${SY - 30}" font-size="16" fill="#334155" font-weight="700">${em ? 'Emissiespectrum' : 'Absorptiespectrum'} van waterstof</text>`;
  // achtergrond
  s += `<rect x="${SX0}" y="${SY}" width="${SX1 - SX0}" height="${SH}" rx="6" fill="${em ? '#0b1020' : '#1e2433'}"/>`;
  if (!em) s += `<rect x="${vis0}" y="${SY}" width="${vis1 - vis0}" height="${SH}" fill="url(#regenboog)"/>`;
  else s += `<rect x="${vis0}" y="${SY + SH - 6}" width="${vis1 - vis0}" height="6" fill="url(#regenboog)" opacity=".75"/>`;
  // gebieden
  s += `<text x="${(SX0 + vis0) / 2}" y="${SY - 8}" font-size="15" text-anchor="middle" fill="#64748b">ultraviolet</text>
    <text x="${(vis0 + vis1) / 2}" y="${SY - 8}" font-size="15" text-anchor="middle" fill="#64748b">zichtbaar</text>
    <text x="${(vis1 + SX1) / 2}" y="${SY - 8}" font-size="15" text-anchor="middle" fill="#64748b">infrarood</text>
    <line x1="${vis0}" y1="${SY - 4}" x2="${vis0}" y2="${SY + SH + 4}" stroke="#94a3b8" stroke-dasharray="2 3"/><line x1="${vis1}" y1="${SY - 4}" x2="${vis1}" y2="${SY + SH + 4}" stroke="#94a3b8" stroke-dasharray="2 3"/>`;
  // as
  for (const nm of [100, 200, 300, 400, 500, 700, 1000, 2000]) {
    const x = xVan(nm);
    s += `<line x1="${x}" y1="${SY + SH}" x2="${x}" y2="${SY + SH + 5}" stroke="#64748b"/><text x="${x}" y="${SY + SH + 18}" font-size="14" text-anchor="middle" fill="#64748b">${nm}</text>`;
  }
  s += `<text x="${SX1}" y="${SY + SH + 34}" font-size="14" text-anchor="end" fill="#64748b">golflengte (nm), logaritmische schaal</text>`;
  // lijnen
  const reeksen = {};
  for (const {o, kleur} of B.lijnen.values()) {
    const x = xVan(o.nm), zicht = o.gebied === 'zichtbaar';
    const kl = kleur ? css(o.nm) : '#94a3b8';
    if (o.reeks) (reeksen[o.reeks] ||= []).push(x);
    if (em) {
      if (zicht && kleur) s += `<rect x="${x - 3}" y="${SY + 2}" width="6" height="${SH - 10}" fill="${kl}" filter="url(#gloed)" opacity=".9"/>`;
      s += `<line x1="${x}" y1="${SY + 3}" x2="${x}" y2="${SY + SH - 8}" stroke="${zicht ? kl : (kleur ? kl : '#94a3b8')}" stroke-width="${zicht ? 2.4 : 2}" ${zicht ? '' : 'stroke-dasharray="5 4"'}/>`;
    } else {
      s += `<line x1="${x}" y1="${SY}" x2="${x}" y2="${SY + SH}" stroke="#05070d" stroke-width="${zicht ? 3 : 2.4}" ${zicht ? '' : 'stroke-dasharray="5 4"'}/>`;
    }
  }
  for (const [naam, xs] of Object.entries(reeksen)) {
    const a = Math.min(...xs), b = Math.max(...xs), m = (a + b) / 2;
    if (b - a < 12) continue; // één lijn: geen haak, de tabel noemt de reeks al
    s += `<path d="M${a - 3} ${SY + SH + 44} V${SY + SH + 49} H${b + 3} V${SY + SH + 44}" fill="none" stroke="#64748b"/><text x="${m}" y="${SY + SH + 62}" font-size="15" text-anchor="middle" fill="#334155">${naam}</text>`;
  }
  if (!B.lijnen.size) s += `<text x="${(SX0 + SX1) / 2}" y="${SY + SH / 2 + 5}" font-size="17" text-anchor="middle" fill="#cbd5e1">${em ? 'Hier verschijnen de lijnen' : 'Wit licht: alle kleuren'}</text>`;
  return s;
}
/* ---------- gemeten spectra (#846): stroken onder elkaar, lineaire schaal 380–750 nm ---------- */
const GX0 = 40, GX1 = 610, gx = nm => GX0 + (GX1 - GX0) * (nm - 380) / (750 - 380);
function tekenGemeten() {
  const G = B.gemeten, rijen = G.rijen, h = Math.min(70, 360 / rijen.length - 30), y0 = 74;
  let s = `<defs><filter id="gloed2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter></defs>
    <text x="${GX0}" y="34" font-size="18" fill="#334155" font-weight="700">${esc(G.titel)}</text>`;
  rijen.forEach((rij, i) => {
    const y = y0 + i * (h + 30);
    const lijnen = rij.sym === 'bohr' ? bohrZichtbaar().map(nm => [nm, 7]) : GEMETEN[rij.sym].lijnen;
    s += `<text x="${GX0}" y="${y - 7}" font-size="15" fill="#334155" font-weight="${rij.vet ? 700 : 400}">${esc(rij.label)}</text>
      <rect x="${GX0}" y="${y}" width="${GX1 - GX0}" height="${h}" rx="5" fill="#0b1020"/>`;
    for (const [nm, sterk] of lijnen) {
      const x = gx(nm), op = (0.35 + 0.065 * sterk).toFixed(2);
      if (rij.sym === 'bohr') s += `<line x1="${x}" y1="${y + 3}" x2="${x}" y2="${y + h - 3}" stroke="${css(nm)}" stroke-width="2.4" stroke-dasharray="6 4"/>`;
      else s += `<rect x="${x - 2.5}" y="${y + 3}" width="5" height="${h - 6}" fill="${css(nm)}" opacity="${op}" filter="url(#gloed2)"/><line x1="${x}" y1="${y + 3}" x2="${x}" y2="${y + h - 3}" stroke="${css(nm)}" stroke-width="${sterk >= 8 ? 2.6 : 1.6}" opacity="${op}"/>`;
    }
  });
  const yas = y0 + rijen.length * (h + 30) - 18;
  for (const nm of [400, 450, 500, 550, 600, 650, 700, 750]) s += `<line x1="${gx(nm)}" y1="${yas}" x2="${gx(nm)}" y2="${yas + 6}" stroke="#64748b"/><text x="${gx(nm)}" y="${yas + 22}" font-size="14" text-anchor="middle" fill="#64748b">${nm}</text>`;
  s += `<text x="${GX1}" y="${yas + 40}" font-size="14" text-anchor="end" fill="#64748b">golflengte (nm), zichtbaar licht</text>`;
  return s;
}
/** Vaste laag: alleen opnieuw opbouwen als er iets verandert (dan blijven klikken en focus werken). */
function teken() {
  if (B.gemeten) { SVG.innerHTML = `<g id="vast">${tekenGemeten()}</g><g id="beweeg"></g>`; SVG.setAttribute('aria-label', B.gemeten.alt || B.gemeten.titel); return; }
  SVG.setAttribute('aria-label', 'Waterstofatoom met banen en een spectrum met lijnen');
  const focusN = document.activeElement?.closest?.('.baan')?.dataset.n;
  SVG.innerHTML = `<g id="vast">${(B.weergave === 'atoom' ? tekenAtoom() : tekenNiveaus()) + tekenSpectrum()}</g><g id="beweeg" style="pointer-events:none"></g>`;
  if (focusN) SVG.querySelector(`.baan[data-n="${focusN}"]`)?.focus();
  tekenBeweging();
}
/** Bewegende laag: elk frame. */
function tekenBeweging() {
  const g = SVG.querySelector('#beweeg'); if (!g || B.gemeten) return;
  g.innerHTML = B.weergave === 'atoom' ? tekenFotonen() + tekenAtoomBeweeg() : tekenNiveausBeweeg();
}

/* ---------- animatie ---------- */
function frame(nu) {
  const dt = Math.min(64, nu - laatste); laatste = nu;
  const zichtbaar = !document.hidden;
  if (!gepauzeerd && zichtbaar) {
    klok += dt;
    if (!RUSTIG) B.hoek += dt * 0.0009 / Math.pow(B.n, 1.2);
    B.fotonen = B.fotonen.filter(f => klok - f.t0 < f.duur);
    if (B.sprong && klok - B.sprong.t0 >= B.sprong.duur) { B.n = B.sprong.naar; B.sprong = null; teken(); }
    else tekenBeweging();
  }
  requestAnimationFrame(frame);
}
/** Speel een overgang af. Emissie: elektron springt omlaag en zendt een foton uit. Absorptie: foton komt binnen, dan sprong omhoog. */
function speel(o, {kleur = true, lijn = true, klaar} = {}) {
  B.pijl = {o, kleur};
  B.n = o.van; B.sprong = null; B.fotonen = [];
  const duurSprong = RUSTIG ? 1 : 700, duurFoton = RUSTIG ? 1 : 1700;
  const hoek = B.hoek;
  if (o.soort === 'emissie') {
    B.sprong = {van: o.van, naar: o.naar, t0: klok, duur: duurSprong};
    B.fotonen.push({o, t0: klok + duurSprong * .4, duur: duurFoton, richting: 'uit', bij: o.naar, hoek, kleur});
  } else {
    B.fotonen.push({o, t0: klok, duur: duurFoton * .8, richting: 'in', bij: o.van, hoek, kleur});
    B.sprong = {van: o.van, naar: o.naar, t0: klok + duurFoton * .8, duur: duurSprong};
  }
  B.flits = {t0: o.soort === 'emissie' ? klok : klok + duurFoton * .8};
  const totaal = duurSprong + duurFoton;
  if (lijn) wacht(o.soort === 'emissie' ? duurSprong : duurFoton * .8, () => { B.lijnen.set(sleutel(o), {o, kleur}); teken(); });
  teken();
  if (klaar) wacht(totaal, klaar);
}
/** Wachten in lab-tijd (pauzeert mee). */
function wacht(ms, fn) {
  const doel = klok + ms;
  const kijk = () => { if (klok >= doel) fn(); else requestAnimationFrame(kijk); };
  requestAnimationFrame(kijk);
}
function zetModus(m) { B.modus = m; }

/* ---------- bediening van het beeld ---------- */
document.querySelectorAll('#weergave button').forEach(b => b.onclick = () => {
  B.weergave = b.dataset.w; bewaar('weergave', B.weergave);
  document.querySelectorAll('#weergave button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  teken();
});
document.querySelectorAll('#weergave button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.w === B.weergave)));
$('#pauze').onclick = () => {
  gepauzeerd = !gepauzeerd; $('#pauze').setAttribute('aria-pressed', String(gepauzeerd)); $('#pauze').textContent = gepauzeerd ? 'Verder' : 'Pauzeren';
};
function klikBaan(n) {
  if (!B.klik || B.sprong || n === B.n) return;
  const o = overgang(B.n, n);
  if (TAB === 'vrij') { V.van = o.van; V.naar = o.naar; V.modus = o.soort; zetModus(o.soort); speelVrij(); }
}
SVG.addEventListener('click', e => { const g = e.target.closest('.baan'); if (g) klikBaan(+g.dataset.n); });
SVG.addEventListener('keydown', e => { const g = e.target.closest('.baan'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); klikBaan(+g.dataset.n); } });

function legenda() {
  $('#legenda').innerHTML = `<span><i class="dot" style="background:#ef6a6a"></i>kern (proton)</span><span><i class="dot" style="background:#4d8fe0"></i>elektron</span><span><svg width="28" height="12" aria-hidden="true"><path d="${golf(1, 6, 26, 0, 4, 9)}" fill="none" stroke="#c2410c" stroke-width="2.4"/></svg> foton</span>`;
}
function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }

/* =====================================================================
   NIVEAU EN TABBLADEN
   ===================================================================== */
const NIVEAUS = [{id: 'vwo', naam: 'vwo'}, {id: 'hbo', naam: 'hbo/wo', ook: ['wo'], extra: 'de energie van een mol fotonen'}];
let NIV = 'vwo';
function zetNiv(n, opslaan) {
  NIV = n === 'hbo' ? 'hbo' : 'vwo'; Niveau.regel(NIVEAUS, NIV);
  document.querySelectorAll('#niv button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.n === NIV)));
  PROG = lees('voortgang-' + NIV, {});
  if (opslaan) { bewaar('niveau', NIV); Niveau.bewaar(NIVEAUS, NIV); }
}
document.querySelectorAll('#niv button').forEach(b => b.onclick = () => { if (b.dataset.n === NIV) return; zetNiv(b.dataset.n, true); R = null; Q = null; render(); });

let TAB = 'vrij';
function kiesTab(t) {
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  try { history.replaceState(null, '', location.pathname + location.search + '#' + t); } catch (e) {}
  if (t === 'uitleg') $('#caption').innerHTML = '';   // bijschrift van Oefenen of Vrij proberen niet laten doorlekken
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
  B.klik = TAB === 'vrij';
  if (TAB !== 'oefen' || !Q) B.gemeten = null;
  ({oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg})[TAB]();
  teken();
}

/* =====================================================================
   VRIJ PROBEREN
   ===================================================================== */
const OVERGANGEN = alleLijnen();                       // 15 emissielijnen (6 niveaus)
const V = {van: 3, naar: 2, modus: 'emissie', voorspel: '', gemeten: ''};
function vrijOvergang() { return overgang(V.modus === 'emissie' ? Math.max(V.van, V.naar) : Math.min(V.van, V.naar), V.modus === 'emissie' ? Math.min(V.van, V.naar) : Math.max(V.van, V.naar)); }
function renderVrij() {
  const o = vrijOvergang();
  const idx = OVERGANGEN.findIndex(x => x.hoog === o.hoog && x.laag === o.laag);
  const groepen = {};
  OVERGANGEN.forEach((x, i) => (groepen[x.reeks] ||= []).push(`<option value="${i}" ${i === idx ? 'selected' : ''}>${x.hoog} ↔ ${x.laag}</option>`));
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Een elektron in een waterstofatoom kan alleen op vaste niveaus zitten. Springt het naar een lager niveau, dan zendt het een foton uit. Het foton krijgt precies het energieverschil mee. Dat bepaalt de kleur.</p></div></details></div>
    <p>Hier zijn geen opgaven en geen score. Kies een sprong van het elektron en kijk welk licht er ontstaat. Je kunt ook op een baan in het beeld klikken.</p>
    <div class="pick"><div class="picklabel">Kies een overgang <span>(${OVERGANGEN.length} overgangen)</span></div>
      <div class="pickrow"><button type="button" class="btn sec" id="vvor" aria-label="Vorige overgang">←</button>
        <select id="vkies" aria-label="Overgang tussen twee niveaus">${Object.entries(groepen).map(([r, opts]) => `<optgroup label="${r}-reeks">${opts.join('')}</optgroup>`).join('')}</select>
        <button type="button" class="btn sec" id="vvol" aria-label="Volgende overgang">→</button></div></div>
    <span class="seg" id="vmodus" role="group" aria-label="Emissie of absorptie"><button type="button" data-m="emissie" aria-pressed="${V.modus === 'emissie'}">Emissie: terugvallen</button><button type="button" data-m="absorptie" aria-pressed="${V.modus === 'absorptie'}">Absorptie: opnemen</button></span>
    <p><label class="small" for="vpred">Voorspel eerst (mag ook overslaan)</label><br>
    <select id="vpred"><option value="">In welk gebied ligt het licht?</option><option value="uv">ultraviolet</option><option value="zichtbaar">zichtbaar</option><option value="ir">infrarood</option></select></p>
    <div class="actions"><button type="button" class="btn" id="vspeel">▶ Speel af</button><button type="button" class="btn sec" id="vreeks">Hele ${o.reeks}-reeks</button><button type="button" class="btn sec" id="vwis">Wis spectrum</button></div>
    <div class="fb" id="vfb" aria-live="polite"></div>
    <table class="tabel-uitkomst" id="vtabel" aria-live="polite"></table>
  </section>
  <section class="card"><div class="kop"><h3>Gemeten spectra</h3>
      <details class="info"><summary aria-label="Wat zie je hier?"><span aria-hidden="true">?</span></summary><div><p>Zo zien de spectra eruit als je ze echt meet, met een spectroscoop. Elk element heeft zijn eigen lijnen: een vingerafdruk. Het model van Bohr werkt alleen voor waterstof, met één elektron. Bij andere atomen beïnvloeden de elektronen elkaar.</p></div></details></div>
    <label class="small" for="vgem">Vergelijk met een echt gemeten spectrum</label>
    <select id="vgem"><option value="">Uit: terug naar het atoom</option>${Object.entries(GEMETEN).map(([s, g]) => `<option value="${s}" ${V.gemeten === s ? 'selected' : ''}>${g.naam}</option>`).join('')}<option value="alle" ${V.gemeten === 'alle' ? 'selected' : ''}>alle vijf onder elkaar</option></select>
    <p class="small" id="vgemtekst" aria-live="polite"></p>
  </section>`;
  const gemeten = s => {
    V.gemeten = s;
    if (!s) { B.gemeten = null; $('#vgemtekst').textContent = ''; const x = vrijOvergang(); caption(`n = ${x.van} → n = ${x.naar} · ${nl(x.nm, 0)} nm`, 'Je ziet weer het atoom met de gekozen overgang.'); teken(); return; }
    const rijen = s === 'alle' ? Object.entries(GEMETEN).map(([k, g]) => ({sym: k, label: g.naam})) : [{sym: 'bohr', label: 'waterstof volgens het model van Bohr (gestippeld)'}, {sym: s, label: `${GEMETEN[s].naam}, gemeten`, vet: true}];
    const tekst = s === 'alle' ? 'Vijf elementen, vijf verschillende patronen. Zo herken je een element aan zijn licht.'
      : s === 'H' ? 'Het model van Bohr klopt voor waterstof: de lijnen vallen op dezelfde plaats. Het kleine verschil (ongeveer 0,2 nm) komt doordat het model in vacuüm rekent en de kern stil laat staan.'
      : `${GEMETEN[s].naam[0].toUpperCase() + GEMETEN[s].naam.slice(1)} heeft andere lijnen dan waterstof. Het model van Bohr kan die niet uitrekenen: ${GEMETEN[s].naam} heeft meer dan één elektron.`;
    B.gemeten = {rijen, titel: s === 'alle' ? 'Gemeten spectra' : `${GEMETEN[s].naam[0].toUpperCase() + GEMETEN[s].naam.slice(1)}: model en meting`,
      alt: rijen.map(r => `${r.label}: lijnen bij ${(r.sym === 'bohr' ? bohrZichtbaar() : GEMETEN[r.sym].lijnen.map(l => l[0])).map(nm => nl(nm, 0)).join(', ')} nm`).join('. ')};
    $('#vgemtekst').textContent = tekst; caption(B.gemeten.titel, tekst); teken();
  };
  $('#vgem').onchange = e => gemeten(e.target.value);
  if (V.gemeten) gemeten(V.gemeten); else B.gemeten = null;
  const kies = i => { const x = OVERGANGEN[i]; V.van = x.hoog; V.naar = x.laag; renderVrij(); };
  $('#vkies').onchange = e => kies(+e.target.value);
  $('#vvor').onclick = () => kies((idx - 1 + OVERGANGEN.length) % OVERGANGEN.length);
  $('#vvol').onclick = () => kies((idx + 1) % OVERGANGEN.length);
  document.querySelectorAll('#vmodus button').forEach(b => b.onclick = () => {
    if (V.modus !== b.dataset.m) { V.modus = b.dataset.m; zetModus(V.modus); B.lijnen.clear(); }
    renderVrij(); teken();
  });
  $('#vspeel').onclick = speelVrij;
  $('#vreeks').onclick = () => {
    const lijst = OVERGANGEN.filter(x => x.laag === o.laag).map(x => V.modus === 'emissie' ? x : overgang(x.laag, x.hoog));
    let i = 0; const volgende = () => { if (i >= lijst.length || TAB !== 'vrij') return; const x = lijst[i++], nr = OVERGANGEN.findIndex(y => y.laag === Math.min(x.van, x.naar) && y.hoog === Math.max(x.van, x.naar)); if ($('#vkies') && nr >= 0) { $('#vkies').value = String(nr); V.van = OVERGANGEN[nr].hoog; V.naar = OVERGANGEN[nr].laag; } speel(x, {klaar: volgende}); toonUitkomst(x); };
    volgende();
  };
  $('#vwis').onclick = () => { B.lijnen.clear(); teken(); };
  zetModus(V.modus);
  B.n = vrijOvergang().van;
  caption(`n = ${o.van} → n = ${o.naar}`, o.soort === 'emissie' ? 'Klik op ▶ Speel af of op een baan in het beeld.' : 'Er komt een foton binnen. Past de energie precies, dan springt het elektron omhoog.');
}
function speelVrij() {
  V.gemeten = ''; B.gemeten = null;
  const o = vrijOvergang();
  const p = $('#vpred')?.value || ''; V.voorspel = p;
  renderVrij();
  speel(o);
  toonUitkomst(o, p);
}
function toonUitkomst(o, voorspel) {
  const kl = o.gebied === 'zichtbaar' ? kleurnaam(o.nm) : GEBIED_TEKST[o.gebied];
  const t = $('#vtabel'); if (!t) return;
  t.innerHTML = `<tr><th>Overgang</th><td>n = ${o.van} → n = ${o.naar} (${o.soort})</td></tr>
    <tr><th>Energie van het foton</th><td>${nl(o.dEeV, 2)} eV = ${wet(o.dEJ)} J</td></tr>
    <tr><th>Golflengte λ</th><td>${o.nm < 1000 ? nl(o.nm, 0) : wet(o.nm, 4)} nm</td></tr>
    <tr><th>Frequentie f</th><td>${wet(o.f)} Hz</td></tr>
    <tr><th>Soort licht</th><td><span class="lijnkleur" style="background:${css(o.nm)}"></span>${kl}</td></tr>
    <tr><th>Reeks</th><td>${o.reeks} (laagste niveau n = ${o.laag})</td></tr>`;
  const fb = $('#vfb');
  if (voorspel) { const ok = voorspel === o.gebied; fb.className = 'fb ' + (ok ? 'good' : 'info'); fb.innerHTML = ok ? `<b>Je voorspelling klopt.</b> ${nl(o.nm, 0)} nm is ${GEBIED_TEKST[o.gebied]}.` : `Je voorspelde ${GEBIED_TEKST[voorspel]}. Het is ${GEBIED_TEKST[o.gebied]}: ${nl(o.nm, 0)} nm.`; }
  caption(`n = ${o.van} → n = ${o.naar} · ${nl(o.nm, 0)} nm`, o.soort === 'emissie'
    ? `Het elektron valt ${o.van - o.naar} ${o.van - o.naar === 1 ? 'niveau' : 'niveaus'} terug. Het foton neemt ${nl(o.dEeV, 2)} eV mee: ${kl}.`
    : `Het foton van ${nl(o.dEeV, 2)} eV wordt opgenomen. Die kleur ontbreekt nu in het spectrum: een donkere lijn.`);
}

/* =====================================================================
   OEFENEN
   ===================================================================== */
const LEVELS_VWO = [
  {id: 1, title: 'Golf en foton', ex: 'c = λ · f · E = h · f', desc: 'Van golflengte naar frequentie en de energie van één foton.'},
  {id: 2, title: 'Energie van een sprong', ex: 'Eₙ = −13,6 eV / n²', desc: 'Bereken de energie van twee niveaus en het verschil.'},
  {id: 3, title: 'Golflengte van een lijn', ex: 'λ = h · c / E', desc: 'Van energie naar golflengte. Ligt het licht in uv, zichtbaar of ir?'},
  {id: 4, title: 'Welke overgang?', ex: '486 nm → n = 4 → 2', desc: 'Je ziet een lijn. Zoek de sprong die erbij hoort.'},
  {id: 5, title: 'Reeksen en absorptie', ex: 'Lyman · Balmer · Paschen', desc: 'Begrip: reeksen, donkere lijnen, ioniseren, lijnen tellen.'},
  {id: 8, title: 'Gemeten spectra', ex: 'helium · natrium · kwik · neon', desc: 'Herken een gas aan zijn lijnen. Waar het model van Bohr ophoudt.'},
  {id: 6, title: 'Alles door elkaar', ex: 'kies zelf de aanpak', desc: 'Opgaven uit alle onderdelen.'},
];
const LEVEL_HBO = {id: 7, title: 'Energie per mol fotonen', ex: 'E · N_A in kJ/mol', desc: 'Hoeveel energie zit er in een mol fotonen? Vergelijk met een binding.'};
const levels = () => NIV === 'hbo' ? [...LEVELS_VWO.slice(0, 6), LEVEL_HBO, LEVELS_VWO[6]] : LEVELS_VWO;
const nrVan = id => levels().findIndex(l => l.id === id) + 1;
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = {}, R = null, Q = null;

function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const L = levels(), next = L.find(l => !PROG[l.id]?.mastered) || L.at(-1);
  B.pijl = null; B.verborgen = false;
  caption('Leerpad', 'Kies een onderdeel. In het beeld zie je de sprong van het elektron.');
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <ol class="path">${L.map((l, i) => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : i + 1}</span>
      <div class="lvtxt"><strong>${l.title}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best != null ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Getallen mag je typen als 4,57e14 of 4,57 × 10^14. Je voortgang blijft bewaard in deze browser.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = {level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: []}; $('#score').textContent = ''; nieuweVraag(); }
function nieuweVraag() {
  const v = maakVraag(R.level, Math.random, NIV);
  Q = {...v, stap: 0, fout: false, invoer: []};
  B.lijnen.clear(); zetModus('emissie');
  B.gemeten = null;
  if (v.gemeten?.onbekend) B.gemeten = {titel: 'Welk gas is dit?', rijen: [{sym: v.gemeten.onbekend, label: 'onbekend gas', vet: true}, ...v.gemeten.opties.map(s => ({sym: s, label: GEMETEN[s].naam}))],
    alt: [['onbekend gas', v.gemeten.onbekend], ...v.gemeten.opties.map(s => [GEMETEN[s].naam, s])].map(([n, s]) => `${n}: lijnen bij ${GEMETEN[s].lijnen.map(l => nl(l[0], 0)).join(', ')} nm`).join('. ')};
  else if (v.gemeten?.toon) B.gemeten = {titel: 'Model en meting', rijen: [{sym: 'bohr', label: 'waterstof volgens het model van Bohr (gestippeld)'}, {sym: v.gemeten.toon, label: `${GEMETEN[v.gemeten.toon].naam}, gemeten`, vet: true}]};
  if (v.overgang) { B.n = v.overgang.van; B.pijl = {o: v.overgang, kleur: false}; }
  else { B.pijl = null; }
  caption(esc(v.onderwerp), v.overgang ? 'De kleur van het foton zie je pas na je antwoord.' : 'Werk de stappen links uit.');
  render();
  $('#left input')?.focus({preventScroll: true});
  vraagInBeeld();
}
function supportDots() { const i = SUPPORT.indexOf(R.support); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`; }
function hint(tekst) {
  if (R.support === 'none') return '';
  if (R.support === 'medium') return `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${tekst}</p></div>`;
  return `<p class="hand">${tekst}</p>`;
}
function zichtbareStappen() {
  // Bij minder hulp vallen tussenstappen weg: dan blijven alleen de laatste stap(pen) over.
  const n = Q.stappen.length;
  if (R.support === 'none' && n > 2) return Q.stappen.map((s, i) => i >= n - 1 || !!s.keuze);
  return Q.stappen.map(() => true);
}
function renderVraag() {
  const L = levels().find(l => l.id === R.level), zicht = zichtbareStappen();
  let html = `<div class="qhead"><span>${nrVan(R.level)}. ${L.title} · vraag ${R.i + 1} van ${ROUND_LEN}</span><span class="tag">${esc(Q.onderwerp)}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt"><div class="ask">${Q.ask}</div><div class="big">${Q.big}</div></div>`;
  let nr = 0;
  Q.stappen.forEach((s, i) => {
    if (!zicht[i]) { if (Q.stap === i) Q.stap++; return; }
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
  $('#left').querySelectorAll('.choice').forEach(b => b.onclick = () => beoordeel(+b.dataset.i, b.dataset.k, b));
  $('#left').querySelectorAll('form.inrow').forEach(f => f.onsubmit = e => { e.preventDefault(); const i = +f.dataset.i; beoordeel(i, $('#s' + i).value); });
  if (Q.stap >= Q.stappen.length) klaarMetVraag();
}
function beoordeel(i, waarde, knop) {
  const s = Q.stappen[i], fb = $('#fb' + i);
  if (s.keuze) {
    if (waarde === s.antwoord) { Q.stap = i + 1; return volgendeStap(); }
    knop?.classList.add('no'); Q.fout = true; fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${s.hint}`; return;
  }
  const v = leesGetal(waarde);
  if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.textContent = 'Vul een getal in, bijvoorbeeld 4,57e14 of 656.'; return; }
  if (klopt(v, s.antwoord)) { Q.invoer[i] = waarde; Q.stap = i + 1; return volgendeStap(); }
  Q.fout = true; fb.className = 'fb bad';
  let extra = '';
  if (klopt(-v, s.antwoord)) extra = /minteken/i.test(s.hint) ? '' : 'Let op het minteken. ';
  else if (klopt(v * 1e9, s.antwoord) || klopt(v / 1e9, s.antwoord)) extra = 'Je zit er een factor 10⁹ naast: reken nm en m goed om. ';
  else if (klopt(v * EV, s.antwoord) || klopt(v / EV, s.antwoord)) extra = 'Haal joule en elektronvolt niet door elkaar. ';
  else if (s.antwoord !== 0 && Math.abs(Math.log10(Math.abs(v / s.antwoord)) - Math.round(Math.log10(Math.abs(v / s.antwoord)))) < 0.01 && Math.abs(v / s.antwoord) > 5) extra = 'Het getal klopt bijna, maar de macht van tien niet. ';
  fb.innerHTML = `<b>Niet goed.</b> ${extra}${s.hint}`;
}
function volgendeStap() {
  renderVraag();
  const vol = $('#left input:not([disabled])'); if (vol) vol.focus();
}
function klaarMetVraag() {
  if (Q.afgerond) return toonVolgende();
  Q.afgerond = true;
  const schoon = !Q.fout; R.res.push({ok: schoon, t: `${Q.onderwerp}: ${Q.big}`}); schoon ? R.goed++ : R.fout++;
  Q.melding = adapt(schoon);
  // pas nu het foton in kleur laten zien
  const o = Q.overgang || (Q.nm ? {nm: Q.nm, soort: 'emissie', van: 3, naar: 2, hoog: 3, laag: 2, gebied: Q.nm < 380 ? 'uv' : Q.nm > 750 ? 'ir' : 'zichtbaar', reeks: ''} : null);
  if (Q.overgang) { speel(Q.overgang, {kleur: true}); caption(`${nl(Q.overgang.nm, 0)} nm · ${kleurnaam(Q.overgang.nm)}`, `n = ${Q.overgang.van} → n = ${Q.overgang.naar}: ${nl(Q.overgang.dEeV, 2)} eV, ${Q.overgang.reeks}-reeks.`); }
  else if (o) { B.lijnen.set('lamp', {o: {...o, nm: Q.nm}, kleur: true}); caption(`${Q.nm} nm · ${kleurnaam(Q.nm)}`, 'Zo ziet deze lijn eruit in het spectrum.'); }
  $('#score').textContent = `${R.goed} van ${R.i + 1} foutloos`;
  toonVolgende();
}
function toonVolgende() {
  const laatste = R.i === ROUND_LEN - 1;
  $('#nextwrap').innerHTML = `${Q.melding || ''}<div class="actions" style="margin-top:10px"><button class="btn" id="verder">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
  $('#verder').onclick = () => { R.i++; if (R.i >= ROUND_LEN) { R.klaar = true; Q = null; bewaarRonde(); render(); } else nieuweVraag(); };
  $('#verder').focus();
}
function adapt(schoon) {
  const i = SUPPORT.indexOf(R.support);
  if (schoon) { R.streak++; const nodig = R.support === 'full' ? 2 : 3; if (i < 2 && R.streak >= nodig) { R.support = SUPPORT[i + 1]; R.streak = 0; return `<div class="fb good">Goed bezig! Bij de volgende vraag krijg je minder hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
  else { R.streak = 0; if (i > 0) { R.support = SUPPORT[i - 1]; return `<div class="fb info">Bij de volgende vraag krijg je weer meer hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
  return '';
}
function bewaarRonde() { const p = PROG[R.level] || {}; p.best = Math.max(p.best || 0, R.goed); if (R.goed >= MASTER) p.mastered = true; PROG[R.level] = p; bewaar('voortgang-' + NIV, PROG); }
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
const WALK = [
  {id: 'golf', t: '1. Licht is een golf', p: 'Licht is een elektromagnetische golf. Voor elke golf geldt <b>c = λ · f</b>: lichtsnelheid = golflengte × frequentie. Zichtbaar licht heeft een golflengte van ongeveer 380 nm (violet) tot 750 nm (rood).', doe: () => { B.lijnen.clear(); zetModus('emissie'); }},
  {id: 'fotonen', t: '2. Licht komt in pakketjes', p: 'Licht wordt uitgezonden en opgenomen in pakketjes: <b>fotonen</b>. Eén foton heeft energie <b>E = h · f</b>. Blauw licht heeft een hogere frequentie dan rood, dus een blauw foton heeft meer energie.', doe: () => { B.lijnen.clear(); speel(overgang(4, 2)); }},
  {id: 'niveaus', t: '3. Vaste niveaus', p: 'In het model van Bohr kan het elektron alleen op vaste niveaus zitten. Voor waterstof geldt <b>Eₙ = −13,6 eV / n²</b>. Het laagste niveau (n = 1) heet de grondtoestand. Bekijk het ook als energieschema.', doe: () => { B.n = 1; B.pijl = null; }},
  {id: 'terugvallen', t: '4. Terugvallen geeft licht', p: 'Valt het elektron van n = 3 naar n = 2, dan zendt het een foton uit met precies het verschil: <b>ΔE = 1,89 eV</b>. Met <b>λ = h · c / E</b> vind je 656 nm: rood licht.', doe: () => { B.lijnen.clear(); speel(overgang(3, 2)); }},
  {id: 'reeksen', t: '5. Lijnen in reeksen', p: 'Elke sprong geeft één lijn. Sprongen die op hetzelfde niveau eindigen, vormen een <b>reeks</b>. Eindigt de sprong op n = 2 (Balmer), dan valt het licht in het zichtbare deel. Op n = 1 (Lyman) is het uv, op n = 3 (Paschen) ir.', doe: () => { B.lijnen.clear(); const l = alleLijnen().filter(x => x.laag === 2); let i = 0; const v = () => { if (i < l.length && TAB === 'uitleg' && W === 4) speel(l[i++], {klaar: v}); }; v(); }},
  {id: 'absorptie', t: '6. Absorptie: donkere lijnen', p: 'Stuur je wit licht door waterstofgas, dan neemt het gas alleen fotonen op die <b>precies</b> passen bij een sprong omhoog. Die kleuren ontbreken: je ziet donkere lijnen, op dezelfde plekken als de emissielijnen.', doe: () => { B.lijnen.clear(); zetModus('absorptie'); speel(overgang(2, 3)); }},
  {id: 'grenzen-bohr', t: '7. De grenzen van Bohr', p: 'Het model van Bohr werkt goed voor waterstof. Voor atomen met meer elektronen klopt het niet. Elektronen draaien ook niet echt in banen: de quantummechanica beschrijft ze met <b>orbitalen</b>. De energieniveaus blijven wel bestaan.', doe: () => { zetModus('emissie'); B.pijl = null; }},
  {id: 'andere-elementen', t: '8. Andere elementen', p: 'Het model van Bohr werkt alleen voor waterstof: één elektron rond een kern. Andere atomen hebben meer elektronen, die elkaar beïnvloeden. Toch heeft elk element vaste niveaus en dus <b>eigen lijnen</b>: een vingerafdruk. Zo herken je een gas aan zijn licht, en zo weten sterrenkundigen waar sterren van gemaakt zijn.', doe: () => { B.gemeten = {titel: 'Gemeten spectra', rijen: Object.entries(GEMETEN).map(([k, g]) => ({sym: k, label: g.naam}))}; }},
];
let W = 0, speelUit = null;
function renderUitleg() {
  const w = WALK[W];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${WALK.length}<span class="wdots">${WALK.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep"><h3>${w.t}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t.replace(/^\d+\. /, ''), laatste: W === WALK.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === WALK.length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">▶ Speel alles af</button></div></section>
    <section class="card"><div class="kop"><h2>Formules</h2><details class="info"><summary aria-label="Welke constanten?"><span aria-hidden="true">?</span></summary><div><p>h = 6,626 × 10⁻³⁴ J s · c = 2,998 × 10⁸ m/s · 1 eV = 1,602 × 10⁻¹⁹ J${NIV === 'hbo' ? ' · N<sub>A</sub> = 6,022 × 10²³ mol⁻¹' : ''}</p></div></details></div>
      <div class="formules"><div><b>c = λ · f</b>golf</div><div><b>E = h · f = h · c / λ</b>foton</div><div><b>Eₙ = −13,6 eV / n²</b>${NIV === 'hbo' ? '= −2,179 × 10⁻¹⁸ J / n²' : 'waterstof'}</div><div><b>E<sub>foton</sub> = E<sub>hoog</sub> − E<sub>laag</sub></b>sprong</div></div></section>
    <section class="card"><h2>Reeksen</h2><div class="decide"><div class="a"><b>Lyman</b><br>eindigt op n = 1<br>ultraviolet</div><div class="b"><b>Balmer</b><br>eindigt op n = 2<br>zichtbaar (en een beetje uv)</div></div><p class="small">Paschen eindigt op n = 3 en ligt in het infrarood.</p></section>`;
  const ga = gaStap;
  $('#wvor').onclick = () => ga(W - 1); $('#wvol').onclick = () => ga(W + 1);
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => ga(+b.dataset.w));
  $('#wspeel').onclick = () => { ga(0); const door = () => { if (W < WALK.length - 1) speelUit = setTimeout(() => { if (TAB === 'uitleg') { ga(W + 1); door(); } }, 5200); }; door(); };
  if (!$('#caption').textContent) caption(w.t, w.p.replace(/<[^>]+>/g, ''));
  UitlegHulp.koppel({gaNaar: gaNaarStap});
}
function gaStap(i) { clearTimeout(speelUit); W = i; B.gemeten = null; WALK[W].doe(); caption(WALK[W].t, WALK[W].p.replace(/<[^>]+>/g, '')); renderUitleg(); teken(); }
/* Hulpknoppen onder een stap (gedeeld/uitleghulp.js): naar een stap springen via zijn vaste ID. */
function gaNaarStap(id) { const i = WALK.findIndex(x => x.id === id); if (i >= 0) gaStap(i); }
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea,nav.tabs')) return;
  if (e.key === 'ArrowRight' && W < WALK.length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click();
});

/* =====================================================================
   START
   ===================================================================== */
zetNiv(Niveau.start(NIVEAUS, lees('niveau', null)), false);
legenda();
const start = (location.hash || '').slice(1);
const hervat = UitlegHulp.hervat();
kiesTab(hervat ? 'uitleg' : ['oefen', 'vrij', 'uitleg'].includes(start) ? start : 'vrij');
if (hervat) gaNaarStap(hervat); else if (TAB === 'uitleg') WALK[0].doe();
requestAnimationFrame(t => { laatste = t; frame(t); });

/* testhaak (alleen lezen en sturen voor browsertests) */
window.Spectrumlab = {
  toestand: () => ({TAB, NIV, n: B.n, lijnen: [...B.lijnen.keys()], modus: B.modus, Q: Q && {level: Q.level, stap: Q.stap, stappen: Q.stappen.map(s => s.antwoord), keuze: Q.stappen.map(s => !!s.keuze)}, R: R && {i: R.i, goed: R.goed, klaar: !!R.klaar}}),
  kiesTab, startRonde, zetNiv: n => { zetNiv(n, false); render(); },
};
