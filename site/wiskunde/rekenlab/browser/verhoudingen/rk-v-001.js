// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {meerkeuze} from '../kommagetallen/bouwronde2a/gemeenschappelijk.js';
export const meta={id:'rk.v.001',label:'Verhoudingstaal en referentiegrootheid',variants:['relatie','referentie'],tiers:['twee-delen','deel-geheel','omgekeerde-volgorde','derde-deel','selectief-geheel']};
export function make(t,v,r,c){
 const a=r(2,7),b=a+r(1,4),d=b+r(1,3),objects=c?'fiches':'knikkers';
 const third=t>=4,reverse=t===3,total=a+b+(third?d:0),selected=t===5;
 const prompt=`Er zijn ${a} rode en ${b} blauwe ${objects}${third?` en ${d} groene ${objects}`:''}. `;
 const first=reverse?'blauw':'rood',x=reverse?b:a,y=reverse?a:b;
 const whole=t===2||t===4||selected;
 const ref=selected?'de rode en blauwe samen':'alle kleuren samen';
 const denominator=selected?a+b:total;
 const correct=v==='referentie'?(whole?ref:(reverse?'de rode groep':'de blauwe groep')):whole?`${a} van ${denominator}`:`${x} : ${y}`;
 const ask=v==='referentie'?(whole?`Iemand zegt: rood is ${a} van ${denominator}. Welke groep is hier het geheel?`:`Bij de verhouding ${first} : ${reverse?'rood':'blauw'}: waarmee vergelijk je ${first}?`):
 whole?`Welk antwoord beschrijft het rode deel van ${ref}?`:`Wat is de verhouding ${first} : ${reverse?'rood':'blauw'}?`;
 const wrong=v==='referentie'?['de rode groep','de blauwe groep',ref,'alle kleuren samen','de rode en blauwe samen','geen van de groepen'].filter(s=>s!==correct&&(third||s!=='de rode en blauwe samen')).slice(0,3).map(label=>({label,code:'referentie-verwisseld'})):
 whole?[{label:`${a} van ${b}`,code:'deel-deel-als-geheel'},{label:`${b} van ${denominator}`,code:'deel-verwisseld'},{label:`${denominator} van ${a}`,code:'volgorde-verwisseld'}]:[{label:`${y} : ${x}`,code:'volgorde-verwisseld'},{label:`${x} : ${total}`,code:'geheel-als-deel'},{label:`${total} : ${y}`,code:'geheel-als-deel'}];
 const choice=meerkeuze(r,{label:correct},wrong);
 const hints=['Lees welke twee groepen worden vergeleken.','Bij deel-deel vergelijk je twee kleuren. Bij deel-geheel tel je alleen de genoemde kleuren bij elkaar.',selected?'Groen hoort niet bij het gevraagde geheel.':`Let op de volgorde: ${first} staat vooraan. De tweede groep is de referentie.`];
 return {prompt:prompt+ask,presentation:'choice',data:{options:choice.options},...choice,answer:{...choice.answer,explanation:`Het gevraagde antwoord is ${correct}. De referentie volgt uit de genoemde groepen, niet altijd uit het totaal.`},instruction:'Kies één antwoord.',hint:hints[0],hints,features:{contentKey:`001:${v}:${t}:${a}:${b}:${third?d:0}`},feedbackPatterns:Object.fromEntries(wrong.map(w=>[w.code,hints[1]]))};
}
