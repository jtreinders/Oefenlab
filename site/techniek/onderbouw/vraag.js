/* vraag.js – kleine hulpjes om vragen te maken voor de onderbouwroutes. Geen DOM, dus ook te gebruiken in de tests. */
export const schud = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const kies = (a, r = Math.random) => a[Math.floor(r() * a.length)];
export const komma = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString('nl-NL', {maximumFractionDigits: d, useGrouping: false});
/** Keuzestap: het eerste antwoord is goed. Een optie is een tekst, [tekst, uitleg bij fout] of een object. */
export const keuze = (vraag, opties, hint, extra = {}, r = Math.random) => ({soort: 'keuze', vraag, hint,
  opties: schud(opties.map((o, i) => ({...(typeof o === 'string' ? {t: o} : Array.isArray(o) ? {t: o[0], fout: o[1]} : o), ok: i === 0})), r), ...extra});
export const getal = (vraag, antwoord, eenheid, hint, extra = {}) => ({soort: 'getal', vraag, antwoord, eenheid, hint, ...extra});
