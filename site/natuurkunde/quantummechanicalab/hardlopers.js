/* De hardlopers — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, idee uit ronde 5).

   Negen hardlopers, in drie banen met elk een eigen snelheid, lopen boven het golfpakket. De groep rekt uit, het pakket
   wordt even hard breder en daardoor lager. Daarna hetzelfde met een pakket dat smal begint: daar liggen de snelheden
   verder uit elkaar, en het is na dezelfde tijd breder dan het eerste.

   Gebruik, in uitleghulp.js van dit lab:
     import { lopersAnimatie } from './hardlopers.js';
     lopersAnimatie('hardlopers');
   Een variant is een instelling, geen kopie: lopersAnimatie('naam', { breed: 1.2, smal: 0.6, duur: 30 }).

   Het rekenmodel is dat van het lab: `pakketMaten`, `gauss` en `snelheid` uit model.js. De lopers krijgen de spreiding
   in plaats en in snelheid van het pakket. Dat hun groep precies even breed wordt als het pakket, is een uitkomst: de
   test meet de spreiding van de negen lopers en legt die naast Δx uit het lab.

   Geen DOM: alles draait ook in Node. Getest met: node --test bronnen/tests/quantum-animaties.test.mjs */
import { pakketMaten, gauss, snelheid } from './model.js';

const INKT = '#16233b', VAK = '#c2410c', ZACHT = '#fbd9c8', GRIJS = '#5b6578';
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), f1 = x => (+x).toFixed(1);

/** breed en smal: de beginbreedte Δx₀ van de twee pakketten (nm) · k: gemiddelde impuls p₀/ℏ (nm⁻¹) · massa (mₑ) · duur: hoe lang ze lopen (fs). */
export const STANDAARD = { breed: 1, smal: 0.5, k: 2, massa: 1, duur: 20 };
export const FASEN = 4;
const model = inst => ({ ...STANDAARD, ...inst });
export const pakket = (welk, inst) => { const m = model(inst); return { sigma: m[welk], k: m.k, massa: m.massa }; };

/** De negen lopers op tijdstip `tijd` (fs): drie startplekken × drie snelheden, met dezelfde spreiding als het pakket.
    De spreiding in snelheid is Δv = Δx₀ / (spreidingstijd): voor een smal pakket is die groter. */
export function lopers(welk, tijd, inst) {
  const p = pakket(welk, inst), M = pakketMaten(1, p), dv = p.sigma * M.tau, v0 = snelheid(p.k, p.massa), w = Math.sqrt(1.5), uit = [];
  for (const baan of [-1, 0, 1]) for (const plek of [-1, 0, 1]) uit.push({ baan, v: v0 + baan * w * dv, x: plek * w * p.sigma + (v0 + baan * w * dv) * tijd });
  return uit;
}
/** Het midden en de spreiding (standaardafwijking) van een groep lopers: gemeten, niet ingevuld. */
export function groep(L) {
  const midden = L.reduce((a, l) => a + l.x, 0) / L.length;
  return { midden, breedte: Math.sqrt(L.reduce((a, l) => a + (l.x - midden) ** 2, 0) / L.length) };
}

/* Draaiboek: het brede pakket loopt, daarna het smalle. */
export const DRAAIBOEK = { breed: [.06, .3], wissel: .4, smal: [.72, .95] };
export function toestand(t, inst) {
  const m = model(inst), D = DRAAIBOEK; t = klem(t);
  const welk = t < D.wissel ? 'breed' : 'smal', loop = welk === 'breed' ? D.breed : D.smal;
  const tijd = m.duur * klem((t - loop[0]) / (loop[1] - loop[0]));
  return { m, welk, tijd, fase: t < D.breed[1] ? 0 : t < D.wissel ? 1 : t < D.smal[1] ? 2 : 3, maten: pakketMaten(tijd, pakket(welk, inst)) };
}
export const nm = x => `${x.toFixed(1).replace('.', ',')} nm`;

/** De vier vaste zinnen, één per fase. Elk getal komt uit het model van het lab. */
export function teksten(inst) {
  const m = model(inst), B = pakketMaten(m.duur, pakket('breed', inst)).breedte, S = pakketMaten(m.duur, pakket('smal', inst)).breedte, fs = String(m.duur).replace('.', ',');
  return [
    `Negen hardlopers staan klaar. In elke baan lopen ze even hard, maar de banen verschillen in snelheid. Eronder staat het golfpakket: de golven erin hebben ook elk een eigen snelheid. Het pakket is nu ${nm(m.breed)} breed.`,
    `Na ${fs} fs. De snelle lopers zijn vooruit, de langzame achter: de groep is uitgerekt. Het pakket is even hard breder geworden: ${nm(B)}. Het is ook lager, want de oppervlakte blijft gelijk.`,
    `Nu een pakket dat smal begint: ${nm(m.smal)}. Voor zo'n smalle piek zijn meer verschillende impulsen nodig. De snelheden van de lopers liggen dus verder uit elkaar.`,
    `Na dezelfde ${fs} fs is dit pakket ${nm(S)} breed. Het begon smaller, maar het is nu breder dan het eerste (${nm(B)}). Een smal pakket loopt het snelst uit elkaar.`
  ];
}

/* Maten van de tekening (viewBox 360 × 310): boven de drie banen, daaronder |Ψ|² op dezelfde x-as. */
const X0 = 16, BREED = 328, BAAN = [62, 88, 114], YP = 252, HP = 84;
/** De x-as: van links van de start tot rechts van de snelste loper aan het eind. Geeft px per nm en de plek van x = 0. */
export function schaal(inst) {
  const m = model(inst), alle = ['breed', 'smal'].flatMap(w => [0, m.duur].flatMap(tijd => lopers(w, tijd, inst).map(l => l.x)));
  const links = Math.min(...alle) - 1.2, rechts = Math.max(...alle, ...['breed', 'smal'].map(w => { const M = pakketMaten(m.duur, pakket(w, inst)); return M.midden + 2.6 * M.breedte; })) + .3;
  return { s: BREED / (rechts - links), x0: X0 - links * BREED / (rechts - links), links, rechts, top: Math.max(gauss(0, 0, pakket('smal', inst)).kans, gauss(0, 0, pakket('breed', inst)).kans) };
}
function kromme(p, tijd, K, n = 110) {
  let d = '';
  for (let i = 0; i <= n; i++) { const x = K.links + (K.rechts - K.links) * i / n; d += `${i ? 'L' : 'M'}${f1(K.x0 + x * K.s)} ${f1(YP - HP * gauss(x, tijd, p).kans / K.top)}`; }
  return d;
}

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const S = toestand(t, inst), m = S.m, K = schaal(inst), p = pakket(S.welk, inst), L = lopers(S.welk, S.tijd, inst), G = groep(L), px = x => K.x0 + x * K.s;
  let s = `<svg viewBox="0 0 360 310" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text x="${X0}" y="20" font-size="15" fill="${INKT}">${S.welk === 'breed' ? 'Pakket dat breed begint' : 'Pakket dat smal begint'}</text><text x="${X0 + BREED}" y="20" font-size="15" text-anchor="end" fill="${INKT}">tijd: <tspan data-tijd="${S.tijd.toFixed(3)}" font-weight="700">${S.tijd.toFixed(0)} fs</tspan></text>`;
  /* de drie banen met de lopers; rechts de naam van de baan */
  ['langzaam', 'gemiddeld', 'snel'].forEach((naam, i) => {
    s += `<line x1="${X0}" y1="${BAAN[i] + 9}" x2="${X0 + BREED}" y2="${BAAN[i] + 9}" stroke="${GRIJS}" stroke-width="1" stroke-dasharray="2 4"/><text x="${X0 + BREED}" y="${BAAN[i] + 5}" font-size="14" text-anchor="end" fill="${INKT}">${naam}</text>`;
  });
  s += `<line x1="${f1(px(0))}" y1="${BAAN[0] - 14}" x2="${f1(px(0))}" y2="${YP}" stroke="${GRIJS}" stroke-width="1.5" stroke-dasharray="4 4"/><text x="${f1(px(0))}" y="${BAAN[0] - 18}" font-size="14" text-anchor="middle" fill="${INKT}">start</text>`;
  for (const l of L) { const x = px(l.x), y = BAAN[l.baan + 1];
    s += `<g data-loper="${l.baan}" data-x="${f1(x)}"><circle cx="${f1(x)}" cy="${y - 6}" r="4" fill="${INKT}"/><path d="M${f1(x)} ${y - 2}v5m0 0l-4 6m4 -6l4 6M${f1(x - 4)} ${y + 1}h8" fill="none" stroke="${INKT}" stroke-width="2" stroke-linecap="round"/></g>`; }
  /* het pakket: |Ψ|² uit het lab, op dezelfde x-as. Het eindbeeld van het brede pakket blijft als stippellijn staan. */
  s += `<line x1="${X0}" y1="${YP}" x2="${X0 + BREED}" y2="${YP}" stroke="${INKT}" stroke-width="2"/><text x="${X0 + BREED}" y="${YP - HP - 6}" font-size="14" text-anchor="end" fill="${VAK}">|Ψ|²: de kans om het deeltje daar te vinden</text>`;
  if (S.welk === 'smal') s += `<path data-eerder d="${kromme(pakket('breed', inst), m.duur, K)}" fill="none" stroke="${GRIJS}" stroke-width="1.8" stroke-dasharray="4 4"/>`;
  s += `<path data-pakket="${S.maten.breedte.toFixed(4)}" d="${kromme(p, S.tijd, K)}L${X0 + BREED} ${YP}L${X0} ${YP}Z" fill="${ZACHT}" stroke="${VAK}" stroke-width="3" stroke-linejoin="round"/>`;
  /* de breedte: van één Δx links tot één Δx rechts van het midden, bij de groep en bij het pakket */
  const maat = (y, midden, breedte, naam) => `<path data-breedte="${naam}" data-van="${f1(px(midden - breedte))}" data-tot="${f1(px(midden + breedte))}" d="M${f1(px(midden - breedte))} ${y - 5}v10m0 -5H${f1(px(midden + breedte))}m0 -5v10" fill="none" stroke="${INKT}" stroke-width="2.5"/>`;
  s += maat(BAAN[2] + 24, G.midden, G.breedte, 'groep') + maat(YP + 13, S.maten.midden, S.maten.breedte, 'pakket');
  s += `<text x="${X0}" y="${YP + 36}" font-size="15" fill="${INKT}">breedte Δx van het pakket: <tspan font-weight="700">${nm(S.maten.breedte)}</tspan></text>`;
  if (S.welk === 'smal') s += `<text x="${X0}" y="${YP + 54}" font-size="14" fill="${INKT}">stippellijn: het brede pakket na ${m.duur} fs (${nm(pakketMaten(m.duur, pakket('breed', inst)).breedte)})</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser, want dan bestaat UitlegHulp niet. */
export function lopersAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 26000, fasen: FASEN,
    naam: 'Negen hardlopers met verschillende snelheden boven een golfpakket. De groep rekt uit en het pakket wordt even hard breder. Een pakket dat smal begint, wordt het snelst breed.',
    teken: t => beeld(t, inst)
  };
}
