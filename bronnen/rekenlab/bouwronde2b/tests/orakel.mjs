// Onafhankelijk: geen imports, leest uitsluitend de zichtbare Nederlandse opgave.
export function value(s){
 s=String(s);if(s.includes('/')){const [n,d]=s.split('/');return [BigInt(n),BigInt(d)];}
 const [n,f='']=s.replace(',','.').split('.');return [BigInt(n+f),10n**BigInt(f.length)];
}
export const same=(a,b)=>a[0]*b[1]===b[0]*a[1];
const times=(a,b)=>[a[0]*b[0],a[1]*b[1]];
const over=(a,b)=>[a[0]*b[1],a[1]*b[0]];
const plus=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]];
export function round(a,p){
 const scale=10n**BigInt(p),whole=a[0]*scale/a[1],rest=a[0]*scale%a[1];
 return [whole+(rest*2n>=a[1]?1n:0n),scale];
}
export function read(prompt){
 let m,answer,a,b,op;
 if((m=/Vul de ontbrekende factor in: ([\d,]+) × … = ([\d,]+)/.exec(prompt))){a=value(m[1]);b=value(m[2]);answer=over(b,a);op='missing';}
 else if((m=/(?:Bereken|Schat) ([\d,]+) ([×:]) ([\d,]+)/.exec(prompt))){a=value(m[1]);b=value(m[3]);op=m[2];answer=op==='×'?times(a,b):over(a,b);}
 else if((m=/Een lintstuk is ([\d,]+) meter lang. Je gebruikt ([\d,]+)/.exec(prompt))){a=value(m[2]);b=value(m[1]);answer=times(a,b);op='×';}
 else if((m=/Je koopt ([\d,]+) kilogram appels voor ([\d,]+)/.exec(prompt))){a=value(m[1]);b=value(m[2]);answer=times(a,b);op='×';}
 else if((m=/Je gebruikt ([\d,]+) liter verf per vierkante meter. Je verft ([\d,]+)/.exec(prompt))){a=value(m[1]);b=value(m[2]);answer=times(a,b);op='×';}
 else if((m=/Je verdeelt ([\d,]+) liter sap in porties van ([\d,]+)/.exec(prompt))){a=value(m[1]);b=value(m[2]);answer=over(a,b);op=':';}
 else if((m=/(?:Zet|Benader) (\d+\/\d+)/.exec(prompt))){a=value(m[1]);answer=a;op='fraction';}
 else if((m=/Schrijf ([\d,]+) als een zo eenvoudig mogelijke breuk/.exec(prompt))){a=value(m[1]);answer=a;op='to-fraction';}
 else if((m=/…\/(\d+) = ([\d,]+)/.exec(prompt))){a=value(m[2]);b=value(m[1]);answer=times(a,b);op='equivalent';}
 else throw Error('Onbekende vraag: '+prompt);
 const exact=answer;
 const precision=/Rond (?:het product )?af op (een heel getal|één decimaal|twee decimalen|drie decimalen|\d+ decimalen)/.exec(prompt)?.[1];
 const places=precision===undefined?null:({'een heel getal':0,'één decimaal':1,'twee decimalen':2,'drie decimalen':3}[precision]??Number(precision.split(' ')[0]));
 if(places!==null)answer=round(answer,places);
 return {answer,exact,a,b,op,places};
}
export function wrong(prompt,code){
 const {answer,a,b,op,exact,places}=read(prompt);
 switch(code){
 case 'rounding-neighbour':{const floor=exact[0]/exact[1];return [[same(answer,[floor,1n])?floor+1n:floor,1n]];}
 case 'decimal-shift':return [times(answer,[10n,1n]),over(answer,[10n,1n]),over(answer,[100n,1n])];
 case 'one-sided-shift':return [over(answer,[10n,1n])];
 case 'multiply-add':return [plus(a,b)];
 case 'wrong-inverse':return [times(a,b)];
 case 'divide-as-multiply':return [times(a,b)];
 case 'truncate':return [[exact[0]*10n**BigInt(places)/exact[1],10n**BigInt(places)]];
 case 'fraction-inverted':return [[a[1],a[0]]];
 default:throw Error('Onbekend foutpatroon '+code+' bij '+op);
 }
}
