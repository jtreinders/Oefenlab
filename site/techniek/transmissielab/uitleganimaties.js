/* Animatie bij de hulpknoppen van Overbrengingen: meerennen met een draaimolen voor je opstapt (synchroniseren). */
import { INKT, VAK, ZACHT, TWEE, DONKER, f1, tekst, lijn, rond, maak, klem, registreer } from '../mechanismenlab/animatiebasis.js';

const W = 2.6;   // hoek van de draaimolen per beeld, in rad
/** Snelheid van de renner (deel van de draaimolen) en de twee hoeken op moment p. De renner versnelt gelijkmatig tussen p = 0,5 en 1. */
export function lopen(p) {
  const v = klem((p - .5) * 2), molen = W * p, staan = W * .75;
  return { v, molen, jij: p < .5 ? staan : p < 1 ? staan + W * (p - .5) ** 2 : molen };
}
export const draaimolen = maak({
  duur: 20000, hoogte: 240, naam: 'Van boven: je rent mee met een draaimolen tot je even snel gaat en stapt dan op.',
  teksten: [
    'De draaimolen draait en jij staat stil. Spring je er nu op, dan krijg je een harde ruk.',
    'Ren eerst mee, tot je net zo snel gaat als het paardje.',
    'Nu blijft het paardje naast je. Je stapt er zo op, zonder ruk.',
    'Meerennen is het werk van de synchroniseerring. Opstappen is de schakelmof die over het tandwiel schuift.'
  ],
  teken(p, k) {
    const cx = 112, cy = 122, { v, molen, jij } = lopen(p), punt = (r, a) => [cx + r * Math.sin(a), cy - r * Math.cos(a)], r = 98 - 34 * k(2);
    let s = rond(cx, cy, 80, ZACHT, INKT, 3);
    for (let i = 0; i < 6; i++) { const [x, y] = punt(80, molen + i * Math.PI / 3); s += lijn(cx, cy, x, y, '#fff', 2); }
    const [px, py] = punt(k(2) > 0 ? 64 - 18 * k(2) : 64, molen), [jx, jy] = punt(r, jij);
    s += rond(cx, cy, 9, VAK) + rond(px, py, 12, VAK) + tekst(px, py + 5, 'P', { b: 1, k: '#fff' }) + rond(jx, jy, 11, TWEE) + tekst(jx, jy + 5, 'J', { b: 1 });
    const balk = (y, t, u, kl) => tekst(222, y, t, { a: 'start', b: 1 }) + `<rect x="222" y="${y + 8}" width="118" height="14" rx="4" fill="#fff" stroke="${INKT}" stroke-width="2"/><rect x="224" y="${y + 10}" width="${f1(114 * u)}" height="10" rx="2" fill="${kl}"/>`;
    s += balk(40, 'snelheid paardje (P)', 1, VAK).replace('font-size="15"', 'font-size="14"') + balk(92, 'snelheid jij (J)', v, TWEE);
    if (v >= .999) s += tekst(222, 142, 'even snel', { a: 'start', b: 1, k: DONKER });
    if (k(3) > .01) s += `<g opacity="${f1(k(3))}">${tekst(222, 178, 'P = tandwiel', { a: 'start', b: 1, k: VAK })}${tekst(222, 200, 'J = schakelmof', { a: 'start', b: 1, k: DONKER })}</g>`;
    return s;
  }
});
registreer({ 'trans-draaimolen': draaimolen });
