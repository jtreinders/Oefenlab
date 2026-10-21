// rk.g.009 Aftrekken van gehele getallen: verschil én aanvullen, ook over plaatswaardegrenzen.
// Niet alleen de leenprocedure: aanvullen, rijgen, compenseren en gelijk verschil zijn gelijkwaardige routes.
// Alle uitkomsten zijn positief of nul; negatieve getallen horen bij een andere vaardigheid.
import {pick,fmt,zonderScheiding,cijfer,lengte,namen,leningen,kleinsteVanGrootste,lenenNietVerlaagd,nulOvergeslagen,zonderOnthouden,nullenBinnen} from './gemeenschappelijk.mjs';

export const meta={
 id:'rk.g.009',label:'Aftrekken van gehele getallen',prerequisites:['rk.g.003','rk.g.007'],
 variants:['kaal','ontbrekend','aanvullen','handig','tussenstap','context'],
 tiers:{
  1:'Zonder lenen: getallen onder 100 (48 − 23) of grote ronde getallen (700 − 300).',
  2:'Over het tiental, getallen onder 100 (52 − 28), ook vanaf een tiental (60 − 27).',
  3:'Drie cijfers over het honderdtal, ook met een nul in het eerste getal (403 − 176).',
  4:'Vier cijfers met meerdere grenzen en nullen (2004 − 768, 3000 − 1452).',
  5:'Vijf cijfers vlak boven een rond getal (10 002 − 7856) of een klein verschil waarbij aanvullen handig is (8003 − 7986).'
 },
 beheersingsVariatie:'Per tier minstens: kaal én context (verschil en wat overblijft), een ontbrekend getal op beide plaatsen, één aanvulopgave en één strategie-opgave; vanaf tier 3 een nul in het eerste getal.'
};

export function paar(tier,r){
 for(;;){
  let a,b,structure;
  if(tier===1){structure=pick(r,['no-borrow','no-borrow','round']);
   if(structure==='round'){const k=r(2,3),m=r(2,9);a=m*10**k;b=r(1,m-1)*10**k;}
   else{const ta=r(2,9),ua=r(1,9);a=10*ta+ua;b=10*r(1,ta-1)+r(0,ua);}
   if(leningen(a,b).length)continue;}
  else if(tier===2){structure=pick(r,['borrow-tens','borrow-tens','from-ten']);
   a=structure==='from-ten'?10*r(3,9):r(31,98);b=r(12,a-2);
   if(structure==='borrow-tens'&&a%10===0)continue;
   const l=leningen(a,b);if(l.length!==1||l[0]!==0)continue;}
  else if(tier===3){structure=pick(r,['zero-in-minuend','double-borrow']);
   if(structure==='zero-in-minuend'){a=100*r(2,9)+r(0,8);b=r(101,a-11);if(cijfer(a,1)!==0)continue;}
   else{a=r(211,989);b=r(101,a-11);if(cijfer(a,1)===0)continue;}
   const l=leningen(a,b);if(!l.includes(1)||!l.includes(0))continue;}
  else if(tier===4){structure=pick(r,['zeros-chain','multi-borrow']);
   if(structure==='zeros-chain'){a=1000*r(2,9)+pick(r,[0,r(1,9),10*r(1,9)]);b=r(301,a-101);if(nullenBinnen(a)<2)continue;}
   else{a=r(2111,9888);b=r(1001,a-101);if(nullenBinnen(a)>0)continue;}
   if(leningen(a,b).length<2)continue;}
  else{structure=pick(r,['near-round','small-difference']);
   if(structure==='near-round'){a=10000*r(1,5)+r(1,15);b=r(1001,a-1001);if(leningen(a,b).length<3)continue;}
   else{const R=1000*r(3,40);a=R+r(1,30);b=R-r(1,60);}
  }
  if(b<=0||a-b<=0)continue;
  return {a,b,d:a-b,structure};
 }
}
const scheiding=v=>v>=1000?' '+zonderScheiding:'';
// Foutprocedures alleen als ze een uitkomst tussen 0 en het eerste getal geven (anders is het geen plausibele kolomfout).
function kolompatronen(a,b){return [
 ...[['smaller-from-larger',kleinsteVanGrootste],['zero-skipped',nulOvergeslagen],['borrow-not-reduced',lenenNietVerlaagd]].map(([code,f])=>({value:f(a,b),code})).filter(p=>p.value>=0&&p.value<=a).map(p=>({...p,value:String(p.value)})),
 {value:String(a+b),code:'difference-as-sum'}];}
const kolomHints=(a,b)=>[b>a/2?'De getallen liggen dicht bij elkaar. Aanvullen kan handig zijn: hoeveel van het kleine getal tot het grote?':'Je kunt aftrekken in stukken: eerst het grote deel, dan de rest.',nullenBinnen(a)?'Let op de nul in het eerste getal. Lenen gaat dan over meer plaatsen, of reken via een rond getal.':'Moet je bij een plaats meer afhalen dan er staat? Wissel dan eerst om.','Controleer je antwoord: jouw antwoord plus het afgetrokken getal moet het eerste getal geven.'];
const naarBoven=(x,P)=>Math.ceil(x/P)*P===x?x+P:Math.ceil(x/P)*P;

const contexten={
 over:[(a,b)=>`Een fietstocht is ${fmt(a)} km lang. Je hebt al ${fmt(b)} km gefietst. Hoeveel km moet je nog?`,(a,b)=>`Een stadion heeft ${fmt(a)} plaatsen. Er zijn ${fmt(b)} kaartjes verkocht. Hoeveel plaatsen zijn er nog over?`,(a,b)=>`Er waren ${fmt(a)} kaartjes voor een concert. Er zijn er ${fmt(b)} verkocht. Hoeveel kaartjes zijn er nog over?`],
 meer:[(a,b)=>`Team Rood heeft ${fmt(a)} punten en team Blauw ${fmt(b)}. Hoeveel punten heeft team Rood meer?`,(a,b)=>`Een school telt ${fmt(a)} boeken in de bibliotheek. Vorig jaar waren het er ${fmt(b)}. Hoeveel boeken zijn er nu meer?`,(a,b)=>`Een stad heeft ${fmt(a)} inwoners. Een dorp in de buurt heeft ${fmt(b)} inwoners. Hoeveel inwoners heeft de stad meer?`]
};

export function make(tier,variant,r){
 if(variant==='handig')return handig(tier,r);
 let p=paar(tier,r);
 if(variant==='tussenstap')while(p.structure==='round'||tussenRijen(p.a,p.b,tier).some(x=>x.y===0||x.z<0))p=paar(tier,r);
 const {a,b,d,structure}=p,borrows=leningen(a,b);
 const common={structure,regrouping:borrows,zeros:nullenBinnen(a),arithmetic:{digits:lengte(a),borrows:borrows.length,zerosInMinuend:nullenBinnen(a)},numbers:[a,b]};
 if(variant==='kaal'||variant==='context'){
  let prompt=`${fmt(a)} − ${fmt(b)} = …`,context=0,soort=null;
  if(variant==='context'){soort=tier<=2&&a>99?'meer':pick(r,['over','meer']);
   // Grootheden passend bij de grootte: km onder 100, punten onder 1000, inwoners vanaf 10 000.
   const opties=contexten[soort].filter((_,i)=>soort==='over'?(a<100?i===0:i>0):(a<1000?i===0:a<10000?i===1:i===2));prompt=pick(r,opties)(a,b);context=1;}
  return {...common,prompt:prompt+scheiding(d),presentation:'number',data:{a,b,form:variant==='context'?'context':'difference',situation:soort},answer:{kind:'number',value:String(d)},
   patterns:kolompatronen(a,b),hints:kolomHints(a,b),operations:['subtract'],strategy:'free-choice',steps:Math.max(1,borrows.length),context};
 }
 if(variant==='ontbrekend'){
  const minuend=tier===1?false:tier>=4?r(0,2)>0:r(0,1)===1;
  if(minuend)return {...common,prompt:`… − ${fmt(b)} = ${fmt(d)}${scheiding(a)}`,presentation:'number',data:{b,d,form:'?-b=d'},answer:{kind:'number',value:String(a)},
   patterns:[{value:String(Math.abs(d-b)),code:'wrong-inverse'},{value:String(zonderOnthouden([b,d])),code:'carry-forgotten'}],
   hints:['Je zoekt het getal waar je mee begint.','Er gaat iets af en er blijft iets over. Samen is dat het begingetal.','Tel het afgetrokken getal en de uitkomst bij elkaar op.'],
   numbers:[b,d],operations:['subtract','inverse'],strategy:'missing-minuend',steps:2,missing:'first'};
  return {...common,prompt:`${fmt(a)} − … = ${fmt(d)}${scheiding(b)}`,presentation:'number',data:{a,d,form:'a-?=d'},answer:{kind:'number',value:String(b)},
   patterns:[{value:String(a+d),code:'wrong-inverse'},...kolompatronen(a,d).slice(0,3)],
   hints:['Je zoekt hoeveel er is afgehaald.','Hoeveel ligt de uitkomst onder het eerste getal?','Vul aan van de uitkomst tot het eerste getal, of reken: eerste getal min uitkomst.'],
   numbers:[a,d],operations:['subtract','inverse'],strategy:'missing-subtrahend',steps:2,missing:'second'};
 }
 if(variant==='aanvullen'){
  if(tier<=3){
   const P=tier===3?100:10,R=naarBoven(b,P);
   if(R>=a)return make(tier,variant,r);
   const j1=R-b,j2=a-R,beide=tier<=2;
   return {...common,prompt:`Reken ${fmt(a)} − ${fmt(b)} door aan te vullen. Van ${fmt(b)} naar ${fmt(R)} is ${fmt(j1)}.`+(beide?` Van ${fmt(R)} naar ${fmt(a)} is ${fmt(j2)}.`:'')+` Hoeveel is ${fmt(a)} − ${fmt(b)}?`,
    presentation:'number',data:{a,b,jumps:beide?[R,a]:[R],form:'add-on'},answer:{kind:'number',value:String(d)},
    patterns:[{value:String(j1),code:'first-jump-only'},{value:String(j2),code:'last-jump-only'},{value:String(a+b),code:'difference-as-sum'}],
    hints:['Bij aanvullen spring je van het kleine getal naar het grote.',beide?'Het verschil is de lengte van alle sprongen samen.':`Hoe groot is de sprong van ${fmt(R)} naar ${fmt(a)}?`,'Tel de sprongen bij elkaar op.'],
    operations:['add','difference'],strategy:'add-on',steps:beide?1:2};
  }
  const prompt=tier===4?`Hoeveel moet je bij ${fmt(b)} optellen om ${fmt(a)} te krijgen?`:`Reken ${fmt(a)} − ${fmt(b)} uit door aan te vullen vanaf ${fmt(b)}.`;
  return {...common,prompt:prompt+scheiding(d),presentation:'number',data:{a,b,form:'add-on-free'},answer:{kind:'number',value:String(d)},
   patterns:kolompatronen(a,b),
   hints:['Spring van het kleine getal naar een rond getal.','Spring daarna verder naar het grote getal; maak grote sprongen.','Tel alle sprongen bij elkaar op.'],
   operations:['add','difference'],strategy:'add-on',steps:3};
 }
 // tussenstap
 const rows=tussenRijen(a,b,tier),comp=rows.some(x=>x.op==='+');
 const kandidaten=rows.flatMap((row,i)=>{
  if(row.op==='+')return [{i,code:'compensation-direction'}];
  // Plaatswaardeverwarring: 20 aftrekken alsof het 2 is.
  const k=String(row.y).length-1,pv=k>=1&&row.y===cijfer(row.y,k)*10**k?[{i,code:'place-value-mixing',w:row.x-cijfer(row.y,k)}]:[];
  return [...pv,...[['smaller-from-larger',kleinsteVanGrootste],['borrow-not-reduced',lenenNietVerlaagd],['zero-skipped',nulOvergeslagen]].map(([code,f])=>({i,code,w:f(row.x,row.y)}))].filter(k=>k.w!==row.x-row.y&&k.w>=0&&k.w<=row.x);
 });
 // Leen-, nul- en compenseerfouten gaan voor op plaatswaardeverwarring als ze in deze som mogelijk zijn.
 const sterk=kandidaten.filter(k=>k.code!=='place-value-mixing');
 const fout=r(0,3)>0&&kandidaten.length?(sterk.length&&r(0,2)>0?pick(r,sterk):pick(r,kandidaten)):null;
 if(fout){
  const row=rows[fout.i];
  if(fout.code==='compensation-direction'){row.op='−';row.z=row.x-row.y;}else row.z=fout.w;
  for(let i=fout.i+1;i<rows.length;i++){rows[i].x=rows[i-1].z;rows[i].z=rows[i].op==='+'?rows[i].x+rows[i].y:rows[i].x-rows[i].y;}
 }
 // Een compenseerfout mag geen negatieve tussenuitkomst opleveren.
 if(rows.some(x=>x.z<0))return make(tier,variant,r);
 const steps=rows.map(x=>({text:`${fmt(x.x)} ${x.op} ${fmt(x.y)} = ${fmt(x.z)}`,x:x.x,op:x.op,y:x.y,z:x.z}));
 const keys='ABCD',options=[...steps.map((_,i)=>`Stap ${i+1}`),'Alle stappen kloppen'].map((label,i)=>({value:keys[i],label}));
 return {...common,structure:'steps-'+(comp?'compensate':'chain'),
  answer:{kind:'choice',value:keys[fout?fout.i:steps.length],uitleg:{fout:fout?fout.code:null}},
  prompt:`${pick(r,namen)} rekent ${fmt(a)} − ${fmt(b)} uit. ${steps.map((s,i)=>`Stap ${i+1}: ${s.text}.`).join(' ')} Welke stap is fout?`,
  presentation:'choice',data:{a,b,strategy:comp?'compensate':'chain',steps,options,form:'steps'},
  patterns:fout?[{value:keys[steps.length],code:'error-not-noticed'}]:[],
  hints:['Reken elke stap zelf na.',comp?'Je haalt eerst een rond getal af. Was dat te veel of te weinig? Wat moet je dan doen?':'Let vooral op stappen waarbij je moet lenen of waar een nul staat.','Klopt de laatste uitkomst? Controleer: uitkomst plus het afgetrokken getal moet het eerste getal geven.'],
  operations:['subtract','evaluate'],strategy:'evaluate-steps',steps:steps.length};
}

// Correcte stappenketen; elke rij werkt op de vorige uitkomst.
function tussenRijen(a,b,tier){
 const rows=[];
 if(tier<=2){const t=b-b%10;rows.push({x:a,op:'−',y:t});rows.push({x:a-t,op:'−',y:b%10});}
 else if(tier===3||tier===5){const P=tier===3?100:1000,R=naarBoven(b,P);rows.push({x:a,op:'−',y:R});rows.push({x:a-R,op:'+',y:R-b});}
 else{let x=a,rest=b;for(let k=lengte(b)-1;k>=2;k--){const p=cijfer(b,k)*10**k;if(p){rows.push({x,op:'−',y:p});x-=p;}rest-=p;}if(rest){rows.push({x,op:'−',y:rest});}}
 for(const row of rows)row.z=row.op==='+'?row.x+row.y:row.x-row.y;
 return rows;
}

function handig(tier,r){
 let a,b,form,value,shown,patterns;
 for(;;){
  ({a,b}=paar(tier,r));
  if(tier===1){if(b<10||b%10===0)continue;form='rijgen';value=b%10;shown=`${a} − ${b} = ${a-(b-b%10)} − …`;}
  else if(tier===2){if(b<10||b%10===0)continue;form=pick(r,['rijgen','compenseren']);
   if(form==='rijgen'){value=b%10;shown=`${a} − ${b} = ${a-(b-b%10)} − …`;}else{const R=naarBoven(b,10);value=R-b;shown=`${a} − ${b} = ${a} − ${R} + …`;}}
  else if(tier===3){form=pick(r,['rijgen','compenseren']);
   if(form==='rijgen'){if(b%100<11)continue;value=b%100;shown=`${a} − ${b} = ${a-(b-b%100)} − …`;}else{const R=naarBoven(b,100);if(R>a)continue;value=R-b;shown=`${a} − ${b} = ${a} − ${R} + …`;}}
  else if(tier===4){form=pick(r,['compenseren','gelijk-verschil']);
   if(form==='compenseren'){const R=naarBoven(b,100);if(R>a)continue;value=R-b;shown=`${fmt(a)} − ${b} = ${fmt(a)} − ${R} + …`;}
   else{const s=a%1000+1;if(s>=b||s<2)continue;value=b-s;shown=`${fmt(a)} − ${fmt(b)} = ${fmt(a-s)} − …`;}}
  else{form=pick(r,['gelijk-verschil','vanaf-rond']);
   const R=a-a%1000;if(a%1000===0||a%1000>=b)continue;
   if(form==='gelijk-verschil'){const s=a%1000+1;value=b-s;shown=`${fmt(a)} − ${fmt(b)} = ${fmt(a-s)} − …`;}
   else{value=a-R;shown=`${fmt(a)} − ${fmt(b)} = ${fmt(R)} − ${fmt(b)} + …`;}}
  break;
 }
 const d=a-b;
 if(form==='rijgen')patterns=[{value:String(b),code:'part-already-used'},{value:String(d),code:'full-difference'}];
 else if(form==='compenseren')patterns=[{value:String(naarBoven(b,tier<=2?10:100)),code:'rounded-number'},{value:String(d),code:'full-difference'},{value:String(b),code:'part-already-used'}];
 else if(form==='gelijk-verschil'){const s=a%1000+1;patterns=[{value:String(b+s),code:'shift-direction'},{value:String(d),code:'full-difference'},{value:String(b),code:'part-already-used'}];}
 else patterns=[{value:String(d),code:'full-difference'},{value:String(a),code:'part-already-used'}];
 const hints={
  'rijgen':['Je haalt het getal in stukken af. Het grote stuk is al weg.','Welk deel van het afgetrokken getal moet er nog af?','Kijk wat er al van het eerste getal is afgegaan. Wat blijft er over van het tweede getal?'],
  'compenseren':['Je haalt eerst een rond getal af. Dat is iets te veel.','Hoeveel groter is het ronde getal dan het getal in de som?','Dat stukje doe je er weer bij.'],
  'gelijk-verschil':['Beide getallen worden evenveel kleiner. Het verschil blijft dan gelijk.','Hoeveel is het eerste getal kleiner geworden?','Maak het tweede getal precies evenveel kleiner.'],
  'vanaf-rond':['Je trekt eerst af van het ronde getal.','Hoeveel is het eerste getal groter dan het ronde getal?','Dat stukje doe je er daarna bij.']}[form];
 return {prompt:`Reken handig. Vul in: ${shown}${scheiding(value)}`,presentation:'number',data:{a,b,form},answer:{kind:'number',value:String(value)},patterns,hints,
  structure:form,operations:form==='rijgen'?['subtract','decompose']:['subtract','add'],strategy:{rijgen:'split-and-chain',compenseren:'compensate','gelijk-verschil':'constant-difference','vanaf-rond':'subtract-from-round'}[form],steps:2,
  numbers:[a,b],regrouping:leningen(a,b),zeros:nullenBinnen(a),arithmetic:{digits:lengte(a),borrows:leningen(a,b).length,zerosInMinuend:nullenBinnen(a)}};
}

export function explain(q){
 const d=q.data,v=Number(q.answer.value==null?NaN:q.answer.value);
 if(d.form==='difference'||d.form==='context'||d.form==='add-on-free'){const R=naarBoven(d.b,10**Math.max(1,lengte(d.b)-1));
  return `${fmt(d.a)} − ${fmt(d.b)} = ${fmt(d.a-d.b)}. Controle: ${fmt(d.a-d.b)} + ${fmt(d.b)} = ${fmt(d.a)}.`+(R<d.a?` Aanvullen kan ook: ${fmt(d.b)} → ${fmt(R)} is ${fmt(R-d.b)}, ${fmt(R)} → ${fmt(d.a)} is ${fmt(d.a-R)}; samen ${fmt(d.a-d.b)}.`:'');}
 if(d.form==='add-on'){const R=d.jumps[0];return `Sprongen: ${fmt(d.b)} → ${fmt(R)} is ${fmt(R-d.b)}, ${fmt(R)} → ${fmt(d.a)} is ${fmt(d.a-R)}. Samen: ${fmt(d.a-d.b)}.`;}
 if(d.form==='?-b=d')return `Begingetal = ${fmt(d.d)} + ${fmt(d.b)} = ${fmt(v)}. Controle: ${fmt(v)} − ${fmt(d.b)} = ${fmt(d.d)}.`;
 if(d.form==='a-?=d')return `Afgehaald = ${fmt(d.a)} − ${fmt(d.d)} = ${fmt(v)}. Controle: ${fmt(d.a)} − ${fmt(v)} = ${fmt(d.d)}.`;
 if(d.form==='rijgen')return `Van ${fmt(d.b)} is het grote stuk al afgehaald. Er moet nog ${fmt(v)} af. Uitkomst: ${fmt(d.a-d.b)}.`;
 if(d.form==='compenseren'){const R=d.b+v;return `${fmt(R)} is ${fmt(v)} meer dan ${fmt(d.b)}. Je haalde ${fmt(v)} te veel af, dus doe je ${fmt(v)} erbij. Uitkomst: ${fmt(d.a-d.b)}.`;}
 if(d.form==='gelijk-verschil'){const s=d.b-v;return `Beide getallen ${fmt(s)} kleiner: ${fmt(d.a-s)} − ${fmt(v)}. Nu hoef je niet te lenen. Uitkomst: ${fmt(d.a-d.b)}.`;}
 if(d.form==='vanaf-rond'){const R=d.a-v;return `${fmt(R)} − ${fmt(d.b)} = ${fmt(R-d.b)}. Het eerste getal is ${fmt(v)} groter dan ${fmt(R)}, dus doe je ${fmt(v)} erbij: ${fmt(d.a-d.b)}.`;}
 const i='ABCD'.indexOf(q.answer.value);
 if(i===d.steps.length)return `Alle stappen kloppen. De uitkomst is ${fmt(d.a-d.b)}.`;
 const s=d.steps[i];
 if(s.op==='−'&&s.x-s.y===s.z)return `Stap ${i+1} is fout: je haalde eerst te veel af, dus moet het verschil er weer bij (+${fmt(s.y)}), niet af. De juiste uitkomst is ${fmt(d.a-d.b)}.`;
 return `Stap ${i+1} is fout: ${fmt(s.x)} ${s.op} ${fmt(s.y)} is ${fmt(s.op==='+'?s.x+s.y:s.x-s.y)}, niet ${fmt(s.z)}. De juiste uitkomst is ${fmt(d.a-d.b)}.`;
}

export const foutpatronen={
 'smaller-from-larger':'Je haalt per plaats het kleine cijfer van het grote af. Let op de volgorde: het onderste cijfer gaat van het bovenste af.',
 'zero-skipped':'Bij lenen over een nul wordt die nul een 9. Sla de nul niet over.',
 'borrow-not-reduced':'Je hebt geleend, maar het buurcijfer niet 1 kleiner gemaakt.',
 'difference-as-sum':'Je hebt opgeteld. Gevraagd is het verschil of wat er overblijft.',
 'wrong-inverse':'Je gebruikt de verkeerde omgekeerde som. Controleer door je antwoord in te vullen.',
 'carry-forgotten':'Bij het optellen ben je het onthouden vergeten.',
 'first-jump-only':'Je gaf alleen de eerste sprong. Het verschil is alle sprongen samen.',
 'last-jump-only':'Je gaf alleen de laatste sprong. Tel ook de eerste sprong mee.',
 'part-already-used':'Dat getal staat al in de som. Gevraagd is het stukje op de puntjes.',
 'full-difference':'Je rekende de hele som uit. Gevraagd is alleen het getal op de puntjes.',
 'rounded-number':'Dat is het ronde getal. Gevraagd is hoeveel je te veel hebt afgehaald.',
 'shift-direction':'Bij gelijk verschil worden beide getallen evenveel kleiner. Je maakte het tweede getal groter.',
 'place-value-mixing':'Let op de plaatswaarde: 20 is twee tientallen, geen 2.',
 'compensation-direction':'Er zit een compenseerfout in: wie te veel afhaalt, moet het verschil er weer bij doen.',
 'error-not-noticed':'Er zit wel een fout in. Reken elke stap zelf na.',
 'notation-thousands-point':'Typ het getal zonder punt of spatie.'
};

// Getalfamilie {aftrekker, verschil, aftrektal}: 52 − 28, 52 − 24, … − 28 = 24 en 28 + … = 52 zijn één familie.
export function familie(q){
 const d=q.data,v=Number(q.answer.value);
 let a=d.a,b=d.b;
 if(d.form==='?-b=d')a=v;else if(d.form==='a-?=d')b=v;
 const diff=a-b;return [Math.min(b,diff),Math.max(b,diff),a];
}
// Vertaling naar de fase-38-kernstructuren. Meervoudig lenen zonder nul heeft daar geen eigen sleutel en valt onder one-borrow.
export function fase38(q){
 const d=q.data;
 if(d.form==='?-b=d')return 'missing-minuend';
 if(d.form==='a-?=d')return 'missing-subtrahend';
 const l=leningen(d.a,d.b);if(!l.length)return 'no-borrow';
 // Lenen door een nul: er wordt geleend bij een plaats waarvan het buurcijfer links 0 is.
 return l.some(k=>cijfer(d.a,k+1)===0)?'zero-chain-borrow':'one-borrow';
}
