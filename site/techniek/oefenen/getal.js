// Gedeelde getalcontrole voor de techniek-labs (kern.js-familie en de oefenmotor).
// Goed of fout staat in gedeeld/nakijken.js (voor de hele site); hier staan de aanwijzingen bij een fout antwoord.
// Getest in bronnen/tests/techniek-getal.test.mjs.
export {decimalen, afgerondGoed, getalGoed} from '../../gedeeld/nakijken.js';

// Roep dit na het nakijken aan. De tekst beschrijft het patroon in het antwoord.
export function getalDenkfout({antwoord, eenheid, kelvin, denkfouten, digits = 2}, waarde) {
  if (!Number.isFinite(waarde) || !Number.isFinite(antwoord) || antwoord === 0) return '';
  const nabij = doel => Math.abs(waarde - doel) <= Math.abs(doel) * 0.02;
  const fout = denkfouten?.find(([doel]) => Number.isFinite(doel) && nabij(doel));
  if (fout) return fout[1];
  if (nabij(-antwoord)) return 'De grootte klopt, maar het teken is omgekeerd. Controleer je tekenafspraak.';
  if ((eenheid === 'K' || kelvin) && Math.abs(waarde - (antwoord - 273.15)) <= 0.5) {
    return 'Dit lijkt een temperatuur in °C. Zet de temperatuur om naar kelvin.';
  }
  for (const factor of [10, 100, 1000, 60, 3600]) {
    const richting = nabij(antwoord * factor) ? 'groot' : nabij(antwoord / factor) ? 'klein' : '';
    if (richting) {
      const omzetting = factor === 100 && eenheid === '%'
        ? 'Controleer de omzetting van een verhouding naar procent.'
        : eenheid ? `Controleer of je naar ${eenheid} hebt omgerekend.` : 'Controleer de eenheden en schaalfactoren.';
      return `Je antwoord is ongeveer ${factor} keer te ${richting}. ${omzetting}`;
    }
  }
  for (let d = 0; d < Math.min(6, digits); d++) {
    if (Number(antwoord.toFixed(d)) === waarde) return 'Je hebt te grof afgerond. Houd meer cijfers aan tot het einde van de berekening.';
  }
  return '';
}

export function getalMetEenheid(invoer, eenheid, lees) {
  const bron = String(invoer ?? '');
  const getal = lees(bron);
  if (Number.isFinite(getal)) return { getal };
  const ingevuld = bron.trim().match(/^([≈+−-]?[\d.,\s]+(?:e[+-]?\d+)?)\s*([^\s\d].*)$/i);
  if (!ingevuld) return { getal };
  const [, cijfers, tekst] = ingevuld;
  const waarde = lees(cijfers);
  const gegeven = tekst.replace(/\s/g, '');
  const doel = eenheid?.replace(/\s/g, '');
  if (!Number.isFinite(waarde) || !doel || !/^[a-zµμΩ°%/²³·-]+[\wµμΩ°%/²³·-]*$/i.test(gegeven)) return { getal };
  if (gegeven === doel) return { getal: waarde };

  const grootheden = [
    [/^(?:[kM]?Pa|bar)$/, /^[kM]?N$/, 'Druk is kracht per oppervlakte. Controleer welke grootheid wordt gevraagd.'],
    [/^[kM]?W$/, /^(?:[kM]?J|[kM]?Wh)$/, 'Vermogen is energie per tijd. Controleer welke grootheid wordt gevraagd.'],
    [/^[mµk]?V$/, /^[mµk]?A$/, 'Volt hoort bij spanning. Ampère hoort bij stroomsterkte.']
  ];
  const verschil = grootheden.find(([a, b]) => a.test(doel) && b.test(gegeven) || b.test(doel) && a.test(gegeven));
  return { getal, feedback: verschil?.[2] ?? `Controleer de eenheid. Geef je antwoord in ${eenheid}.` };
}
