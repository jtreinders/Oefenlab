// Eenvoudige modellen met verzonnen gebieden. Alles in millimeter water per jaar, tenzij anders vermeld.
export const VOORRAAD = 700; // water boven de onderkant van het filter
export const aanvulling = regen => Math.max(0, Math.round((regen - 150) * .2)); // het grootste deel verdampt
// Stand van het grondwater na een aantal jaar. leeg = het jaar waarin de put droogvalt (of null).
export function grondwater(regen, pomp, jaar) {
  const erbij = aanvulling(regen), per = erbij - pomp, leeg = per < 0 ? Math.ceil(VOORRAAD / -per) : null;
  return { erbij, per, leeg, voorraad: Math.min(VOORRAAD, Math.max(0, VOORRAAD + per * jaar)) };
}
export function balans(regen, gebruik) {
  const rivierIn = 100, rivierUit = 60, damp = Math.round(Math.min(550, regen * .75));
  return { rivierIn, rivierUit, damp, erin: regen + rivierIn, eruit: damp + gebruik + rivierUit, saldo: regen + rivierIn - damp - gebruik - rivierUit };
}
// Bevloeien: deel van het water dat bij de plant komt (FAO, tabel 8)
export const METHODEN = { voor: ['Geulen met water', .6], sproei: ['Sproeiers', .75], druppel: ['Druppelslang', .9] };
// Stuwdam: afvoer per maand (kubieke meter per seconde) van een verzonnen rivier met smeltwater in het voorjaar
export const RIVIER = [20, 25, 45, 90, 110, 70, 35, 20, 15, 15, 20, 20];
export function dam(spreiden, aftap) { const g = RIVIER.reduce((a, b) => a + b) / 12, s = spreiden / 100; return RIVIER.map(q => (1 - aftap / 100) * ((1 - s) * q + s * g)); }
