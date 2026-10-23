// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// rk.g.036 Decimale plaatswaarde: cijferwaarde achter de komma, samenstellen en gelijkwaardige schrijfwijzen.
import {D,P,toon,waarde,kort,gelijk,cijfer,plaatsNaam,aantalPlaats,opSchaal} from './getal.js';
import {pick,shuffle,meerkeuze,fout,optie,instructie} from './gemeenschappelijk.js';

export const meta={
 id:'rk.g.036',label:'Decimale plaatswaarde',
 variants:['cijferwaarde','samenstellen','gelijkwaardig'],
 coverage:['digit-value','compose','regroup','equivalent'],
 tiers:[
  'Eén decimaal: tienden (2,4). Samenstellen uit eenheden en tienden. 0,4 en 0,40 herkennen.',
  'Twee decimalen: tienden en honderdsten, ook met 0 eenheden (0,57). Een lege tiendenplaats bij samenstellen (3,05). Geld als context.',
  'Drie decimalen met een nul ertussen (4,072). Samenstellen met gaten en eenvoudig hergroeperen (1 tiende en 13 honderdsten). Eindnullen bij hele getallen (3 = 3,00).',
  'Twee cijfers vóór de komma, drie erna (31,407). Delen in willekeurige volgorde. Een nul in het midden mag niet weg (1,050 = 1,05, niet 1,5).',
  'Hetzelfde cijfer op meerdere plaatsen (5,505): waarde per plaatsnaam. Hergroeperen over twee plaatsen. Aantallen in woorden (35 honderdsten = 0,35).'
 ]
};

// Getal met d decimalen en een geheel deel volgens de tier; vanaf tier 3 een nul tussen de decimalen.
function getal(t,r){
 const d=t===1?1:t===2?2:3,g=t<=3?r(0,9):r(10,99);
 const ds=Array.from({length:d},()=>r(0,9));
 if(t>=3){ds[r(0,d-2)]=0;}
 if(ds[d-1]===0)ds[d-1]=r(1,9);
 return D(g*P(d)+Number(ds.join('')),d);
}
const cijfers=x=>toon(x).replace(/\D/g,'').split('');

function cijferwaarde(t,r){
 if(t===5){
  // Herhaald cijfer: de plaats bepaalt de waarde (0,5 – 0,05 – 0,005).
  const c=r(1,9),g=pick(r,[c,r(1,9)]),ds=pick(r,[[c,0,c],[c,c,0],[0,c,c],[c,c,c]]);
  const last=ds[2]||r(1,9),x=D(g*1000+ds[0]*100+ds[1]*10+last,3);
  const ps=[-1,-2,-3].filter(p=>cijfer(x,p)!==0),p=pick(r,ps),v=D(cijfer(x,p),-p);
  return {prompt:`Welke waarde heeft het cijfer op de plaats van de ${plaatsNaam[p]} in ${toon(x)}?`,presentation:'number',instruction:instructie.getal,
   data:{shown:toon(x),place:plaatsNaam[p]},answer:{kind:'number',value:waarde(v)},
   patterns:[fout(D(cijfer(x,p)),'digit-not-value'),fout(D(cijfer(x,p),-p-1),'place-off-by-one'),fout(D(cijfer(x,p),-p+1),'place-off-by-one'),fout(D(cijfer(x,p)*P(-p)),'tenths-as-tens')],
   hints:['Tel de plaatsen na de komma: tienden, honderdsten, duizendsten.',`Zoek het cijfer op de plaats van de ${plaatsNaam[p]}. Kijk niet naar de andere cijfers met dezelfde waarde.`,(e=>`Voorbeeld met een ander cijfer: ${e} tienden is 0,${e}. ${e} honderdsten is 0,0${e}. ${e} duizendsten is 0,00${e}.`)(cijfer(x,p)===7?3:7)],
   explanation:`In ${toon(x)} staat op de plaats van de ${plaatsNaam[p]} een ${cijfer(x,p)}. Dat is ${aantalPlaats(cijfer(x,p),p)} = ${toon(v)}.`,
   coverage:'digit-value',content:['dv',waarde(x),p],operations:['place-value'],strategy:'name-the-place',steps:1,arithmetic:{decimals:3,zeros:ds.filter(z=>z===0).length,repeatedDigit:true}};
 }
 let x,p;
 for(;;){x=getal(t,r);const cs=cijfers(x),ps=[];for(let k=1;k<=x.s;k++){const c=cijfer(x,-k);if(c&&cs.filter(y=>y===String(c)).length===1)ps.push(-k);}if(ps.length){p=pick(r,ps);break;}}
 const c=cijfer(x,p),v=D(c,-p),geld=t>=2&&t<=4&&x.s===2&&r(0,2)===0;
 const prompt=geld?`Op een kassabon staat € ${toon(x)}. Het cijfer ${c} staat voor hoeveel euro?`:`Welke waarde heeft het cijfer ${c} in ${toon(x)}?`;
 return {prompt,presentation:'number',instruction:instructie.getal,data:{shown:toon(x),digit:c},answer:{kind:'number',value:waarde(v)},
  patterns:[fout(D(c),'digit-not-value'),fout(D(c,-p+1),'place-off-by-one'),fout(D(c,-p-1),'place-off-by-one'),fout(D(c*P(-p)),'tenths-as-tens')],
  hints:['Na de komma komen eerst de tienden, dan de honderdsten, dan de duizendsten.',`Op welke plaats na de komma staat de ${c}?`,`Schrijf het cijfer op die plaats en zet op de andere plaatsen een 0. Bijvoorbeeld: ${c===4?3:4} tienden is 0,${c===4?3:4}.`],
  explanation:`De ${c} staat op de plaats van de ${plaatsNaam[p]}. De waarde is ${aantalPlaats(c,p)} = ${toon(v)}${geld?' euro':''}.`,
  coverage:'digit-value',content:['dv',waarde(x),p],operations:['place-value'],strategy:'count-places-after-comma',steps:1,context:geld?1:0,
  arithmetic:{decimals:x.s,zeros:cijfers(x).slice(String(Math.floor(x.u/P(x.s))).length).filter(z=>z==='0').length,repeatedDigit:false}};
}

function samenstellen(t,r){
 let parts,structure='compose';
 const regroup=t>=3&&r(0,2)===0;
 if(regroup){
  if(t===3){parts=[{p:-1,n:r(1,8)},{p:-2,n:r(10,19)}];}
  else if(t===4){parts=shuffle(r,[{p:0,n:r(1,9)},{p:-1,n:r(11,19)}]);}
  else{const k=r(0,2);parts=k===0?[{p:-2,n:r(21,99)}]:k===1?[{p:-1,n:r(1,8)},{p:-2,n:r(10,19)},{p:-3,n:r(10,19)}]:[{p:-3,n:r(101,999)}];}
  structure='regroup';
 }else{
  const ps=t===1?[0,-1]:t===2?pick(r,[[0,-1,-2],[0,-2],[-1,-2]]):pick(r,[[0,-1,-3],[0,-2,-3],[-1,-3],[0,-1,-2,-3]]);
  parts=ps.map(p=>({p,n:r(1,9)}));
  if(t>=4){const s=shuffle(r,parts);parts=s.every((y,i)=>y===parts[i])?[...parts].reverse():s;}
 }
 const x=kort(parts.reduce((a,q)=>{const s=Math.max(a.s,-q.p,0);return D(opSchaal(a,s).u+q.n*P(s+q.p),s);},D(0)));
 const tekst=parts.map(q=>aantalPlaats(q.n,q.p)),zin=tekst.length>1?tekst.slice(0,-1).join(', ')+' en '+tekst.at(-1):tekst[0];
 // Foutprocedures: cijfers achter elkaar zetten zonder lege plaatsen of hergroeperen.
 const heel=parts.filter(q=>q.p>=0).reduce((a,q)=>a+q.n*P(q.p),0),achter=parts.filter(q=>q.p<0).sort((a,b)=>b.p-a.p);
 const plak=xs=>{const s=xs.map(q=>String(q.n)).join('');return s?D(heel*P(s.length)+Number(s),s.length):null;};
 const patterns=[];
 if(structure==='regroup')patterns.push(fout(plak(achter),'no-regrouping'));
 else{
  patterns.push(fout(plak(achter),'zero-omitted'));
  if(t>=4){const gegeven=parts.filter(q=>q.p<0),z=plak(gegeven);patterns.push(fout(z,'order-as-given'));}
 }
 return {prompt:`Welk getal is ${zin}?`,presentation:'number',instruction:instructie.getal,data:{parts:parts.map(q=>({count:q.n,place:plaatsNaam[q.p]}))},
  answer:{kind:'number',value:waarde(x)},patterns,
  hints:['Maak een plaatswaardeschema: eenheden, komma, tienden, honderdsten, duizendsten.',structure==='regroup'?'Heb je 10 of meer op één plaats? 10 honderdsten is 1 tiende. 10 tienden is 1 eenheid.':'Zet elk aantal op zijn eigen plaats. Een plaats zonder aantal krijgt een 0.','Lees daarna het getal af. Controleer: klopt elke plaats?'],
  explanation:`${zin[0].toUpperCase()+zin.slice(1)} is ${parts.map(q=>toon(D(q.n*P(Math.max(0,q.p)),Math.max(0,-q.p)))).join(' + ')} = ${toon(x)}.`,
  coverage:structure,content:['co',waarde(x),structure],operations:structure==='regroup'?['compose','regroup']:['compose'],strategy:structure==='regroup'?'regroup-then-compose':'place-value-chart',steps:structure==='regroup'?2:1,
  arithmetic:{decimals:x.s,parts:parts.length,gaps:structure==='compose'&&x.s>achter.length}};
}

// Zelfde waarde, andere schrijfwijze. Precies één optie is even groot.
function gelijkwaardig(t,r){
 let shown,correct,afl,uitleg,structure='equivalent',vorm;
 if(t===1){const x=D(r(1,99),1);if(x.u%10===0)return gelijkwaardig(t,r);shown=toon(x);correct=D(x.u*10,2);vorm='add-trailing-zero';
  afl=[optie(D(x.u%10+Math.floor(x.u/10)*100,2),'zero-inserted'),optie(D(x.u),'comma-ignored'),optie(D(x.u,2),'comma-shifted'),optie(D(x.u*10),'comma-ignored')];}
 else if(t===2){const g=r(0,9),a=r(1,9);shown=toon(D(g*100+a*10,2));correct=D(g*10+a,1);vorm='drop-trailing-zero';
  afl=[optie(D(g*100+a,2),'zero-inserted'),optie(D(g*100+a*10),'comma-ignored'),optie(D(g*10+a),'comma-ignored')];}
 else if(t===3){
  if(r(0,1)){const g=r(1,19),k=r(1,3);shown=String(g);correct=D(g*P(k),k);vorm='whole-with-zeros';
   afl=[optie(D(g,k),'comma-shifted'),optie(D(g,1),'comma-shifted'),optie(D(g*10),'comma-shifted'),optie(D(g,2),'comma-shifted')];}
  else{const g=r(1,9);let ab=r(11,99);if(ab%10===0)ab++;shown=toon(D(g*1000+ab*10,3));correct=D(g*100+ab,2);vorm='drop-trailing-zero';
   afl=[optie(D(g*1000+ab,3),'zero-inserted'),optie(D(g*100+ab),'comma-ignored'),optie(D(g*100+ab,1),'comma-shifted')];}
 }
 else if(t===4){
  // Middennul: 1,050 = 1,05, maar 1,5 is iets anders.
  const g=r(1,19),a=r(1,9);const x=D(g*1000+a*10,3);shown=toon(x);correct=D(g*100+a,2);vorm='middle-zero-stays';
  afl=[optie(D(g*10+a,1),'middle-zero-dropped'),optie(D(g*1000+a,3),'zero-inserted'),optie(D(g*100+a,1),'comma-shifted')];
 }
 else{
  const p=pick(r,[-2,-3]),n=p===-2?r(11,99):r(101,999);if(n%10===0)return gelijkwaardig(t,r);
  shown=aantalPlaats(n,p);correct=D(n,-p);vorm='words-to-number';
  afl=[optie(D(n,-p-1),'place-off-by-one'),optie(D(n,-p+1),'place-off-by-one'),optie(D(n),'unit-ignored')];
 }
 const mc=meerkeuze(r,optie(correct,null),afl,{gelijkwaardig:x=>gelijk(x,correct)});
 const vraag=t===5?`Welk getal is even groot als ${shown}?`:t===2&&r(0,2)===0?`Op een prijskaartje staat € ${shown}. Welk bedrag is even groot?`:`Welk getal is even groot als ${shown}?`;
 const context=vraag.startsWith('Op een')?1:0;
 uitleg={'add-trailing-zero':`Een 0 achteraan na de komma verandert de waarde niet: ${shown} = ${toon(correct)}.`,
  'drop-trailing-zero':`Een 0 achteraan na de komma mag weg: ${shown} = ${toon(correct)}.`,
  'whole-with-zeros':`Een heel getal kun je schrijven met nullen na de komma: ${shown} = ${toon(correct)}.`,
  'middle-zero-stays':`Alleen een 0 helemaal achteraan mag weg. ${shown} = ${toon(correct)}. De 0 op de plaats van de tienden moet blijven.`,
  'words-to-number':`${shown[0].toUpperCase()+shown.slice(1)} is ${toon(correct)}: het laatste cijfer staat op de plaats van de ${plaatsNaam[String(-correct.s)]}.`}[vorm];
 return {prompt:vraag,presentation:'choice',instruction:instructie.keuze,data:{shown,options:mc.options},answer:mc.answer,patterns:mc.patterns,
  hints:t===5?['Waar staat het laatste cijfer als je dit aantal opschrijft?','Eén honderdste is 0,01. Eén duizendste is 0,001.','Schrijf het aantal op en zet de komma zo dat het laatste cijfer op de goede plaats staat.']
   :['Vergelijk de cijfers plaats voor plaats: eenheden, tienden, honderdsten.','Een 0 helemaal achteraan na de komma verandert de waarde niet.','Een 0 direct na de komma of tussen twee cijfers verandert de waarde wel.'],
  explanation:uitleg,coverage:structure,content:['eq',waarde(correct),vorm],operations:['equivalence'],strategy:'compare-place-by-place',steps:1,context,
  arithmetic:{decimals:Math.max(correct.s,1),form:vorm}};
}

export function make(t,v,r){return v==='cijferwaarde'?cijferwaarde(t,r):v==='samenstellen'?samenstellen(t,r):gelijkwaardig(t,r);}

export const foutpatronen={
 'digit-not-value':'Je noemt het cijfer. Gevraagd is de waarde: het cijfer op zijn plaats, bijvoorbeeld 0,07.',
 'place-off-by-one':'Tel de plaatsen na de komma opnieuw: tienden, honderdsten, duizendsten.',
 'tenths-as-tens':'Tienden zijn geen tientallen. Na de komma wordt elke plaats tien keer zo klein.',
 'zero-omitted':'Een plaats zonder aantal krijgt een 0. Anders schuiven de cijfers naar een verkeerde plaats.',
 'order-as-given':'Zet elk deel op zijn eigen plaats, niet in de volgorde van de zin.',
 'no-regrouping':'Op één plaats past maar één cijfer. Wissel 10 honderdsten om voor 1 tiende.',
 'zero-inserted':'Een 0 direct na de komma of tussen cijfers verandert de waarde.',
 'comma-ignored':'Let op de komma. Zonder komma is het getal veel groter.',
 'comma-shifted':'De komma staat op een andere plaats. Dan is het getal 10, 100 of 1000 keer zo groot of zo klein.',
 'middle-zero-dropped':'Alleen een 0 helemaal achteraan mag weg. Een 0 in het midden houdt de andere cijfers op hun plaats.',
 'unit-ignored':'Let op het woord: honderdsten of duizendsten. Dat bepaalt waar de komma komt.'
};
