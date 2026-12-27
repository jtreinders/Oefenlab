/* De bolschil — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, idee uit ronde 5).

   Links het atoom met een dunne bolschil die groter wordt. Rechts drie staven: de kans per blokje ruimte (|Ψ|², daalt),
   de grootte van de schil (stijgt) en hun product P(r). Onderaan wordt P(r) als lijn getekend terwijl de schil groeit.
   Dicht bij de kern is de schil te klein, ver weg is de kans te klein: ertussenin ligt de top.

   Gebruik, in uitleghulp.js van dit lab:
     import { schilAnimatie } from './bolschil.js';
     schilAnimatie('bolschil');
   Een variant is een instelling, geen kopie: schilAnimatie('naam', { Z: 2 }).

   Het rekenmodel is dat van het lab: Ψ komt uit `orbitaalGolf` (orbitaalmodel.js), voor het 1s-orbitaal. De schil is
   4πr², P(r) is het product. De plek van de top wordt niet ingevuld maar gezocht in de uitgerekende lijn.
   Op de assen staan geen getallen: de afstand van de top hoort bij de verdieping, niet bij deze tekening.

   Geen DOM: alles draait ook in Node. Getest met: node --test bronnen/tests/quantum-animaties.test.mjs */
import { orbitaalGolf } from './orbitaalmodel.js';

const INKT = '#16233b', VAK = '#c2410c', ZACHT = '#fbd9c8', BLAUW = '#1d4fd8', GRIJS = '#5b6578';
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), f1 = x => (+x).toFixed(1);
const glad = u => u * u * (3 - 2 * u), deel = (t, a, b) => klem((t - a) / (b - a));

/** Z: de lading van de kern · dichtbij en ver: de afstand (in a₀/Z) van het eerste en het derde stilstaande beeld · bereik: tot waar de tekening loopt. */
export const STANDAARD = { Z: 1, dichtbij: 0.18, ver: 3.2, bereik: 4 };
export const FASEN = 4;
const model = inst => ({ ...STANDAARD, ...inst });

/** De drie grootheden op afstand r (in a₀) van de kern, voor het 1s-orbitaal.
    kans: |Ψ|², de kans per blokje ruimte · schil: de oppervlakte van de bol met straal r · P: het product. */
export function opAfstand(r, inst) {
  const m = model(inst), psi = orbitaalGolf(1, 0, 0, m.Z)(r, 0, 0), kans = psi * psi, schil = 4 * Math.PI * r * r;
  return { kans, schil, P: kans * schil };
}
/** De afstand waar P(r) het grootst is: gezocht in stapjes, niet ingevuld. */
export function top(inst, n = 4000) {
  const m = model(inst), eind = m.bereik / m.Z; let best = 0, waar = 0;
  for (let i = 1; i <= n; i++) { const r = eind * i / n, P = opAfstand(r, inst).P; if (P > best) { best = P; waar = r; } }
  return { r: waar, P: best };
}

/* Draaiboek: van dichtbij naar de top, van de top naar ver weg, en terug naar de top. */
export const DRAAIBOEK = { naarTop: [.08, .3], naarVer: [.4, .62], terug: [.75, .92] };
export function toestand(t, inst) {
  const m = model(inst), D = DRAAIBOEK, T = top(inst), a = m.dichtbij / m.Z, c = m.ver / m.Z; t = klem(t);
  const r = a + (T.r - a) * glad(deel(t, ...D.naarTop)) + (c - T.r) * glad(deel(t, ...D.naarVer)) + (T.r - c) * glad(deel(t, ...D.terug));
  /* de lijn van P(r) is getekend tot de verste afstand waar de schil al geweest is */
  const getekend = t < D.naarVer[0] ? r : t < D.naarVer[1] ? r : c;
  return { m, r, getekend, T, fase: t < D.naarTop[1] ? 0 : t < D.naarVer[1] ? 1 : t < D.terug[1] ? 2 : 3, ...opAfstand(r, inst) };
}

/** De vier vaste zinnen, één per fase. Er staan geen getallen in: het gaat om groot en klein. */
export function teksten() {
  return [
    'Vlak bij de kern. De kans per blokje ruimte is hier het grootst. Maar de bolschil is heel klein: er passen maar weinig blokjes in. Samen is dat weinig: P(r) is klein.',
    'De schil wordt groter. De kans per blokje daalt, maar er komen veel blokjes bij. Hier is het product het grootst: P(r) heeft een top.',
    'Ver van de kern. De schil is nu groot. Maar de kans per blokje is hier bijna nul. P(r) is weer klein.',
    'P(r) is de grootte van de schil maal de kans per blokje. Dicht bij de kern is de schil te klein. Ver weg is de kans te klein. Ertussenin ligt de top.'
  ];
}

/* Maten van de tekening (viewBox 360 × 318): links het atoom, rechts de drie staven, onder de lijn van P(r). */
const AX = 88, AY = 100, AR = 78, STAAF = { x: [196, 252, 310], y: 150, h: 104, b: 30 }, GX = 20, GB = 320, GY = 294, GH = 70;
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const S = toestand(t, inst), m = S.m, eind = m.bereik / m.Z, px = AR / eind, nul = opAfstand(0, inst).kans, schilMax = opAfstand(eind, inst).schil;
  let s = `<svg viewBox="0 0 360 318" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* het atoom: hoe donkerder, hoe groter de kans per blokje (|Ψ|² uit het model) */
  const ringen = 26, dekking = i => i > ringen ? 0 : .85 * opAfstand(eind * (i - .5) / ringen, inst).kans / nul; let wolk = '';
  /* schijven over elkaar: samen dekken ze op elke afstand precies in verhouding tot |Ψ|² */
  for (let i = ringen; i >= 1; i--) wolk += `<circle cx="${AX}" cy="${AY}" r="${f1(eind * i / ringen * px)}" fill="${VAK}" fill-opacity="${(1 - (1 - dekking(i)) / (1 - dekking(i + 1))).toFixed(4)}"/>`;
  s += `<circle cx="${AX}" cy="${AY}" r="${AR + 4}" fill="#fff" stroke="${GRIJS}" stroke-width="1" stroke-dasharray="2 4"/>${wolk}<circle cx="${AX}" cy="${AY}" r="2" fill="${INKT}"/>`;
  s += `<circle data-schil="${S.r.toFixed(4)}" cx="${AX}" cy="${AY}" r="${f1(S.r * px)}" fill="none" stroke="${BLAUW}" stroke-width="3"/>`;
  s += `<text x="${AX}" y="${AY + AR + 24}" font-size="14" text-anchor="middle" fill="${INKT}">kern met <tspan fill="${BLAUW}" font-weight="700">bolschil</tspan></text>`;
  /* de drie staven: kans per blokje × grootte van de schil = P(r); elk in verhouding tot zijn eigen grootste waarde */
  const staaf = (i, deelVan, kleur, naam, regels) => {
    const x = STAAF.x[i], h = STAAF.h * klem(deelVan);
    return `<rect x="${x - STAAF.b / 2}" y="${STAAF.y - STAAF.h}" width="${STAAF.b}" height="${STAAF.h}" fill="none" stroke="${GRIJS}" stroke-width="1" stroke-dasharray="2 4"/>`
      + `<rect data-staaf="${naam}" data-deel="${deelVan.toFixed(4)}" x="${x - STAAF.b / 2}" y="${f1(STAAF.y - h)}" width="${STAAF.b}" height="${f1(h)}" fill="${kleur}" stroke="${INKT}" stroke-width="1.6"/>`
      + regels.map((r, k) => `<text x="${x}" y="${STAAF.y + 18 + 17 * k}" font-size="14" text-anchor="middle" fill="${INKT}">${r}</text>`).join('');
  };
  s += staaf(0, S.kans / nul, VAK, 'kans', ['kans per', 'blokje']) + staaf(1, S.schil / schilMax, BLAUW, 'schil', ['grootte', 'schil']) + staaf(2, S.P / S.T.P, INKT, 'P', ['P(r)']);
  for (const [x, teken] of [[(STAAF.x[0] + STAAF.x[1]) / 2, '×'], [(STAAF.x[1] + STAAF.x[2]) / 2 + 1, '=']]) s += `<text x="${x}" y="${STAAF.y - STAAF.h / 2 + 6}" font-size="19" font-weight="700" text-anchor="middle" fill="${INKT}">${teken}</text>`;
  /* onder: P(r) tegen de afstand, getekend tot waar de schil geweest is */
  const X = r => GX + GB * r / eind, Y = P => GY - GH * P / S.T.P; let d = `M${GX} ${GY}`; const n = 90;
  for (let i = 1; i <= n; i++) { const r = S.getekend * i / n; d += `L${f1(X(r))} ${f1(Y(opAfstand(r, inst).P))}`; }
  s += `<path d="M${GX} ${GY - GH - 6}V${GY}H${GX + GB}" fill="none" stroke="${INKT}" stroke-width="2"/><text x="${GX + GB}" y="${GY + 17}" font-size="14" text-anchor="end" fill="${INKT}">afstand tot de kern →</text><text x="${GX + 6}" y="${GY - GH + 4}" font-size="14" fill="${INKT}">P(r)</text>`;
  s += `<path data-lijn="${S.getekend.toFixed(4)}" d="${d}" fill="none" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>`;
  s += `<line x1="${f1(X(S.r))}" y1="${GY}" x2="${f1(X(S.r))}" y2="${f1(Y(S.P))}" stroke="${BLAUW}" stroke-width="2" stroke-dasharray="4 3"/><circle data-punt="${S.P.toFixed(5)}" cx="${f1(X(S.r))}" cy="${f1(Y(S.P))}" r="5.5" fill="${BLAUW}" stroke="#fff" stroke-width="1.5"/>`;
  if (S.fase === 3) s += `<text data-top x="${f1(X(S.T.r) + 12)}" y="${f1(Y(S.T.P) - 5)}" font-size="14" font-weight="700" fill="${INKT}">top</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser, want dan bestaat UitlegHulp niet. */
export function schilAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 24000, fasen: FASEN,
    naam: 'Een atoom met een dunne bolschil die groter wordt. De kans per blokje ruimte daalt, de schil groeit. Hun product P(r) is eerst klein, heeft dan een top en wordt weer klein.',
    teken: t => beeld(t, inst)
  };
}
