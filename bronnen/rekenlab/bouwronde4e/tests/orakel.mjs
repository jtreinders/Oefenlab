// Onafhankelijk: geen imports van makers, centrale kern of corrector.
// Alle operanden komen uit de zichtbare tekst; eenheden uit eigen SI-definities.
const abs=n=>n<0n?-n:n;
export function fraction(n,d=1n){n=BigInt(n);d=BigInt(d);if(d===0n)throw Error('nulnoemer');if(d<0n){n=-n;d=-d;}let a=abs(n),b=d;while(b)[a,b]=[b,a%b];return {n:n/(a||1n),d:d/(a||1n)};}
export const plus=(a,b)=>fraction(a.n*b.d+b.n*a.d,a.d*b.d);
export const minus=(a,b)=>fraction(a.n*b.d-b.n*a.d,a.d*b.d);
export const times=(a,b)=>fraction(a.n*b.n,a.d*b.d);
export const over=(a,b)=>fraction(a.n*b.d,a.d*b.n);
export const eq=(a,b)=>a.n*b.d===b.n*a.d;
export const cmp=(a,b)=>a.n*b.d<b.n*a.d?-1:a.n*b.d>b.n*a.d?1:0;
export const raw=a=>`${a.n}/${a.d}`;
export function read(s){s=s.trim().replace(',','.');if(s.includes('/')){const a=s.split('/');return fraction(a[0],a[1]);}const a=s.split('.'),sign=s.startsWith('-')?-1n:1n;return fraction(sign*BigInt(a[0].replace('-','')+(a[1]||'')),10n**BigInt(a[1]?.length||0));}
const F=fraction;
const linear={mm:1n,cm:10n,dm:100n,m:1000n,km:1000000n};
// Surface/volume derived from independent linear dimensions, not maker tables.
function si(id,u){
 if(id==='rk.m.003')return linear[u];
 if(id==='rk.m.004')return {mg:1n,g:1000n,kg:1000000n,ton:1000000000n}[u];
 if(id==='rk.m.005')return {l:1000n,dl:100n,cl:10n,ml:1n}[u];
 if(id==='rk.m.006')return u==='ha'?10000n*linear.m**2n:linear[u.slice(0,-1)]**2n;
 if(id==='rk.m.007')return u==='l'?linear.dm**3n:u==='ml'?linear.cm**3n:linear[u.slice(0,-1)]**3n;
 if(id==='rk.m.021')return {s:1n,min:60n,uur:3600n}[u];
 throw Error('eenheid onbekend '+id+' '+u);
}
const amount='(-?\\d+(?:[.,]\\d+)?(?:/\\d+)?)',unit='([^\\s.]+)';
function match(p,re){const m=re.exec(p);if(!m)throw Error('Onbekende zichtbare taak: '+p);return m;}
const clockMinutes=s=>{const [h,m]=s.split(':').map(Number);if(h<0||h>23||m<0||m>59)throw Error('kloktijd');return h*60+m;};
const clock=n=>`${String(Math.floor((n%1440)/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
export function solve(q){
 const p=q.prompt,id=q.skillId;
 if(['rk.m.003','rk.m.004','rk.m.005','rk.m.006','rk.m.007'].includes(id)||id==='rk.m.021'&&p.startsWith('Reken ')){
  let m,value,target;
  if(p.startsWith('Reken ')){m=match(p,new RegExp(`^Reken ${amount} ${unit} om naar ${unit}\\.`));target=m[3];value=over(times(read(m[1]),F(si(id,m[2]))),F(si(id,target)));}
  else{
   m=match(p,new RegExp(`^(Voeg|Vergelijk) ${amount} ${unit} (?:en|met) ${amount} ${unit}(?: samen)?\\. Hoeveel ${unit}`));
   target=m[6];const a=times(read(m[2]),F(si(id,m[3]))),b=times(read(m[4]),F(si(id,m[5])));
   value=over(m[1]==='Voeg'?plus(a,b):minus(a,b),F(si(id,target)));
  }
  return {kind:'number',value,unit:target};
 }
 if(id==='rk.m.001'){
  // Semantische docentankers, geen import van maker of antwoordmodel.
  const anchors=[
   ['deur','lengte','m','rolmaat'],['munt','lengte','mm','schuifmaat met stap 0,1 mm'],['plank','lengte','cm','rolmaat van 3 m met millimeterstreepjes'],['etiket','lengte','cm','liniaal van 30 cm met stap 1 mm'],['plaatjes','lengte','mm','schuifmaat met stap 0,1 mm'],
   ['aardappelen','massa','kg','keukenweegschaal tot 5 kg'],['paperclip','massa','g','precisieweegschaal met stap 0,01 g'],['vrachtwagen','massa','ton','weegbrug'],['meelvoorraad','massa','kg','platformweegschaal tot 50 kg met stap 100 g'],['medicijn','massa','mg','laboratoriumbalans tot 1 g met stap 1 mg'],
   ['drinkbeker','inhoud','ml','maatbeker'],['limonade','inhoud','l','maatkan'],['opslagtank','inhoud','l','watermeter'],['parfumflesje','inhoud','ml','maatcilinder van 25 ml met stap 1 ml'],['vloeistof je voor een proef','inhoud','ml','doseerspuit van 5 ml met stap 0,1 ml']];
  const x=anchors.find(([needle])=>p.includes(needle));if(!x)throw Error('onbekend meetdoel');
  if(p.includes('rapportage-afspraak')){const name=match(p,/gebruik ([a-z]+)\./)[1],symbols={millimeter:'mm',centimeter:'cm',meter:'m',gram:'g',kilogram:'kg',milligram:'mg',ton:'ton',milliliter:'ml',liter:'l'};if(!symbols[name])throw Error('onbekende rapportage-eenheid');return {kind:'label',label:symbols[name]};}
  return {kind:'label',label:x[p.includes('Welke grootheid')?1:3]};
 }
 if(id==='rk.m.002'){
  const anchors=[
   ['deur is','lichaamslengte van een volwassene: ongeveer 1,8 m','1,5 tot 2,2 m'],['breedte van een lokaal','een grote stap: ongeveer 0,75 m','4 tot 8 m'],['potlood','lange kant van A4: ongeveer 30 cm','15 tot 25 cm'],['vier deuren','deurhoogte: ongeveer 2 m','7 tot 9 m'],['12 grote stappen','grote stap: 0,7 tot 0,8 m','8,4 tot 9,6 m'],
   ['volle literfles','een liter water: ongeveer 1 kg','0,9 tot 1,1 kg'],['schooltas','een pak suiker: ongeveer 1 kg','3 tot 7 kg'],['halfvol literpak','een liter water: ongeveer 1 kg','0,4 tot 0,6 kg'],['drie pakken suiker','een pak suiker: ongeveer 1 kg','2,8 tot 3,5 kg'],['Zes appels','een appel: 150 tot 200 g','900 tot 1200 g'],
   ['gewoon drinkglas','een drinkglas: ongeveer 250 ml','200 tot 300 ml'],['emmer','een melkpak: ongeveer 1 l','8 tot 12 l'],['ongeveer halfvol','een vol drinkglas: ongeveer 250 ml','100 tot 150 ml'],['vier drinkglazen','een drinkglas: ongeveer 250 ml','0,8 tot 1,2 l'],['Vijf kopjes','een kopje: 150 tot 200 ml','750 tot 1000 ml']];
  const x=anchors.find(([needle])=>p.includes(needle));if(!x)throw Error('onbekende schatsituatie');
  if(p.includes('Welke referentiemaat'))return {kind:'label',label:x[1]};
  // Bovengrenstaken onafhankelijk met BigInt uit zichtbare aantallen rekenen.
  const m=/^(Een gang vraagt (12)|Zes appels|Vijf kopjes)/.exec(p);
  if(m){const n=F(p.startsWith('Een gang')?12:p.startsWith('Zes')?6:5),bounds=match(p,/tussen (\d+(?:,\d+)?) en (\d+(?:,\d+)?) (ml|m|g)\b/);return {kind:'range',low:times(n,read(bounds[1])),high:times(n,read(bounds[2])),unit:bounds[3]};}
  return {kind:'label',label:x[2]};
 }
 if(id==='rk.m.010'){
  if(p.startsWith('In dit rekenmodel')){
   const m=match(p,new RegExp(`aflezing ${amount} ${unit}, afgerond op ${amount} ${unit}.*instrumentfout hoogstens ${amount} ${unit}`));
   if(m[2]!==m[4]||m[2]!==m[6])throw Error('eenheden');
   const radius=plus(over(read(m[3]),F(2)),read(m[5]));
   return {kind:'interval',low:minus(read(m[1]),radius),high:plus(read(m[1]),radius),unit:m[2]};
  }
  if(p.startsWith('Twee metingen')){
   const m=match(p,new RegExp(`Meting A: ${amount} ± ${amount} ${unit}\\. Meting B: ${amount} ± ${amount} ${unit}\\.`));
   if(m[3]!==m[6])throw Error('eenheden');
   // Vier intervaleindpunten rechtstreeks combineren, zonder makerformule.
   const minA=minus(read(m[1]),read(m[2])),maxA=plus(read(m[1]),read(m[2])),minB=minus(read(m[4]),read(m[5])),maxB=plus(read(m[4]),read(m[5]));
   const low=minus(minB,maxA),high=minus(maxB,minA);
   return {kind:'difference',low,high,unit:m[3],certain:cmp(minB,maxA)>0};
  }
  if(p.startsWith('Je meet')){
   const first=match(p,new RegExp(`(?:eerst )?ongeveer ${amount} ${unit}`));
   const both=p.includes('daarna'),second=both?match(p,new RegExp(`daarna ongeveer ${amount} ${unit}`)):null;
   const tolerance=match(p,new RegExp(`hoogstens ${amount} ${unit} zijn`));
   if(first[2]!==tolerance[2]||both&&second[2]!==first[2])throw Error('eenheden');
   const measurement=both&&cmp(read(second[1]),read(first[1]))>0?read(second[1]):read(first[1]);
   return {kind:'instrument',measurement,step:times(read(tolerance[1]),F(both?1:2)),unit:first[2]};
  }
  if(p.startsWith('Een maat')){const m=match(p,new RegExp(`afgerond op ${amount} ${unit}\\. Het resultaat is ${amount} ${unit}\\.`)),half=over(read(m[1]),F(2));if(m[2]!==m[4])throw Error('eenheden');return {kind:'interval',low:minus(read(m[3]),half),high:plus(read(m[3]),half),unit:m[2]};}
  const m=match(p,new RegExp(`ongeveer ${amount} ${unit} meten.*hoogstens ${amount} ${unit} hebben`));return {kind:'instrument',measurement:read(m[1]),step:read(m[3]),unit:m[2]};
 }
 if(id==='rk.m.021'){
  const start=clockMinutes(match(p,/Start: (\d{2}:\d{2})/)[1]);
  if(p.includes('Duur:')){const duration=Number(match(p,/Duur: (\d+) min/)[1]);return {kind:'label',label:clock(start+duration)};}
  const end=clockMinutes(match(p,/Einde: (\d{2}:\d{2})/)[1]),day=p.includes('volgende dag')?1440:0;return {kind:'number',value:F(end+day-start),unit:'min'};
 }
 if(id==='rk.v.024'){
  if(p.startsWith('De afstand')){const m=match(p,new RegExp(`afstand is ${amount} ${unit}\\. De reistijd is ${amount} ${unit}\\.`)),km=over(read(m[1]),F(m[2]==='m'?1000:1)),hours=over(read(m[3]),F(m[4]==='s'?3600:60));return {kind:'number',value:over(km,hours),unit:'km/uur'};}
  const speed=read(match(p,new RegExp(`snelheid ${amount} km/uur`))[1]);
  if(p.includes('De reistijd')){const m=match(p,new RegExp(`reistijd is ${amount} ${unit}\\. Hoeveel ${unit} wordt`)),seconds=times(read(m[1]),F(m[2]==='s'?1:60)),km=times(speed,over(seconds,F(3600)));return {kind:'number',value:times(km,F(m[3]==='m'?1000:1)),unit:m[3]};}
  const m=match(p,new RegExp(`afstand is ${amount} ${unit}\\. Hoeveel ${unit} duurt`)),km=over(read(m[1]),F(m[2]==='m'?1000:1));return {kind:'number',value:times(over(km,speed),F(m[3]==='s'?3600:60)),unit:m[3]};
 }
 if(id==='rk.v.025'){
  if(p.startsWith('Je koopt')){const m=match(p,new RegExp(`Je koopt ${amount} ${unit} [^ ]+ voor ${amount} euro.*per 1 ${unit} is`)),amountInRef=over(read(m[1]),F(m[4]==='m'?100:1000));return {kind:'number',value:over(read(m[3]),amountInRef),unit:'euro/'+m[4]};}
  const m=match(p,new RegExp(`kost ${amount} euro per 1 ${unit}\\.`)),rate=read(m[1]),factor=m[2]==='m'?100n:1000n;
  if(p.includes('Je koopt')){const n=match(p,new RegExp(`Je koopt ${amount} ${unit}\\.`));return {kind:'number',value:times(over(read(n[1]),F(factor)),rate),unit:'euro'};}
  const n=match(p,new RegExp(`Je betaalt ${amount} euro\\. Hoeveel ${unit} koop`));return {kind:'number',value:times(over(read(n[1]),rate),F(factor)),unit:n[2]};
 }
 throw Error('onbekend ID');
}
export function labelCorrect(solution,label){
 if(solution.kind==='label')return solution.label===label;
 if(solution.kind==='number'){const m=new RegExp(`^${amount} ${unit}$`).exec(label);return !!m&&m[2]===solution.unit&&eq(read(m[1]),solution.value);}
 if(solution.kind==='range'){const m=new RegExp(`^${amount} tot ${amount} ${unit}$`).exec(label);return !!m&&m[3]===solution.unit&&eq(read(m[1]),solution.low)&&eq(read(m[2]),solution.high);}
 if(solution.kind==='interval'){const m=new RegExp(`^${amount} ≤ werkelijke maat < ${amount} ${unit}$`).exec(label);return !!m&&m[3]===solution.unit&&eq(read(m[1]),solution.low)&&eq(read(m[2]),solution.high);}
 if(solution.kind==='difference'){
  const m=new RegExp(`^${amount} ≤ verschil ≤ ${amount} ${unit}; B is (zeker groter|niet zeker groter)$`).exec(label);
  return !!m&&m[3]===solution.unit&&eq(read(m[1]),solution.low)&&eq(read(m[2]),solution.high)&&(m[4]==='zeker groter')===solution.certain;
 }
 if(solution.kind==='instrument'){const m=new RegExp(`^Bereik 0–${amount} ${unit}; kleinste stap ${amount} ${unit}$`).exec(label);return !!m&&m[2]===solution.unit&&m[4]===solution.unit&&cmp(read(m[1]),solution.measurement)>=0&&cmp(read(m[3]),solution.step)<=0;}
 throw Error('onbekende antwoordvorm');
}
export function answerFromPublic(q,solution=solve(q)){
 if(q.data.options){const correct=q.data.options.filter(o=>labelCorrect(solution,o.label));if(correct.length!==1)throw Error('Niet precies één onafhankelijk juist antwoord: '+q.prompt);return correct[0].value;}
 if(solution.kind!=='number')throw Error('getal verwacht');return raw(solution.value);
}
