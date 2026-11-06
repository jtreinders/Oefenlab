// Onafhankelijke fixed-point rekenweg; leest uitsluitend publieke gegevens.
// Alle generatorgegevens hebben maximaal vier decimalen. Geen makerhelpers.
const scale=10000n;
const n=s=>{const [a,b='']=s.replace(',','.').split('.');if(b.length>4)throw Error('Orakelprecisie');return BigInt(a)*scale+BigInt(b.padEnd(4,'0'))*(a.startsWith('-')?-1n:1n);};
const out=x=>`${x}/${scale}`;
export function solve(p){
 const d=p.data,s={};const set=(k,x)=>s[k]=typeof x==='bigint'?out(x):x;
 if(d.scale){const x=d.scale,step=(n(x.end)-n(x.start))/BigInt(x.count);set('step',step);set('value',n(x.start)+step*BigInt(x.mark));}
 if(d.round){const x=d.round,value=n(x.raw)-n(x.offset),step=n(x.step),low=value/step*step,high=low+step;if(s.corrected!==undefined||p.fields.some(f=>f.id==='corrected'))set('corrected',value);set('lower',low);set('upper',high);set('reported',value-low<high-value?low:high);}
 if(d.interval){const x=d.interval,lo=n(x.value)-n(x.error),hi=n(x.value)+n(x.error);set('low',lo);set('high',hi);if(x.candidate!==null)set('possible',n(x.candidate)>=lo&&n(x.candidate)<=hi?'ja':'nee');else set('width',hi-lo);}
 if(d.combination){const x=d.combination,half=n(x.step)/2n;set('rounding',half);set('low',n(x.value)-half-n(x.error));set('high',n(x.value)+half+n(x.error));set('closed','nee');}
 if(d.budget){const x=d.budget,remaining=n(x.budget)-n(x.error);set('remaining',remaining);set('step',2n*remaining);}
 if(d.difference){const x=d.difference,minB=n(x.b)-n(x.eb),maxA=n(x.a)+n(x.ea);set('minB',minB);set('maxA',maxA);set('low',minB-maxA);set('high',n(x.b)+n(x.eb)-(n(x.a)-n(x.ea)));set('certain',minB>maxA?'ja':'nee');}
 if(d.instruments){const x=d.instruments;for(const t of x.tools){const bound=n(t.step)+2n*n(t.error);set(`${t.id}bound`,bound);set(`${t.id}range`,n(t.min)<=n(x.a)&&n(t.max)>=n(x.b)?'ja':'nee');set(`${t.id}budget`,bound<=n(x.budget)?'ja':'nee');}}
 return s;
}
