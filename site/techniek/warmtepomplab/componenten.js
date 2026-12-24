/* Kwalitatieve doorsneden van vier onderdelen uit het bestaande koelkringmodel.
 * Temperatuur en druk zijn bestaande modelwaarden. De aantallen deeltjes,
 * doorsneden en snelheden zijn schematisch; geen ontwerp- of stromingsberekening.
 */
export const COMPONENTEN = [
 {id:'condensor',naam:'Condensor',kort:'Damp → vloeistof'},
 {id:'verdamper',naam:'Verdamper',kort:'Vloeistof → damp'},
 {id:'filterdroger',naam:'Filterdroger',kort:'Vocht en vuil verwijderen'},
 {id:'expansieventiel',naam:'Expansieventiel',kort:'Druk omlaag'}
];
const INK='#24354b',KOUD='#2369a1',WARM='#ae641c',HEET='#c23a2a',MEDIUM='#247970',HEAT='#c06620';
const mod=(a,b)=>(a%b+b)%b,clamp=x=>Math.min(1,Math.max(0,x));
const text=(x,y,t,a='start',s=14,c=INK)=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-size="${s}" font-weight="600" font-family="Atkinson Hyperlegible,sans-serif">${t}</text>`;
const arrow=(x,y,X,Y,c=INK,w=2.2)=>{const a=Math.atan2(Y-y,X-x),h=7;return `<path d="M${x} ${y} L${X} ${Y} m${-h*Math.cos(a)+h*.55*Math.sin(a)} ${-h*Math.sin(a)-h*.55*Math.cos(a)} L${X} ${Y} l${-h*Math.cos(a)-h*.55*Math.sin(a)} ${-h*Math.sin(a)+h*.55*Math.cos(a)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;};
const path=route=>route.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ');
const pipe=(route,c,w=20)=>`<path d="${path(route)}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/><path d="${path(route)}" fill="none" stroke="${c}" stroke-width="${w-4}" stroke-linejoin="round"/>`;
const circle=(x,y,c,damp,r=3.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${damp?'#f8fafc':c}" stroke="${c}" stroke-width="${damp?2:1.2}"/>`;
const drop=(x,y,c='#3979b5')=>`<path d="M${x} ${y-5} q-5 5 -4 7 q4 5 8 0 q1-2 -4-7Z" fill="${c}" stroke="#244d78" stroke-width=".65"/>`;
const routeLength=r=>r.slice(1).reduce((a,p,i)=>a+Math.hypot(p[0]-r[i][0],p[1]-r[i][1]),0);
function routePoint(r,d){
 for(let i=1;i<r.length;i++){const [x0,y0]=r[i-1],[x1,y1]=r[i],l=Math.hypot(x1-x0,y1-y0);if(!l)continue;
 if(d<=l)return [x0+(x1-x0)*d/l,y0+(y1-y0)*d/l];d-=l;}return r.at(-1);
}
const COIL=[[13,85],[61,85],[61,76],[387,76],[387,132],[73,132],[73,188],[399,188],[399,202],[447,202]];
const FILTER=[[230,48],[230,278]],VENTIEL=[[230,55],[230,283]];
export function componentRoute(kind){
 if(kind==='condensor')return COIL.map(([x,y])=>[460-x,y]);
 if(kind==='verdamper')return COIL.map(p=>[...p]);
 return (kind==='filterdroger'?FILTER:VENTIEL).map(p=>[...p]);
}
// De middelste verticale route is de hartlijn van de vloeistof-/mengselbuis.
export function componentState(kind,t){
 const route=componentRoute(kind),length=routeLength(route);
 const isCoil=kind==='condensor'||kind==='verdamper',n=isCoil?30:14;
 const particles=Array.from({length:n},(_,i)=>{
 const f=mod(i/n+t*.055,1),[x,y]=routePoint(route,f*length);
 const dampfractie=kind==='condensor'?1-clamp((f-.14)/.74):kind==='verdamper' ? clamp(.2+.8*f/.88):kind==='expansieventiel'&&y>171?.2:0;
 const damp=((i*.6180339887)%1)<dampfractie;
 const c=kind==='verdamper'?KOUD:kind==='condensor'?(f<.14?HEET:WARM):kind==='expansieventiel'&&y>171?KOUD:WARM;
 return {x,y,f,dampfractie,damp,c};
 });
 return {route,particles};
}
export function componentLabel(kind,{medium,tc,tv,pc,pv}){
 if(kind==='condensor')return `Condensor. Hete koudemiddeldamp koelt eerst af en condenseert vervolgens tot vloeistof bij hoge druk (${pc} bar, ${tc} °C). De warmte gaat door de buiswand naar ${medium}. Het koudemiddel blijft in de buis.`;
 if(kind==='verdamper')return `Verdamper. Het koude mengsel uit het expansieventiel verdampt tot damp bij lage druk (${pv} bar, ${tv} °C). De warmte uit ${medium} gaat door de buiswand naar het koudemiddel. Het koudemiddel blijft in de buis.`;
 if(kind==='filterdroger')return `Filterdroger. Vloeibaar koudemiddel op hoge druk (${pc} bar) stroomt door een poreuze kern met droogmiddel en een fijnfilter. Vocht en vuil blijven achter. Het koudemiddel blijft vloeibaar.`;
 return `Expansieventiel. Vloeistof onder hoge druk (${pc} bar) stroomt door een kleine opening naar lage druk (${pv} bar). De temperatuur daalt en een deel verdampt direct; een koud mengsel van vloeistof en damp gaat naar de verdamper.`;
}
function coilImage(kind,t,o){
 const con=kind==='condensor',s=componentState(kind,t),medium=o.medium,water=o.water;

 const stage=['Damp','Mengsel','Vloeistof'];
 const fase=con?stage:['Koud mengsel','Meer damp','Damp'];
 const bg=water?'#d8efea':'#e5f1ed',out=con?'warmer':'kouder';
 const mediaX=[118,230,342];
 const mediaPaths=water?`<path d="M9 233 H44 V207 M418 62 V37 H450" stroke="${INK}" stroke-width="16" stroke-linejoin="round" fill="none"/><path d="M9 233 H44 V207 M418 62 V37 H450" stroke="#61aaa2" stroke-width="12" stroke-linejoin="round" fill="none"/>${arrow(13,233,38,233,MEDIUM)}${arrow(426,37,446,37,MEDIUM)}`:'';
 return `
 ${text(230,19,con?'Condensor · warmte afgeven':'Verdamper · warmte opnemen','middle',18)}
 ${text(230,39,`${con?'Hoge':'Lage'} druk · ${con?o.pc:o.pv} bar · ${con?o.tc:o.tv} °C`,'middle',13,con?WARM:KOUD)}
 <rect x="47" y="52" width="366" height="166" rx="9" fill="${bg}" stroke="${INK}" stroke-width="2.4"/>
 ${water?'<rect x="52" y="57" width="356" height="156" rx="5" fill="#c6e7df" stroke="#49958a" stroke-width="1"/>':Array.from({length:35},(_,i)=>`<path d="M${52+i*10.15} 60 V210" stroke="#71888d" stroke-width="3" opacity=".34"/>`).join('')}
 ${mediaPaths}
 ${mediaX.map((x,i)=>`<path d="M${x} 208 V57" stroke="${MEDIUM}" stroke-width="3" stroke-dasharray="6 8" stroke-dashoffset="${-mod(t*22+i*3,14)}" fill="none"/>${arrow(x,207,x,58,MEDIUM,1.6)}`).join('')}
 ${pipe(s.route,con?'#f9d1b3':'#d5e7f7',18)}
 ${s.particles.map(p=>circle(p.x,p.y,p.c,p.damp,3.8)).join('')}
 ${[76,132,188].map((y,i)=>{const right=con?i%2===1:i%2===0;return arrow(right?155:305,y,right?195:265,y,con?WARM:KOUD,1.9);}).join('')}
 ${[100,252,354].map(x=>con?arrow(x,86,x,109,HEAT,2):arrow(x,109,x,86,HEAT,2)).join('')}
 ${text(230,239,con?'Koudemiddel: compressor → filterdroger':'Koudemiddel: ventiel → compressor','middle',12,con?WARM:KOUD)}
 ${text(230,257,water?'Water in onder, uit boven (warmer)':`Lucht in onder, uit boven (${out})`,'middle',12,MEDIUM)}
 ${text(230,277,con?`Warmte uit de buis → naar ${water?'het water':'de lucht'}`:'Warmte uit de lucht → naar de buis','middle',13,HEAT)}
 ${fase.map((f,i)=>`<g><rect x="${9+i*150}" y="286" width="142" height="50" rx="6" fill="#f3f6f9" stroke="#a9b5c2"/>${text(80+i*150,302,f,'middle',12)}${[0,1,2,3,4,5].map(j=>circle(54+i*150+(j%3)*25,313+Math.floor(j/3)*14,con?(f==='Damp'?HEET:WARM):KOUD,f==='Damp'||f==='Mengsel'&&j%2===0||f==='Koud mengsel'&&j===0||f==='Meer damp'&&j<4,3.7)).join('')}</g>`).join('')}
 ${text(230,351,'Het koudemiddel blijft in de buis · geen menging','middle',12,INK)}
 ${text(230,367,con?'Hete damp koelt eerst af. Daarna condenseert hij.':'De deeltjes zijn schematisch getekend.','middle',11,INK)}
 `;
}
function filterImage(t,o){
 const s=componentState('filterdroger',t);
 return `
 ${text(230,20,'Filterdroger · in de vloeistofleiding','middle',18)}
 ${text(230,38,`Hoge druk · ${o.pc} bar`,'middle',13,WARM)}
 ${pipe([[230,48],[230,278]],'#f7cdad',40)}
 <rect x="168" y="74" width="124" height="177" rx="25" fill="#b57545" stroke="${INK}" stroke-width="3"/>
 <rect x="177" y="84" width="106" height="157" rx="19" fill="#f7dec9" stroke="#794d33" stroke-width="2"/>
 <rect x="188" y="111" width="84" height="91" rx="7" fill="#d2c19a" stroke="#7b6f52" stroke-width="1.5"/>
 ${Array.from({length:35},(_,i)=>`<circle cx="${196+(i%7)*11}" cy="${120+Math.floor(i/7)*18}" r="5.2" fill="#a99872" stroke="#746447" stroke-width=".6"/>`).join('')}
 ${[207,214,221].map(y=>`<path d="M185 ${y} H275" stroke="#566674" stroke-width="2" stroke-dasharray="2.5 2"/>`).join('')}
 ${s.particles.map(p=>circle(p.x+(p.y>=112&&p.y<=200?Math.sin(p.y*.35)*8:0),p.y,p.c,false,3)).join('')}
 ${[0,1,2].map(i=>drop(211+i*18,78+mod(t*16+i*18,40))).join('')}
 ${[208,230,251].map(x=>drop(x,129)).join('')}
 ${Array.from({length:5},(_,i)=>`<rect x="${197+i*15}" y="203" width="5" height="5" fill="#424749"/>`).join('')}
 ${arrow(230,44,230,64,WARM)}${arrow(230,254,230,275,WARM)}
 ${text(155,62,'Uit condensor','end',13,WARM)}
 ${text(156,117,'Droogmiddel','end',14,INK)}${arrow(155,120,186,133,INK,1.4)}
 ${text(156,134,'bindt vocht','end',12,INK)}
 ${text(304,201,'Fijnfilter','start',14,INK)}${arrow(302,203,272,216,INK,1.4)}
 ${text(304,216,'houdt vuil tegen','start',12,INK)}
 ${text(155,282,'Naar ventiel','end',13,WARM)}
 <rect x="18" y="292" width="424" height="71" rx="8" fill="#f5f7fa" stroke="#a9b5c2"/>
 ${circle(35,312,WARM,false)}${text(48,316,'Vloeibaar koudemiddel gaat door','start',12,INK)}
 ${drop(35,330)}${text(48,334,'Vocht hecht aan droogmiddel','start',12,INK)}
 <rect x="32" y="344" width="6" height="6" fill="#424749"/>${text(48,352,'Vuil blijft achter in het filter','start',11,INK)}
 `;
}
function valveImage(t,o){
 const s=componentState('expansieventiel',t);
 return `
 ${text(230,19,'Expansieventiel · druk verlagen','middle',18)}
 ${text(230,39,`IN: ${o.pc} bar · warme vloeistof`,'middle',13,WARM)}
 <path d="M179 54 H281 V119 L247 157 V182 L281 216 V283 H179 V216 L213 182 V157 L179 119Z" fill="#b57545" stroke="${INK}" stroke-width="3"/>
 <path d="M199 55 H261 V115 L239 151 V183 L261 222 V283 H199 V222 L221 183 V151 L199 115Z" fill="#f8d5b9" stroke="${INK}" stroke-width="2"/>
 <path d="M221 171 H239 V183 L261 222 V283 H199 V222 L221 183Z" fill="#cfe4f8" stroke="#5b7f9e" stroke-width="1.2"/>
 <path d="M221 151 H225 V169 H221Z M235 151 H239 V169 H235Z" fill="#8195a5" stroke="${INK}" stroke-width="1"/>
 ${s.particles.map(p=>{const y=p.y;if(y<56||y>284)return '';const xx=y>182?230+Math.sin(y*.17)*Math.min(17,(y-182)*.35):230;return circle(xx,y,p.c,p.damp,3.2);}).join('')}
 ${arrow(230,55,230,85,WARM)}${arrow(230,197,230,219,KOUD)}${arrow(230,258,230,278,KOUD)}
 ${text(169,94,'Hoge druk','end',13,WARM)}
 ${text(291,151,'Kleine opening','start',14,INK)}${arrow(293,155,241,172,INK,1.5)}
 ${text(169,191,'Lage druk','end',13,KOUD)}
 ${text(291,218,'Een deel','start',13,KOUD)}${text(291,234,'verdampt direct','start',12,KOUD)}
 ${text(230,302,`UIT: ${o.pv} bar · ${o.tv} °C · koud mengsel`,'middle',13,KOUD)}
 <rect x="15" y="313" width="430" height="55" rx="7" fill="#f3f6fa" stroke="#9baec0"/>
 ${text(28,331,'De kleine opening smoort de stroom. De druk daalt.','start',12)}
 ${text(28,348,'Een deel van het koudemiddel verdampt zonder warmte','start',12)}
 ${text(28,362,'uit de omgeving op te nemen. Het mengsel wordt koud.','start',12)}
 `;
}
export function componentImage(kind,t,o){
 return kind==='filterdroger'?filterImage(t,o):kind==='expansieventiel'?valveImage(t,o):coilImage(kind,t,o);
}
