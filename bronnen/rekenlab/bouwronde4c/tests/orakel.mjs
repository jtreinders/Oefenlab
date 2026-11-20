// Onafhankelijke exacte BigInt-reconstructie uit uitsluitend publieke tekst.
// Geen imports uit makers, rationale kern of corrector.
export function fraction(s){
 s=String(s).trim().replace(',','.');
 if(s.includes('/'))return s.split('/').map(BigInt);
 const [a,b='']=s.split('.');return [BigInt(a+b),10n**BigInt(b.length)];
}
const mul=([a,b],[c,d])=>[a*c,b*d],div=([a,b],[c,d])=>[a*d,b*c];
export const same=(a,b)=>{const [n,d]=fraction(a),[x,y]=fraction(b);return n*y===x*d;};
const out=([n,d])=>`${n}/${d}`;
function choose(q,predicate){const os=q.data.options.filter(o=>predicate(o.label));if(os.length!==1)throw Error('Orakel vindt geen uniek antwoord: '+q.prompt);return os[0].value;}
export function oracle(q){
 const p=q.prompt;
 if(p.startsWith('De referentie is')){
  const percent=Number(p.match(/We beschrijven ([\d.,]+)%/)[1].replace(',','.'));
  if(p.includes('Welke hoeveelheid')){const ref=p.match(/^De referentie is (.*?)\. /)[1];return choose(q,l=>l===`100% is ${ref}.`);}
  if(p.includes('betekenis van het overige deel'))return choose(q,l=>l===`Het overige deel is ${100-percent} honderdsten van hetzelfde geheel.`);
  const rel=percent<100?'minder dan':percent===100?'evenveel als':'meer dan';
  return choose(q,l=>l===`${String(percent).replace('.',',')}% betekent ${String(percent).replace('.',',')} honderdsten van het genoemde geheel; dat is ${rel} één geheel.`);
 }
 if(p.includes('gelijke eenheden.')){
  const d=p.match(/referentie (\d+) gelijke/)[1],n=p.match(/deel is (\d+) eenheden/)[1],f=div(fraction(n),fraction(d)),percent=mul(f,[100n,1n]);
  if(!q.data.options)return [out(f),String(Number(n)/Number(d)).replace('.',','),n,d,out(percent)].join(';');
  return choose(q,l=>{const xs=l.split(' ; ');return xs.length===4&&same(xs[0],out(f))&&same(xs[1],out(f))&&xs[2]===`${n}:${d}`&&same(xs[3].replace('%',''),out(percent));});
 }
 let vals;
 if(p.includes('onbekende referentievoorraad')){
  const percent=fraction(p.match(/is ([\d/]+)% bekend/)[1]),part=fraction(p.match(/procentdeel is ([\d/]+)/)[1]),one=div(part,percent);vals=[one,mul(one,[100n,1n])];
 }else{
  const whole=fraction(p.match(/referentievoorraad is ([\d/]+)/)[1]);
  if(p.includes('gevraagde deel is'))vals=[whole,div(mul(whole,fraction(p.match(/gevraagde deel is ([\d/]+)%/)[1])),[100n,1n])];
  else vals=[whole,div(mul(fraction(p.match(/vergelijken deel is ([\d/]+)/)[1]),[100n,1n]),whole)];
 }
 if(!q.data.options)return vals.map(out).join(';');
 return choose(q,l=>{const m=l.match(/: ([\d/]+) ; ([\d/]+)\./);return m&&same(m[1],out(vals[0]))&&same(m[2],out(vals[1]));});
}
