/* Rekenmodellen: scrollcompressor en thermostatisch expansieventiel, koudemiddel propaan (geen DOM).
 * Getest in bronnen/techniek-c1/model.test.mjs.
 *
 * Scroll: twee gelijke evolventen, de tweede 180° gedraaid en verschoven over de baanstraal r = a(π − 2·α0).
 * Een punt op een wand: a[(cos φ, sin φ) + (φ − φ0)(sin φ, −cos φ)], met φ0 = −α0 (buitenkant) of +α0 (binnenkant).
 * De wanden raken elkaar waar de normaal (sin φ, −cos φ) langs de verschuiving ligt. Zo ontstaan paren gesloten kamers.
 */
import {druk} from './kern.js';

const TAU = Math.PI * 2, mod = (x, n) => ((x % n) + n) % n;
export const S = {a: 7.2, dik: .5, begin: 2.2, eind: 2.2 + 2.62 * TAU, B: .03, schaal: .00036};    // a in tekeneenheden; B = wandhoogte (m); schaal = m per eenheid
export const BAAN = S.a * (Math.PI - 2 * S.dik);
export const wandpunt = (phi, kant, draai = 0, dx = 0, dy = 0) => {
  const f0 = kant === 'buiten' ? -S.dik : S.dik, l = phi - f0, k = draai ? -1 : 1;
  return [k * S.a * (Math.cos(phi) + l * Math.sin(phi)) + dx, k * S.a * (Math.sin(phi) - l * Math.cos(phi)) + dy];
};
/** Verschuiving van het bewegende spiraal bij ashoek theta (rad). De hoek loopt terug, zodat de kamers naar binnen gaan. */
export const baan = theta => [BAAN * Math.cos(-theta), BAAN * Math.sin(-theta)];
const oppervlak = q => Math.abs(q.reduce((s, [x, y], i) => { const [u, w] = q[(i + 1) % q.length]; return s + x * w - u * y; }, 0)) / 2;
/** Gesloten kamer van contacthoek c tot c + 2π. welk 0: vaste binnenkant tegen bewegende buitenkant; welk 1: andersom. */
export function kamer(c, welk, dx, dy, k = 48) {
  const rij = (van, kant, draai, x, y) => Array.from({length: k + 1}, (_, i) => wandpunt(van + TAU * i / k, kant, draai, x, y));
  return welk === 0 ? [...rij(c, 'binnen', 0, 0, 0), ...rij(c - Math.PI, 'buiten', 1, dx, dy).reverse()]
    : [...rij(c, 'binnen', 1, dx, dy), ...rij(c - Math.PI, 'buiten', 0, 0, 0).reverse()];
}
const SLUIT = S.eind - TAU, OPEN = S.begin + Math.PI;                                  // contacthoek bij het afsluiten en bij het openen naar het midden
const opp = c => { const th = Math.PI / 2 - c, [x, y] = baan(th); return oppervlak(kamer(c, 0, x, y)); };
const A0 = opp(SLUIT), A1 = opp(OPEN);
/** De oppervlakte neemt lineair af met de contacthoek (eigenschap van de evolvente). */
export const kameropp = c => A1 + (A0 - A1) * (c - OPEN) / (SLUIT - OPEN);
export const INGEBOUWD = A0 / A1, N = 1.13;                                             // ingebouwde volumeverhouding; polytropische exponent propaan
export function scroll(p, t = 0) {
  const theta = mod(t, 1) * TAU, [dx, dy] = baan(theta), pz = druk(p.koud), pp = druk(p.warm), pi = pz * INGEBOUWD ** N;
  // Vaste binnenkant: normaal bij c ligt langs de verschuiving, dus c = π/2 − theta (+ hele rondes). De tweede kamer ligt er recht tegenover.
  const kamers = []; for (let k = 0; k < 6; k++) { const c = Math.PI / 2 - theta + TAU * k; if (c >= OPEN && c <= SLUIT) kamers.push({c, V: kameropp(c) / A0, p: Math.min(pz * (A0 / kameropp(c)) ** N, 60)}); }
  const volume = 2 * A0 * S.schaal ** 2 * S.B * 1e6;                                    // aangezogen volume per omwenteling, cm³
  const debiet = volume * p.rpm / 60 / 1000;                                            // L/s
  const verschil = pi / pp;
  return {theta, dx, dy, pz, pp, pi, kamers, volume, debiet, ingebouwd: INGEBOUWD, nodig: pp / pz,
    oordeel: verschil < .92 ? 'Te weinig samengeperst' : verschil > 1.08 ? 'Te ver samengeperst' : 'Past goed',
    midden: pp, omwentelingen: (SLUIT - OPEN) / TAU};
}

/* ---- Thermostatisch expansieventiel ----
 * De voeler zit op de zuigleiding en is gevuld met propaan. Zijn druk duwt het membraan open.
 * De verdamperdruk en de veer duwen het dicht. Meer opening geeft meer koudemiddel en dus minder oververhitting.
 */
export const GOLF = 6, TV = 24;                                                          // K oververhitting van dicht naar open; hoogste oververhitting (lucht − koudemiddel)
export const FOUT = ['Voeler zit goed', 'Voeler los in warme lucht', 'Voeler lekgeslagen'];
export function ventiel(p) {
  const belasting = p.warmte / 100, stand = sh => Math.min(1, Math.max(0, (sh - p.veer) / GOLF));
  // Oververhitting die hoort bij een opening: vol verdampt bij opening = belasting; daaronder droogt de spiraal eerder.
  const oververhitting = open => Math.max(0, TV * (1 - Math.min(1, open / (belasting * 1.15))));
  let open;
  if (p.fout === FOUT[1]) open = 1;
  else if (p.fout === FOUT[2]) open = 0;
  else { let a = 0, b = 1; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (stand(oververhitting(m)) > m) a = m; else b = m; } open = (a + b) / 2; }
  const sh = oververhitting(open), nat = Math.min(1, open / (belasting * 1.15)), pe = druk(p.tv), tVoeler = p.fout === FOUT[1] ? p.tv + TV + 6 : p.tv + sh;
  const pv = p.fout === FOUT[2] ? 1 : druk(tVoeler), veer = druk(p.tv + p.veer + GOLF * open) - pe, vloeistof = open > belasting * 1.15;
  return {open, sh, nat, pe, pv, veer, tVoeler, zuig: p.tv + sh, vloeistof, vermogen: Math.min(open, belasting * 1.02) * 8,
    toestand: vloeistof ? 'Vloeistof naar de compressor' : open < .02 ? 'Verdamper krijgt niets' : sh > 14 ? 'Verdamper te weinig gevuld' : 'Alleen damp naar de compressor'};
}
