/* Langs de binding kijken — bij De Newman-projectie (Conformaties). Ethaan in 3D, eerst van opzij; daarna draait de kijker tot hij langs C–C kijkt.
   De plekken van de atomen komen uit de tetraëderhoek en een tweevlakshoek van 60°; de projectie is één draaiing.
   Geen DOM. Getest met: node --test bronnen/tests/uitleghulp-ronde-8.test.mjs */
const INKT = '#16233b', VOOR = '#6d28d9', ACHTER = '#b45309';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1), G = Math.PI / 180;
export const FASEN = 4;
const CC = 92, CH = 66, TET = Math.acos(-1 / 3), PHI = 60;   // px; de C–C-as is de z-as, het voorste C-atoom ligt bij +z
/** De atomen van ethaan. h = hoek in de Newman-projectie, graden met de klok mee vanaf boven. */
export const ATOMEN = [{ id: 'C1', el: 'C', kant: 'voor', p: [0, 0, CC / 2] }, { id: 'C2', el: 'C', kant: 'achter', p: [0, 0, -CC / 2] },
  ...[0, 1, 2].flatMap(k => [['voor', 1, 0], ['achter', -1, PHI]].map(([kant, z, d]) => { const h = (120 * k + d) * G, r = CH * Math.sin(TET), dz = -CH * Math.cos(TET); return { id: `H${kant}${k}`, el: 'H', kant, h: 120 * k + d, p: [Math.sin(h) * r, -Math.cos(h) * r, z * (CC / 2 + dz)] }; }))];
/** Projectie: stand 90 = van opzij, 0 = recht langs de binding (het voorste C-atoom het dichtst bij). z > 0 is dichterbij. */
export function projectie([x, y, z], stand) { const c = Math.cos(stand * G), s = Math.sin(stand * G); return { x: x * c - z * s, y, z: x * s + z * c }; }
export function toestand(t) { const p = klem(t) * 3, f = Math.min(3, Math.floor(p + .5)); return { fase: f, stand: 62 * (1 - .5 * glad(deel(p, .5, .94)) - .5 * glad(deel(p, 1.5, 1.94))), teken: glad(deel(p, 2.5, 2.94)) }; }
export const teksten = () => [
  'Ethaan, bijna van opzij. Het paarse C-atoom is straks het voorste, het oranje het achterste. Je ziet de C–C-binding als een stok.',
  'Draai het molecuul naar je toe. De stok lijkt korter te worden.',
  'Nu kijk je recht langs de stok. Het voorste C-atoom zit precies voor het achterste: je ziet er nog maar één.',
  'Zo teken je het. Het voorste C-atoom is een punt, het achterste een cirkel eromheen. Voorste bindingen beginnen in het midden, achterste aan de rand.'
];
const CX = 180, CY = 130, KL = { voor: VOOR, achter: ACHTER };
export function beeld(t) {
  const S = toestand(t), P = Object.fromEntries(ATOMEN.map(a => [a.id, { ...a, ...projectie(a.p, S.stand) }])), rCirkel = 34;
  let s = '<svg viewBox="0 0 360 262" xmlns="http://www.w3.org/2000/svg" font-family="inherit">';
  const X = q => CX + q.x, Y = q => CY + q.y, delen = [];
  if (S.teken < 1) {
    // een stok loopt van rand tot rand van de bolletjes (ra en rb zijn hun stralen), zodat er geen lijn door een letter loopt
    const punt = (a, b, d) => { const l = Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z), f = d / l; return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, z: a.z + (b.z - a.z) * f }; };
    const stok = (p, q, k, br, ra, rb, a = punt(p, q, ra), b = punt(q, p, rb)) => ({ z: (a.z + b.z) / 2, s: `<line x1="${f1(X(a))}" y1="${f1(Y(a))}" x2="${f1(X(b))}" y2="${f1(Y(b))}" stroke="${k}" stroke-width="${br}" stroke-linecap="round"/>` });
    delen.push(stok(P.C1, P.C2, INKT, 8, 17, 17));
    for (const a of Object.values(P)) { if (a.el === 'H') delen.push(stok(a.kant === 'voor' ? P.C1 : P.C2, a, KL[a.kant], 5, 17, 12));
      const r = (a.el === 'C' ? 19 : 13) * (1 + a.z / 700); delen.push({ z: a.z + .1, s: `<g data-atoom="${a.id}"><circle cx="${f1(X(a))}" cy="${f1(Y(a))}" r="${f1(r)}" fill="${a.el === 'C' ? KL[a.kant] : '#fff'}" stroke="${KL[a.kant]}" stroke-width="2.5"/>${a.el === 'H' ? `<text x="${f1(X(a))}" y="${f1(Y(a) + 5)}" font-size="15" font-weight="700" text-anchor="middle" fill="${KL[a.kant]}">H</text>` : ''}</g>` }); }
    s += `<g opacity="${f1(1 - S.teken)}">${delen.sort((a, b) => a.z - b.z).map(d => d.s).join('')}</g>`;
  }
  if (S.teken > 0) {
    const straal = (a, r0, r1) => { const h = a.h * G, q = r => `${f1(CX + Math.sin(h) * r)} ${f1(CY - Math.cos(h) * r)}`; return `<path data-streep="${a.kant}" d="M${q(r0)}L${q(r1)}" stroke="${KL[a.kant]}" stroke-width="4" fill="none"/><text x="${f1(CX + Math.sin(h) * (r1 + 14))}" y="${f1(CY - Math.cos(h) * (r1 + 14) + 6)}" font-size="17" font-weight="700" text-anchor="middle" fill="${KL[a.kant]}">H</text>`; };
    const H = k => ATOMEN.filter(a => a.el === 'H' && a.kant === k);
    s += `<g opacity="${f1(S.teken)}">${H('achter').map(a => straal(a, rCirkel, 78)).join('')}<circle data-cirkel="" cx="${CX}" cy="${CY}" r="${rCirkel}" fill="#fff" stroke="${ACHTER}" stroke-width="4"/>${H('voor').map(a => straal(a, 0, 78)).join('')}<circle cx="${CX}" cy="${CY}" r="6" fill="${VOOR}"/></g>`;
  }
  s += `<text x="14" y="252" font-size="15" font-weight="700" fill="${VOOR}">voorste C</text><text x="346" y="252" font-size="15" font-weight="700" text-anchor="end" fill="${ACHTER}">achterste C</text>`;
  return { svg: s + '</svg>', tekst: teksten()[S.fase] };
}
export function langsAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 23000, fasen: FASEN, naam: 'Ethaan draait van een zijaanzicht naar het aanzicht langs de C–C-binding en wordt dan een Newman-projectie.', teken: t => beeld(t) };
}
