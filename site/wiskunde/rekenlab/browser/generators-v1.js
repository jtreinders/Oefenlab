// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Bevroren rekenopgaven 1.0.0; wijzig de inhoud niet bij kalibratie van 2.x.
import {skills,legacyVariants} from './skills.js';
import {rational,add,sub,text,compare} from './rational.js';
export const generatorVersion='1.0.0';
export function random(seed){let s=seed>>>0;return (a,b)=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return a+Math.floor(s/4294967296*(b-a+1));};}
const registry=new Map();
export function register(id,generate){if(registry.has(id))throw Error('Generator bestaat al');registry.set(id,generate);}
export function generate({skillId,tier=1,seed=1,variant,questionId,generatorVersion:requestedVersion=generatorVersion}){
 if(requestedVersion!==generatorVersion)throw Error('Deze generatorversie wordt niet ondersteund');
 const skill=Object.hasOwn(legacyVariants,skillId)&&skills[skillId]&&{...skills[skillId],variants:legacyVariants[skillId]};if(!skill||!Number.isInteger(tier)||tier<1||tier>5||!Number.isInteger(seed))throw Error('Ongeldige opgaveparameters');
 variant??=skill.variants[(seed>>>0)%skill.variants.length];if(!skill.variants.includes(variant))throw Error('Onbekende variant');
 const make=registry.get(skill.module);if(!make)throw Error('Generator ontbreekt');
 const q=make(skillId,tier,variant,random(seed));
 return {...q,questionId:questionId||`${skillId}:${generatorVersion}:${tier}:${variant}:${seed>>>0}`,generatorId:`prototype.${skill.module}`,generatorVersion,skillId,variant,tier,seed:seed>>>0,
  prerequisites:skill.prerequisites,features:{...q.features,tierBasis:skill.module==='A'?'tafels, getalgrootte, context en denkstappen':skill.module==='B'?'noemers, gelijknamigheid en representatie':'helling, negatieve waarden en constructiestappen'},
  rules:{numeric:'exact-rational',geometricTolerance:0.12}};
}
export function publicQuestion(q){const {answer,patterns,...p}=q;return structuredClone(p);}
function number(prompt,value,hint,extra={}){return {prompt,presentation:'number',answer:{kind:'number',value:String(value)},hint,...extra};}
register('A',(id,t,v,r)=>{
 const tables=t===1?[1,2,5,10]:t===2?[2,3,4,5,10]:t===3?[3,4,6,8]:t===4?[6,7,8,9]:[11,12,15,25];
 const a=tables[r(0,tables.length-1)],b=r(t<3?1:3,t<4?10:15),p=a*b;
 const base={features:{tables,maxFactor:Math.max(a,b),steps:id==='a.order'?2:1},data:{a,b},patterns:[{value:String(a+b),code:'multiply-add'},{value:String(p+a),code:'table-neighbour'},{value:String(p-a),code:'table-neighbour'}]};
 if(id==='a.mul')return {...base,...number(v==='direct'?`${a} × ${b} = ?`:`Er zijn ${a} zakjes met elk ${b} knikkers. Hoeveel knikkers zijn er?`,p,'Teken gelijke groepjes. Tel dezelfde hoeveelheid steeds erbij.')};
 if(id==='a.divide')return {...base,...number(v==='direct'?`${p} : ${a} = ? (exact delen)`:`${p} knikkers worden gelijk verdeeld over ${a} bakjes. Hoeveel per bakje?`,b,`Zoek welk getal je met ${a} vermenigvuldigt.`,{patterns:[{value:String(p*a),code:'operation-confusion'}]})};
 if(id==='a.missing')return {...base,...number(v==='left'?`? × ${a} = ${p}`:`${a} × ? = ${p}`,b,'Gebruik de omgekeerde bewerking: delen.')};
 if(id==='a.remainder'){const rem=r(1,a-1||1),divisor=Math.max(2,a),n=divisor*b+rem;return {...base,prompt:v==='direct'?`${n} : ${divisor} = ? Schrijf: geheel getal rest getal.`:`Verdeel ${n} kaarten in groepjes van ${divisor}. Hoeveel volle groepjes en hoeveel kaarten over? Schrijf bijvoorbeeld: 3 rest 1.`,presentation:'remainder',data:{n,divisor},answer:{kind:'remainder',quotient:b,remainder:rem,divisor},hint:'Maak eerst zo veel mogelijk volle groepjes. De rest is kleiner dan de deler.',patterns:[{value:String(b+1),code:'remainder-rounding'}]};}
 if(id==='a.context')return {...base,...number(v==='multiply'?`${a} kinderen krijgen elk ${b} stickers. Hoeveel stickers zijn nodig?`:`Er zijn ${p} stickers voor ${a} kinderen. Iedereen krijgt evenveel. Hoeveel per kind?`,v==='multiply'?p:b,'Bedenk: zoek je het totaal of de grootte van één groep?')};
 const c=r(2,5*t);return {...base,...number(v==='product-first'?`${c} + ${a} × ${b} = ?`:`(${c} + ${a}) × ${b} = ?`,v==='product-first'?c+p:(c+a)*b,'Eerst haakjes. Daarna vermenigvuldigen en delen. Daarna optellen en aftrekken.',{data:{a,b,c},patterns:[{value:String(v==='product-first'?(c+a)*b:c+p),code:'order-confusion'}]})};
});
register('B',(id,t,v,r)=>{
 const denominators=t<3?[2,3,4,5,6]:[6,8,9,10,12,15];const d=denominators[r(0,denominators.length-1)],n=r(1,d-1),k=r(2,t+2),f=`${n}/${d}`;
 const base={data:{n,d},features:{denominator:d,representations:id==='b.recognize'?v:'symbolic',unlikeDenominators:v==='different'}};
 const frac=(prompt,value,hint,extra={})=>({...base,prompt,presentation:'fraction',answer:{kind:'fraction',value:text(value)},hint,...extra});
 if(id==='b.recognize')return frac('Welk deel is gekleurd? Schrijf een breuk.',rational(n,d),'De noemer telt alle gelijke delen. De teller telt de gekleurde delen.',{presentation:v,data:{n,d}});
 if(id==='b.equivalent')return v==='expand'?frac(`Schrijf een gelijkwaardige breuk voor ${f} met noemer ${d*k}.`,rational(n,d),'Vermenigvuldig teller en noemer met hetzelfde getal.',{answer:{kind:'fraction',value:f,denominator:d*k}}):{...base,...number(`${f} = ?/${d*k}. Welke teller ontbreekt?`,n*k,'Teller en noemer worden met hetzelfde getal vermenigvuldigd.')};
 if(id==='b.simplify'){const nn=v==='proper'?n:n+d;return frac(`Vereenvoudig ${nn*k}/${d*k} zo ver mogelijk. Schrijf als teller/noemer.`,rational(nn,d),'Deel teller en noemer door dezelfde gemeenschappelijke deler.',{answer:{kind:'fraction',value:text(rational(nn,d)),simplified:true}});}
 const d2=v==='same'?d:denominators[(denominators.indexOf(d)+1)%denominators.length],n2=r(1,d2-1),g=`${n2}/${d2}`,x=rational(n,d),y=rational(n2,d2);
 if(id==='b.compare')return {...base,prompt:`Vul <, = of > in: ${f} … ${g}`,presentation:'text',answer:{kind:'choice',value:compare(x,y)<0?'<':compare(x,y)>0?'>':'='},hint:'Maak de breuken gelijknamig. Vergelijk dan de tellers.',data:{n,d,n2,d2}};
 if(id==='b.order'){const values=[rational(1,d),rational(d-1,d),rational(d+1,d)];const shown=[values[1],values[2],values[0]];return {...base,prompt:`Zet ${shown.map(text).join(' ; ')} van ${v==='ascending'?'klein naar groot':'groot naar klein'}. Scheid met een puntkomma.`,presentation:'text',answer:{kind:'sequence',values:(v==='ascending'?values:[...values].reverse()).map(text)},hint:'Vergelijk eerst met 1. Maak daarna de noemers gelijk.'};}
 if(id==='b.add'||id==='b.subtract'){const a=compare(x,y)>=0?x:y,b=compare(x,y)>=0?y:x;return frac(`${text(a)} ${id==='b.add'?'+':'−'} ${text(b)} = ?`,id==='b.add'?add(a,b):sub(a,b),'Maak eerst de noemers gelijk. Bewerk daarna alleen de tellers.',{data:{left:text(a),right:text(b)},patterns:[{value:`${a.n+b.n}/${a.d+b.d}`,code:'numerator-denominator-add'},{value:`${a.n+b.n}/${a.d*b.d}`,code:'common-denominator'}]});}
 const amount=d*r(2,5*t);return {...base,...number(v==='direct'?`Bereken ${f} van ${amount}.`:`Van ${amount} leerlingen gaat ${f} op de fiets. Hoeveel leerlingen zijn dat?`,n*(amount/d),'Deel eerst door de noemer. Vermenigvuldig daarna met de teller.',{data:{n,d,amount}})};
});
register('C',(id,t,v,r)=>{
 const m=(v==='negative'?-1:1)*r(1,t+1),b=r(0,t*2),xs=[0,1,2,3],ys=xs.map(x=>m*x+b),points=xs.map((x,i)=>({x,y:ys[i]}));
 const bounds={xMin:0,xMax:4,yMin:Math.min(0,...ys)-2,yMax:Math.max(0,...ys)+3};
 const base={features:{slope:m,intercept:b,negative:m<0,steps:id==='c.graph'?4:1},data:{xs,ys,bounds},hint:'Lees de assen en hun stapgrootte. Bij een formule: vul x in en reken y uit.'};
 if(id==='c.read'){const i=r(0,3);return {...base,...number(v==='row'?`Lees de tabel. Wat is y bij x = ${i}?`:`De tabel geeft het aantal kaartjes y na x dagen. Hoeveel bij dag ${i}?`,ys[i],base.hint,{presentation:'table-read'})};}
 if(id==='c.fill'){const i=v==='next'?3:1;return {...base,prompt:'Het verband is lineair: bij elke stap komt er evenveel bij of af. Vul de lege waarde in.',presentation:'table-fill',data:{...base.data,ys:ys.map((y,j)=>j===i?null:y),missing:i},answer:{kind:'number',value:String(ys[i])}};}
 if(id==='c.point'){const wanted=v==='one'?[points[2]]:[points[1],points[3]];return {...base,prompt:`Plaats ${wanted.map(p=>`(${p.x}; ${p.y})`).join(' en ')} in het assenstelsel.`,presentation:'points',answer:{kind:'coordinates',points:wanted},data:{bounds,wanted},hint:'Ga eerst horizontaal naar x en dan verticaal naar y.'};}
 if(id==='c.formula')return {...base,prompt:`Vul de tabel in bij y = ${m} × x + ${b}.`,presentation:'table-input',data:{xs,ys:xs.map(()=>null)},answer:{kind:'table',values:ys.map(String)}};
 if(id==='c.graph')return {...base,prompt:`Bereken de tabel bij y = ${m} × x + ${b}. Kies een schaal. Plaats de vier tabelpunten. Kies daarna twee lijnpunten om de rechte lijn te tekenen.`,presentation:'graph',data:{xs,ys:xs.map(()=>null),bounds},answer:{kind:'graph',values:ys.map(String),points,m,b,bounds}};
 return {...base,...number(v==='value'?`Lees de grafiek. Wat is y bij x = 2?`:'Met hoeveel verandert y als x met 1 toeneemt?',v==='value'?ys[2]:m,base.hint,{presentation:'graph-read',data:{bounds,shown:points}})};
});
