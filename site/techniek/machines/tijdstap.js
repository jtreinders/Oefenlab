/* Proeven die in hele tijdstappen rekenen. De proef loopt van 0 naar de gekozen tijdstap en blijft daar staan.
 * Eén klik op Stap in machines/app.js is 0,08 en dus precies één tijdstap. Bij minder beweging staat de eindstand er meteen. */
const TIK = .08;
const stil = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const EINDE = 99;                       // modeltijd waarop elke proef klaar is
export const SPEED = .2;                       // 2,5 tijdstappen per seconde
export const stapNu = (t, eind) => stil ? eind : Math.min(eind, Math.floor(t / TIK + 1e-6));
