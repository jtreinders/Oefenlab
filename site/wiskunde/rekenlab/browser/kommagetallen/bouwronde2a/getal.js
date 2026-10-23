// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {rounded} from '../../decimal-exact.js';
// Exacte kommagetallen voor bouwronde 2a.
// Een getal is {u, s}: u is een geheel aantal eenheden van 10^-s (u ≥ 0, s = aantal decimalen).
// Alle rekenwerk gebeurt met gehele getallen; er wordt nooit met binaire breuken gerekend.
// Bereik: u < 2^53 (ruim voldoende: maximaal 9 cijfers vóór en 4 na de komma).

export const D=(u,s=0)=>{if(!Number.isSafeInteger(u)||u<0||!Number.isInteger(s)||s<0||s>8)throw Error('Ongeldig kommagetal');return {u,s};};
export const P=k=>10**k;
// Zelfde waarde op een fijnere schaal (alleen naar meer decimalen).
export function opSchaal(x,s){if(s<x.s)throw Error('Schaal verkleinen kan niet exact');return D(x.u*P(s-x.s),s);}
export const gelijkeSchaal=(...xs)=>{const s=Math.max(...xs.map(x=>x.s));return xs.map(x=>opSchaal(x,s));};
export function plus(a,b){const [x,y]=gelijkeSchaal(a,b);return D(x.u+y.u,x.s);}
export function min(a,b){const [x,y]=gelijkeSchaal(a,b);if(y.u>x.u)throw Error('Negatieve uitkomst');return D(x.u-y.u,x.s);}
export function vergelijk(a,b){const [x,y]=gelijkeSchaal(a,b);return Math.sign(x.u-y.u);}
export const gelijk=(a,b)=>vergelijk(a,b)===0;
// Eindnullen weghalen: de canonieke (kortste) schrijfwijze van dezelfde waarde.
export function kort(x){let {u,s}=x;while(s>0&&u%10===0){u/=10;s--;}return D(u,s);}
// Maal of gedeeld door 10^k: alleen de schaal verandert, het cijferpatroon blijft gelijk.
export function maalMacht(x,k){return x.s>=k?D(x.u,x.s-k):D(x.u*P(k-x.s),0);}
export function deelMacht(x,k){return D(x.u,x.s+k);}
// Afronden op k decimalen in één stap, halve gevallen naar boven (alleen niet-negatief).
export function rondAf(x,k){
 if(k>=x.s)return opSchaal(x,k);
 const y=rounded({n:BigInt(x.u),d:10n**BigInt(x.s)},k);
 return D(Number(y.n*(10n**BigInt(k))/y.d),k);
}
// Cijfer op plaats p: p ≥ 0 gehele plaatsen (0 = eenheden), p < 0 decimalen (−1 = tienden).
export function cijfer(x,p){const e=x.s+p;if(e<0)return 0;return Math.floor(x.u/P(e))%10;}
export const geheel=x=>Math.floor(x.u/P(x.s));

// Weergave voor leerlingen: decimale komma, precies x.s decimalen (eindnullen blijven zichtbaar).
// Gehele deel vanaf 10 000 in groepjes van drie met een smalle vaste spatie, zoals de getallenlijn.
export function toon(x){
 const g=String(geheel(x)).replace(/\B(?=(\d{3})+(?!\d))/g,geheel(x)>=10000?' ':'');
 if(!x.s)return g;
 return g+','+String(x.u%P(x.s)).padStart(x.s,'0');
}
// Interne canonieke waarde voor het antwoordcontract: punt als decimaalteken, geen eindnullen.
export function waarde(x){const k=kort(x),g=String(geheel(k));return k.s?g+'.'+String(k.u%P(k.s)).padStart(k.s,'0'):g;}
// Lezen van een getoonde of interne schrijfwijze ("3,470", "3.47", "12 000,5").
export function lees(t){
 const m=/^(\d+)(?:[.,](\d+))?$/.exec(String(t).replace(/[\s  ]/g,''));
 if(!m)throw Error('Geen kommagetal: '+t);
 const f=m[2]||'';return D(Number(m[1]+f),f.length);
}

export const plaatsNaam={'-1':'tienden','-2':'honderdsten','-3':'duizendsten','-4':'tienduizendsten','0':'eenheden','1':'tientallen','2':'honderdtallen','3':'duizendtallen'};
export const plaatsEnkel={'-1':'tiende','-2':'honderdste','-3':'duizendste','-4':'tienduizendste','0':'eenheid','1':'tiental','2':'honderdtal','3':'duizendtal'};
export const aantalPlaats=(n,p)=>`${n} ${n===1?plaatsEnkel[p]:plaatsNaam[p]}`;
export const decimalenWoord=k=>k===0?'een heel getal':k===1?'één decimaal':`${['','','twee','drie','vier'][k]} decimalen`;
