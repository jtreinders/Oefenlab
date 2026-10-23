// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Exacte bewerkingen voor niet-negatieve rationale waarden; geen floatingpointantwoorden.
import {rational} from './rational.js';
export const mul=(a,b)=>rational(a.n*b.n,a.d*b.d);
export const div=(a,b)=>rational(a.n*b.d,a.d*b.n);
export function rounded(a,places){
 if(a.n<0n||!Number.isInteger(places)||places<0||places>12)throw Error('Ongeldige afronding');
 const scale=10n**BigInt(places),q=a.n*scale/a.d,rest=a.n*scale%a.d;
 return rational(q+(2n*rest>=a.d?1n:0n),scale);
}
