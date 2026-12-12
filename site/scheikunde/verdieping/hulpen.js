const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
export function fmt(x, digits = 3) {
  if (x === 0) return '0';
  if (Math.abs(x) < 0.001 || Math.abs(x) >= 1e5) {
    const [m, e] = x.toExponential(digits - 1).split('e');
    return m.replace('.', ',') + ' × 10' + String(Number(e)).replace('-', '⁻').replace(/\d/g, d => SUP[d]);
  }
  return new Intl.NumberFormat('nl-NL', { maximumSignificantDigits: digits, useGrouping: false }).format(x);
}
export const ph = x => x.toFixed(2).replace('.', ',');
export const keuze = (id, label, opties, start = opties[0][0]) => ({ id, label, opties, start });
export const schuif = (id, label, min, max, stap, start) => ({ id, label, min, max, stap, start });
export const reeks = (min, max, f, n = 120, extra = []) => [...new Set(
  [...Array.from({ length: n + 1 }, (_, i) => min + (max - min) * i / n), ...extra],
)].sort((a, b) => a - b).map(x => [x, f(x)]);
export const les = (titel, tekst, stand) => ({ titel, tekst, stand });
export const getal = (vraag, goed, hint, feedback, marge = Math.abs(goed) * 0.015 + 1e-14, fouten = []) =>
  ({ vraag, goed, hint, feedback, marge, fouten });
export const antwoord = (vraag, goed, opties, hint, feedback, fouten = []) =>
  ({ vraag, goed, opties: [goed, ...opties], hint, feedback, fouten });
