// Onafhankelijk: leest uitsluitend zichtbare tekst; geen maker- of kernimports.
const pair=s=>{const xs=s.split(':').map(x=>x.trim());const scale=xs.some(x=>x.includes(','));return xs.map(x=>BigInt(x.includes(',')?x.replace(',',''):x+(scale?'0':'')));};
const eq=(a,b)=>a[0]*b[1]===a[1]*b[0];
export function oracle(q){
 const p=q.prompt;
 if(q.skillId==='rk.v.001'){
  const a=+p.match(/(\d+) rode/)[1],b=+p.match(/(\d+) blauwe/)[1],d=+(p.match(/(\d+) groene/)?.[1]||0),whole=/rode deel|groep is hier het geheel/.test(p),selected=/rode en blauwe samen/.test(p)||(/groep is hier het geheel/.test(p)&&d>0&&+p.match(/rood is \d+ van (\d+)/)[1]===a+b),reverse=/verhouding blauw/.test(p);
  const label=q.variant==='referentie'?(whole?(selected?'de rode en blauwe samen':'alle kleuren samen'):(reverse?'de rode groep':'de blauwe groep')):whole?`${a} van ${a+b+(selected?0:d)}`:reverse?`${b} : ${a}`:`${a} : ${b}`;
  return q.data.options.find(o=>o.label===label)?.value;
 }
 if(q.skillId==='rk.v.002'){
  const base=pair(p.match(/verhouding ([\d,]+ : [\d,]+)/)[1]);
  const options=q.data.options.filter(o=>eq(pair(o.label),base)===!p.includes('niet gelijkwaardig'));
  if(options.length!==1)throw Error('Geen unieke verhouding');return options[0].value;
 }
 if(q.skillId==='rk.v.003'){
  const lines=p.split('\n'),a=BigInt(lines[1].split('|')[1].trim()),b=BigInt(lines[2].split('|')[1].trim());
  if(p.includes('Werk eerst de bovenste rij')){const up=lines[1].split('|').slice(1).map(s=>s.trim()),low=lines[2].split('|').slice(1).map(s=>s.trim());const factors=p.includes('Geef de schaalfactor');return [...up.flatMap((s,i)=>s==='?'?[factors?`${BigInt(low[i])}/${b}`:`${BigInt(low[i])*a}/${b}`]:[]),...low.flatMap((s,i)=>s==='?'?[factors?`${BigInt(up[i])}/${a}`:`${BigInt(up[i])*b}/${a}`]:[])];}
  const upper=lines[1].split('|')[2].trim(),lower=lines[2].split('|')[2].trim();
  if(p.includes('Welke schaalfactor'))return `${BigInt(lower)}/${b}`;
  return upper==='?'?`${BigInt(lower)*a}/${b}`:`${BigInt(upper)*b}/${a}`;
 }
 const [a,b]=[...p.matchAll(/\d+/g)].slice(0,2).map(m=>BigInt(m[0]));
 const wanted=p.match(/voor ([\d/]+)/)[1].split('/').map(BigInt),inverse=/per (euro|meter|gram)/.test(p);
 const n=inverse?a:b,d=inverse?b:a;
 return [`${n}/${d}`,`${n*wanted[0]}/${d*(wanted[1]??1n)}`].join(';');
}
