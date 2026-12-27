/* De overgangsbaan — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, idee uit ronde 5).

   Een satelliet draait in een lage cirkelbaan. Een korte stoot vooruit maakt van de baan een ellips: het punt van de
   stoot blijft het laagste punt, de overkant komt hoger. Op het hoogste punt maakt een tweede stoot er weer een cirkel van.

   Gebruik, in uitleghulp.js van dit lab:
     import { overgangAnimatie } from './overgangsbaan.js';
     overgangAnimatie('overgangsbaan');
   Een variant is een instelling, geen kopie: overgangAnimatie('naam', { laag: 300e3, hoog: 5000e3 }).

   Het rekenmodel is dat van het lab (model.js): `vCirkel`, `visviva` en `omloop`. De plek op de ellips volgt uit de
   perkenwet (de vergelijking van Kepler). De klok loopt in alle drie de banen even snel, dus je ziet dat de satelliet
   in de hoge baan langzamer gaat. De banen en de aarde zijn op schaal.

   Geen DOM: alles draait ook in Node. Getest met: node --test bronnen/tests/gravitatie-animaties.test.mjs */
import { HL, vCirkel, visviva, omloop } from './model.js';

const INKT = '#16233b', VAK = '#c2410c', BLAUW = '#1d4fd8', GRIJS = '#5b6578', VLAM = '#f0b41e';
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), f1 = x => (+x).toFixed(1);

export const STANDAARD = { lichaam: 'aarde', laag: 400e3, hoog: 7000e3 };
export const FASEN = 5;

/** De drie banen. r in m, v in m/s, T in s. `dv1` en `dv2` zijn de twee stoten. */
export function banen(inst) {
  const m = { ...STANDAARD, ...inst }, b = HL[m.lichaam], r1 = b.R + m.laag, r2 = b.R + m.hoog, a = (r1 + r2) / 2;
  const B = { ...m, b, r1, r2, a, e: (r2 - r1) / (r2 + r1), v1: vCirkel(b, r1), vP: visviva(b, r1, a), vA: visviva(b, r2, a), v2: vCirkel(b, r2), T1: omloop(b, r1), Te: omloop(b, a), T2: omloop(b, r2) };
  return { ...B, dv1: B.vP - B.v1, dv2: B.v2 - B.vA };
}
/** De plek (m, met het hemellichaam in de oorsprong) en de snelheid (m/s) in een baan, `tijd` seconden na het begin van die baan.
    laag: begint links en komt na een halve omloop bij het punt van de stoot (rechts) · ellips: begint daar, in het laagste punt ·
    hoog: begint links, in het hoogste punt van de ellips. De satelliet draait tegen de klok in (y omhoog). */
export function plek(baan, tijd, B) {
  if (baan !== 'ellips') { const r = baan === 'laag' ? B.r1 : B.r2, hoek = Math.PI + 2 * Math.PI * tijd / (baan === 'laag' ? B.T1 : B.T2); return { x: r * Math.cos(hoek), y: r * Math.sin(hoek), r, v: baan === 'laag' ? B.v1 : B.v2 }; }
  const M = 2 * Math.PI * tijd / B.Te; let E = M;
  for (let i = 0; i < 30; i++) E -= (E - B.e * Math.sin(E) - M) / (1 - B.e * Math.cos(E));     // de vergelijking van Kepler
  const x = B.a * (Math.cos(E) - B.e), y = B.a * Math.sqrt(1 - B.e * B.e) * Math.sin(E), r = Math.hypot(x, y);
  return { x, y, r, v: visviva(B.b, r, B.a) };
}

/* Draaiboek. De klok loopt overal even snel: één omloop van de lage baan duurt OMLOOP van de animatie. */
const OMLOOP = .26;
export const DRAAIBOEK = { laag: .06, stoot1: .19, klaar1: .24, ellips: .26, stoot2: .5, hoog: .57, eind: .95 };   // stoot 1 is af vóór het stilstaande beeld op 0,25
/** Welke baan, en hoe lang de satelliet er al in is (s). Tijdens een stoot staat de klok stil en groeit `stoot` van 0 naar 1. */
export function tijdlijn(t, B) {
  const D = DRAAIBOEK, K = B.T1 / OMLOOP; t = klem(t);
  const fase = t < D.stoot1 ? 0 : t < .28 ? 1 : t < .53 ? 2 : t < D.eind ? 3 : 4;
  if (t < D.stoot1) return { fase, baan: 'laag', tijd: Math.min(B.T1 / 2, Math.max(0, t - D.laag) * K), stoot: 0 };
  if (t < D.ellips) return { fase, baan: 'laag', tijd: B.T1 / 2, stoot: klem((t - D.stoot1) / (D.klaar1 - D.stoot1)), nr: 1 };
  if (t < D.stoot2) return { fase, baan: 'ellips', tijd: Math.min(B.Te / 2, (t - D.ellips) * K), stoot: 0 };
  if (t < D.hoog) return { fase, baan: 'ellips', tijd: B.Te / 2, stoot: (t - D.stoot2) / (D.hoog - D.stoot2), nr: 2 };
  return { fase, baan: 'hoog', tijd: (Math.min(t, D.eind) - D.hoog) * K, stoot: 0 };
}
/** Wat er op tijdstip t te zien is: de baan, de plek en de snelheid. Tijdens een stoot loopt de snelheid op naar die van de nieuwe baan. */
export function toestand(t, inst) {
  const B = banen(inst), L = tijdlijn(t, B), P = plek(L.baan, L.tijd, B);
  const v = L.nr === 1 ? B.v1 + B.dv1 * L.stoot : L.nr === 2 ? B.vA + B.dv2 * L.stoot : P.v;
  return { ...L, ...P, v, hoogte: P.r - B.b.R, B };
}
const komma = (x, n) => x.toFixed(n).replace('.', ',');
export const kms = v => komma(v / 1000, 1), hoogteKm = h => komma(Math.round(h / 10000) * 10, 0);

/** De vijf vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const B = banen(inst), laag = komma(B.laag / 1000, 0), hoog = komma(B.hoog / 1000, 0);
  return [
    `De satelliet draait in een lage cirkelbaan, op ${laag} km hoogte. Zijn snelheid is ${kms(B.v1)} km/s.`,
    `Stoot 1: de motor duwt kort vooruit. De snelheid gaat van ${kms(B.v1)} naar ${kms(B.vP)} km/s. Dat is te snel voor deze cirkel.`,
    `De baan is nu een ellips. De satelliet klimt en remt daarbij af. Het punt van de stoot blijft het laagste punt. Aan de overkant is hij op ${hoog} km hoogte en gaat hij nog ${kms(B.vA)} km/s.`,
    `Stoot 2, op het hoogste punt: de snelheid gaat van ${kms(B.vA)} naar ${kms(B.v2)} km/s. Dat is precies genoeg voor een cirkel op deze hoogte.`,
    `Twee korte stoten brachten de satelliet van ${laag} km naar ${hoog} km hoogte. Elke stoot tilde de overkant van de baan op. In de hoge baan gaat hij langzamer: ${kms(B.v2)} km/s in plaats van ${kms(B.v1)} km/s.`
  ];
}

/* Maten van de tekening (viewBox 360 × 300): het hemellichaam in het midden, de hoge baan net binnen het beeld. */
const CX = 184, CY = 150, RMAX = 128;
export const schaal = B => RMAX / B.r2;                                   // px per meter
const px = (P, B) => ({ x: CX + P.x * schaal(B), y: CY - P.y * schaal(B) });
function pad(baan, tot, B, n = 72) {
  let d = '';
  for (let i = 0; i <= n; i++) { const p = px(plek(baan, tot * i / n, B), B); d += `${i ? 'L' : 'M'}${f1(p.x)} ${f1(p.y)}`; }
  return d;
}

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const S = toestand(t, inst), B = S.B, s0 = schaal(B), P = px(S, B), D = DRAAIBOEK;
  let s = `<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<circle cx="${CX}" cy="${CY}" r="${f1(B.b.R * s0)}" fill="${B.b.kl}" stroke="${INKT}" stroke-width="2"/><text x="${CX}" y="${CY + 5}" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">${B.b.N}</text>`;
  /* de banen: de lage cirkel staat er altijd; de ellips vanaf stoot 1; de hoge cirkel vanaf stoot 2 */
  s += `<circle data-baan="laag" cx="${CX}" cy="${CY}" r="${f1(B.r1 * s0)}" fill="none" stroke="${GRIJS}" stroke-width="1.5" stroke-dasharray="3 4"/>`;
  if (t >= D.ellips) s += `<path data-baan="ellips" d="${pad('ellips', B.Te, B)}" fill="none" stroke="${VAK}" stroke-width="1.5" stroke-dasharray="3 4"/>`;
  if (t >= D.hoog) s += `<circle data-baan="hoog" cx="${CX}" cy="${CY}" r="${RMAX}" fill="none" stroke="${BLAUW}" stroke-width="1.5" stroke-dasharray="3 4"/>`;
  /* het spoor: wat de satelliet al heeft afgelegd */
  if (S.baan === 'laag' && S.tijd > 0) s += `<path d="${pad('laag', S.tijd, B)}" fill="none" stroke="${INKT}" stroke-width="3"/>`;
  if (S.baan !== 'laag') s += `<path data-spoor="ellips" d="${pad('ellips', S.baan === 'ellips' ? S.tijd : B.Te / 2, B)}" fill="none" stroke="${VAK}" stroke-width="3"/>`;
  if (S.baan === 'hoog' && S.tijd > 0) s += `<path data-spoor="hoog" d="${pad('hoog', S.tijd, B)}" fill="none" stroke="${BLAUW}" stroke-width="3"/>`;
  /* de plekken van de twee stoten */
  const merk = (nr, p, anker, dy) => `<g data-stoot="${nr}"><circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="4" fill="#fff" stroke="${INKT}" stroke-width="2"/><text x="${f1(p.x + (anker === 'start' ? 9 : -9))}" y="${f1(p.y + dy)}" font-size="14" text-anchor="${anker}" fill="${INKT}" stroke="#fff" stroke-width="4" paint-order="stroke">stoot ${nr}</text></g>`;
  if (t >= D.stoot1) s += merk(1, px(plek('ellips', 0, B), B), 'start', 24);
  if (t >= D.stoot2) s += merk(2, px(plek('ellips', B.Te / 2, B), B), 'end', -14);
  /* de satelliet, met een vlam achter zich tijdens een stoot. Rechts vliegt hij omhoog, links omlaag. */
  if (S.nr) { const r = S.nr === 1 ? 1 : -1, L = 10 + 12 * Math.sin(Math.PI * Math.min(S.stoot, .75));
    s += `<path data-vlam="${S.nr}" d="M${f1(P.x - 5)} ${f1(P.y + r * 5)}L${f1(P.x)} ${f1(P.y + r * (5 + L))}L${f1(P.x + 5)} ${f1(P.y + r * 5)}Z" fill="${VLAM}" stroke="${VAK}" stroke-width="1.5"/>`; }
  s += `<circle data-satelliet cx="${f1(P.x)}" cy="${f1(P.y)}" r="6" fill="${INKT}" stroke="#fff" stroke-width="1.5"/>`;
  /* de twee getallen: snelheid en hoogte van dit moment */
  s += `<text x="8" y="20" font-size="15" fill="${INKT}">snelheid: <tspan data-snelheid="${S.v.toFixed(2)}" font-weight="700">${kms(S.v)} km/s</tspan></text>`;
  s += `<text x="8" y="292" font-size="15" fill="${INKT}">hoogte: <tspan data-hoogte="${S.hoogte.toFixed(0)}" font-weight="700">${hoogteKm(S.hoogte)} km</tspan></text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser, want dan bestaat UitlegHulp niet. */
export function overgangAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 26000, fasen: FASEN,
    naam: 'Een satelliet gaat met twee korte stoten van de motor van een lage cirkelbaan, via een halve ellips, naar een hoge cirkelbaan.',
    teken: t => beeld(t, inst)
  };
}
