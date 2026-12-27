/* De glasplaat — bij R of S en De wig-streeptekening (Stereochemie). Op een glasplaat staan 1, 2 en 3; groep 4 steekt er aan de achterkant uit.
   Je loopt om de plaat heen. Van achteren gezien loopt dezelfde route 1 → 2 → 3 de andere kant op. De draairichting wordt niet ingevuld:
   `richting` rekent haar uit de getekende punten. Geen DOM. Getest met: node --test bronnen/tests/uitleghulp-ronde-8.test.mjs */
const INKT = '#16233b', VAK = '#6d28d9', ZACHT = '#4f5a6e', GRIJS = '#8a94a6';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1), G = Math.PI / 180;
export const FASEN = 4;
/** Plek van 1, 2 en 3 op de plaat, in graden met de klok mee vanaf boven, zoals je ze van voren ziet. */
export const HOEKEN = [0, 120, 240], R = 78;
const PX = 180, PY = 128;
/** Projectie: de kijker is `stand` graden om de plaat heen gelopen (0 = ervoor, 180 = erachter). z > 0 = naar de kijker toe. */
export function plek(k, stand) { const h = HOEKEN[k] * G, x = Math.sin(h) * R, y = -Math.cos(h) * R; return { x: x * Math.cos(stand * G), y, z: x * Math.sin(stand * G) }; }
/** Groep 4 zit in het midden, achter de plaat (z = −R bij stand 0). */
export function vier(stand, l = 70) { return { x: l * Math.sin(stand * G), y: 0, z: -l * Math.cos(stand * G) }; }
/** Draairichting van 1 → 2 → 3 zoals de kijker haar ziet: 'met' of 'tegen' de klok. */
export function richting(stand) { const [a, b, c] = [0, 1, 2].map(k => plek(k, stand)), o = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x); return Math.abs(o) < 1e-6 ? null : o > 0 ? 'met' : 'tegen'; }
export function toestand(t) { const p = klem(t) * 3, f = Math.min(3, Math.floor(p + .5)); return { fase: f, stand: f < 1 ? 0 : 180 * glad(deel(p, .5, .94)), boog: f === 0 ? 1 : f === 1 ? 0 : glad(deel(p, 1.5, 1.94)), eind: f === 3 }; }
const KLOK = { met: 'met de klok mee', tegen: 'tegen de klok in' };
export const label = stand => vier(stand).z < 0 ? (richting(stand) === 'met' ? 'R' : 'S') : (richting(stand) === 'met' ? 'S' : 'R');
export function teksten() {
  return [
    `Op een glasplaat staan 1, 2 en 3. Groep 4 zit achter de plaat, van je af. Je leest 1 → 2 → 3 ${KLOK[richting(0)]}. Dat is ${label(0)}.`,
    'Nu loop je om de plaat heen. Aan de plaat zelf verandert niets.',
    `Je staat erachter. Groep 4 wijst nu naar je toe. Dezelfde route 1 → 2 → 3 gaat nu ${KLOK[richting(180)]}.`,
    `Het is nog steeds dezelfde plaat, dus nog steeds ${label(180)}. Lees je af terwijl 4 naar je toe wijst, draai je antwoord dan om.`
  ];
}
export function beeld(t) {
  const S = toestand(t), st = S.stand, c = Math.cos(st * G), v = vier(st), rx = Math.max(3, Math.abs(c) * 104), voor = v.z > 0;
  const stok = `<g data-vier="${voor ? 'voor' : 'achter'}"><line x1="${PX}" y1="${PY}" x2="${f1(PX + v.x)}" y2="${f1(PY + v.y)}" stroke="${GRIJS}" stroke-width="7" stroke-linecap="round"/><circle cx="${f1(PX + v.x)}" cy="${f1(PY + v.y)}" r="${f1(17 + v.z / 14)}" fill="${GRIJS}" stroke="${INKT}" stroke-width="2"/><text x="${f1(PX + v.x)}" y="${f1(PY + v.y + 6)}" font-size="17" font-weight="700" text-anchor="middle" fill="${INKT}">4</text></g>`;
  let s = '<svg viewBox="0 0 360 290" xmlns="http://www.w3.org/2000/svg" font-family="inherit">';
  const plaat = `<ellipse cx="${PX}" cy="${PY}" rx="${f1(rx)}" ry="104" fill="#dbe8f7" fill-opacity=".72" stroke="${INKT}" stroke-width="2"/>`;
  s += voor ? plaat : stok + plaat;
  // de route 1 → 2 → 3 over de plaat (240 graden)
  if (S.boog > 0) { const n = 40, pts = []; for (let i = 0; i <= n; i++) { const h = (16 + (208 * i / n) * S.boog) * G; pts.push([PX + Math.sin(h) * 48 * c, PY - Math.cos(h) * 48]); }
    const [a, b] = [pts.at(-3), pts.at(-1)], q = Math.atan2(b[1] - a[1], b[0] - a[0]), pp = w => `${f1(b[0] - 13 * Math.cos(q + w))} ${f1(b[1] - 13 * Math.sin(q + w))}`;
    s += `<polyline data-boog points="${pts.map(x => x.map(f1).join(',')).join(' ')}" fill="none" stroke="${VAK}" stroke-width="4"/><path d="M${f1(b[0])} ${f1(b[1])}L${pp(.5)}L${pp(-.5)}z" fill="${VAK}" stroke="${VAK}" stroke-width="2" stroke-linejoin="round"/>`; }
  for (let k = 0; k < 3; k++) { const p = plek(k, st); s += `<g data-groep="${k + 1}"><circle cx="${f1(PX + p.x)}" cy="${f1(PY + p.y)}" r="17" fill="#fff" stroke="${VAK}" stroke-width="3"/><text x="${f1(PX + p.x)}" y="${f1(PY + p.y + 6)}" font-size="18" font-weight="700" text-anchor="middle" fill="${INKT}">${k + 1}</text></g>`; }
  if (voor) s += stok;
  const zin = S.fase === 1 ? 'je loopt eromheen' : `${st < 90 ? 'van voren' : 'van achteren'}: ${KLOK[richting(st)]}`;
  s += `<text x="180" y="262" font-size="16" font-weight="700" text-anchor="middle" fill="${INKT}" data-lees="">${zin}</text>`;
  if (S.eind) s += `<text x="180" y="284" font-size="15" text-anchor="middle" fill="${ZACHT}">4 wijst naar je toe: draai om → ${label(st)}</text>`;
  return { svg: s + '</svg>', tekst: teksten()[S.fase] };
}
export function glasAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 23000, fasen: FASEN, naam: 'Een glasplaat met 1, 2 en 3 en groep 4 erachter. Je ziet hem eerst van voren en dan van achteren.', teken: t => beeld(t) };
}
