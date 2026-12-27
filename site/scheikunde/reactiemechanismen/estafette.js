/* De estafette — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, ronde 6).

   De twee propagatiestappen van propaan met broom, als een rondje. Het stokje is het ongepaarde elektron: Br· geeft het in stap 1
   door aan C₃H₇·, en die geeft het in stap 2 terug aan een nieuwe Br·. Elke ronde komt er één HBr en één C₃H₇Br bij.

   Gebruik, in uitleghulp.js van dit lab:
     import { estafetteAnimatie } from './estafette.js';
     estafetteAnimatie('estafette');
   De tellers worden nergens ingevuld: ze volgen uit `STAPPEN` (wat erin gaat en wat eruit komt) en het aantal stappen dat af is.
   Geen DOM. Getest met: node --test bronnen/tests/reactiemechanismen-animaties.test.mjs */
const INKT = '#16233b', VAK = '#6d28d9', ZACHT = '#efe9fb', BRUIN = '#8a5a00', LAAN = '#9aa5b5';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
const N = FASEN - 1;
const faseVan = t => { let f = 0; for (let k = 1; k <= N; k++) if (t * N >= k - .75) f = k; return f; };
const naar = (t, k) => glad(deel(t * N - (k - 1), .3, .85));

/** De deeltjes: atomen en het aantal ongepaarde elektronen (1 = radicaal). */
export const DEELTJES = {
  'C₃H₈': { C: 3, H: 8, ongepaard: 0 }, 'Br₂': { Br: 2, ongepaard: 0 }, 'HBr': { H: 1, Br: 1, ongepaard: 0 }, 'C₃H₇Br': { C: 3, H: 7, Br: 1, ongepaard: 0 },
  'Br·': { Br: 1, ongepaard: 1 }, 'C₃H₇·': { C: 3, H: 7, ongepaard: 1 }
};
/** De twee propagatiestappen. `erin` en `eruit` staan in de volgorde links, rechts van de tekening. */
export const STAPPEN = [{ erin: ['C₃H₈', 'Br·'], eruit: ['C₃H₇·', 'HBr'] }, { erin: ['C₃H₇·', 'Br₂'], eruit: ['C₃H₇Br', 'Br·'] }];
export const RONDES = 3;
const radicaal = lijst => lijst.find(d => DEELTJES[d].ongepaard), molecuul = lijst => lijst.find(d => !DEELTJES[d].ongepaard);
/** Telt de atomen (en de ongepaarde elektronen) van een lijst deeltjes. */
export function atomen(lijst) { const n = {}; for (const d of lijst) for (const [k, v] of Object.entries(DEELTJES[d])) n[k] = (n[k] || 0) + v; return n; }
/** De boekhouding na k stappen (k = 0, 1, 2, …): wat is verbruikt, wat is gemaakt en wie het stokje heeft. */
export function boek(k) {
  const verbruikt = {}, gemaakt = {}; let stokje = radicaal(STAPPEN[0].erin);
  for (let i = 0; i < k; i++) { const s = STAPPEN[i % 2], m = molecuul(s.erin), p = molecuul(s.eruit); verbruikt[m] = (verbruikt[m] || 0) + 1; gemaakt[p] = (gemaakt[p] || 0) + 1; stokje = radicaal(s.eruit); }
  return { verbruikt, gemaakt, stokje, radicalen: 1 };
}
/** De twee stappen opgeteld, met weggestreept wat links en rechts staat: de gewone reactievergelijking. */
export function netto() {
  const links = STAPPEN.flatMap(s => s.erin), rechts = STAPPEN.flatMap(s => s.eruit);
  for (const d of [...links]) { const j = rechts.indexOf(d); if (j >= 0) { rechts.splice(j, 1); links.splice(links.indexOf(d), 1); } }
  return { links, rechts };
}
/** Wat er op tijdstip t te zien is: p telt de stappen (mag een breuk zijn), k is de stap die loopt, f hoe ver die is. */
export function toestand(t) {
  const p = naar(t, 1) + naar(t, 2) + (2 * RONDES - 2) * naar(t, 3), k = Math.min(2 * RONDES, Math.floor(p + 1e-9)), f = klem(p - k);
  return { fase: faseVan(t), p, k, f, af: k + (f >= .95 ? 1 : 0), ronde: Math.min(RONDES, Math.floor(k / 2) + 1), klaar: k >= 2 * RONDES };
}
/** De vier vaste zinnen, één per fase. De aantallen komen uit het model. */
export function teksten() {
  const [a, b] = STAPPEN, eind = boek(2 * RONDES), ma = molecuul(a.eruit), mb = molecuul(b.eruit);
  return [
    `Een estafette met één stokje: het ongepaarde elektron. Nu heeft ${radicaal(a.erin)} het.`,
    `Stap 1: ${radicaal(a.erin)} pakt een H van ${molecuul(a.erin)}. Er ontstaat ${ma}. Het stokje is nu bij ${radicaal(a.eruit)}.`,
    `Stap 2: ${radicaal(b.erin)} pakt een Br van ${molecuul(b.erin)}. Er ontstaat ${mb}. Het stokje is terug bij een ${radicaal(b.eruit)}. De eerste ronde is klaar.`,
    `${radicaal(b.eruit)} begint opnieuw aan stap 1. Na ${RONDES} rondes is er ${eind.gemaakt[ma]} keer ${ma} en ${eind.gemaakt[mb]} keer ${mb} gemaakt. Er was steeds maar één stokje.`
  ];
}

const XL = 126, XR = 222, Y1 = 62, Y2 = 216, YM = 139;
const breedte = w => 14 + 9.2 * [...w].length;
function kaart(x, y, naam, o = {}) {
  const rad = DEELTJES[naam].ongepaard, w = breedte(naam), kaal = naam.replace('·', '');
  return `<g data-deeltje="${naam}"${o.zicht !== undefined ? ` opacity="${f1(o.zicht)}"` : ''}><rect x="${f1(x - w / 2)}" y="${f1(y - 14)}" width="${f1(w)}" height="28" rx="8" fill="#fff" stroke="${rad ? BRUIN : INKT}" stroke-width="${rad ? 2.8 : 1.6}"/><text x="${f1(x - (rad ? 5 : 0))}" y="${f1(y + 5.5)}" font-size="16" font-weight="700" text-anchor="middle" fill="${INKT}">${kaal}</text>${rad ? `<circle data-stokje cx="${f1(x + w / 2 - 9)}" cy="${f1(y - 3)}" r="4.6" fill="${BRUIN}"/>` : ''}</g>`;
}
const mix = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t) {
  const S = toestand(t), B = boek(S.af);
  let s = `<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* de twee stations met hun vergelijking, en de twee lanen ertussen */
  STAPPEN.forEach((st, i) => { const y = i ? Y2 : Y1; s += `<rect x="70" y="${y - 44}" width="208" height="66" rx="9" fill="${ZACHT}" stroke="${INKT}" stroke-width="1.6"/><text data-vergelijking x="174" y="${y - 25}" font-size="14" text-anchor="middle" fill="${INKT}">${st.erin.join(' + ')} → ${st.eruit.join(' + ')}</text><text x="${i ? 318 : 36}" y="${y - 26}" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">stap ${i + 1}</text>`; });
  for (const [x, y1, y2] of [[XL, Y1 + 24, Y2 - 46], [XR, Y2 - 46, Y1 + 24]]) { const k = y2 > y1 ? 1 : -1; s += `<path d="M${x} ${y1}V${y2}M${x - 6} ${y2 - 8 * k}L${x} ${y2}L${x + 6} ${y2 - 8 * k}" fill="none" stroke="${LAAN}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`; }
  s += `<text data-ronde x="318" y="30" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">${S.klaar ? `${RONDES} rondes` : `ronde ${S.ronde}`}</text>`;
  /* de tellers: HBr rechtsboven, C₃H₇Br linksonder */
  const teller = (naam, x, y) => `<text x="${x}" y="${y - 6}" font-size="15" text-anchor="middle" fill="${INKT}">${naam}</text><text data-teller="${naam}" x="${x}" y="${y + 18}" font-size="19" font-weight="700" text-anchor="middle" fill="${VAK}">${B.gemaakt[naam] || 0} ×</text>`;
  const PH = [318, Y1 + 4], PC = [36, Y2 + 4];
  s += teller(molecuul(STAPPEN[0].eruit), PH[0], PH[1] + 44) + teller(molecuul(STAPPEN[1].eruit), PC[0], PC[1] - 62);
  /* de stap die nu loopt */
  if (S.klaar || S.f === 0) {
    /* stilstaand beeld: alleen de loper met het stokje, halverwege zijn laan */
    const naam = boek(S.k).stokje, x = DEELTJES[naam].Br ? XR : XL;
    s += kaart(x, YM, naam);
  } else {
    const i = S.k % 2, st = STAPPEN[i], y = i ? Y2 : Y1, f = S.f, links = [XL, y], rechts = [XR, y], midL = [XL + 16, y], midR = [XR - 16, y];
    /* waar komt elk deeltje vandaan en waar gaat het heen? stap 1: C₃H₈ van links, Br· uit de rechterlaan; stap 2: C₃H₇· uit de linkerlaan, Br₂ van onderen */
    const vanL = i ? [XL, YM] : [36, y], vanR = i ? [XR, 262] : [XR, YM], naarL = i ? PC : [XL, YM], naarR = i ? [XR, YM] : PH;
    const aan = glad(deel(f, 0, .3)), samen = glad(deel(f, .3, .48)), uiteen = glad(deel(f, .52, .65)), weg = glad(deel(f, .65, 1));
    if (f < .5) {
      const pl = mix(mix(vanL, links, aan), midL, samen), pr = mix(mix(vanR, rechts, aan), midR, samen);
      s += kaart(pl[0], pl[1], st.erin[0]) + kaart(pr[0], pr[1], st.erin[1]);
    } else {
      const pl = mix(mix(midL, links, uiteen), naarL, weg), pr = mix(mix(midR, rechts, uiteen), naarR, weg);
      /* het molecuul dat klaar is, verdwijnt in zijn teller */
      const zl = DEELTJES[st.eruit[0]].ongepaard ? 1 : 1 - deel(weg, .8, 1), zr = DEELTJES[st.eruit[1]].ongepaard ? 1 : 1 - deel(weg, .8, 1);
      s += kaart(pl[0], pl[1], st.eruit[0], { zicht: zl }) + kaart(pr[0], pr[1], st.eruit[1], { zicht: zr });
    }
    /* waar iets reageert: een geel kringetje dat vervaagt */
    const flits = deel(f, .4, .5) * (1 - deel(f, .5, .7));
    if (flits > 0) s += `<circle cx="172" cy="${y}" r="${f1(20 + 16 * deel(f, .4, .7))}" fill="none" stroke="rgb(240,180,20)" stroke-width="4" opacity="${f1(flits)}"/>`;
  }
  return { svg: s + '</svg>', tekst: teksten()[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function estafetteAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 34000, fasen: FASEN, naam: 'De twee propagatiestappen als een rondje. Het ongepaarde elektron gaat als een stokje van Br· naar C₃H₇· en weer terug, en elke ronde komt er product bij.', teken: t => beeld(t) };
}
