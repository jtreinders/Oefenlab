// Onafhankelijk: uitsluitend publieke tekst en opties. Geen imports van makers,
// rekenkern, metadata, privéantwoord, RNG of centrale controle.
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const norm=(n,d)=>{if(d<0n){n=-n;d=-d;}const g=gcd(n,d)||1n;return {n:n/g,d:d/g};};
export function F(x){const s=String(x).replace(',','.');if(s.includes('/')){const [n,d]=s.split('/').map(BigInt);return norm(n,d);}const digits=s.split('.')[1]?.length||0;return norm(BigInt(s.replace('.','')),10n**BigInt(digits));}
export const add=(a,b)=>norm(a.n*b.d+b.n*a.d,a.d*b.d);
export const sub=(a,b)=>norm(a.n*b.d-b.n*a.d,a.d*b.d);
export const mul=(a,b)=>norm(a.n*b.n,a.d*b.d);
export const div=(a,b)=>norm(a.n*b.d,a.d*b.n);
export const cmp=(a,b)=>a.n*b.d<b.n*a.d?-1:a.n*b.d>b.n*a.d?1:0;
export const raw=x=>x.d===1n?String(x.n):`${x.n}/${x.d}`;
const eq=(a,b)=>cmp(a,b)===0;
const number='(-?\\d+(?:[,.]\\d+)?)';
function match(p,pattern){const m=p.match(new RegExp(pattern));if(!m)throw Error('Onleesbare publieke gegevens: '+pattern+'\n'+p);return m;}
const unitDimension={mm:'lengte',cm:'lengte',m:'lengte',mg:'massa',g:'massa',kg:'massa',ml:'inhoud',cl:'inhoud',l:'inhoud'};
const scales={mm:F(1),cm:F(10),m:F(1000),mg:F('0.001'),g:F(1),kg:F(1000),ml:F(1),cl:F(10),l:F(1000)};
export function equivalent(a,u,b,v){return unitDimension[u]===unitDimension[v]&&eq(mul(F(a),scales[u]),mul(F(b),scales[v]));}
export function suitable(instrument,low,high,resolution){return cmp(instrument.min,low)<=0&&cmp(instrument.max,high)>=0&&cmp(instrument.step,resolution)<=0;}
export function difference(a,ea,b,eb){return [sub(sub(b,eb),add(a,ea)),sub(add(b,eb),sub(a,ea))];}
const numeric=value=>({values:[value]});
const choices=accept=>({accept});
const endpoints=(label)=>match(label,number+' ≤ (?:werkelijke waarde|B − A) (≤|<) '+number);
export function solve(p){
 const text=p.prompt;
 if(text.startsWith('Je wilt weten')){
  const dim=/dikte|breedte|lengte/.test(text)?'lengte':/zwaar/.test(text)?'massa':'inhoud';
  return choices(label=>label.includes(' — ')?label.split(' — ')[0]===dim&&unitDimension[label.split(' — ')[1]]===dim:label===dim);
 }
 if(text.startsWith('Je meet ')&&text.includes('meetkaartje')){
  const m=match(text,'verwachte maat is '+number+' (mm|cm|m|mg|g|kg|ml|cl|l)\\b');
  return choices(unit=>{if(unitDimension[unit]!==unitDimension[m[2]])return false;const value=div(mul(F(m[1]),scales[m[2]]),scales[unit]);return cmp(value,F(10))>=0&&cmp(value,F(100))<=0;});
 }
 if(text.startsWith('Op een kaart')){
  const m=match(text,'Op een kaart staat '+number+' (\\w+)'),a=match(text,'Kaart A vermeldt '+number+' (\\w+)'),b=match(text,'Kaart B vermeldt '+number+' (\\w+)');
  const aa=equivalent(m[1],m[2],a[1],a[2]),bb=equivalent(m[1],m[2],b[1],b[2]);
  return choices(label=>label===(aa&&bb?'A en B':aa?'Alleen A':'Alleen B'));
 }
 if(text.startsWith('Je meet ')&&text.includes('doelband')){
  const band=match(text,'doelband '+number+'–'+number),req=match(text,'hoogstens '+number);
  const specs=[...text.matchAll(new RegExp('([ABC]): bereik '+number+'–'+number+' \\w+; resolutie \\(kleinste afleesstap\\) '+number+' \\w+; meettijd (\\d+) s','g'))].map(m=>({id:m[1],min:F(m[2]),max:F(m[3]),step:F(m[4]),time:Number(m[5])}));
  if(specs.length!==3)throw Error('Drie volledige specificaties vereist');
  const ok=specs.filter(x=>suitable(x,F(band[1]),F(band[2]),F(req[1])));
  if(text.includes('snelst')){const best=[...ok].sort((a,b)=>a.time-b.time)[0];return choices(label=>label.startsWith(best.id+',')&&label.includes(ok.map(x=>x.id).sort().join(' en ')+' voldoen'));}
  return choices(label=>label===ok.map(x=>x.id).sort().join(' en '));
 }
 if(text.includes('Maak eerst zelf een meetplan')){
  const e=F(match(text,'Instrument A:.*?totale foutgrens(?: per aflezing)? '+number)[1]);
  if(text.includes('gezamenlijke maat'))return numeric(div(e,F(match(text,'deel je door (\\d+)')[1])));
  return numeric(add(e,e));
 }
 if(text.startsWith('Een meetschaal')){
  const m=match(text,'heeft (\\d+) gelijke intervallen van label '+number+' tot label '+number),step=div(sub(F(m[3]),F(m[2])),F(m[1]));
  if(text.includes('Hoe groot'))return numeric(step);
  const index=F(match(text,'op het (\\d+)e streepje')[1]);return numeric(add(F(m[2]),mul(index,step)));
 }
 if(text.startsWith('Een instrument heeft resolutie')){
  const step=F(match(text,'resolutie '+number)[1]),x=F(match(text,'referentiewaarde is '+number)[1]),ratio=div(x,step);
  const nearest=(2n*ratio.n+ratio.d)/(2n*ratio.d),value=mul(norm(nearest,1n),step);
  if(p.answerForm==='number')return numeric(value);
  return choices(label=>eq(F(match(label,'^'+number)[1]),value));
 }
 if(text.startsWith('Meting:')){
  const m=match(text,'Meting: '+number+' ± '+number),lo=sub(F(m[1]),F(m[2])),hi=add(F(m[1]),F(m[2]));
  if(p.answerForm==='sequence')return {values:[lo,hi]};
  const x=F(match(text,'werkelijke waarde '+number)[1]),yes=cmp(x,lo)>=0&&cmp(x,hi)<=0;
  return choices(label=>label===(yes?'Ja, binnen het gesloten interval':'Nee, buiten het gesloten interval'));
 }
 if(text.startsWith('Aflezing')){
  const a=F(match(text,'Aflezing '+number)[1]),step=F(match(text,'resolutie '+number)[1]),e=F(match(text,'maximaal '+number)[1]),radius=add(div(step,F(2)),e);
  return choices(label=>{const m=endpoints(label);return eq(F(m[1]),sub(a,radius))&&m[2]==='<'&&eq(F(m[3]),add(a,radius));});
 }
 if(text.startsWith('Voor één meting')){
  const tolerance=F(match(text,'hoogstens '+number)[1]),e=F(match(text,'instrumentfout is maximaal '+number)[1]);return numeric(mul(sub(tolerance,e),F(2)));
 }
 if(text.startsWith('A =')){
  const m=match(text,'A = '+number+' ± '+number+' \\w+; B = '+number+' ± '+number),[lo,hi]=difference(F(m[1]),F(m[2]),F(m[3]),F(m[4])),certain=cmp(lo,F(0))>0;
  return choices(label=>{const z=endpoints(label);return eq(F(z[1]),lo)&&eq(F(z[3]),hi)&&label.endsWith(certain?'B is aantoonbaar groter':'B is niet aantoonbaar groter');});
 }
 if(text.startsWith('Je meet eerst')){
  const m=match(text,'eerst '+number+' en daarna '+number),budget=F(match(text,'hoogstens '+number)[1]),max=cmp(F(m[1]),F(m[2]))>0?F(m[1]):F(m[2]);
  return choices(label=>{const z=match(label,'bereik '+number+'–'+number+' \\w+; resolutie '+number+' \\w+; aparte foutgrens per aflezing '+number);return cmp(F(z[1]),F(m[1]))<=0&&cmp(F(z[2]),max)>=0&&cmp(add(F(z[3]),mul(F(2),F(z[4]))),budget)<=0;});
 }
 throw Error('Onbekende zichtbare taak: '+text);
}
export function answers(p,solution=solve(p)){
 if(solution.accept)return p.data.options.filter(o=>solution.accept(o.label)).map(o=>o.value);
 return [solution.values.map(raw).join(';')];
}
// Alleen eindige decimalen exact uitschrijven; nooit een breuk afgerond accepteren.
export function decimal(x){let scale=1n,places=0;while(scale%x.d!==0n&&places<12){scale*=10n;places++;}if(scale%x.d!==0n)return null;const n=x.n*scale/x.d,digits=String(n<0n?-n:n).padStart(places+1,'0');return (n<0n?'-':'')+(places?digits.slice(0,-places)+','+digits.slice(-places):digits);}
