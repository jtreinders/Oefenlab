/* Bouwstenen voor de opgaven van labs met stappenlab.js: getallen schrijven, stappen maken en nakijken. Geen DOM.
   Gebruikt door Trillingen, Golven, Elektrische velden en Magnetische velden. */
import {getalGoed} from './nakijken.js';
/** Drie cijfers, met een komma. */
export const komma = x => { x = +x; if (!x) return '0'; const c = Math.max(0, 2 - Math.floor(Math.log10(Math.abs(x)))); return String(+x.toFixed(Math.min(6, c))).replace('.', ','); };
export const kloptStap = (st, x) => getalGoed({antwoord: st.antwoord, tol: st.tol ?? .02, streng: st.streng}, x);
export const kies = (a, r) => a[Math.floor(r() * a.length)];
export const hussel = (a, r) => { a = [...a]; for (let i = a.length - 1; i; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** Keuzestap: de foute opties worden ontdubbeld en alles wordt gehusseld. */
export const keuze = (vraag, goed, fout, r, extra = {}) => ({soort: 'keuze', vraag, goed, opties: hussel([goed, ...new Set(fout.filter(x => x !== goed))], r), ...extra});
/** Rekenstap. fouten: [waarde, aanwijzing]; een waarde vlak bij het goede antwoord valt weg. */
export const getal = (vraag, antwoord, eenheid, hint, toon, fouten = [], extra = {}) => ({soort: 'getal', vraag, antwoord, eenheid, hint, toon, fouten: fouten.filter(([x]) => Number.isFinite(x) && Math.abs(x - antwoord) > .12 * Math.abs(antwoord)), ...extra});
