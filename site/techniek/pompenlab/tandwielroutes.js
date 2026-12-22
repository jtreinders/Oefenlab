// Vereenvoudigde doorsnede. De spelingsruimte is voor de leesbaarheid vergroot.
export const TANDWIEL = Object.freeze({x:280,boven:137,onder:247,tandtop:61,kamer:68,route:64});
const {x,boven,onder,kamer,route}=TANDWIEL;
const links=x-kamer,rechts=x+kamer;
export const KAMER = `M172 172 H${links} V${boven} A${kamer} ${kamer} 0 0 1 ${rechts} ${boven} V172 H390 V214 H${rechts} V${onder} A${kamer} ${kamer} 0 0 1 ${links} ${onder} V214 H172 Z`;
function routepunten(cy,bovenzijde){
  const arc=Array.from({length:25},(_,i)=>{
    const a=Math.PI+(bovenzijde?1:-1)*Math.PI*i/24;
    return [x+route*Math.cos(a),cy+route*Math.sin(a)].map(n=>Number(n.toFixed(3)));
  });
  return [[60,193],[x-route,193],...arc,[x+route,193],[571,193]];
}
export const TANDWIELROUTES = Object.freeze([routepunten(boven,true),routepunten(onder,false)]);
export const pad=punten=>'M'+punten.map(p=>p.join(' ')).join(' L');
