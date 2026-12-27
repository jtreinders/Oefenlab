/* De knip — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, ronde 6).

   Het voorbeeld uit de hulptekst: C₁₆H₃₄ wordt een stuk met 9 C en een stuk met 7 C. Je ziet de vier C-atomen rond de knip.
   De binding breekt, er zijn twee open uiteinden, één H schuift op naar het linkerstuk en in het rechterstuk ontstaat C=C.

   Gebruik, in uitleghulp.js van dit lab:
     import { knipAnimatie } from './knip.js';
     knipAnimatie('knip');
   De formules worden nergens ingevuld: ze volgen uit `stand(k)`, waarin per C-atoom staat hoeveel H-atomen, C–C-bindingen en losse
   elektronen het heeft. Vereenvoudiging: in een kraker lopen veel routes door elkaar; dit is er één (een H gaat van het ene
   open uiteinde naar het andere).
   Geen DOM. Getest met: node --test bronnen/tests/organische-reacties-animaties.test.mjs */
const INKT = '#16233b', VAK = '#6d28d9', BRUIN = '#8a5a00';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
const N = FASEN - 1;
const faseVan = t => { let f = 0; for (let k = 1; k <= N; k++) if (t * N >= k - .75) f = k; return f; };
const naar = (t, k) => glad(deel(t * N - (k - 1), .3, .85));
const sub = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
export const formule = ({ C, H }) => `C${sub(C)}H${sub(H)}`;
/** Het alkaan: 16 C-atomen op een rij. De knip zit na het negende C-atoom. In beeld: de atomen 8, 9, 10 en 11. */
export const KETEN = { C: 16, knipNa: 9, inBeeld: [8, 9, 10, 11] };
export const alkaanH = n => 2 * n + 2;
/** De toestand na k stappen (0 = heel, 1 = geknipt, 2 = H opgeschoven, 3 = C=C gevormd).
    Per C-atoom (1 t/m 16): H = aantal H-atomen, los = losse elektronen. cc[i] = aantal bindingen tussen C-atoom i en i + 1. */
export function stand(k) {
  const n = KETEN.C, a = KETEN.knipNa, H = {}, los = {}, cc = {};
  for (let i = 1; i <= n; i++) { H[i] = i === 1 || i === n ? 3 : 2; los[i] = 0; if (i < n) cc[i] = 1; }
  if (k >= 1) { cc[a] = 0; los[a] = 1; los[a + 1] = 1; }                 // de binding breekt: elk C-atoom houdt één elektron
  if (k >= 2) { H[a + 2]--; los[a + 2] = 1; H[a]++; los[a] = 0; }        // een H (met zijn elektron) gaat van C11 naar C9
  if (k >= 3) { cc[a + 1] = 2; los[a + 1] = 0; los[a + 2] = 0; }         // de twee losse elektronen vormen een tweede binding
  return { H, los, cc };
}
/** Het aantal bindingen van C-atoom i: naar H en naar de buren (een dubbele binding telt voor twee). */
export const bindingen = (S, i) => S.H[i] + (S.cc[i - 1] || 0) + (S.cc[i] || 0);
/** De losse stukken van de keten, van links naar rechts, met hun formule. */
export function stukken(S) {
  const uit = []; let nu = { C: 0, H: 0, van: 1, dubbel: 0, los: 0 };
  for (let i = 1; i <= KETEN.C; i++) {
    nu.C++; nu.H += S.H[i]; nu.los += S.los[i]; if (S.cc[i] === 2) nu.dubbel++;
    if (i === KETEN.C || S.cc[i] === 0) { uit.push({ ...nu, tot: i }); nu = { C: 0, H: 0, van: i + 1, dubbel: 0, los: 0 }; }
  }
  return uit.map(s => ({ ...s, formule: formule(s), soort: s.los ? 'open uiteinde' : s.dubbel ? 'alkeen' : 'alkaan', tekort: alkaanH(s.C) - s.H }));
}
/** Wat er op tijdstip t te zien is. knip, schuif en dubbel lopen elk van 0 naar 1; stap is het aantal stappen dat af is. */
export function toestand(t) { const knip = naar(t, 1), schuif = naar(t, 2), dubbel = naar(t, 3); return { fase: faseVan(t), knip, schuif, dubbel, stap: [knip, schuif, dubbel].filter(u => u >= 1).length }; }
/** De vier vaste zinnen, één per fase. Elke formule komt uit het model. */
export function teksten() {
  const heel = stukken(stand(0))[0], [l1, r1] = stukken(stand(1)), [l2] = stukken(stand(2)), [, r3] = stukken(stand(3));
  if (l2.soort !== 'alkaan' || r3.soort !== 'alkeen' || l1.tekort !== 1 || r1.tekort !== 1) throw new Error('knip: de zinnen passen niet bij dit model');
  return [
    `Een lang alkaan, ${heel.formule}. Je ziet alleen het stuk waar het breekt. Elke C heeft vier bindingen.`,
    `Knip: de binding tussen twee C-atomen breekt. Er zijn twee open uiteinden. Elk uiteinde houdt één elektron van de binding over en komt één H tekort.`,
    `Eén H schuift op, van het rechterstuk naar het linkerstuk. Links is nu compleet: ${l2.formule}, een alkaan.`,
    `Rechts liggen twee losse elektronen naast elkaar. Samen vormen ze een extra binding: C=C. Dit stuk is ${r3.formule}. Een alkaan met ${r3.C} C heeft ${alkaanH(r3.C)} H: er zijn er ${r3.tekort} minder, dus het is een alkeen.`
  ];
}

const Y = 112, XS = { 8: 104, 9: 154, 10: 206, 11: 256 }, UIT = 10;
const lijn = (x1, y1, x2, y2, kleur = INKT, dik = 3) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round"/>`;
const letter = (x, y, w, kleur = INKT, groot = 20) => `<text x="${f1(x)}" y="${f1(y + groot * .35)}" font-size="${groot}" font-weight="700" text-anchor="middle" fill="${kleur}">${w}</text>`;
const stip = (x, y) => `<circle data-los cx="${f1(x)}" cy="${f1(y)}" r="4.4" fill="${VAK}"/>`;
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t) {
  const T = toestand(t), S = stand(T.stap), a = KETEN.knipNa, x = i => XS[i] + (i <= a ? -UIT : UIT) * T.knip;
  let s = `<svg viewBox="0 0 360 252" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* de rest van de keten, links en rechts buiten beeld */
  const restL = { C: KETEN.inBeeld[0] - 1, H: 2 * (KETEN.inBeeld[0] - 1) + 1 }, restR = { C: KETEN.C - KETEN.inBeeld.at(-1), H: 2 * (KETEN.C - KETEN.inBeeld.at(-1)) + 1 };
  s += lijn(x(8) - 34, Y, x(8) - 12, Y) + letter(x(8) - 60, Y, formule(restL), INKT, 17) + lijn(x(11) + 12, Y, x(11) + 34, Y) + letter(x(11) + 60, Y, formule(restR), INKT, 17);
  /* C–C-bindingen in beeld */
  s += lijn(x(8) + 12, Y, x(9) - 12, Y);
  if (T.knip < 1) s += `<g opacity="${f1(1 - T.knip)}">${lijn(x(9) + 12, Y, x(10) - 12, Y)}</g>`;
  if (T.dubbel >= 1) s += `<g data-dubbel>${lijn(x(10) + 12, Y - 4.5, x(11) - 12, Y - 4.5)}${lijn(x(10) + 12, Y + 4.5, x(11) - 12, Y + 4.5)}</g>`; else s += lijn(x(10) + 12, Y, x(11) - 12, Y);
  /* de C-atomen met hun H-atomen. De H die opschuift, hangt eerst boven C11. */
  for (const i of KETEN.inBeeld) {
    s += `<g data-c="${i}" data-bindingen="${bindingen(S, i)}">${letter(x(i), Y, 'C')}</g>`;
    for (const k of [-1, 1]) { if (i === a + 2 && k === -1) continue; s += lijn(x(i), Y + 13 * k, x(i), Y + 26 * k) + `<g data-h>${letter(x(i), Y + 38 * k, 'H', INKT, 17)}</g>`; }
  }
  /* de H die opschuift: in een boog van boven C11 naar de open kant van C9 */
  const u = T.schuif, hx0 = x(a + 2), hy0 = Y - 38, hx1 = x(a) + 38, hy1 = Y, bx = (hx0 + hx1) / 2, by = Y - 108;
  const hx = (1 - u) * (1 - u) * hx0 + 2 * u * (1 - u) * bx + u * u * hx1, hy = (1 - u) * (1 - u) * hy0 + 2 * u * (1 - u) * by + u * u * hy1;
  if (u <= 0) s += lijn(hx0, Y - 13, hx0, Y - 26); else if (u >= 1) s += lijn(x(a) + 12, Y, x(a) + 26, Y);
  s += `<g data-h data-opschuiver>${u > 0 && u < 1 ? `<circle cx="${f1(hx)}" cy="${f1(hy)}" r="13" fill="#fff" stroke="${BRUIN}" stroke-width="2.4"/>` : ''}${letter(hx, hy, 'H', u > 0 ? BRUIN : INKT, 17)}</g>`;
  /* losse elektronen: bij de knip één aan elke kant; na het opschuiven één boven C11; daarna schuiven er twee samen tot de tweede binding */
  if (T.knip > 0) {
    const d = T.dubbel, mx = (x(a + 1) + x(a + 2)) / 2;
    if (u < 1) s += `<g opacity="${f1(T.knip)}">${stip(x(a) + 19, Y)}</g>`;
    if (d < 1) s += `<g opacity="${f1(T.knip)}">${stip(x(a + 1) - 19 + (mx - 8 - (x(a + 1) - 19)) * d, Y - 4.5 * d - 9 * Math.sin(Math.PI * d))}</g>`;
    if (u >= 1 && d < 1) s += stip(x(a + 2) + (mx + 8 - x(a + 2)) * d, Y - 19 + (19 - 4.5) * d);
    if (T.knip < 1 || T.fase === 1) s += `<line x1="180" y1="${Y - 52}" x2="180" y2="${Y + 52}" stroke="${BRUIN}" stroke-width="2.4" stroke-dasharray="6 5"/><text x="180" y="${Y - 60}" font-size="15" font-weight="700" text-anchor="middle" fill="${BRUIN}">knip</text>`;
  }
  /* de twee stukken met hun formule, onderaan */
  const P = stukken(S);
  if (P.length === 1) s += `<text data-formule="${P[0].formule}" x="180" y="214" font-size="19" font-weight="700" text-anchor="middle" fill="${INKT}">${P[0].formule}</text><text x="180" y="236" font-size="15" text-anchor="middle" fill="${INKT}">alkaan</text>`;
  else P.forEach((p, i) => { const px = i ? 270 : 90; s += `<text data-formule="${p.formule}" x="${px}" y="214" font-size="19" font-weight="700" text-anchor="middle" fill="${INKT}">${p.formule}</text><text data-soort="${p.soort}" x="${px}" y="236" font-size="15" text-anchor="middle" fill="${p.los ? BRUIN : INKT}">${p.los === 1 ? `open uiteinde: ${p.tekort} H tekort` : p.los ? `${p.los} losse elektronen` : p.soort}</text>`; });
  return { svg: s + '</svg>', tekst: teksten()[T.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function knipAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 26000, fasen: FASEN, naam: 'Een lang alkaan wordt doorgeknipt. Eén H schuift op naar het linkerstuk; in het rechterstuk ontstaat een dubbele binding.', teken: t => beeld(t) };
}
