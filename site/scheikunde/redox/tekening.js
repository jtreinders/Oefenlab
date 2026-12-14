/* =====================================================================
   Redoxreacties – de redoxtabel tekenen (SVG als tekst)
   Links de oxidatoren, rechts de reductoren, met V₀. Aanwezige deeltjes
   vet; de sterkste oxidator en reductor omkaderd, met een elektronenpijl.
   ===================================================================== */
import {zijde, volt, TABEL} from './model.js';

const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const breed = t => 1.22 * [...t].reduce((s, c) => s + (/[₀-₉⁰-⁹⁺⁻]/.test(c) ? 6.5 : c === ' ' ? 4.5 : /[A-Z]/.test(c) ? 11 : 9), 0);
const RIJ = 34;
/* Brede tabel (bureaublad) en smalle tabel (telefoon). De smalle tabel heeft geen pijlen langs de zijkant,
   zet de kolommen dichter op elkaar en wordt op ware grootte getoond (met scrollen), zodat de tekst leesbaar blijft. */
const MATEN = {breed: {XL: 380, XR: 420, XV: 770, W: 840}, smal: {XL: 252, XR: 292, XV: 548, W: 566}};

function termen(l, aanwezig, metE) {
  const t = [...l, ...(metE ? [[metE, 'e⁻']] : [])];
  return t.map(([n, s], i) => `${i ? '<tspan class="rx-plus"> + </tspan>' : ''}<tspan class="${aanwezig.includes(s) ? 'rx-aan' : 'rx-uit'}">${n > 1 ? n + ' ' : ''}${esc(s)}</tspan>`).join('');
}
export function tabel(o = {}) {
  const {XL, XR, XV, W} = o.smal ? MATEN.smal : MATEN.breed;
  const aanwezig = o.aanwezig || [], rijen = o.alles ? TABEL : TABEL.filter(h => aanwezig.includes(h.ox) || aanwezig.includes(h.red) || h === o.ox || h === o.red);
  const H = rijen.length * RIJ + 70;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="rx-svg${o.smal ? ' rx-smal' : ''}"${o.smal ? ` width="${W}" height="${H}"` : ''} role="img" aria-label="${esc(o.label || 'redoxtabel')}">`;
  s += `<text class="rx-kop" x="${XL}" y="22" text-anchor="end">oxidator + e⁻</text><text class="rx-kop" x="${XR}" y="22">reductor</text><text class="rx-kop" x="${XV}" y="22" text-anchor="end">V₀</text>`;
  if (!o.smal) {
    s += `<line class="rx-as" x1="24" y1="${H - 30}" x2="24" y2="44" marker-end="url(#rxp)"/><text class="rx-noot" x="14" y="${H / 2}" transform="rotate(-90 14 ${H / 2})" text-anchor="middle">sterkere oxidator</text>`;
    s += `<line class="rx-as" x1="816" y1="44" x2="816" y2="${H - 30}" marker-end="url(#rxp)"/><text class="rx-noot" x="828" y="${H / 2}" transform="rotate(90 828 ${H / 2})" text-anchor="middle">sterkere reductor</text>`;
  }
  s += '<defs><marker id="rxp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="rx-pijlkop"/></marker></defs>';
  const plek = new Map();
  rijen.forEach((h, i) => {
    const y = 52 + i * RIJ, lT = [...h.links.map(x => (x[0] > 1 ? x[0] + ' ' : '') + x[1]), h.e + ' e⁻'].join(' + '), rT = h.rechts.map(x => (x[0] > 1 ? x[0] + ' ' : '') + x[1]).join(' + ');
    plek.set(h, {y, lw: breed(lT), rw: breed(rT)});
    if (i % 2) s += `<rect class="rx-band" x="${o.smal ? 0 : 40}" y="${y - RIJ / 2}" width="${o.smal ? W : 760}" height="${RIJ}"/>`;
    s += `<text class="rx-t" x="${XL}" y="${y}" text-anchor="end" dominant-baseline="central">${termen(h.links, aanwezig, h.e)}</text>`;
    s += `<text class="rx-t" x="${(XL + XR) / 2}" y="${y}" text-anchor="middle" dominant-baseline="central">⇄</text>`;
    s += `<text class="rx-t" x="${XR}" y="${y}" dominant-baseline="central">${termen(h.rechts, aanwezig, 0)}</text>`;
    s += `<text class="rx-v" x="${XV}" y="${y}" text-anchor="end" dominant-baseline="central">${volt(h.E0)}</text>`;
    if (h.voorwaarde) s += `<text class="rx-noot" x="${XV + 8}" y="${y}" dominant-baseline="central">${h.voorwaarde === 'zuur' ? 'z' : 'b'}</text>`;
  });
  if (o.ox && plek.has(o.ox)) { const p = plek.get(o.ox); s += `<rect class="rx-kader" x="${XL - p.lw - 8}" y="${p.y - 15}" width="${p.lw + 14}" height="30" rx="6"/><text class="rx-lbl" x="${XL - p.lw - 12}" y="${p.y}" text-anchor="end" dominant-baseline="central">OX</text>`; }
  if (o.red && plek.has(o.red)) { const p = plek.get(o.red); s += `<rect class="rx-kader" x="${XR - 6}" y="${p.y - 15}" width="${p.rw + 14}" height="30" rx="6"/><text class="rx-lbl" x="${XR + p.rw + 14}" y="${p.y}" dominant-baseline="central">RED</text>`; }
  if (o.ox && o.red && plek.has(o.ox) && plek.has(o.red) && o.pijl !== false) {
    const a = plek.get(o.red), b = plek.get(o.ox), x1 = XR + 4, x2 = XL - 4, ym = (a.y + b.y) / 2;
    s += `<path class="rx-e" d="M${x1} ${a.y - 8} C ${x1 + 30} ${ym}, ${x2 - 30} ${ym}, ${x2} ${b.y + 10}" marker-end="url(#rxp)"/><text class="rx-elbl" x="${XL - 14}" y="${ym + 5}" text-anchor="end">e⁻</text>`;
  }
  return s + '</svg>';
}
export const zijdeTekst = zijde;
