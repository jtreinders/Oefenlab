// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {rational,text,meerkeuze} from './gemeenschappelijk.js';
export const structures=['vaste-verhouding','startkosten','afwijkend-paar'];
export const meta={id:'rk.v.005',label:'Evenredig en niet-evenredig onderscheiden',variants:['beoordelen','verklaren'],tiers:['dubbelpaar','andere-aantallen','derde-paar','halve-eenheidsprijs','rationale-eenheidsprijs'],priorKnowledge:['delen en verhoudingen vergelijken']};
export function make(t,v,r,c,structure){
 const s=structure??structures[r(0,2)],a=r(2,8),k=r(2,7),den=t===4?2:t===5?4:1,rate=rational(k*den+1,den),start=r(1,5);
 const xs=t===1?[a,2*a]:t===2?[a,a+3]:[a,a+2,a+5];
 const ys=xs.map((x,i)=>rational(rate.n*BigInt(x)+BigInt(s==='startkosten'?start*den:s==='afwijkend-paar'&&i===xs.length-1?den:0),rate.d));
 const pairs=xs.map((x,i)=>`${x} | ${text(ys[i])}`).join('\n');
 const yes=s==='vaste-verhouding';
 const labels={
  'vaste-verhouding':'Ja, de prijs per eenheid blijft bij alle paren gelijk.',
  startkosten:'Nee, door de vaste startkosten verandert de prijs per eenheid.',
  'afwijkend-paar':'Nee, minstens één paar heeft een andere prijs per eenheid.'
 };
 const source=s==='startkosten'?`Je betaalt ${start} euro startkosten en ${text(rate)} euro per eenheid.`:s==='vaste-verhouding'?`Elke eenheid kost ${text(rate)} euro. Er zijn geen startkosten.`:'De tabel geeft de volledige prijzen voor deze aantallen.';
 const prefix=c?'Een verhuurder rekent prijzen voor uren huur.':'Een winkel rekent prijzen voor aantallen verpakkingen.';
 const choice=v==='beoordelen'?meerkeuze(r,{label:yes?'Ja':'Nee'},[{label:yes?'Nee':'Ja',code:yes?'evenredig-afgewezen':'groei-is-evenredig'}],{min:2}):meerkeuze(r,{label:labels[s]},[
  ...Object.entries(labels).filter(([key])=>key!==s).map(([key,label])=>({label,code:key==='vaste-verhouding'?'groei-is-evenredig':'oorzaak-verwisseld'})),
  {label:'Ja, want beide grootheden worden groter.',code:'groei-is-evenredig'}
 ]);
 const ratios=ys.map((y,i)=>text(rational(y.n,y.d*BigInt(xs[i]))));
 const hints=['Recht evenredig betekent: steeds dezelfde prijs per eenheid.','Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.',`Vergelijk ${text(ys[0])} : ${xs[0]} met ${text(ys.at(-1))} : ${xs.at(-1)}. Controleer ook de andere paren.`];
 return {...choice,prompt:`${prefix} ${source}\nAantal eenheden | Prijs in euro\n${pairs}\n${v==='verklaren'?'Welke uitleg klopt?':'Passen alle getoonde paren bij één recht evenredig verband?'}`,presentation:'choice',data:{options:choice.options},instruction:'Kies één antwoord.',hint:hints[0],hints,answer:{...choice.answer,explanation:`${labels[s]} De prijzen per eenheid zijn achtereenvolgens ${ratios.join('; ')} euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.`},features:{contentKey:`005:${v}:${xs}:${ys.map(text)}:${s}`,coverageKey:`${v}:${s}`},feedbackPatterns:{'evenredig-afgewezen':'Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig.','groei-is-evenredig':'Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid.','oorzaak-verwisseld':'Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.'}};
}
