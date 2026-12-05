// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {groningenActive} from './groningen-finishes.js';
const join=(points)=>points.join(' ');
export function groningenWall(room,side,q,start,end,bottom,top,prefix){
 if(!groningenActive(room,'wall'))return '';
 const shape=[q(start,bottom),q(end,bottom),q(end,top),q(start,top)];
 const name=prefix+'-groningen-'+side+'-'+start+'-'+bottom;
 const paint=(l,r,id)=>l<r?`<polygon points="${join([q(l,bottom),q(r,bottom),q(r,top),q(l,top)])}" fill="url(#${id})"/>`:'';
 const cut1=room.width*.33,cut2=room.width*.67;
 return `<g data-groningen-wall="${side}"><defs><linearGradient id="${name}-cream" x2=".95" y2="1"><stop stop-color="#f8efdf"/><stop offset="1" stop-color="#c5baaa"/></linearGradient><linearGradient id="${name}-green" x2=".95" y2="1"><stop stop-color="#19834d"/><stop offset="1" stop-color="#094c2a"/></linearGradient></defs>
 <polygon points="${join(shape)}" fill="url(#${name}-cream)"/>
 ${side==='north'?paint(Math.max(start,cut1),Math.min(end,cut2),name+'-green'):''}
 </g>`;
}
export function groningenWindow(room,q){
 if(!groningenActive(room,'window'))return '';
 const w=2.55*40,left=q(3.3,117).split(',').map(Number),x=left[0],y=left[1];
 return `<g data-groningen-window="west" pointer-events="none" transform="matrix(1 -.5 0 1 ${x} ${y})">
 <rect x="-4" y="-4" width="${w+8}" height="86" rx="1" fill="#204b37" stroke="#1b3627" stroke-width="1.5"/>
 <image href="assets/groningen-stadion.webp" x="0" y="0" width="${w}" height="78" preserveAspectRatio="none"/>
 <path d="M-5 80h${w+10}" stroke="#e5d7bd" stroke-width="3"/>
 </g>`;
}
export function groningenBadge(room,q){
 if(!groningenActive(room,'badge'))return '';
 const [x,y]=q(3,104).split(',').map(Number);
 return `<g data-groningen-badge="north" pointer-events="none" transform="matrix(1 .5 0 1 ${x} ${y})">
 <rect x="-30" y="-29" width="60" height="62" rx="1" fill="#252922" opacity=".23" transform="translate(2 2)"/>
 <rect x="-30" y="-29" width="60" height="62" rx="1" fill="#4a3724" stroke="#251e14" stroke-width="2"/>
 <rect x="-26" y="-25" width="52" height="54" fill="#f3ebd5" stroke="#977f59" stroke-width="1.5"/>
 <path d="M-16 -17 H16 V0 Q15 11 0 18 Q-15 11 -16 0 Z" fill="#107543" stroke="#0a462c" stroke-width="1.2"/>
 <path d="M-13 -13H13V-8H-13ZM-13 -3H13V1H-13ZM-11 6H11L6 10H-6Z" fill="#f2e9d4"/>
 <text x="0" y="25" fill="#284c33" font-family="system-ui,sans-serif" font-size="5.6" font-weight="700" text-anchor="middle" letter-spacing=".5">GRONINGEN</text>
 </g>`;
}
