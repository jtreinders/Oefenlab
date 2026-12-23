/* nakijken.js – één gedeelde getalcontrole: goed is ook goed als het antwoord goed is afgerond (#1578).

   Gebruik in een lab (ES-module):
     import {getalGoed} from '../../gedeeld/nakijken.js';
     getalGoed({antwoord: 0.107, tol: 0.02}, 0.11)   // true

   Een stap mag bevatten:
     antwoord   het juiste getal
     tol        toegestane afwijking als deel van het antwoord (0.02 = 2 %). Standaard 1 %. 0 = exact (op 0,001).
     afrond     aantal decimalen waarop de leerling mag afronden, bijvoorbeeld 2 bij euro's of kleine stromen.
                Dan is 0,03 goed bij 0,026, ook al is dat meer dan 10 % verschil.
     minMarge   kleinste marge in de eenheid van het antwoord (nooit meer dan 10 % van het antwoord).
                Zonder minMarge: 0,05 vanaf 1, daaronder alleen 1 %.
     eenheid    bij 'K' (of kelvin: true) zijn t + 273 en t + 273,15 allebei goed.

   Getest in bronnen/tests/nakijken.test.mjs en bronnen/tests/techniek-getal.test.mjs. */

// Speling voor afrondfouten van de computer. Klein genoeg voor antwoorden als 4,1 × 10⁻¹⁹.
const speling = antwoord => Math.min(1e-9, Math.abs(antwoord) * 1e-6);

// Aantal decimalen dat de leerling (zichtbaar) heeft ingevuld.
export function decimalen(waarde) {
  const [cijfers, macht = '0'] = String(waarde).toLowerCase().split('e');
  const i = cijfers.indexOf('.');
  return Math.max(0, (i < 0 ? 0 : cijfers.length - i - 1) - Number(macht));
}

const zelfdeTeken = (a, b) => a !== 0 && b !== 0 && Math.sign(a) === Math.sign(b);

// Is `waarde` het juiste antwoord, afgerond op het aantal decimalen van de leerling (minstens 2)?
// 0,11 bij 0,107 en 0,2 bij 0,195 zijn goed. Nul, het verkeerde teken of een grove afronding
// (meer dan 10 % ernaast, zoals 0,01 bij 0,006) tellen niet.
export function afgerondGoed(antwoord, waarde) {
  if (!Number.isFinite(waarde) || !Number.isFinite(antwoord) || !zelfdeTeken(antwoord, waarde)) return false;
  const verschil = Math.abs(waarde - antwoord), eps = speling(antwoord);
  return verschil <= 0.5 * 10 ** -Math.max(2, decimalen(waarde)) + eps && verschil <= 0.1 * Math.abs(antwoord) + eps;
}

function marge(antwoord, {tol = 0.01, minMarge}) {
  if (tol === 0) return 0.001;
  const a = Math.abs(antwoord);
  const minstens = minMarge != null ? Math.min(minMarge, a * 0.1) : a < 1 ? a * 0.01 : 0.05;
  return Math.max(a * tol, minstens);
}

export function getalGoed(stap, waarde) {
  if (!Number.isFinite(waarde)) return false;
  const kandidaten = [stap.antwoord];
  if (stap.eenheid === 'K' || stap.kelvin) kandidaten.push(stap.antwoord + 0.15, stap.antwoord - 0.15);
  return kandidaten.some(antwoord => {
    const verschil = Math.abs(waarde - antwoord), eps = speling(antwoord);
    return verschil <= marge(antwoord, stap) + eps
      || afgerondGoed(antwoord, waarde)
      || stap.afrond != null && zelfdeTeken(antwoord, waarde) && verschil <= 0.5 * 10 ** -stap.afrond + eps;
  });
}
