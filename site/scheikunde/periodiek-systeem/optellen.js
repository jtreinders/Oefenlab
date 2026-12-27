/* Optellen op de kernkaart — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Een kaart met neutronen naar rechts en protonen omhoog. Een lichte en een zware kern worden opgeteld: de pijl van de
   lichte kern schuift naar de zware. De som heeft genoeg protonen, maar te weinig neutronen voor het eiland rond
   184 neutronen. Daarna schiet de hete kern neutronen weg en raakt hij nog verder van het eiland.

   Gebruik, in uitleghulp.js van dit lab:
     import { optelAnimatie } from './optellen.js';
     optelAnimatie('optellen-kernkaart');
   De uitkomst wordt nergens ingevuld: ze volgt uit *protonen bij protonen, neutronen bij neutronen*. De kernen komen uit
   gedeeld/nucliden.js. Het eiland staat op dezelfde plek en is even groot als op de kaart van het lab (platen.js). Het is vaag getekend: niemand weet precies waar de rand ligt.
   Met opzet een combinatie die niet in de oefenvragen staat. De naam van het nieuwe element wordt niet genoemd:
   een oefenvraag met andere kernen komt op hetzelfde aantal protonen uit en vraagt daarna naar die naam.

   Geen DOM: `kern`, `som`, `verdampt`, `tekort`, `venster`, `opKaart`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/periodiek-systeem-animaties.test.mjs */
import { NUCLIDEN } from '../../gedeeld/nucliden.js';
import { BIJ_Z } from '../../gedeeld/elementen.js';
const INKT = '#16233b', VAK = '#6d28d9', LICHT = '#f4b03c', EILAND = '#c9a6f5', LEEG = '#e2e8f0';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
/* schil: de volgende volle neutronenschil. eiland: midden en halve breedte, zoals op de kaart van het lab. weg: neutronen die de hete kern wegschiet. */
export const STANDAARD = { licht: 'Ca-48', zwaar: 'Cm-248', schil: 184, eiland: { N: 184, Z: 116, rn: 12, rz: 8 }, weg: 3 };
export const FASEN = 4;

/** Een kern uit de gegevens van de site: naam, protonen (Z) en neutronen (N). */
export function kern(id) { const k = NUCLIDEN[id]; if (!k) throw new Error('optellen: onbekende kern ' + id); return { naam: `${BIJ_Z[k.Z].naam}-${k.A}`, Z: k.Z, N: k.A - k.Z }; }
/** Samensmelten: protonen bij protonen, neutronen bij neutronen. */
export function som() { const a = kern(STANDAARD.licht), b = kern(STANDAARD.zwaar); return { Z: a.Z + b.Z, N: a.N + b.N }; }
/** De kern nadat hij k neutronen heeft weggeschoten: het aantal protonen blijft gelijk. */
export const verdampt = k => { const s = som(); return { Z: s.Z, N: s.N - k }; };
/** Hoeveel neutronen een kern te weinig heeft voor de volle schil. */
export const tekort = k => STANDAARD.schil - k.N;
export const DRAAIBOEK = { schuif: [.14, .32], zoom: [.44, .6], weg: [.76, .94], zin: [.12, .44, .74] };
/** Wat er op tijdstip t te zien is: hoe ver de pijl is opgeschoven, hoe ver is ingezoomd en hoeveel neutronen er weg zijn. */
export function toestand(t) {
  const D = DRAAIBOEK, weg = deel(t, ...D.weg) * STANDAARD.weg;
  return { fase: D.zin.filter(g => t >= g).length, schuif: glad(deel(t, ...D.schuif)), zoom: glad(deel(t, ...D.zoom)), weg, wegHeel: Math.floor(weg + 1e-9) };
}
/* De tekening. Het venster is het stuk van de kaart dat in beeld is; bij inzoomen krimpt het naar het eiland. */
export const DOEK = { x0: 46, x1: 344, y0: 198, y1: 24 };
const VER = { n0: 0, n1: 200, z0: 0, z1: 130 }, DICHT = { n0: 160, n1: 200, z0: 107, z1: 125 };
export function venster(zoom) { const uit = {}; for (const k of Object.keys(VER)) uit[k] = VER[k] + (DICHT[k] - VER[k]) * zoom; return uit; }
/** De plek op het doek van een kern met N neutronen en Z protonen. Alles in het beeld gebruikt deze functie. */
export function opKaart(N, Z, zoom) { const v = venster(zoom); return [DOEK.x0 + (DOEK.x1 - DOEK.x0) * (N - v.n0) / (v.n1 - v.n0), DOEK.y0 - (DOEK.y0 - DOEK.y1) * (Z - v.z0) / (v.z1 - v.z0)]; }
const STABIEL = Object.values(NUCLIDEN).filter(k => k.t === 0).map(k => [k.A - k.Z, k.Z]);
const ZWAAR = Object.values(NUCLIDEN).filter(k => k.t !== 0 && k.Z >= 104).map(k => [k.A - k.Z, k.Z]);
const streepjes = (a, b) => { const ruw = (b - a) / 4, macht = 10 ** Math.floor(Math.log10(ruw)), stap = [1, 2, 5, 10].map(x => x * macht).find(x => x >= ruw), uit = []; for (let x = Math.ceil(a / stap) * stap; x <= b + 1e-9; x += stap) uit.push(x); return uit; };
/** De vier vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten() {
  const a = kern(STANDAARD.licht), b = kern(STANDAARD.zwaar), s = som(), na = verdampt(STANDAARD.weg);
  return [
    `Een kaart van kernen: naar rechts meer neutronen, omhoog meer protonen. De lichte kern is ${a.naam}, de zware is ${b.naam}. Het eiland ligt rechtsboven.`,
    `Samensmelten is optellen. De pijl van de lichte kern schuift naar de zware. Protonen: ${a.Z} + ${b.Z} = ${s.Z}. Neutronen: ${a.N} + ${b.N} = ${s.N}.`,
    `Van dichtbij. De protonen kloppen. Maar het eiland ligt rond ${STANDAARD.schil} neutronen en de nieuwe kern heeft er ${s.N}. Dat zijn er ${tekort(s)} te weinig, terwijl ${a.naam} voor een lichte kern al veel neutronen heeft.`,
    `De nieuwe kern is heet. Hij koelt af door ${STANDAARD.weg} neutronen weg te schieten. Nu heeft hij er ${na.N}: ${tekort(na)} te weinig. Hij is juist verder van het eiland geraakt.`
  ];
}
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t) {
  const S = toestand(t), z = S.zoom, v = venster(z), P = (N, Z) => opKaart(N, Z, z), a = kern(STANDAARD.licht), b = kern(STANDAARD.zwaar), s0 = som(), nu = { Z: s0.Z, N: s0.N - S.weg }, E = STANDAARD.eiland;
  const D = DOEK, pxN = (D.x1 - D.x0) / (v.n1 - v.n0), pxZ = (D.y0 - D.y1) / (v.z1 - v.z0), ver = z < .5, binnen = (N, Z) => N >= v.n0 && N <= v.n1 && Z >= v.z0 && Z <= v.z1;
  let s = `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><clipPath id="optel-doek"><rect x="${D.x0}" y="${D.y1}" width="${D.x1 - D.x0}" height="${D.y0 - D.y1}"/></clipPath><radialGradient id="optel-vaag"><stop offset="0" stop-color="${EILAND}"/><stop offset=".55" stop-color="${EILAND}" stop-opacity=".6"/><stop offset="1" stop-color="${EILAND}" stop-opacity="0"/></radialGradient>`;
  s += `<rect x="${D.x0}" y="${D.y1}" width="${D.x1 - D.x0}" height="${D.y0 - D.y1}" fill="#fff" stroke="${INKT}" stroke-width="1.4"/>`;
  for (const n of streepjes(v.n0, v.n1)) { const x = P(n, 0)[0]; s += `<path d="M${f1(x)} ${D.y0}v5" stroke="${INKT}"/><text x="${f1(x)}" y="${D.y0 + 19}" font-size="14" text-anchor="middle" fill="${INKT}">${Math.round(n)}</text>`; }
  for (const p of streepjes(v.z0, v.z1)) { const y = P(0, p)[1]; s += `<path d="M${D.x0} ${f1(y)}h-5" stroke="${INKT}"/><text x="${D.x0 - 8}" y="${f1(y + 5)}" font-size="14" text-anchor="end" fill="${INKT}">${Math.round(p)}</text>`; }
  s += `<text x="${D.x1}" y="${D.y0 + 37}" font-size="14" text-anchor="end" fill="${INKT}">neutronen →</text><text x="4" y="16" font-size="14" fill="${INKT}">protonen ↑</text>`;
  s += `<g clip-path="url(#optel-doek)">`;
  /* het eiland en de volle schil */
  const [ex, ey] = P(E.N, E.Z), sx = P(STANDAARD.schil, 0)[0];
  s += `<ellipse data-eiland cx="${f1(ex)}" cy="${f1(ey)}" rx="${f1(E.rn * pxN)}" ry="${f1(E.rz * pxZ)}" fill="url(#optel-vaag)"/><path data-schil d="M${f1(sx)} ${D.y1}V${D.y0}" stroke="${VAK}" stroke-width="1.4" stroke-dasharray="4 4"/>`;
  /* de stabiele kernen, en van dichtbij de superzware kernen die al gemaakt zijn */
  const blok = Math.max(2, Math.min(pxN, pxZ) * .8);
  for (const [N, Z] of STABIEL) if (binnen(N, Z)) { const [x, y] = P(N, Z); s += `<rect x="${f1(x - blok / 2)}" y="${f1(y - blok / 2)}" width="${f1(blok)}" height="${f1(blok)}" fill="${INKT}" opacity=".55"/>`; }
  if (!ver) for (const [N, Z] of ZWAAR) if (binnen(N, Z)) { const [x, y] = P(N, Z); s += `<rect data-gemaakt x="${f1(x - blok / 2)}" y="${f1(y - blok / 2)}" width="${f1(blok)}" height="${f1(blok)}" fill="#fff" stroke="${INKT}" stroke-width="1" opacity=".7"/>`; }
  const pijl = (van, naar, kleur, soort) => { const [x1, y1] = P(...van), [x2, y2] = P(...naar), h = Math.atan2(y2 - y1, x2 - x1), k = (d, r) => `${f1(x2 - r * Math.cos(h + d))} ${f1(y2 - r * Math.sin(h + d))}`; return `<path data-pijl="${soort}" d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}M${k(.45, 9)}L${f1(x2)} ${f1(y2)}L${k(-.45, 9)}" fill="none" stroke="${kleur}" stroke-width="2.6" stroke-linejoin="round"/>`; };
  const stip = (k, kleur, soort, r = 6) => { const [x, y] = P(k.N, k.Z); return `<circle data-kern="${soort}" data-n="${k.N}" data-z="${k.Z}" cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${kleur}" stroke="${INKT}" stroke-width="1.6"/>`; };
  /* de lichte kern als pijl vanaf nul; dezelfde pijl schuift naar de zware kern */
  s += pijl([0, 0], [a.N, a.Z], LICHT, 'licht');
  if (S.fase >= 1) { const u = S.schuif; s += pijl([b.N * u, b.Z * u], [b.N * u + a.N, b.Z * u + a.Z], LICHT, 'opgeteld'); }
  s += stip(a, LICHT, 'licht') + stip(b, VAK, 'zwaar');
  if (S.schuif >= 1) {
    s += stip(nu, '#fff', 'nieuw', 7);
    /* de weggeschoten neutronen */
    for (let k = 0; k < STANDAARD.weg; k++) { const d = klem(S.weg - k); if (d > 0 && d < 1) { const [x, y] = P(s0.N - k, s0.Z); s += `<circle data-neutron cx="${f1(x - 6 - 30 * d)}" cy="${f1(y + 10 + 46 * d)}" r="4" fill="${LEEG}" stroke="${INKT}" stroke-width="1.2"/>`; } }
  }
  s += `</g>`;
  /* namen en getallen: buiten de uitsnede, zodat ze niet worden afgekapt */
  if (ver) {
    const [ax, ay] = P(a.N, a.Z), [bx, by] = P(b.N, b.Z);
    if (binnen(a.N, a.Z)) s += `<text x="${f1(ax + 10)}" y="${f1(ay + 16)}" font-size="14" fill="${INKT}">${a.naam}</text>`;
    if (binnen(b.N, b.Z)) s += `<text x="${f1(bx - 10)}" y="${f1(by - 8)}" font-size="14" text-anchor="end" fill="${INKT}">${b.naam}</text>`;
    s += `<text x="${f1(Math.min(ex, 322))}" y="${f1(ey + E.rz * pxZ + 16)}" font-size="14" font-weight="700" text-anchor="middle" fill="${VAK}">eiland?</text>`;
    if (S.schuif >= 1) { const [x, y] = P(nu.N, nu.Z); s += `<text x="${f1(x - 12)}" y="${f1(y + 5)}" font-size="14" font-weight="700" text-anchor="end" fill="${INKT}" stroke="#fff" stroke-width="4" paint-order="stroke">${nu.Z} protonen, ${Math.round(nu.N)} neutronen</text>`; }
  } else if (z >= 1) {
    const heel = { Z: nu.Z, N: s0.N - S.wegHeel }, [x, y] = P(heel.N, heel.Z), yl = y + 34;
    s += `<text x="${f1(sx)}" y="${D.y1 + 16}" font-size="14" font-weight="700" text-anchor="middle" fill="${VAK}" stroke="#fff" stroke-width="4" paint-order="stroke">${STANDAARD.schil} neutronen</text>`;
    s += `<path data-tekort d="M${f1(x)} ${f1(yl)}H${f1(sx)}M${f1(x)} ${f1(yl - 5)}v10M${f1(sx)} ${f1(yl - 5)}v10" stroke="${INKT}" stroke-width="1.8"/><text data-tekort-getal="${tekort(heel)}" x="${f1((x + sx) / 2)}" y="${f1(yl + 19)}" font-size="14" font-weight="700" text-anchor="middle" fill="${INKT}" stroke="#fff" stroke-width="4" paint-order="stroke">${tekort(heel)} te weinig</text>`;
    s += `<text data-nieuw x="${f1(x)}" y="${f1(y - 14)}" font-size="14" font-weight="700" text-anchor="middle" fill="${INKT}" stroke="#fff" stroke-width="4" paint-order="stroke">${heel.N} neutronen</text>`;
  }
  return { svg: s + '</svg>', tekst: teksten()[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function optelAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 24000, fasen: FASEN, naam: 'Een kaart van kernen. Een lichte en een zware kern worden opgeteld. De som heeft te weinig neutronen voor het eiland en raakt er daarna nog verder vandaan.', teken: t => beeld(t) };
}
