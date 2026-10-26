// Didactisch Hill-model voor zuurstofbinding, los van bicarbonaat-K'z.
// pO2 in mmHg; P50 verschuift illustratief met pH (Bohr-effect).
export function verzadiging(po2,pH=7.4){if(!Number.isFinite(po2)||po2<0||po2>200||!Number.isFinite(pH)||pH<6.7||pH>7.8)throw RangeError('Modelinvoer buiten bereik');const n=2.7,p50=26.8*10**(.48*(7.4-pH));return {fractie:po2===0?0:po2**n/(po2**n+p50**n),p50}}
export function zuurstofCurve(pH=7.4){return Array.from({length:101},(_,i)=>({po2:i,verzadiging:verzadiging(i,pH).fractie}))}
