// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Gedeelde hulp voor de vijf makers. Geen rekenwerk: dat zit in getal.js.
import {toon,waarde,gelijk,D} from './getal.js';

export const pick=(r,xs)=>xs[r(0,xs.length-1)];
export function shuffle(r,xs){const a=[...xs];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
export const namen=['Sem','Noa','Ayla','Daan','Fatima','Milan','Lotte','Yusuf','Jesse','Mila'];

// Meerkeuze met stabiele optiewaarden A–D en een zichtbaar Nederlands label.
// Afleiders zijn foutpatronen; een afleider met dezelfde waarde als het juiste antwoord wordt geweigerd.
export function meerkeuze(r,correct,afleiders,{min=3,max=4,gelijkwaardig=null}={}){
 const seen=new Set([correct.label]),chosen=[];
 for(const d of afleiders){
  if(chosen.length>=max-1)break;
  if(d.label==null||seen.has(d.label))continue;
  if(gelijkwaardig&&d.x&&gelijkwaardig(d.x))continue;
  seen.add(d.label);chosen.push(d);
 }
 if(chosen.length<min-1)throw Error('Te weinig afleiders');
 const items=shuffle(r,[{...correct,correct:true},...chosen]),keys='ABCDE';
 return {options:items.map((it,i)=>({value:keys[i],label:it.label})),
  answer:{kind:'choice',value:keys[items.findIndex(it=>it.correct)]},
  patterns:items.flatMap((it,i)=>it.code?[{value:keys[i],code:it.code}]:[])};
}
// Foutpatroon voor een getalantwoord; ongeldige of samenvallende waarden worden later gefilterd.
export const fout=(x,code)=>x?{value:waarde(x),code}:null;
export const optie=(x,code)=>x?{label:toon(x),x,code}:{label:null};

// Antwoordinstructies (publiek); Codex kan ze in language.js overnemen.
export const instructie={
 getal:'Schrijf een getal. Gebruik een komma voor decimalen, bijvoorbeeld 0,45.',
 heel:'Schrijf een getal. Het antwoord kan een heel getal of een kommagetal zijn.',
 keuze:'Kies één antwoord.',
 teken:'Kies één teken: <, = of >.'
};
export const zelfde=(a,b)=>a&&b&&gelijk(a,b);
export {D};
