// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// rk.g.042 Vermenigvuldigen en delen door 10, 100 en 1000, met inzicht in plaatswaarde.
// Een numeriek eindantwoord bewijst uitvoeren; de variant 'plaatswaarde' vraagt expliciet naar het plaatswaarde-effect.
import {D,P,toon,waarde,kort,gelijk,maalMacht,deelMacht,cijfer,plaatsNaam} from './getal.js';
import {pick,meerkeuze,fout,optie,instructie} from './gemeenschappelijk.js';

export const meta={
 id:'rk.g.042',label:'Vermenigvuldigen en delen door 10, 100 en 1000',
 variants:['maal','delen','ontbrekend','plaatswaarde'],
 coverage:['multiply','divide','zeros','missing','place-shift'],
 tiers:[
  'Maal en gedeeld door 10 met één decimaal (3,7 × 10 = 37; 45 : 10 = 4,5).',
  'Ook 100: 0,37 × 100 = 37; 4,5 × 100 = 450 (nullen aanvullen); 370 : 100 = 3,7.',
  'Ook 1000 en nullen na de komma: 37 : 1000 = 0,037; 2,5 × 1000 = 2500; 0,04 × 100 = 4.',
  'Nullen aan beide kanten: 0,006 × 1000 = 6; 0,305 × 100 = 30,5; 5 : 1000 = 0,005; 60,2 : 100 = 0,602.',
  'Twee stappen achter elkaar (4,2 × 100 : 1000 = 0,42) en ontbrekende factoren met kleine kommagetallen.'
 ]
};
const machten={1:[1],2:[1,2],3:[1,2,3],4:[2,3],5:[1,2,3]};
const tekstMacht=k=>String(P(k)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
// Startgetal: altijd een kommagetal in de opgave of in de uitkomst.
function getal(t,r,k,maal){
 for(;;){
  let x;
  if(t===1)x=maal?D(r(11,99),1):D(r(11,999),0);
  else if(t===2)x=maal?pick(r,[D(r(11,99),2),D(r(11,99),1)]):pick(r,[D(r(11,999)*10,0),D(r(101,999),0),D(r(11,99),1)]);
  else if(t===3)x=maal?pick(r,[D(r(1,9),2),D(r(11,99),1),D(r(101,999),3)]):pick(r,[D(r(1,99),0),D(r(11,99),1),D(r(101,999),0)]);
  // Tier 4–5: naast nulgevallen ook schuiven zonder aan te vullen (4,567 × 100 = 456,7), anders is gewoon schuiven zeldzaam.
  else x=maal?pick(r,[D(r(1,9),3),D(r(1,9)*100+r(1,9),3),D(r(1,9),2),D(r(1001,9999),3),D(r(1001,9999),3)]):pick(r,[D(r(1,9),0),D(r(10,99)*10+r(1,9),1),D(r(1,9)*100+r(1,9),2),D(r(1001,9999),1),D(r(1001,9999),1)]);
  if(x.u%10===0&&x.s>0)continue;
  const y=maal?maalMacht(x,k):deelMacht(x,k);
  if(kort(x).s===0&&kort(y).s===0)continue;
  return {x,y:kort(y)};
 }
}
// Foutprocedures.
const nullenErachter=(x,k)=>D(x.u*P(k),x.s+k);                     // 0,37 × 100 → 0,3700 (= 0,37)
const verkeerdeKant=(x,k,maal)=>kort(maal?deelMacht(x,k):maalMacht(x,k));
const verkeerdAantal=(x,k,maal,d)=>k+d<1?null:kort(maal?maalMacht(x,k+d):deelMacht(x,k+d));
const hints=(maal,k)=>[maal?`Bij maal ${tekstMacht(k)} wordt elk cijfer ${tekstMacht(k)} keer zoveel waard.`:`Bij gedeeld door ${tekstMacht(k)} wordt elk cijfer ${tekstMacht(k)} keer zo klein.`,
 `Elk cijfer schuift ${k===1?'één plaats':`${['','','twee','drie'][k]} plaatsen`} naar ${maal?'links':'rechts'} ten opzichte van de komma.`,
 'Vul lege plaatsen aan met een 0. Nullen helemaal achteraan na de komma mogen weg.'];
const uitleg=(x,k,maal,y)=>`${toon(x)} ${maal?'×':':'} ${tekstMacht(k)} = ${toon(y)}. Elk cijfer schuift ${k} ${k===1?'plaats':'plaatsen'} naar ${maal?'links':'rechts'}.`;
function rekenen(t,r,maal){
 if(t===5&&r(0,2)===0){
  // Twee stappen: het netto-effect telt (× 100 : 1000 = : 10).
  // Bij 'maal' eerst vermenigvuldigen, bij 'delen' eerst delen.
  const k1=pick(r,[1,2,3]),k2=pick(r,[1,2,3].filter(k=>k!==k1)),x=D(r(11,99),1);
  const eerste=maal?maalMacht:deelMacht,tweede=maal?deelMacht:maalMacht,tussen=kort(eerste(x,k1)),y=kort(tweede(tussen,k2));
  const o1=maal?'×':':',o2=maal?':':'×',netto=(maal?k1-k2:k2-k1);
  return {prompt:`${toon(x)} ${o1} ${tekstMacht(k1)} ${o2} ${tekstMacht(k2)} = …`,presentation:'number',instruction:instructie.heel,data:{shown:toon(x),steps:[`${o1} ${tekstMacht(k1)}`,`${o2} ${tekstMacht(k2)}`]},
   answer:{kind:'number',value:waarde(y)},patterns:[fout(tussen,'one-step-only'),fout(kort(eerste(x,k1+k2)),maal?'both-multiply':'both-divide'),fout(kort(tweede(x,k1+k2)),maal?'both-divide':'both-multiply')],
   hints:['Reken van links naar rechts: eerst de eerste stap.',`Schrijf de tussenuitkomst op. Reken daarna ${o2} ${tekstMacht(k2)}.`,'Je kunt ook het netto-effect bepalen: hoeveel plaatsen schuift elk cijfer in totaal, en welke kant op?'],
   explanation:`${toon(x)} ${o1} ${tekstMacht(k1)} = ${toon(tussen)}. ${toon(tussen)} ${o2} ${tekstMacht(k2)} = ${toon(y)}. In totaal schuift elk cijfer ${Math.abs(netto)} ${Math.abs(netto)===1?'plaats':'plaatsen'} naar ${netto>0?'links':'rechts'}.`,
   coverage:'zeros',content:['two',waarde(x),maal?k1:-k1,maal?-k2:k2],operations:['multiply','divide'],strategy:'net-shift',steps:2,arithmetic:{power:[k1,k2],resultDecimals:y.s}};
 }
 const k=pick(r,machten[t]),{x,y}=getal(t,r,k,maal);
 // 'zeros': er moeten nullen worden aangevuld of ingevoegd (2,5 × 1000 = 2500; 37 : 1000 = 0,037; 0,04 × 100 = 4).
 const nullen=maal?k>kort(x).s||String(kort(x).u).length<kort(x).s:String(kort(x).u).length<=k;
 return {prompt:`${toon(x)} ${maal?'×':':'} ${tekstMacht(k)} = …`,presentation:'number',instruction:instructie.heel,data:{shown:toon(x),operation:maal?'multiply':'divide',power:tekstMacht(k)},
  answer:{kind:'number',value:waarde(y)},patterns:[...(maal&&x.s>0?[fout(nullenErachter(x,k),'zeros-appended')]:[]),fout(verkeerdeKant(x,k,maal),'wrong-direction'),fout(verkeerdAantal(x,k,maal,-1),'wrong-count'),fout(verkeerdAantal(x,k,maal,1),'wrong-count')],
  hints:hints(maal,k),explanation:uitleg(x,k,maal,y),
  coverage:nullen?'zeros':maal?'multiply':'divide',content:[maal?'mul':'div',waarde(x),k],operations:[maal?'multiply':'divide'],strategy:'shift-digits',steps:1,
  arithmetic:{power:k,inputDecimals:kort(x).s,resultDecimals:y.s,zeroFill:nullen}};
}
function ontbrekend(t,r){
 const maal=r(0,1)===1,k=pick(r,machten[t]),{x,y}=getal(t,r,k,maal),vorm=t>=3?pick(r,['factor','start']):'factor';
 if(vorm==='factor'){
  return {prompt:`${toon(x)} ${maal?'×':':'} … = ${toon(y)}`,presentation:'number',instruction:'Schrijf 10, 100 of 1000.',data:{shown:[toon(x),toon(y)],operation:maal?'multiply':'divide',missing:'power'},
   answer:{kind:'number',value:String(P(k))},patterns:[...(k>1?[{value:String(P(k-1)),code:'count-off-by-one'}]:[]),...(k<3?[{value:String(P(k+1)),code:'count-off-by-one'}]:[])],
   hints:['Vergelijk het eerste getal met de uitkomst. Is de uitkomst groter of kleiner?','Hoeveel plaatsen is elk cijfer opgeschoven?','Eén plaats is 10, twee plaatsen is 100, drie plaatsen is 1000.'],
   explanation:`Van ${toon(x)} naar ${toon(y)} schuift elk cijfer ${k} ${k===1?'plaats':'plaatsen'} naar ${maal?'links':'rechts'}. Dus ${maal?'maal':'gedeeld door'} ${tekstMacht(k)}.`,
   coverage:'missing',content:['miss-pow',waarde(x),k,maal?'mul':'div'],operations:[maal?'multiply':'divide','inverse'],strategy:'count-shift',steps:2,arithmetic:{power:k}};
 }
 return {prompt:`… ${maal?'×':':'} ${tekstMacht(k)} = ${toon(y)}`,presentation:'number',instruction:instructie.heel,data:{shown:[toon(y)],operation:maal?'multiply':'divide',power:tekstMacht(k),missing:'start'},
  answer:{kind:'number',value:waarde(x)},patterns:[fout(kort(maal?maalMacht(y,k):deelMacht(y,k)),'wrong-inverse'),fout(verkeerdAantal(y,k,!maal,-1),'wrong-count'),fout(verkeerdAantal(y,k,!maal,1),'wrong-count')],
  hints:['Je zoekt het getal waar je mee begint.',`Doe het omgekeerde: ${maal?'deel':'vermenigvuldig'} de uitkomst ${maal?'door':'met'} ${tekstMacht(k)}.`,'Controleer door je antwoord in de som in te vullen.'],
  explanation:`Het begingetal is ${toon(y)} ${maal?':':'×'} ${tekstMacht(k)} = ${toon(kort(x))}. Controle: ${toon(kort(x))} ${maal?'×':':'} ${tekstMacht(k)} = ${toon(y)}.`,
  coverage:'missing',content:['miss-start',waarde(x),k,maal?'mul':'div'],operations:[maal?'multiply':'divide','inverse'],strategy:'inverse-operation',steps:2,arithmetic:{power:k}};
}
// Plaatswaarde-effect: waar komt een cijfer terecht?
function plaatswaarde(t,r){
 const maal=r(0,1)===1,k=pick(r,machten[t]);
 for(let poging=0;;poging++){
  const x=t<=2?D(r(11,99),2):D(r(101,999),3),p=-pick(r,[1,2,3].filter(i=>i<=x.s)),c=cijfer(x,p);
  if(!c||String(x.u).split('').filter(d=>d===String(c)).length>1)continue;
  const nieuw=maal?p+k:p-k;
  if(nieuw<-4||nieuw>3)continue;
  const naam=q=>plaatsNaam[String(q)];
  const mc=meerkeuze(r,{label:naam(nieuw),code:null},[{label:naam(p),code:'digit-stays'},{label:naam(maal?p-k:p+k),code:'wrong-direction'},...(k>1?[{label:naam(maal?p+k-1:p-k+1),code:'count-off-by-one'}]:[{label:naam(maal?p+k+1:p-k-1),code:'count-off-by-one'}])].filter(o=>o.label));
  return {prompt:`In ${toon(x)} staat de ${c} op de plaats van de ${naam(p)}. Je rekent ${toon(x)} ${maal?'×':':'} ${tekstMacht(k)}. Op welke plaats staat de ${c} dan?`,presentation:'choice',instruction:instructie.keuze,
   data:{shown:toon(x),digit:c,operation:maal?'multiply':'divide',power:tekstMacht(k),options:mc.options},answer:mc.answer,patterns:mc.patterns,
   hints:hints(maal,k).slice(0,2).concat(['Schrijf de uitkomst op en kijk waar het cijfer nu staat.']),
   explanation:`${toon(x)} ${maal?'×':':'} ${tekstMacht(k)} = ${toon(kort(maal?maalMacht(x,k):deelMacht(x,k)))}. De ${c} schuift ${k} ${k===1?'plaats':'plaatsen'} naar ${maal?'links':'rechts'}: van de ${naam(p)} naar de ${naam(nieuw)}.`,
   coverage:'place-shift',content:['shift',p,k,maal?'mul':'div'],operations:['place-value',maal?'multiply':'divide'],strategy:'shift-digits',steps:1,arithmetic:{power:k}};
 }
}
export function make(t,v,r){return v==='maal'?rekenen(t,r,true):v==='delen'?rekenen(t,r,false):v==='ontbrekend'?ontbrekend(t,r):plaatswaarde(t,r);}

export const foutpatronen={
 'zeros-appended':'Nullen achter de laatste decimaal veranderen niets. Schuif de cijfers naar links ten opzichte van de komma.',
 'wrong-direction':'Je hebt de verkeerde kant op geschoven. Bij maal wordt het getal groter, bij gedeeld door kleiner.',
 'wrong-count':'Je hebt de cijfers een verkeerd aantal plaatsen geschoven. Tel de nullen van 10, 100 of 1000.',
 'count-off-by-one':'Tel nog eens hoeveel plaatsen de cijfers zijn opgeschoven.',
 'wrong-inverse':'Je hebt dezelfde bewerking nog eens gedaan. Doe het omgekeerde om het begingetal te vinden.',
 'one-step-only':'Je hebt maar één stap gedaan. Reken ook de tweede stap uit.',
 'both-multiply':'Je hebt twee keer vermenigvuldigd. Kijk goed naar de tekens: één stap is delen.',
 'both-divide':'Je hebt twee keer gedeeld. Kijk goed naar de tekens: één stap is vermenigvuldigen.',
 'digit-stays':'Het cijfer blijft niet op dezelfde plaats. Bij maal of gedeeld door 10, 100 of 1000 verandert de waarde van elk cijfer.'
};
