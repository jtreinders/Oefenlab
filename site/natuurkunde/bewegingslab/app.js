/* Bewegingslab – bewegingen, vmbo-TL leerjaar 4. Labstijl: Oefenen (leerpad) · Vrij proberen · Uitleg.
   Het beeld: een voertuig rijdt over een meetlat; bij elke flits wordt het beeld wit en blijft er een
   "foto" staan (stroboscoop). Onder het beeld groeit het (s,t)-, (v,t)- of (a,t)-diagram mee. */
import {voertuigDefs, teken, wielHoek, MATEN} from '../../gedeeld/voertuigen.js';
import {bereidBeeldVoor, rustigeAchtergrond, beeldDefs, ondergrond, railDetails, voertuigBeeld} from './beeld.js';
import {beweging, soort, flitsen, stap, getal, leesGetal, klopt, eindSnelheid, valTijdLucht, G_HV} from './model.js';
import {getalGoed, leesGetal as leesInvoerGetal} from '../../gedeeld/nakijken.js';
import '../../gedeeld/niveau.js';
import {WALK_HV, LEVELS_HV, maakHV, raaklijnLaag, vlakLaag} from './havo-vwo.js';
import {HELLING, RIJDEN, STILSTAAN, hellingMarkering} from './uitleg-grafiek.js';
import '../../gedeeld/uitleghulp.js';
import {HULP} from './uitleghulp.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'bewegingslab';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) {} };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const kies = l => l[Math.floor(Math.random() * l.length)];
const G = (x, d = 2) => getal(x, d);
/* Op havo/vwo heet het (s,t)-diagram een (x,t)-diagram en is g = 9,81 m/s². */
let HV = false;
const AS = t => HV ? String(t).replace(/\(s,t\)/g, '(x,t)').replace(/9,8 m\/s²(<\/b>)? \(in opgaven 10 m\/s²\)/g, '9,81 m/s²$1') : String(t);
const SUB = t => AS(t).replace(/_(gem|eind|begin|raaklijn|e|b)(?![a-z])/g, '<sub>$1</sub>');
const schud = l => { const c = l.slice(); for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c; };
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- situaties ---------- */
/* ctrl: welke schuifjes bij Vrij proberen horen. Een constante beweging heeft geen versnelling om in te stellen. */
const SCEN = {
  scooter: {naam: 'Scooter trekt op', vt: 'scooter', vb: 0, a: 2, T: 5, dt: .5, schaal: 1, grond: 'straat', ctrl: ['vb', 'a'], vbMax: 10, aMin: .5, aMax: 4},
  auto: {naam: 'Auto rijdt met constante snelheid', vt: 'auto', vb: 14, a: 0, T: 4, dt: .5, schaal: .78, grond: 'straat', ctrl: ['vb'], vbMin: 2, vbMax: 30},
  hardloper: {naam: 'Sprinter met constante snelheid', vt: 'hardloper', vb: 9, a: 0, T: 4, dt: .5, schaal: 1.05, grond: 'baan', ctrl: ['vb'], vbMin: 2, vbMax: 11},
  sprintstart: {naam: 'Sprinter komt uit de startblokken', vt: 'hardloper', vb: 0, a: 4, T: 2.5, dt: .25, schaal: 1.05, grond: 'baan', ctrl: ['a'], aMin: 1, aMax: 8, start: true},
  fietser: {naam: 'Fietser remt af', vt: 'fietser', vb: 8, a: -2, T: 4.5, dt: .5, schaal: .95, grond: 'fietspad', ctrl: ['vb', 'vert'], vbMin: 2, vbMax: 12, aMin: .5, aMax: 4},
  karretje: {naam: 'Karretje op een schuine luchtkussenbaan', vt: 'karretje', vb: 0, hoek: 3, T: 3, dt: .25, schaal: 1.4, grond: 'baan-lk', ctrl: ['vb', 'hoek'], vbMax: 1},
  bal: {naam: 'Bal valt van een toren', vt: 'bal', vb: 0, a: 10, h: 5, dt: .1, schaal: 1, grond: 'val', ctrl: ['h', 'g'], val: true},
  // alleen havo/vwo
  keren: {hv: true, keert: true, naam: 'Auto remt en rijdt achteruit', vt: 'auto', vb: 8, a: -2, T: 7, dt: 1, schaal: .78, grond: 'straat', ctrl: ['vb', 'vert'], vbMin: 4, vbMax: 12, aMin: 1, aMax: 4},
  strandbal: {hv: true, lucht: true, naam: 'Strandbal valt met luchtweerstand', vt: 'bal', straal: 17, vb: 0, a: G_HV, h: 20, massa: .1, dt: .25, schaal: 1, grond: 'val', ctrl: ['h', 'massa'], val: true},
};
const versnHoek = h => Math.round(9.8 * Math.sin(h * Math.PI / 180) * 100) / 100;   // a = g · sin(hoek), zonder wrijving
const valTijd = (h, a, vb = 0) => (-vb + Math.sqrt(vb * vb + 2 * a * h)) / a;           // tijd tot de grond
SCEN.karretje.a = versnHoek(SCEN.karretje.hoek);
SCEN.bal.T = valTijd(SCEN.bal.h, SCEN.bal.a);
SCEN.strandbal.T = valTijdLucht(SCEN.strandbal.h, G_HV, eindSnelheid(SCEN.strandbal.massa));
const skeys = () => Object.keys(SCEN).filter(k => HV || !SCEN[k].hv);

/* ---------- toestand van het beeld ---------- */
let P = null;          // {key, vb, a, T, dt, m (model), t, spelend, tempo, flits, verberg, gTyp}
let gTyp = 'st', raf = 0, laatst = 0, flitsTot = 0, toonFlitsen = true;
function zetBeeld(key, o = {}) {
  const S = SCEN[key];
  const vb = o.vb ?? S.vb, hoek = o.hoek ?? S.hoek, a = o.a ?? (hoek != null ? versnHoek(hoek) : S.a), h = o.h ?? S.h, ve = S.lucht ? eindSnelheid(o.massa ?? S.massa, a) : 0, T = o.T ?? (S.lucht ? valTijdLucht(h, a, ve) : S.val ? valTijd(h, a, vb) : S.T), dt = o.dt ?? S.dt;
  stopSpel();
  P = {key, S, vb, a, T, dt, h, hoek, m: beweging({vb, a, T, keert: S.keert, ve}), raak: o.raak, vlak: o.vlak, t: Math.min(o.t ?? 0, T), tempo: P?.tempo || 1, verberg: o.verberg || {}, label: o.label, helling: !!o.helling};
  P.fl = flitsen(T, dt);
  // schaal: past de hele beweging in beeld (met een nette meetlat)
  const sMax = Math.max(P.m.sTop, S.val ? 1 : 2);
  if (S.val) { P.sMax = h; P.lat = stap(h, 6); }
  else { P.lat = stap(sMax * 1.05, 8); P.sMax = Math.ceil(sMax * 1.08 / P.lat) * P.lat; }
  $('#terug').max = T; $('#terug').value = P.t;
  if (o.g) gTyp = o.g;
  document.querySelectorAll('.gkeus button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.g === gTyp)));
  teken_();
}
function stopSpel() { cancelAnimationFrame(raf); raf = 0; if (P) P.spelend = false; $('#speel').textContent = '▶ Afspelen'; }
function speel() {
  if (!P) return;
  if (P.spelend) { stopSpel(); return; }
  if (P.t >= P.T - 1e-6) P.t = 0;
  if (REDUCED) { P.t = P.T; teken_(); return; }
  P.spelend = true; $('#speel').textContent = '❚❚ Pauze'; laatst = performance.now();
  const stapje = nu => {
    if (!P.spelend) return;
    const oud = P.t; P.t = Math.min(P.T, P.t + (nu - laatst) / 1000 * P.tempo); laatst = nu;
    if (toonFlitsen && P.fl.some(f => f > oud + 1e-9 && f <= P.t + 1e-9)) flitsTot = nu + 110;
    teken_(nu);
    if (P.t >= P.T) { stopSpel(); window.OefenlabAfspeel?.klaar('#vgo'); setTimeout(() => teken_(), 160); return; }
    raf = requestAnimationFrame(stapje);
  };
  raf = requestAnimationFrame(stapje);
}
$('#speel').onclick = speel;
$('#opnieuw').onclick = () => { stopSpel(); P.t = 0; teken_(); };
$('#tempo').onchange = e => { if (P) P.tempo = Number(e.target.value); };
$('#terug').oninput = e => { stopSpel(); P.t = Number(e.target.value); teken_(); };
document.querySelectorAll('.gkeus button').forEach(b => b.onclick = () => { gTyp = b.dataset.g; document.querySelectorAll('.gkeus button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); tekenGrafiek(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) stopSpel(); });

/* ---------- het beeld tekenen ---------- */
const X0 = 70, X1 = 735, GROND = 226;
function tekenGrond(S) {
  if (S.val) { // toren van de grond (y = 296) tot de rand waar de bal vanaf valt (y = 44)
    let t = `<rect x="0" y="0" width="800" height="296" fill="#f3f7fb"/>${rustigeAchtergrond(S.grond, 296)}<rect x="0" y="296" width="800" height="24" fill="#9bbf7a"/><path d="M0 296 H800" stroke="#5f8a45" stroke-width="2"/>`;
    t += `<path d="M150 296 V60 L170 44 H286 V56 H180 V296 Z" fill="url(#bew-torenmetaal)" stroke="#8d6c43" stroke-width="2"/><path d="M150 296 V60 L170 44 H286 V56 H180 V296 Z" fill="url(#bew-baksteen)"/><path d="M170 44 H286 V56 H173" fill="none" stroke="#736149" stroke-width="2"/>`;
    for (let y = 70; y < 290; y += 24) t += `<path d="M150 ${y} H180" stroke="#b9a47e"/>`;
    for (let y = 80; y < 280; y += 60) t += `<rect x="157" y="${y}" width="16" height="24" rx="3" fill="#dcebf7" stroke="#8d6c43"/>`;
    return t + `<path d="M286 44 V56" stroke="#8d6c43" stroke-width="2"/><text x="214" y="38" text-anchor="middle" class="scenetxt" style="font-size:13px">toren, ${G(P.h, 1)} m hoog</text>`;
  }
  const lucht = `<rect x="0" y="0" width="800" height="${GROND}" fill="#f3f7fb"/>${rustigeAchtergrond(S.grond, GROND)}`;
  if (S.grond === 'baan') return lucht + `${ondergrond('baan', GROND)}<path d="M0 ${GROND + 2} H800 M0 ${GROND + 20} H800" stroke="#fff" stroke-width="2"/>`;
  if (S.grond === 'fietspad') return lucht + `${ondergrond('fietspad', GROND)}<path d="M0 ${GROND + 1} H800" stroke="#fff" stroke-width="2" stroke-dasharray="20 14"/>`;
  if (S.grond === 'baan-lk') return `${railDetails()}<path d="M20 240 H780" stroke="#3a3f47" stroke-width="2"/>`;
  return lucht + `${ondergrond('straat', GROND)}<path d="M0 ${GROND + 11} H800" stroke="#fff" stroke-width="2.5" stroke-dasharray="26 18"/>`;
}
function meetlat() {
  const lk = P.S.grond === 'baan-lk', Y = lk ? 242 : 262, d = lk ? -8 : 0;
  const px = (X1 - X0) / P.sMax; let s = `<g class="as"${lk ? ' style="font-size:12px"' : ''}><line x1="${X0}" y1="${Y}" x2="${X1}" y2="${Y}" stroke="#1d2433" stroke-width="1.5"/>`;
  const klein = P.lat / 5;
  for (let k = 0; k * klein <= P.sMax + 1e-9; k++) {
    const x = X0 + k * klein * px, groot = k % 5 === 0;
    s += `<line x1="${x}" y1="${Y}" x2="${x}" y2="${Y + (groot ? 12 : 6) + d / 2}" stroke="#1d2433" stroke-width="${groot ? 1.4 : .8}"/>`;
    if (groot) s += `<text x="${x}" y="${lk ? Y + 26 : 292}" text-anchor="middle" ${lk ? 'style="font-size:12px"' : ''}>${G(k * klein)}</text>`;
  }
  return s + (lk ? '' : `<text x="${X1}" y="312" text-anchor="end" class="lbl">${HV ? 'x' : 's'} (m)</text>`) + '</g>';
}
function meetlatV() {
  const Y0 = 44, Y1 = 296, px = (Y1 - Y0) / P.sMax; let s = `<g class="as"><line x1="345" y1="${Y0}" x2="345" y2="${Y1}" stroke="#1d2433" stroke-width="1.5"/>`;
  const klein = P.lat / 5;
  for (let k = 0; k * klein <= P.sMax + 1e-9; k++) {
    const y = Y0 + k * klein * px, groot = k % 5 === 0;
    s += `<line x1="345" y1="${y}" x2="${groot ? 359 : 353}" y2="${y}" stroke="#1d2433" stroke-width="${groot ? 1.4 : .8}"/>`;
    if (groot) s += `<text x="367" y="${y + 5}">${G(k * klein)}</text>`;
  }
  return s + `<text x="367" y="30" class="lbl">${HV ? 'x' : 's'} (m) ↓</text></g>`;
}
function voertuigOp(sm, t, spook) {
  const S = P.S, vt = S.vt, maat = MATEN[vt] || {};
  if (S.val) {
    const y = 44 + sm * (296 - 44) / P.sMax;
    const o = {x: 304, y, straal: S.straal || 13, wiel: sm * 2};
    const raster = voertuigBeeld('bal', o, spook);
    return `<g data-fototijd="${t}" data-meetpunt="${sm}" data-fototype="${spook ? 'flits' : 'live'}" ${spook ? 'opacity=".68"' : ''}><g ${spook && raster ? 'opacity=".44" filter="url(#bew-bleek)"' : ''}>${raster || teken('bal', o)}</g><line x1="318" y1="${y}" x2="345" y2="${y}" stroke="#d1124e" stroke-width="${spook ? 2 : 3}"/></g>`;
  }
  const x = X0 + sm * (X1 - X0) / P.sMax;
  const opt = {x, y: GROND + (S.grond === 'baan-lk' ? 0 : 6), schaal: S.schaal, wiel: wielHoek(sm, maat.wiel || .3) * (vt === 'scooter' ? 1 : 1), fase: sm / (vt === 'fietser' ? 4.5 : maat.pas || 2.2), remlicht: P.a < 0 && P.m.v(t) > 0};
  if (S.start) opt.start = t <= 1e-6 ? 1 : Math.max(0, .9 - P.m.v(t) / 7);
  if (vt === 'karretje') opt.y = 240;
  const raster = voertuigBeeld(vt, opt, spook);
  const groep = `<g data-fototijd="${t}" data-meetpunt="${sm}" data-fototype="${spook ? 'flits' : 'live'}" ${spook ? raster ? 'opacity=".29" filter="url(#bew-bleek)"' : 'opacity=".42"' : ''}>${raster || teken(vt, opt)}</g>`;
  if (vt === 'karretje') return groep + `<path data-meetmarkering d="M${x} 241 l-3 -5 h6 Z" fill="#d1124e" ${spook ? 'opacity=".75"' : ''}/>`;
  return groep + `<path data-meetmarkering d="M${x} 256 l-5 -9 h10 Z" fill="#d1124e" ${spook ? 'opacity=".75"' : ''}/>`;
}
/* de luchtkussenbaan staat echt schuin: baan, meetlat en karretje draaien mee */
const schuin = (S, inhoud) => S.grond === 'baan-lk' ? `<g transform="rotate(${(P.hoek || 0).toFixed(2)} 780 272)">${inhoud}</g>` : inhoud;
function teken_(nu = performance.now()) {
  if (!P) return;
  const S = P.S;
  let w = tekenGrond(S) + (S.val ? meetlatV() : meetlat());
  const gezien = P.fl.filter(f => f <= P.t + 1e-9);
  if (toonFlitsen) gezien.forEach(f => { if (f < P.t - 1e-6) w += voertuigOp(P.m.s(f), f, true); });
  w += voertuigOp(P.m.s(P.t), P.t, false);
  if (S.start) w += `<g transform="translate(${X0} ${GROND + 6})"><path d="M-30 0 L-18 -14 L-10 0 Z M-8 0 L2 -12 L8 0 Z" fill="#7d8899" stroke="#1d2433" stroke-width="1.2" opacity="${P.t > 0 ? .9 : 0}"/></g>`;
  let s = voertuigDefs() + beeldDefs() + (S.grond === 'baan-lk' ? (() => { const r = (P.hoek || 0) * Math.PI / 180, yl = 272 - 740 * Math.sin(r);
    return `<rect x="0" y="0" width="800" height="320" fill="#f3f7fb"/><rect x="0" y="300" width="800" height="20" fill="#c6a06a"/><path d="M0 300 H800" stroke="#8d6c43" stroke-width="2"/><rect x="752" y="270" width="16" height="30" fill="#7d8899"/><rect x="28" y="${yl.toFixed(1)}" width="44" height="${(300 - yl).toFixed(1)}" fill="#b98c58" stroke="#6b4a2a"/><text x="50" y="296" text-anchor="middle" class="scenetxt" style="font-size:12px">blokje</text><text x="790" y="24" text-anchor="end" class="scenetxt" style="font-size:13px">helling ${G(P.hoek, 1)}° · a = ${G(P.a)} m/s²</text>`; })() : '') + schuin(S, w);
  s += `<text x="${S.val ? 790 : 16}" y="24" ${S.val ? 'text-anchor="end"' : ''} class="scenetxt" style="font-weight:700">${esc(P.label || S.naam)}</text>`;
  s += `<text x="${S.val ? 790 : 16}" y="46" ${S.val ? 'text-anchor="end"' : ''} class="scenetxt">${P.verberg.t ? '' : `t = ${G(P.t)} s · `}flits elke ${G(P.dt)} s</text>`;
  if (nu < flitsTot) { const o = Math.min(.92, (flitsTot - nu) / 110 * 1.4); s += `<rect x="0" y="0" width="800" height="320" fill="#fff" opacity="${o.toFixed(2)}"/>`; }
  $('#scene').innerHTML = s;
  const VB = P.verberg; $('#scene').style.display = VB.scene ? 'none' : ''; $('.bedien').hidden = !!VB.scene; $('#uitlees').hidden = !!VB.scene; $('.gkeus').hidden = !!(VB.grafiek || VB.scene); $('#grafiek').style.display = VB.grafiek ? 'none' : '';
  $('#terug').value = P.t; $('#terugt').textContent = P.verberg.t ? '' : G(P.t) + ' s';
  const V = P.verberg;
  $('#uitlees').innerHTML = [['t', V.t ? '?' : G(P.t) + ' s'], [HV ? 'x' : 's', V.s ? '?' : G(P.m.s(P.t)) + ' m'], ['v', V.v ? '?' : G(P.m.v(P.t)) + ' m/s'], ['a', V.a ? '?' : G(P.m.a(P.t)) + ' m/s²']].map(([k, w]) => `<div>${k}<b>${w}</b></div>`).join('');
  tekenGrafiek();
  if (TAB === 'vrij') vrijTabel();
}

/* ---------- de grafiek ---------- */
function tekenGrafiek() {
  if (!P || P.verberg.grafiek) return;
  const L = 78, R = 770, B = 250, Tp = 22, m = P.m, T = P.T;
  const f = {st: m.s, vt: m.v, at: m.a}[gTyp], naam = {st: HV ? 'x (m)' : 's (m)', vt: 'v (m/s)', at: 'a (m/s²)'}[gTyp];
  let ymin = 0, ymax = gTyp === 'st' ? P.sMax : gTyp === 'vt' ? Math.max(1, m.vMax) * 1.15 : Math.max(1, Math.abs(P.a)) * 1.3;
  if (gTyp === 'vt' && m.vMin < 0) ymin = m.vMin * 1.15;
  if (gTyp === 'at' && P.a < 0) { ymin = -ymax; ymax = ymax * .5; }
  const ys = stap(ymax - ymin, 5); ymax = Math.ceil(ymax / ys) * ys; ymin = Math.floor(ymin / ys) * ys;
  const ts = stap(T, 8), X = t => L + t / T * (R - L), Y = y => B - (y - ymin) / (ymax - ymin) * (B - Tp);
  let s = `<g class="as"><rect x="${L}" y="${Tp}" width="${R - L}" height="${B - Tp}" fill="#fff"/>`;
  for (let t = 0; t <= T + 1e-9; t += ts) s += `<line x1="${X(t)}" y1="${Tp}" x2="${X(t)}" y2="${B}" stroke="#e3e8ef"/><text x="${X(t)}" y="${B + 22}" text-anchor="middle">${G(t)}</text>`;
  for (let y = ymin; y <= ymax + 1e-9; y += ys) s += `<line x1="${L}" y1="${Y(y)}" x2="${R}" y2="${Y(y)}" stroke="${Math.abs(y) < 1e-9 ? '#1d2433' : '#e3e8ef'}"/><text x="${L - 8}" y="${Y(y) + 5}" text-anchor="end">${G(y)}</text>`;
  s += `<line x1="${L}" y1="${Tp}" x2="${L}" y2="${B}" stroke="#1d2433" stroke-width="1.5"/><text x="${R}" y="${B + 44}" text-anchor="end" class="lbl">t (s)</text><text x="12" y="${Tp - 4}" class="lbl">${naam}</text></g>`;
  if (P.vlak && gTyp === 'vt') s += vlakLaag(m.v, P.t, X, Y);
  // de lijn tot het huidige moment
  const n = 160, tEnd = P.t; let d = '';
  for (let k = 0; k <= n; k++) { const t = tEnd * k / n; d += (k ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(f(t)).toFixed(1); }
  if (gTyp === 'at' && m.tStop < tEnd) { // sprong bij stilstand
    d = `M${X(0)} ${Y(P.a)} L${X(m.tStop)} ${Y(P.a)} L${X(m.tStop)} ${Y(0)} L${X(tEnd)} ${Y(0)}`;
  }
  if (tEnd > 0) s += `<path d="${d}" fill="none" stroke="#c2410c" stroke-width="3.5" stroke-linejoin="round"/>`;
  if (toonFlitsen && gTyp !== 'at') P.fl.filter(t => t <= tEnd + 1e-9).forEach(t => s += `<circle cx="${X(t)}" cy="${Y(f(t))}" r="4.5" fill="#fff" stroke="#c2410c" stroke-width="2"/>`);
  if (tEnd > 0) s += `<circle cx="${X(tEnd)}" cy="${Y(f(tEnd))}" r="6" fill="#c2410c"/>`;
  if (P.raak && tEnd >= P.raak.t0 && gTyp === (P.S.lucht ? 'vt' : 'st')) s += raaklijnLaag(f, P.raak, T, ymax, X, Y);
  if (P.helling && gTyp === 'st') s += hellingMarkering(m, tEnd, X, Y);
  $('#grafiek').innerHTML = s;
  $('#grafiek').setAttribute('aria-label', AS(`${{st: '(s,t)', vt: '(v,t)', at: '(a,t)'}[gTyp]}-diagram van ${P.label || P.S.naam}${P.helling && gTyp === 'st' && tEnd >= 4 ? '. Twee gemarkeerde punten: 10 meter bij 2 seconden en 14 meter bij 4 seconden.' : ''}`));
}
function caption(f, t) { $('#caption').innerHTML = AS(`<div class="f">${f}</div><div class="hand">${t}</div>`); }

/* ---------- tabbladen ---------- */
let TAB = 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => kiesTab(b.dataset.tab));
function kiesTab(t) { if (TAB === 'uitleg' && t !== 'uitleg') clearTimeout(speelAlles); TAB = t; stopSpel(); P = null; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t))); render(); }
function render() { document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q); $('#score').hidden = !(TAB === 'oefen' && Q); ({oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg})[TAB](); }

/* =====================================================================
   OEFENEN – leerpad met tien onderdelen
   ===================================================================== */
const LEVELS_VMBO = [
  {id: 1, title: 'Stroboscoopfoto lezen', ex: 'flits elke 0,5 s', desc: 'Lees tijd en afstand af. Welke soort beweging is het?'},
  {id: 2, title: '(s,t)-diagram en gemiddelde snelheid', ex: 'v_gem = s / t', desc: 'Bereken de gemiddelde snelheid uit een tabel of diagram.'},
  {id: 3, title: 'm/s en km/h', ex: '× 3,6 en ÷ 3,6', desc: 'Reken snelheden om.'},
  {id: 4, title: 'Eenparige beweging', ex: 's = v · t', desc: 'Constante snelheid: rekenen en het (v,t)-diagram.'},
  {id: 5, title: 'Versnelling', ex: 'a = Δv / t', desc: 'Hoeveel neemt de snelheid per seconde toe?'},
  {id: 6, title: 'Eenparig versneld', ex: 'v_e = v_b + a · t', desc: 'Eindsnelheid en afstand in twee stappen.'},
  {id: 7, title: 'Valbeweging', ex: 'g = 10 m/s²', desc: 'Een vallend voorwerp zonder luchtweerstand.'},
  {id: 8, title: 'Eenparig vertraagd', ex: 'v_e = v_b − a · t', desc: 'Remmen: vertraging, eindsnelheid en afstand.'},
  {id: 9, title: 'Grafieken herkennen', ex: '(s,t) · (v,t) · (a,t)', desc: 'Welke beweging hoort bij welke grafiek?'},
  {id: 10, title: 'Alles door elkaar', ex: 'kies zelf de formule', desc: 'Opgaven uit alle onderdelen.'},
];
let LEVELS = LEVELS_VMBO;
const nrVan = id => LEVELS.findIndex(l => l.id === id) + 1;
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;

/* een vraag = {ask, big, beeld:{key, o, g}, stappen:[{l, a, unit, tol, opts, hint, uitleg}], t (samenvatting)} */
const num = (l, a, unit, hint, uitleg, tol) => ({l, a, unit, hint, uitleg, tol});
const mc = (l, opts, a, hint, uitleg) => ({l, opts, a, hint, uitleg});
const BEW = ['eenparig', 'eenparig versneld', 'eenparig vertraagd'];

const MAAK = {
  1() {
    const k = kies(['scooter', 'auto', 'fietser']), dt = kies([.5, 1]);
    const o = k === 'auto' ? {vb: kies([10, 12, 14]), a: 0} : k === 'scooter' ? {vb: 0, a: kies([2, 3])} : {vb: 8, a: -2};
    const T = k === 'fietser' ? 4 : kies([3, 4]), m = beweging({...o, T}), n = Math.round(T / dt) + 1;
    const vorm = kies(['soort', 'tijd', 'afstand']);
    const beeld = {key: k, o: {...o, T, dt, t: T, verberg: {s: 1, v: 1, a: 1, t: 1, grafiek: 1}}};
    if (vorm === 'soort') return {ask: `Je ziet een stroboscoopfoto van een ${SCEN[k].vt}. Er is elke ${G(dt)} s een foto gemaakt.`, big: 'Welke soort beweging is dit?', beeld, t: 'soort beweging: ' + soort(o.a),
      stappen: [mc('Kijk naar de afstanden tussen de foto’s.', BEW, soort(o.a), 'Gelijke afstanden: eenparig. Steeds groter: versneld. Steeds kleiner: vertraagd.', `De afstanden tussen de foto’s worden ${o.a === 0 ? 'niet groter of kleiner' : o.a > 0 ? 'steeds groter' : 'steeds kleiner'}. Dus ${soort(o.a)}.`)]};
    if (vorm === 'tijd') return {ask: `Op de stroboscoopfoto staan ${n} foto’s. Er is elke ${G(dt)} s geflitst.`, big: 'Hoeveel tijd zit er tussen de eerste en de laatste foto?', beeld, t: `tijd = ${G((n - 1) * dt)} s`,
      stappen: [num('Tijd in s', (n - 1) * dt, 's', 'Tel de tussenruimtes, niet de foto’s. Bij n foto’s zijn er n − 1 tussenruimtes.', `${n} foto’s geven ${n - 1} tussenruimtes. ${n - 1} × ${G(dt)} = ${G((n - 1) * dt)} s.`, .001)]};
    const j = rnd(2, n - 1), tj = (j - 1) * dt;
    return {ask: `Je ziet een stroboscoopfoto. Er is elke ${G(dt)} s geflitst. De eerste foto is op t = 0 s en s = 0 m.`, big: `Hoe ver is het voertuig op foto ${j} (t = ${G(tj)} s)? Lees af op de meetlat.`, beeld, t: `s(${G(tj)} s) = ${G(m.s(tj), 1)} m`,
      stappen: [num('Afstand in m', m.s(tj), 'm', 'Zoek het rode streepje onder foto ' + j + '. Lees af hoeveel meter dat is.', `Foto ${j} staat bij ${G(m.s(tj), 1)} m.`, Math.max(.5, m.s(T) / 40))]};
  },
  2() {
    const vorm = kies(['getal', 'getal', 'grafiek']);
    if (vorm === 'grafiek') {
      const v = kies([4, 5, 6, 8]), T = kies([4, 5]), s = v * T;
      return {ask: `Hiernaast zie je het (s,t)-diagram van een hardloper. Na ${T} s heeft hij ${s} m afgelegd.`, big: 'Bereken de gemiddelde snelheid.', g: 'st', t: `v_gem = ${s} / ${T} = ${v} m/s`,
        beeld: {key: 'hardloper', o: {vb: v, a: 0, T, dt: 1, t: T, verberg: {s: 0, v: 1, a: 1}}, g: 'st'},
        stappen: [num('v_gem in m/s', v, 'm/s', 'Lees s en t af bij het eindpunt. Gebruik v_gem = s / t.', `v_gem = ${s} / ${T} = ${v} m/s.`)]};
    }
    const c = kies([['Een scooter', 150, 12], ['Een fietser', 600, 120], ['Een auto', 900, 45], ['Een wandelaar', 270, 180], ['Een trein', 5400, 180]]);
    const v = c[1] / c[2];
    return {ask: `${c[0]} legt ${c[1]} m af in ${c[2]} s.`, big: 'Bereken de gemiddelde snelheid in m/s.', t: `v_gem = ${c[1]} / ${c[2]} = ${G(v)} m/s`, beeld: {key: c[0] === 'Een scooter' ? 'scooter' : c[0] === 'Een fietser' ? 'fietser' : 'auto', o: {vb: 8, a: 0, T: 4, dt: 1, t: 4, verberg: {s: 1, v: 1, a: 1, grafiek: 1}}},
      stappen: [num('v_gem in m/s', v, 'm/s', 'v_gem = s / t: afstand gedeeld door tijd.', `v_gem = ${c[1]} / ${c[2]} = ${G(v)} m/s.`)]};
  },
  3() {
    if (Math.random() < .5) { const v = kies([5, 10, 15, 20, 25, 30, 12.5]); return {ask: `Een voertuig rijdt ${G(v)} m/s.`, big: 'Hoeveel km/h is dat?', t: `${G(v)} m/s = ${G(v * 3.6)} km/h`, beeld: {key: 'auto', o: {vb: v, a: 0, T: 3, dt: .5, t: 3, verberg: {v: 1, s: 1, a: 1, grafiek: 1}}},
      stappen: [num('Snelheid in km/h', v * 3.6, 'km/h', 'Van m/s naar km/h: vermenigvuldig met 3,6.', `${G(v)} × 3,6 = ${G(v * 3.6)} km/h.`)]}; }
    const k = kies([18, 36, 54, 72, 90, 108, 120, 30]); return {ask: `Op het bord staat ${k} km/h.`, big: 'Hoeveel m/s is dat?', t: `${k} km/h = ${G(k / 3.6)} m/s`, beeld: {key: 'auto', o: {vb: k / 3.6, a: 0, T: 3, dt: .5, t: 3, verberg: {v: 1, s: 1, a: 1, grafiek: 1}}},
      stappen: [num('Snelheid in m/s', k / 3.6, 'm/s', 'Van km/h naar m/s: deel door 3,6.', `${k} / 3,6 = ${G(k / 3.6)} m/s.`, .01)]};
  },
  4() {
    const vorm = kies(['s', 't', 'diagram']);
    if (vorm === 'diagram') return {ask: 'Een auto rijdt de hele tijd met dezelfde snelheid.', big: 'Hoe ziet het (v,t)-diagram eruit?', t: '(v,t)-diagram: horizontale lijn', beeld: {key: 'auto', o: {vb: 14, a: 0, T: 4, dt: .5, t: 4, verberg: {grafiek: 1, v: 1, a: 1}}},
      stappen: [mc('Kies de vorm van de lijn.', ['een horizontale lijn', 'een schuin oplopende rechte lijn', 'een kromme die steeds steiler wordt'], 'een horizontale lijn', 'Wat doet de snelheid bij een eenparige beweging?', 'De snelheid blijft gelijk. In het (v,t)-diagram is dat een horizontale lijn. Het (s,t)-diagram is een schuine rechte lijn.')]};
    const v = kies([6, 8, 12, 15, 20]), t = kies([5, 8, 10, 12, 30]);
    if (vorm === 's') return {ask: `Een voertuig rijdt eenparig met ${v} m/s.`, big: `Hoeveel meter legt het af in ${t} s?`, t: `s = ${v} × ${t} = ${v * t} m`, beeld: {key: 'auto', o: {vb: v, a: 0, T: 4, dt: .5, t: 4, verberg: {s: 1, grafiek: 1}}},
      stappen: [num('Afstand in m', v * t, 'm', 'Bij een eenparige beweging is v = v_gem. Dus s = v · t.', `s = ${v} × ${t} = ${v * t} m.`)]};
    return {ask: `Een trein rijdt eenparig met ${v} m/s.`, big: `Hoeveel seconden doet hij over ${v * t} m?`, t: `t = ${v * t} / ${v} = ${t} s`, beeld: {key: 'auto', o: {vb: v, a: 0, T: 4, dt: .5, t: 4, verberg: {s: 1, grafiek: 1}}},
      stappen: [num('Tijd in s', t, 's', 'Schrijf s = v · t om: t = s / v.', `t = ${v * t} / ${v} = ${t} s.`)]};
  },
  5() {
    const vorm = kies(['getal', 'grafiek']);
    const a = kies([1.5, 2, 2.5, 3, 4]), t = kies([2, 3, 4, 5]), vb = kies([0, 0, 2, 4]), ve = vb + a * t;
    if (vorm === 'grafiek') return {ask: `Hiernaast zie je het (v,t)-diagram van een scooter die optrekt. Na ${t} s rijdt hij ${G(ve)} m/s.`, big: 'Bereken de versnelling.', t: `a = (${G(ve)} − ${vb}) / ${t} = ${G(a)} m/s²`,
      beeld: {key: 'scooter', o: {vb, a, T: t, dt: .5, t, verberg: {a: 1}}, g: 'vt'},
      stappen: [num('Δv in m/s', ve - vb, 'm/s', 'Δv = v_e − v_b: lees de snelheid aan het eind en aan het begin af.', `Δv = ${G(ve)} − ${vb} = ${G(ve - vb)} m/s.`), num('a in m/s²', a, 'm/s²', 'a = Δv / t.', `a = ${G(ve - vb)} / ${t} = ${G(a)} m/s².`)]};
    return {ask: `Een auto gaat in ${t} s van ${vb} m/s naar ${G(ve)} m/s.`, big: 'Bereken de versnelling.', t: `a = ${G(ve - vb)} / ${t} = ${G(a)} m/s²`, beeld: {key: 'auto', o: {vb, a, T: t, dt: .5, t, verberg: {a: 1, grafiek: 1}}},
      stappen: [num('Δv in m/s', ve - vb, 'm/s', 'Δv = v_e − v_b.', `Δv = ${G(ve)} − ${vb} = ${G(ve - vb)} m/s.`), num('a in m/s²', a, 'm/s²', 'Deel de snelheidstoename door de tijd: a = Δv / t.', `a = ${G(ve - vb)} / ${t} = ${G(a)} m/s².`)]};
  },
  6() {
    const k = kies(['scooter', 'karretje']);
    if (k === 'karretje') { const a = kies([.2, .4, .5]), t = kies([2, 3, 4]), ve = a * t, s = ve / 2 * t;
      return {ask: `Een karretje op een schuine luchtkussenbaan start vanuit stilstand. De versnelling is ${G(a)} m/s².`, big: `Hoe ver is het karretje na ${t} s?`, t: `v_e = ${G(ve)} m/s, v_gem = ${G(ve / 2)} m/s, s = ${G(s)} m`, beeld: {key: 'karretje', o: {vb: 0, a, T: t, dt: .5, t: 0, verberg: {s: 1, v: 1, grafiek: 1}}},
        stappen: [num('v_e in m/s', ve, 'm/s', 'v_e = v_b + a · t, en v_b = 0.', `v_e = 0 + ${G(a)} × ${t} = ${G(ve)} m/s.`), num('v_gem in m/s', ve / 2, 'm/s', 'v_gem = (v_b + v_e) / 2.', `v_gem = (0 + ${G(ve)}) / 2 = ${G(ve / 2)} m/s.`), num('s in m', s, 'm', 's = v_gem · t.', `s = ${G(ve / 2)} × ${t} = ${G(s)} m.`)]}; }
    const vb = kies([0, 2, 4]), a = kies([2, 2.5, 3]), t = kies([3, 4, 5]), ve = vb + a * t, vg = (vb + ve) / 2;
    return {ask: `Een scooter rijdt ${vb} m/s en trekt ${t} s lang op met ${G(a)} m/s².`, big: 'Bereken de eindsnelheid en de afgelegde afstand.', t: `v_e = ${G(ve)} m/s, s = ${G(vg * t)} m`, beeld: {key: 'scooter', o: {vb, a, T: t, dt: .5, t: 0, verberg: {s: 1, v: 1, grafiek: 1}}},
      stappen: [num('v_e in m/s', ve, 'm/s', 'v_e = v_b + a · t.', `v_e = ${vb} + ${G(a)} × ${t} = ${G(ve)} m/s.`), num('v_gem in m/s', vg, 'm/s', 'v_gem = (v_b + v_e) / 2.', `v_gem = (${vb} + ${G(ve)}) / 2 = ${G(vg)} m/s.`), num('s in m', vg * t, 'm', 's = v_gem · t.', `s = ${G(vg)} × ${t} = ${G(vg * t)} m.`)]};
  },
  7() {
    const vorm = kies(['v', 's', 'massa']), g = HV ? G_HV : 10;
    if (vorm === 'massa') return {ask: 'Je laat een zware en een lichte bal tegelijk vallen. Er is geen luchtweerstand.', big: 'Welke bal komt het eerst beneden?', t: 'tegelijk: g is voor elke massa gelijk', beeld: {key: 'bal', o: {vb: 0, a: 10, T: 1, dt: .1, t: 0, verberg: {grafiek: 1}}},
      stappen: [mc('Kies.', ['de zware bal', 'de lichte bal', 'ze komen tegelijk beneden'], 'ze komen tegelijk beneden', 'Hangt de valversnelling af van de massa?', 'Zonder luchtweerstand vallen alle voorwerpen met dezelfde versnelling g. Ze komen tegelijk beneden.')]};
    const t = kies([1, 1.5, 2, 2.5, 3]), ve = g * t;
    if (vorm === 'v') return {ask: `Een steen valt ${G(t)} s vanaf een brug. Er is geen luchtweerstand. Gebruik g = ${G(g)} m/s².`, big: 'Hoe groot is de snelheid na die tijd?', t: `v_e = 0 + ${G(g)} × ${G(t)} = ${G(ve)} m/s`, beeld: {key: 'bal', o: {vb: 0, a: 10, T: 1, dt: .1, t: 1, verberg: {v: 1, grafiek: 1}}},
      stappen: [num('v_e in m/s', ve, 'm/s', 'Bij vallen is v_b = 0 en a = g. Dus v_e = g · t.', `v_e = ${G(g)} × ${G(t)} = ${G(ve)} m/s.`)]};
    return {ask: `Een bal valt ${G(t)} s lang. Er is geen luchtweerstand. Gebruik g = ${G(g)} m/s².`, big: 'Hoe ver is de bal gevallen?', t: `s = ${G(ve / 2)} × ${G(t)} = ${G(ve / 2 * t)} m`, beeld: {key: 'bal', o: {vb: 0, a: 10, T: 1, dt: .1, t: 1, verberg: {s: 1, v: 1, grafiek: 1}}},
      stappen: [num('v_e in m/s', ve, 'm/s', 'v_e = g · t.', `v_e = ${G(g)} × ${G(t)} = ${G(ve)} m/s.`), num('v_gem in m/s', ve / 2, 'm/s', 'v_gem = (0 + v_e) / 2.', `v_gem = ${G(ve / 2)} m/s.`), num('s in m', ve / 2 * t, 'm', 's = v_gem · t.', `s = ${G(ve / 2)} × ${G(t)} = ${G(ve / 2 * t)} m.`)]};
  },
  8() {
    const vorm = kies(['a', 've', 's']), vb = kies([8, 10, 12, 15, 20]), a = kies([2, 2.5, 4, 5]);
    if (vorm === 'a') { const t = kies([2, 4, 5]), ve = Math.max(0, vb - a * t); const aa = (vb - ve) / t;
      return {ask: `Een fietser remt in ${t} s af van ${vb} m/s naar ${G(ve)} m/s.`, big: 'Bereken de vertraging.', t: `a = (${vb} − ${G(ve)}) / ${t} = ${G(aa)} m/s²`, beeld: {key: 'fietser', o: {vb, a: -aa, T: t, dt: .5, t: 0, verberg: {a: 1, grafiek: 1}}},
        stappen: [num('Δv in m/s', vb - ve, 'm/s', 'Bij remmen is Δv = v_b − v_e.', `Δv = ${vb} − ${G(ve)} = ${G(vb - ve)} m/s.`), num('vertraging a in m/s²', aa, 'm/s²', 'a = Δv / t.', `a = ${G(vb - ve)} / ${t} = ${G(aa)} m/s².`)]}; }
    if (vorm === 've') { let t = kies([1, 2]); if (vb - a * t <= 0) t = 1; /* de auto rijdt daarna nog: nooit 0 of een negatieve snelheid */ const ve = vb - a * t;
      return {ask: `Een auto rijdt ${vb} m/s en remt ${t} s met een vertraging van ${G(a)} m/s².`, big: 'Hoe snel rijdt de auto daarna nog?', t: `v_e = ${vb} − ${G(a)} × ${t} = ${G(ve)} m/s`, beeld: {key: 'auto', o: {vb, a: -a, T: t, dt: .5, t: 0, verberg: {v: 1, grafiek: 1}}},
        stappen: [num('v_e in m/s', ve, 'm/s', 'Bij vertragen: v_e = v_b − a · t.', `v_e = ${vb} − ${G(a)} × ${t} = ${G(ve)} m/s.`)]}; }
    const t = vb / a, vg = vb / 2;
    return {ask: `Een auto rijdt ${vb} m/s en remt met ${G(a)} m/s² tot stilstand.`, big: 'Hoe lang duurt het remmen, en hoe lang is de remweg?', t: `t = ${G(t)} s, s = ${G(vg * t)} m`, beeld: {key: 'auto', o: {vb, a: -a, T: Math.ceil(t), dt: .5, t: 0, verberg: {s: 1, grafiek: 1}}},
      stappen: [num('Remtijd in s', t, 's', 'De snelheid moet met v_b afnemen. t = Δv / a.', `t = ${vb} / ${G(a)} = ${G(t)} s.`), num('v_gem in m/s', vg, 'm/s', 'v_gem = (v_b + 0) / 2.', `v_gem = ${vb} / 2 = ${G(vg)} m/s.`), num('Remweg in m', vg * t, 'm', 's = v_gem · t.', `s = ${G(vg)} × ${G(t)} = ${G(vg * t)} m.`)]};
  },
  9() {
    const g = kies(['st', 'vt', 'at']), a = kies([0, 2, -2]), key = a === 0 ? 'auto' : a > 0 ? 'scooter' : 'fietser';
    const o = {vb: a > 0 ? 0 : 8, a, T: 4, dt: .5, t: 4, verberg: {s: 1, v: 1, a: 1, scene: 1}};
    const vormTxt = {st: {0: 'een schuine rechte lijn', 2: 'een kromme die steeds steiler wordt (halve dalparabool)', '-2': 'een kromme die steeds vlakker wordt (halve bergparabool)'}, vt: {0: 'een horizontale lijn', 2: 'een rechte lijn omhoog', '-2': 'een rechte lijn omlaag'}, at: {0: 'een lijn op a = 0', 2: 'een horizontale lijn boven de t-as', '-2': 'een horizontale lijn onder de t-as'}}[g][a];
    return {ask: `Hiernaast zie je een ${{st: '(s,t)', vt: '(v,t)', at: '(a,t)'}[g]}-diagram.`, alt: vormTxt, big: 'Welke beweging hoort hierbij?', t: `${{st: '(s,t)', vt: '(v,t)', at: '(a,t)'}[g]}: ${soort(a)}`, beeld: {key, o: {...o, label: 'Welke beweging?'}, g},
      stappen: [mc('Kies de beweging.', BEW, soort(a), {st: 'Kijk of de lijn recht is, steiler wordt of vlakker wordt.', vt: 'Blijft v gelijk, neemt v toe of neemt v af?', at: 'a = 0: geen snelheidsverandering. a > 0: versnellen. a < 0: vertragen.'}[g], `Bij een ${soort(a)}e beweging is het ${{st: '(s,t)', vt: '(v,t)', at: '(a,t)'}[g]}-diagram ${vormTxt}.`.replace('eenparige versneld', 'eenparig versnelde').replace('eenparig vertraagde', 'eenparig vertraagde'))]};
  },
};
Object.assign(MAAK, maakHV({G, kies, num, mc, schud}));
MAAK[10] = () => MAAK[HV ? kies([2, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14]) : rnd(2, 9)]();

function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const next = LEVELS.find(l => !PROG[l.id]?.mastered) || LEVELS.at(-1);
  zetBeeld('scooter', {t: 0}); caption('Leerpad', 'Kies een onderdeel. In het beeld zie je de beweging en de grafiek.');
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Leerpad</h2><details class="info"><summary aria-label="Hoe werkt de hulp?"><span aria-hidden="true">?</span></summary><div><p>Je begint <b>Met hulp</b>: de hint staat bij de vraag. Gaat het goed, dan krijg je <b>Minder hulp</b> (hint achter een knop) en daarna <b>Zelfstandig</b>. Maak je een fout, dan krijg je weer meer hulp.</p></div></details></div>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder.</p>
    <ol class="path">${LEVELS.map(l => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : nrVan(l.id)}</span>
      <div class="lvtxt"><strong>${AS(l.title)}${l.label ? NIVLABEL : ''}</strong><span class="small">${AS(l.desc)}</span><span class="ex">${SUB(l.ex)}</span></div>
      <div class="lvact"><button type="button" class="btn ${l === next ? '' : 'sec'}" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Een ronde is ${ROUND_LEN} vragen. Heb je er ${MASTER} in één keer goed, dan beheers je het onderdeel. Je voortgang blijft bewaard in deze browser.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = {level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: []}; try { history.replaceState(null, '', '#niveau' + id); } catch (e) {} nieuweVraag(); }
function nieuweVraag() {
  Q = MAAK[R.level](); Q.stap = 0; Q.fout = false;
  const b = Q.beeld; zetBeeld(b.key, {...b.o, g: b.g || Q.g || 'st'});
  caption(SCEN[b.key].naam, Q.stappen.length > 1 ? `Deze vraag heeft ${Q.stappen.length} stappen.` : 'Gebruik het beeld als het helpt.');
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
  let html = `<div class="qhead"><span>${nrVan(L.id)}. ${AS(L.title)} · vraag ${R.i + 1} van ${ROUND_LEN}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt"><div class="ask">${SUB(Q.ask)}</div><div class="big">${SUB(Q.big)}</div></div>`;
  Q.stappen.forEach((st, i) => {
    if (i > Q.stap) return;
    const klaar = i < Q.stap || Q.af;
    html += `<section class="card step ${klaar ? 'done' : ''}"><h3><span class="num">${i + 1}</span>${SUB(st.l)}</h3>`;
    if (!klaar) html += hint(SUB(st.hint));
    if (st.opts) html += `<div class="choices">${st.opts.map((o, k) => `<button type="button" class="choice ${klaar && o === st.a ? 'ok' : ''}" data-k="${k}" ${klaar ? 'disabled' : ''}>${esc(AS(o))}</button>`).join('')}</div>`;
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
    // nu mag het beeld het antwoord laten zien
    P.verberg = {}; if (P.t < P.T) speel(); else teken_();
    renderVraag();
  };
  const fout = (txt) => { Q.fout = true; fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${txt}`; };
  if (st.opts) $('#left').querySelectorAll('.choice:not([disabled])').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (st.opts[k] === st.a) goed(); else { b.classList.add('no'); fout(SUB(st.hint)); } });
  else $(`form[data-f="${Q.stap}"]`).addEventListener('submit', e => {
    e.preventDefault(); const inp = e.target.querySelector('input'), v = HV ? leesInvoerGetal(inp.value) : leesGetal(inp.value);
    if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.innerHTML = 'Vul een getal in. Gebruik een komma of een punt, zonder eenheid.'; return; }
    /* vmbo-marge van minstens 5 % (audit Vakinhoud, besluit JT 24-12-2026); 0 of het verkeerde teken is nooit goed */
    /* havo/vwo: de juiste waarde, goed afgerond; bij aflezen de marge van de vraag */
    if (HV ? getalGoed({antwoord: st.a, tol: .02}, v) || (st.tol && klopt(v, st.a, st.tol) && v * st.a > 0) : klopt(v, st.a, Math.max(st.tol ?? 0, Math.abs(st.a) * .05)) && (st.a === 0 || v * st.a > 0)) goed(); else fout(SUB(st.hint) + (Math.abs(v - st.a * 3.6) < .02 * Math.abs(st.a * 3.6) || Math.abs(v * 3.6 - st.a) < .02 * Math.abs(st.a) ? ' Let op de eenheid: m/s of km/h?' : ''));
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
   VRIJ PROBEREN – kies een situatie, stel de beweging in, maak een stroboscoopfoto
   ===================================================================== */
let VR = {key: 'scooter'};
function renderVrij() {
  const S = SCEN[VR.key];
  const dt = VR.dt ?? S.dt;
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Kies een situatie en stel de beweging in. Klik op <b>Afspelen</b>. Bij elke flits blijft een foto staan: zo ontstaat een stroboscoopfoto. Onder het beeld groeit de grafiek mee. Met <b>Terugkijken</b> spoel je terug, net als bij een video.</p></div></details></div>
    <p>Hier zijn geen opgaven en geen score.</p>
    <div class="pick"><div class="picklabel">Kies een situatie <span>(${skeys().length} situaties)</span></div>
      <div class="pickrow"><button type="button" class="btn sec" id="vvor" aria-label="Vorige situatie">←</button>
        <select id="vkies" aria-label="Situatie">${skeys().map(k => `<option value="${k}" ${k === VR.key ? 'selected' : ''}>${SCEN[k].naam}</option>`).join('')}</select>
        <button type="button" class="btn sec" id="vvol" aria-label="Volgende situatie">→</button></div></div>
    ${schuifjes(S)}
    <div class="schuif"><span><label for="sdt">Tijd tussen de flitsen</label><output id="odt">${G(dt)} s</output></span><input type="range" id="sdt" min="${S.val ? .05 : .1}" max="1" step="${S.val ? .05 : .1}" value="${dt}"></div>
    <label class="small" style="display:flex;gap:8px;align-items:center;min-height:44px"><input type="checkbox" id="vflits" ${toonFlitsen ? 'checked' : ''} style="width:22px;height:22px"> Stroboscoopfoto maken (flitsen)</label>
    <label class="small" for="vpred">Voorspel eerst (mag ook overslaan)</label>
    <select id="vpred"><option value="">Hoe liggen de foto’s straks?</option><option value="eenparig">op gelijke afstanden</option><option value="eenparig versneld">steeds verder uit elkaar</option><option value="eenparig vertraagd">steeds dichter bij elkaar</option>${HV ? '<option value="lucht">eerst steeds verder uit elkaar, daarna op gelijke afstanden</option><option value="keert">eerst steeds dichter bij elkaar, daarna terug</option>' : ''}</select>
    <div class="actions"><button type="button" class="btn" id="vgo">▶ Maak de opname</button></div>
    <div class="fb" id="vfb" aria-live="polite"></div></section>
    <section class="card"><h2>Meettabel</h2><p class="small">Bij elke flits komt er een rij bij: de tijd en de afstand vanaf de start.</p><div id="vtabel"></div></section>`;
  const herstel = () => { zetBeeld(VR.key, instel(VR)); };
  const kiesS = k => { VR = {key: k}; zetBeeld(k, instel(VR)); caption(SCEN[k].naam, 'Klik op Afspelen of Maak de opname.'); renderVrij(); };
  $('#vkies').onchange = e => kiesS(e.target.value);
  $('#vvor').onclick = () => kiesS(skeys().at(skeys().indexOf(VR.key) - 1));
  $('#vvol').onclick = () => kiesS(skeys()[(skeys().indexOf(VR.key) + 1) % skeys().length]);
  $('#left').querySelectorAll('[data-sch]').forEach(el => el.oninput = el.onchange = () => { VR[el.dataset.sch] = Number(el.value); $('#o' + el.dataset.sch).innerHTML = uitSchuif(el.dataset.sch, VR[el.dataset.sch]); herstel(); });
  $('#sdt').oninput = e => { VR.dt = Number(e.target.value); $('#odt').textContent = G(VR.dt) + ' s'; herstel(); };
  $('#vflits').onchange = e => { toonFlitsen = e.target.checked; teken_(); };
  $('#vgo').onclick = () => {
    herstel(); P.t = 0; speel();
    const p = $('#vpred').value, echt = P.S.lucht ? 'lucht' : P.S.keert && P.m.vMin < 0 ? 'keert' : soort(P.a), fb = $('#vfb');
    fb.className = 'fb info';
    fb.innerHTML = ({lucht: 'De versnelling neemt af. De bal nadert een <b>constante eindsnelheid</b>.', keert: 'De auto remt, staat even stil en rijdt terug. De snelheid wordt <b>negatief</b>.'}[echt] || `Dit is een <b>${echt}e</b> beweging.`).replace('eenparig versnelde', 'eenparig versnelde').replace('eenparige', 'eenparige') + (p ? (p === echt ? ' Je voorspelling klopt.' : ' Je voorspelling klopte niet. Kijk naar de afstanden tussen de foto’s.') : '');
  };
  herstel();
  caption(S.naam, `Flits elke ${G(dt)} s. ${S.lucht ? 'De strandbal valt met luchtweerstand.' : S.val ? 'De bal valt zonder luchtweerstand.' : 'Het rode streepje onder elke foto is het meetpunt.'}`);
  vrijTabel();
}
/* de schuifjes die bij een situatie horen; een constante beweging heeft geen versnelling */
const SCH = {
  vb: S => ['Beginsnelheid v<sub>b</sub>', S.vbMin ?? 0, S.vbMax, S.vbMax > 5 ? .5 : .05, S.vb],
  a: S => ['Versnelling a', S.aMin, S.aMax, .25, S.a],
  vert: S => ['Vertraging (remmen)', S.aMin, S.aMax, .25, -S.a],
  hoek: S => ['Helling van de baan', 1, 6, .5, S.hoek],
  h: S => ['Hoogte van de toren', 2, 20, 1, S.h],
  massa: S => ['Massa van de strandbal', .05, .5, .05, S.massa],
};
function uitSchuif(k, v) {
  if (k === 'vb') return `${G(v)} m/s · ${G(v * 3.6, 1)} km/h`;
  if (k === 'a') return `${G(v)} m/s²`;
  if (k === 'vert') return `${G(v)} m/s²`;
  if (k === 'hoek') return `${G(v, 1)}° → a = ${G(versnHoek(v))} m/s²`;
  if (k === 'h') return `${G(v)} m`;
  if (k === 'massa') return `${G(v)} kg`;
  if (k === 'g') return `${G(v, 1)} m/s²`;
  return G(v);
}
function schuifjes(S) {
  let h = S.ctrl.filter(k => SCH[k]).map(k => { const [lab, mi, ma, st, std] = SCH[k](S), v = VR[k] ?? std;
    return `<div class="schuif"><span><label for="s${k}">${lab}</label><output id="o${k}">${uitSchuif(k, v)}</output></span><input type="range" id="s${k}" data-sch="${k}" min="${mi}" max="${ma}" step="${st}" value="${v}"></div>`; }).join('');
  if (S.ctrl.includes('g')) { const g = VR.g ?? S.a; h += `<div class="schuif"><span><label for="sg">Valversnelling g</label><output id="og">${G(g, 1)} m/s²</output></span><select id="sg" data-sch="g"><option value="10" ${g === 10 ? 'selected' : ''}>10 m/s² (afgerond, zoals in opdrachten)</option><option value="9.8" ${g === 9.8 ? 'selected' : ''}>9,8 m/s² (op aarde)</option><option value="1.6" ${g === 1.6 ? 'selected' : ''}>1,6 m/s² (op de maan)</option></select></div>`; }
  if (!S.ctrl.includes('a') && !S.ctrl.includes('vert') && !S.ctrl.includes('hoek') && !S.ctrl.includes('g') && !S.lucht) h += '<p class="small">Deze beweging is eenparig: de snelheid blijft gelijk, de versnelling is 0 m/s².</p>';
  return h;
}
function instel(V) {
  const S = SCEN[V.key], o = {dt: V.dt ?? S.dt};
  if (S.ctrl.includes('vb')) o.vb = V.vb ?? S.vb;
  if (S.ctrl.includes('a')) o.a = V.a ?? S.a;
  if (S.ctrl.includes('vert')) o.a = -(V.vert ?? -S.a);
  if (S.ctrl.includes('hoek')) o.hoek = V.hoek ?? S.hoek;
  if (S.ctrl.includes('h')) o.h = V.h ?? S.h;
  if (S.ctrl.includes('massa')) o.massa = V.massa ?? S.massa;
  if (S.ctrl.includes('g')) o.a = V.g ?? S.a;
  if (S.ctrl.includes('vert')) { const vb = o.vb ?? S.vb; o.T = S.keert ? Math.round(vb / -o.a * 1.75 * 2) / 2 : Math.min(9, Math.ceil(vb / -o.a * 2 + 1) / 2); }
  return o;
}
function vrijTabel() {
  const el = $('#vtabel'); if (!el || !P) return;
  const rij = P.fl.filter(t => t <= P.t + 1e-9);
  el.innerHTML = rij.length && toonFlitsen ? `<table class="meettabel"><thead><tr><th>foto</th><th>t (s)</th><th>${HV ? 'x' : 's'} (m)</th><th>v (m/s)</th></tr></thead><tbody>${rij.map((t, i) => `<tr class="${i === rij.length - 1 && P.spelend ? 'nieuw' : ''}"><td>${i + 1}</td><td>${G(t)}</td><td>${G(P.m.s(t))}</td><td>${G(P.m.v(t))}</td></tr>`).join('')}</tbody></table>` : '<p class="small">Nog geen foto’s. Klik op Maak de opname.</p>';
}

/* =====================================================================
   UITLEG – stap voor stap, het beeld speelt mee
   ===================================================================== */
const NIVLABEL = ' <span class="nivlabel">havo/vwo</span>';
const WALK_VMBO = [
  {id: 'vastleggen', t: '1. Een beweging vastleggen', p: 'Met een flitslamp maak je in het donker steeds na dezelfde tijd een foto. Op één foto zie je dan het voertuig op een paar plekken: een <b>stroboscoopfoto</b>. Met een video kan het ook: je kijkt beeld voor beeld terug.', b: ['scooter', {}], g: 'st'},
  {id: 'st-diagram', t: '2. Van foto naar tabel en (s,t)-diagram', p: 'Bij elke foto noteer je de tijd t en de afstand s vanaf de start. Uit die tabel teken je het <b>(s,t)-diagram</b>: de afstand uitgezet tegen de tijd.', b: ['auto', {}], g: 'st'},
  {id: 'gemiddeld', t: '3. Gemiddelde snelheid uit de grafiek', p: 'De hoogte van de lijn geeft de <b>plaats</b> aan, niet de snelheid. Lees twee punten van de remmende auto af: op t = 2 s is s = 10 m; op t = 4 s is s = 14 m. Hij rijdt dus 4 m in 2 s. De stippellijn is de gemiddelde helling tussen de punten.<br><span class="formule">v<sub>gem</sub> = Δs / Δt = (14 − 10) / (4 − 2) = 2 m/s</span><br>Omrekenen: 2 × 3,6 = 7,2 km/h. Terug: ÷ 3,6.', b: ['auto', HELLING], g: 'st', eindbeeld: true, caption: 'De blauwe driehoek toont het verschil in tijd en plaats. Gebruik Terugkijken om de twee meetpunten te bekijken.'},
  {id: 'eenparig', t: '4. Eenparig: constante snelheid', p: 'De foto’s liggen op <b>gelijke afstanden</b>. Bij rijden met constante snelheid loopt de (s,t)-lijn schuin en is de (v,t)-lijn horizontaal. Dan is v op elk moment gelijk aan v<sub>gem</sub>. Een horizontale lijn betekent alleen dat de grootheid op de verticale as niet verandert.', b: ['auto', RIJDEN], g: 'vt', vergelijk: true},
  {id: 'versnelling', t: '5. Versnelling', p: 'Neemt de snelheid elke seconde evenveel toe, dan is de beweging <b>eenparig versneld</b>. De snelheidstoename per seconde is de versnelling: <span class="formule">a = Δv / t</span>, in m/s². De scooter gaat in 5 s van 0 naar 10 m/s: a = 2 m/s².', b: ['scooter', {}], g: 'vt'},
  {id: 'versneld-rekenen', t: '6. Eenparig versneld rekenen', p: '<span class="formule">v<sub>e</sub> = v<sub>b</sub> + a · t</span><br>De afstand in twee stappen: eerst <span class="formule">v<sub>gem</sub> = (v<sub>b</sub> + v<sub>e</sub>) / 2</span>, dan <span class="formule">s = v<sub>gem</sub> · t</span>. Het (s,t)-diagram is een halve dalparabool. Een karretje op een iets schuine luchtkussenbaan beweegt zo.', b: ['karretje', {}], g: 'st'},
  {id: 'vallen', t: '7. De valbeweging', p: 'Zonder luchtweerstand valt alles eenparig versneld met de <b>valversnelling g = 9,8 m/s²</b> (in opgaven 10 m/s²). Zwaar en licht vallen even snel. Kijk: de foto’s komen steeds verder uit elkaar.', b: ['bal', {}], g: 'vt'},
  {id: 'vertraagd', t: '8. Eenparig vertraagd', p: 'Bij remmen neemt de snelheid elke seconde evenveel af. De <b>vertraging</b> is <span class="formule">a = Δv / t</span> met Δv = v<sub>b</sub> − v<sub>e</sub>. <span class="formule">v<sub>e</sub> = v<sub>b</sub> − a · t</span>. Het (s,t)-diagram is een halve bergparabool.', b: ['fietser', {}], g: 'st'},
  {id: 'drie', t: '9. Drie bewegingen, drie grafieken', p: '<div class="drie"><div><b>eenparig</b><br>(s,t): rechte lijn<br>(v,t): horizontaal<br>(a,t): a = 0</div><div><b>versneld</b><br>(s,t): steeds steiler<br>(v,t): rechte lijn omhoog<br>(a,t): boven de as</div><div><b>vertraagd</b><br>(s,t): steeds vlakker<br>(v,t): rechte lijn omlaag<br>(a,t): onder de as</div></div>Wissel onder het beeld tussen (s,t), (v,t) en (a,t).', b: ['fietser', {}], g: 'at'},
];
let WALK = WALK_VMBO, W = 0, speelAlles = null;
function renderUitleg(nieuwBeeld = false) {
  const w = WALK[W];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${WALK.length}<span class="wdots">${WALK.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep"><h3>${AS(w.t)}${w.hv ? NIVLABEL : ''}</h3><p>${AS(w.p)}</p></div>
    ${w.vergelijk ? `<section aria-labelledby="vergelijk-vraag"><p id="vergelijk-vraag"><b>Controleer:</b> In welke grafiek betekent een horizontaal stuk boven nul dat de auto stilstaat?</p><div class="actions"><button type="button" class="btn sec" id="wplaats">Plaats (s,t)</button><button type="button" class="btn sec" id="wsnelheid">Snelheid (v,t)</button></div><div class="fb" id="wvergelijk-fb" aria-live="polite"></div></section>` : ''}
    ${AS(UitlegHulp.html(w.id, HULP, {titel: w.t, laatste: W === WALK.length - 1}))}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === WALK.length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">▶ Speel alles af</button></div></section>
    <section class="card"><h2>De formules</h2><p><span class="formule">v<sub>gem</sub> = Δs / Δt</span> <span class="formule">a = Δv / t</span> <span class="formule">v<sub>e</sub> = v<sub>b</sub> ± a · t</span> <span class="formule">s = v<sub>gem</sub> · t</span>${HV ? ' <span class="formule">v = (Δx / Δt)<sub>raaklijn</sub></span> <span class="formule">a = (Δv / Δt)<sub>raaklijn</sub></span>' : ''}</p><p class="small">m/s → km/h: × 3,6 · km/h → m/s: ÷ 3,6 · g = ${HV ? '9,81 m/s² · oppervlakte onder de (v,t)-lijn = verplaatsing' : '9,8 m/s² (in opgaven 10 m/s²)'}</p></section>`;
  const ga = i => { clearTimeout(speelAlles); W = i; renderUitleg(true); };
  $('#wvor').onclick = () => ga(W - 1); $('#wvol').onclick = () => ga(W + 1);
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => ga(+b.dataset.w));
  $('#wspeel').onclick = () => { ga(0); const door = () => { if (W < WALK.length - 1) speelAlles = setTimeout(() => { ga(W + 1); door(); }, 9000); }; door(); };
  UitlegHulp.koppel({gaNaar: id => { const i = WALK.findIndex(x => x.id === id); if (i >= 0) ga(i); }});
  if (w.vergelijk) {
    const vergelijk = plaats => {
      clearTimeout(speelAlles);
      const geval = plaats ? STILSTAAN : RIJDEN;
      zetBeeld('auto', {...geval, g: plaats ? 'st' : 'vt', t: geval.T});
      const tekst = plaats ? 'Goed. Vanaf 2 s blijft de plaats 4 m. De auto staat stil.' : 'Niet goed. De snelheid blijft 2 m/s: de auto rijdt door. Kijk naar de (s,t)-grafiek om stilstand te herkennen.';
      const fb = $('#wvergelijk-fb'); fb.className = 'fb ' + (plaats ? 'good' : 'bad'); fb.textContent = tekst;
      caption(geval.label, plaats ? 'Het horizontale stuk in de plaats-tijdgrafiek betekent stilstand.' : 'De horizontale snelheid-tijdgrafiek betekent constante snelheid, niet stilstand.');
    };
    $('#wplaats').onclick = () => vergelijk(true);
    $('#wsnelheid').onclick = () => vergelijk(false);
  }
  if (nieuwBeeld || !P || P.key !== w.b[0]) {
    toonFlitsen = true;
    zetBeeld(w.b[0], {...w.b[1], g: w.g, t: w.eindbeeld ? (w.b[1].T ?? SCEN[w.b[0]].T) : 0});
    caption(w.t.replace(/^\d+\. /, ''), w.caption || 'Het beeld speelt de beweging af.');
    if (!w.eindbeeld) speel();
  }
}
document.addEventListener('keydown', e => { if (TAB !== 'uitleg' || e.target.closest('input,select,textarea')) return;
  if (e.key === 'ArrowRight' && W < WALK.length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click(); });

/* Hulp openen stopt het afspelen (gedeeld/uitleghulp.js). */
document.addEventListener('click', e => { if (e.target.closest('.uh-knop')) clearTimeout(speelAlles); });

/* ---------- niveau (gedeeld/niveau.js) ---------- */
const NIVEAUS = [{id: 'vmbo', naam: 'vmbo'}, {id: 'hv', naam: 'havo/vwo', ook: ['havo', 'vwo'], extra: 'het (x,t)-diagram, de raaklijn, de oppervlakte onder de lijn en vallen met luchtweerstand'}];
function zetNiv(n, opslaan) {
  HV = n === 'hv';
  document.querySelectorAll('#niv button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.n === n)));
  document.querySelector('.gkeus [data-g=st]').textContent = AS('(s,t)');
  Niveau.regel(NIVEAUS, n);
  WALK = HV ? WALK_VMBO.concat(WALK_HV) : WALK_VMBO; if (W >= WALK.length) W = 0;
  LEVELS = HV ? [...LEVELS_VMBO.slice(0, -1), ...LEVELS_HV, LEVELS_VMBO.at(-1)] : LEVELS_VMBO;
  if (!HV && SCEN[VR.key].hv) VR = {key: 'scooter'};
  if (opslaan) { bewaar('niveau', n); Niveau.bewaar(NIVEAUS, n); }
}
document.querySelectorAll('#niv button').forEach(b => b.onclick = () => {
  if ((b.dataset.n === 'hv') === HV) return;
  clearTimeout(speelAlles); zetNiv(b.dataset.n, true); R = null; Q = null; try { history.replaceState(null, '', location.pathname); } catch (e) {} kiesTab(TAB);
});

/* ---------- start ---------- */
const terugId = UitlegHulp.hervat(), h = /^#niveau(\d+)$/.exec(location.hash || '');   // terugId: terug van een ander lab
zetNiv((h && +h[1] > 10) || WALK_HV.some(x => x.id === terugId) ? 'hv' : Niveau.start(NIVEAUS, lees('niveau', null)), false);
const terug = WALK.findIndex(x => x.id === terugId);
const tabUrl = new URLSearchParams(location.search).get('tab');
if (terug >= 0) { W = terug; TAB = 'uitleg'; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === TAB))); render(); }
else if (h && LEVELS.some(l => l.id === +h[1])) { TAB = 'oefen'; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === 'oefen'))); startRonde(+h[1]); }
else { if (tabUrl && ['oefen', 'vrij', 'uitleg'].includes(tabUrl)) { TAB = tabUrl; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === TAB))); } zetBeeld('scooter'); render(); }
window.Bewegingslab = {zetBeeld, speel, toestand: () => ({TAB, P: P && {key: P.key, t: P.t, vb: P.vb, a: P.a, dt: P.dt}, Q: Q && {stap: Q.stap, af: !!Q.af, stappen: Q.stappen.map(s => s.a)}, R: R && {...R}}), maak: MAAK, get LEVELS() { return LEVELS; }, zetNiv: n => zetNiv(n, false), kiesTab};

bereidBeeldVoor(() => teken_());
