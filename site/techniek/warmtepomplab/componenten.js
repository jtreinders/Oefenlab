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
 return `Expansieventiel. Vloeistof onder hoge druk (${pc} bar) stroomt door een kleine opening naar lage druk (${pv} bar). Bij die lage druk komt een deel van de deeltjes los: een deel verdampt. Loskomen kost energie en die komt uit het koudemiddel zelf. Daarom daalt de temperatuur, hier van ${tc} naar ${tv} °C. Een koud mengsel van vloeistof en damp gaat naar de verdamper.`;
}
function coilImage(kind,t,o){
 const con=kind==='condensor',s=componentState(kind,t),medium=o.medium,water=o.water;

 const stage=['Damp','Mengsel','Vloeistof'];
 const fase=con?stage:['Koud mengsel','Meer damp','Damp'];
 const bg=water?'#d8efea':'#e5f1ed',out=con?'warmer':'kouder';
 const mediaX=[118,230,342];
 // Water stroomt buiten de koudemiddelbuis. De binnenvulling passeert de
 // mantelwand en gaat door tot de verticale pijlen; de buisrand stopt bij
 // de poort, anders lijkt de verbinding aan het eind dicht.
 const mediaPaths=water?`<path d="M9 233 H80 V215 M342 55 V45 H450" stroke="${INK}" stroke-width="16" stroke-linejoin="round" fill="none"/><path data-water-in="true" d="M9 233 H80 V207 H118" stroke="#61aaa2" stroke-width="12" stroke-linejoin="round" fill="none"/><path data-water-out="true" d="M342 58 V45 H450" stroke="#61aaa2" stroke-width="12" stroke-linejoin="round" fill="none"/>${arrow(13,233,38,233,MEDIUM)}${arrow(82,207,117,207,MEDIUM)}${arrow(346,45,375,45,MEDIUM)}${arrow(426,45,446,45,MEDIUM)}`:'';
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
/** Deeltjesmodel bij het expansieventiel, in een kader. kant 'voor': vloeistof, deeltjes dicht bij elkaar en snel (warm).
 * kant 'na': een deel is losgekomen (damp), de rest zit in druppels; alle deeltjes bewegen langzamer (koud).
 * Aantallen, afstanden en snelheden zijn schematisch. */
export function molecuulplaatsen(kant,w,h,t,r=6){
 const lijst=[],heen=(a,b,u)=>{const v=mod(u,2);return a+(b-a)*(v<1?v:2-v);};
 if(kant==='voor'){
  const d=2.15*r,rijen=Math.floor((h-2*r)/(d*.87))+1,kol=Math.floor((w-2.5*r)/d)+1;
  for(let i=0;i<rijen;i++)for(let k=0;k<kol;k++){const n=i*kol+k,x=r+(i%2?r:0)+k*d,y=r+i*d*.87;
   if((n*7+3)%17===0||x>w-r)continue; // open plekken: in een vloeistof schuiven deeltjes langs elkaar
   lijst.push({x:Math.min(w-r,Math.max(r,x+Math.sin(t*7+n*2.4)*r*.22)),y:Math.min(h-r,Math.max(r,y+Math.cos(t*6.3+n*1.7)*r*.22)),damp:false});}
  return lijst;
 }
 const druppels=[[.17,.68],[.52,.3],[.83,.72]];
 druppels.forEach(([a,b],g)=>{const cx=a*w+Math.sin(t*.35+g*2)*r*.7,cy=b*h+Math.cos(t*.3+g)*r*.5;
  for(let k=0;k<7;k++){const h1=k*Math.PI/3+g*.5,R=k===6?0:2.05*r;lijst.push({x:cx+R*Math.cos(h1)+Math.sin(t*2.2+k*2+g)*r*.14,y:cy+R*Math.sin(h1)+Math.cos(t*2+k+g)*r*.14,damp:false});}});
 for(let i=0;i<6;i++)lijst.push({x:heen(r,w-r,t*(.1+i*.013)+i*.37),y:heen(r,h-r,t*(.13+i*.011)+i*.61),damp:true});
 // Eén deeltje laat telkens los uit de middelste druppel.
 const u=mod(t/4,1),x0=.52*w+2*r,y0=.3*h+1.4*r;
 lijst.push({x:x0+(w-r-x0)*u,y:y0+(h-r-y0)*u*.8,damp:u>.12,los:true});
 return lijst.map(p=>({...p,x:Math.min(w-r,Math.max(r,p.x)),y:Math.min(h-r,Math.max(r,p.y))}));
}
export function deeltjesKader(x,y,w,h,kant,t,r=6){
 const c=kant==='voor'?WARM:KOUD;
 return `<g data-kader="${kant}" transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="6" fill="${kant==='voor'?'#fdf1e6':'#eaf3fb'}" stroke="${c}" stroke-width="2"/>${molecuulplaatsen(kant,w-6,h-6,t,r).map(p=>`<circle cx="${(p.x+3).toFixed(1)}" cy="${(p.y+3).toFixed(1)}" r="${r*.92}" fill="${p.damp?'#fff':c}" stroke="${p.damp?c:INK}" stroke-width="${p.damp?2:1}"/>`).join('')}</g>`;
}
// De stroom door het ventiel: vóór de opening dicht en langzaam, in de opening snel, erna verspreid.
export function ventielStroom(t,n=84){
 return Array.from({length:n},(_,i)=>{
  const f=mod(i/n+t*.05,1),rij=(i*.6180339887)%1*2-1;
  const y=f<.5?70+62*f/.5:f<.58?132+48*(f-.5)/.08:180+105*(f-.58)/.42;
  const half=y<118?26:y<150?26-21*(y-118)/32:y<172?5:Math.min(26,5+21*(y-172)/32);
  return {x:96+rij*half+(y>172?Math.sin(t*3+i)*1.5:0),y,damp:y>171&&(i*.7548776662)%1<.3};
 });
}
function valveImage(t,o){
 return `
 ${text(230,20,'Expansieventiel · druk verlagen','middle',18)}
 ${text(96,42,`IN · ${o.tc} °C`,'middle',15,WARM)}${text(96,58,`${o.pc} bar`,'middle',15,WARM)}
 <path d="M58 66H134V120L112 148V174L134 202V288H58V202L80 174V148L58 120Z" fill="#b57545" stroke="${INK}" stroke-width="3"/>
 <path d="M68 66H124V118L103 150V161H89V150L68 118Z" fill="#f8d5b9"/><path d="M89 161H103V172L124 204V288H68V204L89 172Z" fill="#d5e7f7"/>
 ${ventielStroom(t).map(p=>circle(p.x.toFixed(1),p.y.toFixed(1),p.y>171?KOUD:WARM,p.damp,3.4)).join('')}
 <path d="M68 66V118L89 150V172L68 204V288M124 66V118L103 150V172L124 204V288" fill="none" stroke="${INK}" stroke-width="2"/>
 ${text(144,157,'Kleine','start',15)}${text(144,174,'opening','start',15)}${arrow(141,161,109,161,INK,1.6)}
 ${text(96,308,`UIT · ${o.tv} °C · ${o.pv} bar`,'middle',15,KOUD)}
 <path d="M124 92L222 60M124 92L222 146" stroke="${WARM}" stroke-dasharray="4 3"/><circle cx="110" cy="92" r="14" fill="none" stroke="${WARM}" stroke-width="2.5"/>
 <path d="M124 246L222 196M124 246L222 282" stroke="${KOUD}" stroke-dasharray="4 3"/><circle cx="110" cy="246" r="14" fill="none" stroke="${KOUD}" stroke-width="2.5"/>
 ${text(224,52,'Vóór: warme vloeistof','start',15,WARM)}${deeltjesKader(222,60,226,86,'voor',t)}
 ${text(224,164,'dicht bij elkaar, snel','start',14)}
 ${text(224,188,'Na: koude druppels en damp','start',15,KOUD)}${deeltjesKader(222,196,226,86,'na',t)}
 ${text(224,300,'deel los, langzamer','start',14)}
 <rect x="12" y="318" width="436" height="50" rx="7" fill="#f3f6fa" stroke="#9baec0"/>
 ${circle(28,334,KOUD,false,5)}${text(39,339,'vloeistof','start',14)}${circle(118,334,KOUD,true,5)}${text(129,339,'damp','start',14)}
 ${text(24,360,'De opening smoort de stroom: de druk daalt sterk.','start',14)}
 `;
}
export function componentImage(kind,t,o){
 return kind==='filterdroger'?filterImage(t,o):kind==='expansieventiel'?valveImage(t,o):coilImage(kind,t,o);
}
