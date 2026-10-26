import {createBuffer,evaluate} from './buffer-engine.mjs';
export const pKa=4.76, Ka=10**-pKa;
export function titrate(c, added=0){
 for(const k of ['volume','acid','base','titrant']) if(!Number.isFinite(c[k])||c[k]<0) throw new RangeError('Ongeldige invoer');
 if(c.volume<=0||c.titrant<=0||!['buffer','weak','strong'].includes(c.kind)||!Number.isFinite(added)||added<0||added>50) throw new RangeError('Ongeldige titratie');
 const volume=(c.volume+added)/1000, nOH=c.titrant*added/1000, nAcid=c.acid*c.volume/1000;
 let r;
 if(c.kind==='strong'||c.acid+(c.kind==='buffer'?c.base:0)===0){
  const d=((c.kind==='strong'?nAcid:0)-nOH)/volume;
  const H=d>=0?(d+Math.hypot(d,2e-7))/2:2e-14/(Math.hypot(d,2e-7)-d);
  r={pH:-Math.log10(H),H,OH:1e-14/H,acid:0,base:0,ratio:null,bufferRegion:false};
 }else{
  const base=c.kind==='buffer'?c.base:0;
  const s=createBuffer({concentration:c.acid+base,volume:c.volume/1000,baseFraction:base/(c.acid+base)});
  r=evaluate({...s,volume,strongBase:nOH});
 }
 return {...r,volume,added,Na:((c.kind==='buffer'?c.base*c.volume/1000:0)+nOH)/volume,Cl:c.kind==='strong'?nAcid/volume:0,equivalence:nAcid/c.titrant*1000,progress:nAcid?Math.min(1,nOH/nAcid):1,exhausted:nOH>=nAcid};
}
export function curves(c){return Array.from({length:201},(_,i)=>titrate(c,i/4));}
export function comparison(c){return {...c,kind:'weak',acid:c.acid+c.base,base:0};}
