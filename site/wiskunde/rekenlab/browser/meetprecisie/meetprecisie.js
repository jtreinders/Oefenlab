// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {R,add,sub,mul,div,show} from '../meten4e/gemeenschappelijk.js';
export const variantsByTier=[['wijzer','verschoven'],['afronden','correctie'],['interval','toetswaarde'],['combineren','budget'],['verschil','foutbudget']];
const cmp=(a,b)=>a.n*b.d<b.n*a.d?-1:a.n*b.d>b.n*a.d?1:0;
const number=(id,label,help)=>({id,label,kind:'number',help});
const decision=(id,label,options,help)=>({id,label,kind:'decision',options,help});
export function make(t,v,r,dimension,herzien=false){
 const unit={lengte:'mm',massa:'g',inhoud:'ml'}[dimension],step=R([1,2,5,10,20][r(0,4)],10),a=mul(R(r(12,160)),step),e=R(r(1,8),20);
 const q={data:{unit},fields:[],expected:{},solution:[],hints:[],instruction:'Vul elk getal zelf in. Komma, punt en exacte breuken mogen. Een beslissing telt alleen samen met de gevraagde berekeningen.'};
 const field=(f,x)=>{q.fields.push(f);q.expected[f.id]=typeof x==='string'?x:show(x);};
 const num=(id,label,x,help='Gebruik de meetgegevens en reken exact.')=>field(number(id,`${label} (${unit})`,help),x);
 const dec=(id,label,x,opts=['ja','nee'],help='Vergelijk de berekende grenzen met de voorwaarde.')=>field(decision(id,label,opts,help),x);
 if(t===1){
  const count=[8,10,12][r(0,2)],mark=Array.from({length:count-1},(_,i)=>i+1).filter(i=>i!==count/2)[r(0,count-3)],start=v==='verschoven'?sub(a,mul(step,R(count))):a,end=add(start,mul(step,R(count))),value=add(start,mul(step,R(mark)));
  q.prompt='Lees de schaal in de gekozen vorm. Bepaal de kleinste schaalstap en de waarde bij de pijl.';
  q.data.scale={start:show(start),end:show(end),count,mark,labelEvery:count/2,orientation:v==='verschoven'?'vertical':'horizontal'};
  num('step','Kleinste schaalstap',step,'Tel de ruimtes tussen twee gelabelde streepjes.');num('value','Waarde bij de pijl',value,'Begin bij het linker of onderste label.');
  q.solution=[`Tussen ${show(start)} en ${show(end)} liggen ${count} intervallen: stap (${show(end)} − ${show(start)}) / ${count} = ${show(step)}.`,`De pijl staat ${mark} stappen vanaf het begin: ${show(start)} + ${mark} × ${show(step)} = ${show(value)} ${unit}.`];
 }else if(t===2){
  const fraction=r(1,9),x=add(a,mul(step,R(fraction,10))),rounded=fraction>=5?add(a,step):a,offset=v==='correctie'?mul(step,R(r(1,3))):R(0),raw=add(x,offset);
  q.prompt=`${v==='correctie'?`De ruwe waarde is ${show(raw)} ${unit}. Het instrument wijst steeds ${show(offset)} ${unit} te veel aan. Trek die bekende afwijking eerst af.`:`De onafgeronde waarde is ${show(x)} ${unit}.`} Rond daarna één keer af op veelvouden van ${show(step)} ${unit}. Bij een halve stap kies je de hogere waarde. Andere fouten zijn hier uitgesloten.`;
  q.data.round={raw:show(raw),offset:show(offset),step:show(step)};
  if(v==='correctie')num('corrected','Waarde na correctie, vóór afronden',x);
  num('lower','Aangrenzende lagere stap',a);num('upper','Aangrenzende hogere stap',add(a,step));num('reported','Afgeronde waarde',rounded,'Kies het dichtstbijzijnde veelvoud. Bij een halve stap kies je hoger.');
  q.instruction='Rond alleen het laatste veld af op de gevraagde stap. Vul de tussenstappen exact in. Komma, punt en breuken mogen.';
  q.solution=[`Na correctie: ${show(raw)} − ${show(offset)} = ${show(x)}.`,`De aangrenzende stappen zijn ${show(a)} en ${show(add(a,step))}; het midden is ${show(add(a,div(step,R(2))))}.`,`Rapporteer ${show(rounded)} ${unit}. Resolutie zegt niets over een niet-gegeven totale foutgrens.`];
 }else if(t===3){
  const lo=sub(a,e),hi=add(a,e),mode=r(0,4),candidate=[lo,hi,a,sub(lo,step),add(hi,step)][mode];
  q.prompt=`De meting is ${show(a)} ± ${show(e)} ${unit}. Dit is de totale begrensde fout, inclusief afronden. Alle waarden in de gesloten band zijn mogelijk; de grenzen tellen mee. Geef beide grenzen.${v==='toetswaarde'?` Beoordeel daarna of ${show(candidate)} ${unit} mogelijk is.`:' Bepaal ook de breedte van de band.'}`;
  q.data.interval={value:show(a),error:show(e),candidate:v==='toetswaarde'?show(candidate):null};
  num('low','Ondergrens',lo,'Trek de totale foutgrens af; tel geen afrondfout erbij.');num('high','Bovengrens',hi,'Tel de totale foutgrens op.');
  if(v==='toetswaarde')dec('possible','Is de toetswaarde mogelijk?',mode<3?'ja':'nee');else num('width','Breedte',mul(e,R(2)));
  q.solution=[`Ondergrens ${show(a)} − ${show(e)} = ${show(lo)}; bovengrens ${show(a)} + ${show(e)} = ${show(hi)}.`,`Breedte ${show(mul(e,R(2)))} ${unit}.${v==='toetswaarde'?` ${show(candidate)} ligt ${mode<3?'binnen':'buiten'} de gesloten band.`:''}`];
 }else if(t===4){
  if(v==='combineren'){
   const half=div(step,R(2)),radius=add(half,e),lo=sub(a,radius),hi=add(a,radius);
   q.prompt=`Aflezing ${show(a)} ${unit}, afgerond op stap ${show(step)} ${unit}; halve stappen naar boven. De afrondband bevat de ondergrens en niet de bovengrens. Daarbovenop komt een aparte instrumentfout tussen −${show(e)} en +${show(e)} ${unit}, beide inbegrepen. Alle combinaties zijn mogelijk. Bereken de kleinste band die alle werkelijke waarden bevat.`;
   q.data.combination={value:show(a),step:show(step),error:show(e)};
   num('rounding','Halve afrondstap',half);num('low','Ondergrens',lo);num('high','Bovengrens',hi);dec('closed','Telt de bovengrens mee?','nee');
   q.solution=[`Halve stap = ${show(half)}. Totale straal = ${show(half)} + ${show(e)} = ${show(radius)}.`,`De band is [${show(lo)}; ${show(hi)}) ${unit}. De open bovenkant blijft open.`];
  }else{
   const remaining=R(r(3,97),100),budget=add(e,remaining),maxStep=mul(remaining,R(2));
   q.prompt=`De totale absolute fout mag maximaal ${show(budget)} ${unit} zijn. De aparte instrumentfout is begrensd door ±${show(e)} ${unit}. Afronden draagt maximaal een halve resolutiestap bij. Alle combinaties zijn mogelijk. Er zijn geen andere fouten. Bereken het resterende afrondbudget en de grootste toegestane resolutiestap.`;
   q.data.budget={budget:show(budget),error:show(e)};num('remaining','Resterend afrondbudget',remaining);num('step','Grootste resolutiestap',maxStep,'Het resterende budget is een halve stap.');
   q.solution=[`Resterend = ${show(budget)} − ${show(e)} = ${show(remaining)}.`,`Grootste stap = 2 × ${show(remaining)} = ${show(maxStep)} ${unit}.`];
  }
 }else if(v==='verschil'){
  const eb=div(step,R(2)),total=add(e,eb),delta=mul(total,R(r(0,4),2)),b=add(a,delta),lo=sub(delta,total),hi=add(delta,total);
  q.prompt=`A = ${show(a)} ± ${show(e)} ${unit}; B = ${show(b)} ± ${show(eb)} ${unit}. De grenzen zijn totaal, inclusief afronden, en gesloten. Alle combinaties zijn mogelijk. Geen gedeelde systematische afwijking. Bereken de uitersten van B − A en beslis of B aantoonbaar groter is. Vul als onderbouwing ook de kleinste B en grootste A in.`;
  q.data.difference={a:show(a),b:show(b),ea:show(e),eb:show(eb)};
  num('minB','Kleinste B',sub(b,eb));num('maxA','Grootste A',add(a,e));num('low','Kleinste verschil',lo);num('high','Grootste verschil',hi);dec('certain','Is B aantoonbaar groter?',cmp(lo,R(0))>0?'ja':'nee');
  q.solution=[`Min B = ${show(sub(b,eb))}; max A = ${show(add(a,e))}.`,`Verschilband [${show(lo)}; ${show(hi)}] ${unit}.`,`Alleen een ondergrens > 0 bewijst groter: ${cmp(lo,R(0))>0?'ja':'nee'}. Nul mogelijk betekent geen bewezen gelijkheid.`];
 }else{
  const b=add(a,step),budget=R(r(3,18),10),tools=Array.from({length:3},(_,i)=>{
   const max=add(b,R(r(-2,4)));
   const resolutie=R([1,2,5,10][r(0,3)],10);
   return {id:'ABC'[i],min:'0',max:show(herzien&&cmp(max,resolutie)<0?resolutie:max),step:show(resolutie),error:show(R(r(1,6),20))};
  });
  q.prompt=`Verwachte aflezingen: ${show(a)} en ${show(b)} ${unit}. Beide moeten binnen het bereik passen. De absolute fout van het verschil mag maximaal ${show(budget)} ${unit} zijn. Per aflezing: maximaal een halve resolutiestap plus de aparte instrumentfout. Alle vier bijdragen kunnen in alle combinaties voorkomen; geen gedeelde offset. Bereken per instrument de totale verschilgrens en beoordeel bereik en budget apart.`;
  q.data.instruments={a:show(a),b:show(b),budget:show(budget),tools};
  // Instrumentwaarden komen uit eindige decimalen en worden exact teruggelezen.
  for(const tool of tools){const parseDecimal=s=>{const [n,d='']=s.split(',');return R(BigInt(n+d),10n**BigInt(d.length));},bound=add(parseDecimal(tool.step),mul(R(2),parseDecimal(tool.error))),range=cmp(parseDecimal(tool.max),b)>=0;
   num(`${tool.id}bound`,`${tool.id}: verschilfoutgrens`,bound);dec(`${tool.id}range`,`${tool.id}: bereik voldoende?`,range?'ja':'nee');dec(`${tool.id}budget`,`${tool.id}: foutbudget gehaald?`,cmp(bound,budget)<=0?'ja':'nee');
   q.solution.push(`${tool.id}: ${tool.step} + 2 × ${tool.error} = ${show(bound)} ${unit}; bereik ${range?'voldoende':'te klein'}; budget ${cmp(bound,budget)<=0?'gehaald':'overschreden'}.`);
  }
 }
 q.hints=['Bepaal welke meetgegevens voor elk veld nodig zijn. Resolutie en totale foutgrens zijn verschillende gegevens.',q.solution[0],q.solution.join(' ')];
 return q;
}
