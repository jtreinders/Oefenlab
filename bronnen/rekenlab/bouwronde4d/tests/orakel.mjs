// Onafhankelijke BigInt-breuken, uitsluitend zichtbare Nederlandse taaktekst.
// Geen imports: ook geen maker-, kern-, check- of metadata-afhankelijkheid.
export function frac(s){s=String(s).trim().replace(',','.');if(s.includes('/'))return s.split('/').map(BigInt);const [a,b='']=s.split('.');return [BigInt(a+b),10n**BigInt(b.length)];}
const plus=([a,b],[c,d])=>[a*d+c*b,b*d],minus=([a,b],[c,d])=>[a*d-c*b,b*d],times=([a,b],[c,d])=>[a*c,b*d],over=([a,b],[c,d])=>[a*d,b*c];
const hundred=[100n,1n],one=[1n,1n],out=([a,b])=>{let x=a<0n?-a:a,y=b;while(y)[x,y]=[y,x%y];return `${a/(x||1n)}/${b/(x||1n)}`;},factor=p=>plus(one,over(p,hundred));
export const equivalent=(a,b)=>{const [n,d]=frac(a),[x,y]=frac(b);return n*y===x*d;};
export function oracle(q){
 const p=q.prompt,read=re=>{const m=p.match(re);if(!m)throw Error('Orakel kan tekst niet lezen: '+p);return frac(m[1]);};let vals,kind;
 if(p.includes('Achtereenvolgende veranderingen:')){
  kind='keten';const old=read(/beginprijs is ([\d/,]+) euro/),ps=p.match(/veranderingen: (.*?)%\./)[1].split('%; ').map(frac),f=ps.reduce((x,y)=>times(x,factor(y)),one);vals=[times(old,f),times(minus(f,one),hundred)];
 }else if(p.includes('het aandeel')||p.includes('Het oude aandeel')){
  kind='punten';const reverse=p.includes('jaar B'),old=read(reverse?/jaar B is het aandeel ([\d/,]+)%/:/oude aandeel is ([\d/,]+)%/),end=read(reverse?/jaar A is het aandeel ([\d/,]+)%/:/nieuwe aandeel is ([\d/,]+)%/),delta=minus(end,old);vals=[delta,times(over(delta,old),hundred)];
 }else if(p.includes('Na een')){
  kind='terug';let percent=read(/van ([\d/,]+)%/);if(p.includes('korting'))percent=times(percent,[-1n,1n]);const f=factor(percent),end=read(/nieuwe prijs ([\d/,]+) euro/);vals=[f,over(end,f)];
 }else if(p.includes('De oude waarde')){
  kind='verschil';const old=read(/oude waarde is ([\d/,]+) euro/),end=read(/nieuwe waarde is ([\d/,]+) euro/);vals=[old,times(over(minus(end,old),old),hundred)];
 }else{
  kind='toepassen';const old=read(/oude prijs is ([\d/,]+) euro/);let f;
  if(p.includes('resteert'))f=over(read(/resteert ([\d/,]+)%/),hundred);
  else {let percent=read(/met ([\d/,]+)%/);if(p.includes('daalt'))percent=times(percent,[-1n,1n]);f=factor(percent);}
  vals=[f,times(old,f)];
 }
 if(!q.data.options)return vals.map(out).join(';');
 // Semantische toets op bewerking en basis; geen vergelijking met verborgen antwoord.
 const predicates={keten:l=>l.startsWith('Vermenigvuldig de groeifactoren.'),punten:l=>l.includes('door het percentage bij de start'),terug:l=>l.includes('Deel de nieuwe prijs door deze factor'),verschil:l=>l.includes('nieuw min oud en deel door oud'),toepassen:l=>l.includes('percentage na de verandering gedeeld door 100')};
 const found=q.data.options.filter(o=>predicates[kind](o.label));if(found.length!==1)throw Error('Geen unieke redenering');return found[0].value;
}
