/* Afbuigen in een magneetveld — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Drie ionen met dezelfde lading en een andere massa worden even hard versneld en vliegen een magneetveld in.
   Het veld buigt hun baan tot een halve cirkel. Het lichtste ion maakt de kleinste bocht en is er het eerst.

   Gebruik, in uitleghulp.js van dit lab:
     import { buigAnimatie } from './afbuigen.js';
     buigAnimatie('afbuigen');
   Een variant is een instelling: buigAnimatie('andere-ionen', { massa: [9, 25, 49] });
   De stralen worden nergens ingevuld: ze volgen uit versnellen (q·U = ½·m·v²) en afbuigen (q·v·B = m·v² / r).

   Geen DOM: `ionen`, `toestand`, `plek`, `teksten` en `beeld` draaien ook in Node. Getest met: node --test bronnen/tests/analyse-animaties.test.mjs */
const INKT = '#16233b', KLEUR = ['#f4b03c', '#e39bc4', '#6d28d9'], VELD = '#eef2fb';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), f1 = x => (+x).toFixed(1);
const E = 1.602176634e-19, U_KG = 1.66053906660e-27;
/* massa in u, lading in e, spanning in volt, veld in tesla */
export const STANDAARD = { massa: [24, 54, 96], lading: 1, spanning: 800, veld: 0.1 };
export const FASEN = 4;
const maak = inst => ({ ...STANDAARD, ...inst });

/** Rekenmodel: per ion de snelheid na het versnellen, de straal van de bocht (in cm) en de tijd voor een halve cirkel (in µs). */
export function ionen(inst) {
  const m = maak(inst), q = m.lading * E;
  return m.massa.map(u => {
    const kg = u * U_KG, v = Math.sqrt(2 * q * m.spanning / kg), r = kg * v / (q * m.veld);
    return { mz: u / m.lading, v, straal: r * 100, tijd: Math.PI * r / v * 1e6 };
  });
}
/* Draaiboek: tot IN staan de ionen klaar, daarna loopt de tijd in het veld tot het zwaarste ion er is. */
export const DRAAIBOEK = { veld: [.14, .8], zin: [.2, .5, .8] };
/** Wat er op tijdstip t te zien is: de tijd in het veld (µs) en per ion hoe ver het is op zijn halve cirkel (0 tot 1). */
export function toestand(t, inst) {
  const I = ionen(inst), langst = Math.max(...I.map(i => i.tijd)), tijd = langst * deel(t, ...DRAAIBOEK.veld);
  return { fase: DRAAIBOEK.zin.filter(g => t >= g).length, tijd, deel: I.map(i => klem(tijd / i.tijd)), binnen: t >= DRAAIBOEK.veld[0] };
}
/* De tekening: de spleet zit op (X0, Y0); de plaat met de detector ligt op de lijn y = Y0. */
export const X0 = 64, Y0 = 190, BREED = 262;
/** Pixels per centimeter: de grootste bocht past precies op de plaat. */
export const schaal = inst => BREED / (2 * Math.max(...ionen(inst).map(i => i.straal)));
/** De plek van ion i als het een deel d van zijn halve cirkel heeft afgelegd. Het middelpunt ligt op de plaat, een straal rechts van de spleet. */
export function plek(i, d, inst) {
  const r = ionen(inst)[i].straal * schaal(inst), hoek = Math.PI * d;
  return [X0 + r - r * Math.cos(hoek), Y0 - r * Math.sin(hoek)];
}
const cm = x => `${Math.round(x)} cm`;
/** De vier vaste zinnen, één per fase. De stralen komen uit het model. */
export function teksten(inst) {
  const I = ionen(inst);
  return [
    'Drie ionen met dezelfde lading, maar met een andere massa. Ze zijn even hard versneld en gaan het magneetveld in.',
    `Het veld duwt elk ion opzij: de baan wordt een bocht. Het lichtste ion maakt de kleinste bocht, met een straal van ${cm(I[0].straal)}. Het is er ook het eerst.`,
    `Het middelste ion is zwaarder en laat zich minder afbuigen. Zijn bocht heeft een straal van ${cm(I[1].straal)}.`,
    `Het zwaarste ion buigt het minst af: een straal van ${cm(I[2].straal)}. Elke massa komt op een eigen plek uit. Daar telt de detector.`
  ];
}
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const I = ionen(inst), S = toestand(t, inst), px = schaal(inst);
  let s = `<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* het veld, met stippen: de veldlijnen komen het papier uit */
  s += `<rect x="6" y="6" width="348" height="${Y0 - 6}" fill="${VELD}" stroke="${INKT}" stroke-width="1.2"/>`;
  for (let y = 26; y < Y0 - 8; y += 28) for (let x = 24; x < 350; x += 28) s += `<circle cx="${x}" cy="${y}" r="1.6" fill="${INKT}" opacity=".3"/>`;
  s += `<text x="346" y="24" font-size="14" text-anchor="end" fill="${INKT}">magneetveld</text>`;
  /* de plaat met de spleet, en de buis waar de versnelde ionen uit komen */
  s += `<path d="M6 ${Y0}H${X0 - 8}M${X0 + 8} ${Y0}H354" stroke="${INKT}" stroke-width="3"/><path d="M${X0 - 8} ${Y0}V246M${X0 + 8} ${Y0}V246" stroke="${INKT}" stroke-width="1.6"/>`;
  s += `<text x="6" y="${Y0 + 22}" font-size="14" fill="${INKT}">m/z</text><text x="6" y="${Y0 + 44}" font-size="14" fill="${INKT}">straal</text>`;
  I.forEach((ion, i) => {
    const d = S.deel[i], r = ion.straal * px, eind = X0 + 2 * r, klaar = d >= 1, straal = 4.5 + 1.8 * i;
    /* het stuk baan dat het ion al heeft afgelegd */
    if (d > 0) { const [x, y] = plek(i, d, inst); s += `<path data-baan="${i}" d="M${X0} ${Y0}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x)} ${f1(y)}" fill="none" stroke="${INKT}" stroke-width="1.6" stroke-dasharray="5 4"/>`; }
    const [x, y] = S.binnen ? plek(i, d, inst) : [X0, Y0 + 14 + 16 * i];
    s += `<circle data-ion="${ion.mz}" cx="${f1(x)}" cy="${f1(klaar ? Y0 - straal : y)}" r="${straal}" fill="${KLEUR[i]}" stroke="${INKT}" stroke-width="1.4"/>`;
    s += `<text x="${f1(eind)}" y="${Y0 + 22}" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">${ion.mz}</text>`;
    s += `<text data-straal="${i}" x="${f1(Math.min(eind, 336))}" y="${Y0 + 44}" font-size="14" text-anchor="middle" fill="${INKT}">${klaar ? cm(ion.straal) : '?'}</text>`;
    if (klaar) s += `<path d="M${f1(eind)} ${Y0 + 1}v6" stroke="${INKT}" stroke-width="2"/>`;
  });
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function buigAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  const m = maak(inst);
  if (m.massa.length !== 3 || m.massa.some((x, i) => i && x <= m.massa[i - 1])) throw new Error('afbuigen: geef drie massa\'s, van licht naar zwaar');
  window.UitlegHulp.animaties[naam] = { duur: 16000, fasen: FASEN, naam: 'Drie ionen vliegen een magneetveld in. Elk maakt een bocht. Het lichtste ion maakt de kleinste bocht, het zwaarste de grootste.', teken: t => beeld(t, inst) };
}
