/* Buren en paren — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Twee keer hetzelfde groepje protonen. Links krijgt elk nieuw proton alleen een lijn naar zijn directe buren (trekken,
   de sterke kracht). Rechts krijgt het een lijn naar elk ander proton (duwen, de afstoting). Er komt steeds één proton bij.
   De teller rechts loopt veel sneller op dan de teller links.

   Gebruik, in uitleghulp.js van dit lab:
     import { parenAnimatie } from './paren.js';
     parenAnimatie('buren-en-paren');
   De aantallen worden nergens ingevuld en niet met een formule berekend: `buren` en `paren` tellen de lijnen één voor één.

   Geen DOM: `plek`, `buren`, `paren`, `toestand`, `teksten` en `beeld` draaien ook in Node. Getest met: node --test bronnen/tests/periodiek-systeem-animaties.test.mjs */
const INKT = '#16233b', PROTON = '#f4b03c', TREK = '#6d28d9', DUW = '#c2410c';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), f1 = x => (+x).toFixed(1);
/* begin en eind: zoveel protonen. tabel: het grootste aantal uit de hulptekst, alleen voor de laatste zin. */
export const STANDAARD = { begin: 2, eind: 10, tabel: 82 };
export const FASEN = 4;

/* De plekken: een dichte stapeling (elk proton raakt hoogstens zes buren), gevuld vanuit het midden. */
const ROOSTER = (() => {
  const uit = [];
  for (let q = -6; q <= 6; q++) for (let r = -6; r <= 6; r++) { const x = q + r / 2, y = r * Math.sqrt(3) / 2; uit.push([x, y]); }
  const hoek = ([x, y]) => (Math.atan2(y, x) + 2 * Math.PI + .3) % (2 * Math.PI);
  return uit.sort((a, b) => (Math.hypot(...a) - Math.hypot(...b)) || (hoek(a) - hoek(b)));
})();
/** De plek van proton i, met de afstand tussen twee buren als eenheid. */
export const plek = i => ROOSTER[i];
/** Alle paren protonen die elkaar raken, bij n protonen: daar trekt de sterke kracht. */
export function buren(n) { const uit = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (Math.hypot(plek(a)[0] - plek(b)[0], plek(a)[1] - plek(b)[1]) < 1.01) uit.push([a, b]); return uit; }
/** Alle paren protonen, bij n protonen: elk paar stoot elkaar af. */
export function paren(n) { const uit = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) uit.push([a, b]); return uit; }
/* Draaiboek: op deze tijden komt er een proton bij. De rust ertussen valt op de stilstaande beelden. */
export const DRAAIBOEK = { erbij: [.06, .14, .22, .36, .44, .52, .7, .78], teken: .06, zin: [.05, .36, .86] };
/** Wat er op tijdstip t te zien is: hoeveel protonen er zijn, hoeveel daarvan al hun lijnen hebben (af) en hoe ver het nieuwste is (0 tot 1). */
export function toestand(t) {
  const D = DRAAIBOEK, zichtbaar = D.erbij.filter(x => t >= x).length, af = D.erbij.filter(x => t >= x + D.teken).length;
  return { fase: D.zin.filter(g => t >= g).length, n: STANDAARD.begin + zichtbaar, af: STANDAARD.begin + af, groei: zichtbaar > af ? deel(t, D.erbij[zichtbaar - 1], D.erbij[zichtbaar - 1] + D.teken) : 1 };
}
/** De vier vaste zinnen, één per fase. Elk getal is geteld. */
export function teksten() {
  const { begin, eind, tabel } = STANDAARD;
  return [
    `${begin === 2 ? 'Twee' : begin} protonen in een kern. Links: ze trekken aan elkaar, dat is ${buren(begin).length} binding. Rechts: ze duwen elkaar weg, dat is ${paren(begin).length} paar. De neutronen zijn weggelaten.`,
    'Er komt steeds een proton bij. Links krijgt het alleen een lijn naar zijn directe buren. Rechts krijgt het een lijn naar elk ander proton.',
    'Kijk naar de twee tellers. Rechts komen er bij elk nieuw proton meer lijnen bij dan de keer ervoor. Links blijft dat een paar.',
    `Bij ${eind} protonen: ${buren(eind).length} bindingen tussen buren, tegen ${paren(eind).length} paren die elkaar afstoten. Bij ${tabel} protonen zijn dat al ${paren(tabel).length} paren.`
  ];
}
export const MIDDEN = [[90, 118], [270, 118]], STAP = 26;
const opDoek = (i, kant) => [MIDDEN[kant][0] + plek(i)[0] * STAP - 6, MIDDEN[kant][1] + plek(i)[1] * STAP];
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t) {
  const S = toestand(t);
  let s = `<svg viewBox="0 0 360 236" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  [['trekken: alleen buren', buren, TREK, 'bindingen'], ['duwen: elk paar', paren, DUW, 'paren']].forEach(([titel, lijnen, kleur, woord], kant) => {
    const x = MIDDEN[kant][0];
    s += `<text x="${x}" y="22" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">${titel}</text>`;
    for (const [a, b] of lijnen(S.n)) {
      const nieuw = b >= S.af, p = opDoek(a, kant), q = opDoek(b, kant), g = nieuw ? S.groei : 1;
      /* een nieuwe lijn groeit vanuit het nieuwe proton */
      s += `<line data-${woord}="${nieuw ? 'nieuw' : 'af'}" x1="${f1(q[0])}" y1="${f1(q[1])}" x2="${f1(q[0] + (p[0] - q[0]) * g)}" y2="${f1(q[1] + (p[1] - q[1]) * g)}" stroke="${kleur}" stroke-width="${kant ? 1.6 : 3.4}"${kant ? ' stroke-dasharray="4 3"' : ''}/>`;
    }
    for (let i = 0; i < S.n; i++) { const [px, py] = opDoek(i, kant); s += `<circle data-proton cx="${f1(px)}" cy="${f1(py)}" r="9" fill="${PROTON}" stroke="${INKT}" stroke-width="${i >= S.af ? 2.8 : 1.4}"/><text x="${f1(px)}" y="${f1(py + 5)}" font-size="14" font-weight="700" text-anchor="middle" fill="${INKT}">+</text>`; }
    s += `<text data-teller="${woord}" x="${x}" y="212" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">${woord}: ${lijnen(S.af).length}</text>`;
  });
  s += `<text data-protonen x="180" y="231" font-size="14" text-anchor="middle" fill="${INKT}">protonen: ${S.af}</text><path d="M180 34V196" stroke="${INKT}" stroke-width="1" stroke-dasharray="2 5" opacity=".5"/>`;
  return { svg: s + '</svg>', tekst: teksten()[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function parenAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 24000, fasen: FASEN, naam: 'Twee keer hetzelfde groepje protonen. Links lijnen tussen buren, rechts lijnen tussen elk paar. Er komt steeds een proton bij. Rechts komen er veel sneller lijnen bij.', teken: t => beeld(t) };
}
