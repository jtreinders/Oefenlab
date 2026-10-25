// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {rational,text} from '../rational.js';
export const meta={id:'rk.v.003',label:'Verhoudingstabellen schalen',variants:['vooruit','schaalstap'],tiers:['direct','delen','via-tussenstap','twee-ontbrekende-waarden','rationale-factor']};
export function make(t,v,r,c){
 const a=r(2,8)*2,b=a*r(2,5),k=r(2,5),inverse=v==='schaalstap',base=inverse?b:a;
 const n=t===1?base*k:t===2?base/2:t===3?base*3/2:t===4?base*3:base+1;
 const target=inverse?rational(BigInt(n),BigInt(b)):rational(BigInt(b*n),BigInt(a));
 const row=inverse?`Aantal | ${a} | ?\n${c?'Maat':'Hoeveelheid'} | ${b} | ${n}`:`Aantal | ${a} | ${n}\n${c?'Maat':'Hoeveelheid'} | ${b} | ?`;
 const hints=['Zoek twee waarden die bij elkaar horen.','Gebruik voor beide rijen dezelfde factor. Je mag eerst naar één of naar een handige tussenwaarde rekenen.',inverse?`Deel de nieuwe waarde ${n} door de oude waarde ${b}. Controleer de factor in beide rijen.`:`Deel ${n} door ${a} en vermenigvuldig daarna met ${b}.`];
 if(t===4){
  const f=k,g=k+2;
  hints[2]=inverse?`Bereken voor het bovenste vraagteken ${b*f} : ${b}. Bereken voor het onderste vraagteken ${a*g} : ${a}.`:`Bovenste vak: ${inverse?b*f:b*g} : ${b} × ${a}. Onderste vak: ${inverse?a*g:a*f} : ${a} × ${b}.`;
  const row=inverse?`Aantal | ${a} | ? | ${a*g}\n${c?'Maat':'Hoeveelheid'} | ${b} | ${b*f} | ?`:`Aantal | ${a} | ${a*f} | ?\n${c?'Maat':'Hoeveelheid'} | ${b} | ? | ${b*g}`;
  const values=inverse?[String(f),String(g)]:[String(a*g),String(b*f)];
  return {prompt:`${inverse?'Geef de schaalfactor voor elk vraagteken, vergeleken met de eerste kolom.':'Vul beide vraagtekens in.'} Werk eerst de bovenste rij af.\n${row}`,presentation:'text',data:{},answer:{kind:'table',values,misconceptions:[{code:'verschilregel',values:inverse?[String(b*(f-1)),String(a*(g-1))]:[String(a+b*(g-1)),String(b+a*(f-1))]}],explanation:`Gebruik per kolom dezelfde factor in beide rijen. In rijvolgorde: ${values.join('; ')}.`},patterns:[],feedbackPatterns:{verschilregel:'Gebruik voor elke kolom dezelfde factor in beide rijen, niet hetzelfde verschil.'},instruction:inverse?'Geef twee factoren als lijst, eerst voor het bovenste vraagteken.':'Geef twee exacte waarden als lijst, in rijvolgorde.',hint:hints[0],hints,features:{contentKey:`003:twee-kolommen:${inverse}:${a}:${b}:${f}:${g}`}};
 }
 const wrong=rational(BigInt(inverse?n-b:b+n-a));
 const patterns=text(wrong)!==text(target)?[{value:text(wrong),code:'verschilregel'}]:[];
 return {prompt:`${inverse?'Welke schaalfactor brengt de eerste kolom naar de tweede kolom?':'Vul het vraagteken in deze verhoudingstabel in.'}\n${row}`,presentation:'text',data:{},answer:{kind:'number',value:text(target),explanation:`${inverse?'De schaalfactor is':'De waarde op de lege plek is'} ${text(target)}. Gebruik dezelfde factor in beide rijen.`},patterns,feedbackPatterns:{verschilregel:'Gebruik dezelfde vermenigvuldigingsfactor, niet hetzelfde verschil.'},instruction:inverse?'Geef de exacte schaalfactor. Een breuk of kommagetal mag.':'Geef de exacte waarde. Een breuk of kommagetal mag.',hint:hints[0],hints,features:{contentKey:`003:${inverse}:${a}:${b}:${n}`}};
}
