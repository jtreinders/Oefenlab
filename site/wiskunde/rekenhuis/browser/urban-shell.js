// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Urban & Street: uitsluitend de visuele kamerschil in de optionele proefmodus.
// Behoudt de originele kamer, deuren, collision geometry en plaatsingsregels.
import {project} from './world.js';
const p=(x,y,z=0)=>{const q=project(x,y);return `${q.x},${q.y-z}`;};
const poly=(pts,fill,extra='')=>`<polygon points="${pts.join(' ')}" fill="${fill}" ${extra}/>`;
export function urbanArchitecture(room,base,prefix){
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
 for(let y=.12;y<d;y+=.4){
  floor.push(`<path d="M${p(.08,y)}L${p(w-.08,y)}" stroke="#d8a36d" stroke-width=".55" opacity=".55"/>`);
  for(let x=.3;x<w;x+=1.8)floor.push(`<path d="M${p(x,y)}L${p(x,Math.min(d,y+.4))}" stroke="#5f3e2c" stroke-width=".65" opacity=".4"/>`);
 }
 const outline=[p(0,0),p(w,0),p(w,d),p(0,d)];
 detail+=`<clipPath id="${prefix}-urban-floor">${poly(outline,'white')}</clipPath><g clip-path="url(#${prefix}-urban-floor)">${floor.join('')}</g>`;
 detail+=`<path d="M${p(0,d)}L${p(w,d)}L${p(w,0)}" fill="none" stroke="#39434a" stroke-width="2"/>`;
 return base+`<g pointer-events="none">${detail}</g>`;
}
