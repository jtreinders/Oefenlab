// Reproduceerbaar schematisch energiediagram. Energie in willekeurige eenheden.
export const ENERGIE={begin:45,eind:20,topZonder:115,topMet:76};
export function waarden(){const e=ENERGIE;return {activeringZonder:e.topZonder-e.begin,activeringMet:e.topMet-e.begin,reactieEnergie:e.eind-e.begin,verschil:(e.topZonder-e.begin)-(e.topMet-e.begin)}}
export function profiel(x,gekatalyseerd){if(!Number.isFinite(x)||x<0||x>1)throw RangeError('reactievoortgang 0–1');if(x===0)return ENERGIE.begin;if(x===1)return ENERGIE.eind;const e=ENERGIE;const basis=e.begin+(e.eind-e.begin)*x;const piek=(gekatalyseerd?e.topMet:e.topZonder)-(e.begin+e.eind)/2;return basis+Math.max(0,piek)*Math.sin(Math.PI*x)}
