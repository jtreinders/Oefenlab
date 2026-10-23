// Dunne exacte hulpmiddelen boven de bestaande rationale kern. Geen corrector.
import {random as coreRandom} from '../../../site/wiskunde/rekenlab/generators-v1.mjs';
import {rational,parse,text,equal,add} from '../../../site/wiskunde/rekenlab/rational.mjs';
export {rational,parse,text,equal,add};
export const mul=(a,b)=>rational(a.n*b.n,a.d*b.d);
export const div=(a,b)=>rational(a.n*b.d,a.d*b.n);
export const scaled=(n,places)=>rational(n,10n**BigInt(places));
export function rounded(a,places){const s=10n**BigInt(places);return rational((2n*a.n*s+a.d)/(2n*a.d),s);}
export function decimal(a,places){
 if(a.n<0n)return '-'+decimal(rational(-a.n,a.d),places);
 let n=a.n/a.d,r=a.n%a.d,s=String(n),f='';
 for(let i=0;r&&i<12;i++){r*=10n;f+=String(r/a.d);r%=a.d;}
 if(r)throw Error('Geen eindige decimaal');
 if(places!==undefined)f=f.padEnd(places,'0');
 return s+(f?','+f:'');
}
export function random(seed){let x=seed>>>0;x=Math.imul(x^(x>>>16),0x45d9f3b);x=Math.imul(x^(x>>>16),0x45d9f3b);return coreRandom((x^(x>>>16))>>>0);}
export const pick=(r,xs)=>xs[r(0,xs.length-1)];
export function hash(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h.toString(16).padStart(8,'0');}
