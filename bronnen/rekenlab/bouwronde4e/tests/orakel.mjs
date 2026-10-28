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
  const group=/hoogte|dikte|afstand|lengte|breedte/.test(p)?'lengte':/massa/.test(p)?'massa':'inhoud';
  if(p.includes('Welke grootheid'))return {kind:'label',label:group};
  const pairs=[['deur','m'],['munt','mm'],['dorpen','km'],['zwembaan','m'],['postzegel','cm'],['aardappelen','kg'],['paperclip','g'],['vrachtwagen','ton'],['meelvoorraad','kg'],['medicijn','mg'],['drinkbeker','ml'],['frisdrank','l'],['maatlepeltje','ml'],['watertank','l'],['parfum','ml']];
  const found=pairs.find(([needle])=>p.includes(needle));if(!found)throw Error('onbekend object');return {kind:'label',label:found[1]};
 }
 if(id==='rk.m.002'){
  const m=match(p,new RegExp(`ongeveer ${amount} ${unit}\\. De te schatten maat is ongeveer ${amount} keer`));
  const e=times(read(m[1]),read(m[3]));return p.includes('bandbreedte')?{kind:'range',low:times(e,F(9,10)),high:times(e,F(11,10)),unit:m[2]}:{kind:'number',value:e,unit:m[2]};
 }
 if(id==='rk.m.010'){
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
 if(solution.kind==='instrument'){const m=new RegExp(`^Bereik 0–${amount} ${unit}; kleinste stap ${amount} ${unit}$`).exec(label);return !!m&&m[2]===solution.unit&&m[4]===solution.unit&&cmp(read(m[1]),solution.measurement)>=0&&cmp(read(m[3]),solution.step)<=0;}
 throw Error('onbekende antwoordvorm');
}
export function answerFromPublic(q,solution=solve(q)){
 if(q.data.options){const correct=q.data.options.filter(o=>labelCorrect(solution,o.label));if(correct.length!==1)throw Error('Niet precies één onafhankelijk juist antwoord: '+q.prompt);return correct[0].value;}
 if(solution.kind!=='number')throw Error('getal verwacht');return raw(solution.value);
}
