// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// rk.g.039 Kommagetallen optellen en aftrekken: uitlijnen op de komma, onthouden, lenen, handige strategieën.
// Alle uitkomsten zijn niet-negatief. Geld is een context, geen aparte geldnorm.
import {D,P,toon,waarde,plus,min,vergelijk,gelijk,opSchaal,kort,gelijkeSchaal,geheel} from './getal.js';
import {pick,shuffle,namen,fout,instructie} from './gemeenschappelijk.js';

export const meta={
 id:'rk.g.039',label:'Kommagetallen optellen en aftrekken',
 variants:['optellen','aftrekken','ontbrekend','handig','context'],
 // Bewijsstructuren vanaf tier 3; 'add-aligned' en 'sub-aligned' komen alleen op tier 1–2 voor en tellen niet als beheersingsbewijs.
 coverage:['add-carry','add-unequal','sub-borrow','sub-unequal','missing','strategy'],
 basisCoverage:['add-aligned','sub-aligned'],
 tiers:[
  'Eén decimaal, zonder over een heel getal te gaan (2,5 + 1,3; 4,8 − 2,3).',
  'Eén decimaal over een heel getal heen (0,8 + 0,7; 2,3 − 0,6). Geld met twee decimalen.',
  'Ongelijk aantal decimalen (2,5 + 0,37; 3,4 − 1,25) en van een heel getal af (1 − 0,01). Gelijke lengte met onthouden (2,65 + 0,48).',
  'Twee en drie decimalen met nullen en meerdere keren onthouden of lenen (4,08 + 2,975; 10 − 3,047).',
  'Grotere getallen en lange leenketens (12,005 − 3,99; 20 − 0,125). Handig rekenen met drie termen (2,75 + 3,8 + 0,25).'
 ]
};
// ---------- kolomprocedures op uitgelijnde gehele getallen ----------
const cijfers=(n,L)=>String(n).padStart(L,'0').split('').map(Number).reverse();
function kolom(a,b,soort){
 const [x,y]=gelijkeSchaal(a,b),L=Math.max(String(x.u).length,String(y.u).length)+1,A=cijfers(x.u,L),B=cijfers(y.u,L);let out=0;
 for(let k=0;k<L;k++){
  let d;
  if(soort==='zonder-onthouden')d=(A[k]+B[k])%10;
  else if(soort==='klein-van-groot')d=Math.abs(A[k]-B[k]);
  else if(soort==='niet-verlaagd'){d=A[k]-B[k];if(d<0)d+=10;}
  out+=d*P(k);
 }
 return D(out,x.s);
}
function nulOverslaan(a,b){
 const [x,y]=gelijkeSchaal(a,b),L=String(x.u).length,A=cijfers(x.u,L),B=cijfers(y.u,L);let out=0;
 for(let k=0;k<L;k++){if(A[k]<B[k]){let j=k+1;while(j<L&&A[j]===0)j++;if(j<L)A[j]--;A[k]+=10;}out+=(A[k]-B[k])*P(k);}
 return D(out,x.s);
}
// Rechts uitlijnen alsof het hele getallen zijn (2,5 + 0,37 → 25 + 37 → 0,62).
const rechtsUitgelijnd=(a,b)=>{const s=Math.max(a.s,b.s);return D(a.u+b.u,s);};
// Delen achter de komma als hele getallen optellen (0,8 + 0,7 → 0,15).
function deelAlsGeheel(a,b){
 const da=a.u%P(a.s),db=b.u%P(b.s);if(!a.s||!b.s||String(da).length!==a.s||String(db).length!==b.s)return null;
 const som=da+db,len=String(som).length;return D((geheel(a)+geheel(b))*P(len)+som,len);
}
// Bij 3,4 − 1,25 de 5 naar beneden halen in plaats van 3,40 te schrijven.
function cijferNaarBeneden(a,b){
 if(b.s<=a.s)return null;const e=P(b.s-a.s),boven=Math.floor(b.u/e);if(boven>a.u)return null;
 return D((a.u-boven)*e+b.u%e,b.s);
}
const overschrijdingen=(a,b)=>{const [x,y]=gelijkeSchaal(a,b),L=String(x.u+y.u).length+1,A=cijfers(x.u,L),B=cijfers(y.u,L);let c=0,n=0;for(let k=0;k<L;k++){const s=A[k]+B[k]+c;c=s>=10?1:0;n+=c;}return n;};
const leningen=(a,b)=>{const [x,y]=gelijkeSchaal(a,b),L=String(x.u).length,A=cijfers(x.u,L),B=cijfers(y.u,L);let c=0,n=0;for(let k=0;k<L;k++){const d=A[k]-c-B[k];c=d<0?1:0;n+=c;}return n;};

// ---------- getallen per tier ----------
const nz=(r,lo,hi)=>{let x=r(lo,hi);if(x%10===0)x+=x+1<=hi?1:-1;return x;};
function paarOptellen(t,r){
 for(;;){
  let a,b;
  if(t===1){const ta=r(1,8);a=D(r(0,9)*10+ta,1);b=D(r(0,9)*10+r(1,9-ta),1);}
  else if(t===2){if(r(0,2)){const ta=r(2,9);a=D(r(0,9)*10+ta,1);b=D(r(0,9)*10+r(10-ta,9),1);}else{a=D(nz(r,101,999),2);b=D(nz(r,101,999),2);}}
  else if(t===3){if(r(0,4)<3){a=D(nz(r,11,99),1);b=D(nz(r,1,99),2);if(r(0,3)===0)a=D(r(1,9),0);}else{a=D(nz(r,101,999),2);b=D(nz(r,11,999),2);}}
  else if(t===4){if(r(0,1)){a=D(r(1,9)*100+r(1,9),2);b=D(nz(r,1001,9999),3);}else{a=D(nz(r,1001,9999),3);b=D(nz(r,1001,9999),3);}}
  else{a=D(nz(r,1001,49999),3);b=D(nz(r,101,9999),pick(r,[2,3]));}
  if(r(0,1))[a,b]=[b,a];
  const c=overschrijdingen(a,b),som=plus(a,b);
  if(t===1&&c>0)continue;
  if(t===2&&c===0)continue;
  if(t>=3&&a.s===b.s&&c===0)continue;
  if(t===4&&c<2)continue;
  if(geheel(som)>=100&&t<5)continue;
  return {a,b};
 }
}
function paarAftrekken(t,r){
 for(;;){
  let a,b;
  if(t===1){const ta=r(1,9);a=D(r(1,9)*10+ta,1);b=D(r(0,geheel(a))*10+r(1,ta),1);}
  else if(t===2){if(r(0,2)){a=D(r(1,9)*10+r(1,8),1);b=D(r(0,geheel(a)-1)*10+r(a.u%10+1,9),1);}else{a=D(nz(r,201,999),2);b=D(nz(r,101,a.u-1),2);}}
  else if(t===3){const k=r(0,1)?2:r(0,1);if(k===0){a=D(r(1,9),0);b=D(nz(r,1,a.u*100-1),2);}else if(k===1){a=D(nz(r,21,99),1);b=D(nz(r,101,a.u*10-1),2);}else{a=D(nz(r,201,999),2);b=D(nz(r,101,a.u-1),2);}}
  else if(t===4){const k=r(0,1)?3:r(0,2);if(k===0){a=D(r(2,20),0);b=D(nz(r,1001,a.u*1000-1),3);}else if(k===1){a=D(r(1,9)*100+r(1,9),2);b=D(nz(r,1001,a.u*10-1),3);}else if(k===2){a=kort(D(r(2,9)*1000+r(1,9)*10,3));b=D(nz(r,1001,a.u*10-1),3);}else{a=D(r(2,9)*1000+r(1,9)*10+r(1,9),3);b=D(nz(r,1001,a.u-1),3);}}
  else{const k=r(0,1)?3:r(0,2);if(k===3){a=D(r(10,99)*1000+r(1,9),3);b=D(nz(r,1001,a.u-1),3);}else if(k===0){a=D(r(10,99)*1000+r(1,9),3);b=D(nz(r,101,Math.floor(a.u/10)-1),2);}else if(k===1){a=D(r(5,50),0);b=D(nz(r,1,a.u*1000-1),3);}else{a=D(r(10,99)*100+r(1,9),2);b=D(nz(r,1001,a.u*10-1),3);}}
  if(vergelijk(b,a)>=0||b.u===0)continue;
  const l=leningen(a,b);
  if(t===1&&l>0)continue;
  if(t===2&&l===0)continue;
  if(t>=4&&l<2)continue;
  if(t===3&&a.s===b.s&&l===0)continue;
  return {a,b};
 }
}
const dekkingPlus=(a,b)=>a.s!==b.s?'add-unequal':overschrijdingen(a,b)?'add-carry':'add-aligned';
const dekkingMin=(a,b)=>a.s!==b.s?'sub-unequal':leningen(a,b)?'sub-borrow':'sub-aligned';
const fpPlus=(a,b)=>[fout(rechtsUitgelijnd(a,b),'misaligned'),fout(deelAlsGeheel(a,b),'decimal-part-as-whole'),fout(kolom(a,b,'zonder-onthouden'),'carry-forgotten')];
// Een kolomfout telt alleen als hij een uitkomst tussen 0 en het beginbedrag geeft; nul overslaan alleen bij een 0 in het (aangevulde) eerste getal.
const metNul=(a,b)=>{const [x]=gelijkeSchaal(a,b);return String(x.u).slice(1).includes('0');};
const fpMin=(a,b)=>[fout(cijferNaarBeneden(a,b),'digit-brought-down'),...[['klein-van-groot','smaller-from-larger'],['niet-verlaagd','borrow-not-reduced']].map(([s,c])=>{const v=kolom(a,b,s);return vergelijk(v,a)<=0?fout(v,c):null;}),...(metNul(a,b)&&vergelijk(nulOverslaan(a,b),a)<=0?[fout(nulOverslaan(a,b),'zero-skipped')]:[]),fout(plus(a,b),'difference-as-sum')];
const hintsPlus=['Zet de getallen onder elkaar met de komma recht onder de komma.','Vul lege plaatsen aan met een 0, zodat beide getallen evenveel decimalen hebben.','Tel per plaats op, van rechts naar links. Bij 10 of meer gaat er 1 naar links.'];
const hintsMin=['Zet de getallen onder elkaar met de komma recht onder de komma. Achter een heel getal zet je een komma met nullen, bijvoorbeeld 5 = 5,00.','Vul lege plaatsen aan met een 0. Haal dan per plaats af, van rechts naar links. Wissel als het niet past.','Je kunt ook aanvullen: tel van het kleinste getal op tot het grootste. Controleer met optellen.'];
function onderElkaar(a,b){const s=Math.max(a.s,b.s);return `${toon(opSchaal(a,s))} en ${toon(opSchaal(b,s))}`;}

function optellen(t,r){const {a,b}=paarOptellen(t,r),c=plus(a,b);return somOpgave(a,b,'+',c,`${toon(a)} + ${toon(b)} = …`,0);}
function aftrekken(t,r){const {a,b}=paarAftrekken(t,r),c=min(a,b);return somOpgave(a,b,'−',c,`${toon(a)} − ${toon(b)} = …`,0);}
function somOpgave(a,b,op,c,prompt,context,eenheid=''){
 const plusOp=op==='+';
 return {prompt,presentation:'number',instruction:eenheid===' euro'?'Schrijf het bedrag met een komma, bijvoorbeeld 4,50.':instructie.getal,data:{shown:[toon(a),toon(b)],operation:plusOp?'add':'subtract'},answer:{kind:'number',value:waarde(c),...(eenheid===' euro'?{display:toon(c)}:{})},
  patterns:plusOp?fpPlus(a,b):fpMin(a,b),hints:plusOp?hintsPlus:hintsMin,
  explanation:(()=>{const u=eenheid===' euro'?toon(c):toon(kort(c));return `Onder elkaar met de komma's recht: ${onderElkaar(a,b)}. ${toon(a)} ${op} ${toon(b)} = ${u}${eenheid}. Controle: ${plusOp?`${u} − ${toon(b)} = ${toon(a)}`:`${u} + ${toon(b)} = ${toon(a)}`}.`;})(),

  coverage:plusOp?dekkingPlus(a,b):dekkingMin(a,b),content:[plusOp?'add':'sub',...(plusOp?[waarde(a),waarde(b)].sort():[waarde(a),waarde(b)])],
  operations:[plusOp?'add':'subtract'],strategy:'align-on-comma',steps:Math.max(1,plusOp?overschrijdingen(a,b):leningen(a,b)),context,
  arithmetic:{decimals:Math.max(a.s,b.s),unequalLength:a.s!==b.s,regroupings:plusOp?overschrijdingen(a,b):leningen(a,b)}};
}

function ontbrekend(t,r){
 const plusOp=r(0,1)===1;
 if(plusOp){
  const {a,b}=paarOptellen(t,r),c=plus(a,b),eerst=t>=3&&r(0,1)===1,bekend=eerst?b:a,zoek=eerst?a:b;
  return {prompt:eerst?`… + ${toon(b)} = ${toon(c)}`:`${toon(a)} + … = ${toon(c)}`,presentation:'number',instruction:instructie.getal,data:{shown:[toon(bekend),toon(c)],operation:'add',missing:eerst?'first':'second'},
   answer:{kind:'number',value:waarde(zoek)},patterns:[fout(plus(c,bekend),'operation-swap'),...fpMin(c,bekend).slice(0,3).map(p=>p&&{...p,code:p.code==='difference-as-sum'?'operation-swap':p.code})],
   hints:['Je weet de uitkomst en één getal. Je zoekt het andere getal.','Reken: uitkomst min het bekende getal. Of vul aan van het bekende getal tot de uitkomst.','Controleer: vul je antwoord in de som in.'],
   explanation:`Het ontbrekende getal is ${toon(c)} − ${toon(bekend)} = ${toon(kort(zoek))}. Controle: ${toon(a)} + ${toon(b)} = ${toon(c)}.`,
   coverage:'missing',content:['miss-add',...[waarde(a),waarde(b)].sort()],operations:['add','inverse'],strategy:'missing-addend',steps:2,arithmetic:{decimals:Math.max(a.s,b.s)}};
 }
 const {a,b}=paarAftrekken(t,r),c=min(a,b),begin=t>=2&&r(0,1)===1;
 if(begin)return {prompt:`… − ${toon(b)} = ${toon(kort(c))}`,presentation:'number',instruction:instructie.getal,data:{shown:[toon(b),toon(kort(c))],operation:'subtract',missing:'first'},
  answer:{kind:'number',value:waarde(a)},patterns:[fout(vergelijk(b,c)>=0?min(b,c):min(c,b),'wrong-inverse'),fout(kolom(b,c,'zonder-onthouden'),'carry-forgotten'),fout(rechtsUitgelijnd(b,kort(c)),'misaligned')],
  hints:['Je zoekt het getal waar je mee begint.','Wat eraf gaat en wat overblijft, is samen het begingetal.','Tel het afgetrokken getal en de uitkomst bij elkaar op.'],
  explanation:`Het begingetal is ${toon(kort(c))} + ${toon(b)} = ${toon(a)}. Controle: ${toon(a)} − ${toon(b)} = ${toon(kort(c))}.`,
  coverage:'missing',content:['miss-sub',waarde(a),waarde(b)],operations:['subtract','inverse'],strategy:'missing-minuend',steps:2,arithmetic:{decimals:Math.max(a.s,b.s)}};
 return {prompt:`${toon(a)} − … = ${toon(kort(c))}`,presentation:'number',instruction:instructie.getal,data:{shown:[toon(a),toon(kort(c))],operation:'subtract',missing:'second'},
  answer:{kind:'number',value:waarde(b)},patterns:[fout(plus(a,c),'wrong-inverse'),...fpMin(a,kort(c)).slice(0,3)],
  hints:['Je zoekt hoeveel er is afgehaald.','Hoeveel is het verschil tussen het eerste getal en de uitkomst?','Vul aan van de uitkomst tot het eerste getal. Controleer door in te vullen.'],
  explanation:`Er is ${toon(a)} − ${toon(kort(c))} = ${toon(b)} afgehaald. Controle: ${toon(a)} − ${toon(b)} = ${toon(kort(c))}.`,
  coverage:'missing',content:['miss-sub',waarde(a),waarde(b)],operations:['subtract','inverse'],strategy:'missing-subtrahend',steps:2,arithmetic:{decimals:Math.max(a.s,b.s)}};
}

// Handig rekenen: de strategie staat er al; de leerling vult het ene stukje in.
function handig(t,r){
 const s=t<=2?1:t===3?2:t===4?3:2,e=P(s);
 if(t===5&&r(0,1)){
  // Handige volgorde: twee termen vormen samen een heel getal.
  const heel=r(2,9),x=nz(r,11,99),a=D(heel*100-x,2),c=D(x,2),b=D(nz(r,11,99)+r(1,9)*100,2);
  if(geheel(a)<1)return handig(t,r);
  return {prompt:`Reken handig. Vul in: ${toon(a)} + ${toon(b)} + ${toon(c)} = … + ${toon(b)}`,presentation:'number',instruction:instructie.heel,data:{shown:[toon(a),toon(b),toon(c)],form:'friendly-order'},
   answer:{kind:'number',value:waarde(plus(a,c))},patterns:[fout(plus(plus(a,b),c),'full-sum'),fout(kolom(a,c,'zonder-onthouden'),'carry-forgotten'),fout(rechtsUitgelijnd(a,c),'misaligned')],
   hints:['Welke twee getallen geven samen een heel getal?','Tel die twee eerst op. Kijk naar de cijfers na de komma: samen 100 honderdsten.','Het derde getal tel je straks pas op.'],
   explanation:`${toon(a)} + ${toon(c)} = ${toon(kort(plus(a,c)))}, een heel getal. Daarna ${toon(kort(plus(a,c)))} + ${toon(b)} = ${toon(kort(plus(plus(a,b),c)))}.`,
   coverage:'strategy',content:['friendly',...[waarde(a),waarde(b),waarde(c)].sort()],operations:['add','reorder'],strategy:'friendly-order',steps:2,arithmetic:{decimals:2,terms:3}};
 }
 const plusOp=r(0,1)===1,klein=r(1,t<=2?3:t===3?5:9),R=r(2,9),rond=D(R*e,s),x=D(R*e-klein,s),y=t<=2?D(r(11,89),1):D(nz(r,11,9*e),s);
 if(plusOp){
  return {prompt:`Reken handig. Vul in: ${toon(x)} + ${toon(y)} = ${toon(kort(rond))} + ${toon(y)} − …`,presentation:'number',instruction:instructie.getal,data:{shown:[toon(x),toon(y)],form:'compensate-add'},
   answer:{kind:'number',value:waarde(D(klein,s))},patterns:[fout(kort(rond),'rounded-number'),fout(plus(x,y),'full-sum'),fout(x,'part-already-used')],
   hints:[`Je telt ${toon(kort(rond))} op in plaats van ${toon(x)}.`,'Dat is iets te veel. Hoeveel te veel?','Dat stukje haal je er weer af.'],
   explanation:`${toon(kort(rond))} is ${toon(D(klein,s))} meer dan ${toon(x)}. Dus ${toon(x)} + ${toon(y)} = ${toon(kort(rond))} + ${toon(y)} − ${toon(D(klein,s))} = ${toon(kort(plus(x,y)))}.`,
   coverage:'strategy',content:['comp-add',waarde(x),waarde(y)],operations:['add','subtract'],strategy:'compensate',steps:2,arithmetic:{decimals:s}};
 }
 const g=D((R+r(1,9))*e+r(0,e-1),s);
 return {prompt:`Reken handig. Vul in: ${toon(g)} − ${toon(x)} = ${toon(g)} − ${toon(kort(rond))} + …`,presentation:'number',instruction:instructie.getal,data:{shown:[toon(g),toon(x)],form:'compensate-sub'},
  answer:{kind:'number',value:waarde(D(klein,s))},patterns:[fout(kort(rond),'rounded-number'),fout(min(g,x),'full-difference'),fout(x,'part-already-used')],
  hints:[`Je haalt ${toon(kort(rond))} af in plaats van ${toon(x)}.`,'Dan heb je te veel afgehaald. Hoeveel te veel?','Dat stukje doe je er weer bij.'],
  explanation:`${toon(kort(rond))} is ${toon(D(klein,s))} meer dan ${toon(x)}. Je haalde ${toon(D(klein,s))} te veel af, dus doe je dat erbij: ${toon(g)} − ${toon(x)} = ${toon(kort(min(g,x)))}.`,
  coverage:'strategy',content:['comp-sub',waarde(g),waarde(x)],operations:['subtract','add'],strategy:'compensate',steps:2,arithmetic:{decimals:s}};
}

// Contexten: dezelfde rekenhandeling; de contentKey is gelijk aan die van de kale som.
const geldPlus=[(a,b)=>`Je koopt een schrift van € ${a} en een pen van € ${b}. Hoeveel euro betaal je samen?`,(a,b)=>`Een broodje kost € ${a} en een drankje € ${b}. Hoeveel euro kost dat samen?`];
const geldMin=[(a,b)=>`Je hebt € ${a}. Je koopt een tijdschrift van € ${b}. Hoeveel euro houd je over?`,(a,b)=>`Een jas kost € ${a}. In de uitverkoop gaat er € ${b} af. Hoeveel euro kost de jas dan?`];
// [maximale waarde, tekst]: alleen realistische grootten.
const maatPlus=[[30,(a,b)=>`Een tas weegt ${a} kilogram. Er komt ${b} kilogram bij. Hoeveel kilogram weegt de tas nu?`],[100,(a,b)=>`Je fietst eerst ${a} kilometer en daarna nog ${b} kilometer. Hoeveel kilometer fiets je in totaal?`],[Infinity,(a,b)=>`Een vrachtwagen laadt ${a} ton zand en daarna ${b} ton grind. Hoeveel ton is dat samen?`]];
const maatMin=[[10,(a,b)=>`In een kan zit ${a} liter water. Je schenkt ${b} liter in een glas. Hoeveel liter zit er nog in de kan?`],[25,(a,b)=>`Een plank is ${a} meter lang. Je zaagt er ${b} meter af. Hoeveel meter blijft er over?`],[100,(a,b)=>`Een wandelroute is ${a} kilometer lang. Je hebt al ${b} kilometer gelopen. Hoeveel kilometer moet je nog?`],[Infinity,(a,b)=>`Een silo bevat ${a} ton graan. Er wordt ${b} ton uitgehaald. Hoeveel ton graan zit er nog in de silo?`]];
function context(t,r){
 const plusOp=r(0,1)===1;let {a,b}=plusOp?paarOptellen(t,r):paarAftrekken(t,r);
 // Geld alleen bij even lange bedragen; dan rekenen ook de foutpatronen met de getoonde twee decimalen.
 const geld=a.s===b.s&&a.s<=2&&r(0,1)===1;if(geld){a=opSchaal(a,2);b=opSchaal(b,2);}
 const c=plusOp?plus(a,b):min(a,b);
 const toonGeld=x=>toon(x),groot=geheel(plusOp?c:a);
 const tekst=geld?pick(r,plusOp?geldPlus:geldMin)(toonGeld(a),toonGeld(b)):pick(r,(plusOp?maatPlus:maatMin).filter(([m])=>groot<m))[1](toon(a),toon(b));
 const q=somOpgave(a,b,plusOp?'+':'−',c,tekst,1,geld?' euro':'');
 return {...q,data:{...q.data,context:geld?'money':'measure'}};
}
export function make(t,v,r){return ({optellen,aftrekken,ontbrekend,handig,context})[v](t,r);}

export const foutpatronen={
 'misaligned':'Zet de komma\'s recht onder elkaar, niet de laatste cijfers. Vul lege plaatsen aan met een 0.',
 'decimal-part-as-whole':'De cijfers na de komma zijn geen los heel getal. 0,8 + 0,7 is 8 tienden + 7 tienden = 15 tienden = 1,5.',
 'carry-forgotten':'Bij 10 of meer op één plaats gaat er 1 naar de plaats links ervan, ook over de komma heen.',
 'digit-brought-down':'Een lege plaats boven is een 0. Schrijf 3,4 als 3,40 en haal dan af.',
 'smaller-from-larger':'Je haalt per plaats het kleine cijfer van het grote af. Het onderste getal gaat van het bovenste af; wissel als het niet past.',
 'borrow-not-reduced':'Je hebt gewisseld, maar de plaats links ervan niet 1 kleiner gemaakt.',
 'zero-skipped':'Bij wisselen over een 0 wordt die 0 een 9. Sla de nul niet over.',
 'difference-as-sum':'Je hebt opgeteld. Gevraagd is wat er overblijft of het verschil.',
 'operation-swap':'Je hebt alles opgeteld. Je zoekt het getal op de puntjes. Controleer door het in te vullen.',
 'wrong-inverse':'Je gebruikt de verkeerde omgekeerde som. Controleer door je antwoord in te vullen.',
 'full-sum':'Je rekende de hele som uit. Gevraagd is alleen het getal op de puntjes.',
 'full-difference':'Je rekende de hele som uit. Gevraagd is alleen het getal op de puntjes.',
 'rounded-number':'Dat is het ronde getal. Gevraagd is hoeveel je te veel hebt gerekend.',
 'part-already-used':'Dat getal staat al in de som. Gevraagd is het stukje op de puntjes.'
};
