// rk.g.008 Optellen van gehele getallen: overschrijding, ontbrekende term, handig rekenen,
// tussenstappen beoordelen en eenvoudige contexten met dezelfde rekenhandeling.
import {pick,shuffle,fmt,zonderScheiding,cijfer,lengte,namen,overschrijdingen,zonderOnthouden,kolomsommenAchterElkaar,kleinsteVanGrootste,lenenNietVerlaagd,nullenBinnen} from './gemeenschappelijk.mjs';

export const meta={
 id:'rk.g.008',label:'Optellen van gehele getallen',prerequisites:['rk.g.003','rk.g.007'],
 variants:['kaal','ontbrekend','handig','tussenstap','context'],
 tiers:{
  1:'Zonder overschrijding: twee getallen onder 100 (23 + 14) of grote ronde getallen (3000 + 4000).',
  2:'Eén tientaloverschrijding, uitkomst onder 100 (47 + 28, 46 + 7).',
  3:'Drie cijfers met honderdtaloverschrijding, uitkomst onder 1000 (268 + 157).',
  4:'Vier cijfers met minstens twee overschrijdingen, ook doorschuiven over een 9 (1786 + 2958).',
  5:'Drie termen: handige volgorde (3975 + 2086 + 125) of een kolom met 20 of meer.'
 },
 beheersingsVariatie:'Per tier minstens: twee overschrijdingsstructuren, een ontbrekende term op verschillende plaatsen, één strategie-opgave (rijgen of compenseren) en één context; vanaf tier 3 een getal met een nul.'
};

const carryOk=(terms,test)=>test(overschrijdingen(terms));
export function termen(tier,r){
 for(;;){
  let terms,structure;
  if(tier===1){
   structure=pick(r,['no-carry','no-carry','round']);
   if(structure==='round'){const k=r(2,3),m=r(1,8);terms=[m*10**k,r(1,9-m)*10**k];}
   else{const ta=r(1,8),ua=r(0,8);terms=[10*ta+ua,10*r(1,9-ta)+r(0,9-ua)];}
   if(!carryOk(terms,c=>c.length===0))continue;
  }else if(tier===2){
   structure=pick(r,['carry-units','carry-units','carry-one-digit']);
   terms=structure==='carry-units'?[r(11,89),r(11,89)]:[r(11,89),r(2,9)];
   if(!carryOk(terms,c=>c.length===1&&c[0]===0)||terms[0]+terms[1]>=100||terms[0]%10===0)continue;
  }else if(tier===3){
   structure=pick(r,['hundred-carry','double-carry']);terms=[r(101,899),r(101,899)];
   if(terms[0]+terms[1]>=1000||!carryOk(terms,c=>structure==='double-carry'?c.includes(0)&&c.includes(1):c.includes(1)&&!c.includes(0)))continue;
  }else if(tier===4){
   structure=pick(r,['multi-carry','carry-through-nine']);terms=[r(1001,8999),r(1001,8999)];
   const c=overschrijdingen(terms);if(terms[0]+terms[1]>=10000||c.length<2)continue;
   const nine=c.some(k=>k>0&&c.includes(k-1)&&cijfer(terms[0],k)+cijfer(terms[1],k)===9);
   if(nine!==(structure==='carry-through-nine'))continue;
  }else{
   structure=pick(r,['friendly-pair','three-term-carries']);
   if(structure==='friendly-pair'){const M=100*r(20,80),c=r(11,350),a=M-c;terms=[a,r(1001,4999),c];if(lengte(a)<4)continue;}
   else{terms=[r(1001,4999),r(1001,3999),r(101,999)];if(!Array.from({length:3},(_,k)=>terms.reduce((s,t)=>s+cijfer(t,k),0)).some(s=>s>=20))continue;}
   if(terms.reduce((a,b)=>a+b,0)>=10000)continue;
  }
  return {terms,structure,sum:terms.reduce((a,b)=>a+b,0)};
 }
}
const som=xs=>xs.reduce((a,b)=>a+b,0);
const plusTekst=xs=>xs.map(fmt).join(' + ');
const scheiding=v=>v>=1000?' '+zonderScheiding:'';
function rekenpatronen(terms){
 const s=som(terms),c=overschrijdingen(terms),out=[{value:String(zonderOnthouden(terms)),code:'carry-forgotten'}];
 for(const k of c)out.push({value:String(s-10**(k+1)),code:'one-carry-forgotten'});
 if(Array.from({length:Math.max(...terms.map(lengte))},(_,k)=>som(terms.map(t=>cijfer(t,k)))).some(x=>x>=10))out.push({value:String(kolomsommenAchterElkaar(terms)),code:'column-sums-written'});
 const L=Math.max(...terms.map(lengte));
 if(terms.length===2&&terms.some(t=>lengte(t)<L))out.push({value:String(terms.map(t=>t*10**(L-lengte(t))).reduce((a,b)=>a+b,0)),code:'place-value-misaligned'});
 return out;
}
const kolomHints=terms=>['Tel per plaats: eenheden bij eenheden, tientallen bij tientallen, enzovoort.','Is een plaats samen 10 of meer? Dan gaat er 1 naar de plaats links ervan.',terms.length>2?'Zoek eerst twee getallen die samen een rond getal geven.':'Schat eerst ongeveer de uitkomst. Past je antwoord bij die schatting?'];

// Tussenstappen als keten; elke stap is "x + y = z".
function stappen(terms){
 const [a,b]=terms,st=[];
 if(terms.length===3){const M=a+terms[2];st.push([a,terms[2]]);st.push([M,b]);return {soort:'friendly',st};}
 if(lengte(a)<=2&&b>=10){st.push([a-a%10,b-b%10],[a%10,b%10]);st.push(['T','U']);return {soort:'per-plaats',st};}
 if(lengte(a)<=2){const fill=10-a%10;st.push([a,fill],[a+fill,b-fill]);return {soort:'via-tiental',st};}
 const parts=[];let rest=b;for(let k=lengte(b)-1;k>=2;k--){const p=cijfer(b,k)*10**k;if(p)parts.push(p);rest-=p;}if(rest)parts.push(rest);
 let x=a;for(const p of parts){st.push([x,p]);x+=p;}return {soort:'rijgen',st};
}
function fouteUitkomst(x,y){
 const opties=[];const z=x+y,zo=zonderOnthouden([x,y]);if(zo!==z)opties.push({w:zo,code:'carry-forgotten'});
 const k=String(y).length-1;if(k>=1&&y===cijfer(y,k)*10**k&&x+cijfer(y,k)!==z)opties.push({w:x+cijfer(y,k),code:'place-value-mixing'});
 return opties;
}

const contexten={
 klein:[t=>`In een bus zitten ${t[0]} mensen. Bij de halte stappen er ${t[1]} bij. Hoeveel mensen zitten er nu in de bus?`,t=>`Je hebt ${t[0]} punten. Je verdient er ${t[1]} bij. Hoeveel punten heb je nu?`],
 middel:[t=>`Een bibliotheek leent op maandag ${fmt(t[0])} boeken uit en op dinsdag ${fmt(t[1])}. Hoeveel boeken zijn dat samen?`,t=>`Een school verkoopt in de eerste week ${fmt(t[0])} loten en in de tweede week ${fmt(t[1])}. Hoeveel loten zijn dat samen?`],
 groot:[t=>`Op zaterdag komen ${fmt(t[0])} bezoekers naar de dierentuin, op zondag ${fmt(t[1])}. Hoeveel bezoekers zijn dat samen?`,t=>`Een fietsenwinkel verkoopt in het voorjaar ${fmt(t[0])} fietslampjes en in het najaar ${fmt(t[1])}. Hoeveel zijn dat samen?`],
 drie:[t=>`Een festival duurt drie dagen. Op vrijdag komen ${fmt(t[0])} bezoekers, op zaterdag ${fmt(t[1])} en op zondag ${fmt(t[2])}. Hoeveel bezoekers zijn er in totaal?`]
};

export function make(tier,variant,r){
 const pk=['rk.g.003','rk.g.007'];
 if(variant==='handig')return handig(tier,r);
 let gen=termen(tier,r);
 // Een tussenstappenopgave heeft minstens twee echte stappen nodig (geen "50 + 0").
 while(variant==='tussenstap'&&(stappen(gen.terms).st.length<2||stappen(gen.terms).st.some(([,y])=>y===0)))gen=termen(tier,r);
 const {terms,structure,sum}=gen,carries=overschrijdingen(terms);
 const common={structure,regrouping:carries,zeros:som(terms.map(nullenBinnen)),arithmetic:{digits:Math.max(...terms.map(lengte)),carries:carries.length,terms:terms.length},numbers:terms};
 if(variant==='kaal'||variant==='context'){
  let prompt=`${plusTekst(terms)} = …`,context=0;
  if(variant==='context'){const groep=terms.length===3?'drie':sum<100?'klein':sum<1000?'middel':'groot';prompt=pick(r,contexten[groep])(terms);context=1;}
  return {...common,prompt:prompt+scheiding(sum),presentation:'number',data:{terms,form:variant==='context'?'context':'sum'},answer:{kind:'number',value:String(sum)},patterns:rekenpatronen(terms),
   hints:kolomHints(terms),operations:['add'],strategy:terms.length===3?'friendly-order':'place-value-columns',steps:Math.max(1,carries.length),context};
 }
 if(variant==='ontbrekend'){
  const i=tier===1?1:tier===5?1:r(0,1),hidden=terms[i],shown=terms.map((t,j)=>j===i?'…':fmt(t)).join(' + '),others=sum-hidden;
  return {...common,prompt:`${shown} = ${fmt(sum)}${scheiding(hidden)}`,presentation:'number',data:{terms:terms.map((t,j)=>j===i?null:t),sum,missing:i,form:'missing'},answer:{kind:'number',value:String(hidden)},
   patterns:[{value:String(sum+others),code:'operation-swap'},{value:String(kleinsteVanGrootste(sum,others)),code:'smaller-from-larger'},{value:String(lenenNietVerlaagd(sum,others)),code:'borrow-not-reduced'}],
   hints:['Je weet de uitkomst. Je zoekt één van de getallen.','Hoeveel moet je erbij doen om bij de uitkomst te komen? Vul aan in sprongen.','Of reken: uitkomst min de getallen die je al weet. Controleer door in te vullen.'],
   numbers:[...terms.filter((_,j)=>j!==i),sum],operations:['add','inverse'],strategy:'missing-addend',steps:2,missing:i===0?'first':i===terms.length-1?'last':'middle'};
 }
 // tussenstap
 const {soort,st}=stappen(terms);
 const rows=[];let T=null,U=null;
 for(const [x0,y0] of st){const x=x0==='T'?T:x0,y=y0==='U'?U:y0;rows.push({x,y,z:x+y});if(soort==='per-plaats'){if(rows.length===1)T=x+y;if(rows.length===2)U=x+y;}}
 const metFout=r(0,3)>0;let fout=null;
 if(metFout){const kandidaten=rows.flatMap((row,i)=>fouteUitkomst(row.x,row.y).map(f=>({i,...f})));if(kandidaten.length){const sterk=kandidaten.filter(k=>k.code==='carry-forgotten');fout=sterk.length&&r(0,2)>0?pick(r,sterk):pick(r,kandidaten);}}
 // Fout doorrekenen: latere stappen bouwen correct verder op de foute uitkomst.
 if(fout){rows[fout.i].z=fout.w;
  if(soort==='per-plaats'){if(fout.i<2){T=rows[0].z;U=rows[1].z;rows[2]={x:T,y:U,z:T+U};}}
  else for(let i=fout.i+1;i<rows.length;i++){rows[i].x=rows[i-1].z;rows[i].z=rows[i].x+rows[i].y;}}
 const steps=rows.map(row=>({text:`${fmt(row.x)} + ${fmt(row.y)} = ${fmt(row.z)}`,x:row.x,op:'+',y:row.y,z:row.z}));
 const labels=[...steps.map((_,i)=>`Stap ${i+1}`),'Alle stappen kloppen'],keys='ABCD',options=labels.map((label,i)=>({value:keys[i],label}));
 const answer=keys[fout?fout.i:steps.length],naam=pick(r,namen);
 return {...common,structure:'steps-'+soort,numbers:terms,
  answer:{kind:'choice',value:answer,uitleg:{fout:fout?fout.code:null}},
  prompt:`${naam} rekent ${plusTekst(terms)} uit. ${steps.map((s,i)=>`Stap ${i+1}: ${s.text}.`).join(' ')} Welke stap is fout?`,
  presentation:'choice',data:{terms,strategy:soort,steps,options,form:'steps'},
  patterns:fout?[{value:keys[steps.length],code:'error-not-noticed'}]:[],
  hints:['Reken elke stap zelf na.','Let vooral op stappen waarin je over een tiental, honderdtal of duizendtal gaat.','Kloppen alle stappen? Kijk dan of de laatste uitkomst past bij een schatting van de som.'],
  operations:['add','evaluate'],strategy:'evaluate-steps',steps:steps.length};
}

function handig(tier,r){
 let a,b,form,value,shown,patterns;
 if(tier===1){a=10*r(1,7)+r(0,5);const tb=r(1,8-Math.floor(a/10)),ub=r(1,9-a%10);b=10*tb+ub;form='rijgen';value=ub;shown=`${a} + ${b} = ${a+10*tb} + …`;patterns=[{value:String(b),code:'part-already-used'},{value:String(a+b),code:'full-sum'}];}
 else if(tier===2){
  form=pick(r,['rijgen','compenseren']);
  if(form==='rijgen'){for(;;){a=r(11,79);b=r(12,89);if(a%10+b%10>=10&&a+b<100&&b%10)break;}const tb=b-b%10;value=b%10;shown=`${a} + ${b} = ${a+tb} + …`;patterns=[{value:String(b),code:'part-already-used'},{value:String(a+b),code:'full-sum'}];}
  else{for(;;){a=r(11,69);b=10*r(1,6)+r(7,9);if(a+b<100)break;}const R=b+(10-b%10);value=R-b;shown=`${a} + ${b} = ${a} + ${R} − …`;patterns=[{value:String(R),code:'rounded-number'},{value:String(a+b),code:'full-sum'},{value:String(b),code:'part-already-used'}];}
 }else if(tier===3){
  form=pick(r,['rijgen','compenseren']);
  if(form==='rijgen'){for(;;){a=r(101,799);b=r(101,799);if(a+b<1000&&b%100>=11)break;}const hb=b-b%100;value=b%100;shown=`${a} + ${b} = ${a+hb} + …`;patterns=[{value:String(b),code:'part-already-used'},{value:String(a+b),code:'full-sum'}];}
  else{const s=r(1,5),H=r(2,6);b=H*100-s;a=r(101,999-H*100);value=s;shown=`${a} + ${b} = ${a} + ${H*100} − …`;patterns=[{value:String(H*100),code:'rounded-number'},{value:String(a+b),code:'full-sum'},{value:String(b),code:'part-already-used'}];}
 }else if(tier===4){
  form=pick(r,['rijgen','compenseren']);
  if(form==='rijgen'){for(;;){a=r(1001,6999);b=r(1101,2999);if(a+b<10000&&b%1000>=101&&overschrijdingen([a,b]).length>=2)break;}const tb=b-b%1000;value=b%1000;shown=`${fmt(a)} + ${fmt(b)} = ${fmt(a+tb)} + …`;patterns=[{value:String(b),code:'part-already-used'},{value:String(a+b),code:'full-sum'}];}
  else{const s=r(2,60),T=r(2,5);b=T*1000-s;a=r(1001,9999-T*1000);value=s;shown=`${fmt(a)} + ${fmt(b)} = ${fmt(a)} + ${fmt(T*1000)} − …`;patterns=[{value:String(T*1000),code:'rounded-number'},{value:String(a+b),code:'full-sum'},{value:String(b),code:'part-already-used'}];}
 }else{
  form='handige-volgorde';let c,m;
  for(;;){const M=100*r(20,80);c=r(11,350);a=M-c;m=r(1001,4999);if(lengte(a)===4&&a+c+m<10000)break;}
  value=a+c;shown=`${fmt(a)} + ${fmt(m)} + ${fmt(c)} = … + ${fmt(m)}`;b=m;
  patterns=[{value:String(a+b+c),code:'full-sum'},{value:String(zonderOnthouden([a,c])),code:'carry-forgotten'}];
  return {prompt:`Reken handig. Vul in: ${shown}${scheiding(value)}`,presentation:'number',data:{terms:[a,m,c],form},answer:{kind:'number',value:String(value)},patterns,
   hints:['Welke twee getallen geven samen een rond getal?','Tel die twee eerst op.','Het derde getal blijft staan; dat tel je straks pas op.'],
   structure:form,operations:['add','reorder'],strategy:'friendly-order',steps:2,numbers:[a,m,c],arithmetic:{digits:4,carries:overschrijdingen([a,c]).length,terms:3},regrouping:overschrijdingen([a,c])};
 }
 const hints=form==='rijgen'?['Je telt het getal in stukken op. Het grootste stuk is al gedaan.','Welk deel van het tweede getal moet er nog bij?','Kijk naar wat er bij het eerste getal is gekomen. Wat blijft er over van het tweede getal?']
  :['Je telt eerst een rond getal op. Dat is iets te veel.','Hoeveel groter is het ronde getal dan het getal in de som?','Dat stukje haal je er weer af.'];
 return {prompt:`Reken handig. Vul in: ${shown}${scheiding(value)}`,presentation:'number',data:{terms:[a,b],form},answer:{kind:'number',value:String(value)},patterns,hints,
  structure:form,operations:form==='rijgen'?['add','decompose']:['add','subtract'],strategy:form==='rijgen'?'split-and-chain':'compensate',steps:2,numbers:[a,b],
  arithmetic:{digits:lengte(Math.max(a,b)),carries:overschrijdingen([a,b]).length,terms:2},regrouping:overschrijdingen([a,b])};
}

function kolomUitleg(terms){
 const L=Math.max(...terms.map(lengte))+1,naam=['eenheden','tientallen','honderdtallen','duizendtallen','tienduizendtallen'],zinnen=[];let carry=0;
 for(let k=0;k<L;k++){const ds=terms.map(t=>cijfer(t,k)),s=som(ds)+carry;if(!s&&k>=Math.max(...terms.map(lengte)))break;
  zinnen.push(`${naam[k]}: ${ds.join(' + ')}${carry?' + '+carry:''} = ${s}`+(s>=10?`, schrijf ${s%10} en onthoud ${Math.floor(s/10)}`:''));carry=Math.floor(s/10);}
 return zinnen.join('; ');
}
export function explain(q){
 const d=q.data,v=q.answer.value;
 if(d.form==='sum'||d.form==='context')return `Per plaats: ${kolomUitleg(d.terms)}. Uitkomst: ${fmt(Number(v))}.`;
 if(d.form==='missing'){const known=d.terms.filter(t=>t!=null);return `Reken ${fmt(d.sum)} − ${known.map(fmt).join(' − ')} = ${fmt(Number(v))}. Controle: ${d.terms.map(t=>fmt(t??Number(v))).join(' + ')} = ${fmt(d.sum)}.`;}
 if(d.form==='rijgen')return `Het tweede getal is gesplitst. Na het grote stuk moet er nog ${fmt(Number(v))} bij. Samen: ${fmt(d.terms[0]+d.terms[1])}.`;
 if(d.form==='compenseren'){const R=d.terms[1]+Number(v);return `${fmt(R)} is ${v} meer dan ${fmt(d.terms[1])}. Je telde ${v} te veel op, dus haal je ${v} eraf: ${fmt(d.terms[0]+d.terms[1])}.`;}
 if(d.form==='handige-volgorde'){const [a,m,c]=d.terms;return `${fmt(a)} + ${fmt(c)} = ${fmt(a+c)}, een rond getal. Daarna ${fmt(a+c)} + ${fmt(m)} = ${fmt(a+c+m)}.`;}
 const i='ABCD'.indexOf(v);
 if(i===d.steps.length)return `Alle stappen kloppen. De uitkomst is ${fmt(som(d.terms))}.`;
 const s=d.steps[i];return `Stap ${i+1} is fout: ${fmt(s.x)} + ${fmt(s.y)} is ${fmt(s.x+s.y)}, niet ${fmt(s.z)}. De juiste uitkomst van de som is ${fmt(som(d.terms))}.`;
}

export const foutpatronen={
 'carry-forgotten':'Misschien vergeet je het onthouden. Is een plaats samen 10 of meer, dan gaat er 1 naar de plaats links ervan.',
 'one-carry-forgotten':'Je bent één keer het onthouden vergeten. Controleer elke plaats waar de som 10 of meer is.',
 'column-sums-written':'Je schrijft de kolomsommen naast elkaar. Bij 10 of meer schrijf je alleen de eenheden en onthoud je het tiental.',
 'place-value-misaligned':'Zet de getallen rechts onder elkaar: eenheden onder eenheden.',
 'operation-swap':'Je telde alle getallen op. Je zoekt het getal dat op de puntjes past. Vul je antwoord in en controleer.',
 'smaller-from-larger':'Bij het terugrekenen haal je per kolom het kleine cijfer van het grote af. Let op lenen.',
 'borrow-not-reduced':'Bij het terugrekenen leen je, maar verlaag je het buurcijfer niet.',
 'part-already-used':'Dat deel heb je al opgeteld. Welk deel moet er nog bij?',
 'full-sum':'Je rekende de hele som uit. Gevraagd is alleen het getal op de puntjes.',
 'rounded-number':'Dat is het ronde getal. Gevraagd is hoeveel je te veel hebt opgeteld.',
 'place-value-mixing':'Let op de plaatswaarde: 20 is twee tientallen, geen 2.',
 'error-not-noticed':'Er zit wel een fout in. Reken elke stap zelf na.',
 'notation-thousands-point':'Typ het getal zonder punt of spatie.'
};

// Getalfamilie: termen (gesorteerd) en som; ontbrekende term, handig rekenen en tussenstappen over dezelfde som delen de familie.
export function familie(q){
 const d=q.data,terms=(d.terms||[]).map(t=>t??Number(q.answer.value));
 return [...[...terms].sort((x,y)=>x-y),terms.reduce((a,b)=>a+b,0)];
}
// Vertaling naar de fase-38-kernstructuren: ontbrekende term, of het aantal overschrijdingen van de som.
export function fase38(q){
 if(q.data.form==='missing')return 'missing-addend';
 const c=overschrijdingen(familie(q).slice(0,-1)).length;
 return c===0?'no-carry':c===1?'one-carry':'chain-carry';
}
