/* Knippen en stapelen — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Eerst de vergelijking uit de hulptekst: drie weken op één rij. Knip de rij in stukken van zeven en leg ze onder elkaar:
   alle maandagen staan in één kolom. Daarna wat ze voorstelt: de elementen van 1869 van licht naar zwaar, van lithium tot
   kalium. Dezelfde knip zet lithium, natrium en kalium onder elkaar.

   Gebruik, in uitleghulp.js van dit lab:
     import { stapelAnimatie } from './stapelen.js';
     stapelAnimatie('stapelen');
   Waar geknipt wordt, is nergens ingevuld: `periode` zoekt in de rij na hoeveel stappen het eerste ding terugkomt.
   De elementen komen uit gedeeld/elementen.js (bekend rond 1869, op volgorde van massa).

   Geen DOM: `weken`, `elementen1869`, `periode`, `stapel`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/periodiek-systeem-animaties.test.mjs */
import { ELEMENTEN } from '../../gedeeld/elementen.js';
const INKT = '#16233b', VAK = '#6d28d9';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
const DAGEN = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag'];

/** De kalender: zoveel weken achter elkaar. Elk ding heeft een naam, een letter voor in het vakje en een soort. */
export const weken = (n = 3) => Array.from({ length: n * DAGEN.length }, (_, i) => { const d = DAGEN[i % DAGEN.length]; return { naam: d, teken: d[0], soort: d }; });
/** De elementen die rond 1869 bekend waren, van lithium tot en met kalium, op volgorde van massa. De soort is de groep waarin het element nu staat. */
export function elementen1869() {
  const van = ELEMENTEN.find(e => e.sym === 'Li').massa, tot = ELEMENTEN.find(e => e.sym === 'K').massa;
  return ELEMENTEN.filter(e => e.k1869 && e.massa >= van && e.massa <= tot).sort((a, b) => a.massa - b.massa).map(e => ({ naam: e.naam, teken: e.sym, soort: e.g }));
}
/** Na hoeveel stappen komt de soort van het eerste ding terug? */
export function periode(rij) { const p = rij.findIndex((x, i) => i > 0 && x.soort === rij[0].soort); if (p < 1) throw new Error('stapelen: het eerste ding komt niet terug'); return p; }
/** De rij in stukken van één periode, onder elkaar. */
export function stapel(rij) { const p = periode(rij), uit = []; for (let i = 0; i < rij.length; i += p) uit.push(rij.slice(i, i + p)); return uit; }
/** De twee scènes: de kalender en de elementen. Elke scène heeft haar eigen maten en woorden. */
export function scenes() {
  return [
    { rij: weken(), w: 16, h: 22, x0: 6, titel: 'drie weken op één rij', stap: 'dagen verder', kolom: ['alle maandagen', 'onder elkaar'] },
    { rij: elementen1869(), w: 22, h: 24, x0: 9, titel: 'elementen van 1869, van licht naar zwaar', stap: 'elementen verder', kolom: ['deze drie lijken', 'op elkaar: een groep'] }
  ];
}
/* Draaiboek per scène: eerst gaat de rij open op de knipplekken, dan schuiven de stukken onder elkaar. */
export const DRAAIBOEK = { scene: [[0, .5], [.5, 1]], knip: [.28, .4], stapel: [.44, .62], zin: [.14, .5, .72] };
/** Wat er op tijdstip t te zien is: welke scène, hoe ver de knip open is en hoe ver de stukken gestapeld zijn (elk 0 tot 1). */
export function toestand(t) {
  const scene = t < DRAAIBOEK.scene[1][0] ? 0 : 1, u = deel(t, ...DRAAIBOEK.scene[scene]);
  return { fase: DRAAIBOEK.zin.filter(g => t >= g).length, scene, knip: glad(deel(u, ...DRAAIBOEK.knip)), stapel: glad(deel(u, ...DRAAIBOEK.stapel)) };
}
/** De vier vaste zinnen, één per fase. Het getal komt uit `periode`. */
export function teksten() {
  const [K, E] = scenes(), pk = periode(K.rij), pe = periode(E.rij), groep = stapel(E.rij).map(r => r[0].naam);
  const lijst = groep.slice(0, -1).join(', ') + ' en ' + groep[groep.length - 1], hoofd = x => x[0].toUpperCase() + x.slice(1);
  return [
    `Drie weken achter elkaar op één rij. Om de ${pk} dagen komt er een maandag voorbij.`,
    `Knip de rij in stukken van ${pk} en leg ze onder elkaar. Alle maandagen staan nu in één kolom.`,
    `Nu de elementen die in 1869 bekend waren, van licht naar zwaar. ${hoofd(lijst)} lijken op elkaar. Ze komen steeds ${pe} elementen verder terug.`,
    `Knip de rij af vóór ${groep.slice(1).join(' en vóór ')} en stapel de stukken. Elementen die op elkaar lijken, staan nu onder elkaar: een groep.`
  ];
}
export const Y0 = 58, GAT = 6;
/** De plek (linkerbovenhoek) van ding i in een scène. In de rij: naast elkaar, met een gat op de knipplekken. Gestapeld: per stuk een regel. */
export function plek(i, sc, S) {
  const p = periode(sc.rij), r = Math.floor(i / p), k = i % p;
  const rij = [sc.x0 + i * sc.w + r * GAT * S.knip, Y0], gestapeld = [sc.x0 + k * sc.w, Y0 + r * (sc.h + GAT)];
  return [rij[0] + (gestapeld[0] - rij[0]) * S.stapel, rij[1] + (gestapeld[1] - rij[1]) * S.stapel];
}
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t) {
  const S = toestand(t), sc = scenes()[S.scene], p = periode(sc.rij), rijen = stapel(sc.rij).length;
  let s = `<svg viewBox="0 0 360 164" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text x="${sc.x0}" y="30" font-size="16" font-weight="700" fill="${INKT}">${sc.titel}</text>`;
  sc.rij.forEach((d, i) => {
    const [x, y] = plek(i, sc, S), eerste = d.soort === sc.rij[0].soort;
    s += `<rect data-vakje="${d.teken}" data-eerste="${eerste ? 1 : 0}" x="${f1(x)}" y="${f1(y)}" width="${sc.w}" height="${sc.h}" fill="${eerste ? VAK : '#fff'}" stroke="${INKT}" stroke-width="1.2"/><text x="${f1(x + sc.w / 2)}" y="${f1(y + sc.h / 2 + 5)}" font-size="14" font-weight="${eerste ? 700 : 400}" text-anchor="middle" fill="${eerste ? '#fff' : INKT}">${d.teken}</text>`;
  });
  if (S.stapel <= 0) {
    /* in de rij: een boogje van het eerste ding naar het volgende van dezelfde soort */
    for (let r = 0; r + 1 < rijen; r++) { const a = plek(r * p, sc, S)[0] + sc.w / 2, b = plek((r + 1) * p, sc, S)[0] + sc.w / 2, y = Y0 + sc.h + 8; s += `<path data-boog d="M${f1(a)} ${y}v8H${f1(b)}v-8" fill="none" stroke="${INKT}" stroke-width="1.6"/><text x="${f1((a + b) / 2)}" y="${y + 26}" font-size="14" text-anchor="middle" fill="${INKT}">${p} ${sc.stap}</text>`; }
  } else if (S.stapel >= 1) {
    /* gestapeld: een kader om de eerste kolom */
    const hoog = rijen * (sc.h + GAT) - GAT, x = sc.x0 + p * sc.w + 14;
    s += `<rect data-kolom x="${sc.x0 - 3}" y="${Y0 - 3}" width="${sc.w + 6}" height="${hoog + 6}" fill="none" stroke="${INKT}" stroke-width="2.6" rx="3"/>`;
    sc.kolom.forEach((regel, j) => { s += `<text x="${x}" y="${Y0 + 16 + j * 20}" font-size="14" fill="${INKT}">${regel}</text>`; });
  }
  return { svg: s + '</svg>', tekst: teksten()[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function stapelAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 22000, fasen: FASEN, naam: 'Een lange rij wordt in stukken geknipt en gestapeld. Eerst de dagen van drie weken: de maandagen komen onder elkaar. Dan de elementen: lithium, natrium en kalium komen onder elkaar.', teken: t => beeld(t) };
}
