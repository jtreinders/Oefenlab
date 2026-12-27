// Gedeelde bouwstenen voor bewegende tekeningen in de aardrijkskundelabs.
// Eén klok voor alle tekeningen: pauze geldt overal, en de film staat stil als je hem niet ziet of als minder beweging aan staat.
export const INKT = '#1d211c', WATER = '#5aa9cf', DIEP = '#2f7da6';
const rustig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let tijd = 3, stil = null;
export const klok = () => tijd;
export const terug = t => { tijd = t; };
// plaats in de html van toon(): filmvak('Beschrijving', hoogte). Start daarna film(teken).
export const filmvak = (naam, hoogte = 420) => `<div class="film"><svg viewBox="0 0 900 ${hoogte}" role="img" aria-label="${naam}"></svg><button type="button" class="chipbtn filmknop"></button></div>`;
export function film(teken) { // teken(t, dt) geeft de inhoud van de svg terug
  const vak = document.querySelector('#grafiek .film'); if (!vak) return;
  const svg = vak.querySelector('svg'), knop = vak.querySelector('button'); if (stil === null) stil = rustig();
  let vorig = 0, zicht = true, loopt = false; if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { zicht = e.isIntersecting; }).observe(svg);
  const zet = () => { knop.textContent = stil ? '▶ Afspelen' : 'Pauze'; };
  const tik = nu => { if (!vak.isConnected || stil) { loopt = false; return; } const dt = Math.max(0, Math.min(.05, (nu - vorig) / 1000)); vorig = nu; if (zicht && !document.hidden) { tijd += dt; svg.innerHTML = teken(tijd, dt); } requestAnimationFrame(tik); };
  const start = () => { if (!stil && !loopt) { loopt = true; vorig = performance.now(); requestAnimationFrame(tik); } };
  knop.onclick = () => { stil = !stil; zet(); start(); }; svg.innerHTML = teken(tijd, 0); zet(); start();
}
/* ---------- lijnen en stippen: teken de waterweg en laat de stippen over dezelfde punten lopen ---------- */
export const lijnpad = l => 'M' + l.map(p => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');
const lang = l => l.slice(1).map((p, i) => Math.hypot(p[0] - l[i][0], p[1] - l[i][1]));
export const lengte = l => lang(l).reduce((a, b) => a + b, 0);
export function opLijn(l, d) { const s = lang(l); let i = 0; while (i < s.length - 1 && d > s[i]) d -= s[i++]; const f = Math.max(0, Math.min(1, d / (s[i] || 1))); return [l[i][0] + (l[i + 1][0] - l[i][0]) * f, l[i][1] + (l[i + 1][1] - l[i][1]) * f]; }
export const stip = (x, y, r, k, o = 1) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${k}" stroke="${INKT}" stroke-width=".8" opacity="${o}"/>`;
// n stippen verdeeld over een lijn, met snelheid v (eenheden per seconde); breed = hoe ver ze naast de lijn mogen
export function stroom(l, n, t, { v = 60, r = 4, kleur = '#fff', breed = 0 } = {}) { const L = lengte(l); let s = ''; n = Math.round(n); for (let i = 0; i < n; i++) { const [x, y] = opLijn(l, (i / n * L + t * v) % L), z = ((i * .618) % 1 - .5) * breed; s += stip(x + z * .3, y + z, r, kleur); } return s; }
// vaste getallen tussen 0 en 1; elke reeks k is onafhankelijk van de andere, zodat stippen niet in rijen staan
export const toeval = (i, k = 0) => { let h = Math.imul(i + 1, 374761393) + Math.imul(k + 7, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export const tekst = (x, y, t, { m = 22, a = 'start', k = INKT, rand = '#fff' } = {}) => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-size:calc(var(--bs,1)*${m}px);font-weight:700;fill:${k};stroke:${rand};stroke-width:5px;paint-order:stroke">${t}</text>`;
export const plant = (x, y, s = 1, k = '#4f8f3d') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-58" stroke="${k}" stroke-width="6"/><path d="M0 -18Q-26 -24 -32 -46Q-8 -44 0 -26M0 -30Q26 -36 32 -58Q8 -56 0 -38M0 -48Q-18 -58 -16 -78Q2 -70 0 -52" fill="${k}" stroke="${INKT}" stroke-width="1.5"/></g>`;
export const wortels = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#efe0c0" stroke-width="3.5" stroke-linecap="round"><path d="M0 0V62M0 14Q-22 22 -30 48M0 14Q22 22 30 48M0 34Q-12 44 -14 66M0 34Q12 44 14 66"/></g>`;
export const huisje = (x, y, s = 1, k = '#d9a583') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-22" y="-30" width="44" height="30" fill="${k}" stroke="${INKT}" stroke-width="2"/><path d="M-28 -30L0 -54L28 -30Z" fill="#a45a39" stroke="${INKT}" stroke-width="2"/><rect x="-6" y="-18" width="12" height="18" fill="#6c8794"/></g>`;
export const boom = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-4 0V-26H4V0Z" fill="#6b4a2d" stroke="${INKT}" stroke-width="1.5"/><circle cy="-44" r="24" fill="#3f8a3c" stroke="${INKT}" stroke-width="1.5"/></g>`;
export const wolk = (x, y, s = 1, k = '#8d99a8') => `<path transform="translate(${x} ${y}) scale(${s})" d="M-70 20Q-92 18 -86 -4Q-80 -22 -58 -18Q-50 -46 -18 -42Q4 -62 32 -42Q62 -44 64 -18Q90 -16 84 6Q82 20 64 20Z" fill="${k}" stroke="${INKT}" stroke-width="2"/>`;
// de echte foto eronder, als vergelijking
export const echt = f => `<details class="echt"><summary>Zo ziet het er in het echt uit</summary><img src="foto/${f.f}" alt="${f.zie}" loading="lazy"><p class="small">${f.titel}. ${f.soort || 'Foto'}: <a href="${f.url}">${f.maker}</a> · ${f.lic}</p></details>`;
export const legenda = rijen => `<p class="sleutel">${rijen.map(([k, t]) => `<span><i class="rond" style="background:${k}"></i>${t}</span>`).join('')}</p>`;
/* ---------- een lijn op een kaart die zelf stroomt: geef de lijn de klasse vaart, zet vaartknop() eronder en roep vaart() aan ---------- */
export const vaartknop = () => '<p class="vaartknop"><button type="button" class="chipbtn"></button></p>';
export function vaart() { const k = document.querySelector('.vaartknop button'); if (!k) return; if (stil === null) stil = rustig();
  const zet = () => { k.textContent = stil ? '▶ Afspelen' : 'Pauze'; document.querySelectorAll('.vaart').forEach(p => { p.style.animationPlayState = stil ? 'paused' : 'running'; }); }; k.onclick = () => { stil = !stil; zet(); }; zet(); }
