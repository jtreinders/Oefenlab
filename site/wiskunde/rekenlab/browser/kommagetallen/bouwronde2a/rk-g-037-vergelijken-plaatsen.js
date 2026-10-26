// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// rk.g.037 Kommagetallen vergelijken en plaatsen.
// Drie getallenlijnhandelingen zijn bewust gescheiden: aflezen, stapgrootte bepalen en zelf plaatsen.
// De lijndata volgen het contract van integer-line.js (bouwronde 1b): intervals, labels, marker, description.
// Labels zijn al als Nederlandse tekst opgemaakt; begin, stap en antwoord staan niet in de data.
import {D,P,toon,waarde,plus,min,vergelijk,gelijk,opSchaal,kort} from './getal.js';
import {pick,shuffle,meerkeuze,fout,optie,instructie} from './gemeenschappelijk.js';

export const meta={
 id:'rk.g.037',label:'Kommagetallen vergelijken en plaatsen',
 variants:['vergelijken','kiezen','aflezen','stap','plaatsen'],
 coverage:['compare','choose-extreme','read-mark','infer-step','place-on-line'],
 tiers:[
  'Eén decimaal (0,3 en 0,7; 2,1 en 1,9). Lijn van 0 tot 1 in stappen van 0,1 met 0,5 als extra label.',
  'Eén tegen twee decimalen: 0,7 en 0,65, 0,4 en 0,40, 0,05 en 0,5. Lijn met stap 0,1, 0,2 of 0,05, niet altijd vanaf 0.',
  'Tot drie decimalen met nullen (0,305 en 0,35). Lijn binnen één tiende, stap 0,01, 0,02 of 0,05.',
  'Twee cijfers vóór de komma en gelijk begin (12,48 en 12,479). Lijn met stap 0,25, 0,025 of 0,005 en alleen de eindpunten als label.',
  'Contexten met maten en geld; vijf getallen kiezen. Lijn met stap 0,001 tot 0,005 over een heel getal heen (1,996 tot 2,004).'
 ]
};
const sym=c=>c<0?'<':c>0?'>':'=';
// Foutprocedures voor vergelijken.
const deelAlsGeheel=(a,b)=>{const ga=Math.floor(a.u/P(a.s)),gb=Math.floor(b.u/P(b.s));if(ga!==gb)return sym(Math.sign(ga-gb));return sym(Math.sign((a.u%P(a.s))-(b.u%P(b.s))));};
const langerIsGroter=(a,b)=>sym(Math.sign(a.s-b.s));

// Vergelijkingspaar met een bedoelde valkuil; elke valkuil is exact geconstrueerd.
function paar(t,r){
 const opties=t===1?['same-length','whole-decides']:t===2?['longer-not-larger','trailing-zero-equal','zero-after-comma','same-length']:['longer-not-larger','trailing-zero-equal','zero-after-comma','whole-decides','same-prefix'];
 const trap=pick(r,opties),g=t<=3?r(0,9):r(10,99),nz=(lo,hi)=>{let x=r(lo,hi);if(x%10===0)x++;return x;};
 let a,b;
 if(trap==='same-length'){const s=t===1?1:2,x=nz(1,P(s)-1);let y=nz(1,P(s)-1);if(y===x)y=x===1?2:x-1;if(y%10===0)y--;a=D(g*P(s)+x,s);b=D(g*P(s)+y,s);}
 else if(trap==='whole-decides'){const s=t===1?1:r(1,3);a=D((g+1)*10+r(1,4),1);b=D(g*P(s)+r(P(s)*7/10,P(s)-1),s);}
 else if(trap==='longer-not-larger'){
  // a heeft minder decimalen en is groter; de decimalen van b vormen een groter heel getal.
  if(t===2){const x=r(2,9);a=D(g*10+x,1);b=D(g*100+10*(x-1)+r(1,9),2);}
  else{const d=nz(11,98);a=D(g*100+d,2);b=D(g*1000+10*(d-1)+r(1,9),3);}
 }
 else if(trap==='trailing-zero-equal'){const s=t===2?1:r(1,2),x=nz(1,P(s)-1);a=D(g*P(s)+x,s);b=opSchaal(a,s+1);}
 else if(trap==='zero-after-comma'){const x=r(1,9);if(t===2||r(0,1)){a=D(g*100+x,2);b=D(g*10+x,1);}else{a=D(g*1000+x,3);b=D(g*100+x,2);}}
 else{const x=nz(101,989);a=D(g*1000+x,3);b=D(g*1000+x+r(1,8),3);if(b.u%10===0)b=D(b.u+1,3);}
 if(gelijk(a,b)!==(trap==='trailing-zero-equal'))return paar(t,r);
 return r(0,1)?{a,b,trap}:{a:b,b:a,trap};
}
const contexten=[
 (a,b)=>[`Plank A is ${toon(a)} m lang en plank B is ${toon(b)} m lang.`,'plank A','plank B'],
 (a,b)=>[`Pak A weegt ${toon(a)} kg en pak B weegt ${toon(b)} kg.`,'pak A','pak B'],
 (a,b)=>[`Fles A bevat ${toon(a)} liter en fles B bevat ${toon(b)} liter.`,'fles A','fles B']
];

function vergelijken(t,r){
 const metContext=t===5&&r(0,1)===1;
 // Contexten gebruiken realistische maten (geheel deel 0–9); de moeilijkheid zit dan in tekst en valkuil.
 const {a,b,trap}=paar(metContext?3:t,r),c=sym(vergelijk(a,b)),opts=['<','=','>'].map(v=>({value:v,label:v}));
 const patterns=[];
 const fp=deelAlsGeheel(a,b),lg=langerIsGroter(a,b);
 if(trap==='trailing-zero-equal')patterns.push({value:lg==='='?'>':lg,code:'trailing-zero-larger'});
 else if(fp!==c)patterns.push({value:fp,code:'decimal-part-as-whole'});
 else if(lg!==c&&lg!=='=')patterns.push({value:lg,code:'longer-is-larger'});
 else patterns.push({value:c==='<'?'>':'<',code:'symbol-direction'});
 const ctx=metContext?pick(r,contexten)(a,b):null;
 const prompt=ctx?`${ctx[0]} Vul <, = of > in: ${ctx[1]} … ${ctx[2]}.`:`Vul <, = of > in: ${toon(a)} … ${toon(b)}`;
 return {prompt,presentation:'choice',instruction:instructie.teken,data:{shown:[toon(a),toon(b)],options:opts},answer:{kind:'choice',value:c},patterns,
  hints:['Vergelijk eerst de hele getallen vóór de komma.','Zijn die gelijk? Vergelijk dan de tienden, daarna de honderdsten. Meer cijfers na de komma betekent niet groter.','Maak de getallen even lang door nullen achteraan toe te voegen. Bijvoorbeeld 0,7 = 0,70.'],
  explanation:(()=>{const [x,y]=[a,b].map(z=>toon(opSchaal(z,Math.max(a.s,b.s))));return `Maak ze even lang: ${x} en ${y}. Vergelijk plaats voor plaats. Dus ${toon(a)} ${c} ${toon(b)}.`;})(),
  coverage:'compare',content:['cmp',...[waarde(a),waarde(b)].sort(),trap==='trailing-zero-equal'?'eq':''],operations:['compare'],strategy:'align-decimals',steps:1,context:ctx?1:0,
  arithmetic:{decimals:Math.max(a.s,b.s),unequalLength:a.s!==b.s},trap};
}

function kiezen(t,r){
 const count=t===5?5:t>=3?4:3,most=r(0,1)===1;let xs,goal;
 for(;;){
  const g=t<=3?r(0,3):r(10,13);
  if(t===1){xs=shuffle(r,[1,2,3,4,5,6,7,8,9]).slice(0,count).map(x=>D(g*10+x,1));}
  else if(most){
   // Het grootste getal is kort (g,9); een lang getal met grote decimalen is de valkuil.
   xs=[D(g*10+9,1),D(g*1000+r(800,889)*1+0,3)];
   while(xs.length<count){const k=r(1,2),x=k===1?r(1,8):r(11,88);xs.push(kort(D(g*P(k)+x,k)));}
  }else{
   // Het kleinste getal is lang (g,1xx); een kort getal met kleine decimalen is de valkuil.
   xs=[D(g*1000+r(101,149),3),D(g*10+2,1)];
   while(xs.length<count){const k=r(1,2),x=k===1?r(3,9):r(21,98);xs.push(kort(D(g*P(k)+x,k)));}
  }
  xs=shuffle(r,xs.map(kort));
  if(new Set(xs.map(waarde)).size===xs.length)break;
 }
 const sorted=[...xs].sort(vergelijk);goal=most?sorted.at(-1):sorted[0];
 const dec=x=>x.u%P(x.s);
 // Een valkuil telt alleen als hij precies één ander getal aanwijst dan het juiste.
 const enig=(f,beste)=>{const w=xs.map(f),b=beste(...w),hits=xs.filter((_,i)=>w[i]===b);return hits.length===1&&!gelijk(hits[0],goal)?hits[0]:null;};
 const deel=enig(dec,most?Math.max:Math.min),lengte=enig(x=>x.s,most?Math.max:Math.min);
 const mc=meerkeuze(r,optie(goal,null),[...(deel?[optie(deel,'decimal-part-as-whole')]:[]),...(lengte?[optie(lengte,'longer-is-larger')]:[]),optie(most?sorted[0]:sorted.at(-1),'direction-confusion'),...xs.map(x=>optie(x,null))],{min:count,max:count});
 return {prompt:`Welk getal is het ${most?'grootst':'kleinst'}? Kies een antwoord.`,presentation:'choice',instruction:instructie.keuze,data:{options:mc.options,most},answer:mc.answer,patterns:mc.patterns,
  hints:['Kijk eerst naar het hele getal vóór de komma.','Vergelijk daarna de tienden van alle getallen. Een lang getal is niet vanzelf groot.','Maak alle getallen even lang met nullen achteraan en vergelijk dan.'],
  explanation:`Even lang gemaakt: ${xs.map(x=>toon(opSchaal(x,Math.max(...xs.map(y=>y.s))))).join(', ')}. Het ${most?'grootste':'kleinste'} getal is ${toon(goal)}.`,
  coverage:'choose-extreme',content:['ext',...xs.map(waarde).sort(),most?'max':'min'],operations:['compare','order'],strategy:'align-decimals',steps:2,
  arithmetic:{decimals:Math.max(...xs.map(x=>x.s)),count}};
}

// Getallenlijn: begin, stap en aantal intervallen exact als kommagetallen.
function lijn(t,r){
 if(t===1)return {start:D(r(0,0)===0&&r(0,2)===0?0:r(0,9)),step:D(1,1),n:10,mid:true};
 if(t===2){const k=r(0,2);if(k===0)return {start:D(r(1,8)),step:D(1,1),n:10,mid:true};if(k===1)return {start:D(r(0,4)*2,1),step:D(2,1),n:5,mid:false};return {start:D(r(0,1)*5,1),step:D(5,2),n:10,mid:true};}
 if(t===3){const st=pick(r,[D(1,2),D(2,2),D(5,2)]),n=st.u===1?10:st.u===2?5:4;return {start:D(r(1,49)*10,2),step:st,n,mid:false};}
 if(t===4){const st=pick(r,[D(25,2),D(25,3),D(5,3)]),n=pick(r,[4,8]);const units=st.s===2?r(0,12)*25:st.u===25?r(0,40)*25:r(0,40)*5;return {start:D(units+(st.s===2?r(0,3)*100:r(0,3)*1000),st.s),step:st,n,mid:false};}
 const st=pick(r,[D(1,3),D(2,3),D(5,3)]),n=pick(r,[4,8,10]),g=r(1,9),half=st.u*n/2;
 return {start:D(g*1000-half,3),step:st,n,mid:false};
}
const op=(L,i)=>kort(plus(L.start,D(L.step.u*i,L.step.s)));
function beschrijving(n,labels,marker,letters){
 return `Getallenlijn met ${n} gelijke intervallen, streepjes 0 tot en met ${n}. `+Object.entries(labels).map(([i,v])=>`Bij streepje ${i} staat ${v==='?'?'een vraagteken':v}.`).join(' ')+(marker==null?'':` De pijl staat bij streepje ${marker}.`)+(letters?' '+Object.entries(letters).map(([i,c])=>`Letter ${c} staat bij streepje ${i}.`).join(' '):'');
}
const lijnHints=['Kijk naar twee streepjes met een getal. Hoeveel intervallen liggen ertussen?','Bereken het verschil tussen die twee getallen en deel door het aantal intervallen. Dat is één stap.','Tel vanaf een bekend getal stap voor stap verder.'];
function lijnUitleg(L,i1,i2){const a=op(L,i1),b=op(L,i2),d=kort(min(b,a));return `Van ${toon(a)} tot ${toon(b)} zijn ${i2-i1} intervallen. Het verschil is ${toon(d)}. Eén stap is ${toon(d)} : ${i2-i1} = ${toon(kort(L.step))}.`;}

function aflezen(t,r){
 const L=lijn(t,r),labels={0:toon(op(L,0)),[L.n]:toon(op(L,L.n))};if(L.mid)labels[L.n/2]=toon(op(L,L.n/2));
 // Doel is altijd een kommagetal; een heel getal op de lijn hoort bij rk.g.005.
 const vrij=Array.from({length:L.n-1},(_,i)=>i+1).filter(i=>!(i in labels)&&op(L,i).s>0);if(!vrij.length)return aflezen(t,r);const k=pick(r,vrij),v=op(L,k);
 const st=kort(L.step),eenheid=D(1,st.s);
 const patterns=[fout(op(L,k+1),'interval-off-by-one'),fout(op(L,k-1),'interval-off-by-one'),
  ...(gelijk(st,D(1,1))?[]:[fout(plus(L.start,D(k,1)),'assumed-step-tenth')]),
  ...(gelijk(st,eenheid)?[]:[fout(plus(L.start,D(k,st.s)),'assumed-unit-step')])];
 return {prompt:'Welk getal hoort bij de pijl?',presentation:'decimal-numberline',instruction:instructie.getal,
  data:{intervals:L.n,labels,marker:k,task:'mark',description:beschrijving(L.n,labels,k)},answer:{kind:'number',value:waarde(v)},patterns,hints:lijnHints,
  explanation:`${lijnUitleg(L,0,L.n)} De pijl staat ${k} ${k===1?'stap':'stappen'} na ${labels[0]}. Dat is ${toon(v)}.`,
  coverage:'read-mark',content:['read',waarde(L.start),waarde(L.step),L.n,k],operations:['numberline','divide','multiply','add'],strategy:'step-size-then-count',steps:2,
  arithmetic:{decimals:kort(L.step).s,intervals:L.n,crossesWhole:Math.floor(op(L,0).u/P(L.start.s))!==Math.floor(op(L,L.n).u/P(L.start.s))}};
}
function stap(t,r){
 const L=lijn(t,r);let i1=0,i2=L.n;
 if(t>=3&&L.n>=8&&r(0,1)){i1=r(1,2);i2=L.n-r(1,2);}
 const labels={[i1]:toon(op(L,i1)),[i2]:toon(op(L,i2))},verschil=min(op(L,i2),op(L,i1));
 // Een label dat toevallig gelijk is aan de stap zou het antwoord weggeven.
 if(Object.values(labels).includes(toon(kort(L.step))))return stap(t,r);
 return {prompt:'Hoe groot is één stap tussen twee streepjes naast elkaar?',presentation:'decimal-numberline',instruction:instructie.getal,
  data:{intervals:L.n,labels,marker:null,task:'step',description:beschrijving(L.n,labels,null)},answer:{kind:'number',value:waarde(L.step)},
  patterns:[fout(verschil,'difference-not-divided'),...(gelijk(kort(L.step),D(1,kort(L.step).s))?[]:[fout(D(1,kort(L.step).s),'assumed-unit-step')]),...(i2-i1+1>0&&(verschil.u*P(3)/P(verschil.s))%(i2-i1+1)===0?[fout(D(verschil.u*P(3)/P(verschil.s)/(i2-i1+1),3),'interval-off-by-one')]:[])],
  hints:['Zoek de twee getallen op de lijn. Hoeveel intervallen liggen ertussen? Tel de ruimtes, niet de streepjes.','Bereken het verschil tussen de twee getallen.','Deel het verschil door het aantal intervallen.'],
  explanation:lijnUitleg(L,i1,i2),
  coverage:'infer-step',content:['step',waarde(L.start),waarde(L.step),L.n,i1,i2],operations:['numberline','subtract','divide'],strategy:'infer-step',steps:2,
  arithmetic:{decimals:kort(L.step).s,intervals:i2-i1}};
}
function plaatsen(t,r,independent=false){
 const L=lijn(t,r),labels={0:toon(op(L,0)),[L.n]:toon(op(L,L.n))};if(L.mid)labels[L.n/2]=toon(op(L,L.n/2));
 // Doel is altijd een kommagetal; een heel getal op de lijn hoort bij rk.g.005.
 const vrij=Array.from({length:L.n-1},(_,i)=>i+1).filter(i=>!(i in labels)&&op(L,i).s>0);if(!vrij.length)return plaatsen(t,r,independent);const k=pick(r,vrij),v=op(L,k);
 if(independent)return {prompt:`Plaats ${toon(v)} op de getallenlijn. Wijs het juiste streepje aan.`,presentation:'decimal-numberline',instruction:'Tik op een streepje of gebruik de pijltjestoetsen. Druk daarna op Controleer.',
  data:{intervals:L.n,labels,marker:null,task:'place',description:beschrijving(L.n,labels,null)},
  answer:{kind:'number',value:String(k)},patterns:[{value:String(k+1),code:'interval-off-by-one'},{value:String(k-1),code:'interval-off-by-one'}],
  hints:[...lijnHints.slice(0,2),`Hoeveel stappen ligt ${toon(v)} na ${labels[0]}? Tel dat aantal intervallen vanaf links.`],
  explanation:`${lijnUitleg(L,0,L.n)} ${toon(v)} ligt ${k} ${k===1?'stap':'stappen'} na ${labels[0]}.`,
  coverage:'place-on-line',content:['place',waarde(L.start),waarde(L.step),L.n,k],operations:['numberline','subtract','divide'],strategy:'step-size-then-count',steps:2,arithmetic:{decimals:kort(L.step).s,intervals:L.n}};
 const tiende=L.step.u===1&&kort(L.step).s===1;
 // Foute plaats: één interval ernaast, of de plaats bij een aangenomen stap van 0,1.
 const kTiende=tiende?null:(()=>{const d=min(v,L.start),x=opSchaal(d,Math.max(d.s,1));const per=x.u/P(x.s-1);return Number.isInteger(per)&&per>0&&per<L.n&&per!==k?per:null;})();
 const kand=[{i:k+1,code:'interval-off-by-one'},{i:k-1,code:'interval-off-by-one'},{i:kTiende,code:'assumed-step-tenth'},...shuffle(r,vrij).map(i=>({i,code:null}))].filter(c=>c.i!=null&&vrij.includes(c.i)&&c.i!==k);
 const gekozen=[k];const pats=[];for(const c of kand){if(gekozen.length>=4)break;if(gekozen.includes(c.i))continue;gekozen.push(c.i);if(c.code)pats.push(c);}
 if(gekozen.length<3)return plaatsen(t,r,independent);
 const sorted=[...gekozen].sort((a,b)=>a-b),letters=Object.fromEntries(sorted.map((i,n)=>[i,'ABCD'[n]]));
 return {prompt:`Bij welke letter hoort ${toon(v)}? Kies een letter.`,presentation:'decimal-numberline',instruction:instructie.keuze,
  data:{intervals:L.n,labels,marker:null,letters,task:'place',options:sorted.map(i=>({value:letters[i],label:letters[i]})),description:beschrijving(L.n,labels,null,letters)},
  answer:{kind:'choice',value:letters[k],tickIndex:k},patterns:pats.map(c=>({value:letters[c.i],code:c.code})),hints:[...lijnHints.slice(0,2),`Hoeveel stappen ligt ${toon(v)} na ${labels[0]}? Tel dat aantal streepjes vanaf links.`],
  explanation:`${lijnUitleg(L,0,L.n)} ${toon(v)} ligt ${k} ${k===1?'stap':'stappen'} na ${labels[0]}: bij letter ${letters[k]}.`,
  coverage:'place-on-line',content:['place',waarde(L.start),waarde(L.step),L.n,k],operations:['numberline','subtract','divide'],strategy:'step-size-then-count',steps:2,
  arithmetic:{decimals:kort(L.step).s,intervals:L.n}};
}
export function make(t,v,r,{independentPlacement=false}={}){return v==='plaatsen'?plaatsen(t,r,independentPlacement):({vergelijken,kiezen,aflezen,stap})[v](t,r);}

export const foutpatronen={
 'decimal-part-as-whole':'Je vergelijkt de cijfers na de komma alsof het hele getallen zijn. 0,7 is 70 honderdsten en dat is meer dan 65 honderdsten.',
 'longer-is-larger':'Meer cijfers na de komma betekent niet dat het getal groter is. Vergelijk eerst de tienden.',
 'trailing-zero-larger':'Een 0 achteraan na de komma verandert de waarde niet. De getallen zijn even groot.',
 'symbol-direction':'Controleer het teken. De open kant wijst naar het grootste getal.',
 'direction-confusion':'Lees de vraag nog eens: zoek je het grootste of het kleinste getal?',
 'interval-off-by-one':'Tel de intervallen, dus de ruimtes tussen de streepjes, niet de streepjes zelf.',
 'assumed-step-tenth':'Eén stap is hier niet 0,1. Bereken de stap: verschil gedeeld door het aantal intervallen.',
 'assumed-unit-step':'Eén stap is niet vanzelf één tiende, honderdste of duizendste. Deel het verschil door het aantal intervallen.',
 'difference-not-divided':'Dat is het verschil tussen de twee getallen. Deel dat nog door het aantal intervallen.'
};
