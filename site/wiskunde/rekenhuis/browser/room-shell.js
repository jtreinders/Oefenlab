// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {collectieAfwerking} from './config.js';
import {groningenActive} from './groningen-finishes.js';
import {groningenWall,groningenWindow,groningenBadge} from './groningen-render.js';
import {cozyArchitecture} from './cozy-shell.js';
import {urbanArchitecture} from './urban-shell.js';
import {project,hasWestWindow} from './world.js';
const p=(x,y,z=0)=>{const q=project(x,y);return `${q.x},${q.y-z}`;};
const polygon=(points,fill,extra='')=>`<polygon points="${points.join(' ')}" fill="${fill}" ${extra}/>`;
// Alleen een presentatiekopie: opgeslagen stijlen en oude saves blijven intact.
export function presentationRoom(room,profile,style=room.style){
 return {...room,style:profile==='urban-trial'&&['cozy-nature','urban-street'].includes(style)?'urban-street':style};
}
// Architectuurtekening op dezelfde 80 × 40-projectie; meubelafbeeldingen worden nooit meegeschaald.
export function roomShell(room,world,prefix='room',profile='standard'){
 const urban=profile==='urban-trial'&&room.style==='urban-street';
 const {width:w,depth:d}=room,dark=room.style==='hardcore-gaming';
 const clubFloor=groningenActive(room,'floor'),customFloor=collectieAfwerking[room.floorFinish],customWall=collectieAfwerking[room.wallFinish],customWindow=collectieAfwerking[room.windowFinish];
 const floor=clubFloor?'#aa8054':customFloor?.color??{oak:'#c6a27b',ash:'#ded3b9',dark:'#696763'}[room.floorFinish]??'#c6a27b';
 const wall=customWall?.color??{cream:'#eee7d9',sage:'#c2cbb9',charcoal:'#41464a'}[room.wallFinish]??'#eee7d9',shade=customWall?.accent??{cream:'#d9d1bf',sage:'#a8b5a0',charcoal:'#30363b'}[room.wallFinish]??'#d9d1bf',trim=room.wallFinish==='charcoal'?'#69747b':'#faf7ed';
 const outline=[p(0,0),p(w,0),p(w,d),p(0,d)],defs=`<defs><clipPath id="${prefix}-floor">${polygon(outline,'white')}</clipPath><linearGradient id="${prefix}-wall" x2="1" y2="1"><stop stop-color="${wall}"/><stop offset="1" stop-color="${shade}"/></linearGradient></defs>`;
 let svg=defs+polygon([p(0,d),p(w,d),p(w,0),p(w,0,-12),p(w,d,-12),p(0,d,-12)],dark?'#272d32':'#9a7654');
 let hasWindow=false;
 const doors=(world.doors??[]).filter(c=>c.from===room.id||c.to===room.id);
 for(const side of ['west','north']){
  const n=side==='west'?d:w,edge=side==='west'?room.x:room.y,axis=side==='west'?'x':'y',origin=side==='west'?room.y:room.x;
  const openings=doors.filter(c=>c.axis===axis&&c.line===edge).map(c=>({...c,start:c.at-origin,end:c.at-origin+c.width})).sort((a,b)=>a.start-b.start);
  const q=(t,z)=>side==='west'?p(0,t,z):p(t,0,z);
  const segment=(start,end,bottom=0,top=145)=>{
   const shape=[q(start,bottom),q(end,bottom),q(end,top),q(start,top)];
   const groningen=groningenWall(room,side,q,start,end,bottom,top,prefix);if(groningen)return groningen;
   if(customWall){
    let out=polygon(shape,wall,'data-collectiewand="'+room.wallFinish+'"');
    const lo=Math.max(0,bottom),hi=Math.min(41,top);
    if(hi>lo)out+=polygon([q(start,lo),q(end,lo),q(end,hi),q(start,hi)],shade);
    for(let t=start+.62;t<end;t+=.62)if(hi>lo)out+=`<path d="M${q(t,lo)}L${q(t,hi)}" stroke="#151b20" opacity=".19" stroke-width=".8"/>`;
    return out;
   }
   if(!urban)return polygon(shape,`url(#${prefix}-wall)`,'stroke="'+wall+'" stroke-width=".6"');
   // Texture belongs to each solid wall segment, before window and door trim.
   const id=`${prefix}-urban-${side}-${start}-${bottom}`;
   let texture='';
   if(side==='north')for(let row=0,z=bottom;z<top;row++,z+=16){
    for(let col=-1,t=start-(row%2)*.42;t<end;col++,t+=.84){
     const a=t+.025,b=t+.815,lo=z+1,hi=Math.min(top,z+15);
     const seed=Math.abs(Math.sin((row+1)*127.1+(col+3)*311.7)*43758.5453)%1;
     const color=['#ad513c','#b4634c','#a35442','#b15d47','#a65340'][Math.floor(seed*5)];
     texture+=polygon([q(a,lo),q(b,lo),q(b,hi),q(a,hi)],color,'stroke="#773f32" stroke-opacity=".28" stroke-width=".55"');
     if(seed>.7)texture+=`<path d="M${q(a+.06,hi-2)}L${q(Math.min(b,a+.18+seed*.35),hi-2)}" stroke="#edb398" stroke-width=".6" opacity=".3"/>`;
    }
   }
   else{
    texture+=polygon(shape,`url(#${id}-concrete)`);
    // Rustige betonstructuur als hergebruikt patroon, geen filter of honderden DOM-spikkels.
    texture+=polygon(shape,`url(#${id}-grain)`);
    for(let t=start+.85;t<end;t+=1.65)texture+=`<path d="M${q(t,bottom)}L${q(t,top)}" stroke="#60696e" stroke-width=".6" opacity=".25"/>`;
    for(const z of [44,96])if(z>bottom&&z<top)texture+=`<path d="M${q(start,z)}L${q(end,z)}" stroke="#c6c5c0" stroke-width=".65" opacity=".3"/>`;
   }
   return polygon(shape,side==='north'?'#ad513c':'#858789')+`<defs><linearGradient id="${id}-concrete" x2=".8" y2="1"><stop stop-color="#b0b1ac" stop-opacity=".55"/><stop offset=".5" stop-color="#a4a8a5" stop-opacity=".2"/><stop offset="1" stop-color="#555e63" stop-opacity=".2"/></linearGradient><clipPath id="${id}">${polygon(shape,'white')}</clipPath><pattern id="${id}-grain" width="47" height="41" patternUnits="userSpaceOnUse"><path d="M2 5l4 1m11 7l3-1M7 17l2-.5m22 13l3-.5m-19 3l2 .5m14-28l2-1" stroke="#e1ded5" stroke-width=".6" opacity=".2"/><path d="M13 3l2 .5m-12 9l3-.5" stroke="#464d50" stroke-width=".7" opacity=".14"/><path d="M0 1h23v18H0Z" fill="#c6c5c0" opacity=".035"/></pattern></defs><g clip-path="url(#${id})">${texture}</g>`;
  };
  let cursor=0;
  for(const c of openings){svg+=segment(cursor,c.start)+segment(c.start,c.end,91);svg+=`<path d="M${q(c.start,0)}L${q(c.start,91)}L${q(c.end,91)}L${q(c.end,0)}" stroke="${trim}" stroke-width="5" fill="none"/>`;
   if(c.kind==='door'){const inset=c.start+.12;svg+=polygon([q(inset,2),q(inset,86),side==='west'?p(.28,c.end-.14,86):p(c.end-.14,.28,86),side==='west'?p(.28,c.end-.14,2):p(c.end-.14,.28,2)],dark?'#4b5157':'#b78c61','stroke="'+trim+'" stroke-width="1"');}
   cursor=c.end;
  }
  svg+=segment(cursor,n);
  svg+=`<path d="M${q(0,145)}L${q(n,145)}" stroke="${trim}" stroke-width="3"/>`;
  for(const [a,b]of [[0,...openings.map(c=>c.end)],[...openings.map(c=>c.start),n]].reduce((pairs,arr,i)=>i?pairs.map((pair,j)=>[pair[0],arr[j]]):arr.map(a=>[a]),[]))svg+=`<path d="M${q(a,3)}L${q(b,3)}" stroke="${trim}" stroke-width="6"/>`;
  // Een raam staat alleen op een ononderbroken buiten-/achterwand, nooit over een deur.
  if(side==='west'&&hasWestWindow(room,world)){
   hasWindow=true;
   if(groningenActive(room,'window'))svg+=groningenWindow(room,q);
   else if(customWindow){
    const glass=[q(.75,39),q(3.3,39),q(3.3,117),q(.75,117)],a=project(0,.75),b=project(0,3.3);
    svg+=`<g data-collectieraam="${room.windowFinish}" pointer-events="none"><defs><clipPath id="${prefix}-uitzicht">${polygon(glass,'white')}</clipPath></defs><g clip-path="url(#${prefix}-uitzicht)"><image href="${customWindow.group.view}" x="${b.x}" y="${b.y-117}" width="${a.x-b.x}" height="129" preserveAspectRatio="none"/></g>${polygon(glass,'none','stroke="'+trim+'" stroke-width="6"')}<path d="M${q(2.03,39)}L${q(2.03,117)}" stroke="${trim}" stroke-width="2.8"/></g>`;
   }
   else{
   const glass=[q(.75,39),q(3.3,39),q(3.3,117),q(.75,117)];svg+=polygon(glass,'#c7dfd7',`stroke="${trim}" stroke-width="7"`);
   svg+=polygon([q(.85,43),q(3.2,43),q(3.2,74),q(2.5,88),q(1.7,62),q(1.25,83),q(.85,72)],'#73967a');
   svg+=`<path d="M${q(2.02,39)}L${q(2.02,117)}M${q(.75,78)}L${q(3.3,78)}" stroke="${trim}" stroke-width="3"/>`;
   if(urban){
    // Glasreflectie en diepe dagkanten blijven binnen de bestaande raamopening.
    svg+=polygon([q(.85,44),q(1.04,44),q(2.9,112),q(2.65,112)],'#f6f7e9','opacity=".22"');
    svg+=polygon([q(.75,39),q(.75,117),q(.88,111),q(.88,44)],'#26343a','opacity=".55"');
    svg+=polygon([q(.75,117),q(3.3,117),q(3.16,111),q(.88,111)],'#d4d7d2','opacity=".7"');
    svg+=`<path d="M${q(.68,35)}L${q(.68,121)}L${q(3.37,121)}" fill="none" stroke="#20272c" stroke-width="2" opacity=".6"/>`;
    svg+=polygon([q(.65,35),q(3.4,35),p(.2,3.4,33),p(.2,.65,33)],'#a9a9a2','stroke="#55595e" stroke-width=".7"');
    svg+=polygon([p(.2,.65,33),p(.2,3.4,33),p(.2,3.4,29),p(.2,.65,29)],'#6d7575');
   }
  }
  }
  if(side==='north')svg+=groningenBadge(room,q);
  if(dark&&!groningenActive(room,'wall'))svg+=`<path d="M${q(0,130)}L${q(n,130)}" stroke="#8e2728" stroke-width="2.5"/>`;
 }
 svg+=polygon(outline,floor,customFloor?'data-collectievloer="'+room.floorFinish+'"':'');
 if(clubFloor){
  svg+=`<g data-groningen-floor="oak" clip-path="url(#${prefix}-floor)" pointer-events="none"><image x="0" y="0" width="${w}" height="${d}" href="assets/groningen-parket.webp" preserveAspectRatio="none" transform="matrix(40 20 -40 20 300 100)"/></g>`;
 }
 let boards='';
 const step=customFloor&&/(?:tegel|plavui|beton|steen|terrazzo|marmer)/i.test(customFloor.name)?1:.4;
 for(let row=0;!urban&&!clubFloor&&row<d/step;row++){const y=row*step;boards+=`<path d="M${p(0,y)}L${p(w,y)}" stroke="#594736" stroke-opacity=".26" stroke-width=".7"/>`;
  for(let n=0;n<Math.ceil(w/2);n++){const x=(row*.73+n*2.1)%w;boards+=`<path d="M${p(x,y)}L${p(x,Math.min(d,y+step))}" stroke="#594736" stroke-opacity=".2" stroke-width=".7"/>`;}
  for(let line=1;line<4;line++){const a=project(.04,y+line*.08),b=project(w-.04,y+line*.08);boards+=`<path d="M${a.x} ${a.y}Q${(a.x+b.x)/2+7} ${(a.y+b.y)/2-2} ${b.x} ${b.y}" stroke="#fff2d2" stroke-opacity=".2" fill="none" stroke-width=".5"/>`;}
 }
 svg+=`<g clip-path="url(#${prefix}-floor)">${boards}</g>`;
 for(const c of doors){const a=c.at-(c.axis==='x'?room.y:room.x),x=c.axis==='x'?(c.line===room.x?0:w-.1):a,y=c.axis==='y'?(c.line===room.y?0:d-.1):a;svg+=polygon([p(x,y),p(x+(c.axis==='y'?c.width:.1),y),p(x+(c.axis==='y'?c.width:.1),y+(c.axis==='x'?c.width:.1)),p(x,y+(c.axis==='x'?c.width:.1))],dark?'#c1c9cc':'#e8d3a8','class="door-threshold"');}
 svg+=`<path d="M${p(0,d)}L${p(w,d)}L${p(w,0)}" fill="none" stroke="${dark?'#8b9295':'#e2c5a1'}" stroke-width="2"/>`;
 return profile==='urban-trial'&&room.style==='urban-street'?urbanArchitecture(room,svg,prefix,{hasWindow}):profile==='cozy-trial'&&room.style==='cozy-nature'?cozyArchitecture(room,svg,prefix):svg;
}
