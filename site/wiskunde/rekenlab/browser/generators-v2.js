// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {tableBands} from './skills.js';
import {rational,add,sub,text,compare} from './rational.js';
const registry=new Map();
export function register(id,make){if(registry.has(id))throw Error('Generator bestaat al');registry.set(id,make);}
const pick=(r,items)=>items[r(0,items.length-1)];
const number=(prompt,value,hint,extra={})=>({prompt,presentation:'number',answer:{kind:'number',value:String(value)},hint,...extra});
const fraction=(prompt,value,hint,extra={})=>({prompt,presentation:'fraction',answer:{kind:'fraction',value:text(value)},hint,...extra});
const features=(structure,content,operations,strategy,steps=1,extra={})=>({coverageKey:structure,contentKey:JSON.stringify(content),operations,strategy,steps,conceptualComplexity:structure,contextComplexity:0,...extra});
const band=a=>[1,2,5,10].includes(a)?'anchors':[3,4].includes(a)?'three-four':[6,8].includes(a)?'six-eight':[7,9].includes(a)?'seven-nine':'extended';
function denominatorRelation(a,b){const gcd=(x,y)=>y?gcd(y,x%y):x;return a===b?'same':a%b===0||b%a===0?'multiple':gcd(a,b)===1?'coprime':'shared-factor';}
function fracParts(value){return value.split('/').map(Number);}
export function makeQuestion(skill,tier,variant,r,options){const make=registry.get(skill.module);if(!make)throw Error('Generator ontbreekt');return make(skill.id,tier,variant,r,options);}

register('A',(id,t,v,r,{focusTable})=>{
 const tables=tableBands[t-1];let a=focusTable??pick(r,tables);
 if(id==='a.order'||id==='a.context'&&t>=3)a=Math.max(2,a);
 const b=r(t===5?12:id==='a.order'||id==='a.context'&&t>=3?2:1,t===5?25:10),p=a*b;
 const hint='Gebruik een bekend tafelverband. Splits zo nodig in makkelijke groepjes.';
 const base={data:{a,b},features:features(band(a),[a,b].sort((x,y)=>x-y),['multiply'],t===5?'split-and-scale':'table-relation',1,{tables,table:a,tableBand:band(a),partner:b,maxFactor:Math.max(a,b),numberRange:[Math.min(a,b),Math.max(a,b)],focusTable:focusTable??null}),patterns:[]};
 if(id==='a.mul')return {...base,features:{...base.features,contextComplexity:v==='direct'?0:1,steps:t===5?2:1},...number(v==='direct'?`${a} × ${b} = ?`:pick(r,[`Er liggen ${a} doosjes met elk ${b} potloden. Hoeveel potloden zijn dat?`,`Een bakker legt op elk van ${a} dienbladen ${b} broodjes. Hoeveel broodjes zijn dat?`,`Een zaal heeft ${a} rijen van ${b} stoelen. Hoeveel stoelen zijn dat?`]),p,hint),patterns:[{value:String(a+b),code:'multiply-add'},{value:String(p+a),code:'table-neighbour'},{value:String(p-a),code:'table-neighbour'}]};
 if(id==='a.divide'||id==='a.missing'){
  const split=t>=3&&r(0,1)===1,quotient=split?(t===5&&b%10===0?b-1:b)+10*r(1,t-1):t===5?b*10:b,product=a*quotient;
  const structure=split?'split-dividend':t===5?'scale-inverse':'inverse-table';
  const f=features(structure,[a,product],['divide'],structure,split||t===5?2:1,{numberRange:[a,product],table:a});
  if(id==='a.divide')return {features:f,data:{a,b:quotient,product},...number(v==='direct'?`${product} : ${a} = ? (exact delen)`:`Verdeel ${product} fiches gelijk over ${a} bakjes. Hoeveel fiches per bakje?`,quotient,'Splits het deeltal zo nodig in twee veelvouden van de deler.'),patterns:[{value:String(product*a),code:'operation-confusion'}]};
  return {features:f,data:{a,b:quotient,product},...number(v==='left'?`? × ${a} = ${product}`:`${a} × ? = ${product}`,quotient,'Gebruik het zichtbare product en de bekende factor. Deel om de ontbrekende factor te vinden.'),patterns:[{value:String(product+a),code:'inverse-addition'},{value:String(product*a),code:'operation-confusion'}]};
 }
 if(id==='a.remainder'){
  const divisor=Math.max(2,a),quotient=r(1,t*4+2),remainder=r(0,divisor-1),n=divisor*quotient+remainder;
  const task=t<3||v==='direct'?'quotient-remainder':pick(r,['containers','leftovers']);
  const vehicle=divisor<=4?'auto':divisor<=8?'busje':'bus';
  const f=features(task,[n,divisor,task],['divide'],task==='containers'?'interpret-ceiling':'quotient-and-remainder',task==='containers'?2:1,{numberRange:[divisor,n],contextComplexity:task==='quotient-remainder'?0:1});
  if(task==='quotient-remainder')return {features:f,data:{n,divisor,task},prompt:`${n} : ${divisor} = ? Schrijf: geheel getal rest getal.`,presentation:'remainder',answer:{kind:'remainder',quotient,remainder,divisor},hint:'Deeltal = deler × volle groepjes + rest. De rest mag nul zijn en is kleiner dan de deler.'};
  return {features:f,data:{n,divisor,task},...number(task==='containers'?`Er gaan ${n} mensen mee. In één ${vehicle} passen ${divisor} mensen. Hoeveel voertuigen zijn minimaal nodig?`:`Verpak ${n} kaarten in volle pakjes van ${divisor}. Hoeveel kaarten blijven los over?`,task==='containers'?quotient+(remainder>0?1:0):remainder,'Bepaal eerst volle groepjes en rest. Lees of je de rest, of ook een extra groep nodig hebt.'),patterns:task==='containers'&&remainder===0?[]:[{value:String(task==='containers'?quotient:quotient+1),code:'remainder-meaning'}]};
 }
 if(id==='a.context'){
  const extra=r(1,8),unused=r(2,9),multi=t>=4,task=multi?(v==='multiply'?'remaining-total':'divide-after-removal'):(v==='multiply'?'total':'per-group');
  const total=p+(task==='divide-after-removal'?extra:0),value=task==='remaining-total'?p-extra:task==='divide-after-removal'?b:v==='multiply'?p:b;
  // Zorg dat er na het weggeven iets overblijft.
  const removed=task==='remaining-total'?Math.min(extra,p-1):extra,answer=task==='remaining-total'?p-removed:value;
  let prompt=task==='remaining-total'?`Er zijn ${a} dozen met elk ${b} boeken. Er worden ${removed} boeken uitgedeeld. Hoeveel boeken blijven over?`:task==='divide-after-removal'?`Van ${total} kaartjes worden er eerst ${extra} apart gelegd. Verdeel de rest gelijk over ${a} kinderen. Hoeveel krijgt ieder?`:v==='multiply'?`${a} kinderen krijgen elk ${b} stickers. Hoeveel stickers zijn nodig?`:`Verdeel ${p} stickers gelijk over ${a} kinderen. Hoeveel krijgt ieder?`;
  if(t===3||t===5)prompt+=` Op de tafel liggen ook ${unused} lege enveloppen.`;
  return {features:features(task,[a,b,...(multi?[removed]:[]),task],task==='remaining-total'?['multiply','subtract']:task==='divide-after-removal'?['subtract','divide']:[v==='multiply'?'multiply':'divide'],task,multi?2:1,{contextComplexity:t>=3?2:1,numberRange:[a,total]}),data:{a,b,extra:removed,total,unused,task},...number(prompt,answer,'Bepaal wat je zoekt. Gebruik alleen de gegevens die daarvoor nodig zijn.')};
 }
 const c0=r(2,5*t),e=r(1,3),k=r(2,5),c=t===3||t===5?a*k:c0;
 let expression,value,wrong,ops;
 if(t===1){expression=v==='product-first'?`${c} + ${a} × ${Math.max(2,b)}`:`(${c} + ${a}) × ${Math.max(2,b)}`;value=v==='product-first'?c+a*Math.max(2,b):(c+a)*Math.max(2,b);wrong=v==='product-first'?(c+a)*Math.max(2,b):c+a*Math.max(2,b);ops=['add','multiply'];}
 else if(t===2){const start=a*Math.max(2,b)+c;expression=v==='product-first'?`${start} − ${a} × ${Math.max(2,b)}`:`(${a+c} − ${a}) × ${Math.max(2,b)}`;value=v==='product-first'?start-a*Math.max(2,b):c*Math.max(2,b);wrong=v==='product-first'?(start-a)*Math.max(2,b):a+c-a*Math.max(2,b);ops=['subtract','multiply'];}
 else if(t===3){expression=v==='product-first'?`${c} + ${p} : ${a}`:`(${c} + ${p}) : ${a}`;value=v==='product-first'?c+b:k+b;wrong=v==='product-first'?k+b:c+b;ops=['add','divide'];}
 else if(t===4){expression=v==='product-first'?`${c} + ${a} × ${Math.max(2,b)} − ${e}`:`(${c} + ${a}) × ${Math.max(2,b)} − ${e}`;value=v==='product-first'?c+a*Math.max(2,b)-e:(c+a)*Math.max(2,b)-e;wrong=v==='product-first'?(c+a)*Math.max(2,b)-e:c+a*Math.max(2,b)-e;ops=['add','multiply','subtract'];}
 else{const bb=Math.max(2,b);expression=v==='product-first'?`(${a} × ${bb} + ${c}) : ${a} − ${e}`:`(${c} + ${a}) × ${bb} : ${a} − ${e}`;value=v==='product-first'?bb+k-e:(k+1)*bb-e;wrong=v==='product-first'?(k+1)*bb-e:bb+k-e;ops=['multiply','add','divide','subtract'];}
 return {features:features(t+':'+v,[expression],ops,'order-of-operations',ops.length,{numberRange:[a,Math.max(p,c)]}),data:{expression,a,b,c},...number(expression+' = ?',value,'Eerst haakjes; daarna maal en delen van links naar rechts; daarna plus en min.'),patterns:wrong!==value?[{value:String(wrong),code:'order-confusion'}]:[]};
});

function simplifyHigher(tier, variant, r) {
 const d = r(7, 19);
 const n = r(2, d - 1);
 const reduced = rational(variant === 'improper' ? n + d * r(1, 2) : n, d);
 const rn = Number(reduced.n), rd = Number(reduced.d);
 const factor = pick(r, tier === 5 ? [12, 18, 28, 45, 63, 70] : [4, 9, 14, 15, 21]);
 const n0 = rn * factor, d0 = rd * factor;
 const original = `${n0}/${d0}`;
 const instruction = 'Schrijf de volledig vereenvoudigde breuk als teller/noemer.';
 const divide = 'Deel teller en noemer door hetzelfde hele getal. Controleer daarna of je nog verder kunt delen.';
 const final = `${original} = ${text(reduced)}. Deel teller en noemer door ${factor}.`;
 const result = { kind: 'fraction', value: text(reduced), simplified: true, explanation: final, hints: [divide] };
 const data = {n: n0, d: d0};
 if (tier === 3) {
  return {
   ...fraction(`Vereenvoudig ${original} zo ver mogelijk.`, reduced, divide, { answer: result }),
   data, features: features(factor === 4 || factor === 9 ? 'repeated-prime' : 'different-primes', [n0, d0], ['divide'], 'common-factor', 2)
  };
 }

 const remainingFactors = tier === 5 ? [4, 6, 9, 10, 14, 15, 21] : [2, 3, 5, 7];
 const remaining = pick(r, [1, ...remainingFactors.filter(divisor => factor % divisor === 0)]);
 const proposal = `${rn * remaining}/${rd * remaining}`;
 const otherNumerator = (rn + 1) % rd === 0 ? rn + 2 : rn + 1;
 const wrong = text(variant === 'improper' ? rational(otherNumerator, rd) : rational(rn, rd + 1));
 const options = r(0, 1) === 0 ? [proposal, wrong] : [wrong, proposal];
 const equivalent = 'Vergelijk de breuken. Bij een gelijkwaardige breuk zijn teller en noemer door hetzelfde getal gedeeld.';
 const divisor = 'Zoek het grootste hele getal waardoor je de teller en noemer van het voorstel allebei kunt delen. Vul 1 in als de breuk al zo eenvoudig mogelijk is.';
 const fields = [
  ...(tier === 5 ? [{id: 'voorstel', label: 'Welke breuk heeft dezelfde waarde als ' + original + '?', kind: 'keuze', options}] : []),
  {id: 'deler', label: tier === 5 ? 'Grootste gemeenschappelijke deler van jouw keuze' : 'Grootste gemeenschappelijke deler van ' + proposal, kind: 'getal'},
  {id: 'breuk', label: 'Volledig vereenvoudigde breuk (teller/noemer)', kind: 'tekst', notation: 'fraction'}
 ];
 const parts = [
  ...(tier === 5 ? [{id: 'voorstel', kind: 'choice', value: proposal, feedback: equivalent}] : []),
  {id: 'deler', kind: 'number', notation: 'integer', value: String(remaining), feedback: divisor},
  {id: 'breuk', kind: 'fraction', value: result.value, simplified: true, feedback: divide}
 ];
 const structure = tier === 4 ? 'verify-simplification' : 'compare-and-verify';
 return {
  prompt: tier === 4 ? `Iemand schrijft ${original} als ${proposal}. Controleer of die breuk nog verder kan worden vereenvoudigd.`
   : `Twee leerlingen vereenvoudigen ${original}. Kies het voorstel met dezelfde waarde en controleer of je nog verder kunt vereenvoudigen.`,
  instruction: 'Vul 1 in bij de deler als de breuk al zo eenvoudig mogelijk is. ' + instruction,
  presentation: 'structured-fields',
  data: {...data, fields},
  answer: {
   kind: 'fields', parts, hints: tier === 4 ? [divisor, divide] : [equivalent, divisor, divide],
   explanation: `${proposal} heeft dezelfde waarde. De grootste gemeenschappelijke deler van dat voorstel is ${remaining}. ${final}`
  },
  features: features(structure + (remaining === 1 ? ':complete' : ':reducible'), [original, proposal, ...(tier === 5 ? [wrong] : [])], ['divide', 'compare'], structure, fields.length)
 };
}

register('B',(id,t,v,r,{herzien}={})=>{
 const denominators=t===1?[2,3,4]:t===2?[2,3,4,5,6]:[3,4,5,6,8,9,10,12,15];
 const d=pick(r,denominators),n=r(1,d-1),k=r(2,t+2),hint='Houd de grootte van de delen in gedachten. Verander teller en noemer samen als je gelijknamig maakt.';
 const common={features:features('proper',[n,d],['fraction'],'fraction-meaning'),data:{n,d}};
 if(id==='b.recognize'){
  const nn=t>=4?n+d*r(0,t===5?2:1):n,type=nn>d?'improper':nn===1?'unit':'nonunit';
  return {features:features(type,[nn,d],['fraction'],'count-equal-parts',1,{denominator:d,representations:v}),data:{n:nn,d,units:Math.ceil(nn/d)},...fraction('Welk deel is gekleurd? Eén geheel bestaat uit '+d+' gelijke delen. Schrijf een breuk.',rational(nn,d),'Tel de gekleurde delen. De noemer is het aantal delen per geheel.',{presentation:v})};
 }
 const reduced=rational(n,d),rn=Number(reduced.n),rd=Number(reduced.d),f=`${rn}/${rd}`;
 if(id==='b.equivalent'){
  const target=rd*k,task=v==='expand'?'expand':v==='missing'?'missing-numerator':'missing-denominator';
  const sourceFactor=t>=4?k+1:1,shown=`${rn*sourceFactor}/${rd*sourceFactor}`;
  const base={features:features(task,[rn*sourceFactor,rd*sourceFactor,target],['multiply','divide'],t>=4?'reduce-then-expand':'same-scale-factor',t>=4?2:1),data:{n:rn,d:rd,k,target,task,source:shown}};
  if(v==='expand')return {...base,...fraction(`Schrijf een gelijkwaardige breuk voor ${shown} met noemer ${target}.`,reduced,hint,{answer:{kind:'fraction',value:f,denominator:target}})};
  return {...base,...number(v==='missing'?`${shown} = ?/${target}. Welke teller ontbreekt?`:`${shown} = ${rn*k}/?. Welke noemer ontbreekt?`,v==='missing'?rn*k:target,hint)};
 }
 if(id==='b.simplify'){
  if(herzien&&t>=3)return simplifyHigher(t,v,r);
  const nn=v==='improper'&&t>=3?rn+rd:rn,factor=t<3?pick(r,t===1?[2]:[2,3,5]):pick(r,[2,3,5,4,6,8,9,12]);
  const composite=[4,6,8,9,12].includes(factor),rawN=nn*factor,rawD=rd*factor;
  return {features:features(composite?'composite-factor':'prime-factor',[rawN,rawD],['divide'],'common-factor',composite?2:1),data:{n:rawN,d:rawD},...fraction(`Vereenvoudig ${rawN}/${rawD} zo ver mogelijk. Schrijf als teller/noemer.`,rational(nn,rd),'Blijf teller en noemer door een gemeenschappelijke deler delen totdat die er niet meer is.',{answer:{kind:'fraction',value:text(rational(nn,rd)),simplified:true}})};
 }
 if(id==='b.compare'){
  let n1=n,d1=d,n2=r(1,d-1),d2=d,method=v;
  if(v==='different'){d2=pick(r,denominators.filter(x=>x!==d));n2=r(1,d2-1);}
  if(v==='same-numerator'){n2=n1;d2=pick(r,denominators.filter(x=>x!==d));}
  if(v==='benchmark'){n2=t>=4?1:1;d2=t>=4?1:2;}
  if(t>=4&&r(0,1)){n1+=d1;if(v==='same-numerator')n2=n1;else if(v!=='benchmark')n2+=d2;}
  const left=rational(n1,d1),right=rational(n2,d2),cmp=compare(left,right),value=cmp<0?'<':cmp>0?'>':'=';
  const patterns=v==='same-numerator'&&d1!==d2?[{value:d1>d2?'>':'<',code:'denominator-order'}]:[];
  return {features:features(method,[text(left),text(right)].sort(),['compare'],'compare-fractions'),data:{n:n1,d:d1,n2,d2},prompt:`Vul <, = of > in: ${n1}/${d1} … ${n2}/${d2}`,presentation:'text',answer:{kind:'choice',value},hint:'Kies een passend verband: gelijke teller/noemer, 1/2, 1 of gelijknamig maken.',patterns};
 }
 if(id==='b.order'){
  const method=t===1?'same-denominator':t===2?pick(r,['same-denominator','same-numerator']):pick(r,['same-denominator','same-numerator','benchmark','unlike']);let values,raw;
  if(method==='same-denominator'){const den=d;raw=(den<4?[0,1,den]:[1,den-1,t>=4?den+1:2]).map(n=>`${n}/${den}`);values=raw.map(x=>{const [n,d]=fracParts(x);return rational(n,d);});}
  else if(method==='same-numerator'){const num=t>=4?r(4,8):r(1,t>=3?3:2);raw=(t>=4?[num-2,num-1,num+1]:[num+1,num+2,num+3]).map(d=>`${num}/${d}`);values=raw.map(x=>{const [n,d]=fracParts(x);return rational(n,d);});}
  else if(method==='benchmark')values=[rational(1,3),rational(3,4),rational(t>=4?5:1,t>=4?4:1)];
  else{const k=r(0,3);values=[rational(k+1,3*k+5),rational(k+3,2*k+7),rational(t>=4?k+6:k+4,k+5)];}
  values.sort(compare);const shown=raw?[raw[1],raw[2],raw[0]]:[text(values[1]),text(values[2]),text(values[0])],ordered=v==='ascending'?values:[...values].reverse();
  return {features:features(method,values.map(text),['compare','order'],'fraction-order',2),data:{shown},prompt:`Zet ${shown.join(' ; ')} van ${v==='ascending'?'klein naar groot':'groot naar klein'}. Scheid met een puntkomma.`,presentation:'text',answer:{kind:'sequence',values:ordered.map(text)},hint:'Vergelijk met 1/2 en 1, of maak de noemers gelijk.'};
 }
 if(id==='b.add'||id==='b.subtract'){
  let d1=d,d2=v==='same'?d:t<3?d*r(2,3):pick(r,denominators.filter(x=>x!==d));
  let n1=r(1,d1-1)+(t>=4?r(0,1)*d1:0),n2=r(1,d2-1),x=rational(n1,d1),y=rational(n2,d2),left=`${n1}/${d1}`,right=`${n2}/${d2}`;
  if(id==='b.subtract'&&compare(x,y)<0){[x,y]=[y,x];[left,right]=[right,left];}
  if(id==='b.add'&&r(0,1)){[x,y]=[y,x];[left,right]=[right,left];}
  const relation=denominatorRelation(fracParts(left)[1],fracParts(right)[1]),value=id==='b.add'?add(x,y):sub(x,y);
  const [an,ad]=fracParts(left),[bn,bd]=fracParts(right),g=(a,b)=>b?g(b,a%b):a,lcm=ad*bd/g(ad,bd);
  const wrongCommon=`${id==='b.add'?an+bn:an-bn}/${lcm}`,patterns=[{value:wrongCommon,code:'common-denominator'}];
  if(id==='b.add')patterns.push({value:`${an+bn}/${ad+bd}`,code:'numerator-denominator-add'});
  return {features:features(relation,id==='b.add'?[text(x),text(y)].sort():[text(x),text(y)],[id==='b.add'?'add':'subtract'],'common-denominator',relation==='same'?1:3,{unlikeDenominators:relation!=='same'}),data:{left,right},...fraction(`${left} ${id==='b.add'?'+':'−'} ${right} = ?`,value,hint),patterns};
 }
 const nn=t===1?1:t>=5&&v==='direct'?n+d:n,amount=d*r(2,t*5),value=nn*(amount/d),people=v==='context';
 const task=nn>d?'scale-factor':nn===1?'unit':'nonunit';
 return {features:features(task,[nn,d,amount],['divide','multiply'],'divide-then-multiply',nn===1?1:2,{contextComplexity:people?1:0}),data:{n:nn,d,amount},...number(people?pick(r,[`Van ${amount} leerlingen komt ${nn}/${d} op de fiets. Hoeveel leerlingen zijn dat?`,`Van ${amount} appels wordt ${nn}/${d} gebruikt. Hoeveel appels zijn dat?`]):`Bereken ${nn}/${d} van ${amount} gram.`,value,'Deel eerst door de noemer en vermenigvuldig daarna met de teller.'),patterns:nn!==1?[{value:String(amount/d),code:'quantity-divide-only'}]:[]};
});

register('C',(id,t,v,r)=>{
 const offset=r(0,3),step=t>=4?pick(r,[1,2,.5]):1;
 const xs=t>=5?pick(r,[[-2,-.5,1,3],[-3,-1,1.5,4],[-1.5,0,2,4.5],[-2,.5,3,5]]):t>=4?[offset,offset+1,offset+3,offset+6]:Array.from({length:4},(_,i)=>offset+i*step);
 const formulaTask=id==='c.formula'||id==='c.graph';
 const signed=t>=3&&(formulaTask?t>=4&&v==='verband':r(0,1)),decimal=t===5&&(formulaTask||r(0,1)),m=(signed?-1:1)*(decimal?.5:r(1,Math.min(t+1,4)));
 const b=t===1?0:t===2?r(1,6):(formulaTask?(v==='verband'?-1:1):(r(0,1)?-1:1))*r(1,8),ys=xs.map(x=>m*x+b),points=xs.map((x,i)=>({x,y:ys[i]}));
 const bounds={xMin:t<3?0:Math.min(0,...xs)-1,xMax:Math.max(...xs)+1,yMin:t<3?0:Math.min(0,...ys)-2,yMax:Math.max(0,...ys)+2};
 const linearType=decimal?(m<0?'negative-half-coefficient':'positive-half-coefficient'):m<0?'decreasing':b===0?'proportional':b<0?'negative-intercept':'positive-intercept';
 const base={features:features(linearType,[m,b,xs],b===0?['multiply']:['multiply','add'],'substitute-linear-rule',t===1?1:2,{slope:m,intercept:b,negative:m<0,numberRange:[Math.min(...xs,...ys),Math.max(...xs,...ys)]}),data:{xs,ys,bounds},hint:'Lees aswaarden en stapgrootte. Vul bij een formule de gevraagde x-waarde in.'};
 if(id==='c.read'){
  const values=t>=5?Array.from({length:4},()=>r(1,30)):ys.map(y=>y+Math.abs(Math.min(...ys))+2),i=r(0,2),task=t===1?'value':t===2?'difference':pick(r,['value','difference','max-x','min-x']);
  const extremeIndex=values.indexOf(task==='min-x'?Math.min(...values):Math.max(...values)),value=task==='value'?values[i]:task==='difference'?values[i+1]-values[i]:xs[extremeIndex];
  const prompt=task==='value'?`Lees de tabel. Wat is y bij x = ${xs[i]}?`:task==='difference'?`Hoeveel verandert y van x = ${xs[i]} naar x = ${xs[i+1]}? Schrijf het verschil met teken.`:`Bij welke x-waarde is y het ${task==='min-x'?'kleinst':'grootst'}? Schrijf de eerste x-waarde als er meer zijn.`;
  return {...base,features:features(task.endsWith('-x')?'extreme':task,[xs,values],['read','compare'],'read-given-data',task==='value'?1:2,{contextComplexity:v==='context'?1:0}),data:{xs,ys:values,bounds,index:i,task},...number((v==='context'?'Bij een meting zijn waarden voor x en y genoteerd. ':'')+prompt,value,'Gebruik alleen de gegeven tabelwaarden. Je hoeft geen regel buiten de tabel te voorspellen.',{presentation:'table-read'})};
 }
 if(id==='c.fill'){
  const missing=v==='next'?3:1,structure=m<0?'decreasing':t>=4?'unequal-x':'increasing';
  return {...base,features:{...base.features,coverageKey:structure,operations:t>=4?['subtract','divide','add']:['subtract','add'],strategy:'infer-linear-rule',steps:t>=4?3:2},data:{...base.data,ys:ys.map((y,i)=>i===missing?null:y),missing},prompt:'Het verband is lineair: bij een gelijke stap in x verandert y steeds evenveel. Vul de lege waarde in.',presentation:'table-fill',answer:{kind:'number',value:String(ys[missing])}};
 }
 if(id==='c.point'){
  const negative=t>=3&&r(0,1)===1,half=t>=5?.5:0,xx=r(1,t+2)+half,yy=r(1,t+3)+half;
  const wanted=[{x:negative?-xx:xx,y:r(0,1)&&t>=3?-yy:yy}];if(v==='two')wanted.push({x:wanted[0].x+2,y:wanted[0].y+1});
  const allX=wanted.map(p=>p.x),allY=wanted.map(p=>p.y),domain=(wanted[0].x<0?'negative-x':'positive-x')+':'+(wanted[0].y<0?'negative-y':'positive-y');
  return {...base,features:features(domain,wanted,['coordinates'],'x-then-y',2*wanted.length,{coordinateStep:half||1,pointCount:wanted.length}),data:{bounds:{xMin:t<3?0:Math.min(0,...allX)-1,xMax:Math.max(0,...allX)+2,yMin:t<3?0:Math.min(0,...allY)-1,yMax:Math.max(0,...allY)+2},wanted},prompt:`Plaats ${wanted.map(p=>`(${p.x}; ${p.y})`).join(' en ')} in het assenstelsel.`,presentation:'points',answer:{kind:'coordinates',points:wanted},hint:'Ga eerst horizontaal naar x en dan verticaal naar y. Let op het teken en de schaal.'};
 }
 const formula=`y = ${m} × x ${b<0?'−':'+'} ${Math.abs(b)}`;
 if(id==='c.formula')return {...base,prompt:`Vul de tabel in bij ${formula}.`,presentation:'table-input',data:{xs,ys:xs.map(()=>null)},answer:{kind:'table',values:ys.map(String)}};
 if(id==='c.graph')return {...base,features:{...base.features,steps:4},prompt:`Bereken de tabel bij ${formula}. Kies een schaal. Plaats de vier tabelpunten. Kies daarna twee lijnpunten om de rechte lijn te tekenen.`,presentation:'graph',data:{xs,ys:xs.map(()=>null),bounds},answer:{kind:'graph',values:ys.map(String),points,m,b,bounds,interval:[Math.min(...xs),Math.max(...xs)]}};
 const i=r(0,1),j=t>=4?3:i+1,task=v==='value'?'value':t>=3&&r(0,2)===0?'direction':'interval-change';
 const prompt=task==='value'?`Lees de grafiek. Wat is y bij x = ${xs[i]}?`:task==='direction'?'Stijgt of daalt deze lijn? Schrijf: stijgt of daalt.':`Hoeveel verandert y van x = ${xs[i]} naar x = ${xs[j]}? Schrijf het verschil met teken.`;
 return {...base,features:{...base.features,coverageKey:task},data:{bounds,shown:points,index:i,end:j,task},prompt,presentation:'graph-read',answer:task==='direction'?{kind:'choice',value:m<0?'daalt':'stijgt'}:{kind:'number',value:String(task==='value'?ys[i]:ys[j]-ys[i])}};
});
