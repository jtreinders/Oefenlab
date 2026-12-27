/* Twee vingers in de redoxtabel — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   De linkervinger zoekt van boven naar beneden de sterkste oxidator, de rechtervinger van onder naar boven de sterkste reductor.
   Elke vinger stopt bij het eerste deeltje dat aanwezig is.

   Gebruik, in uitleghulp.js van het lab:
     import { vingerAnimatie } from './vingers.js';
     vingerAnimatie('vingers', { tabel: [['A²⁺', 'A'], …], aanwezig: ['B²⁺', 'C²⁺', 'A', 'C'] });
   De tabel staat van sterke naar zwakke oxidator, zoals in Binas. Waar de vingers stoppen, volgt uit `zoek`.
   Geen DOM. Getest met: node --test bronnen/tests/redox-animaties.test.mjs */
const INKT = '#16233b', VAK = '#6d28d9', GOED = '#17703f', ZACHT = '#4f5a6e', HUID = '#f3c9a5';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
/** Een verzonnen tabel, zodat er geen antwoord van een oefenvraag in staat. */
export const STANDAARD = { tabel: [['A²⁺', 'A'], ['B²⁺', 'B'], ['C²⁺', 'C'], ['D²⁺', 'D']], aanwezig: ['B²⁺', 'C²⁺', 'A', 'C'] };
const maak = inst => { const m = { ...STANDAARD, ...inst }; if (m.tabel.length < 3 || m.tabel.length > 5) throw new Error('vingers: de tabel heeft 3 tot 5 rijen'); return m; };
/** Welke rijen elke vinger langsgaat, in volgorde. De laatste rij is de treffer. */
export function zoek(inst) {
  const m = maak(inst), n = m.tabel.length, er = f => m.aanwezig.includes(f), links = [], rechts = [];
  for (let i = 0; i < n; i++) { links.push(i); if (er(m.tabel[i][0])) break; }
  for (let i = n - 1; i >= 0; i--) { rechts.push(i); if (er(m.tabel[i][1])) break; }
  if (!er(m.tabel[links.at(-1)][0]) || !er(m.tabel[rechts.at(-1)][1])) throw new Error('vingers: er is geen oxidator of geen reductor aanwezig');
  return { links, rechts, oxidator: m.tabel[links.at(-1)][0], reductor: m.tabel[rechts.at(-1)][1] };
}
const VENSTER = [[.05, .3], [.38, .63]], ZIN = [.26, .6, .74];
/* langs de rijen: per rij even stilstaan (om te kijken) en dan door */
function loop(rijen, u) { const n = rijen.length, p = u * n, i = Math.min(n - 1, Math.floor(p)), rest = p - i; return { rij: i === n - 1 ? rijen[i] : rijen[i] + (rijen[i + 1] - rijen[i]) * glad(deel(rest, .6, 1)), gezien: u <= 0 ? 0 : Math.min(n, i + (rest > .3 ? 1 : 0)), raak: u >= 1 || (i === n - 1 && rest > .3) }; }
/** Wat er op tijdstip t te zien is: waar elke vinger staat, hoeveel rijen al bekeken zijn en of het raak is. */
export function toestand(t, inst) {
  const Z = zoek(inst), [a, b] = VENSTER.map(([p, q]) => deel(t, p, q));
  return { fase: ZIN.filter(g => t >= g).length, links: loop(Z.links, a), rechts: loop(Z.rechts, b), eind: t >= ZIN[2] };
}
/** De vier vaste zinnen, één per fase. */
export function teksten(inst) {
  const m = maak(inst), Z = zoek(inst), mis = (rijen, k) => rijen.slice(0, -1).map(i => m.tabel[i][k]);
  const over = (l, raak) => l.length ? `${l.join(' en ')} ${l.length > 1 ? 'zijn' : 'is'} er niet. ${raak} is er wel: raak.` : `${raak} is er: meteen raak.`;
  return [
    `Een ✓ betekent: dit deeltje is er. De linkervinger begint bovenaan, bij de sterkste oxidator, en gaat omlaag.`,
    `${over(mis(Z.links, 0), Z.oxidator)} De rechtervinger begint onderaan, bij de sterkste reductor, en gaat omhoog.`,
    `${over(mis(Z.rechts, 1), Z.reductor)}`,
    `De sterkste oxidator is ${Z.oxidator}, de sterkste reductor is ${Z.reductor}. De andere deeltjes met een ✓ zijn zwakker.`
  ];
}
const X = { l: 82, r: 186 }, BR = 92, HR = 40, Y0 = 56;
const hand = (x, y, spiegel) => `<g data-vinger="${spiegel ? 'rechts' : 'links'}" transform="translate(${f1(x)} ${f1(y)}) scale(${spiegel ? -1 : 1} 1)"><path d="M0 0q0 -7 -7 -7H-30q-12 -7 -22 -3q-10 4 -10 14v6q0 12 12 13h18q7 0 7 -6q6 -1 5 -7q4 -2 2 -8h18q7 -1 7 -2z" fill="${HUID}" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/><path d="M-27 8h-13M-25 16h-13" stroke="${INKT}" stroke-width="1.5"/></g>`;
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = maak(inst), S = toestand(t, inst), Z = zoek(inst), n = m.tabel.length, onder = Y0 + n * HR;
  let s = `<svg viewBox="0 0 360 ${onder + 42}" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text x="${X.l + BR / 2}" y="${Y0 - 12}" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">oxidator</text><text x="${X.r + BR / 2}" y="${Y0 - 12}" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">reductor</text>`;
  s += `<text x="4" y="${Y0 - 12}" font-size="14" fill="${INKT}">sterk ↓</text><text x="356" y="${onder + 16}" font-size="14" text-anchor="end" fill="${INKT}">sterk ↑</text>`;
  m.tabel.forEach((rij, i) => rij.forEach((f, k) => {
    const Q = k ? S.rechts : S.links, pad = k ? Z.rechts : Z.links, x = k ? X.r : X.l, y = Y0 + i * HR, er = m.aanwezig.includes(f), gezien = pad.indexOf(i) >= 0 && pad.indexOf(i) < Q.gezien, raak = Q.raak && i === pad.at(-1);
    s += `<g data-cel="${f}"${raak ? ' data-raak' : ''}><rect x="${x}" y="${y}" width="${BR}" height="${HR}" fill="${raak ? '#dff3e4' : gezien ? '#eef0f4' : '#fff'}" stroke="${INKT}" stroke-width="1.4"/>`;
    s += `<text x="${x + 38}" y="${y + 27}" font-size="19" font-weight="${er ? 700 : 400}" text-anchor="middle" fill="${er ? INKT : ZACHT}">${f}</text>${er ? `<text x="${x + BR - 16}" y="${y + 27}" font-size="17" font-weight="700" text-anchor="middle" fill="${GOED}">✓</text>` : ''}</g>`;
  }));
  if (S.links.raak) s += `<rect x="${X.l + 1.5}" y="${Y0 + Z.links.at(-1) * HR + 1.5}" width="${BR - 3}" height="${HR - 3}" fill="none" stroke="${VAK}" stroke-width="3.5"/>`;
  if (S.rechts.raak) s += `<rect x="${X.r + 1.5}" y="${Y0 + Z.rechts.at(-1) * HR + 1.5}" width="${BR - 3}" height="${HR - 3}" fill="none" stroke="${VAK}" stroke-width="3.5"/>`;
  s += hand(X.l - 4, Y0 + (S.links.rij + .5) * HR, false) + hand(X.r + BR + 4, Y0 + (S.rechts.rij + .5) * HR, true);
  if (S.eind) s += `<text x="${X.l + BR}" y="${onder + 32}" font-size="16" font-weight="700" text-anchor="middle" fill="${VAK}">${Z.oxidator} met ${Z.reductor}</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function vingerAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  zoek(inst);
  window.UitlegHulp.animaties[naam] = { duur: 19000, fasen: FASEN, naam: 'Een tabel met links oxidatoren en rechts reductoren. De linkervinger zoekt van boven naar beneden, de rechtervinger van onder naar boven.', teken: t => beeld(t, inst) };
}
