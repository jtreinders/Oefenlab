// Een deeltjesvenster met een pH erbij, voor Uitleg en voor de redeneervragen.
// De aantallen en de pH komen uit dezelfde rekenkern als Vrij proberen (buffer-engine).
import {createBuffer,addReagent,evaluate,PAIRS} from './buffer-engine.mjs';
import {maakBuffervenster,doelAantallen,hLabel} from './deeltjesbox.mjs';
const nl=(x,d=2)=>x.toFixed(d).replace('.',',');
const MMOL=.001, VOLUME=.2;
// Beginbuffer: 200 mL met 10 mmol HZ en 10 mmol Z⁻; één getekend deeltje is 1 mmol.
export const beginbuffer=(paar='azijn')=>createBuffer({pair:paar,concentration:.1,volume:VOLUME,baseFraction:.5});
export const voegToe=(s,wat,n)=>addReagent(s,wat,wat==='water'?n:n*MMOL);
// Sterk zuur in alleen water (zonder buffer), zelfde volume.
export const alleenWater=mmol=>({water:true,volume:VOLUME,nTotal:0,strongAcid:mmol*MMOL,strongBase:0});
export function bereken(s){
 if(!s.water)return evaluate(s);
 const h=Math.max(1e-7,s.strongAcid/s.volume);
 return {pH:-Math.log10(h),H:h,OH:1e-14/h,volume:s.volume,acidMoles:0,baseMoles:0};
}
export function maakVatbeeld({canvas,ph,telling,legenda}){
 const venster=maakBuffervenster(canvas);
 const {box}=venster,WATER=box.count('h2o');
 return {venster,
  // Nieuw begin: leeg vat, zodat er geen reactie of geel kringetje van daarvoor overblijft.
  begin(s){for(const p of [...box.P])box.remove(p);for(let i=0;i<WATER;i++)box.add('h2o');return this.toon(s);},
  toon(s,soort){
   const r=bereken(s),d=doelAantallen(s,r,{unit:MMOL,maxIon:20});
   venster.sync(d,soort);
   ph.textContent='pH '+nl(r.pH);
   const namen=s.water?null:PAIRS[s.pair];
   telling.textContent=[namen?`${d.hz} × ${namen.acid}`:'',namen?`${d.z} × ${namen.base}`:'',d.h?`${d.h} × los ${hLabel()}`:'',d.oh?`${d.oh} × los OH⁻`:''].filter(Boolean).join(' · ')||'alleen water';
   canvas.setAttribute('aria-label',`Deeltjesmodel: ${telling.textContent}, pH ${nl(r.pH)}`);
   const items=[['w','water'],...(namen?[['hz',namen.acid],['z',namen.base]]:[]),['h',hLabel()],...(d.cl?[['cl','Cl⁻']]:[]),...(d.na?[['na','Na⁺']]:[])];
   legenda.replaceChildren(...items.map(([k,t])=>{const sp=document.createElement('span'),i=document.createElement('i');i.className='pk '+k;sp.append(i,t);return sp;}));
   return r;
  }};
}
