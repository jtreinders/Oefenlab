// Gedeelde getalcontrole voor de techniek-labs (kern.js-familie en de oefenmotor).
// Afrondingsbewust: een netjes afgerond antwoord is goed, ook als het buiten de relatieve marge valt.
// Dezelfde aanpak als in energielab en magnetismelab. Getest in bronnen/tests/techniek-getal.test.mjs.

// Aantal decimalen dat de leerling (zichtbaar) heeft ingevuld.
export function decimalen(waarde) {
  const s = String(waarde);
  if (/e/i.test(s)) return 10;
  const i = s.indexOf('.');
  return i < 0 ? 0 : s.length - i - 1;
}

// Is `waarde` het juiste antwoord, afgerond op het aantal decimalen van de leerling (minstens 2)?
// 0,11 bij 0,107 en 0,2 bij 0,195 zijn goed. Nul, het verkeerde teken of een grove afronding
// (meer dan 10 % ernaast, zoals 0,01 bij 0,006) tellen niet.
export function afgerondGoed(antwoord, waarde) {
  if (!Number.isFinite(waarde) || !Number.isFinite(antwoord) || waarde === 0 || antwoord === 0) return false;
  if (Math.sign(waarde) !== Math.sign(antwoord)) return false;
  const d = Math.max(2, decimalen(waarde));
  const verschil = Math.abs(waarde - antwoord);
  return verschil <= 0.5 * 10 ** -d + 1e-9 && verschil <= 0.1 * Math.abs(antwoord) + 1e-12;
}

// Stap: {antwoord, tol, eenheid}. tol 0 = exact (op 0,001). Standaard 1 %, minimaal 0,05 boven 1.
// Kelvin: T = t + 273 en T = t + 273,15 zijn allebei goed.
export function getalGoed(stap, waarde) {
  if (!Number.isFinite(waarde)) return false;
  const kandidaten = [stap.antwoord];
  if (stap.eenheid === 'K' || stap.kelvin) kandidaten.push(stap.antwoord + 0.15, stap.antwoord - 0.15);
  const tol = stap.tol ?? 0.01;
  return kandidaten.some(antwoord => {
    const a = Math.abs(antwoord);
    const marge = tol === 0 ? 0.001 : a < 1 ? a * Math.max(tol, 0.01) : Math.max(a * tol, 0.05);
    return Math.abs(waarde - antwoord) <= marge + 1e-9 || afgerondGoed(antwoord, waarde);
  });
}
