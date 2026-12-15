export const grens = [-35.3, 27];
export const pixels = (meter, exponent) => 100 * meter / 10 ** exponent;
export const begrens = waarde => Math.min(grens[1], Math.max(grens[0], waarde));
export const pinchExponent = (start, afstand, beginAfstand) =>
  begrens(start - Math.log10(Math.max(1, afstand) / Math.max(1, beginAfstand)));

const cijfers = '⁰¹²³⁴⁵⁶⁷⁸⁹';
export const macht = exponent => '10' + String(exponent).replace(/[-0-9]/g, c => c === '-' ? '⁻' : cijfers[c]);
const formats = new Map();
export function getal(waarde, significant = 4) {
  if (!formats.has(significant)) formats.set(significant, new Intl.NumberFormat('nl-NL', { maximumSignificantDigits: significant }));
  return formats.get(significant).format(waarde);
}
export function wetenschappelijk(waarde, significant = 5) {
  const [basis, exponent] = waarde.toExponential(significant - 1).split('e');
  return Number(exponent) === 0 ? getal(Number(basis), significant) : getal(Number(basis), significant) + ' × ' + macht(Number(exponent));
}
const voorvoegsels = new Map([
  [-30, 'q'], [-27, 'r'], [-24, 'y'], [-21, 'z'], [-18, 'a'], [-15, 'f'], [-12, 'p'],
  [-9, 'n'], [-6, 'µ'], [-3, 'm'], [0, ''], [3, 'k'], [6, 'M'], [9, 'G'], [12, 'T'],
  [15, 'P'], [18, 'E'], [21, 'Z'], [24, 'Y'], [27, 'R'], [30, 'Q'],
]);
export function si(meter) {
  const exponent = Math.floor(Math.log10(meter) / 3) * 3;
  return voorvoegsels.has(exponent) ? getal(meter / 10 ** exponent, 5) + ' ' + voorvoegsels.get(exponent) + 'm' : '';
}

export const statussen = {
  gemeten: 'Gemeten of uit waarnemingen afgeleid',
  geschat: 'Geschat of typische voorbeeldmaat',
  theorie: 'Theoretische lengteschaal',
  nominaal: 'Vastgelegde referentiemaat',
};
export const categorieen = {
  deeltjes: 'Deeltjes en theoretische schalen', kernen: 'Atoomkernen', atomen: 'Atomen',
  nano: 'Moleculen en nanotechnologie', microben: 'Virussen en bacteriën', cellen: 'Cellen en organellen',
  weefsels: 'Weefsels en microscopisch leven', leven: 'Insecten, planten en dieren',
  mens: 'Menselijke schaal', techniek: 'Gebouwen en techniek', geografie: 'Landschappen en geografie',
  planeten: 'Manen, planeten en kleine hemellichamen', sterren: 'Sterren', stelsels: 'Sterrenstelsels',
  nevels: 'Nevels en sterrenhopen', groep: 'Lokale Groep', structuren: 'Kosmische structuren',
  heelal: 'Waarneembaar heelal', afstanden: 'Afstanden en baanmaten',
};

// Atoomkernen en atomen staan in de bron als straal. Op de liniaal tonen we alles als middellijn,
// zodat je ze eerlijk kunt vergelijken: tweemaal de straal. De bronwaarde blijft zichtbaar.
export function alsDiameter(o) {
  if (!/straal/.test(o.maat) || /tweemaal/.test(o.maat)) return o;
  return { ...o, meter: o.meter * 2, maat: 'tweemaal de ' + o.maat + ' (middellijn)',
    naam: o.naam.replace('(covalente straal)', '(2 × covalente straal)'),
    bereik: o.bereik ? 'bron: straal ' + o.bereik : '', bronStraal: o.meter };
}

export const exponent = meter => Number(meter.toExponential().split('e')[1]);
