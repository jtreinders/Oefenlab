// Onderwijsmodel bij 37 °C: schijnbare constante voor CO₂(aq)+H₂O ⇌ H₃O⁺+HCO₃⁻.
// De geaggregeerde zuurconstante en concentratiebenadering zijn modelkeuzes, geen volledig fysiologisch bloedmodel.
export const PKA_SCHIJNBAAR=6.1, KZ_SCHIJNBAAR=10**(-PKA_SCHIJNBAAR), KW=2.4e-14;
const pH0=7.4, H0=10**(-pH0), B0=.024, C0=B0/10**(pH0-PKA_SCHIJNBAAR);
export const START={pH:pH0, bicarbonaat:B0, opgelostCO2:C0, totaal:B0+C0};
const vasteIonen=B0+KW/H0-H0;
function toestand(ct,pH){const h=10**(-pH),oh=KW/h,co2=ct*h/(h+KZ_SCHIJNBAAR),b=ct-co2;return {pH,h,oh,co2,b,ct,quotient:h*b/co2,charge:b+oh-h-vasteIonen}}
export function evenwicht(extraCO2molPerL=0){if(!Number.isFinite(extraCO2molPerL)||extraCO2molPerL<-.0004||extraCO2molPerL>.03)throw RangeError('CO₂-toevoeging buiten modelbereik');const ct=START.totaal+extraCO2molPerL;let low=2,high=12;for(let i=0;i<90;i++){const mid=(low+high)/2;if(toestand(ct,mid).charge>0)high=mid;else low=mid}const s=toestand(ct,(low+high)/2);return {...s,extraCO2molPerL,constant:KZ_SCHIJNBAAR}}
export function reeks(max=.03,n=80){return Array.from({length:n+1},(_,i)=>evenwicht(max*i/n))}
