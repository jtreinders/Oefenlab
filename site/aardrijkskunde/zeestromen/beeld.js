// Bak zeewater die zinkt, zweeft of drijft. Richting en tempo volgen het verschil in dichtheid uit model.js.
import { INKT, toeval, tekst } from '../beweging.js';
const kleur = T => { const f = Math.max(0, Math.min(1, (T + 1.5) / 29.5)), m = (a, b) => Math.round(a + (b - a) * f); return `rgb(${m(40, 222)} ${m(90, 96)} ${m(190, 60)})`; };
// het vergrootglas: koud water heeft deeltjes dichter bij elkaar, zout telt mee als witte stip (allebei sterk overdreven)
function loep(cx, cy, r, T, S, t, naam) {
  const hok = 21 + (T + 1.5) * .34, tril = 1 + (T + 1.5) * .16, id = `loep${cx}`; let s = `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${r}" fill="#dff1fa"/><g clip-path="url(#${id})">`, n = 0;
  for (let y = -r; y <= r; y += hok * .87) for (let x = -r + (n++ % 2) * hok / 2; x <= r; x += hok) { const q = x * 7 + y * 3; s += `<circle cx="${(cx + x + Math.sin(t * 5 + q) * tril).toFixed(1)}" cy="${(cy + y + Math.cos(t * 4.3 + q) * tril).toFixed(1)}" r="8" fill="#5aa9cf" stroke="${INKT}" stroke-width="1"/>`; }
  const z = Math.round((S - 28) * 2); for (let i = 0; i < z; i++) { const h = i * 2.4, d = r * .9 * Math.sqrt((i + .5) / 20); s += `<circle cx="${(cx + Math.cos(h) * d + Math.sin(t * 3 + i) * tril).toFixed(1)}" cy="${(cy + Math.sin(h) * d).toFixed(1)}" r="6" fill="#fff" stroke="${INKT}" stroke-width="2.4"/>`; }
  return s + `</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INKT}" stroke-width="5"/>` + tekst(cx, cy + r + 28, naam, { a: 'middle', m: 22 });
}
export function bak(T, S, omg, d, t, begin) {
  const zweef = Math.abs(d) < .05, v = zweef ? 0 : Math.sign(d) * (22 + 46 * Math.sqrt(Math.min(6, Math.abs(d)))), eind = d > 0 ? 334 : 136, weg = Math.max(0, t - begin - .8), y = zweef ? 235 : d > 0 ? Math.min(eind, 235 + v * weg) : Math.max(eind, 235 + v * weg), stil = y === eind, plat = stil ? Math.min(1, (weg - Math.abs((eind - 235) / v)) / 2) : 0, rx = 56 + plat * 150, ry = 44 - plat * 22, k = kleur(T);
  let s = `<rect width="900" height="430" fill="#eef6fb"/><path d="M20 78Q70 72 120 78T220 78T320 78T420 78T520 78V384H20Z" fill="${kleur(omg.T)}" opacity=".72"/><path d="M20 40V384H520V40" fill="none" stroke="${INKT}" stroke-width="6"/>`;
  let vorm = ''; for (let i = 0; i <= 24; i++) { const h = i / 24 * Math.PI * 2, w = 1 + Math.sin(h * 3 + t * 2) * .05 * (1 - plat); vorm += `${i ? 'L' : 'M'}${(270 + Math.cos(h) * rx * w).toFixed(1)} ${(y + (d > 0 ? 24 : -24) * plat + Math.sin(h) * ry * w).toFixed(1)}`; }
  s += `<path d="${vorm}Z" fill="${k}" stroke="#fff" stroke-width="5"/>`;
  if (!zweef && Math.abs(eind - y) > 48) { const p = Math.sign(d), y0 = y + p * 56; s += `<path d="M270 ${y0}v${p * 34}m-13 ${-p * 15}l13 ${p * 15}l13 ${-p * 15}" fill="none" stroke="#fff" stroke-width="7"/>`; }
  s += tekst(270, 32, zweef ? 'even zwaar: het blijft zweven' : d > 0 ? 'zwaarder: het zinkt' : 'lichter: het drijft', { a: 'middle', m: 24 }) + tekst(270, 414, 'zee van opzij', { a: 'middle', m: 21 });
  return s + loep(630, 190, 88, T, S, t, 'jouw water') + loep(815, 190, 78, omg.T, omg.S, t, 'de zee') + tekst(720, 384, 'blauw: water · wit: zout', { a: 'middle', m: 21 });
}
