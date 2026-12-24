// Een heel eenvoudig jaarmodel van de stroom in Nederland. Opbrengst per gigawatt per jaar, afgerond (miljard kWh).
export const OPBRENGST = { zee: 4, land: 2.5, zon: .9, kern: 7.8 };
export const NU = { vraag: 120, zee: 5, land: 7, zon: 29, kern: .5 };
export function jaar(m) {
  const uit = Object.fromEntries(Object.keys(OPBRENGST).map(k => [k, m[k] * OPBRENGST[k]]));
  const som = Object.values(uit).reduce((a, b) => a + b, 0), rest = Math.max(0, m.vraag - som), over = Math.max(0, som - m.vraag);
  return { uit, som, rest, over, co2: rest * .4, molens: Math.round(m.zee * 1000 / 15), zonkm2: m.zon * 10 };
}
