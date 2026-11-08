// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Urban & Street: uitsluitend de visuele kamerschil in de optionele proefmodus.
// Behoudt de originele kamer, deuren, collision geometry en plaatsingsregels.
import {project} from './world.js';
const p=(x,y,z=0)=>{const q=project(x,y);return `${Number(q.x.toFixed(2))},${Number((q.y-z).toFixed(2))}`;};
const poly=(pts,fill,extra='')=>`<polygon points="${pts.join(' ')}" fill="${fill}" ${extra}/>`;
// Uitsluitend onveranderlijke materiaalmarkup; maximaal zestien geometrieën.
// De dynamische basis (deuren, afwerking) wordt nooit opgeslagen in deze cache.
const materialCache=new Map();
export function urbanArchitecture(room,base,prefix,{hasWindow=false}={}){
 const {width:w,depth:d}=room;
 // Vervang uitsluitend materiaalkleuren in de gegenereerde architectuur.
 base=base.replaceAll('#c6a27b','#9c6744').replaceAll('#eee7d9','#bd7961')
 .replaceAll('#d9d1bf','#914a38').replaceAll('#c2cbb9','#bd7961')
 .replaceAll('#a8b5a0','#914a38').replaceAll('#9a7654','#55595e')
 .replaceAll('#c7dfd7','#b4dce6').replaceAll('#73967a','#667e90')
 .replaceAll('#faf7ed','#39434a').replaceAll('#e2c5a1','#5f3e2c');
 // Ondoorzichtige plankkleuren mogen de bestaande deurdrempels niet bedekken.
 const thresholds=(base.match(/<polygon[^>]*class="door-threshold"[^>]*\/>/g)??[]).join('');
 base=base.replace(/<polygon[^>]*class="door-threshold"[^>]*\/>/g,'');
 const key=JSON.stringify([w,d,prefix,hasWindow]);
 let overlay=materialCache.get(key);
 if(!overlay){
 let detail='';
 // Houten vloer: fijne nerven en lichte slijtage op afzonderlijke planken.
 const floor=[];
 for(let row=0,y=0;y<d;row++,y+=.4){
  let x=0,col=0;
  while(x<w){
   const seed=Math.abs(Math.sin(row*71.7+(col+1)*137.3)*4517.17)%1;
   const end=Math.min(w,x+(col===0?.55+seed*1.2:1.25+seed*.8)),edge=Math.min(d,y+.4);
   floor.push(poly([p(x,y),p(end,y),p(end,edge),p(x,edge)],['#b08053','#bc8a59','#a7764d','#c18e5e','#b17e50'][Math.floor(seed*5)]));
   floor.push(`<path d="M${p(x,y)}L${p(end,y)}M${p(x,y)}L${p(x,edge)}" fill="none" stroke="#5f3e2c" stroke-width=".65" opacity=".4"/>`);
   let grain='';
   for(const v of [.1,.24,.32]){
    const start=x+.04+seed*.13,stop=Math.max(start,end-.08);
    grain+=`M${p(start,y+v)}Q${p((start+stop)/2,y+v+seed*.05)} ${p(stop,y+v-.015)} `;
   }
   floor.push(`<path d="${grain}" fill="none" stroke="${seed>.5?'#edc28b':'#694b33'}" stroke-width=".5" opacity=".25"/>`);
   if(seed>.8&&end-x>.7)floor.push(`<path d="M${p(x+.22,y+.18)}Q${p(x+.4,y+.12)} ${p(x+.6,y+.18)}Q${p(x+.42,y+.23)} ${p(x+.22,y+.18)}" fill="none" stroke="#694b33" stroke-width=".45" opacity=".3"/>`);
   x=end;col++;
  }
 }
 const outline=[p(0,0),p(w,0),p(w,d),p(0,d)];
 detail+=`<clipPath id="${prefix}-urban-floor">${poly(outline,'white')}</clipPath><g clip-path="url(#${prefix}-urban-floor)">${floor.join('')}<path d="M${p(0,d)}L${p(0,0)}L${p(w,0)}" fill="none" stroke="#283237" stroke-width="9" opacity=".10"/>${hasWindow?`<defs><linearGradient id="${prefix}-urban-daylight" x2="1" y2="1"><stop stop-color="#fff3cf" stop-opacity=".13"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></linearGradient></defs>${poly([p(0,.8),p(0,3.25),p(Math.min(w,3.6),Math.min(d,4.8)),p(Math.min(w,3.6),2.1)],`url(#${prefix}-urban-daylight)`)}`:''}</g>`;
 detail+=`<path d="M${p(0,d)}L${p(w,d)}L${p(w,0)}" fill="none" stroke="#39434a" stroke-width="2"/>`;
 overlay=`<g pointer-events="none">${detail}</g>`;
 if(materialCache.size>=16)materialCache.delete(materialCache.keys().next().value);
 materialCache.set(key,overlay);
 }
 return base+overlay+thresholds;
}
