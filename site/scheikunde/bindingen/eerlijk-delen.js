/* Eerlijk delen — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, ronde 6).

   De lewisstructuur van het amide-ion NH₂⁻. Elk streepje wordt twee elektronen. Van elke binding gaat één elektron naar elk atoom.
   Een teller per atoom loopt mee. Daarna wordt het aantal vergeleken met de valentie-elektronen: dat is de formele lading.

   Gebruik, in uitleghulp.js van dit lab:
     import { deelAnimatie } from './eerlijk-delen.js';
     deelAnimatie('eerlijk-delen');
   De aantallen worden nergens ingevuld: ze volgen uit `ION` (vrije paren en bindingen per atoom).
   Geen DOM. Getest met: node --test bronnen/tests/bindingen-animaties.test.mjs */
const INKT = '#16233b', VAK = '#6d28d9';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
const N = FASEN - 1;
const faseVan = t => { let f = 0; for (let k = 1; k <= N; k++) if (t * N >= k - .75) f = k; return f; };
const naar = (t, k) => glad(deel(t * N - (k - 1), .3, .85));

/** Het deeltje. Per atoom: symbool, valentie-elektronen en vrije paren. `hoek` is alleen voor de tekening (graden, 0 = rechts). */
export const ION = {
  naam: 'NH₂⁻', lading: -1,
  atomen: [{ s: 'N', valentie: 5, vrij: 2 }, { s: 'H', valentie: 1, vrij: 0, hoek: 145 }, { s: 'H', valentie: 1, vrij: 0, hoek: 35 }],
  bindingen: [[0, 1], [0, 2]]
};
const bindingenVan = i => ION.bindingen.filter(b => b.includes(i)).length;
/** Elektronen óm een atoom: een binding telt voor twee. Zo tel je voor het oktet. */
export const omAtoom = i => 2 * ION.atomen[i].vrij + 2 * bindingenVan(i);
/** Elektronen óp een atoom: een binding telt voor één. Zo tel je voor de formele lading. */
export const opAtoom = i => 2 * ION.atomen[i].vrij + bindingenVan(i);
export const formeel = i => ION.atomen[i].valentie - opAtoom(i);
/** Alle elektronen in de tekening: twee per vrij paar en twee per streepje. */
export const getekend = () => 2 * ION.atomen.reduce((n, a) => n + a.vrij, 0) + 2 * ION.bindingen.length;
/** Wat er moet zijn: de valentie-elektronen van alle atomen, plus één per minlading. */
export const beschikbaar = () => ION.atomen.reduce((n, a) => n + a.valentie, 0) - ION.lading;

/** Wat er op tijdstip t te zien is. splits: streepje → twee stippen · naarAtoom: per binding hoe ver de stippen naar hun atoom zijn. */
export function toestand(t) {
  const u = naar(t, 2), naarAtoom = ION.bindingen.map((_, i) => glad(deel(u, i * .5, i * .5 + .45)));
  const erbij = i => ION.bindingen.reduce((n, b, j) => n + (b.includes(i) && naarAtoom[j] >= 1 ? 1 : 0), 0);
  return { fase: faseVan(t), splits: naar(t, 1), naarAtoom, teller: ION.atomen.map((a, i) => 2 * a.vrij + erbij(i)), oordeel: naar(t, 3) };
}
const teken = q => q === 0 ? '0' : (q > 0 ? '+' : '−') + Math.abs(q);
/** De vier vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten() {
  const n = ION.atomen[0], h = ION.atomen[1];
  return [
    `Dit is het amide-ion, ${ION.naam}. ${n.s} heeft ${n.vrij} vrije paren en ${bindingenVan(0)} bindingen.`,
    'Elk streepje is een elektronenpaar. Het wordt hier getekend als twee losse elektronen.',
    `Verdeel elke binding eerlijk: één elektron naar ${n.s}, één naar ${h.s}. Tel wat er nu op elk atoom ligt: ${n.s} heeft er ${opAtoom(0)}, elke ${h.s} heeft er ${opAtoom(1)}.`,
    `Vergelijk met de valentie-elektronen. ${n.s} heeft er normaal ${n.valentie} en nu ${opAtoom(0)}: één te veel, dus ${teken(formeel(0))}. ${h.s} heeft er normaal ${h.valentie} en nu ${opAtoom(1)}: lading ${teken(formeel(1))}.`
  ];
}

const CX = 180, CY = 96, R = 92, rad = g => g * Math.PI / 180;
const plek = (hoek, r) => [CX + r * Math.cos(rad(hoek)), CY + r * Math.sin(rad(hoek))];
const stip = (x, y, kleur, soort) => `<circle data-elektron="${soort}" cx="${f1(x)}" cy="${f1(y)}" r="4.2" fill="${kleur}"/>`;
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t) {
  const S = toestand(t), A = ION.atomen;
  let s = `<svg viewBox="0 0 360 252" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* de vrije paren van N: boven, links en rechts van het midden */
  for (const hoek of [-132, -48].slice(0, A[0].vrij)) for (const d of [-11, 11]) { const [x, y] = plek(hoek + d, 30); s += stip(x, y, INKT, 'vrij'); }
  /* de bindingen: eerst een streepje, dan twee elektronen, die elk naar hun eigen atoom gaan */
  ION.bindingen.forEach(([, j], i) => {
    const hoek = A[j].hoek, u = S.naarAtoom[i];
    if (S.splits < 1) { const [x1, y1] = plek(hoek, 20), [x2, y2] = plek(hoek, R - 20); s += `<line data-streepje x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${INKT}" stroke-width="3.5" stroke-linecap="round" opacity="${f1(1 - S.splits)}"/>`; }
    if (S.splits > 0) {
      const [xa, ya] = plek(hoek, 48 - 20 * u), [xb, yb] = plek(hoek, 60 + 12 * u);
      s += `<g opacity="${f1(S.splits)}">${stip(xa, ya, VAK, 'binding')}${stip(xb, yb, VAK, 'binding')}</g>`;
    }
  });
  /* de atomen */
  s += `<text x="${CX}" y="${CY + 10}" font-size="28" font-weight="700" text-anchor="middle" fill="${INKT}">${A[0].s}</text>`;
  ION.bindingen.forEach(([, j]) => { const [x, y] = plek(A[j].hoek, R); s += `<text x="${f1(x)}" y="${f1(y + 10)}" font-size="28" font-weight="700" text-anchor="middle" fill="${INKT}">${A[j].s}</text>`; });
  /* de tellers lopen mee zodra er verdeeld wordt */
  if (S.fase >= 2) {
    s += `<circle cx="${CX}" cy="${CY}" r="40" fill="none" stroke="${VAK}" stroke-width="2" stroke-dasharray="5 4"/>`;
    s += `<text x="${CX}" y="30" font-size="16" text-anchor="middle" fill="${VAK}">op ${A[0].s}: <tspan data-teller="0" font-size="20" font-weight="700">${S.teller[0]}</tspan></text>`;
    ION.bindingen.forEach(([, j]) => {
      const [x, y] = plek(A[j].hoek, R), [mx, my] = plek(A[j].hoek, R - 10);
      s += `<ellipse cx="${f1(mx)}" cy="${f1(my)}" rx="27" ry="21" transform="rotate(${A[j].hoek} ${f1(mx)} ${f1(my)})" fill="none" stroke="${VAK}" stroke-width="2" stroke-dasharray="5 4"/>`;
      s += `<text x="${f1(x)}" y="${f1(y + 44)}" font-size="16" text-anchor="middle" fill="${VAK}">op ${A[j].s}: <tspan data-teller="${j}" font-size="20" font-weight="700">${S.teller[j]}</tspan></text>`;
    });
  }
  /* het oordeel: valentie-elektronen min wat er op het atoom ligt */
  if (S.fase >= 3) {
    const o = f1(S.oordeel);
    s += `<g opacity="${o}"><text x="180" y="216" font-size="17" text-anchor="middle" fill="${INKT}">${A[0].s}: ${A[0].valentie} − ${opAtoom(0)} = <tspan data-formeel="0" font-weight="700">${teken(formeel(0))}</tspan></text>`;
    s += `<text x="180" y="240" font-size="17" text-anchor="middle" fill="${INKT}">${A[1].s}: ${A[1].valentie} − ${opAtoom(1)} = <tspan data-formeel="1" font-weight="700">${teken(formeel(1))}</tspan></text>`;
    if (formeel(0)) s += `<circle cx="${CX + 50}" cy="${CY - 30}" r="10" fill="#fff" stroke="${INKT}" stroke-width="2"/><text x="${CX + 50}" y="${CY - 24}" font-size="17" font-weight="700" text-anchor="middle" fill="${INKT}">${formeel(0) > 0 ? '+' : '−'}</text>`;
    s += '</g>';
  }
  return { svg: s + '</svg>', tekst: teksten()[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function deelAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 24000, fasen: FASEN, naam: 'De lewisstructuur van het amide-ion. Elke binding wordt eerlijk verdeeld en per atoom worden de elektronen geteld.', teken: t => beeld(t) };
}
