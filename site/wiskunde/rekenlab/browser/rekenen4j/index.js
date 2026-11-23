// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {random} from '../random.js';
import {rational as R,text,add,gcd} from '../rational.js';
import {mul,div} from '../verhoudingen4b/gemeenschappelijk.js';
export {publicQuestion,assess} from './contract.js';
export const generatorVersion='ontwerp-4j-1';
export const definitions={
 'rk.g.012':{label:'Producten buiten de tafels',variants:['product','deelproducten'],tiers:['Tientallen maal een cijfer: plaatswaarde koppelen aan tafelproduct.','Eenheden maal een cijfer met overdracht.','Twee niet-ronde tweecijferige factoren: distributiviteit over twee deelproducten.','Interne nul in een factor: lege plaats behouden.','Drie deelproducten en meerdere overdrachten; geen strategieclaim uit de uitkomst.']},
 'rk.g.014':{label:'Exact delen buiten de tafels',variants:['quotiënt','controle'],tiers:['Ronde tientallen verdelen met ééncijferige deler.','Tientaloverschrijding binnen de deelprocedure.','Nul binnen het quotiënt behouden.','Tweecijferige deler: passend veelvoud bepalen.','Eerst een gegeven som of verschil berekenen, daarna exact delen.']},
 'rk.g.022':{label:'Deelbaarheid en veelvouden',variants:['deelbaar','volgend-veelvoud'],tiers:['Delers 2, 5 en 10.','Delers 3 en 9: som van cijfers kan helpen.','Delers 4 en 8: eindcijfers bepalen de relatie.','Samengestelde delers 6 en 12: alle voorwaarden gelden.','Twee delers apart controleren bij dezelfde waarde; geen enkel criterium vervangen door het andere.']},
 'rk.g.023':{label:'Gemeenschappelijke delers en veelvouden',variants:['grootste-deler','kleinste-veelvoud'],tiers:['De ene waarde is een veelvoud van de andere.','Twee waarden met een gedeelde factor zonder volledige deelbaarheid.','Ook onderling ondeelbare waarden, afgewisseld met gedeelde factoren.','Drie waarden; combineer alle relaties.','Context: grootste gelijke groepsgrootte of eerste gezamenlijk terugkeermoment.']},
 'rk.g.026':{label:'Gemengde en onechte breuken omzetten',variants:['naar-breuk','naar-gemengd'],tiers:['Een geheel en een eenheidsbreuk.','Meerdere gehelen met een echte breuk.','Ook exacte gehele uitkomsten en rest nul.','Een verkleinbare rest vereenvoudigen.','Negatieve gemengde waarden: teken geldt voor het hele getal.']},
 'rk.g.033':{label:'Een breuk herhaald nemen',variants:['product','herhaling'],tiers:['Eenheidsbreuk enkele keren nemen.','Meerdere delen per herhaling, verkorten mogelijk.','Onechte breuk als herhaalde waarde, resultaat kan boven één liggen.','Gemengde waarde herhaald nemen.','Twee aantallen herhalingen combineren vóór het product.']},
 'rk.g.034':{label:'Breuken vermenigvuldigen',variants:['product','ontleden'],tiers:['Product van twee eenheidsbreuken.','Twee echte breuken met verschillende tellers.','Kruislings verkorten mogelijk.','Onechte en gemengde breukwaarden.','Getekende breukwaarden; twee negatieve factoren kunnen positief geven.']},
 'rk.g.035':{label:'Breuken delen',variants:['quotiënt','omkeerfactor'],tiers:['Hoeveel eenheidsbreuken passen in een breukwaarde; geheel quotiënt.','Een geheel delen door een echte breuk.','Echte breuken met een niet-geheel quotiënt.','Onechte en gemengde waarden delen.','Getekende breukwaarden; teken en omkeren afzonderlijk onderscheiden.']}
};
const pick=(r,x)=>x[r(0,x.length-1)];
const lcm=(a,b)=>a/gcd(a,b)*b;
const mixed=(n,d)=>{const sign=n<0?'-':'',v=Math.abs(n),w=Math.floor(v/d),rem=v%d;return w&&rem?`${sign}${w} ${rem}/${d}`:rem?`${sign}${rem}/${d}`:`${sign}${w}`;};
export function generate({skillId,tier=1,variant,seed=17}={}){
 const def=Object.hasOwn(definitions,skillId)?definitions[skillId]:null;
 if(!def||!Number.isInteger(tier)||tier<1||tier>5||!Number.isInteger(seed)||seed<0||seed>0xffffffff)throw Error('Ongeldige opgaveparameters');
 variant??=def.variants[seed%2];if(!def.variants.includes(variant))throw Error('Variant hoort niet bij vaardigheid');
 let mixedSeed=seed>>>0;mixedSeed=Math.imul(mixedSeed^(mixedSeed>>>16),0x45d9f3b);mixedSeed=Math.imul(mixedSeed^(mixedSeed>>>16),0x45d9f3b);const r=random(mixedSeed^(mixedSeed>>>16));
 const q={skillId,tier,variant,seed,generatorVersion,questionId:`4j:${skillId}:${tier}:${variant}:${seed}`,fields:[],expected:{},data:{},solution:[],hints:[],instruction:'Vul alle gelabelde vakken in. Exacte breuken en komma of punt mogen. Vereenvoudig alleen als dat gevraagd wordt.',primaryEvidenceEligible:false,automaticMasteryAllowed:false};
 const field=(id,label,value,feedback,kind='number',extra={})=>{q.fields.push({id,label,feedback,kind,...(kind==='choice'?{options:['ja','nee']}:{} )});q.expected[id]={kind,value:typeof value==='string'?value:text(value),...extra};};
 const num=(id,label,value,feedback)=>field(id,label,value,feedback);
 const frac=(id,label,value,feedback,extra={})=>field(id,label,value,feedback,'fraction',extra);
 const say=x=>q.solution.push(x);
 let strategy='';
 if(skillId==='rk.g.012'){
  let a=tier===1?r(2,9)*10:tier===2?r(2,8)*10+r(3,9):tier===3?r(2,8)*10+r(1,9):tier===4?r(1,8)*100+r(1,9):r(1,8)*100+r(4,8)*10+r(3,9),b=tier===2?r(4,9):tier<3?r(2,9):r(2,8)*10+r(tier===5?4:1,9);
  q.data={a,b};q.prompt=`Bereken ${a} × ${b}.`;
  if(variant==='deelproducten'){
   const low=a%10,mid=Math.floor(a/10)%10*10,high=Math.floor(a/100)*100;
   q.prompt+=` Gebruik de gegeven splitsing ${[high,mid,low].filter(x=>x>0).join(' + ')} van de eerste factor.`;
   for(const [id,value]of [['honderden',high],['tientallen',mid],['eenheden',low]])if(value>0){num(id,`${value} × ${b}`,R(value*b),'Houd de plaatswaarde van dit deelproduct vast.');say(`Deelproduct ${value} × ${b} = ${value*b}.`);}
  }
  num('uitkomst','Totaal product',R(a*b),'Tel de deelproducten op; controleer overdrachten en lege plaatsen.');strategy='Splits één factor in plaatswaarden; vermenigvuldig ieder deel en voeg de producten samen.';say(`${a} × ${b} = ${a*b}.`);
 }else if(skillId==='rk.g.014'){
  const divisor=tier<4?r(2,9):r(2,8)*10+r(1,9);let quotient=tier===1?r(2,9)*10:tier===2?r(1,8)*10+r(1,9):tier===3?r(1,8)*100+r(1,9):r(1,8)*10+r(1,9);if(tier===2){const possible=Array.from({length:89},(_,i)=>i+11).filter(x=>Math.floor(divisor*x/10)%divisor!==0);quotient=pick(r,possible);}const total=divisor*quotient;
  const offset=r(1,9)*divisor,subtract=seed%2===0;
  q.data={...(tier===5?{}:{total}),divisor,...(tier===5?{first:subtract?total+offset:total-offset,offset,operation:subtract?'-':'+'}:{})};
  q.prompt=tier===5?`Bereken eerst ${q.data.first} ${subtract?'−':'+'} ${offset}. Deel de uitkomst daarna door ${divisor}.`:`Bereken ${total} : ${divisor}. Het quotiënt is een heel getal; er is geen rest.`;
  if(tier===5){num('tussen','Uitkomst vóór delen',R(total),'Werk eerst de expliciete som of het verschil uit.');say(`Eerste bewerking: ${q.data.first} ${subtract?'−':'+'} ${offset} = ${total}.`);}
  num('uitkomst','Quotiënt',R(quotient),'Controleer of deler × quotiënt het te verdelen getal teruggeeft.');
  if(variant==='controle')num('terug','Controle: deler × jouw quotiënt',R(total),'Vermenigvuldig je quotiënt met de oorspronkelijke deler.');
  strategy='Zoek passende veelvouden van de deler. Houd een nulplaats in het quotiënt vast.';say(`${total} : ${divisor} = ${quotient}; controle ${divisor} × ${quotient} = ${total}.`);
 }else if(skillId==='rk.g.022'){
  const sets=[[2,5,10],[3,9],[4,8],[6,12],[3,4,6,8,9,12]],d=pick(r,sets[tier-1]),n=r(2,20)*d+r(0,d-1),other=tier===5?pick(r,sets[4].filter(x=>x!==d)):null;
  q.data={n,divisors:other?[d,other]:[d]};q.prompt=variant==='deelbaar'?`Onderzoek of ${n} deelbaar is door ${q.data.divisors.join(' en door ')}. Beoordeel elke deler apart.`:`Zoek voor elke deler ${q.data.divisors.join(' en ')} het kleinste veelvoud dat groter dan of gelijk aan ${n} is. Als ${n} al een veelvoud is, neem je ${n}.`;
  for(const divisor of q.data.divisors){const rem=n%divisor;
   if(variant==='deelbaar'){num('rest'+divisor,`Rest bij delen door ${divisor}`,R(rem),'Een getal is deelbaar als de rest nul is; de rest blijft kleiner dan de deler.');field('keuze'+divisor,`Deelbaar door ${divisor}?`,rem===0?'ja':'nee','Gebruik de rest van deze deler, niet die van de andere.','choice');}
   else num('veelvoud'+divisor,`Kleinste veelvoud van ${divisor} vanaf ${n}`,R(n+(divisor-rem)%divisor),'Zoek een veelvoud vanaf de grens. Een reeds passend grensgetal telt mee.');
   say(`${n} = ${Math.floor(n/divisor)} × ${divisor} + ${rem}; volgend veelvoud vanaf de grens is ${n+(divisor-rem)%divisor}.`);
  }
  strategy='Een deler past een geheel aantal keren als er niets overblijft. Voor het volgende veelvoud vul je de rest aan.';
 }else if(skillId==='rk.g.023'){
  const factor=r(2,6),a=r(2,5),b=r(6,9),numbers=tier===1?[factor,a*factor]:tier===2?pick(r,[[2,3],[2,5],[3,4],[3,5],[4,5]]).map(x=>x*factor):tier===3?pick(r,[[4,9],[6,9],[5,8],[5,10],[7,10],[7,14]]):tier===4?pick(r,[[2,3,5],[4,6,9],[3,5,7],[6,10,15]]).map(x=>x*factor):[a*factor,b*factor];
  if(seed%2)numbers.reverse();const big=numbers.map(BigInt),value=big.reduce(variant==='grootste-deler'?gcd:lcm);
  q.data={numbers,operation:variant==='grootste-deler'?'gcd':'lcm'};
  q.prompt=tier===5?(variant==='grootste-deler'?`Twee soorten materiaal zijn apart verpakt: ${numbers[0]} en ${numbers[1]} stuks. Maak per soort volle pakjes met dezelfde groepsgrootte, zonder rest. Wat is de grootste groepsgrootte?`:`Twee signalen starten samen op tijdstip 0. Ze herhalen elke ${numbers[0]} en ${numbers[1]} minuten. Na hoeveel minuten klinken ze voor het eerst weer samen?`):`Bepaal ${variant==='grootste-deler'?'de grootste positieve gemeenschappelijke deler':'het kleinste positieve gemeenschappelijke veelvoud'} van ${numbers.join(', ')}.`;
  num('uitkomst',variant==='grootste-deler'?'Grootste groepsgrootte / deler':'Eerste positief gezamenlijk veelvoud',R(value),'Een gemeenschappelijke deler past in alle waarden. Een gemeenschappelijk veelvoud bevat alle waarden een geheel aantal keren; kies de gevraagde uiterste waarde.');
  strategy=variant==='grootste-deler'?'Zoek factoren die in elke waarde passen; neem de grootste.':'Zoek positieve veelvouden die bij elke waarde passen; neem het kleinste.';say(`${variant} van ${numbers.join(', ')} is ${value}.`);
 }else if(skillId==='rk.g.026'){
  const d=pick(r,[3,4,5,6,8]),w=tier===1?1:r(1,5),remainder=tier===1?1:tier===3&&seed%2===0?0:tier===4?2:r(1,d-1),den=tier===4?d*2:d,sign=tier===5&&seed%2===0?-1:1,n=sign*(w*den+remainder),value=R(n,den),abs=R(Math.abs(n),den),whole=abs.n/abs.d,rest=R(abs.n%abs.d,abs.d);
  q.data={n,d:den};
  if(variant==='naar-breuk'){
   q.prompt=`Schrijf ${mixed(n,den)} als één breuk met noemer ${den}. Het minteken bij een gemengd getal geldt voor het hele getal. Ook een geheel schrijf je hier als breuk.`;
   frac('uitkomst',`Eén breuk met noemer ${den}`,value,'Vermenigvuldig het aantal gehelen met de noemer, tel de resterende delen erbij en pas daarna het teken toe.',{denominator:den});
  }else{
   q.prompt=`Zet ${n}/${den} om naar gehelen plus een echte breukrest. Vul het teken apart in als 1 voor positief en −1 voor negatief. Het teken geldt voor beide delen. Schrijf de breukrest volledig vereenvoudigd; bij rest nul schrijf je 0/1.`;
   num('teken','Teken: 1 of −1',R(sign),'Het teken hoort bij de hele waarde, niet alleen bij de rest.');num('gehelen','Aantal gehelen zonder teken',R(whole),'Deel de absolute teller door de noemer en tel alleen volle gehelen.');frac('rest','Niet-negatieve echte breukrest',rest,'Neem de overgebleven delen en vereenvoudig teller én noemer.',{simplified:true});
  }
  strategy='Elk geheel bevat evenveel delen als de noemer. Deel voor de omgekeerde richting de absolute teller door de noemer.';say(`${n}/${den} = ${mixed(n,den)}; teken ${sign}, ${whole} gehelen en rest ${text(rest)}.`);
 }else{
  let a,b,an,ad,bn,bd;
  if(skillId==='rk.g.033'){
   ad=pick(r,[3,4,5,6,8]);an=tier===1?1:tier===2?r(2,ad-1):tier===3?ad+r(1,ad-1):r(2,5)*ad+r(1,ad-1);const count=tier===2&&seed%11===0?0:r(2,7),extra=tier===5?r(1,5):0;
   a=R(an,ad);b=R(count+extra);q.data={an,ad,count,extra};q.prompt=variant==='herhaling'?`Je neemt ${tier>=4?mixed(an,ad):`${an}/${ad}`} liter per herhaling. Je herhaalt dit ${count}${extra?` + ${extra}`:''} keer. Hoeveel liter neem je in totaal?`:`Bereken ${tier>=4?`(${mixed(an,ad)})`:`${an}/${ad}`} × ${extra?`(${count} + ${extra})`:count}.`;
   if(extra)num('aantal','Totaal aantal herhalingen',b,'Tel de aantallen herhalingen op voordat je de breukwaarde herhaald neemt.');
   strategy='Neem de hele breukwaarde elke keer opnieuw. De noemer beschrijft de grootte van een deel.';
  }else if(skillId==='rk.g.034'){
   ad=pick(r,[3,4,5,7]);bd=pick(r,[3,4,5,8]);an=tier===1?1:tier===2?r(1,ad-1):tier===3?bd:tier===4?ad*r(1,3)+1:r(1,ad+2)*(seed%2?-1:1);bn=tier===1?1:tier===2?r(1,bd-1):tier===3?ad:tier===4?bd+1:r(1,bd+2)*(seed%3?-1:1);
   if(tier===3){an=2*r(1,5);ad=3*r(2,5);bn=3*r(1,4);bd=2*r(2,7);}
   if(tier===5&&seed%11===0)an=0;
   a=R(an,ad);b=R(bn,bd);q.data={an,ad,bn,bd};q.prompt=`Bereken (${tier===4?mixed(an,ad):`${an}/${ad}`}) × (${tier===4?mixed(bn,bd):`${bn}/${bd}`}).`;
   if(variant==='ontleden'){num('tellerproduct','Product van de oorspronkelijke tellers',R(an*bn),'Vermenigvuldig de tellers met behoud van de tekens.');num('noemerproduct','Product van de oorspronkelijke noemers',R(ad*bd),'Bij een product vermenigvuldig je de deelgroottes; tel de noemers niet op.');say(`Tellerproduct ${an} × ${bn} = ${an*bn}; noemerproduct ${ad} × ${bd} = ${ad*bd}.`);}
   strategy='Vermenigvuldig de tellers en de noemers. Je mag vooraf kruislings verkorten. Deze deelproductenroute geeft de structuur al aan.';
  }else{
   ad=pick(r,[3,4,5,7]);bd=pick(r,[3,4,5,8]);
   if(tier===1){an=r(1,ad-1);bn=1;bd=ad*r(2,5);}else if(tier===2){an=r(2,7);ad=1;bn=r(1,bd-1);}else if(tier===3){an=1;bn=2;bd=ad===3?4:3;}else if(tier===4){an=ad*r(1,3)+1;bn=bd+1;}else{an=r(1,ad+2)*(seed%2?-1:1);bn=r(1,bd+2)*(seed%3?-1:1);}
   if(tier===5&&seed%11===0)an=0;
   a=R(an,ad);b=R(bn,bd);q.data={an,ad,bn,bd};q.prompt=`Bereken (${tier===4?mixed(an,ad):`${an}/${ad}`}) : (${tier===4?mixed(bn,bd):`${bn}/${bd}`}). De deler is niet nul.`;
   if(variant==='omkeerfactor'){frac('factor','Omkeerfactor van alleen de deler',div(R(1),b),'Keer alleen de tweede breuk om, inclusief het teken.');say(`Omkeerfactor van ${text(b)} is ${text(div(R(1),b))}.`);}
   strategy='Delen door een niet-nulle breuk is vermenigvuldigen met de omgekeerde deler. Controleer: quotiënt × deler = deeltal.';
  }
  const value=skillId==='rk.g.035'?div(a,b):mul(a,b);
  frac('uitkomst','Exacte uitkomst',value,skillId==='rk.g.035'?'Keer alleen de deler om; controleer het resultaat door terug te vermenigvuldigen.':'Vermenigvuldig de hele breukwaarden. Houd de tekens en de noemers uit elkaar.');
  say(`${text(a)} ${skillId==='rk.g.035'?':':'×'} ${text(b)} = ${text(value)}.`);
 }
 const d=q.data;
 const steps={
  'rk.g.012':()=>`Splits ${d.a} in honderden, tientallen en eenheden. Vermenigvuldig elk niet-nul deel met ${d.b}.`,
  'rk.g.014':()=>`Zoek veelvouden van ${d.divisor}. Controleer telkens: aantal × ${d.divisor} past binnen ${'total' in d?d.total:'de waarde na de eerste bewerking'}.`,
  'rk.g.022':()=>`Deel ${d.n} door elke deler apart. Bereken hoeveel overblijft na alle volle groepen.`,
  'rk.g.023':()=>`Schrijf ${d.operation==='gcd'?'delers':'positieve veelvouden'} van ${d.numbers.join(', ')} op. Zoek wat bij alle waarden voorkomt.`,
  'rk.g.026':()=>`Reken met de absolute teller. Een heel getal bevat ${d.d} delen; pas het minteken pas toe op de hele waarde.`,
  'rk.g.033':()=>`Schrijf het product als (${d.an} × ${d.count+d.extra}) / ${d.ad}. Teller en noemer mogen samen verkleind worden.`,
  'rk.g.034':()=>`Bereken boven de streep ${d.an} × ${d.bn}, en onder de streep ${d.ad} × ${d.bd}. Let ook op de tekens.`,
  'rk.g.035':()=>`De omgekeerde deler is ${d.bd}/${d.bn}. Vermenigvuldig ${d.an}/${d.ad} daarmee. Deze hint geeft de omkeerstap al weg.`
 };
 q.hints=[strategy,steps[skillId](),'Uitwerking: '+q.solution.join(' ')];
 const identity=skillId==='rk.g.012'?[q.data.a,q.data.b].sort((a,b)=>a-b):skillId==='rk.g.023'?[...q.data.numbers].sort((a,b)=>a-b):q.data;
 q.features={contentKey:JSON.stringify([skillId,identity]),coverageKey:`t${tier}:${variant}`,representation:'text',primaryEvidenceEligible:false};
 return q;
}
