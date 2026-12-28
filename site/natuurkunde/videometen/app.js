/* Videometen – een beweging meten in een filmpje. Het filmpje komt niet verder dan deze pagina:
   het wordt met een blob-adres in de browser geopend en beeldje voor beeldje op een canvas gezet. */
import {afstand, naarMeter, rechte, FILMS} from './model.js';
import {leesGetal} from '../../gedeeld/nakijken.js';
import {komma as k} from '../../gedeeld/vraagbouw.js';
import {INKT, VAK, BLAUW, ZACHT, tx, lijn, bol, stap} from '../../gedeeld/tekenbouw.js';
const $ = s => document.querySelector(s), doek = $('#doek'), ctx = doek.getContext('2d'), getal = (x, d = 2) => x == null ? '–' : x.toFixed(d).replace('.', ',').replace('-', '−');
let film = null, video = null, url = null, n = 1, i = 0, stand = 'schaal', stok = [], punten = [], kruis = null, soort = 'x', trend = false, bezig = false;
const fps = () => leesGetal($('#fps').value) || 0, pxm = () => stok.length === 2 ? afstand(...stok) / (leesGetal($('#lengte').value) || 0) : 0, zeg = (f, t) => { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; };

/* ---------- het beeld ---------- */
function voorbeeld() {
  const F = FILMS[film], w = doek.width, h = doek.height, p = F.plaats(i / F.fps), x = p.x * F.pxm, y = h - 20 - p.y * F.pxm, r = (a, b, c, d, kl) => { ctx.fillStyle = kl; ctx.fillRect(a, b, c, d); };
  r(0, 0, w, h, '#e9f0f8'); r(0, h - 20, w, 20, '#b9a58a');
  if (film === 'worp') { r(0, h - 20 - 1.62 * F.pxm + 11, .35 * F.pxm + 6, 10, '#8a6a48'); r(30, h - 20 - 1.62 * F.pxm + 21, 9, 1.62 * F.pxm - 21, '#8a6a48'); }
  const s = [330, film === 'worp' ? 60 : 110]; r(s[0], s[1], 200, 12, '#f6d77a'); ctx.strokeStyle = INKT; ctx.lineWidth = 1.5; ctx.strokeRect(s[0], s[1], 200, 12); for (let q = 1; q < 10; q++) { ctx.beginPath(); ctx.moveTo(s[0] + 20 * q, s[1]); ctx.lineTo(s[0] + 20 * q, s[1] + (q === 5 ? 9 : 5)); ctx.stroke(); }
  ctx.fillStyle = INKT; ctx.font = '700 15px "Atkinson Hyperlegible", sans-serif'; ctx.fillText('meterstok: 1,00 m', s[0] + 34, s[1] - 8);
  const rond = (a, b, d, kl) => { ctx.beginPath(); ctx.arc(a, b, d, 0, 7); ctx.fillStyle = kl; ctx.fill(); ctx.lineWidth = 2; ctx.stroke(); };
  if (film === 'kar') { r(x - 38, y + 8, 76, 24, VAK); rond(x - 22, h - 29, 9, '#8b95a5'); rond(x + 22, h - 29, 9, '#8b95a5'); r(x - 2, y - 14, 4, 24, INKT); rond(x, y, 6, '#fff'); } else rond(x, y, 11, VAK);
}
function merk(p, kl, m = 7) { for (const [c, b] of [['#fff', 5], [kl, 2.4]]) { ctx.strokeStyle = c; ctx.lineWidth = b * maat(); ctx.beginPath(); const q = m * maat(); ctx.moveTo(p.x - q, p.y); ctx.lineTo(p.x + q, p.y); ctx.moveTo(p.x, p.y - q); ctx.lineTo(p.x, p.y + q); ctx.stroke(); } }
const maat = () => Math.max(1, doek.width / Math.max(200, doek.getBoundingClientRect().width || doek.width));
function toon() {
  if (video) ctx.drawImage(video, 0, 0, doek.width, doek.height); else voorbeeld();
  if (stok.length === 2) for (const [c, b] of [['#fff', 5], [BLAUW, 2.4]]) { ctx.strokeStyle = c; ctx.lineWidth = b * maat(); ctx.beginPath(); ctx.moveTo(stok[0].x, stok[0].y); ctx.lineTo(stok[1].x, stok[1].y); ctx.stroke(); }
  stok.forEach(p => merk(p, BLAUW)); punten.forEach(p => merk(p, p.i === i ? VAK : INKT, 6));
  if (kruis && document.activeElement === doek) merk(kruis, '#17703f', 14);
  $('#tijd').max = n - 1; $('#tijd').value = i; $('#tijd').setAttribute('aria-valuetext', `beeldje ${i}`); $('#tijduit').textContent = `beeldje ${i} van ${n - 1}`;
}
async function naar(j) {
  if (bezig) return; i = Math.max(0, Math.min(n - 1, j));
  if (video) { bezig = true; const wacht = new Promise(ok => { video.addEventListener('seeked', ok, {once: true}); setTimeout(ok, 1500); }); video.currentTime = Math.min(video.duration - .001, (i + .5) / (fps() || 30)); await wacht; bezig = false; }
  toon();
}

/* ---------- filmpje kiezen ---------- */
function begin() { i = 0; stok = []; punten = []; kruis = null; zetStand('schaal'); werkBij(); }
function kiesVoorbeeld(naam) { film = naam; video = null; if (url) URL.revokeObjectURL(url); url = null; n = FILMS[naam].n; doek.width = 640; doek.height = 360; $('#fps').value = String(FILMS[naam].fps); $('#fpsuit').textContent = ''; begin(); toon(); zeg(FILMS[naam].naam, 'Klik eerst op het begin en het eind van de meterstok.'); }
/** Schat het aantal beeldjes per seconde door het filmpje heel even af te spelen. */
const schatFps = v => new Promise(ok => {
  if (!v.requestVideoFrameCallback) return ok(null);
  const t = [], klaar = () => { v.pause(); const d = t.slice(1).map((x, j) => x - t[j]).filter(x => x > .001).sort((a, b) => a - b); ok(d.length > 3 ? 1 / d[d.length >> 1] : null); }, op = setTimeout(klaar, 2500), pak = (_, m) => { t.push(m.mediaTime); if (t.length > 14) { clearTimeout(op); klaar(); } else v.requestVideoFrameCallback(pak); };
  v.requestVideoFrameCallback(pak); v.play().catch(() => { clearTimeout(op); ok(null); });
});
$('#bestand').onchange = async e => {
  const b = e.target.files[0]; if (!b) return; e.target.value = '';
  const nieuw = URL.createObjectURL(b), v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = nieuw; zeg('Even wachten', 'Het filmpje wordt geopend.');
  try { await new Promise((ok, fout) => { v.onloadeddata = ok; v.onerror = fout; setTimeout(fout, 15000); }); if (!v.videoWidth) throw 0; } catch (x) { URL.revokeObjectURL(nieuw); zeg('Dit filmpje opent niet', 'Je browser kan dit bestand niet lezen. Probeer een mp4-bestand of een andere browser.'); return; }
  if (url) URL.revokeObjectURL(url); url = nieuw; const s = Math.min(1, 1280 / v.videoWidth); doek.width = Math.round(v.videoWidth * s); doek.height = Math.round(v.videoHeight * s);
  const g = await schatFps(v), net = g && [24, 25, 30, 50, 60, 120, 240].find(q => Math.abs(q - g) < q * .03); $('#fps').value = k(net || g || 30); $('#fpsuit').textContent = g ? 'gemeten in je filmpje' : 'niet gemeten: kijk bij de gegevens van het filmpje';
  video = v; film = null; begin(); telBeeldjes(); await naar(0); zeg('Het filmpje is open', 'Klik eerst op het begin en het eind van iets met een bekende lengte.');
};
function telBeeldjes() { if (video) n = Math.max(1, Math.floor(video.duration * (fps() || 30))); }
$('#fps').onchange = () => { telBeeldjes(); werkBij(); naar(i); };
$('#lengte').oninput = () => werkBij();
document.querySelectorAll('[data-film]').forEach(b => b.onclick = () => kiesVoorbeeld(b.dataset.film));

/* ---------- aanklikken ---------- */
function zetStand(s) { stand = s; if (s === 'schaal' && stok.length === 2) stok = []; $('#schaal').setAttribute('aria-pressed', String(s === 'schaal')); $('#meten').setAttribute('aria-pressed', String(s === 'punt')); }
$('#schaal').onclick = () => { zetStand('schaal'); werkBij(); toon(); zeg('Schaal', 'Klik op het begin en het eind van de bekende lengte.'); };
$('#meten').onclick = () => { zetStand('punt'); zeg('Punten', 'Klik in dit beeldje op het voorwerp.'); };
async function zet(p) {
  if (bezig) return;
  if (stand === 'schaal') { stok.push(p); if (stok.length === 2) { if (afstand(...stok) < 5) { stok = []; zeg('Te dicht bij elkaar', 'Klik het begin en het eind opnieuw aan.'); } else { zetStand('punt'); zeg('De schaal staat', 'Klik nu in dit beeldje op het voorwerp.'); } } else zeg('Begin staat', 'Klik nu op het eind.'); werkBij(); toon(); return; }
  punten = punten.filter(q => q.i !== i).concat({i, ...p}); werkBij(); const s = +$('#sprong').value;
  if (i + s <= n - 1) { zeg(`${punten.length} ${punten.length === 1 ? 'punt' : 'punten'}`, 'Klik weer op hetzelfde punt van het voorwerp.'); await naar(i + s); } else { toon(); zeg(`${punten.length} punten`, 'Het filmpje is klaar. Bekijk de tabel en de diagrammen.'); }
}
doek.addEventListener('pointerup', e => { const b = doek.getBoundingClientRect(), s = Math.min(b.width / doek.width, b.height / doek.height), x = (e.clientX - b.left - (b.width - doek.width * s) / 2) / s, y = (e.clientY - b.top - (b.height - doek.height * s) / 2) / s; if (x < 0 || y < 0 || x > doek.width || y > doek.height) return; kruis = null; zet({x, y}); });
doek.addEventListener('keydown', e => {
  const d = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}[e.key]; kruis = kruis || {x: doek.width / 2, y: doek.height / 2};
  if (d) { const m = (e.shiftKey ? 20 : 2) * maat(); kruis = {x: Math.max(0, Math.min(doek.width, kruis.x + d[0] * m)), y: Math.max(0, Math.min(doek.height, kruis.y + d[1] * m))}; e.preventDefault(); toon(); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); zet({...kruis}); }
});
doek.addEventListener('focus', () => { if (doek.matches(':focus-visible')) { kruis = kruis || {x: doek.width / 2, y: doek.height / 2}; toon(); } }); doek.addEventListener('blur', () => toon());
$('#vorig').onclick = () => naar(i - 1); $('#volgend').onclick = () => naar(i + 1); $('#tijd').oninput = e => naar(+e.target.value); $('#tijd').onchange = e => naar(+e.target.value);
$('#terugpunt').onclick = () => { const p = punten.pop(); werkBij(); if (p) naar(p.i); };
$('#leeg').onclick = () => { punten = []; zetStand(stok.length === 2 ? 'punt' : 'schaal'); werkBij(); naar(0); zeg('Alle punten zijn weg', 'De schaal is bewaard. Begin opnieuw.'); };

/* ---------- tabel en diagram ---------- */
const KOP = {x: 'x (m)', y: 'y (m)', vx: 'v<sub>x</sub> (m/s)', vy: 'v<sub>y</sub> (m/s)'};
function werkBij() {
  const P = pxm(), M = naarMeter(punten, P, fps()); $('#schaaluit').textContent = P > 0 && Number.isFinite(P) ? `1 m = ${k(P)} pixels` : 'nog geen schaal';
  $('#s1').dataset.klaar = 1; $('#s2').dataset.klaar = P > 0 && Number.isFinite(P) ? 1 : 0; $('#s3').dataset.klaar = punten.length > 2 ? 1 : 0;
  $('#tabel').innerHTML = M.length ? `<table><thead><tr><th scope="col">t (s)</th>${['x', 'y', 'vx', 'vy'].map(q => `<th scope="col">${KOP[q]}</th>`).join('')}</tr></thead><tbody>${M.map(q => `<tr><td>${getal(q.t, 3)}</td><td>${getal(q.x, 3)}</td><td>${getal(q.y, 3)}</td><td>${getal(q.vx)}</td><td>${getal(q.vy)}</td></tr>`).join('')}</tbody></table>` : '<p class="small">Zet eerst de schaal en klik punten aan. Dan komt hier de tabel.</p>';
  $('#kopieer').disabled = !M.length; diagram(M);
}
function diagram(M) {
  const p = M.filter(q => q[soort] != null).map(q => [q.t, q[soort]]), svg = $('#diagram'); if (p.length < 2) { svg.innerHTML = tx(240, 130, soort[0] === 'v' ? 'Een snelheid kan vanaf vier punten.' : 'Hier komt het diagram, vanaf twee punten.', 'middle', 16, ZACHT); svg.setAttribute('aria-label', 'Nog geen diagram'); return; }
  const T = Math.max(...p.map(q => q[0])), hi = Math.max(0, ...p.map(q => q[1])), lo = Math.min(0, ...p.map(q => q[1])), dt = stap(T, 6), dy = stap(Math.max(hi - lo, .01), 5), A = Math.floor(lo / dy + 1e-9), B = Math.ceil(hi / dy - 1e-9) || (lo < 0 ? 0 : 1), X = t => 66 + 394 * t / T, Y = v => 30 + 190 * (B * dy - v) / ((B - A) * dy);
  let s = ''; for (let q = 0; q * dt <= T + 1e-9; q++) s += lijn([[X(q * dt), 30], [X(q * dt), 220]], '#dfe5ee', 1) + tx(X(q * dt), 238, k(q * dt), 'middle', 13, ZACHT); for (let q = A; q <= B; q++) s += lijn([[66, Y(q * dy)], [460, Y(q * dy)]], q ? '#dfe5ee' : INKT, q ? 1 : 1.8) + tx(58, Y(q * dy) + 5, k(q * dy).replace('-', '−'), 'end', 13, ZACHT);
  s += lijn([[66, 24], [66, 220]], INKT, 2) + tx(6, 18, soort[0] === 'v' ? `v<tspan font-size="11" dy="3">${soort[1]}</tspan><tspan dy="-3"> (m/s)</tspan>` : KOP[soort], 'start', 14) + tx(470, 260, 't (s)', 'end', 14);
  const r = trend && rechte(p); if (r) { const e = Array.from({length: 61}, (_, q) => [T * q / 60, r.b + r.a * T * q / 60]).filter(q => q[1] >= A * dy - 1e-9 && q[1] <= B * dy + 1e-9); if (e.length > 1) s += lijn([e[0], e.at(-1)].map(q => [X(q[0]), Y(q[1])]), BLAUW, 2.6); s += tx(466, 18, `steilheid ${k(r.a).replace('-', '−')} ${soort[0] === 'v' ? 'm/s²' : 'm/s'}`, 'end', 15, BLAUW); }
  svg.innerHTML = s + p.map(q => bol(X(q[0]), Y(q[1]), 4.5, VAK)).join(''); svg.setAttribute('aria-label', `Diagram van ${{x: 'x', y: 'y', vx: 'de horizontale snelheid', vy: 'de verticale snelheid'}[soort]} tegen de tijd met ${p.length} punten.${r ? ` De rechte lijn heeft een steilheid van ${k(r.a)}.` : ''}`);
}
document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { soort = b.dataset.d; document.querySelectorAll('[data-d]').forEach(q => q.setAttribute('aria-pressed', String(q === b))); werkBij(); });
$('#trend').onclick = e => { trend = !trend; e.currentTarget.setAttribute('aria-pressed', String(trend)); werkBij(); };
$('#kopieer').onclick = async () => { const M = naarMeter(punten, pxm(), fps()), t = [['t (s)', 'x (m)', 'y (m)', 'vx (m/s)', 'vy (m/s)'], ...M.map(q => [q.t, q.x, q.y, q.vx, q.vy].map(w => w == null ? '' : w.toFixed(4).replace('.', ',')))].map(r => r.join('\t')).join('\n'); try { await navigator.clipboard.writeText(t); $('#kopieeruit').textContent = 'Gekopieerd. Plak het in je rekenblad.'; } catch (e) { $('#kopieeruit').textContent = 'Kopiëren lukt niet in deze browser. Selecteer de tabel en kopieer die.'; } };
kiesVoorbeeld('worp');
