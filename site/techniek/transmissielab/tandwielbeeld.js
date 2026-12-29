// Tandwielen in vooraanzicht. Hoeken in radialen; bij `fase` staat er een tand op die hoek. Steekcirkel r, modulus 2r/z.
const TAU = Math.PI * 2, INK = '#22354a';
export const n1 = x => Number(x.toFixed(1));
const punt = (r, a) => `${n1(r * Math.cos(a))} ${n1(r * Math.sin(a))}`;
const tanden = (z, fase, voet, top) => {
  const s = TAU / z, p = [];
  for (let i = 0; i < z; i++) { const a = fase + i * s; p.push(punt(voet, a - s * .3), punt(top, a - s * .13), punt(top, a + s * .13), punt(voet, a + s * .3)); }
  return `M${p.join('L')}Z`;
};
/** Wiel met tanden aan de buitenkant. merk: een streep waaraan je de draaiing ziet. */
export function buitenwiel(x, y, r, z, fase, vul, naaf = r * .3, merk = true) {
  const m = 2 * r / z;
  return `<g transform="translate(${n1(x)} ${n1(y)})"><path d="${tanden(z, fase, r - 1.1 * m, r + .9 * m)}" fill="${vul}" stroke="${INK}" stroke-width="1.3"/>
    ${merk ? `<path d="M${punt(naaf, fase)}L${punt(r - 1.5 * m, fase)}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` : ''}<circle r="${n1(naaf)}" fill="#eef5fb" stroke="${INK}" stroke-width="1.5"/></g>`;
}
/** Ringwiel met tanden aan de binnenkant. */
export function ringwiel(x, y, r, z, fase, buiten, vul) {
  const m = 2 * r / z;
  return `<g transform="translate(${n1(x)} ${n1(y)})"><path fill-rule="evenodd" d="M${buiten} 0A${buiten} ${buiten} 0 1 1 ${-buiten} 0A${buiten} ${buiten} 0 1 1 ${buiten} 0Z${tanden(z, fase, r + 1.1 * m, r - .9 * m)}" fill="${vul}" stroke="${INK}" stroke-width="1.3"/>
    <path d="M${punt(r + 1.8 * m, fase)}L${punt(buiten - 2, fase)}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`;
}
/** Standen waarbij de tanden van zon, drie planeten en ring in elkaars tandgaten vallen. zon en drager: gedraaide hoek. */
export function ingrijping(zz, zr, zon, drager) {
  const zp = (zr - zz) / 2;
  const planeten = [0, 1, 2].map(i => {
    const b = drager + i * TAU / 3 - Math.PI / 2;
    const u = (b - zon) * zz / TAU;                       // plaats in de tandverdeling van de zon
    return {b, fase: b + Math.PI - (.5 - u) * TAU / zp};  // tegenover een zonnetand zit een tandgat
  });
  const {b, fase} = planeten[0], w = (b - fase) * zp / TAU;
  return {zp, planeten, ring: b - (w + .5) * TAU / zr};
}
/** Zon, drie planeten, drager en ring als één beeld. kleur: vulling per deel. */
export function planeetbeeld(x, y, straal, zz, zr, zonHoek, dragerHoek, kleur) {
  const g = ingrijping(zz, zr, zonHoek, dragerHoek), m = straal / zr, rz = zz * m, rp = g.zp * m, as = rz + rp;
  const plek = g.planeten.map(p => [x + as * Math.cos(p.b), y + as * Math.sin(p.b)]);
  return ringwiel(x, y, straal, zr, g.ring, n1(straal * 1.17), kleur.ring)
    + g.planeten.map((p, i) => buitenwiel(...plek[i], rp, g.zp, p.fase, '#e6edf2', rp * .34)).join('')
    + buitenwiel(x, y, rz, zz, zonHoek, kleur.zon, rz * .34)
    + `<path d="M${plek.map(p => p.map(n1).join(' ')).join('L')}Z" fill="none" stroke="${INK}" stroke-width="${n1(rp * .5 + 3)}" stroke-linejoin="round" opacity=".9"/><path d="M${plek.map(p => p.map(n1).join(' ')).join('L')}Z" fill="none" stroke="${kleur.drager}" stroke-width="${n1(rp * .5)}" stroke-linejoin="round"/>`
    + plek.map(p => `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${n1(rp * .18)}" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`).join('');
}
