/* =====================================================================
   Redoxreacties – animatie van de elektronenoverdracht
   Links de reductordeeltjes, rechts de oxidatordeeltjes, in de verhouding
   van de totaalreactie. De elektronen vliegen één voor één van reductor
   naar oxidator; daarna veranderen de deeltjes in hun producten.
   Pauzeknop en 'opnieuw'; bij prefers-reduced-motion start hij niet vanzelf.
   ===================================================================== */
import {zijde} from './model.js';

const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const breed = t => 1.12 * [...t].reduce((s, c) => s + (/[₀-₉⁰-⁹⁺⁻]/.test(c) ? 9 : c === ' ' ? 6 : /[A-Z]/.test(c) ? 15 : 12.5), 0) + 30;
const NS = 'http://www.w3.org/2000/svg';
let actief = null;
export function stop() { if (actief) { cancelAnimationFrame(actief.raf); actief = null; } }

/* ox en red: halfreacties uit de tabel; tot: uitkomst van totaal() */
export function start(el, ox, red, tot, o = {}) {
  stop();
  const W = 640, nR = tot.b, nO = tot.a, hoogte = Math.max(nR, nO);
  const H = Math.max(400, 150 + hoogte * 66);
  const yR = i => 120 + (i + .5) * (H - 190) / nR, yO = i => 120 + (i + .5) * (H - 190) / nO;
  const XR = 140, XO = 480;
  const redVoor = zijde(red.rechts), redNa = zijde(red.links), oxVoor = zijde(ox.links), oxNa = zijde(ox.rechts);
  const k = tot.k, perR = red.e, perO = ox.e;
  let s = `<svg xmlns="${NS}" viewBox="0 0 ${W} ${H}" class="rx-svg rx-anim" role="img" aria-label="${esc(`${nR} keer ${redVoor} geeft in totaal ${k} elektronen aan ${nO} keer ${oxVoor}`)}">`;
  s += `<text class="rx-kop" x="${XR}" y="40" text-anchor="middle">reductor: staat e⁻ af</text><text class="rx-kop" x="${XO}" y="40" text-anchor="middle">oxidator: neemt e⁻ op</text>`;
  s += `<text class="rx-noot" x="${XR}" y="64" text-anchor="middle">${nR} × (${esc(redVoor)} → ${esc(redNa)} + ${perR} e⁻)</text><text class="rx-noot" x="${XO}" y="64" text-anchor="middle">${nO} × (${esc(oxVoor)} + ${perO} e⁻ → ${esc(oxNa)})</text>`;
  const pil = (x, y, voor, na, cls, id) => {
    const w = Math.max(breed(voor), breed(na), 70);
    return `<g id="${id}"><rect class="rx-pil ${cls}" x="${x - w / 2}" y="${y - 26}" width="${w}" height="52" rx="26"/><text class="rx-pt voor" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">${esc(voor)}</text><text class="rx-pt na" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" opacity="0">${esc(na)}</text></g>`;
  };
  for (let i = 0; i < nR; i++) s += pil(XR, yR(i), redVoor, redNa, 'red', `ar${i}`);
  for (let i = 0; i < nO; i++) s += pil(XO, yO(i), oxVoor, oxNa, 'ox', `ao${i}`);
  // elektronen: begin bij de reductor, eind bij de oxidator
  const el2 = [];
  for (let j = 0; j < k; j++) {
    const r = Math.floor(j / perR), q = Math.floor(j / perO), jr = j % perR, jo = j % perO;
    const bx = XR + Math.max(breed(redVoor), 70) / 2 + 16, by = yR(r) + (jr - (perR - 1) / 2) * 21;
    const ex = XO - Math.max(breed(oxVoor), 70) / 2 - 16, ey = yO(q) + (jo - (perO - 1) / 2) * 17;
    el2.push({bx, by, ex, ey, cx: (bx + ex) / 2, cy: Math.min(by, ey) - 50 - (j % 3) * 12});
    s += `<g class="rx-el" id="ae${j}" transform="translate(${bx} ${by})"><circle r="10"/><text text-anchor="middle" dominant-baseline="central">−</text></g>`;
  }
  s += `<text class="rx-status" id="astatus" x="${W / 2}" y="${H - 28}" text-anchor="middle"></text></svg>`;
  el.innerHTML = `<div class="rx-animwrap">${s}<div class="rx-knoppen"><button type="button" class="btn sec klein" id="apauze">Pauze</button><button type="button" class="btn sec klein" id="aopnieuw">Opnieuw</button></div></div>`;
  const $ = id => el.querySelector('#' + id), status = $('astatus');
  const T0 = 700, STAP = Math.max(220, 2600 / k), VLUCHT = 900, TEIND = T0 + (k - 1) * STAP + VLUCHT, TOT = TEIND + 900;
  const st = {t: 0, laatst: null, pauze: !!o.stil, raf: 0};
  const zet = t => {
    el2.forEach((e, j) => {
      const u = Math.min(1, Math.max(0, (t - T0 - j * STAP) / VLUCHT)), v = u * u * (3 - 2 * u);
      const x = (1 - v) ** 2 * e.bx + 2 * (1 - v) * v * e.cx + v * v * e.ex, y = (1 - v) ** 2 * e.by + 2 * (1 - v) * v * e.cy + v * v * e.ey;
      $('ae' + j).setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      $('ae' + j).setAttribute('opacity', t > TEIND + 300 ? Math.max(0, 1 - (t - TEIND - 300) / 400).toFixed(2) : 1);
    });
    const f = Math.min(1, Math.max(0, (t - TEIND) / 600));
    for (const g of el.querySelectorAll('.rx-pt.voor')) g.setAttribute('opacity', (1 - f).toFixed(2));
    for (const g of el.querySelectorAll('.rx-pt.na')) g.setAttribute('opacity', f.toFixed(2));
    for (const g of el.querySelectorAll('.rx-pil')) g.classList.toggle('klaar', f > .5);
    const n = el2.filter((e, j) => t >= T0 + j * STAP + VLUCHT).length;
    status.textContent = t < T0 ? `${redVoor} gaat elektronen afstaan aan ${oxVoor}…` : f < 1 ? `${n} van ${k} elektronen overgedragen` : `Klaar: ${tot.vgl}`;
  };
  const tick = nu => {
    if (st.laatst === null) st.laatst = nu;
    if (!st.pauze) st.t = Math.min(TOT, st.t + (nu - st.laatst));
    st.laatst = nu; zet(st.t);
    if (st.t < TOT) st.raf = requestAnimationFrame(tick); else { $('apauze').disabled = true; }
    if (actief) actief.raf = st.raf;
  };
  $('apauze').onclick = () => { st.pauze = !st.pauze; $('apauze').textContent = st.pauze ? 'Verder' : 'Pauze'; };
  $('aopnieuw').onclick = () => { st.t = 0; st.pauze = false; st.laatst = null; $('apauze').disabled = false; $('apauze').textContent = 'Pauze'; cancelAnimationFrame(st.raf); actief = st; st.raf = requestAnimationFrame(tick); };
  actief = st;
  if (st.pauze) { st.t = 0; zet(0); $('apauze').textContent = 'Afspelen'; status.textContent = 'Tik op Afspelen om de elektronen te zien bewegen.'; }
  st.raf = requestAnimationFrame(tick);
}
