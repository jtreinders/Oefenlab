/* De dubbele binding klapt open — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Een monomeer met C=C wordt eerst omgetekend: de zijgroep draait naar beneden. Dan wordt de dubbele binding een enkele en krijgt elke
   C-atoom een binding naar buiten. Daarna komen er monomeren bij en groeit de ruggengraat per monomeer met twee C-atomen.

   Gebruik, in uitleghulp.js van dit lab:
     import { klapAnimatie } from './openklappen.js';
     klapAnimatie('openklappen', { naam: 'but-1-een', groep: 'C₂H₅', koolstof: 4 });
   Geen DOM. Getest met: node --test bronnen/tests/polymeren-animaties.test.mjs */
const INKT = '#16233b', VAK = '#6d28d9', GROEP = '#0f7f69', NIEUW = '#c2410c';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
/** naam: het monomeer · groep: wat er aan de tweede C hangt · koolstof: C-atomen per monomeer · eenheden: hoeveel er in beeld aan elkaar komen. */
export const STANDAARD = { naam: 'but-1-een', groep: 'C₂H₅', koolstof: 4, eenheden: 3 };
const maak = inst => ({ ...STANDAARD, ...inst });
const VENSTER = { draai: [.08, .26], open: [.39, .56], schuif: [.7, .76], erbij: [[.74, .84], [.85, .95]] }, ZIN = [.28, .58, .7];
/** Wat er op tijdstip t te zien is. draai: 0 = zijgroep opzij, 1 = naar beneden · open: 0 = dubbele binding, 1 = opengeklapt ·
    erbij: per volgend monomeer hoe ver het is (het klapt open terwijl het aansluit). */
export function toestand(t) {
  const erbij = VENSTER.erbij.map(([a, b]) => glad(deel(t, a, b))), vast = erbij.filter(u => u >= 1).length + (t >= VENSTER.open[1] ? 1 : 0);
  return { fase: ZIN.filter(g => t >= g).length, draai: glad(deel(t, ...VENSTER.draai)), open: glad(deel(t, ...VENSTER.open)), schuif: glad(deel(t, ...VENSTER.schuif)), erbij, vast, ruggengraat: 2 * vast };
}
/** Het aantal bindingen van de twee C-atomen van de C=C, vóór en na het openklappen. Een dubbele binding telt voor twee. */
export function bindingen(open) { return open ? { links: { H: 2, C: 1, buiten: 1 }, rechts: { H: 1, C: 1, groep: 1, buiten: 1 } } : { links: { H: 2, C: 2 }, rechts: { H: 1, C: 2, groep: 1 } }; }
/** De vier vaste zinnen, één per fase. */
export function teksten(inst) {
  const m = maak(inst), n = toestand(1).ruggengraat;
  return [
    `Dit is ${m.naam}. De twee C-atomen van de C=C staan naast elkaar. De groep ${m.groep} zit aan de tweede C en draait naar beneden.`,
    `Nu is de C=C goed te zien. De dubbele binding klapt open: er blijft een enkele binding over.`,
    `Elke C heeft nu één binding over. Die steekt naar buiten. Tel maar na: elke C heeft vier bindingen.`,
    `Het volgende monomeer klapt open en sluit aan, en daarna nog een. Elk monomeer heeft ${m.koolstof} C-atomen, maar de ruggengraat groeit met 2. Na ${m.eenheden} monomeren zijn dat er ${n}.`
  ];
}
/* De tekening: per eenheid twee groepen (CH₂ en CH) op afstand A, eenheden op afstand 2·A. */
const Y = 104, A = 54;
const lijn = (x1, y1, x2, y2, kleur = INKT, dik = 3) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round"/>`;
const atoom = (x, y, w, kleur = INKT) => `<rect x="${f1(x - 17)}" y="${f1(y - 12)}" width="${w.length > 2 ? 34 : 30}" height="24" fill="#fff"/><text x="${f1(x)}" y="${f1(y + 6)}" font-size="17" font-weight="700" text-anchor="middle" fill="${kleur}">${w}</text>`;
/* één monomeer of eenheid: links-C op x, draai = stand van de zijgroep, open = hoe ver opengeklapt */
function eenheid(x, m, draai, open, y = Y, buiten = [1, 1]) {
  const hoek = (-25 + 115 * draai) * Math.PI / 180, x2 = x + A, gx = x2 + 50 * Math.cos(hoek), gy = y + 50 * Math.sin(hoek);
  let s = '';
  /* de tweede streep van de dubbele binding splitst: elke helft draait om zijn eigen C naar buiten */
  if (open < 1 && open > 0 || open >= 1) { const h = Math.PI * open, r1 = 17 + 10 * open, dy = -7 * (1 - open); for (const [cx, k, i] of [[x, 1, 0], [x2, -1, 1]]) if (open < 1 || buiten[i]) { const px = cx + k * 17 * Math.cos(h), py = y + dy - 24 * Math.sin(h); s += `<g data-buiten>${lijn(cx + k * 10 * Math.cos(h), y + dy - 10 * Math.sin(h), open >= 1 ? cx - k * r1 : px + k * 8 * Math.cos(h), open >= 1 ? y : py, NIEUW, 3.5)}</g>`; } }
  s += open > 0 ? lijn(x, y, x2, y) : lijn(x, y - 4, x2, y - 4) + lijn(x, y + 4, x2, y + 4);
  s += lijn(x2, y, gx, gy, GROEP) + atoom(gx, gy, m.groep, GROEP) + atoom(x, y, 'CH₂') + atoom(x2, y, 'CH');
  return `<g data-eenheid data-open="${open >= 1 ? 1 : 0}">${s}</g>`;
}
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = maak(inst), S = toestand(t), x0 = 152 - 116 * S.schuif;
  let s = `<svg viewBox="0 0 360 226" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><text x="12" y="22" font-size="17" font-weight="700" fill="${INKT}">${['Het monomeer', 'De C=C', 'Opengeklapt', 'De keten groeit'][S.fase]}</text>`;
  const schaal = 1.5 - .5 * S.schuif;   // het eerste monomeer staat groter in beeld
  s += `<g transform="translate(180 104) scale(${schaal.toFixed(3)}) translate(-180 -104)">${eenheid(x0, m, S.draai, S.open)}</g>`;
  /* volgende monomeren komen van rechts, klappen open en sluiten aan */
  S.erbij.forEach((u, i) => { if (!u) return; const doel = x0 + 2 * A * (i + 1), x = doel + 120 * (1 - glad(deel(u, 0, .6))); s += eenheid(x, m, 1, deel(u, .6, 1), Y, [0, 1]); if (u >= 1) s += lijn(doel - A + 17, Y, doel - 19, Y, NIEUW, 3.5); });
  /* de ruggengraat tellen */
  if (S.schuif >= 1 && S.vast) { const a = x0 - 14, b = x0 + 2 * A * (S.vast - 1) + A + 14; s += `<path d="M${f1(a)} 76v-8H${f1(b)}v8" fill="none" stroke="${VAK}" stroke-width="2"/><text x="${f1(Math.max(118, (a + b) / 2))}" y="60" font-size="15" text-anchor="middle" fill="${VAK}"><tspan data-getal="ruggengraat" font-size="19" font-weight="700">${S.ruggengraat}</tspan> C-atomen in de ruggengraat</text>`; }
  s += `<text x="180" y="212" font-size="15" text-anchor="middle" fill="${INKT}">${S.open < 1 ? m.naam : `–CH₂–CH(${m.groep})–`}</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function klapAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  if (maak(inst).eenheden !== 3) throw new Error('openklappen: er passen precies drie eenheden in de tekening');
  window.UitlegHulp.animaties[naam] = { duur: 22000, fasen: FASEN, naam: 'Een monomeer wordt omgetekend, de dubbele binding klapt open en de keten groeit met steeds twee C-atomen.', teken: t => beeld(t, inst) };
}
