// Onafhankelijk BigInt-orakel: uitsluitend publieke leerlingtekst/opties.
// Geen imports uit generatoren, corrector of rationale kern.
const gcd=(a,b)=>{a=a<0n?-a:a;while(b)[a,b]=[b,a%b];return a||1n;};
export function frac(s){const [a,b='1']=String(s).trim().split('/');return [BigInt(a),BigInt(b)];}
export const norm=([n,d])=>{if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return `${n/g}/${d/g}`;};
const mul=([a,b],[c,d])=>[a*c,b*d],div=([a,b],[c,d])=>[a*d,b*c],sub=([a,b],[c,d])=>[a*d-c*b,b*d],eq=(a,b)=>a[0]*b[1]===b[0]*a[1];
const option=(q,predicate)=>{const found=q.data.options.filter(o=>predicate(o.label));if(found.length!==1)throw Error('Geen unieke juiste optie: '+q.prompt);return found[0].value;};
export function oracle(q){
 const p=q.prompt;
 if(p.includes('Aantal eenheden |')){
  const pairs=[...p.matchAll(/^(\d+) \| ([\d/]+)$/gm)].map(m=>[frac(m[1]),frac(m[2])]);
  const ratios=pairs.map(([a,b])=>div(b,a)),yes=ratios.every(x=>eq(x,ratios[0]));
  if(p.includes('Welke uitleg klopt?'))return option(q,label=>yes?label==='Ja, de prijs per eenheid blijft bij alle paren gelijk.':p.includes('startkosten en')?label==='Nee, door de vaste startkosten verandert de prijs per eenheid.':label==='Nee, minstens één paar heeft een andere prijs per eenheid.');
  return option(q,label=>label===(yes?'Ja':'Nee'));
 }
 if(p.includes('deel bekend.')){
  const f=frac(p.match(/is ([\d/]+) deel bekend/)[1]),part=frac(p.match(/Dat deel is ([\d/]+)/)[1]),whole=div(part,f);
  return p.includes('toevoegen')?[norm(whole),norm(sub(whole,part))].join(';'):norm(whole);
 }
 const begin=frac(p.match(/Beginhoeveelheid: ([\d/]+)/)[1]);
 if(p.includes('Welke schaalfactor'))return norm(div(frac(p.match(/Eindhoeveelheid: ([\d/]+)/)[1]),begin));
 const f=frac(p.match(/Schaalfactor: ([\d/]+)/)[1]),end=mul(begin,f),small=f[0]<f[1];
 if(p.includes('verandering (eind min begin)'))return [norm(end),norm(sub(end,begin))].join(';');
 if(p.includes('Welke uitspraak'))return option(q,label=>label===`De hoeveelheid wordt ${small?'kleiner':'groter'}, want de factor is ${small?'kleiner':'groter'} dan 1.`);
 return option(q,label=>{const m=label.match(/^De optelling klopt niet\. Je moet vermenigvuldigen; de eindhoeveelheid is ([\d/]+)/);return !!m&&eq(frac(m[1]),end);});
}
export function equivalent(a,b){return norm(frac(a))===norm(frac(b));}
