// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Urban & Street: uitsluitend de visuele kamerschil in de optionele proefmodus.
// Behoudt de originele kamer, deuren, collision geometry en plaatsingsregels.
import {project} from './world.js';
const p=(x,y,z=0)=>{const q=project(x,y);return `${q.x},${q.y-z}`;};
const poly=(pts,fill,extra='')=>`<polygon points="${pts.join(' ')}" fill="${fill}" ${extra}/>`;
export function urbanArchitecture(room,base,prefix,{hasWindow=false}={}){
 const {width:w,depth:d}=room;
 // Vervang uitsluitend materiaalkleuren in de gegenereerde architectuur.
 base=base.replaceAll('#c6a27b','#9c6744').replaceAll('#eee7d9','#bd7961')
 .replaceAll('#d9d1bf','#914a38').replaceAll('#c2cbb9','#bd7961')
 .replaceAll('#a8b5a0','#914a38').replaceAll('#9a7654','#55595e')
 .replaceAll('#c7dfd7','#b4dce6').replaceAll('#73967a','#667e90')
 .replaceAll('#faf7ed','#39434a').replaceAll('#e2c5a1','#5f3e2c');
 let detail='';
 // Houten vloer: fijne nerven en lichte slijtage op afzonderlijke planken.
 const floor=[];
 for(let row=0,y=0;y<d;row++,y+=.4){
  for(let col=0,x=0;x<w;col++,x+=1.8){
   const end=Math.min(w,x+1.8),edge=Math.min(d,y+.4);
   floor.push(poly([p(x,y),p(end,y),p(end,edge),p(x,edge)],(row+col)%3===0?'#e5bb86':'#513b2c',`opacity="${(row+col)%3===0?'.065':'.035'}"`));
   if((row+col)%4===0)floor.push(`<path d="M${p(x+.12,y+.17)}Q${p((x+end)/2,y+.28)} ${p(end-.12,y+.18)}" fill="none" stroke="#513b2c" stroke-width=".55" opacity=".25"/>`);
  }
 }
 for(let y=.12;y<d;y+=.4){
  floor.push(`<path d="M${p(.08,y)}L${p(w-.08,y)}" stroke="#d8a36d" stroke-width=".55" opacity=".55"/>`);
  for(let x=.3;x<w;x+=1.8)floor.push(`<path d="M${p(x,y)}L${p(x,Math.min(d,y+.4))}" stroke="#5f3e2c" stroke-width=".65" opacity=".4"/>`);
 }
 const outline=[p(0,0),p(w,0),p(w,d),p(0,d)];
 detail+=`<clipPath id="${prefix}-urban-floor">${poly(outline,'white')}</clipPath><g clip-path="url(#${prefix}-urban-floor)">${floor.join('')}${hasWindow?`<defs><linearGradient id="${prefix}-urban-daylight" x2="1" y2="1"><stop stop-color="#fff3cf" stop-opacity=".13"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></linearGradient></defs>${poly([p(0,.8),p(0,3.25),p(Math.min(w,3.6),Math.min(d,4.8)),p(Math.min(w,3.6),2.1)],`url(#${prefix}-urban-daylight)`)}`:''}</g>`;
 detail+=`<path d="M${p(0,d)}L${p(w,d)}L${p(w,0)}" fill="none" stroke="#39434a" stroke-width="2"/>`;
 return base+`<g pointer-events="none">${detail}</g>`;
}
