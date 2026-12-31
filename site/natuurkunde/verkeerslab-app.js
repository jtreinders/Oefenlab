/* Verkeerslab – reageren, remmen en veilig rijden (vmbo-TL leerjaar 4). Labstijl.
   Het rijmodel, de reactietest, de proeven, het terugkijken en de zeven onderzoeken komen uit de vorige versie.
   Nieuw: tekeningen uit gedeeld/voertuigen.js met een afstandsschaal die bij het voertuig past,
   tweesecondenregel, remtest/wegdek, botsing (kreukelzone, gordel, airbag), veilige snelheid, leerpad en uitleg. */
import '../gedeeld/uitleghulp.js';
import '../gedeeld/niveau.js';
import {HULP} from './verkeerslab-uitleghulp.js';
import {voertuigDefs, teken, omgeving} from '../gedeeld/voertuigen.js';
import {bijBeeldGereed, landschap, wegmateriaal, rijkVoertuig, crashdecor, crashmuur, crashkooi, crashfiguren} from './verkeerslab-beeld.js';

const $ = id => document.getElementById(id);
const fmt = (n, d = 1) => Number(n).toLocaleString('nl-NL', {minimumFractionDigits: d, maximumFractionDigits: d}).replace(/\./g,'\u00a0');
const G = (n, d = 2) => Number(Math.round(n * 10 ** d) / 10 ** d).toLocaleString('nl-NL', {maximumFractionDigits: d}).replace(/\./g,'\u00a0');
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const A = () => window.OefenlabAnimatie || {now: () => performance.now(), frame: f => requestAnimationFrame(f), cancelFrame: i => cancelAnimationFrame(i)};
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- rijmodel (ongewijzigd) ---------- */
const physics = {
  summary(v, a, r) { return {reaction: v * r, braking: v * v / (2 * a), total: v * r + v * v / (2 * a), duration: r + v / a}; },
  at(v, a, r, t) { t = Math.max(0, t); const b = Math.min(Math.max(0, t - r), v / a); return {x: v * Math.min(t, r) + v * b - .5 * a * b * b, v: Math.max(0, v - a * b)}; },
  timeAt(v, a, r, x) { const sr = v * r; if (x <= sr) return x / v; return r + (v - Math.sqrt(Math.max(0, v * v - 2 * a * (x - sr)))) / a; }
};
/* pxm: beeldpunten per meter, passend bij de getekende grootte van het voertuig */
const vehicles = {
  car: {name: 'Auto in de stad', short: 'Auto', vt: 'auto', schaal: .7, pxm: 30, vmax: 160, wiel: .32, speed: 36, decel: 5, mass: 1000, force: 5000, distance: 30, speedRange: [5, 300], massRange: [500, 3000], forceRange: [100, 30000], decelRange: [.1, 10], distanceRange: [5, 1000], note: 'De massa is de totale massa van de auto met inzittenden.'},
  train: {name: 'Trein op het spoor', short: 'Trein', vt: 'trein', schaal: .6, pxm: 12, vmax: 300, wiel: .45, speed: 90, decel: 1, mass: 100000, force: 100000, distance: 500, speedRange: [5, 300], massRange: [10000, 1000000], forceRange: [1000, 2000000], decelRange: [.1, 3], distanceRange: [10, 5000], note: 'Een trein remt met een kleine vertraging: de remweg wordt lang. De paaltjes staan hier om de 50 m.'},
  bike: {name: 'Fietser op het fietspad', short: 'Fietser', vt: 'fietser', schaal: .62, pxm: 50, vmax: 50, wiel: .34, speed: 18, decel: 2.5, mass: 85, force: 212.5, distance: 15, speedRange: [3, 60], massRange: [30, 250], forceRange: [1, 3000], decelRange: [.1, 10], distanceRange: [1, 500], note: 'De massa is van de fietser én de fiets samen.'},
  runner: {name: 'Hardloper in het park', short: 'Hardloper', vt: 'hardloper', schaal: 1, pxm: 55, vmax: 30, wiel: .3, speed: 12, decel: 2, mass: 70, force: 140, distance: 10, speedRange: [1, 40], massRange: [20, 200], forceRange: [1, 2000], decelRange: [.1, 10], distanceRange: [1, 200], note: 'Afremmen betekent hier: je loopsnelheid verminderen. De massa is die van de hardloper.'}
};
function applyVehicle(id) {
  const v = vehicles[id]; $('vehicle').value = id; $('vehicleNote').textContent = v.note + ' De startwaarden zijn voorbeelden voor het model.';
  for (const key of ['speed', 'mass', 'force', 'decel', 'distance']) { const el = $(key); el.min = v[key + 'Range'][0]; el.max = v[key + 'Range'][1]; el.step = 'any'; el.value = v[key]; }
}

let scene3d = {x: 0, v: 0, vehicle: 'car'};
let run = null, raf = 0, lastResult = null, replaying = false, replayPaused = false, replayT = 0, replayLast = 0, attempts = [], signature = '', history = [], completed = [];
try { const x = JSON.parse(localStorage.getItem('verkeerslab_completed') || '[]'); if (Array.isArray(x)) completed = x.filter(n => Number.isInteger(n) && n >= 0 && n < 7); } catch {}
const tasks = [
  {title: '1 · Twee keer zo snel', text: 'Vergelijk 18 en 36 km/h. Houd de reactietijd op 1 s en de remvertraging op 5 m/s². Hoeveel keer zo groot wordt de remweg?', label: 'De remweg wordt … keer zo groot', answer: 4, hint: 'De snelheid staat in het kwadraat: v × v. Wat gebeurt er met dat product als v verdubbelt?', base: {speed: 18, reaction: 1, decel: 5}, change: {speed: 36}},
  {title: '2 · Langer reageren', text: 'Rijd 36 km/h en rem met 5 m/s². Vergelijk een reactietijd van 0,5 s met 1,5 s. Hoeveel meter neemt de stopafstand toe?', label: 'Toename van de stopafstand (m)', answer: 10, hint: '36 km/h = 10 m/s. De reactietijd neemt met 1 seconde toe. De remweg blijft gelijk.', base: {speed: 36, reaction: .5, decel: 5}, change: {reaction: 1.5}},
  {title: '3 · Past het nog?', text: 'De stopgrens ligt bij het signaal op 25 m. Rijd 36 km/h, reageer na 1 s en rem met 5 m/s². Hoeveel meter blijf je vóór de grens? Vergelijk daarna met 54 km/h.', label: 'Ruimte vóór de grens bij 36 km/h (m)', answer: 5, hint: 'De reactieafstand is 10 m en de remweg is 10 m. Trek hun som af van 25 m.', base: {speed: 36, reaction: 1, decel: 5, obstacle: true, distance: 25}, change: {speed: 54}},
  {title: '4 · Een zwaardere auto', text: 'Vergelijk 1000 en 2000 kg bij dezelfde resultante remkracht van 5000 N. Rijd 36 km/h en reageer na 1 s. Wat is de remweg van de zwaarste auto?', label: 'Remweg bij 2000 kg (m)', answer: 20, hint: 'a = F / m = 5000 / 2000 = 2,5 m/s². Gebruik daarna remweg = v² / (2a).', base: {speed: 36, reaction: 1, model: 'force', mass: 1000, force: 5000}, change: {mass: 2000}},
  {title: '5 · De lange remweg van de trein', text: 'Vergelijk 90 en 180 km/h bij een vertraging van 1 m/s² en een reactietijd van 1 s. Bereken eerst de remweg bij 90 km/h.', label: 'Remweg bij 90 km/h (m)', answer: 312.5, hint: '90 km/h = 25 m/s. De remweg is 25² / (2 × 1). Bij 180 km/h is de remweg vier keer zo lang.', base: {vehicle: 'train', speed: 90, reaction: 1, decel: 1}, change: {speed: 180}},
  {title: '6 · Reageren op de fiets', text: 'Fiets 18 km/h en rem met 2,5 m/s². Vergelijk 0,5 en 1,5 s reactietijd. Hoeveel meter langer wordt de stopafstand?', label: 'Extra stopafstand (m)', answer: 5, hint: '18 km/h = 5 m/s. Je rijdt één seconde langer door voordat je remt. De remweg blijft gelijk.', base: {vehicle: 'bike', speed: 18, reaction: .5, decel: 2.5}, change: {reaction: 1.5}},
  {title: '7 · Afremmen als hardloper', text: 'Loop 12 km/h en reageer na 1 s. Vergelijk een vertraging van 1 en 2 m/s². Wat is je remweg bij 2 m/s²? Rond af op één decimaal.', label: 'Remweg bij 2 m/s² (m)', answer: 25 / 9, hint: '12 km/h is ongeveer 3,33 m/s. Reken met (12 / 3,6)² / (2 × 2). Een dubbele vertraging halveert de remweg.', base: {vehicle: 'runner', speed: 12, reaction: 1, decel: 1}, change: {decel: 2}}
];
function feedback(text, type = 'info') { const k = {goed: 'good', fout: 'bad', hint: 'hint'}[type] || 'info'; $('feedback').className = 'fb ' + k; $('feedback').innerHTML = (k === 'info' ? '! ' : '') + text; }
function syncSettings() {
  const human = $('mode').value === 'human', force = $('model').value === 'force';
  $('reaction').disabled = human; $('simplefields').hidden = force; $('forcefields').hidden = !force; $('distancefield').hidden = !$('obstacle').checked;
  const a = force ? Number($('force').value) / Number($('mass').value) : Number($('decel').value);
  $('derived').textContent = Number.isFinite(a) ? 'Remvertraging: ' + fmt(a, 2) + ' m/s²' + (force ? ' (F ÷ m).' : '.') : 'Vul geldige instellingen in.';
}
function config() {
  const ids = ['speed', ...($('mode').value === 'fixed' ? ['reaction'] : []), ...($('model').value === 'force' ? ['mass', 'force'] : ['decel']), ...($('obstacle').checked ? ['distance'] : [])];
  for (const id of ids) { const el = $(id); if (el.value === '' || !el.checkValidity()) { feedback('<strong>Controleer je instelling.</strong> Vul bij ' + el.previousElementSibling.textContent + ' een getal tussen ' + el.min + ' en ' + el.max + ' in.', 'hint'); if (TAB === 'vrij') el.focus(); return null; } }
  return {vehicle: $('vehicle').value, v: Number($('speed').value) / 3.6, a: $('model').value === 'force' ? Number($('force').value) / Number($('mass').value) : Number($('decel').value), r: Number($('reaction').value), human: $('mode').value === 'human', obstacle: $('obstacle').checked, distance: Number($('distance').value), model: $('model').value, mass: Number($('mass').value), force: Number($('force').value), mist: extra.mist || 0};
}
let extra = {};   // extra beeldinstellingen (mist, wegdek) bij Veilige snelheid en Remtest
function lock(on) { $('settings').disabled = on; $('start').disabled = on; $('pause').disabled = !on; $('brake').disabled = !on || !run?.c.human || run?.r !== null; document.querySelectorAll('#loadtask,#secondtrial').forEach(b => b.disabled = on); }
function stopAnimation() { A().cancelFrame(raf); raf = 0; }
function cancel(message) {
  stopAnimation(); run = null; replaying = false; replayPaused = false; lock(false); $('pause').textContent = 'Pauze'; $('brake').disabled = true; $('replay').textContent = 'Bekijk vertraagd (½ snelheid)';
  if (message) { feedback(message, 'hint'); $('phase').textContent = 'Rit onderbroken'; $('signal').className = 'signal'; $('signal').textContent = 'Start opnieuw voor een nieuwe proef'; }
}

/* =====================================================================
   HET BEELD: weg, omgeving, voertuig, snelheidsmeter
   ===================================================================== */
let laatsteBeeld;
bijBeeldGereed(() => { if (!run && !replaying && !anim && TAB === 'vrij') laatsteBeeld?.(); });
const VX = 220, WEG = 230;   // schermplek van het voertuig en hoogte van het wegdek
// Botsproef en tweesecondenregel bestaan alleen in 2D: dan is de 3D-knop weg.
function zet3D(kan) {
  if ((document.body.dataset.alleen2d === 'ja') === !kan) return;
  document.body.dataset.alleen2d = kan ? 'nee' : 'ja';
  if (!kan) document.querySelector('.ol-ruimte[data-mode="3d"] [data-view="2d"]')?.click();
}
function draw(x, v, signalX = null, c = null) {
  zet3D(true);
  laatsteBeeld = () => draw(x, v, signalX, c);
  const id = c?.vehicle || $('vehicle').value, V = vehicles[id], quiet = $('quiet').checked, px = V.pxm;
  scene3d = {x, v, vehicle: id, stopX: c?.obstacle && signalX !== null ? signalX + c.distance : null, quiet};
  const cam = quiet ? 0 : x;                         // camera volgt het voertuig; bij rustig beeld staat alles stil
  const sx = wx => VX + (wx - cam) * px;           // wereld (m) → scherm (px)
  const vxScherm = quiet ? VX + Math.min(x * px, 520) * 0 : VX;
  let s = voertuigDefs() + achtergrond(id, cam, px) + wegdek(id, cam, px, sx);
  // stopgrens
  if (c?.obstacle && signalX !== null) {
    const gx = sx(signalX + c.distance);
    if (gx < 900) s += stopgrens(gx, id);
  }
  // het voertuig
  const omega = v / V.wiel, blur = Math.max(0, Math.min(1, (omega - 12) / 45)), vaart = Math.min(1, v * 3.6 / V.vmax * 1.6);
  const opt = {x: vxScherm, y: WEG + (id === 'train' ? 2 : 6), schaal: V.schaal, wiel: x / V.wiel, fase: x / (id === 'bike' ? 4.5 : 2.2), remlicht: !!(run && run.signalT !== null && run.r !== null && run.t - run.signalT >= run.r && v > 0) || (replaying && v > 0 && v < (lastResult?.c.v || 0) - 1e-6), vaart: quiet ? 0 : vaart, wielblur: quiet ? 0 : blur};
  s += rijkVoertuig(V.vt, {...opt, stil: quiet || v === 0}, teken);
  // mist
  if (c?.mist) s += `<rect x="0" y="0" width="800" height="300" fill="#e9eef3" opacity="${c.mist}"/><rect x="${VX + 40}" y="0" width="560" height="300" fill="url(#vl-mist)"/>`;
  if (deel === 'veilig' && id === 'car') {
    const limiet = +$('vweg').value;
    s += `<g transform="translate(633 148)" role="img" aria-label="Maximumsnelheid ${limiet} kilometer per uur"><path d="M0 15 V74" stroke="#525d64" stroke-width="4"/><circle r="19" fill="#fffdf8" stroke="#b3261e" stroke-width="4"/><text x="0" y="5" text-anchor="middle" font-size="12" font-weight="700" fill="#202830">${limiet}</text></g>`;
  }
  // snelheidsmeter
  s += meter(v * 3.6, V.vmax);
  // STOP-bord in beeld
  if (run && run.signalT !== null && run.r === null && !quiet) s += `<g transform="translate(400 70)"><polygon points="-26,-62 26,-62 62,-26 62,26 26,62 -26,62 -62,26 -62,-26" transform="scale(.62)" fill="#b3261e" stroke="#fff" stroke-width="4"/><text y="7" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:20px">STOP</text></g>`;
  // schaalbalk
  const sm = id === 'train' ? 50 : 10;
  s += `<g><path d="M24 286H${24 + sm * px}M24 281v10M${24 + sm * px} 281v10" stroke="#1d2433" stroke-width="2"/><text id="scaleLabel" x="${30 + sm * px}" y="291" style="font-size:13px;fill:#1d2433">${sm} m</text></g>`;
  $('scene').innerHTML = `<defs><linearGradient id="vl-mist" x1="0" x2="1"><stop offset="0" stop-color="#e9eef3" stop-opacity="0"/><stop offset="1" stop-color="#e9eef3" stop-opacity=".95"/></linearGradient></defs>` + s;
  $('scene').setAttribute('aria-label', V.name + '. ' + (quiet ? 'Rustig beeld. ' : '') + 'Snelheid ' + fmt(v * 3.6) + ' kilometer per uur.');
  $('liveSpeed').textContent = fmt(v * 3.6, 0);
}
function achtergrond(id, cam, px) {
  let s = `<rect x="0" y="0" width="800" height="${WEG}" fill="#eaf1f8"/>`;
  const p = cam * px * .35;   // verre achtergrond schuift langzamer (diepte)
  const rijk = landschap(id, p, WEG, deel === 'veilig' && extra.school);
  if (rijk) return rijk;
  if (id === 'car') {
    const hs = [70, 110, 85, 130, 95, 75, 120];
    for (let i = -1; i < 12; i++) { const w = 90, x = ((i * 100 - p) % 1200 + 1200) % 1200 - 150, h = hs[((i % 7) + 7) % 7];
      s += `<rect x="${x}" y="${WEG - 18 - h}" width="${w}" height="${h}" fill="#d3dce7" stroke="#b8c4d3"/>`;
      for (let r = 0; r < h - 20; r += 26) for (let c2 = 0; c2 < 3; c2++) s += `<rect x="${x + 12 + c2 * 26}" y="${WEG - h + r}" width="14" height="14" fill="#f4f8fc"/>`; }
  } else if (id === 'train') {
    s += `<path d="M0 ${WEG - 40} Q200 ${WEG - 70} 400 ${WEG - 45} T800 ${WEG - 50} V${WEG} H0 Z" fill="#cfe0c3"/>`;
    for (let i = -1; i < 10; i++) { const x = ((i * 110 - p) % 1100 + 1100) % 1100 - 80; s += omgeving.boom(x, WEG - 30, 70); }
  } else {
    s += `<path d="M0 ${WEG - 30} Q200 ${WEG - 55} 400 ${WEG - 35} T800 ${WEG - 40} V${WEG} H0 Z" fill="#d6e8c9"/>`;
    for (let i = -1; i < 10; i++) { const x = ((i * 120 - p) % 1200 + 1200) % 1200 - 100; s += omgeving.boom(x, WEG - 18, 90 + (i % 3) * 15); }
  }
  return s;
}
function wegdek(id, cam, px, sx) {
  let s = '';
  if (id === 'car') {
    s += wegmateriaal(extra.wegdek, WEG, 44, cam*px) + `<rect x="0" y="${WEG + 44}" width="800" height="26" fill="#cfd5dc"/>`;
    if (extra.wegdek === 'nat') s += `<rect x="0" y="${WEG + 4}" width="800" height="8" fill="#9fb6cc" opacity=".35"/>`;
    for (let k = Math.floor((cam - 12) / 12); k * 12 < cam + 40; k++) { const x = sx(k * 12); s += `<rect x="${x}" y="${WEG + 20}" width="${3 * px}" height="4" fill="#fff" opacity="${extra.wegdek === 'sneeuw' ? .3 : 1}"/>`; }
    for (let k = Math.floor((cam - 12) / 20); k * 20 < cam + 40; k++) s += omgeving.lantaarnpaal(sx(k * 20) + 30, WEG + 1, 150);
  } else if (id === 'train') {
    s += wegmateriaal('spoor', WEG, 70, cam*px);
    for (let k = Math.floor((cam - 30) / .7); k * .7 < cam + 60; k++) { const x = sx(k * .7); s += `<rect x="${x}" y="${WEG + 2}" width="4" height="12" fill="#6b4a2a"/>`; }
    s += `<path d="M0 ${WEG + 4} H800" stroke="#5b616b" stroke-width="3"/>`;
    for (let k = Math.floor((cam - 30) / 50); k * 50 < cam + 80; k++) { const x = sx(k * 50) + 40; s += `<rect x="${x}" y="${WEG - 150}" width="5" height="150" fill="#7d8899"/><path d="M${x - 30} ${WEG - 140} H${x + 30}" stroke="#7d8899" stroke-width="3"/>`; }
    s += `<path d="M0 ${WEG - 136} H800" stroke="#5b616b" stroke-width="1.2"/>`;
  } else {
    s += wegmateriaal(id === 'bike' ? 'fietspad' : 'parkpad', WEG, 70, cam*px) + `<path d="M0 ${WEG + 1} H800" stroke="#fff" stroke-width="2" opacity=".7"/>`;
  }
  const stap = id === 'train' ? 50 : 10;
  for (let k = Math.floor((cam - 15) / stap); k * stap < cam + 800 / px; k++) { if (k < 0) continue; const x = sx(k * stap); if (x > -20 && x < 820) s += omgeving.paaltje(x, WEG + 1, k * stap + ' m'); }
  return s;
}
function stopgrens(x, id) {
  let s = `<g transform="translate(${x} 0)"><rect x="-3" y="${WEG - 90}" width="6" height="${90 + 46}" fill="#b3261e"/>` + Array.from({length: 6}, (_, i) => `<rect x="-3" y="${WEG - 90 + i * 15}" width="6" height="8" fill="#fff"/>`).join('');
  if (id === 'car') s += Array.from({length: 5}, (_, i) => `<rect x="${6 + i * 12}" y="${WEG + 2}" width="7" height="40" fill="#fff" opacity=".9"/>`).join('') + `<g id="crossingPerson">${teken('hardloper', {x: 40, y: WEG + 30, schaal: .6, kleur: '#1d4fd8', fase: .2})}</g>`;
  return s + `<text x="8" y="${WEG - 96}" style="font-size:13px;font-weight:700;fill:#b3261e">stopgrens</text></g>`;
}
function meter(kmh, max) {
  const a0 = Math.PI * .85, a1 = Math.PI * 2.15, f = Math.min(1, kmh / max), a = a0 + (a1 - a0) * f, cx = 730, cy = 62, r = 44;
  let s = `<g><circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="#fff" stroke="#1d2433" stroke-width="2"/>`;
  for (let k = 0; k <= 8; k++) { const b = a0 + (a1 - a0) * k / 8; s += `<line x1="${cx + Math.cos(b) * (r - 2)}" y1="${cy + Math.sin(b) * (r - 2)}" x2="${cx + Math.cos(b) * (r - 9)}" y2="${cy + Math.sin(b) * (r - 9)}" stroke="#1d2433" stroke-width="${k % 2 ? 1 : 2}"/>`; }
  s += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(a) * (r - 8)}" y2="${cy + Math.sin(a) * (r - 8)}" stroke="#c2410c" stroke-width="3.5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="5" fill="#1d2433"/>`;
  return s + `<text x="${cx}" y="${cy + 30}" text-anchor="middle" style="font-size:16px;font-weight:700;fill:#1d2433">${fmt(kmh, 0)}</text><text x="${cx}" y="${cy + 44}" text-anchor="middle" style="font-size:10px;fill:#55647e">km/h</text></g>`;
}

/* =====================================================================
   DE RIT (reactietest en vaste reactietijd) – logica uit de vorige versie
   ===================================================================== */
function reset() { cancel(); deel = deel === 'remmen' || deel === 'veilig' ? deel : 'remmen'; lastResult = null; $('results').hidden = true; $('scrubbox').hidden = true; $('signal').className = 'signal'; $('signal').textContent = 'Wacht op het STOP-signaal'; $('phase').textContent = 'Klaar voor vertrek'; draw(0, (Number($('speed').value) || 36) / 3.6, null, {vehicle: $('vehicle').value, mist: extra.mist}); feedback('Klik op Start rit. Wacht daarna op STOP.'); }
function start() {
  if (deel === 'twee') return tweeStart(); if (deel === 'apk') return apkStart(); if (deel === 'botsing') return botsStart(); if (deel === 'hoofdsteun') return steunStart();
  const c = config(); if (!c) return; cancel(); lastResult = null; $('results').hidden = true; $('scrubbox').hidden = true;
  const sig = JSON.stringify({...c, r: c.human ? 0 : c.r}); if (c.human && sig !== signature) { attempts = []; signature = sig; renderAttempts(); }
  if (c.human && attempts.length >= 5) { feedback('<strong>Je reeks is compleet.</strong> Bekijk de mediaan of kies Nieuwe reeks.', 'hint'); return; }
  run = {c, t: 0, last: A().now(), delay: c.delay ?? 2 + Math.random() * 3, signalT: null, signalX: null, r: c.human ? null : c.r, paused: false};
  $('phase').textContent = 'Je rijdt…'; $('signal').className = 'signal'; $('signal').textContent = 'Wacht op het STOP-signaal'; lock(true); $('pause').textContent = 'Pauze';
  feedback(c.human ? 'Houd je klaar. Rem pas als STOP verschijnt.' : 'Het afremmen begint straks automatisch na ' + fmt(c.r, 2) + ' s.'); draw(0, c.v, null, c); raf = A().frame(frame);
}
function position() { const q = run; if (q.signalT === null) return {x: q.c.v * q.t, v: q.c.v}; const p = physics.at(q.c.v, q.c.a, q.r === null ? Infinity : q.r, q.t - q.signalT); return {x: q.signalX + p.x, v: p.v}; }
function frame(now) { if (!run || run.paused) return; advance(now); if (run && !run.paused) raf = A().frame(frame); }
function advance(now) {
  const q = run; if (!q) return; q.t += Math.max(0, (now - q.last) / 1000) * (q.c.tempo || 1); q.last = now;
  if (q.signalT === null && q.t >= q.delay) { q.signalT = q.t; q.signalX = q.c.v * q.t; $('signal').className = 'signal stop'; $('signal').textContent = 'STOP · rem nu!'; $('phase').textContent = 'Reactieafstand'; }
  let p = position(); const since = q.signalT === null ? 0 : q.t - q.signalT;
  if (q.signalT !== null && q.c.obstacle && p.x - q.signalX >= q.c.distance - .25) { const stop = physics.summary(q.c.v, q.c.a, q.r === null ? Infinity : q.r).total; if (stop > q.c.distance) { const cutoff = q.c.distance - .25; const t = physics.timeAt(q.c.v, q.c.a, q.r === null ? Infinity : q.r, cutoff); p = physics.at(q.c.v, q.c.a, q.r === null ? Infinity : q.r, t); draw(q.signalX + cutoff, p.v, q.signalX, q.c); finish(true, t, p.v); return; } }
  if (q.signalT !== null && q.r !== null && since >= q.r) { $('phase').textContent = 'Remweg'; $('brake').disabled = true; }
  draw(p.x, p.v, q.signalX, q.c);
  if (q.signalT !== null && q.r !== null && since >= q.r + q.c.v / q.c.a) { finish(false, q.r + q.c.v / q.c.a, 0); return; }
  if (q.signalT !== null && q.r === null && since >= 5) { cancel('<strong>Geen reactie gemeten.</strong> De poging telt niet mee. Start opnieuw en druk bij STOP op de rem.'); $('phase').textContent = 'Poging beëindigd'; $('signal').className = 'signal'; $('signal').textContent = 'Geen reactie binnen 5 seconden'; }
}
function brake() {
  if (!run || run.paused || !run.c.human || run.r !== null) return; const now = A().now();
  if (run.signalT === null) { cancel('<strong>Valse start.</strong> Je remde vóór STOP. Deze poging telt niet mee. Probeer opnieuw.'); $('phase').textContent = 'Te vroeg geremd'; $('signal').textContent = 'Valse start'; return; }
  advance(now); if (!run) return; run.r = run.t - run.signalT; $('phase').textContent = 'Remweg'; $('brake').disabled = true; feedback('Reactie gemeten: <strong>' + fmt(run.r, 2) + ' s</strong>. Je remt nu af.');
}
function finish(blocked, t, v) {
  const q = run; stopAnimation(); run = null; lock(false); $('brake').disabled = true; $('phase').textContent = blocked ? 'Beeld gestopt vóór de grens' : 'Stilstand'; window.OefenlabAfspeel?.klaar('#start'); $('signal').className = 'signal'; $('signal').textContent = blocked ? 'Onvoldoende stopruimte' : 'Stilstand';
  if (q.r === null) { feedback('<strong>Je bereikte de stopgrens vóór je reactie.</strong> Het beeld is vlak vóór de grens bevroren bij ' + fmt(v * 3.6) + ' km/h. De poging telt niet mee.', 'hint'); return; }
  const s = physics.summary(q.c.v, q.c.a, q.r); lastResult = {c: q.c, r: q.r, ...s, blocked, endTime: t, remainingSpeed: v, trace: []};
  for (let time = 0; time < t; time += .05) { const p = physics.at(q.c.v, q.c.a, q.r, time); lastResult.trace.push({t: time, x: p.x, v: p.v}); }
  const endpoint = physics.at(q.c.v, q.c.a, q.r, t); lastResult.trace.push({t, x: endpoint.x, v: endpoint.v});
  if (q.c.human) { attempts.push(q.r); renderAttempts(); } history.unshift(lastResult); history = history.slice(0, 6); renderHistory(); showResults();
  if (q.c.onFinish) q.c.onFinish(lastResult);
  else if (blocked) feedback('<strong>Onvoldoende ruimte.</strong> Het beeld is 0,25 m vóór de grens bevroren. De snelheid is daar nog ' + fmt(v * 3.6) + ' km/h. Verlaag de snelheid of vergroot de afstand.', 'fout');
  else feedback('<strong>Je staat stil.</strong> ' + (q.c.obstacle ? 'Je stopt ' + fmt(q.c.distance - s.total) + ' m vóór de grens. ' : '') + 'Vergelijk de reactieafstand en de remweg hieronder.', 'goed');
}
function showResults() {
  const s = lastResult; $('results').hidden = false; $('rTime').textContent = fmt(s.r, 2); $('rReaction').textContent = fmt(s.reaction); $('rBrake').textContent = fmt(s.braking); $('rTotal').textContent = fmt(s.total);
  $('resultNote').textContent = s.blocked ? 'De afstanden zijn berekend tot volledige stilstand. De rit en de herhaling stoppen vóór de grens.' : s.c.human ? 'Gemeten reactietijd en berekende afstanden. Afgerond op 0,01 s en 0,1 m.' : 'Ingestelde reactietijd en berekende afstanden. Afgerond op 0,01 s en 0,1 m.';
  overview(s); graph(s); $('graphwrap').hidden = !$('showgraph').checked;
}
function overview(s) {
  const extent = Math.max(s.total, s.c.obstacle ? s.c.distance : 0, 1), scale = 680 / extent, start = 60, br = start + s.reaction * scale, end = start + s.total * scale;
  let out = '<path d="M60 70H740" stroke="#c9d4e5" stroke-width="18"/><path d="M60 70H' + br + '" stroke="#8a5a00" stroke-width="18"/><path d="M' + br + ' 70H' + end + '" stroke="#c2410c" stroke-width="18"/>';
  [[start, 'Signaal', 22], [br, 'B · begin remmen', 111], [end, 'Stilstand', 22]].forEach(([x, label, y]) => out += '<path d="M' + x + ' 52V88" stroke="#16233b" stroke-width="2"/><text x="' + Math.max(y === 111 ? 105 : 55, Math.min(y === 111 ? 695 : 735, x)) + '" y="' + y + '" text-anchor="middle" fill="#16233b" font-size="19">' + label + '</text>');
  out += '<text x="60" y="137" fill="#16233b" font-size="18">Reactie: ' + fmt(s.reaction) + ' m · Remmen: ' + fmt(s.braking) + ' m · Totaal: ' + fmt(s.total) + ' m</text>';
  if (s.c.obstacle) { const x = start + s.c.distance * scale; out += '<path d="M' + x + ' 34V96" stroke="#b3261e" stroke-width="3" stroke-dasharray="5 3"/><text x="400" y="47" text-anchor="middle" fill="#b3261e" font-size="18">Stopgrens: ' + fmt(s.c.distance) + ' m</text>'; }
  $('overview').innerHTML = out; $('overview').setAttribute('aria-label', 'Signaal op 0 meter. Punt B: begin remmen na ' + fmt(s.reaction) + ' meter. Stilstand na ' + fmt(s.total) + ' meter.');
}
function graph(s) {
  const duration = s.duration || 1, x = t => 70 + t / duration * 670, y = v => 185 - v / s.c.v * 130;
  // B markeert dezelfde overgang als in het afstandsoverzicht: x = v · reactietijd, t = reactietijd.
  const beginRemmen = '<path d="M' + x(s.r) + ' 55V185" stroke="#16233b" stroke-width="2" stroke-dasharray="4 3"/><text x="' + Math.max(92, Math.min(720, x(s.r))) + '" y="43" text-anchor="middle" fill="#16233b" font-size="17" font-weight="700">B</text>';
  const cutoff = s.blocked ? '<path d="M' + x(s.endTime) + ' 45V185" stroke="#b3261e" stroke-width="2" stroke-dasharray="5 4"/><text x="440" y="30" fill="#b3261e" font-size="17">Stippellijn: beeld bevroren</text>' : '';
  $('graph').innerHTML = '<path d="M70 45V185H755" fill="none" stroke="#16233b" stroke-width="2"/><path d="M70 185V55H' + x(s.r) + 'V185Z" fill="#fbf1da"/><path d="M' + x(s.r) + ' 185V55L740 185Z" fill="#fbe9df"/><path d="M70 55H' + x(s.r) + 'L740 185" fill="none" stroke="#c2410c" stroke-width="4"/><text x="15" y="60" font-size="17" fill="#16233b">' + fmt(s.c.v, 1) + '</text><text x="45" y="190" font-size="17" fill="#16233b">0</text><text x="70" y="215" font-size="17" fill="#16233b">0</text><text x="' + Math.max(125, x(s.r)) + '" y="215" text-anchor="middle" font-size="17" fill="#16233b">' + fmt(s.r, 2) + '</text><text x="740" y="215" text-anchor="middle" font-size="17" fill="#16233b">' + fmt(s.duration, 2) + '</text><text x="70" y="25" font-size="17" fill="#16233b">v (m/s)</text><text x="560" y="238" font-size="17" fill="#16233b">t na het signaal (s)</text><text x="' + (70 + x(s.r)) / 2 + '" y="120" text-anchor="middle" font-size="15" fill="#8a5a00">reactie</text><text x="' + (x(s.r) + 740) / 2 + '" y="120" text-anchor="middle" font-size="15" fill="#c2410c">remmen</text>' + beginRemmen + cutoff;
  $('graph').setAttribute('aria-label', 'De snelheid blijft ' + fmt(s.c.v) + ' meter per seconde tot ' + fmt(s.r, 2) + ' seconden (punt B: begin remmen). Daarna daalt de snelheid gelijkmatig tot nul op ' + fmt(s.duration, 2) + ' seconden. De oppervlakte van de rechthoek is ' + fmt(s.reaction) + ' meter reactieafstand; de driehoek is ' + fmt(s.braking) + ' meter remweg.');
}
function renderAttempts() {
  $('attempts').innerHTML = Array.from({length: 5}, (_, i) => '<li>' + (attempts[i] === undefined ? '—' : fmt(attempts[i], 2) + ' s') + '</li>').join('');
  if (!attempts.length) { $('stats').textContent = 'Nog geen metingen. Start een rit met ‘Mijn reactie meten’.'; return; }
  const a = [...attempts].sort((a, b) => a - b), mid = Math.floor(a.length / 2), median = a.length % 2 ? a[mid] : (a[mid - 1] + a[mid]) / 2;
  $('stats').textContent = attempts.length + '/5 geldig · ' + (attempts.length < 5 ? 'Voorlopige mediaan' : 'Mediaan') + ': ' + fmt(median, 2) + ' s · Bereik: ' + fmt(a[0], 2) + '–' + fmt(a.at(-1), 2) + ' s.';
}
function renderHistory() {
  $('history').innerHTML = history.map((s, i) => '<tr><td>' + (i === 0 ? 'Laatste' : i + 1) + ' · ' + vehicles[s.c.vehicle].short + ' · ' + (s.c.human ? 'zelf' : 'vast') + (s.blocked ? ' *' : '') + '</td><td>' + fmt(s.c.v * 3.6, 0) + ' km/h</td><td>' + fmt(s.r, 2) + ' s</td><td>' + fmt(s.c.a, 2) + ' m/s²</td><td>' + fmt(s.reaction) + ' m</td><td>' + fmt(s.braking) + ' m</td><td>' + fmt(s.total) + ' m' + (s.blocked ? ' *' : '') + '</td></tr>').join('');
  if (history.some(s => s.blocked)) $('history').innerHTML += '<tr><td colspan="7">* Berekend tot stilstand; het beeld stopte vóór de grens.</td></tr>';
}
function drawReplay() {
  const s = lastResult, p = physics.at(s.c.v, s.c.a, s.r, replayT); draw(p.x, p.v, 0, s.c);
  $('phase').textContent = 'Terugkijken · ' + (replayT < s.r ? 'reactieafstand' : p.v > 0 ? 'remweg' : 'stilstand'); $('signal').className = 'signal' + (replayT < s.r ? ' stop' : ''); $('signal').textContent = replayT < s.r ? 'STOP · reactiefase' : 'Terugkijken · remfase'; $('replayTime').textContent = fmt(replayT, 2) + ' s'; $('scrub').value = replayT;
}
function replayFrame(now) { if (!replaying || replayPaused) return; replayT = Math.min(lastResult.endTime, replayT + (now - replayLast) / 2000); replayLast = now; drawReplay(); if (replayT >= lastResult.endTime) { replaying = false; $('replay').textContent = 'Bekijk vertraagd (½ snelheid)'; $('pause').disabled = true; $('phase').textContent = lastResult.blocked ? 'Terugkijken · beeld vóór de grens' : 'Terugkijken · stilstand'; return; } raf = A().frame(replayFrame); }
function replay() {
  if (!lastResult || run) return;
  if (replaying) { replayPaused = !replayPaused; $('replay').textContent = replayPaused ? 'Verder kijken' : 'Pauzeer herhaling'; $('pause').textContent = replayPaused ? 'Verder' : 'Pauze'; if (replayPaused) stopAnimation(); else { replayLast = A().now(); raf = A().frame(replayFrame); } return; }
  replaying = true; replayPaused = false; replayT = 0; replayLast = A().now(); $('scrubbox').hidden = false; $('scrub').max = lastResult.endTime; $('pause').disabled = false; $('pause').textContent = 'Pauze'; $('replay').textContent = 'Pauzeer herhaling'; drawReplay(); raf = A().frame(replayFrame);
}
function pause() {
  if (anim) { animPauze(); return; }
  if (replaying) { replay(); return; } if (!run) return;
  if (run.c.human && run.r === null) { cancel('<strong>De meting is onderbroken.</strong> Pauze tijdens het reageren telt niet mee. Start opnieuw.'); $('phase').textContent = 'Poging onderbroken'; return; }
  if (!run.paused) { advance(A().now()); if (!run) return; run.paused = true; stopAnimation(); $('pause').textContent = 'Verder'; $('phase').textContent = 'Gepauzeerd'; }
  else { run.paused = false; run.last = A().now(); $('pause').textContent = 'Pauze'; raf = A().frame(frame); }
}
function preset(values) {
  zetDeel('remmen', true); reset(); const id = values.vehicle || 'car', v = vehicles[id]; applyVehicle(id);
  const base = {vehicle: id, mode: 'fixed', model: 'simple', speed: v.speed, reaction: 1, decel: v.decel, mass: v.mass, force: v.force, obstacle: false, distance: v.distance, ...values};
  for (const [k, value] of Object.entries(base)) { if (typeof value === 'boolean') $(k).checked = value; else $(k).value = value; }
  syncSettings(); draw(0, base.speed / 3.6, null, {vehicle: id}); feedback('<strong>De proef staat klaar.</strong> Druk op Start rit en bekijk de afstanden.');
}

/* =====================================================================
   ANDERE ONDERDELEN: tweesecondenregel, remtest, botsing, veilige snelheid
   ===================================================================== */
let anim = null;   // {soort, t, last, pauze, ...}
function animStop() { if (anim) { A().cancelFrame(anim.raf); anim = null; } $('pause').disabled = true; $('pause').textContent = 'Pauze'; $('start').disabled = false; }
function animPauze() { if (!anim) return; anim.pauze = !anim.pauze; $('pause').textContent = anim.pauze ? 'Verder' : 'Pauze'; if (!anim.pauze) { anim.last = A().now(); anim.raf = A().frame(animStap); } }
function animStart(o) { animStop(); cancel(); anim = {...o, t: 0, last: A().now(), pauze: false}; $('pause').disabled = false; $('start').disabled = true; if (REDUCED) { anim.t = anim.T; anim.teken(anim.t); animKlaar(); return; } anim.raf = A().frame(animStap); }
function animStap(now) { if (!anim || anim.pauze) return; anim.t = Math.min(anim.T, anim.t + (now - anim.last) / 1000 * (anim.tempo || 1)); anim.last = now; anim.teken(anim.t); if (anim.t >= anim.T) { animKlaar(); return; } anim.raf = A().frame(animStap); }
function animKlaar() { const k = anim?.klaar; animStop(); k && k(); window.OefenlabAfspeel?.klaar('#start'); }

/* --- tweesecondenregel --- */
function tweeTeken(t, v, d, slot) {
  zet3D(false);
  laatsteBeeld = () => tweeTeken(t, v, d, slot);
  const V = vehicles.car, px = 12, cam = v * t, sx = wx => VX + (wx - cam) * px, paal = 50;
  let s = voertuigDefs() + achtergrond('car', cam, px * .6);
  s += wegmateriaal('droog', WEG, 44, cam*px) + `<rect x="0" y="${WEG + 44}" width="800" height="26" fill="#cfd5dc"/>`;
  for (let k = Math.floor((cam - 20) / 12); k * 12 < cam + 60; k++) s += `<rect x="${sx(k * 12)}" y="${WEG + 20}" width="${3 * px}" height="4" fill="#fff"/>`;
  s += `<g transform="translate(${sx(paal)} 0)"><rect x="-4" y="${WEG - 170}" width="8" height="${170 + 44}" fill="#f2c230" stroke="#1d2433"/><text x="0" y="${WEG - 178}" text-anchor="middle" style="font-size:13px;font-weight:700;fill:#1d2433">paal</text></g>`;
  const voor = d + 4.1;   // voorkant van jouw auto tot achterkant voorligger = d; auto's zijn 4,1 m lang
  s += rijkVoertuig('auto', {x: sx(voor + v * t), y: WEG + 25, schaal: 4.1 * px / 184, kleur: '#1d4fd8', wiel: (v * t) / .32, wielblur: .6}, teken);
  s += rijkVoertuig('auto', {x: VX, y: WEG + 25, schaal: 4.1 * px / 184, wiel: (v * t) / .32, wielblur: .6}, teken);
  // afstand tussen de auto's
  const xa = VX + 4.1 / 2 * px, xb = sx(voor + v * t) - 4.1 / 2 * px;
  const mx = (xa + xb) / 2;
  s += `<path d="M${xa} ${WEG - 40} H${xb} M${xa} ${WEG - 46} v12 M${xb} ${WEG - 46} v12" stroke="#fff" stroke-width="7" stroke-linecap="round"/><rect x="${mx - 26}" y="${WEG - 64}" width="52" height="21" rx="5" fill="#fff"/>`;
  s += `<path d="M${xa} ${WEG - 40} H${xb}" stroke="#1d4fd8" stroke-width="2"/><path d="M${xa} ${WEG - 46} v12 M${xb} ${WEG - 46} v12" stroke="#1d4fd8" stroke-width="2"/><text x="${(xa + xb) / 2}" y="${WEG - 48}" text-anchor="middle" style="font-size:14px;font-weight:700;fill:#1d4fd8">${G(d, 0)} m</text>`;
  // stopwatch
  const tStart = (paal - voor + 4.1 / 2) / v, tEind = (paal - 4.1 / 2) / v; let klok = 0;
  if (t >= tStart) klok = Math.min(t, tEind) - tStart;
  s += `<g transform="translate(110 70)"><circle r="40" fill="#fff" stroke="#1d2433" stroke-width="3"/><rect x="-7" y="-52" width="14" height="10" fill="#1d2433"/><line x1="0" y1="0" x2="${Math.sin(klok / 2 * Math.PI * 2 / 2) * 30}" y2="${-Math.cos(klok / 2 * Math.PI * 2 / 2) * 30}" stroke="#c2410c" stroke-width="3"/><text y="22" text-anchor="middle" style="font-size:16px;font-weight:700;fill:#1d2433">${fmt(klok, 1)} s</text></g>`;
  s += meter(v * 3.6, 160);
  $('scene').innerHTML = s; $('liveSpeed').textContent = fmt(v * 3.6, 0);
  return {tStart, tEind};
}
function tweeStart() {
  const v = Number($('tv').value) / 3.6, d = Number($('td').value), gat = d / v;
  const {tEind} = tweeTeken(0, v, d);
  $('phase').textContent = 'Afstand houden'; $('signal').className = 'signal'; $('signal').textContent = 'Let op de klok: begint als de blauwe auto de paal passeert';
  animStart({soort: 'twee', T: tEind + .8, teken: t => tweeTeken(t, v, d), tempo: 1, klaar: () => {
    const ok = gat >= 2 - 1e-9, fb = $('tfb'); fb.className = 'fb ' + (ok ? 'good' : 'bad');
    fb.innerHTML = `<b>${fmt(gat, 1)} s.</b> ${ok ? 'Genoeg afstand: minstens twee seconden.' : 'Te weinig afstand. Neem minstens twee seconden.'} Bij ${fmt(v * 3.6, 0)} km/h is twee seconden gelijk aan ${fmt(v * 2, 0)} m (v × 2 s).`;
    $('signal').textContent = 'Tijd tussen de auto’s bij de paal: ' + fmt(gat, 1) + ' s'; }});
}
function tweeLabels() { $('otv').textContent = $('tv').value + ' km/h · ' + fmt($('tv').value / 3.6, 1) + ' m/s'; $('otd').textContent = $('td').value + ' m'; if (deel === 'twee' && !anim) tweeTeken(0, $('tv').value / 3.6, Number($('td').value)); }

/* --- remtest en wegdek --- */
function apkWaarden() { const rem = Number($('aremmen').value), band = Number($('abanden').value), weg = Number($('aweg').value); return {apk: 8 * rem * band, a: weg * rem * band, weg: $('aweg').selectedOptions[0].textContent}; }
const APK_WEG = {8: 'droog', 5.5: 'nat', 2.5: 'sneeuw', 1: 'ijzel'};
function apkVoorbeeld() {
  extra = {wegdek: APK_WEG[$('aweg').value]};
  draw(0, 50 / 3.6, null, {vehicle: 'car'});
}
function apkStart() {
  const w = apkWaarden();
  extra = {wegdek: APK_WEG[$('aweg').value]};
  $('vehicle').value = 'car';
  const c = {vehicle: 'car', v: 50 / 3.6, a: w.a, r: 0, human: false, obstacle: false, distance: 30, model: 'simple', delay: .6, onFinish: s => {
    const fb = $('afb'), ok = w.apk >= 5.8 - 1e-9; fb.className = 'fb ' + (ok ? 'good' : 'bad');
    fb.innerHTML = `<b>APK-remtest (droog): ${fmt(w.apk, 1)} m/s²</b> — ${ok ? 'goedgekeurd (minstens 5,8 m/s²).' : 'afgekeurd: minder dan 5,8 m/s².'}<br>Remweg op ${w.weg} bij 50 km/h: <b>${fmt(s.braking)} m</b> (vertraging ${fmt(w.a, 1)} m/s²). Op droog asfalt met alles in orde is dat ${fmt((50 / 3.6) ** 2 / 16)} m.`;
    feedback('De auto staat stil. Kijk links naar de uitslag.', 'goed'); }};
  cancel(); lastResult = null; $('results').hidden = true;
  run = {c, t: 0, last: A().now(), delay: .6, signalT: null, signalX: null, r: 0, paused: false}; lock(true); $('phase').textContent = 'Remtest'; raf = A().frame(frame);
}

/* --- botsing --- */
function botsWaarden() {
  const v = Number($('bv').value) / 3.6, k = $('bkreukel').checked ? .6 : .1, gordel = $('bgordel').checked, bag = $('bairbag').checked;
  let s, uitleg;
  if (gordel) { s = k + .2 + (bag ? .15 : 0); uitleg = 'De gordel houdt je vast: je remt samen met de auto af, over de kreukelzone plus de rek van de gordel' + (bag ? ' en de airbag.' : '.'); }
  else if (bag) { s = .25; uitleg = 'Zonder gordel schiet je naar voren. Pas als de auto al stilstaat, vang de airbag je op: je remt alleen af over de dikte van de airbag.'; }
  else { s = .04; uitleg = 'Zonder gordel en airbag schiet je naar voren en klap je tegen het stuur. Je remt af over maar een paar centimeter.'; }
  const a = v * v / (2 * s), F = 75 * a;
  return {v, k, gordel, bag, s, a, F, uitleg};
}
function botsTeken(t, B) {
  zet3D(false);
  laatsteBeeld = () => botsTeken(t, B);
  // t in seconden echte tijd; auto rijdt met v tot de muur, kreukelt over k meter
  // Alleen de beeldschaal: zo is de kooi ook bij 80 km/h al vóór contact geheel zichtbaar.
  const px = 68, muur = 690, tc = .25;                     // botsing na 0,25 s
  const voorX = tc * B.v;                                    // afstand tot de muur bij start (m)
  const ac = B.v * B.v / (2 * B.k), tk = B.v / ac;            // remtijd auto
  let xa, va;
  if (t < tc) { xa = B.v * t; va = B.v; } else { const u = Math.min(t - tc, tk); xa = voorX + B.v * u - .5 * ac * u * u; va = Math.max(0, B.v - ac * u); }
  const deuk = Math.max(0, xa - voorX);                      // hoeveel de voorkant is ingedeukt (m)
  // inzittende: beweegt mee tot hij gaat afremmen
  let xp;
  if (B.gordel) { const ad = B.a, td = B.v / ad, u = Math.min(Math.max(0, t - tc), td); xp = t < tc ? B.v * t : voorX + B.v * u - .5 * ad * u * u; }
  else { const vrij = .5 + B.k, tVrij = tc + vrij / B.v; if (t < tVrij) xp = B.v * t; else { const ad = B.a, u = Math.min(t - tVrij, B.v / ad); xp = B.v * tVrij + B.v * u - .5 * ad * u * u; } }
  const rel = (xp - xa) * px;                                 // naar voren schuiven t.o.v. de auto
  const decor = crashdecor();
  let s = decor || `<rect x="0" y="0" width="800" height="300" fill="#eef3f8"/><rect x="0" y="236" width="800" height="64" fill="#9aa3ad"/>`;
  const muurSvg = decor ? crashmuur(muur) : `<rect x="${muur}" y="60" width="60" height="176" fill="#b9a47e" stroke="#7a5a12" stroke-width="2"/>` + Array.from({length: 7}, (_, i) => `<path d="M${muur} ${80 + i * 24} H${muur + 60}" stroke="#7a5a12"/>`).join('');
  const lang = 300, autoX = muur - lang + (xa - voorX) * px, voorkant = Math.min(autoX + lang, muur);   // na het raken blijft de voorkant bij de muur: de rest deukt in
  // de auto uit gedeeld/voertuigen.js, groot getekend; wat voorbij de ingedeukte voorkant valt, wordt weggeknipt
  const sc = lang / 184, cx = autoX + lang / 2;
  s += `<defs><clipPath id="vl-deuk"><path d="M0 0 H${voorkant} ${deuk > .005 ? `l-14 120 l10 18 l-12 16 l10 18 l-8 20` : ''} V300 H0 Z"/></clipPath></defs>`;
  const autoBeeld = decor ? crashkooi(autoX, 236-150, lang, 150, xa * px) :
    teken('auto', {x: cx, y: 236, schaal: sc, wiel: xa / .32, remlicht: va < B.v && va > 0});
  s += `<g clip-path="url(#vl-deuk)">${autoBeeld}</g>${decor ? crashfiguren({x:autoX, rel, gordel:B.gordel, bag:B.bag, bots:t-tc, deuk, muur}) : '' }`;
  if (deuk > .005) s += `<path d="M${voorkant} ${236 - 75 * sc} l-14 ${40 * sc} l10 ${12 * sc} l-12 ${10 * sc} l10 ${12 * sc}" stroke="#1d2433" stroke-width="2.5" fill="none"/><text x="${voorkant - 150}" y="${236 - 82 * sc}" style="font-size:13px;font-weight:700;fill:#b3261e">kreukelzone: ${fmt(deuk * 100, 0)} cm</text>`;
  // Schematische terugval, eveneens volledig geanimeerd.
  if (!decor) {
  // stoel, stuur, airbag
  s += `<path d="M${autoX + 112} 205 V160 L${autoX + 120} 128" stroke="#3a3f47" stroke-width="10" stroke-linecap="round" fill="none"/><line x1="${autoX + 196}" y1="170" x2="${autoX + 182}" y2="142" stroke="#3a3f47" stroke-width="5"/><circle cx="${autoX + 183}" cy="142" r="9" fill="none" stroke="#3a3f47" stroke-width="4"/>`;
  const opgeblazen = B.bag && t > tc + .015; if (opgeblazen) s += `<ellipse cx="${autoX + 180}" cy="140" rx="${Math.min(22, (t - tc) * 900)}" ry="${Math.min(28, (t - tc) * 1100)}" fill="#f4f7fa" stroke="#9aa6b6" stroke-width="2"/>`;
  // inzittende (pop)
  const px0 = autoX + 130 + Math.min(rel, 70);
  s += `<g><circle cx="${px0 + 8}" cy="${118}" r="12" fill="#f2c230" stroke="#1d2433" stroke-width="2"/><path d="M${px0} 132 L${px0 - 6} 178 L${px0 + 30} 182 L${px0 + 50} 200" stroke="#f2c230" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M${px0 + 2} 140 L${px0 + 32} 152" stroke="#f2c230" stroke-width="8" stroke-linecap="round"/><circle cx="${px0 + 8}" cy="118" r="5" fill="none" stroke="#1d2433" stroke-width="1.5"/><path d="M${px0 + 2} 112 h12 M${px0 + 8} 106 v24" stroke="#1d2433" stroke-width="1"/></g>`;
  if (B.gordel) s += `<path d="M${autoX + 116} 142 L${px0 + 12} 176" stroke="#1d2433" stroke-width="4"/>`;
  s += '</g>';
  }
  s += `${muurSvg}<text x="20" y="30" style="font-size:16px;font-weight:700;fill:#1d2433">Botsproef · ${fmt(B.v * 3.6, 0)} km/h · slow motion (1/20)</text><text x="20" y="52" style="font-size:14px;fill:#1d2433">${B.k > .3 ? 'met kreukelzone' : 'stijve auto'} · ${B.gordel ? 'gordel om' : 'zonder gordel'} · ${B.bag ? 'airbag' : 'geen airbag'}</text>`;
  $('scene').innerHTML = voertuigDefs() + s; $('liveSpeed').textContent = fmt(va * 3.6, 0);
}
function botsStart() {
  const B = botsWaarden(); $('phase').textContent = 'Botsproef'; $('signal').className = 'signal'; $('signal').textContent = 'Slow motion: 1 seconde duurt hier 20 seconden';
  animStart({soort: 'bots', T: .25 + Math.max(.5 + B.k, 1.2) / B.v + .15, tempo: 1 / 20, teken: t => botsTeken(t, B), klaar: () => botsUitslag(B)});
}
function botsUitslag(B) {
  const ref = 75 * (50 / 3.6) ** 2 / (2 * (.6 + .35)), max = 75 * (80 / 3.6) ** 2 / (2 * .04);
  const balk = (lab, w, kl, txt) => `<div class="balk"><span>${lab}</span><div class="b"><span style="width:${Math.max(1, Math.min(100, w))}%;background:${kl}"></span></div><b>${txt}</b></div>`;
  $('bres').innerHTML = `<div class="fb ${B.F < 30000 ? 'good' : 'bad'}"><b>Kracht op de inzittende: ${fmt(B.F / 1000, 0)} kN</b> (vertraging ${fmt(B.a, 0)} m/s², ongeveer ${fmt(B.a / 9.8, 0)} keer zo groot als g). ${B.uitleg}</div>` +
    balk('afremafstand', B.s / 1.2 * 100, '#1d4fd8', fmt(B.s, 2) + ' m') + balk('kracht', Math.log10(B.F / 1000 + 1) / Math.log10(max / 1000 + 1) * 100, '#b3261e', fmt(B.F / 1000, 0) + ' kN') +
    `<p class="small">F = m · a met a = v² / (2s). Een langere afremafstand geeft een kleinere vertraging en dus een kleinere kracht. Ter vergelijking: met kreukelzone, gordel en airbag bij 50 km/h is het ongeveer ${fmt(ref / 1000, 0)} kN.</p>`;
}

/* --- hoofdsteun: van achteren aangereden --- */
const STEUN = {
  goed: {hoek: 9, naam: 'goed afgesteld', oordeel: 'Je nek buigt bijna niet.', uitleg: 'De hoofdsteun zit vlak achter je hoofd. Hij neemt je hoofd meteen mee naar voren.'},
  laag: {hoek: 48, naam: 'te laag', oordeel: 'Je nek buigt ver naar achteren.', uitleg: 'De hoofdsteun duwt tegen je nek en niet tegen je hoofd. Je hoofd kantelt eroverheen.'},
  geen: {hoek: 78, naam: 'geen hoofdsteun', oordeel: 'Je nek buigt heel ver naar achteren.', uitleg: 'Niets neemt je hoofd mee. Alleen je nek trekt het hoofd naar voren.'}
};
const NEK = .2, TBOTS = .1;                                   // lengte van de nek (m) en duur van de botsing (s)
function steunStand(t, dv, soort) {                           // t = tijd na de klap in s
  const a = dv / TBOTS, u = Math.max(0, t), auto = u < TBOTS ? .5 * a * u * u : .5 * a * TBOTS * TBOTS + dv * (u - TBOTS), v = Math.min(dv, a * u), max = STEUN[soort].hoek * Math.PI / 180;
  const achter = Math.min(auto, NEK * Math.sin(max)), tMax = u < TBOTS ? Infinity : TBOTS + .12;
  return {auto, v, a, hoek: Math.asin(achter / NEK) * (u > tMax ? Math.max(0, 1 - (u - tMax) / .12) : 1)};
}
function steunTeken(t) {
  zet3D(false); laatsteBeeld = () => steunTeken(t);
  const soort = $('hsteun').value, dv = Number($('hv').value) / 3.6, S = steunStand(t - .06, dv, soort), px = 230, x0 = 262, x = x0 + S.auto * px, ink = '#1d2433', grond = 262;
  const voorraak = Math.min(0, (t - .06) * (dv * 2)) * px, geel = '#ed912b', lijn = `stroke="${ink}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;
  let s = `<rect width="800" height="300" fill="#eef3f8"/><rect y="${grond}" width="800" height="38" fill="#9aa3ad"/>`;
  // auto erachter: raakt de bumper en duwt mee
  const bx = x - 196 + voorraak;
  s += `<g transform="translate(${bx} 0)"><path d="M-230 ${grond - 22} V150 Q-150 146 -96 152 Q-20 160 -6 182 V${grond - 22} Z" fill="#1d4fd8" ${lijn}/><circle cx="-62" cy="${grond - 20}" r="27" fill="${ink}"/><circle cx="-62" cy="${grond - 20}" r="13" fill="#cbd5e1"/><rect x="-16" y="184" width="10" height="16" rx="3" fill="#fde68a" ${lijn}/></g>`;
  // jouw auto: achterkant, vloer en dak
  s += `<g transform="translate(${x} 0)"><path d="M-192 ${grond - 22} V176 Q-186 160 -160 156 L-110 152 L-58 62 Q-50 50 -34 50 H150 Q172 50 186 66 L236 152 L330 172 Q344 176 344 192 V${grond - 22} Z" fill="#fff" ${lijn}/><path d="M-96 150 L-50 68 H146 L214 150 Z" fill="#e0edf8" ${lijn}/><path d="M-192 ${grond - 34} H344 V${grond - 22} H-192 Z" fill="#c2410c" ${lijn}/><circle cx="-118" cy="${grond - 20}" r="27" fill="${ink}"/><circle cx="-118" cy="${grond - 20}" r="13" fill="#cbd5e1"/><circle cx="268" cy="${grond - 20}" r="27" fill="${ink}"/><circle cx="268" cy="${grond - 20}" r="13" fill="#cbd5e1"/>
    <path d="M-4 216 H66 V200 H18 L-14 118 H-34 L-8 208 Z" fill="#5a626b" ${lijn}/>`;
  if (soort !== 'geen') { const hy = soort === 'goed' ? 74 : 104; s += `<path d="M-26 122 L-29 ${hy + 24}" stroke="${ink}" stroke-width="5"/><rect x="-42" y="${hy}" width="20" height="34" rx="8" fill="#5a626b" ${lijn}/>`; }
  // pop: romp vast aan de stoel, hoofd draait om de nek
  s += `<path d="M14 196 H62 L88 226" fill="none" stroke="${ink}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 196 H62 L88 226" fill="none" stroke="${geel}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/><path d="M-14 128 Q4 118 16 130 L30 196 Q12 208 4 200 Z" fill="${geel}" ${lijn}/><path d="M8 140 L30 166 L58 160" fill="none" stroke="${ink}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 140 L30 166 L58 160" fill="none" stroke="${geel}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="rotate(${(-S.hoek * 180 / Math.PI).toFixed(1)} 2 124)" data-hoek="${Math.round(S.hoek * 180 / Math.PI)}"><path d="M2 126 V104" stroke="${ink}" stroke-width="11" stroke-linecap="round"/><path d="M2 126 V104" stroke="${geel}" stroke-width="7" stroke-linecap="round"/><ellipse cx="3" cy="88" rx="17" ry="20" fill="${geel}" ${lijn}/><path d="M19 84 l7 6 l-6 3" fill="${geel}" ${lijn}/><circle cx="11" cy="83" r="2.6" fill="${ink}"/></g></g>`;
  if (t >= .06) s += `<path d="M${Math.min(700, x + 90)} 36 h52" stroke="#b3261e" stroke-width="6"/><path d="M${Math.min(752, x + 142)} 25 l18 11 l-18 11z" fill="#b3261e"/>`;
  $('scene').innerHTML = s; $('liveSpeed').textContent = fmt(S.v * 3.6, 0);
}
function steunStart() {
  $('phase').textContent = 'Botsproef'; $('signal').className = 'signal'; $('signal').textContent = 'Slow motion: 1 seconde duurt hier 20 seconden'; $('hres').innerHTML = '';
  const dv = Number($('hv').value) / 3.6, T = .06 + Math.min(.34, TBOTS + 1.15 / dv);
  animStart({soort: 'steun', T, tempo: 1 / 20, teken: steunTeken, klaar: () => { const q = STEUN[$('hsteun').value]; $('hres').innerHTML = `<div class="fb ${$('hsteun').value === 'goed' ? 'good' : 'bad'}"><b>${q.oordeel}</b> ${q.uitleg}</div><p class="small">De auto kreeg in 0,1 s een snelheid van ${$('hv').value} km/h. Dat is een versnelling van ${fmt(dv / TBOTS, 0)} m/s². Je hoofd wil op zijn plaats blijven. Dat heet <b>traagheid</b>.</p>`; }});
}

/* --- veilige snelheid --- */
const WEER = {helder: {a: 7, zicht: 120, mist: 0, tekst: 'droog en helder'}, regen: {a: 5, zicht: 80, mist: .18, tekst: 'regen'}, mist: {a: 6, zicht: 40, mist: .55, tekst: 'mist'}, ijzel: {a: 1.5, zicht: 100, mist: .05, tekst: 'ijzel'}};
function veiligDecor() {
  const id = $('vweer').value;
  return {wegdek: id === 'regen' ? 'nat' : id === 'ijzel' ? 'ijzel' : 'droog',
    mist: WEER[id].mist, school: $('vverkeer').value === 'school'};
}
function veiligStart() {
  const weg = Number($('vweg').value), w = WEER[$('vweer').value], vk = $('vverkeer').value, v = Number($('vv').value), r = vk === 'rustig' ? 1 : 1;
  let zicht = w.zicht; if (vk === 'school') zicht = Math.min(zicht, 20); if (vk === 'druk') zicht = Math.min(zicht, 35);
  extra = veiligDecor();
  preset({vehicle: 'car', speed: v, reaction: r, decel: w.a, obstacle: true, distance: zicht}); zetDeel('veilig', true);
  const stop = physics.summary(v / 3.6, w.a, r).total;
  const c = config(); c.mist = w.mist; c.onFinish = s => {
    const teHard = v > weg, ok = stop <= zicht && !teHard, fb = $('vfb'); fb.className = 'fb ' + (ok ? 'good' : 'bad');
    fb.innerHTML = `${ok ? '<b>Veilig.</b>' : '<b>Niet veilig.</b>'} Je stopafstand is ${fmt(stop)} m (reactie 1 s, remvertraging ${fmt(w.a, 1)} m/s²). Je kunt ${vk === 'rustig' ? '' : 'door het verkeer '}ongeveer ${zicht} m vooruit zien.${teHard ? ` Je rijdt ook harder dan de ${weg} km/h die hier mag.` : ''} ${!ok ? 'Kies een lagere snelheid.' : ''}`;
    feedback(s.blocked ? 'Je kon niet op tijd stoppen.' : 'Je staat stil vóór het obstakel.', s.blocked ? 'fout' : 'goed'); };
  cancel(); lastResult = null; $('results').hidden = true;
  run = {c, t: 0, last: A().now(), delay: 1.2, signalT: null, signalX: null, r, paused: false}; lock(true); $('phase').textContent = 'Je rijdt…'; raf = A().frame(frame);
}

/* =====================================================================
   TABBLADEN EN ONDERDELEN
   ===================================================================== */
let TAB = 'vrij', deel = 'remmen';
const DELEN = ['remmen', 'twee', 'apk', 'botsing', 'hoofdsteun', 'veilig'];
function zetDeel(d, stil) {
  deel = d; $('deel').value = d; animStop();
  document.querySelectorAll('.vrijdeel').forEach(el => el.hidden = !el.id.startsWith('deel-' + d));
  const rit = d === 'remmen' || d === 'veilig';
  $('brake').hidden = !(d === 'remmen'); $('start').textContent = {remmen: '▶ Start rit', twee: '▶ Rijd en meet', apk: '▶ Remtest', botsing: '▶ Botsproef', hoofdsteun: '▶ Botsproef', veilig: '▶ Rijd'}[d];
  if (!rit) { cancel(); $('results').hidden = true; }
  if (stil) return;
  extra = {};
  if (d === 'remmen') { reset(); caption('Reageren en remmen', 'Rem zodra STOP verschijnt. Kijk daarna naar de reactieafstand en de remweg.'); }
  if (d === 'twee') { tweeLabels(); $('phase').textContent = 'Afstand houden'; $('signal').className = 'signal'; $('signal').textContent = 'Stel snelheid en afstand in en kies Rijd en meet'; caption('De tweesecondenregel', 'De klok loopt van de blauwe auto bij de paal tot jouw auto bij de paal.'); }
  if (d === 'apk') { apkVoorbeeld(); $('phase').textContent = 'Remtest'; $('signal').className = 'signal'; $('signal').textContent = 'Kies de toestand en het wegdek'; caption('Remtest en wegdek', 'APK-eis: remvertraging minstens 5,8 m/s².'); }
  if (d === 'botsing') { botsTeken(0, botsWaarden()); $('phase').textContent = 'Botsproef'; $('signal').className = 'signal'; $('signal').textContent = 'Kies de veiligheidsmiddelen en start'; caption('Kreukelzone, gordel en airbag', 'Hoe langer de afremafstand, hoe kleiner de kracht.'); }
  if (d === 'hoofdsteun') { steunTeken(0); $('hres').innerHTML = ''; $('phase').textContent = 'Van achteren aangereden'; $('signal').className = 'signal'; $('signal').textContent = 'Kies een hoofdsteun en start'; caption('De hoofdsteun', 'De stoel duwt je lijf naar voren. Wie duwt je hoofd?'); }
  if (d === 'veilig') { $('ovv').textContent = $('vv').value + ' km/h'; extra = veiligDecor(); draw(0, $('vv').value / 3.6, null, {vehicle: 'car', mist: extra.mist}); $('phase').textContent = 'Veilige snelheid'; $('signal').className = 'signal'; $('signal').textContent = 'Kies je snelheid en rijd'; caption('Een veilige snelheid', 'Kun je stoppen binnen de afstand die je kunt overzien?'); }
  const uitleg = {twee: 'Stel je snelheid en de afstand tot je voorligger in. Kies daarna Rijd en meet.', apk: 'Kies de remmen, de banden en het wegdek. Kies daarna Remtest.', botsing: 'Kies of de auto een kreukelzone heeft en of de inzittende een gordel en een airbag heeft. Kies daarna Botsproef.', hoofdsteun: 'Kies hoe de hoofdsteun staat. Kies daarna Botsproef en let op de nek.', veilig: 'Kies de weg, de omstandigheden, het verkeer en je snelheid. Kies daarna Rijd.'};
  if (uitleg[d]) feedback(uitleg[d]);
}
function caption(f, t) { $('caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => kiesTab(b.dataset.tab));
function kiesTab(t) {
  if (run || replaying) cancel('De rit is onderbroken door het wisselen van tabblad.'); animStop(); clearTimeout(speelAlles);
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  $('vrij').hidden = t !== 'vrij'; $('dyn').hidden = t === 'vrij'; render();
}
function render() {
  document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q); $('score').hidden = !(TAB === 'oefen' && Q);
  if (TAB === 'vrij') { zetDeel(deel); return; }
  if (TAB === 'oefen') renderOefen(); else renderUitleg();
}
$('deel').onchange = e => zetDeel(e.target.value);
$('dvor').onclick = () => zetDeel(DELEN[(DELEN.indexOf(deel) + DELEN.length - 1) % DELEN.length]); $('dvol').onclick = () => zetDeel(DELEN[(DELEN.indexOf(deel) + 1) % DELEN.length]);
['tv', 'td'].forEach(id => $(id).oninput = tweeLabels);
['bv', 'bkreukel', 'bgordel', 'bairbag'].forEach(id => $(id).oninput = $(id).onchange = () => { $('obv').textContent = $('bv').value + ' km/h'; if (!anim) botsTeken(0, botsWaarden()); $('bres').innerHTML = ''; });
['aremmen', 'abanden', 'aweg'].forEach(id => $(id).onchange = () => { $('afb').className = 'fb'; $('afb').textContent = ''; if (!run && deel === 'apk') apkVoorbeeld(); });
['vweg', 'vweer', 'vverkeer', 'vv'].forEach(id => $(id).oninput = $(id).onchange = () => { $('ovv').textContent = $('vv').value + ' km/h'; $('vfb').className = 'fb'; $('vfb').textContent = ''; if (!run) { extra = veiligDecor(); draw(0, $('vv').value / 3.6, null, {vehicle: 'car', mist: extra.mist}); } });
$('vgo').onclick = veiligStart; $('tgo').onclick = tweeStart; $('ago').onclick = apkStart; $('bgo').onclick = botsStart; $('hgo').onclick = steunStart;
['hsteun', 'hv'].forEach(id => $(id).oninput = $(id).onchange = () => { $('ohv').textContent = $('hv').value + ' km/h'; $('hres').innerHTML = ''; if (deel === 'hoofdsteun') { animStop(); steunTeken(0); } });

/* =====================================================================
   OEFENEN – leerpad + de zeven onderzoeken
   ===================================================================== */
const LEVELS_TL = [
  {id: 1, title: 'Reactieafstand', ex: 's = v · t', desc: 'Hoe ver rijd je door voordat je remt?'},
  {id: 2, title: 'Remweg', ex: 'v_gem = v_b / 2', desc: 'Afstand tijdens het remmen, in stappen.'},
  {id: 3, title: 'Stopafstand', ex: 'reactieafstand + remweg', desc: 'Van zien tot stilstaan.'},
  {id: 4, title: 'Wat verandert de stopafstand?', ex: 'alcohol · nat wegdek · snelheid', desc: 'Reactietijd en remweg hangen van veel af.'},
  {id: 5, title: 'Afstand houden', ex: 'twee seconden', desc: 'De tweesecondenregel toepassen.'},
  {id: 6, title: 'Veilig op de weg', ex: 'veilige snelheid · APK', desc: 'Snelheid kiezen, remtest en banden.'},
  {id: 7, title: 'Botsen', ex: 'kreukelzone · gordel · airbag', desc: 'Langere afremafstand, kleinere kracht.'},
  {id: 8, title: 'Alles door elkaar', ex: 'kies zelf de aanpak', desc: 'Opgaven uit alle onderdelen.'},
];
/* vwo 3: extra onderdelen (eigen opgaven) */
const LEVELS_VWO = [
  {id: 11, title: 'Botsingstijd', ex: 'F = m · Δv / Δt', desc: 'Vwo 3: kracht bij een botsing, kreukelzone, airbag en vangnet.'},
  {id: 12, title: 'Helm en druk', ex: 'p = F / A', desc: 'Vwo 3: een helm verlengt de remtijd én vergroot het oppervlak.'},
  {id: 13, title: 'Remweg met v²', ex: 'remweg = v² / (2a)', desc: 'Vwo 3: remweg in één stap en terugrekenen.'},
];
let VWO = false, LEVELS = LEVELS_TL.slice();
const nrVan = id => LEVELS.findIndex(l => l.id === id) + 1;
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem('verkeerslab-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem('verkeerslab-' + k, JSON.stringify(v)); } catch (e) {} };
let PROG = lees('voortgang', {}), R = null, Q = null;
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), kies = l => l[Math.floor(Math.random() * l.length)];
const SUB = t => String(t).replace(/v_(gem|e|b)/g, 'v<sub>$1</sub>');
const num = (l, a, unit, hint, uitleg, tol) => ({l, a, unit, hint, uitleg, tol}), mc = (l, opts, a, hint, uitleg) => ({l, opts, a, hint, uitleg});
const KMH = [18, 36, 54, 72, 90, 108];
const MAAK = {
  1() { const k = kies(KMH), v = k / 3.6, r = kies([.8, 1, 1.2, 1.5, 2]);
    return {ask: `Een automobilist rijdt ${k} km/h. Zijn reactietijd is ${G(r)} s.`, big: 'Bereken de reactieafstand.', t: `${G(v)} × ${G(r)} = ${G(v * r)} m`, beeld: {speed: k},
      stappen: [num('Snelheid in m/s', v, 'm/s', 'Deel door 3,6.', `${k} / 3,6 = ${G(v)} m/s.`, .01), num('Reactieafstand in m', v * r, 'm', 'Tijdens het reageren rijd je met constante snelheid: s = v · t.', `s = ${G(v)} × ${G(r)} = ${G(v * r)} m.`, .05)]}; },
  2() { const k = kies([36, 54, 72, 90]), v = k / 3.6, a = kies([4, 5, 8]), t = v / a;
    return {ask: `Een auto rijdt ${k} km/h en remt met een vertraging van ${a} m/s² tot stilstand.`, big: 'Bereken de remweg.', t: `remweg = ${G(v / 2)} × ${G(t)} = ${G(v * t / 2)} m`, beeld: {speed: k},
      stappen: [num('Snelheid in m/s', v, 'm/s', 'Deel door 3,6.', `${k} / 3,6 = ${G(v)} m/s.`, .01), num('Remtijd in s', t, 's', 't = Δv / a: de hele snelheid moet eraf.', `t = ${G(v)} / ${a} = ${G(t)} s.`, .02), num('v_gem in m/s', v / 2, 'm/s', 'v_gem = (v_b + 0) / 2.', `v_gem = ${G(v / 2)} m/s.`, .01), num('Remweg in m', v * t / 2, 'm', 'remweg = v_gem · t.', `s = ${G(v / 2)} × ${G(t)} = ${G(v * t / 2)} m.`, .1)]}; },
  3() { const k = kies([36, 54, 72]), v = k / 3.6, r = kies([1, 1.5]), a = kies([5, 8]), sr = v * r, sb = v * v / (2 * a);
    return {ask: `Een automobilist rijdt ${k} km/h. Reactietijd ${G(r)} s, remvertraging ${a} m/s².`, big: 'Bereken de stopafstand.', t: `${G(sr)} + ${G(sb)} = ${G(sr + sb)} m`, beeld: {speed: k},
      stappen: [num('Reactieafstand in m', sr, 'm', 's = v · t met v in m/s.', `${G(v)} × ${G(r)} = ${G(sr)} m.`, .1), num('Remweg in m', sb, 'm', 'Remtijd t = v / a, v_gem = v / 2, remweg = v_gem · t.', `t = ${G(v / a)} s, remweg = ${G(v / 2)} × ${G(v / a)} = ${G(sb)} m.`, .15), num('Stopafstand in m', sr + sb, 'm', 'Tel reactieafstand en remweg op.', `${G(sr)} + ${G(sb)} = ${G(sr + sb)} m.`, .2)]}; },
  4() { const q = kies([
      ['Een bestuurder heeft alcohol gedronken. Wat wordt groter?', ['de reactieafstand', 'de remweg', 'de vertraging'], 'de reactieafstand', 'Alcohol werkt op je hersenen.', 'Alcohol maakt je reactietijd langer. Je rijdt dan verder door voordat je remt: de reactieafstand wordt groter.'],
      ['Het wegdek is nat. Wat wordt groter?', ['de remweg', 'de reactieafstand', 'de reactietijd'], 'de remweg', 'Wat doet een nat wegdek met de grip van je banden?', 'Op een nat wegdek is de remvertraging kleiner. De remweg wordt langer.'],
      ['Je rijdt twee keer zo snel. Hoeveel keer zo lang wordt de remweg?', ['2 keer', '4 keer', '8 keer'], '4 keer', 'De remtijd én de gemiddelde snelheid worden allebei 2 keer zo groot.', 'Remweg = v_gem · t. Beide worden 2 keer zo groot, dus de remweg 2 × 2 = 4 keer.'],
      ['Je rijdt twee keer zo snel. Hoeveel keer zo lang wordt de reactieafstand?', ['2 keer', '4 keer', 'gelijk'], '2 keer', 'Tijdens het reageren rijd je met constante snelheid.', 'Reactieafstand = v · t_reactie. Twee keer zo snel: twee keer zo ver.'],
      ['Een bestuurder belt tijdens het rijden. Wat gebeurt er?', ['Zijn reactietijd wordt langer.', 'Zijn remweg wordt korter.', 'Er verandert niets.'], 'Zijn reactietijd wordt langer.', 'Waar is zijn aandacht?', 'Door afleiding reageert hij later. De reactieafstand en dus de stopafstand worden groter.'],
      ['Een auto heeft gladde banden. Wat wordt groter?', ['de remweg', 'de reactieafstand', 'de reactietijd'], 'de remweg', 'Banden zorgen voor grip.', 'Met weinig profiel is er minder grip. De auto remt minder hard af: de remweg wordt langer.']]);
    return {ask: q[0], big: 'Kies het goede antwoord.', t: q[3], beeld: {speed: 50}, stappen: [mc('Kies.', q[1], q[2], q[3], q[4])]}; },
  5() { const k = kies([50, 80, 100, 120]), v = k / 3.6;
    if (Math.random() < .5) return {ask: `Je rijdt ${k} km/h. Je houdt je aan de tweesecondenregel.`, big: 'Hoeveel meter afstand houd je minstens?', t: `${G(v)} × 2 = ${G(2 * v)} m`, beeld: {speed: k},
      stappen: [num('Snelheid in m/s', v, 'm/s', 'Deel door 3,6.', `${k} / 3,6 = ${G(v)} m/s.`, .01), num('Afstand in m', 2 * v, 'm', 'In 2 s rijd je s = v · 2.', `${G(v)} × 2 = ${G(2 * v)} m.`, .3)]};
    const d = kies([20, 30, 40, 60]), gat = d / v;
    return {ask: `Je rijdt ${k} km/h. Je voorligger rijdt ${d} m voor je.`, big: 'Houd je je aan de tweesecondenregel?', t: `${G(gat, 1)} s ${gat >= 2 ? '≥' : '<'} 2 s`, beeld: {speed: k},
      stappen: [num('Tijd tussen jullie in s', gat, 's', 't = s / v met v in m/s.', `${G(v)} m/s → t = ${d} / ${G(v)} = ${G(gat)} s.`, .05), mc('Genoeg afstand?', ['ja', 'nee'], gat >= 2 ? 'ja' : 'nee', 'Is het minstens 2 s?', gat >= 2 ? 'Ja: minstens twee seconden.' : 'Nee: minder dan twee seconden. Laat je terugzakken.')]}; },
  6() { const q = kies([
      ['Welke drie dingen bepalen een veilige snelheid?', ['het soort weg, het andere verkeer en de omstandigheden', 'alleen het maximum op het bord', 'de kleur van de auto, de muziek en het weer'], 0, 'Denk aan wat je om je heen ziet.', 'Een veilige snelheid hangt af van het soort weg, het overige verkeer en bijzondere omstandigheden zoals mist of gladheid.'],
      ['Bij de APK meet de garage een remvertraging van 4,9 m/s². Wordt de auto goedgekeurd?', ['nee, het moet minstens 5,8 m/s² zijn', 'ja, alles boven 4 m/s² is goed', 'ja, de remvertraging telt niet mee'], 0, 'De eis voor moderne auto’s is 5,8 m/s².', 'De remvertraging moet minstens 5,8 m/s² zijn. 4,9 is te weinig: afgekeurd.'],
      ['Waarom controleert de APK het profiel van de banden?', ['voor grip op de weg, zodat de auto goed kan remmen', 'omdat dikke banden zuiniger zijn', 'om de snelheid te beperken'], 0, 'Wat doen banden bij het remmen?', 'Banden met genoeg profiel houden grip, ook op een nat wegdek. Zo blijft de remweg kort.'],
      ['Het is mistig. Je kunt 40 m vooruit kijken. Wat doe je?', ['zo langzaam rijden dat je binnen 40 m kunt stoppen', 'gewoon het maximum aanhouden', 'harder rijden om sneller uit de mist te zijn'], 0, 'Vergelijk je stopafstand met wat je kunt zien.', 'Je stopafstand moet kleiner zijn dan de afstand die je kunt overzien. In mist rijd je dus langzamer.']]);
    return {ask: q[0], big: 'Kies het goede antwoord.', t: q[4], beeld: {speed: 50}, stappen: [mc('Kies.', q[1], q[1][q[2]], q[3], q[4])]}; },
  7() { const vorm = kies(['mc', 'mc', 'reken']);
    if (vorm === 'reken') { const k = kies([36, 54, 72]), v = k / 3.6, t = kies([.1, .05]), a = v / t, m = 75;
      return {ask: `Een auto rijdt ${k} km/h tegen een muur. De inzittende (${m} kg) wordt door de gordel in ${G(t)} s tot stilstand gebracht.`, big: 'Bereken de kracht op de inzittende.', t: `F = ${m} × ${G(a, 0)} = ${G(m * a / 1000, 1)} kN`, beeld: {speed: k},
        stappen: [num('Vertraging in m/s²', a, 'm/s²', 'a = Δv / t met v in m/s.', `${G(v)} / ${G(t)} = ${G(a, 1)} m/s².`, 1), num('Kracht in N', m * a, 'N', 'F = m · a.', `F = ${m} × ${G(a, 1)} = ${G(m * a, 0)} N.`, 30)]}; }
    const q = kies([
      ['Waarvoor dient de kreukelzone van een auto?', ['De voorkant vervormt en maakt de remweg bij de botsing langer, zodat de krachten kleiner worden.', 'De auto wordt lichter.', 'De kreukelzone beschermt de motor.'], 0, 'Wat gebeurt er met de afremafstand?', 'De kreukelzone vervormt. Daardoor duurt het afremmen langer en over een grotere afstand: de vertraging en de kracht worden kleiner.'],
      ['Waarom mag de kooiconstructie juist níet vervormen?', ['Hij vormt een beschermende schil om de inzittenden heen.', 'Dan wordt de auto sneller.', 'Dan is de auto goedkoper.'], 0, 'Waar zitten de inzittenden?', 'De kooi is het stevige deel rond de inzittenden. Hij moet heel blijven, zodat er ruimte overblijft.'],
      ['Wat doet een veiligheidsgordel bij een botsing?', ['Hij houdt je tegen, zodat je samen met de auto zo geleidelijk mogelijk afremt.', 'Hij laat je sneller uitstappen.', 'Hij maakt de kreukelzone groter.'], 0, 'Wat gebeurt er zonder gordel?', 'Zonder gordel schiet je naar voren en klap je tegen het stuur. Met gordel rem je samen met de auto af en worden de krachten over je lichaam verdeeld.'],
      ['Wat doet een hoofdsteun?', ['Hij neemt je hoofd mee als je van achteren wordt aangereden.', 'Hij houdt je tegen als je van voren botst.', 'Hij maakt de kreukelzone groter.'], 0, 'Welke kant beweegt je lijf op als er een auto achterop rijdt?', 'De stoel duwt je lijf naar voren. De hoofdsteun duwt je hoofd mee. Daardoor buigt je nek niet ver naar achteren.'],
      ['Je wordt van achteren aangereden. Waarom blijft je hoofd eerst achter?', ['Je hoofd wil op zijn plaats blijven: dat is traagheid.', 'De klap duwt je hoofd naar achteren.', 'De gordel trekt je hoofd naar achteren.'], 0, 'Is er meteen iets dat je hoofd naar voren duwt?', 'De stoel duwt alleen je lijf naar voren. Je hoofd heeft massa en is traag. Het komt pas mee als de nek of de hoofdsteun het meeneemt.'],
      ['Hoe stel je een hoofdsteun goed af?', ['Op de hoogte van je hoofd, zo dicht mogelijk erachter.', 'Op de hoogte van je nek, zo laag mogelijk.', 'Zo ver mogelijk van je hoofd.'], 0, 'De steun moet je hoofd meenemen en niet je nek.', 'De hoofdsteun moet achter je hoofd zitten en er dichtbij. Zit hij te laag, dan kantelt je hoofd eroverheen.'],
      ['Waarom is een airbag zacht?', ['Je hoofd remt dan af over een grotere afstand: de kracht wordt kleiner.', 'Zodat hij sneller opblaast.', 'Zodat hij niet kapot gaat.'], 0, 'Vergelijk met tegen het harde stuur klappen.', 'In de airbag rem je af over een paar decimeter in plaats van een paar centimeter. De vertraging en de kracht worden veel kleiner.']]);
    return {ask: q[0], big: 'Kies het goede antwoord.', t: q[4].split('.')[0], beeld: {speed: 50}, stappen: [mc('Kies.', q[1], q[1][q[2]], q[3], q[4])]}; },
};
MAAK[8] = () => MAAK[rnd(1, 7)]();
MAAK[11] = () => {
  const vorm = kies(['paal', 'paal', 'persoon', 'kreukel', 'vangnet', 'mc']);
  if (vorm === 'paal') { const m = kies([900, 1000, 1200, 1500]), k = kies([36, 54, 72]), v = k / 3.6, dt = kies([.08, .1, .12, .15]), F = m * v / dt;
    return {ask: `Een auto van ${m} kg rijdt met ${k} km/h tegen een paal en staat na ${G(dt)} s stil.`, big: 'Bereken de gemiddelde kracht op de auto.', t: `F = ${m} × ${G(v)} / ${G(dt)} = ${G(F, 0)} N`, beeld: {speed: k},
      stappen: [num('Δv in m/s', v, 'm/s', 'De auto staat daarna stil: Δv is de hele snelheid. Deel km/h door 3,6.', `Δv = ${k} / 3,6 = ${G(v)} m/s.`, .01),
        num('F in N', F, 'N', 'F = m · Δv / Δt.', `F = ${m} × ${G(v)} / ${G(dt)} = ${G(F, 0)} N.`, Math.max(10, F * .01))]}; }
  if (vorm === 'persoon') { const m = kies([60, 70, 80]), v = kies([10, 15, 20]), dt = kies([.05, .1, .2]), F = m * v / dt;
    return {ask: `Een inzittende van ${m} kg remt bij een botsing af van ${v} m/s tot stilstand. Met gordel en airbag duurt dat ${G(dt)} s.`, big: 'Bereken de gemiddelde kracht op de inzittende.', t: `F = ${G(F, 0)} N`, beeld: {speed: Math.round(v * 3.6)},
      stappen: [num('F in N', F, 'N', 'F = m · Δv / Δt. Deel door de tijd, vermenigvuldig er niet mee.', `F = ${m} × ${v} / ${G(dt)} = ${G(F, 0)} N.`, Math.max(5, F * .01))]}; }
  if (vorm === 'kreukel') { const t1 = kies([.02, .03, .04]), f = kies([3, 4, 5]), t2 = t1 * f;
    return {ask: `Een auto zonder kreukelzone staat bij een botsing na ${G(t1)} s stil. Met kreukelzone duurt het afremmen ${G(t2)} s. Massa en snelheid zijn gelijk.`, big: 'Hoeveel keer zo klein wordt de kracht door de kreukelzone?', t: `${f} keer zo klein`, beeld: {speed: 50},
      stappen: [num('Factor', f, '×', 'm en Δv zijn gelijk. Dan is F omgekeerd evenredig met Δt.', `${G(t2)} / ${G(t1)} = ${f}. De kracht wordt ${f} keer zo klein.`, .05)]}; }
  if (vorm === 'vangnet') { const m = kies([55, 60, 65]), v = kies([10, 12, 14]), tn = kies([.6, .8, 1]), tv = .01, Fn = m * v / tn, Fv = m * v / tv;
    return {ask: `Een trapezeartiest (${m} kg) valt met ${v} m/s in een vangnet en staat na ${G(tn)} s stil. Op een harde vloer zou dat ${G(tv)} s duren.`, big: 'Bereken de kracht in het net en hoeveel keer zo groot die op de vloer zou zijn.', t: `${G(Fn, 0)} N; ${G(tn / tv, 0)} keer`, beeld: {speed: 40},
      stappen: [num('Kracht in het net in N', Fn, 'N', 'F = m · Δv / Δt.', `F = ${m} × ${v} / ${G(tn)} = ${G(Fn, 0)} N.`, Math.max(2, Fn * .01)),
        num('Hoeveel keer zo groot op de vloer?', tn / tv, '×', 'Zelfde m en Δv: de verhouding van de tijden.', `${G(tn)} / ${G(tv)} = ${G(tn / tv, 0)}. Op de vloer zou de kracht ${G(Fv, 0)} N zijn.`, .5)]}; }
  const q = kies([
    ['Waarom zorgt een kreukelzone voor een kleinere kracht op de inzittenden?', ['De botsing duurt langer, dus Δt is groter.', 'De snelheidsverandering wordt groter.', 'De massa van de auto wordt kleiner.'], 'De botsing duurt langer, dus Δt is groter.', 'Kijk naar F = m · Δv / Δt. Wat verandert de kreukelzone?', 'm en Δv liggen vast. Door het vervormen duurt het afremmen langer. Een grotere Δt geeft een kleinere F.'],
    ['Een ei valt op een kussen en blijft heel. Op een tegel breekt het. Waarom?', ['Op het kussen remt het ei langer af, dus de kracht is kleiner.', 'Op het kussen is de snelheid kleiner.', 'Op het kussen werkt er geen zwaartekracht.'], 'Op het kussen remt het ei langer af, dus de kracht is kleiner.', 'Wat is er anders aan Δt?', 'Δv is gelijk. Het kussen maakt Δt groter, dus F = m · Δv / Δt wordt kleiner.'],
  ]);
  return {ask: q[0], big: 'Kies het goede antwoord.', t: q[4].split('.')[0], beeld: {speed: 50}, stappen: [mc('Kies.', q[1], q[2], q[3], q[4])]};
};
MAAK[12] = () => {
  const vorm = kies(['helm', 'zonder', 'cm2', 'mc']);
  if (vorm === 'helm') { const F = kies([600, 900, 1200]), A = kies([.02, .03, .04]), p = F / A;
    return {ask: `Bij een val drukt een kracht van ${F} N via een helm op het hoofd. De helm verdeelt de kracht over ${G(A)} m².`, big: 'Bereken de druk op het hoofd.', t: `p = ${F} / ${G(A)} = ${G(p, 0)} Pa`, beeld: {speed: 25},
      stappen: [num('p in Pa', p, 'Pa', 'p = F / A, met A in m².', `p = ${F} / ${G(A)} = ${G(p, 0)} Pa.`, Math.max(5, p * .01))]}; }
  if (vorm === 'zonder' || vorm === 'cm2') { const F = kies([600, 900, 1200]), cm = kies([2, 3, 4, 5]), A = cm / 10000, p = F / A;
    return {ask: `Zonder helm komt een kracht van ${F} N op een klein stukje van het hoofd: ${cm} cm².`, big: 'Bereken de druk in Pa.', t: `p = ${G(p, 0)} Pa`, beeld: {speed: 25},
      stappen: [num('A in m²', A, 'm²', '1 m² = 10 000 cm². Deel door 10 000.', `${cm} cm² = ${G(A, 4)} m².`, A * .01),
        num('p in Pa', p, 'Pa', 'p = F / A.', `p = ${F} / ${G(A, 4)} = ${G(p, 0)} Pa.`, p * .01)]}; }
  return {ask: 'Een fietshelm heeft een zachte schuimlaag en een harde schaal.', big: 'Kies bij elk onderdeel wat het doet.', t: 'schuim: langere remtijd; schaal: groter oppervlak', beeld: {speed: 25},
    stappen: [mc('Wat doet de zachte schuimlaag?', ['Het hoofd remt over een langere tijd af: de kracht wordt kleiner.', 'Het oppervlak wordt groter: de druk wordt kleiner.', 'De helm wordt lichter.'], 'Het hoofd remt over een langere tijd af: de kracht wordt kleiner.', 'Denk aan F = m · Δv / Δt.', 'Het schuim wordt ingedrukt. Daardoor duurt het afremmen langer en wordt de kracht kleiner.'),
      mc('Wat doet de harde schaal?', ['De kracht wordt over een groter oppervlak verdeeld: de druk wordt kleiner.', 'Het hoofd remt over een langere tijd af.', 'De snelheid wordt kleiner.'], 'De kracht wordt over een groter oppervlak verdeeld: de druk wordt kleiner.', 'Denk aan p = F / A.', 'De schaal verdeelt de kracht over een groot deel van het hoofd. Groter oppervlak: kleinere druk.')]};
};
MAAK[13] = () => {
  const vorm = kies(['remweg', 'remweg', 'stop', 'terug', 'mc']);
  if (vorm === 'remweg') { const k = kies([36, 54, 72, 90, 108]), v = k / 3.6, a = kies([5, 6, 7, 8]), s = v * v / (2 * a);
    return {ask: `Een auto rijdt ${k} km/h en remt met een vertraging van ${a} m/s².`, big: 'Bereken de remweg met remweg = v² / (2a).', t: `${G(s, 1)} m`, beeld: {speed: k},
      stappen: [num('v in m/s', v, 'm/s', 'Deel door 3,6.', `${k} / 3,6 = ${G(v)} m/s.`, .01), num('Remweg in m', s, 'm', 'Eerst v², dan delen door 2 × a.', `${G(v)}² / (2 × ${a}) = ${G(s, 1)} m.`, Math.max(.1, s * .01))]}; }
  if (vorm === 'stop') { const k = kies([54, 72, 90]), v = k / 3.6, r = kies([.8, 1, 1.2]), a = kies([6, 7, 8]), sr = v * r, sb = v * v / (2 * a);
    return {ask: `Een automobilist rijdt ${k} km/h. Reactietijd ${G(r)} s, remvertraging ${a} m/s².`, big: 'Bereken de stopafstand.', t: `${G(sr + sb, 1)} m`, beeld: {speed: k},
      stappen: [num('Reactieafstand in m', sr, 'm', 's = v · t met v in m/s.', `${G(v)} × ${G(r)} = ${G(sr, 1)} m.`, .1), num('Remweg in m', sb, 'm', 'remweg = v² / (2a).', `${G(v)}² / (2 × ${a}) = ${G(sb, 1)} m.`, Math.max(.1, sb * .01)), num('Stopafstand in m', sr + sb, 'm', 'Tel ze op.', `${G(sr, 1)} + ${G(sb, 1)} = ${G(sr + sb, 1)} m.`, .2)]}; }
  if (vorm === 'terug') { const a = kies([5, 8]), v = kies([10, 15, 20]), s = v * v / (2 * a);
    return {ask: `Bij een ongeluk meet de politie een remspoor van ${G(s, 2)} m. De remvertraging was ${a} m/s².`, big: 'Hoe hard reed de auto toen hij begon te remmen?', t: `${v} m/s = ${G(v * 3.6, 0)} km/h`, beeld: {speed: Math.round(v * 3.6)},
      stappen: [num('v in m/s', v, 'm/s', 'remweg = v² / (2a), dus v² = 2 · a · remweg. Neem daarna de wortel.', `v² = 2 × ${a} × ${G(s, 2)} = ${v * v}, dus v = ${v} m/s.`, .1), num('v in km/h', v * 3.6, 'km/h', 'Vermenigvuldig met 3,6.', `${v} × 3,6 = ${G(v * 3.6, 0)} km/h.`, .5)]}; }
  return {ask: 'De remweg kun je berekenen met remweg = v² / (2a).', big: 'Kies het goede antwoord.', t: 'v² → 4 keer', beeld: {speed: 50},
    stappen: [mc('Waar komt deze formule vandaan?', ['uit remweg = v_gem · t, met v_gem = v / 2 en t = v / a', 'uit F = m · a', 'uit s = v · t met de beginsnelheid'], 'uit remweg = v_gem · t, met v_gem = v / 2 en t = v / a', 'Combineer de stappen die je bij Remweg hebt geleerd.', 'Remweg = (v / 2) · (v / a) = v² / (2a).'),
      mc('Een auto rijdt drie keer zo snel. Hoeveel keer zo lang wordt de remweg?', ['9 keer', '3 keer', '6 keer'], '9 keer', 'v staat in het kwadraat.', '3² = 9: de remweg wordt 9 keer zo lang.')]};
};
function renderOefen() {
  if (R && R.klaar) return renderResultaat(); if (Q) return renderVraag();
  zetDeel('remmen', true); extra = {}; reset();
  const next = LEVELS.find(l => !PROG[l.id]?.mastered) || LEVELS.at(-1);
  $('dyn').innerHTML = `<section class="card"><div class="kop"><h2>Leerpad</h2><details class="info"><summary aria-label="Hoe werkt de hulp?"><span aria-hidden="true">?</span></summary><div><p>Je begint <b>Met hulp</b>. Gaat het goed, dan krijg je <b>Minder hulp</b> en daarna ga je <b>Zelfstandig</b> verder. Maak je een fout, dan krijg je weer meer hulp.</p></div></details></div>
    <p class="hand">Werk van boven naar beneden.</p>
    <ol class="path">${LEVELS.map(l => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}"><span class="lvnum">${p.mastered ? '✓' : nrVan(l.id)}</span><div class="lvtxt"><strong>${l.title}</strong><span class="small">${l.desc}</span><span class="ex">${SUB(l.ex)}</span></div><div class="lvact"><button type="button" class="btn ${l === next ? '' : 'sec'}" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Een ronde is ${ROUND_LEN} vragen. Heb je er ${MASTER} in één keer goed, dan beheers je het onderdeel.</p></section>
    <section class="card" id="onderzoeken"><div class="kop"><h2>Onderzoeken met de rijsimulator</h2><span class="tag" id="progress"></span></div>
      <label for="task" class="small">Kies een onderzoek</label><select id="task" style="min-height:44px;border:2px solid var(--line);border-radius:8px;font:inherit;width:100%">${tasks.map((t, i) => `<option value="${i}">${t.title}${completed.includes(i) ? ' ✓' : ''}</option>`).join('')}</select>
      <div id="tasktext"></div>
      <div class="actions"><button type="button" id="loadtask" class="btn sec">Zet proef klaar</button><button type="button" id="secondtrial" class="btn sec">Zet vergelijkingsproef klaar</button></div>
      <label id="answerlabel" for="answer" class="small"></label><form class="inrow" id="taskform"><input id="answer" inputmode="decimal" autocomplete="off"><button class="btn" id="check">Controleer</button><button type="button" class="btn sec" id="hint">Hint</button></form>
      <div id="taskfeedback" class="fb info" role="status"></div></section>`;
  $('dyn').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
  $('task').onchange = showTask; $('loadtask').onclick = () => preset(tasks[Number($('task').value)].base);
  $('secondtrial').onclick = () => { const t = tasks[Number($('task').value)]; preset({...t.base, ...t.change}); };
  $('taskform').onsubmit = e => { e.preventDefault(); const i = Number($('task').value), t = tasks[i], v = Number(String($('answer').value).replace(',', '.'));
    if ($('answer').value === '' || !Number.isFinite(v)) { taskFb('<strong>Vul eerst je antwoord in.</strong> Gebruik eventueel de hint.', 'hint'); return; }
    if (v > 0 && Math.abs(v - t.answer) <= Math.max(.05, Math.abs(t.answer) * .05)) { /* vmbo-marge van 5 % voor berekende uitkomsten (besluit JT 24-12-2026) */ if (!completed.includes(i)) completed.push(i); try { localStorage.setItem('verkeerslab_completed', JSON.stringify(completed)); } catch {} $('progress').textContent = new Set(completed).size + '/7 onderzoeken afgerond'; taskFb('<strong>Goed.</strong> ' + t.hint + ' Kies daarna een volgend onderzoek.', 'goed'); }
    else taskFb('<strong>Nog niet juist.</strong> Controleer welke grootheid verandert. Vergelijk beide proeven of gebruik de hint.', 'fout'); };
  $('hint').onclick = () => taskFb(tasks[Number($('task').value)].hint, 'hint');
  showTask(); caption('Leerpad en onderzoeken', 'Bij een onderzoek zet je de proef klaar en klik je rechts op Start rit.');
}
function taskFb(t, type) { $('taskfeedback').className = 'fb ' + ({goed: 'good', fout: 'bad', hint: 'hint'}[type] || 'info'); $('taskfeedback').innerHTML = t; }
function showTask() { const t = tasks[Number($('task').value)]; $('tasktext').innerHTML = '<p>' + t.text + '</p>'; $('answerlabel').textContent = t.label; $('answer').value = ''; $('progress').textContent = new Set(completed).size + '/7 onderzoeken afgerond'; taskFb('Voorspel eerst. Voer daarna beide proeven uit en vergelijk de afstanden.'); }
function startRonde(id) { R = {level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: []}; try { window.history.replaceState(null, '', '#niveau' + id); } catch (e) {} nieuweVraag(); }
function nieuweVraag() { Q = MAAK[R.level](); Q.stap = 0; Q.fout = false; extra = {}; zetDeel('remmen', true); applyVehicle('car'); $('speed').value = Q.beeld.speed; reset(); render(); }
function supportDots() { const i = SUPPORT.indexOf(R.support); return `<span class="sup">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`; }
function hint(t) { if (R.support === 'none') return ''; if (R.support === 'medium') return `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${t}</p></div>`; return `<p class="hand">${t}</p>`; }
function renderVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  let h = `<div class="qhead"><span>${nrVan(L.id)}. ${L.title} · vraag ${R.i + 1} van ${ROUND_LEN}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div><div class="prompt"><div class="ask">${SUB(Q.ask)}</div><div class="big">${SUB(Q.big)}</div></div>`;
  Q.stappen.forEach((st, i) => { if (i > Q.stap) return; const klaar = i < Q.stap || Q.af;
    h += `<section class="card step ${klaar ? 'done' : ''}"><h3><span class="num">${i + 1}</span>${SUB(st.l)}</h3>${klaar ? '' : hint(SUB(st.hint))}`;
    if (st.opts) h += `<div class="choices">${st.opts.map((o, k) => `<button type="button" class="choice ${klaar && o === st.a ? 'ok' : ''}" data-k="${k}" ${klaar ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`;
    else h += `<form class="inrow" data-f="${i}"><input inputmode="decimal" autocomplete="off" aria-label="${esc(st.l.replace(/_/g, ' '))}" ${klaar ? `disabled value="${G(st.a, 2)}"` : ''}><span>${st.unit}</span><button class="btn" ${klaar ? 'disabled' : ''}>Controleer</button></form>`;
    h += `<div class="fb ${klaar ? 'good' : ''}" id="qfb${i}">${klaar ? `<b>Goed.</b> ${SUB(st.uitleg)}` : ''}</div></section>`; });
  $('dyn').innerHTML = h + '<div id="nextwrap"></div>';
  $('stop').onclick = () => { R = null; Q = null; try { window.history.replaceState(null, '', location.pathname + location.search); } catch (e) {} render(); };
  $('dyn').querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); R.hints++; });
  if (Q.af) return toonVerder();
  const st = Q.stappen[Q.stap], fb = $('qfb' + Q.stap);
  const goed = () => { if (Q.stap < Q.stappen.length - 1) { Q.stap++; renderVraag(); $('dyn').querySelector('input:not([disabled])')?.focus(); return; }
    Q.af = true; const schoon = !Q.fout; R.res.push({ok: schoon, t: Q.t}); schoon ? R.goed++ : R.fout++; Q.melding = adapt(schoon); renderVraag(); };
  const fout = t => { Q.fout = true; fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${t}`; };
  if (st.opts) $('dyn').querySelectorAll('.choice:not([disabled])').forEach(b => b.onclick = () => { if (st.opts[+b.dataset.k] === st.a) goed(); else { b.classList.add('no'); fout(SUB(st.hint)); } });
  else $('dyn').querySelector(`form[data-f="${Q.stap}"]`).onsubmit = e => { e.preventDefault(); const raw = e.target.querySelector('input').value.trim().replace(',', '.'), v = Number(raw);
    if (raw === '' || !Number.isFinite(v)) { fb.className = 'fb hint'; fb.innerHTML = 'Vul een getal in, zonder eenheid.'; return; }
    const tol = Math.max(st.tol ?? 0, Math.abs(st.a) * .05); /* vmbo-marge van minstens 5 % (besluit JT 24-12-2026); 0 of het verkeerde teken is nooit goed */ if (Math.abs(v - st.a) <= tol + 1e-9 && (st.a === 0 || v * st.a > 0)) goed(); else fout(SUB(st.hint) + (Math.abs(v - st.a * 3.6) < Math.abs(st.a * 3.6) * .03 ? ' Let op: reken met m/s.' : '')); };
}
function toonVerder() { const laatste = R.i === ROUND_LEN - 1; $('nextwrap').innerHTML = `${Q.melding || ''}<div class="actions" style="margin-top:10px"><button class="btn" id="verder">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`; $('verder').onclick = () => { R.i++; if (R.i >= ROUND_LEN) { R.klaar = true; Q = null; const p = PROG[R.level] || {}; p.best = Math.max(p.best || 0, R.goed); if (R.goed >= MASTER) p.mastered = true; PROG[R.level] = p; bewaar('voortgang', PROG); render(); } else nieuweVraag(); }; $('verder').focus(); $('score').textContent = `${R.goed} van ${R.i + 1} foutloos`; }
function adapt(schoon) { const i = SUPPORT.indexOf(R.support); if (schoon) { R.streak++; const nodig = R.support === 'full' ? 2 : 3; if (i < 2 && R.streak >= nodig) { R.support = SUPPORT[i + 1]; R.streak = 0; return `<div class="fb good">Goed bezig! Nu: <b>${SUP_LABEL[R.support]}</b>.</div>`; } } else { R.streak = 0; if (i > 0) { R.support = SUPPORT[i - 1]; return `<div class="fb info">Bij de volgende vraag krijg je weer meer hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } } return ''; }
function renderResultaat() { $('score').textContent = ''; $('dyn').innerHTML = `<section class="card"><h2>Resultaat</h2><div class="sumgrid"><div><b>${R.goed}</b>goed</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>${R.goed >= MASTER ? '<div class="fb good"><b>Onderdeel beheerst.</b></div>' : `<div class="fb bad"><b>Nog niet gehaald:</b> ${MASTER} van de ${ROUND_LEN} foutloos nodig.</div>`}<ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${SUB(esc(r.t))}</li>`).join('')}</ul><div class="actions"><button class="btn" id="terugpad">Naar het leerpad</button><button class="btn sec" id="nogeens">Nog een keer</button></div></section>`; $('terugpad').onclick = () => { R = null; render(); }; $('nogeens').onclick = () => startRonde(R.level); }

/* =====================================================================
   UITLEG – stap voor stap, het beeld speelt mee
   ===================================================================== */
// Stilstaand, mobiel leesbaar eigen beeld, afgeleid van de auditproef Exact-stopafstand.svg.
const STOPGRAFIEK = `<figure style="margin:12px 0">
  <svg viewBox="0 0 360 236" style="display:block;width:100%;height:auto;max-width:440px;margin:auto" role="img" aria-labelledby="stopgrafiekTitel stopgrafiekDesc">
    <title id="stopgrafiekTitel">Van STOP-signaal tot stilstand bij 36 km/h</title>
    <desc id="stopgrafiekDesc">Van nul tot één seconde rijdt de auto 10 meter per seconde: een rechthoek van 10 meter. Vanaf punt B na één seconde remt de auto in twee seconden af tot stilstand: een driehoek van 10 meter. De totale stopafstand is 20 meter.</desc>
    <defs><pattern id="stopgrafiekArcering" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke="#984913" stroke-width="1.5"/></pattern></defs>
    <rect width="360" height="236" rx="12" fill="#fafbff"/>
    <g font-family="system-ui,sans-serif" fill="#17243a" font-size="14">
      <text x="42" y="23">Snelheid (m/s)</text>
      <rect x="44" y="48" width="94" height="112" fill="#d1e8fa"/>
      <path d="M138 48L326 160H138Z" fill="#fff1d2"/>
      <path d="M138 48L326 160H138Z" fill="url(#stopgrafiekArcering)" opacity=".37"/>
      <path d="M44 48H138L326 160M44 36V160H340" fill="none" stroke="#17243a" stroke-width="2.5"/>
      <path d="M138 48V160" stroke="#17243a" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M138 160v5M232 160v5M326 160v5M44 48h-6" fill="none" stroke="#17243a" stroke-width="1.5"/>
      <text x="34" y="53" text-anchor="end">10</text>
      <g text-anchor="middle">
        <text x="44" y="181">0</text><text x="138" y="181">1</text><text x="232" y="181">2</text><text x="326" y="181">3</text>
        <text x="138" y="42" font-weight="bold">B</text>
        <text x="91" y="95" font-weight="bold">Reageren</text><text x="91" y="114">10 m</text>
        <text x="204" y="135" font-weight="bold">Remmen</text><text x="204" y="153">10 m</text>
      </g>
      <text x="340" y="199" text-anchor="end">Tijd (s)</text>
      <text x="44" y="222" font-weight="bold">Stopafstand = 10 + 10 = 20 m</text>
    </g>
  </svg>
  <figcaption class="small">Punt B = begin remmen, na 1 s. De oppervlakte onder de grafiek geeft de afgelegde afstand.</figcaption>
</figure>
<details><summary>Controleer jezelf: wat als je pas na 2 s remt?</summary><p>De reactieafstand is dan 10 × 2 = 20 m. De remweg blijft 10 m bij dezelfde beginsnelheid en remvertraging. De stopafstand wordt 30 m.</p></details>`;
const WALK = [
  {id: 'zien-stilstaan', t: '1. Van zien tot stilstaan', p: 'Je ziet gevaar. Eerst reageer je: je hersenen verwerken wat je ziet en je voet gaat naar de rem. Al die tijd rijd je even hard door. Daarna rem je af tot je stilstaat.', doe: () => uitlegRit(50, 1, 5)},
  {id: 'reactieafstand', t: '2. De reactieafstand', p: 'Tijdens de <b>reactietijd</b> rijd je met constante snelheid. <span class="formule">reactieafstand = v · t<sub>reactie</sub></span> Bij 50 km/h (13,9 m/s) en 1 s reactietijd is dat 13,9 m. Alcohol, drugs, vermoeidheid of je telefoon maken de reactietijd langer.', doe: () => uitlegRit(50, 1, 5)},
  {id: 'grafiek-remweg', t: '3. Van grafiek naar remweg', p: 'Je rijdt 36 km/h = 10 m/s. Je reageert na 1 s en remt daarna gelijkmatig af met 5 m/s². Eerst de remtijd: t = v / a = 10 / 5 = 2 s. De gemiddelde snelheid tijdens het remmen is (10 + 0) : 2 = 5 m/s. Reactieafstand = 10 × 1 = 10 m (rechthoek); remweg = 5 × 2 = 10 m (driehoek). Samen is dat 20 m. Dit is een rekensituatie, geen voorspelling voor elke werkelijke auto.', extra: STOPGRAFIEK, doe: () => uitlegRit(36, 1, 5)},
  {id: 'stop-snelheid', t: '4. Stopafstand en snelheid', p: '<span class="formule">stopafstand = reactieafstand + remweg</span> Bij dezelfde reactietijd en remvertraging: verdubbel je de snelheid van 50 naar 100 km/h, dan wordt de reactieafstand 2 keer en de remweg 4 keer zo groot.', doe: () => uitlegRit(100, 1, 5)},
  {id: 'afstand-houden', t: '5. Afstand houden', p: 'De <b>tweesecondenregel</b>: tussen het moment dat je voorligger een paal passeert en het moment dat jij dat doet, zitten minstens twee seconden. Hoe sneller je rijdt, hoe meer meter dat is.', doe: () => { zetDeel('twee', true); $('tv').value = 100; $('td').value = 40; tweeLabels(); tweeStart(); }},
  {id: 'veilige-snelheid', t: '6. Veilige snelheid en APK', p: 'Een veilige snelheid hangt af van het <b>soort weg</b>, het <b>andere verkeer</b> en de <b>omstandigheden</b>. Bij de APK controleert de garage de banden (grip) en de remmen: de remvertraging moet minstens <b>5,8 m/s²</b> zijn. Op ijzel remt de auto veel slechter.', doe: () => { zetDeel('apk', true); $('aweg').value = '1'; apkStart(); }},
  {id: 'kreukelzone', t: '7. Kreukelzone en kooi', p: 'De voor- en achterkant van een auto vervormen bij een botsing: de <b>kreukelzone</b>. Zo wordt de ‘remweg’ bij de botsing langer en de kracht kleiner. De <b>kooiconstructie</b> om de inzittenden vervormt juist niet.', doe: botsUitleg},
  {id: 'gordel', t: '8. Gordel en airbag', p: 'Zonder gordel schiet je naar voren en klap je tegen het stuur: je remt af over een paar centimeter. De <b>gordel</b> en de <b>airbag</b> laten je zo geleidelijk mogelijk afremmen en verdelen de kracht over je lichaam. <span class="formule">F = m · a</span>', doe: () => { zetDeel('botsing', true); $('bgordel').checked = false; $('bairbag').checked = false; botsStart(); }},
  {id: 'hoofdsteun', t: '9. De hoofdsteun', p: 'Rijdt er een auto achterop, dan duwt de stoel je lijf naar voren. Je hoofd blijft door <b>traagheid</b> achter. Je nek kan dan ver naar achteren buigen. Dat geeft vaak klachten: een <b>whiplash</b>. De <b>hoofdsteun</b> neemt je hoofd meteen mee. Zet hem achter je hoofd, niet achter je nek.', doe: () => { zetDeel('hoofdsteun', true); $('hsteun').value = 'laag'; $('hv').value = 15; $('ohv').textContent = '15 km/h'; steunStart(); }},
  {id: 'botsingstijd', vwo: true, t: 'Vwo 3: botsingstijd', p: 'Bij een botsing verandert de snelheid in heel korte tijd. De gemiddelde kracht is <span class="formule">F = m · Δv / Δt</span>. De massa en de snelheidsverandering liggen vast. Een kreukelzone, gordel, airbag of vangnet maakt <b>Δt</b> groter, dus de kracht kleiner. Een helm doet twee dingen: het schuim maakt Δt groter en de schaal verdeelt de kracht over een groter oppervlak, zodat de druk <span class="formule">p = F / A</span> kleiner wordt.', doe: botsUitleg},
  {id: 'remweg-v2', vwo: true, t: 'Vwo 3: remweg met v²', p: 'Combineer de stappen van de remweg: remweg = v<sub>gem</sub> · t = (v / 2) · (v / a). Dat geeft <span class="formule">remweg = v² / (2a)</span>. Twee keer zo snel: vier keer zo’n lange remweg. Drie keer zo snel: negen keer.', doe: () => uitlegRit(100, 1, 5)},
];
function botsUitleg() { zetDeel('botsing', true); $('bkreukel').checked = true; $('bgordel').checked = true; $('bairbag').checked = true; botsStart(); }
const WL = () => VWO ? WALK : WALK.filter(w => !w.vwo);
let W = 0, speelAlles = null;
function uitlegRit(kmh, r, a) { zetDeel('remmen', true); extra = {}; preset({speed: kmh, reaction: r, decel: a}); const c = config(); c.delay = 1; cancel(); run = {c, t: 0, last: A().now(), delay: 1, signalT: null, signalX: null, r, paused: false}; lock(true); $('phase').textContent = 'Je rijdt…'; raf = A().frame(frame); }
function renderUitleg() {
  const w = WL()[W];
  $('dyn').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2><div class="wprog">Stap ${W + 1} van ${WL().length}<span class="wdots">${WL().map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep"><h3>${w.t}</h3><p>${w.p}</p>${w.extra || ''} </div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t.replace(/^\d+\. /, ''), laatste: W === WL().length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === WL().length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">▶ Speel alles af</button></div></section>`;
  const ga = i => { clearTimeout(speelAlles); W = i; renderUitleg(); WL()[W].doe(); caption(WL()[W].t.replace(/^\d+\. /, ''), 'Het beeld speelt de situatie af.'); };
  $('wvor').onclick = () => ga(W - 1); $('wvol').onclick = () => ga(W + 1);
  $('dyn').querySelectorAll('[data-w]').forEach(b => b.onclick = () => ga(+b.dataset.w));
  $('wspeel').onclick = () => { ga(0); const door = () => { if (W < WL().length - 1) speelAlles = setTimeout(() => { ga(W + 1); door(); }, 12000); }; door(); };
  UitlegHulp.koppel({gaNaar: id => { const i = WL().findIndex(x => x.id === id); if (i >= 0) ga(i); }});
}
document.addEventListener('keydown', e => { if (TAB !== 'uitleg' || e.target.closest('input,select,textarea')) return; if (e.key === 'ArrowRight' && W < WL().length - 1) $('wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('wvor').click(); });
/* Afspelen stopt zodra je een hulpknop opent: dan kun je rustig lezen. */
document.addEventListener('click', e => { if (e.target.closest('.uh-knop')) clearTimeout(speelAlles); });

/* ---------- knoppen van de rit ---------- */
$('start').onclick = start; $('reset').onclick = () => { animStop(); if (deel === 'remmen' || deel === 'veilig') reset(); else zetDeel(deel); }; $('pause').onclick = pause; $('replay').onclick = replay;
$('brake').addEventListener('pointerdown', e => { if (e.button === 0) { e.preventDefault(); brake(); } }); $('brake').onclick = e => { if (e.detail === 0) brake(); };
document.addEventListener('keydown', e => { if (e.code !== 'Space' || e.repeat || !run || !run.c.human || run.r !== null) return; if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName) || e.target.closest?.('[role="tablist"]') || e.target.id === 'pause' || e.target.id === 'reset') return; e.preventDefault(); brake(); });
$('showgraph').onchange = () => { $('graphwrap').hidden = !$('showgraph').checked; };
$('scrub').oninput = () => { if (!lastResult) return; stopAnimation(); replaying = true; replayPaused = true; replayT = Number($('scrub').value); $('replay').textContent = 'Verder kijken'; $('pause').disabled = false; $('pause').textContent = 'Verder'; drawReplay(); };
$('clear').onclick = () => { attempts = []; signature = ''; renderAttempts(); feedback('Nieuwe reeks gestart. Kies Mijn reactie meten en start je eerste rit.'); };
$('settings').onchange = e => { if (e.target.id === 'vehicle') { reset(); applyVehicle($('vehicle').value); lastResult = null; $('results').hidden = true; } syncSettings(); if (!run && !replaying) draw(0, Number($('speed').value) / 3.6); };
$('quiet').checked = REDUCED; $('quiet').onchange = () => { if (run) { const p = position(); draw(p.x, p.v, run.signalX, run.c); } else if (replaying) drawReplay(); else draw(0, Number($('speed').value) / 3.6); };
function interrupted() { if (run) { if (run.c.human && run.r === null) { cancel('<strong>De meting is onderbroken.</strong> Je verliet het venster. Deze poging telt niet mee.'); $('phase').textContent = 'Poging onderbroken'; } else if (!run.paused) pause(); } else if (replaying && !replayPaused) replay(); else if (anim && !anim.pauze) animPauze(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) interrupted(); }); window.addEventListener('blur', interrupted);

/* ---------- start ---------- */
applyVehicle('car'); syncSettings(); renderAttempts(); $('obv').textContent = $('bv').value + ' km/h'; $('ohv').textContent = $('hv').value + ' km/h'; $('ovv').textContent = $('vv').value + ' km/h';
const NIVEAUS = [{id: 'tl', naam: 'vmbo-TL', ook: ['vmbo']}, {id: 'vwo', naam: 'vwo 3', ook: ['vwo3'], extra: 'botsingstijd, helm en druk, en de remweg met v²'}];
function zetNiv(n, opslaan) {
  VWO = n === 'vwo'; document.body.classList.toggle('niv-vwo', VWO);
  document.querySelectorAll('#niv button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.n === n)));
  Niveau.regel(NIVEAUS, n);
  LEVELS = VWO ? LEVELS_TL.concat(LEVELS_VWO) : LEVELS_TL.slice();
  const ll = document.querySelector('.leren-link'); if (ll) ll.href = '../leren/index.html?lab=verkeerslab' + (VWO ? '-vwo3' : '');
  if (W >= WL().length) W = 0;
  if (opslaan) { bewaar('niveau', n); Niveau.bewaar(NIVEAUS, n); }
}
document.querySelectorAll('#niv button').forEach(b => b.onclick = () => {
  if ((b.dataset.n === 'vwo') === VWO) return;
  zetNiv(b.dataset.n, true); R = null; Q = null; try { window.history.replaceState(null, '', location.pathname + location.search); } catch (e) {} kiesTab(TAB);
});
{ const m = /^#niveau(\d+)$/.exec(location.hash || ''), tabUrl = new URLSearchParams(location.search).get('tab');
  zetNiv((m && +m[1] > 10) ? 'vwo' : Niveau.start(NIVEAUS, lees('niveau', null)), false);
  const terugId = UitlegHulp.hervat(), stap = WALK.find(x => x.id === terugId);   // terug van een ander lab, bij dezelfde stap (één keer lezen: hervat() wist zichzelf)
  if (stap) { if (stap.vwo && !VWO) zetNiv('vwo', false); W = WL().indexOf(stap); kiesTab('uitleg'); }
  else if (m && LEVELS.some(l => l.id === +m[1])) { kiesTab('oefen'); startRonde(+m[1]); }
  else kiesTab(['oefen', 'vrij', 'uitleg'].includes(tabUrl) ? tabUrl : 'vrij'); }
window.Verkeerslab = {physics, getScene: () => ({...scene3d}), getResult: () => lastResult ? JSON.parse(JSON.stringify(lastResult)) : null, getState: () => ({running: !!run, paused: run?.paused || false, signal: run?.signalT !== null && !!run, reacted: run?.r !== null && !!run, attempts: [...attempts]}), kiesTab, zetDeel, toestand: () => ({TAB, deel, Q: Q && {stap: Q.stap, af: !!Q.af, stappen: Q.stappen.map(s => s.a)}, R: R && {...R}}), botsWaarden, MAAK};
window.Verkeerslab.oefen = () => Q && {stap: Q.stap, af: !!Q.af, stappen: Q.stappen.map(s => s.a)};
window.Verkeerslab.zetNiv = n => zetNiv(n, false);
if (window.OefenlabAnimatie) OefenlabAnimatie.restart = () => { $('reset').click(); };
