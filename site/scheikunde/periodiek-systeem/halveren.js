/* Halveren — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Een vak met 64 kernen en een klok. Elke halveringstijd vervalt de helft van wat er nog is: 64, 32, 16, 8, 4, 2.
   Rechts komt na elke halveringstijd een regel met een staafje bij.

   Gebruik, in uitleghulp.js van dit lab:
     import { halveerAnimatie } from './halveren.js';
     halveerAnimatie('halveren');
   Een variant is een instelling: halveerAnimatie('ander', { halveringstijd: 8, eenheid: 'dagen' });
   Het aantal wordt nergens ingevuld: elke kern heeft een eigen moment waarop hij vervalt, en de tekening telt wie er nog is.
   Die momenten zijn zo gekozen dat het aantal de wet N = N₀ · (½)^(t / t½) volgt. In het echt is het toeval; dat staat in de tekst.

   Geen DOM: `levensduur`, `over`, `modeltijd`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/periodiek-systeem-animaties.test.mjs */
const INKT = '#16233b', KERN = '#6d28d9', LEEG = '#c9d3e0';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), f1 = x => (+x).toFixed(1);
export const STANDAARD = { kernen: 64, halveringstijd: 10, eenheid: 'minuten', kort: 'min' };
export const FASEN = 6;
const maak = inst => ({ ...STANDAARD, ...inst });

/* Een vaste, door elkaar geschudde volgorde: welke kern het eerst vervalt. */
const VOLGORDE = n => { const v = Array.from({ length: n }, (_, i) => i); let z = 20261227; for (let i = n - 1; i > 0; i--) { z = (z * 1103515245 + 12345) % 2147483648; const j = z % (i + 1); [v[i], v[j]] = [v[j], v[i]]; } return v; };
const BEWAARD = {}, rangen = n => BEWAARD[n] || (BEWAARD[n] = VOLGORDE(n).reduce((r, kern, k) => { r[kern] = k; return r; }, []));
/** Het moment waarop kern i vervalt. De kern met rang k (k = 0 leeft het langst) vervalt als de wet onder k + ½ kernen zakt. */
export function levensduur(i, inst) {
  const m = maak(inst);
  return m.halveringstijd * Math.log2(m.kernen / (rangen(m.kernen)[i] + .5));
}
/** Hoeveel kernen er op dit tijdstip nog zijn: geteld, kern voor kern. */
export function over(tijd, inst) { const m = maak(inst); let n = 0; for (let i = 0; i < m.kernen; i++) if (levensduur(i, inst) > tijd) n++; return n; }
/* De klok loopt naar een rond moment, staat daar even stil en loopt door. De ronde momenten zijn de stilstaande beelden. */
const RUST = .03;
/** De tijd in het model op tijdstip t van de animatie. */
export function modeltijd(t, inst) {
  const m = maak(inst), stukken = FASEN - 1, k = Math.min(stukken - 1, Math.floor(t * stukken));
  return m.halveringstijd * (k + deel(t, k / stukken + RUST, (k + 1) / stukken - RUST));
}
/** Wat er op tijdstip t te zien is. */
export function toestand(t, inst) {
  const m = maak(inst), tijd = modeltijd(t, inst);
  return { tijd, fase: Math.floor(tijd / m.halveringstijd + 1e-9), over: over(tijd, inst) };
}
/** De zes vaste zinnen, één per halveringstijd. Elk aantal is geteld. */
export function teksten(inst) {
  const m = maak(inst), N = k => over(k * m.halveringstijd, inst), T = k => `${k * m.halveringstijd} ${m.eenheid}`;
  const laatste = FASEN - 1, procent = Math.round(100 * N(laatste) / m.kernen);
  return [
    `Een vak met ${N(0)} kernen. De halveringstijd is ${T(1)}. Welke kern vervalt, is toeval. Hoeveel er vervallen, ligt wel vast.`,
    `Na ${T(1)} is de helft vervallen. Er zijn nog ${N(1)} kernen.`,
    `Weer ${T(1)} later is de helft van die ${N(1)} weg, niet de rest. Er zijn er nog ${N(2)}.`,
    `Na ${T(3)}: nog ${N(3)}. Elke keer verdwijnt de helft van wat er nog is.`,
    `Na ${T(4)}: nog ${N(4)}. De stappen worden steeds kleiner.`,
    `Na ${T(laatste)} zijn er nog ${N(laatste)} van de ${m.kernen} over. Dat is ongeveer ${procent}%. Het vak is dus niet na twee halveringstijden leeg.`
  ];
}
export const VAK = { x: 14, y: 44, stap: 20 }, LIJST = { x: 188, y: 60, regel: 27, staaf: 78 };
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = maak(inst), S = toestand(t, inst), zijde = Math.round(Math.sqrt(m.kernen)), B = zijde * VAK.stap;
  let s = `<svg viewBox="0 0 360 236" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text data-klok x="${VAK.x}" y="28" font-size="16" font-weight="700" fill="${INKT}">tijd: ${Math.floor(S.tijd + 1e-9)} ${m.kort}</text>`;
  s += `<rect x="${VAK.x}" y="${VAK.y}" width="${B}" height="${B}" fill="#fff" stroke="${INKT}" stroke-width="2"/>`;
  for (let i = 0; i < m.kernen; i++) {
    const x = VAK.x + (i % zijde + .5) * VAK.stap, y = VAK.y + (Math.floor(i / zijde) + .5) * VAK.stap, leeft = levensduur(i, inst) > S.tijd;
    s += leeft ? `<circle data-kern cx="${x}" cy="${y}" r="6.5" fill="${KERN}" stroke="${INKT}" stroke-width="1.3"/>` : `<circle data-vervallen cx="${x}" cy="${y}" r="3" fill="none" stroke="${LEEG}" stroke-width="1.6"/>`;
  }
  s += `<text data-over x="${VAK.x}" y="${VAK.y + B + 22}" font-size="14" fill="${INKT}">nog ${S.over} van de ${m.kernen} kernen</text>`;
  /* rechts: na elke halveringstijd een regel erbij */
  s += `<text x="${LIJST.x}" y="28" font-size="14" fill="${INKT}">na elke ${m.halveringstijd} ${m.kort}:</text>`;
  for (let k = 0; k <= S.fase; k++) {
    const n = over(k * m.halveringstijd, inst), y = LIJST.y + k * LIJST.regel;
    s += `<text x="${LIJST.x + 50}" y="${y}" font-size="14" text-anchor="end" fill="${INKT}">${k * m.halveringstijd} ${m.kort}</text><rect data-staaf="${n}" x="${LIJST.x + 58}" y="${y - 12}" width="${f1(LIJST.staaf * n / m.kernen)}" height="14" fill="${KERN}" stroke="${INKT}" stroke-width="1.2"/><text x="352" y="${y}" font-size="15" font-weight="700" text-anchor="end" fill="${INKT}">${n}</text>`;
  }
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function halveerAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  const m = maak(inst), zijde = Math.sqrt(m.kernen);
  if (!Number.isInteger(zijde) || !Number.isInteger(Math.log2(m.kernen)) || m.kernen < 2 ** FASEN) throw new Error('halveren: het aantal kernen is een kwadraat en een macht van twee, en groot genoeg voor vijf keer halveren');
  window.UitlegHulp.animaties[naam] = { duur: 24000, fasen: FASEN, naam: 'Een vak met 64 kernen. Elke halveringstijd vervalt de helft van wat er nog is: 64, 32, 16, 8, 4, 2.', teken: t => beeld(t, inst) };
}
