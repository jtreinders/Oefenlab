// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {project} from './world.js';
// Vaste 2:1-spelprojectie; materiaalpixels komen rechtstreeks uit de kamerplaat #402.
export function retroArchitecture(room,id='retro'){
 const w=room.width,d=room.depth;
 const p=(x,y,z=0)=>{const q=project(x,y);return `${q.x},${q.y-z}`;};
 const poly=(pts,fill,extra='')=>`<polygon points="${pts.join(' ')}" fill="${fill}" ${extra}/>`;
 const floor=[p(0,0),p(w,0),p(w,d),p(0,d)];
 let s=`<defs><filter id="${id}-contact" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="3"/></filter><pattern id="${id}-wood" width="140" height="24" patternUnits="userSpaceOnUse" patternTransform="matrix(1 .5 -1 .5 300 100)"><image href="assets/retro-trial/walnut.webp" width="140" height="24" preserveAspectRatio="none"/></pattern><pattern id="${id}-plaster" width="35" height="40" patternUnits="userSpaceOnUse"><image href="assets/retro-trial/wall.webp" width="35" height="40" preserveAspectRatio="none"/></pattern><linearGradient id="${id}-wash" x2="0" y2="1"><stop stop-color="#efc27c" stop-opacity=".1"/><stop offset="1" stop-color="#0b2024" stop-opacity=".5"/></linearGradient><radialGradient id="${id}-light"><stop stop-color="#ffc87c" stop-opacity=".3"/><stop offset="1" stop-color="#ffc87c" stop-opacity="0"/></radialGradient></defs>`;
 s+=`<ellipse cx="300" cy="285" rx="250" ry="92" fill="#142c30" opacity=".12"/>`;
 s+=poly([p(0,d),p(w,d),p(w,0),p(w,0,-14),p(w,d,-14),p(0,d,-14)],'#603824');
 for(const side of ['west','north']){
  const n=side==='west'?d:w;
  const q=(t,z)=>side==='west'?p(0,t,z):p(t,0,z);
  const wall=[q(0,0),q(n,0),q(n,145),q(0,145)];
  s+=poly(wall,`url(#${id}-plaster)`)+poly(wall,side==='west'?'#153b3c':'#102c30','opacity=".74"');
  for(let t=.5;t<n;t+=.5)s+=`<path d="M${q(t,8)}L${q(t,139)}" stroke="#cfaa70" stroke-opacity=".08" stroke-width=".65"/>`;
  for(const [z,c,sw] of [[3,'#b38850',5],[134,'#a74630',9],[134,'#f69054',4],[134,'#ffe0a0',1.8],[145,'#8e613b',3]])s+=`<path d="M${q(0,z)}L${q(n,z)}" stroke="${c}" stroke-width="${sw}" fill="none"/>`;
  // Wandlichtbak: decoratie, geen verzonnen catalogusartikel.
  const tr=side==='west'?'matrix(1 -.5 0 1 88 69)':'matrix(1 .5 0 1 345 -4)';
  s+=`<g transform="${tr}"><rect width="106" height="61" rx="5" fill="#201e20" stroke="#b58c53" stroke-width="3"/><rect x="5" y="5" width="96" height="51" rx="2" fill="#e8c28b"/><path d="M7 47L52 12L99 47M7 18L52 43L99 18" fill="none" stroke="#c36545" stroke-width="10"/><rect x="10" y="20" width="86" height="24" rx="3" fill="#173c40"/><text x="53" y="36" text-anchor="middle" fill="#ffe3a7" font-size="12" font-weight="bold" font-family="monospace">${side==='west'?'RETRO':'ARCADE'}</text></g>`;
 }
 s+=poly(floor,`url(#${id}-wood)`)+poly(floor,`url(#${id}-wash)`);
 // Centrale tweekleurige vloerinleg volgt dezelfde tegelprojectie.
 for(let x=1;x<w-1;x+=.5)for(let y=1;y<d-1;y+=.5){s+=poly([p(x,y),p(x+.5,y),p(x+.5,y+.5),p(x,y+.5)],(Math.round(x*2+y*2)%2)?'#d2a16c':'#9b563d','opacity=".68" stroke="#e8bb7a" stroke-width=".35"');}
 s+=`<ellipse cx="300" cy="212" rx="210" ry="105" fill="url(#${id}-light)"/><path d="M${p(0,d)}L${p(w,d)}L${p(w,0)}" fill="none" stroke="#d3a366" stroke-width="2"/>`;
 return s;
}
