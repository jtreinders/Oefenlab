// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Presentatie binnen de bestaande projectie. Geen nieuwe tegels of buitenbouwrechten.
import {project} from './world.js';
const p=(x,y,z=0)=>{const a=project(x,y);return `${a.x},${a.y-z}`;};
const poly=(a,fill,extra='')=>`<polygon points="${a.join(' ')}" fill="${fill}" ${extra}/>`;
export function cozyArchitecture(room,base,prefix){
 const {width:w,depth:d}=room;
 base=base.replaceAll('#c6a27b',`url(#${prefix}-oak)`).replaceAll('#eee7d9','#fff0d0').replaceAll('#d9d1bf','#d8c297').replaceAll('#c2cbb9','#9ab96b').replaceAll('#a8b5a0','#6e9147').replaceAll('#9a7654','#74411e').replaceAll('#73967a','#308937').replaceAll('#c7dfd7','#91dce4');
 const defs=`<defs><pattern id="${prefix}-oak" width="84" height="16" patternUnits="userSpaceOnUse" patternTransform="matrix(1 .5 -1 .5 300 100)"><rect width="84" height="16" fill="#dda454"/><path d="M0 0H84M42 0V16" stroke="#74411e" stroke-width="1"/><path d="M1 1H83" stroke="#ffe0a1"/><path d="M3 5Q24 2 40 6T81 5M2 11Q35 15 80 10M12 8q14-5 26 0q-14 4-26 0" fill="none" stroke="#a7672f" stroke-width=".6" opacity=".6"/></pattern></defs>`;
 let detail='';
 // Wall caps and exposed cut ends: physical thickness outside the original room.
 for(const side of [0,1]){const q=(t,z,out=0)=>side?p(t,-out,z):p(-out,t,z),n=side?w:d;
 detail+=poly([q(0,145),q(n,145),q(n,145,.18),q(0,145,.18)],'#fff7df','stroke="#ae9472" stroke-width=".6"');
 detail+=poly([q(n,0),q(n,145),q(n,145,.18),q(n,0,.18)],side?'#b89b73':'#e4d2ab');
 if(!base.includes('door-threshold'))detail+=`<path d="M${q(0,9)}L${q(n,9)}" stroke="#87562c" stroke-width="2"/><path d="M${q(0,11)}L${q(n,11)}" stroke="#fff3ce" stroke-width="2"/>`;
 }
 // Window reveal only where the canonical shell actually put a window.
 if(base.includes('#91dce4')){const q=(t,z,x=0)=>p(x,t,z);
 detail+=poly([q(.75,39),q(.75,117),q(.75,112,.12),q(.75,42,.12)],'#806944');
 detail+=poly([q(.75,39),q(3.3,39),q(3.3,39,.26),q(.75,39,.26)],'#edbd70','stroke="#74411e" stroke-width=".8"');
 detail+=`<path d="M${q(.82,113)}L${q(3.2,113)}M${q(.85,109)}L${q(.85,47)}" stroke="#fffbe8" stroke-width="2"/><path d="M${q(1,101)}L${q(1.55,79)}M${q(2.3,102)}L${q(2.7,88)}" stroke="#eaffff" stroke-width="3" opacity=".65"/>`;
 }
 // Vast raamgroen hoort bij de schil; het neemt geen plaatsbare vloertegels in.
 if(base.includes('#91dce4')){
  for(const at of [1.02,2.95]){
   detail+=poly([p(.07,at-.13,40),p(.24,at-.13,40),p(.24,at+.13,40),p(.07,at+.13,40)],'#883c23');
   detail+=poly([p(.24,at-.13,40),p(.24,at+.13,40),p(.21,at+.1,30),p(.1,at-.1,30)],'#c35d32','stroke="#883c23" stroke-width=".5"');
   detail+=`<path d="M${p(.15,at,40)}Q${p(.16,at-.08,55)} ${p(.12,at+.08,67)}" fill="none" stroke="#155e2c" stroke-width="1.1"/>`;
   for(let i=0;i<8;i++){
    const y=at+(i%2?1:-1)*(.12+i*.012),z=45+i*2.7,c=p(.14,at,z-4),tip=p(.12,y,z+6),left=p(.12,y-.1,z+3),right=p(.17,y+.07,z-1);
    detail+=`<path d="M${c}Q${left} ${tip}Q${right} ${c}Z" fill="${i%3?'#308937':'#82bd42'}" stroke="#155e2c" stroke-width=".4"/><path d="M${c}L${tip}" stroke="#b2d66a" stroke-width=".45"/>`;
   }
  }
 }
 // A masonry footing under the existing cut edge connects the room to the lawn.
 for(const [a,b] of [[[0,d],[w,d]],[[w,d],[w,0]]]){
 detail+=poly([p(...a, -12),p(...b,-12),p(...b,-20),p(...a,-20)],a[0]===b[0]?'#a89d7a':'#c8bb98','stroke="#7e745a" stroke-width=".6"');
 const count=(a[0]===b[0]?d:w)*2;for(let i=1;i<count;i++){const t=i/count,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;detail+=`<path d="M${p(x,y,-12)}L${p(x,y,-20)}" stroke="#81775e" stroke-width=".7"/>`;}
 }
 // Dunne mortelvoeg en lichte bovenzijde verbinden fundering met bestaand gras.
 detail+=`<path d="M${p(0,d,-13)}L${p(w,d,-13)}L${p(w,0,-13)}" fill="none" stroke="#eee0ba" stroke-width="1.2"/>`;
 // Floor contact follows both rear walls, rather than a floating shadow ellipse.
 detail+=`<path d="M${p(0,d)}L${p(0,0)}L${p(w,0)}" fill="none" stroke="#603b1c" stroke-opacity=".19" stroke-width="9"/>`;
 detail+=poly([p(.3,1),p(.3,2.8),p(Math.min(w,3.3),Math.min(d,4.3)),p(Math.min(w,3.3),Math.min(d,2.5))],'#fff5bc','opacity=".13" pointer-events="none"');
 return defs+base+`<g pointer-events="none">${detail}</g>`;
}
