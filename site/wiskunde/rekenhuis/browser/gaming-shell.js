// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Materialen op bestaande vaste muursegmenten: openingen blijven in room-shell.
import {project} from './world.js';
const p=(x,y,z=0)=>{const q=project(x,y);return `${+q.x.toFixed(2)},${+(q.y-z).toFixed(2)}`;};
export function gamingWall(shape,q,start,end,bottom,top,id){
 let detail='';
 for(let t=Math.ceil(start);t<end;t++)detail+=`<path d="M${q(t,bottom)}L${q(t,top)}" stroke="#10171e" stroke-width="1.8"/><path d="M${q(t+.025,bottom)}L${q(t+.025,top)}" stroke="#66717b" stroke-width=".45" opacity=".65"/>`;
 for(const z of [28,96])if(z>bottom&&z<top)detail+=`<path d="M${q(start,z)}L${q(end,z)}" stroke="#77818b" stroke-width=".5" opacity=".35"/>`;
 return `<defs><linearGradient id="${id}-tone" x2=".2" y2="1"><stop stop-color="#414952"/><stop offset=".6" stop-color="#252b31"/><stop offset="1" stop-color="#171d24"/></linearGradient><pattern id="${id}-grain" width="29" height="23" patternUnits="userSpaceOnUse"><path d="M2 4h5m11 9h3M8 20h2" stroke="#b4bec9" stroke-width=".5" opacity=".08"/></pattern><clipPath id="${id}"><polygon points="${shape.join(' ')}"/></clipPath></defs><polygon points="${shape.join(' ')}" fill="url(#${id}-tone)"/><g clip-path="url(#${id})"><polygon points="${shape.join(' ')}" fill="url(#${id}-grain)"/>${detail}</g>`;
}
export function gamingArchitecture(room,base,prefix){
 const {width:w,depth:d}=room;
 let boards='';
 for(let row=0,y=0;y<d;row++,y+=.5)for(let col=0,x=0;x<w;col++,x+=1.5){
  const end=Math.min(w,x+1.5),edge=Math.min(d,y+.5),tone=['#363b43','#3b4048','#303740','#41444b'][(row*7+col*3)%4];
  boards+=`<polygon points="${[p(x,y),p(end,y),p(end,edge),p(x,edge)].join(' ')}" fill="${tone}" stroke="#1b222a" stroke-width=".65"/><path d="M${p(x+.06,y+.07)}L${p(end-.07,y+.07)}" stroke="#a4adb8" stroke-width=".5" opacity=".17"/>`;
 }
 // Ambient seam is deliberately faint: the purchasable LED remains the key light.
 const top=(q,n)=>`<path d="M${q(0,141)}L${q(n,141)}" stroke="#bc2830" stroke-width="9" opacity=".045"/><path d="M${q(0,141)}L${q(n,141)}" stroke="#ff4152" stroke-width="4" opacity=".13"/><path d="M${q(0,141)}L${q(n,141)}" stroke="#ee7d86" stroke-width=".85" opacity=".8"/>`;
 base=base.replace(/<path[^>]*stroke="#8e2728"[^>]*\/>/g,'');
 const thresholds=(base.match(/<polygon[^>]*class="door-threshold"[^>]*\/>/g)??[]).join('');
 base=base.replace(/<polygon[^>]*class="door-threshold"[^>]*\/>/g,'');
 return base+`<defs><linearGradient id="${prefix}-ambient"><stop stop-color="#677ea3" stop-opacity=".10"/><stop offset="1" stop-color="#a02138" stop-opacity=".09"/></linearGradient></defs><g clip-path="url(#${prefix}-floor)">${boards}<polygon points="${[p(0,0),p(w,0),p(w,d),p(0,d)].join(' ')}" fill="url(#${prefix}-ambient)"/><path d="M${p(0,.06)}L${p(w,.06)}M${p(.06,0)}L${p(.06,d)}" stroke="#0c1118" stroke-width="5" opacity=".45"/></g>`+thresholds+top((t,z)=>p(t,0,z),w)+top((t,z)=>p(0,t,z),d);
}
