// rk.g.007 Optel- en aftrekfeiten onderhouden: splitsingen en inverse relaties tot 20.
// Een goed antwoord bewijst geen automatisering: er wordt geen reactietijd gemeten of geregistreerd.
import {pick} from './gemeenschappelijk.mjs';

export const meta={
 id:'rk.g.007',label:'Optel- en aftrekfeiten onderhouden',prerequisites:['rk.g.001'],
 variants:['feit','splitsen','ontbrekend-plus','ontbrekend-min','inverse','tiental'],
 tiers:{
  1:'Splitsingen tot 10: alleen optellen of splitsen, het onbekende getal staat achteraan; aanvullen tot 10.',
  2:'Optel- en aftrekfeiten tot 10, ook met 0 en met het onbekende getal vooraan.',
  3:'Tot 20 zonder tientaloverschrijding (12 + 5, 17 − 4); aanvullen tot 20.',
  4:'Tot 20 met tientaloverschrijding (8 + 5, 13 − 5); rekenen via het tiental (8 + 5 = 8 + 2 + 3).',
  5:'Gemengd tot 20: overschrijding met het onbekende getal vooraan (… − 8 = 7), inverse in beide richtingen, compenseren (6 + 9 = 6 + 10 − 1).'
 },
 // Inhoudelijke spreiding die nodig is voordat beheersing betrouwbaar kan heten (voorstel, niet in de engine).
 beheersingsVariatie:'Per tier minstens: optellen én aftrekken; onbekende op twee posities; één inverse-opgave; vanaf tier 4 overschrijding in beide bewerkingen. Geen snelheidsclaim.'
};

// Drietal a + b = c volgens de getalstructuur van de tier.
export function drietal(tier,r,soort){
 for(;;){
  let a,b,structure;
  if(tier===1){const c=r(2,10);b=r(1,Math.min(5,c-1));a=c-b;structure=c===10?'make-ten':'within-ten';}
  else if(tier===2){const c=r(4,10),nul=r(0,5)===0;b=nul?pick(r,[0,c]):r(1,c-1);a=c-b;structure=nul?'with-zero':'within-ten';}
  else if(tier===3){const x=r(0,8);a=10+x;b=r(1,9-x);structure=x===0?'ten-plus':'teen-no-bridge';if(r(0,1))[a,b]=[b,a];}
  else if(tier===4){a=r(2,9);b=r(Math.max(2,11-a),9);structure=a===b?'double-bridge':'bridge';}
  else{const k=soort??pick(r,['bridge','bridge','to-twenty','teen-no-bridge']);
   if(k==='bridge'){a=r(3,9);b=r(Math.max(2,11-a),9);}else if(k==='to-twenty'){a=r(11,19);b=20-a;}else{const x=r(1,7);a=10+x;b=r(1,9-x);}
   structure=k;}
  const c=a+b;if(c>20||c<0)continue;
  return {a,b,c,structure,bridge:a<10&&b<10&&c>10};
 }
}
const telfout=v=>[{value:String(v+1),code:'counting-off-by-one'},...(v>0?[{value:String(v-1),code:'counting-off-by-one'}]:[])];
const kolomFout=(c,b)=>Math.abs(c%10-b%10)+10*Math.floor(c/10); // 13 − 5 -> 12

export function make(tier,variant,r){
 const t=drietal(tier,r),{a,b,c}=t,base={presentation:'number',structure:t.structure,arithmetic:{range:c<=10?10:20,bridge:t.bridge},operations:[]};
 // Alleen zichtbare getallen in data/kenmerken; verborgen waarden staan in answer.uitleg (publicQuestion verwijdert answer).
 const out=(prompt,value,patterns,hints,extra)=>{const {shown=[],...rest}=extra;return {...base,prompt,data:{form:rest.form,shown},answer:{kind:'number',value:String(value),...(shown.length?{uitleg:{a,b,c}}:{})},patterns,hints,numbers:shown,...rest};};
 if(variant==='feit'){
  const plus=tier===1||r(0,1)===1;
  if(plus)return out(`${a} + ${b} = …`,c,[...(t.bridge?[{value:String(c-10),code:'ten-forgotten'}]:[]),...telfout(c)],
   ['Begin bij het grootste getal en tel verder.',t.bridge?'Maak eerst een tiental vol. Hoeveel heb je dan nog over?':'Ken je een splitsing die hierbij hoort?','Controleer met de omgekeerde som: uitkomst min het ene getal geeft het andere.'],
   {form:'a+b',shown:[a,b],operations:['add'],strategy:t.bridge?'bridge-ten':'known-fact',missing:'result'});
  return out(`${c} − ${b} = …`,a,[...(t.bridge?[{value:String(kolomFout(c,b)),code:'smaller-from-larger'}]:[]),{value:String(c+b),code:'operation-swap'},...telfout(a)],
   ['Welk getal plus het tweede getal geeft het eerste?',t.bridge?'Haal eerst af tot het tiental. Hoeveel moet je daarna nog afhalen?':'Tel terug, of denk aan de bijpassende plussom.','Controleer: jouw antwoord plus het afgetrokken getal moet het eerste getal geven.'],
   {form:'c-b',shown:[c,b],operations:['subtract'],strategy:t.bridge?'bridge-ten':'inverse-fact',missing:'result'});
 }
 if(variant==='splitsen'){
  if(tier===5){const p1=r(1,Math.max(1,c-2)),p2=r(1,Math.max(1,c-p1-1)),rest=c-p1-p2;if(rest>=1)return {...out(`Splits ${c} in drie delen: ${c} is ${p1}, ${p2} en …`,rest,[{value:String(p1+p2),code:'part-for-whole'},{value:String(c-p1),code:'one-part-forgotten'},...telfout(rest)],
   ['De drie delen samen moeten het hele getal geven.','Tel eerst de twee bekende delen op.','Hoeveel is het verschil tussen het hele getal en die twee delen samen?'],{form:'split3',shown:[c,p1,p2],operations:['add','subtract'],strategy:'part-whole',steps:2,missing:'part'}),data:{c,parts:[p1,p2],form:'split3'},numbers:[c,p1,p2]};}
  return out(`Splits ${c}: ${c} is ${b} en …`,a,[{value:String(c+b),code:'operation-swap'},...telfout(a)],
   ['Een splitsing: twee delen samen vormen het hele getal.',`Hoeveel moet je bij ${b} doen om ${c} te krijgen?`,'Tel verder vanaf het bekende deel tot het hele getal.'],
   {form:'split',shown:[c,b],operations:['add'],strategy:'part-whole',missing:'part'});
 }
 if(variant==='ontbrekend-plus'){
  const first=tier===2?r(0,1)===1:tier===5;
  return out(first?`… + ${b} = ${c}`:`${a} + … = ${c}`,first?a:b,[{value:String(first?b+c:a+c),code:'operation-swap'},...telfout(first?a:b)],
   ['Je weet de uitkomst en één getal. Je zoekt het andere getal.','Tel verder vanaf het bekende getal tot de uitkomst.','Of reken: uitkomst min het bekende getal.'],
   {form:first?'?+b=c':'a+?=c',shown:first?[b,c]:[a,c],operations:['add','inverse'],strategy:'missing-addend',steps:2,missing:first?'first':'second'});
 }
 if(variant==='ontbrekend-min'){
  const minuend=tier===2||tier===3?r(0,1)===1:tier===5;
  if(minuend)return out(`… − ${b} = ${a}`,c,[{value:String(Math.abs(a-b)),code:'wrong-inverse'},...telfout(c)],
   ['Je zoekt het getal waar je mee begint.','Als je er iets afhaalt, blijft er iets over. Wat had je eerst?','Tel het afgetrokken getal en de uitkomst bij elkaar op.'],
   {form:'?-b=a',shown:[b,a],operations:['subtract','inverse'],strategy:'missing-minuend',steps:2,missing:'first'});
  return out(`${c} − … = ${a}`,b,[{value:String(c+a),code:'operation-swap'},...telfout(b)],
   ['Je zoekt hoeveel er is afgehaald.','Hoeveel moet je van het eerste getal afhalen om bij de uitkomst te komen?','Tel verder van de uitkomst tot het eerste getal.'],
   {form:'c-?=a',shown:[c,a],operations:['subtract','inverse'],strategy:'missing-subtrahend',steps:2,missing:'second'});
 }
 if(variant==='inverse'){
  if(tier===5&&r(0,1))return out(`Je weet: ${c} − ${b} = ${a}. Hoeveel is ${a} + ${b}?`,c,[{value:String(Math.abs(a-b)),code:'wrong-inverse'},...telfout(c)],
   ['Gebruik de som die je al weet.','Optellen maakt aftrekken ongedaan.','Bij welk getal begon de minsom?'],{form:'inverse-from-sub',shown:[c,b,a],operations:['add','inverse'],strategy:'use-inverse',missing:'result'});
  return out(`Je weet: ${a} + ${b} = ${c}. Hoeveel is ${c} − ${b}?`,a,[{value:String(c+b),code:'wrong-inverse'},{value:String(b),code:'wrong-part'}],
   ['Gebruik de som die je al weet.','Aftrekken maakt optellen ongedaan.','Welk deel blijft over als je het andere deel weghaalt?'],{form:'inverse-from-add',shown:[a,b,c],operations:['subtract','inverse'],strategy:'use-inverse',missing:'result'});
 }
 // tiental: aanvullen tot 10/20, via het tiental, compenseren
 if(tier<=2){const x=r(1,9),form=tier===1?'x+?=10':pick(r,['?+x=10','10-?=x']);
  const prompt=form==='x+?=10'?`${x} + … = 10`:form==='?+x=10'?`… + ${x} = 10`:`10 − … = ${x}`;
  return {...out(prompt,10-x,[{value:String(10+x),code:'operation-swap'},...telfout(10-x)],['Denk aan de splitsingen van 10.',`Hoeveel moet je bij ${x} doen om 10 te krijgen?`,'Tel verder tot 10.'],{form,operations:['add'],strategy:'complement-ten',missing:'part'}),data:{x,target:10,form},numbers:[x,10],structure:'complement-10',arithmetic:{range:20,bridge:false}};}
 if(tier===3){const x=r(11,19),form=pick(r,['x+?=20','20-?=x']),prompt=form==='x+?=20'?`${x} + … = 20`:`20 − … = ${x}`;
  return {...out(prompt,20-x,[{value:String(20+x),code:'operation-swap'},{value:String(10-x%10+10),code:'decade-confusion'},...telfout(20-x)],['Hoeveel moet je bij de eenheden doen om tot 10 te komen?','Kijk naar de eenheden. Hoeveel is het van die eenheden tot 10?','Tel verder tot 20.'],{form,operations:['add'],strategy:'complement-twenty',missing:'part'}),data:{x,target:20,form},numbers:[x,20],structure:'complement-20',arithmetic:{range:20,bridge:false}};}
 if(tier===4){
  const t4=drietal(4,r);const plus=r(0,1)===1;
  if(plus){const fill=10-t4.a,rest=t4.b-fill;return {...out(`${t4.a} + ${t4.b} = ${t4.a} + ${fill} + …`,rest,[{value:String(t4.b),code:'whole-number-not-split'},{value:String(fill),code:'first-part-repeated'},{value:String(t4.a+t4.b),code:'full-result'},...telfout(rest)],['Eerst maak je het tiental vol.',`Je hebt ${t4.b} gesplitst. Welk stuk is er nog over?`,'De twee stukken samen zijn het getal dat je optelt.'],{form:'bridge-add',operations:['add'],strategy:'bridge-ten',steps:2,missing:'part'}),data:{a:t4.a,b:t4.b,fill,form:'bridge-add'},numbers:[t4.a,t4.b,fill],structure:'bridge-add',arithmetic:{range:20,bridge:true}};}
  const C=t4.a+t4.b,B=t4.b,down=C-10,rest=B-down;
  return {...out(`${C} − ${B} = ${C} − ${down} − …`,rest,[{value:String(B),code:'whole-number-not-split'},{value:String(down),code:'first-part-repeated'},{value:String(C-B),code:'full-result'},...telfout(rest)],['Eerst haal je af tot 10.',`Je hebt ${B} gesplitst. Welk stuk moet je nog afhalen?`,'De twee stukken samen zijn het getal dat je afhaalt.'],{form:'bridge-sub',operations:['subtract'],strategy:'bridge-ten',steps:2,missing:'part'}),data:{c:C,b:B,down,form:'bridge-sub'},numbers:[C,B,down],structure:'bridge-sub',arithmetic:{range:20,bridge:true}};
 }
 // tier 5: compenseren met 9 of 8
 const n=pick(r,[8,9]),plus=r(0,1)===1;
 if(plus){const x=r(3,9);return {...out(`${x} + ${n} = ${x} + 10 − …`,10-n,[{value:String(n),code:'whole-number-not-split'},{value:String(x+n),code:'full-result'}],['Je telt 10 op in plaats van '+n+'.','Dat is te veel. Hoeveel te veel?','Haal dat stukje er weer af.'],{form:'compensate-add',operations:['add','subtract'],strategy:'compensate',steps:2,missing:'part'}),data:{x,n,form:'compensate-add'},numbers:[x,n],structure:'compensate',arithmetic:{range:20,bridge:x+n>10}};}
 const x=r(n+1,19);return {...out(`${x} − ${n} = ${x} − 10 + …`,10-n,[{value:String(n),code:'whole-number-not-split'},{value:String(x-n),code:'full-result'}],['Je haalt 10 af in plaats van '+n+'.','Dan heb je te veel afgehaald. Hoeveel te veel?','Doe dat stukje er weer bij.'],{form:'compensate-sub',operations:['subtract','add'],strategy:'compensate',steps:2,missing:'part'}),data:{x,n,form:'compensate-sub'},numbers:[x,n],structure:'compensate',arithmetic:{range:20,bridge:x>10&&x-n<10}};
}

export function explain(q){
 const d={...q.data,...(q.answer.uitleg||{})},v=q.answer.value;
 switch(d.form){
  case 'a+b':return `${d.a} + ${d.b} = ${d.c}. Controle: ${d.c} − ${d.b} = ${d.a}.`+(q.features.difficulty.arithmetic.bridge?` Via het tiental: ${d.a} + ${10-d.a} = 10, en dan nog ${d.b-(10-d.a)} erbij.`:'');
  case 'c-b':return `${d.c} − ${d.b} = ${d.a}, want ${d.a} + ${d.b} = ${d.c}.`;
  case 'split':return `${d.c} is ${d.b} en ${d.a}, want ${d.b} + ${d.a} = ${d.c}.`;
  case 'split3':return `${d.parts[0]} + ${d.parts[1]} = ${d.parts[0]+d.parts[1]}. Van ${d.parts[0]+d.parts[1]} tot ${d.c} is ${v}.`;
  case '?+b=c':case 'a+?=c':return `${d.a} + ${d.b} = ${d.c}. Het ontbrekende getal is ${v}. Controle: ${d.c} − ${d.form==='?+b=c'?d.b:d.a} = ${v}.`;
  case '?-b=a':return `${d.c} − ${d.b} = ${d.a}. Je begon met ${v}, want ${d.a} + ${d.b} = ${v}.`;
  case 'c-?=a':return `${d.c} − ${d.b} = ${d.a}. Er is ${v} afgehaald, want ${d.a} + ${v} = ${d.c}.`;
  case 'inverse-from-add':return `${d.a} + ${d.b} = ${d.c} hoort bij ${d.c} − ${d.b} = ${d.a}. Het antwoord is ${v}.`;
  case 'inverse-from-sub':return `${d.c} − ${d.b} = ${d.a} hoort bij ${d.a} + ${d.b} = ${d.c}. Het antwoord is ${v}.`;
  case 'bridge-add':return `${d.b} splits je in ${d.fill} en ${v}: ${d.a} + ${d.fill} = 10, 10 + ${v} = ${d.a+d.b}.`;
  case 'bridge-sub':return `${d.b} splits je in ${d.down} en ${v}: ${d.c} − ${d.down} = 10, 10 − ${v} = ${d.c-d.b}.`;
  case 'compensate-add':return `10 is ${v} meer dan ${d.n}. Dus ${d.x} + ${d.n} = ${d.x} + 10 − ${v} = ${d.x+d.n}.`;
  case 'compensate-sub':return `10 is ${v} meer dan ${d.n}. Je haalde ${v} te veel af, dus doe je ${v} erbij: ${d.x} − ${d.n} = ${d.x-d.n}.`;
  default:return `${d.target===10?'10':'20'} is ${d.x} en ${v}.`;
 }
}

export const foutpatronen={
 'counting-off-by-one':'Misschien tel je het begingetal mee. Begin te tellen bij het getal ná het begingetal.',
 'ten-forgotten':'Je bent het tiental vergeten. De uitkomst is groter dan 10.',
 'smaller-from-larger':'Je haalt het kleine cijfer van het grote af. Bij aftrekken over het tiental gaat dat niet: haal eerst af tot 10.',
 'operation-swap':'Je hebt opgeteld in plaats van het ontbrekende getal gezocht. Controleer je antwoord door het in te vullen.',
 'wrong-inverse':'Je gebruikt de verkeerde omgekeerde som. Bij een minsom zoek je het begingetal met optellen.',
 'wrong-part':'Dat is het deel dat je weghaalt. Welk deel blijft er over?',
 'part-for-whole':'Je telde de twee bekende delen op. Zoek het deel dat nog ontbreekt.',
 'one-part-forgotten':'Je bent één van de bekende delen vergeten.',
 'decade-confusion':'Kijk naar het hele getal, niet alleen naar de eenheden. Van 1x tot 20 is minder dan 10.',
 'whole-number-not-split':'Je hebt het hele getal genomen. Splits het: één stuk tot het tiental, en de rest.',
 'first-part-repeated':'Dat stuk heb je al gebruikt om tot 10 te komen. Welk stuk is er nog over?',
 'full-result':'Je hebt de hele som uitgerekend. Gevraagd is alleen het stukje dat op de puntjes hoort.',
 'notation-thousands-point':'Typ het getal zonder punt of spatie.'
};

// Getalfamilie {deel, deel, geheel}: onafhankelijk van volgorde en van de plaats van de onbekende.
export function familie(q){
 const d={...q.data,...(q.answer.uitleg||{})},v=Number(q.answer.value);
 const fam=(p,s,w)=>[Math.min(p,s),Math.max(p,s),w];
 switch(d.form){
  case 'split3':return [...[...d.parts,v].sort((x,y)=>x-y),d.c];
  case 'x+?=10':case '?+x=10':case '10-?=x':case 'x+?=20':case '20-?=x':return fam(d.x,d.target-d.x,d.target);
  case 'bridge-add':return fam(d.a,d.b,d.a+d.b);
  case 'bridge-sub':return fam(d.c-d.b,d.b,d.c);
  case 'compensate-add':return fam(d.x,d.n,d.x+d.n);
  case 'compensate-sub':return fam(d.x-d.n,d.n,d.x);
  default:return fam(d.a,d.b,d.c);
 }
}
// Vertaling naar de kernstructuren uit het (nog niet goedgekeurde) fase-38-voorstel; null = geen zuivere vertaling.
export function fase38(q){
 return {'a+b':'sum','inverse-from-sub':'sum','c-b':'difference','inverse-from-add':'difference','split':'missing-addend','?+b=c':'missing-addend','a+?=c':'missing-addend',
  'x+?=10':'missing-addend','?+x=10':'missing-addend','x+?=20':'missing-addend','?-b=a':'missing-minuend','c-?=a':'missing-subtrahend','10-?=x':'missing-subtrahend','20-?=x':'missing-subtrahend'}[q.data.form]??null;
}
