/* Lokale reken-/tekenmodellen; geen lesbesturing importeren. Model-cm zoals
   Krachten tekenen: 32 SVG-eenheden per cm, geen fysieke schermcentimeters. */
(()=>{
'use strict';
const A=window.ToetslabAlgebra,K={esc:A.esc,toeval:A.toeval},E=K.esc;
K.n=x=>{const s=String(x??'').trim().replace(/[−–]/g,'-').replace(',','.');
 if(s.length<=60&&/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d{1,2})?$/i.test(s)){const n=Number(s);return Number.isFinite(n)&&Math.abs(n)<1e12?n:NaN;}
 const q=A.number(s);return q?A.value(q):NaN;
};
K.f=x=>Number.isFinite(x)?String(Math.round(x*1e6)/1e6).replace('-', '−').replace('.',','):'?';
K.rad=x=>x*Math.PI/180;K.hoek=v=>(Math.atan2(v[1],v[0])*180/Math.PI+360)%360;
K.som=vs=>vs.reduce((s,v)=>[s[0]+v[0],s[1]+v[1]],[0,0]);
K.len=v=>Math.hypot(...v);K.afstand=(a,b)=>K.len(a.map((x,i)=>x-b[i]));
K.unit=u=>String(u).toLowerCase().replace(/\s/g,'').replace(/²/g,'2').replace(/[·×*]/g,'').replace(/newton/g,'n').replace(/pascal/g,'pa');
const units={n:['F',1],kn:['F',1000],kg:['m',1],g:['m',.001],m:['l',1],cm:['l',.01],mm:['l',.001],m2:['A',1],cm2:['A',.0001],mm2:['A',.000001],pa:['p',1],kpa:['p',1000],'n/m2':['p',1],'n/cm2':['p',10000],nm:['M',1],ncm:['M',.01],'n/m':['C',1],'n/cm':['C',100],j:['W',1]};
K.unitDef=u=>units[K.unit(u)];
K.lees=(raw,unit)=>{
  if(typeof raw!=='string'&&typeof raw!=='number')return NaN;
  let s=String(raw).trim();if(s.length>180)return NaN;
  const wanted=units[K.unit(unit)];if(!wanted)return NaN;
  const direct=K.n(s);if(Number.isFinite(direct)&&Math.abs(direct)<1e12)return direct;
  // Splits alleen de eenheid, niet de / in een numerieke breuk.
  const m=/^(.*?)([a-zA-Z]+(?:(?:\s*[·×*]\s*|\s+)[a-zA-Z]+|\s*\/\s*[a-zA-Z]+)?[²2]?)$/.exec(s);
  let factor=1;
  if(m){const u=units[K.unit(m[2])];if(!u||(u[0]!==wanted[0]&&!(wanted[0]==='W'&&u[0]==='M')))return NaN;s=m[1].trim();factor=u[1]/wanted[1];}
  const n=K.n(s);return Number.isFinite(n)&&Math.abs(n)<1e12?n*factor:NaN;
};
K.inVeld=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&p[0]>=0&&p[0]<=12&&p[1]>=0&&p[1]<=10;
K.zone=(p,z)=>!!z&&K.inVeld(p)&&(z.soort==='rechthoek'?Math.abs(p[0]-z.x)<=z.rx+1e-9&&Math.abs(p[1]-z.y)<=z.ry+1e-9:Math.hypot(p[0]-z.x,p[1]-z.y)<=z.r+1e-9);
K.doelpijl=(punt,vector,schaal)=>({begin:punt.slice(),eind:punt.map((x,i)=>x+vector[i]/schaal)});
// Herwerking van HefbomenModel.pulleyGeometry: één doorlopend ideaal touw.
K.katrol=(n)=>{
  if(![1,2,3,4,6].includes(n))throw Error('Ongeldige touwvoering');
  const y=270,wielen=[],delen=[];let anker,vrij,lastX,pad='';
  const deel=(a,b)=>{delen.push({a,b});pad+=(pad?'L':'M')+a.join(' ')+'L'+b.join(' ');};
  const wiel=(x,cy,bewegend)=>{wielen.push({x,y:cy,bewegend});pad+='A30 30 0 0 '+(bewegend?0:1)+' '+(x+30)+' '+cy;};
  if(n===1){lastX=320;anker={x:320,y,bewegend:true};vrij={x:380,y:180};deel([320,y],[320,100]);wiel(350,100,false);deel([380,100],[380,180]);}
  else if(n===2){lastX=350;anker={x:320,y:55,bewegend:false};vrij={x:380,y:170};deel([320,55],[320,y]);wiel(350,y,true);deel([380,y],[380,170]);}
  else{const odd=n%2===1,start=400-n*30;anker={x:start,y:odd?y+40:55,bewegend:odd};vrij={x:start+n*60,y:180};let prev=[anker.x,anker.y];for(let i=0;i<n;i++){const moving=odd?i%2===1:i%2===0,cy=moving?y:100,x=start+30+i*60;deel(prev,[x-30,cy]);wiel(x,cy,moving);prev=[x+30,cy];}deel(prev,[vrij.x,vrij.y]);const xs=wielen.filter(w=>w.bewegend).map(w=>w.x);if(odd)xs.push(start);lastX=(Math.min(...xs)+Math.max(...xs))/2;}
  return {wielen,delen,anker,vrij,lastX,pad};
};
K.katrolFig=(g,label='last')=>{
  const xs=g.delen.flatMap(d=>[d.a[0],d.b[0]]),lo=Math.min(...xs)-70,hi=Math.max(...xs)+70;
  let s=`<svg class="fy-schema" viewBox="${lo} 15 ${hi-lo} 420" role="img" aria-label="Ideale takel. Eén doorlopend touw, grijze katrollen vast aan het plafond en witte katrollen aan de last. Vrij touwuiteinde rechts." xmlns="http://www.w3.org/2000/svg"><path d="M${lo+10} 40H${hi-10}" class="fy-lijn"/>`;
  for(const w of g.wielen){s+=`<circle cx="${w.x}" cy="${w.y}" r="30" class="${w.bewegend?'fy-last':'fy-vast'}"/><circle cx="${w.x}" cy="${w.y}" r="4" class="fy-ink"/><path d="M${w.x} ${w.y}V${w.bewegend?320:40}" class="fy-dun"/>`;}
  if(g.anker.bewegend)s+=`<path d="M${g.anker.x} ${g.anker.y}V320" class="fy-dun"/>`;else s+=`<path d="M${g.anker.x} 40V${g.anker.y}" class="fy-dun"/>`;
  const moving=g.wielen.filter(w=>w.bewegend).map(w=>w.x);if(g.anker.bewegend)moving.push(g.anker.x);
  s+=`<path d="${g.pad}" class="fy-touw"/><circle cx="${g.anker.x}" cy="${g.anker.y}" r="5" class="fy-ink"/>`;
  if(moving.length)s+=`<path d="M${Math.min(...moving)} 320H${Math.max(...moving)}M${g.lastX} 320V350" class="fy-lijn"/>`;
  s+=`<rect x="${g.lastX-35}" y="350" width="70" height="45" class="fy-last"/><text x="${g.lastX}" y="420" text-anchor="middle">${E(label)}</text><text x="${g.vrij.x}" y="${g.vrij.y+30}" text-anchor="middle">trek</text></svg>`;
  return 'svg:'+s;
};
K.meterFig=(bereik,tikken,aanwijzer)=>{
  let s='<svg class="fy-meter" viewBox="0 0 440 200" role="img" aria-label="Krachtmeter met schaal in newton. Lees de driehoekige aanwijzer af." xmlns="http://www.w3.org/2000/svg"><rect x="25" y="30" width="390" height="130" rx="10" class="fy-last"/>';
  for(let i=0;i<=tikken;i++){const x=45+350*i/tikken;s+=`<path d="M${x} 70V${i%5===0?108:92}" class="fy-lijn"/>`;if(i%5===0)s+=`<text x="${x}" y="58" text-anchor="middle">${K.f(bereik*i/tikken)}</text>`;}
  const x=45+350*aanwijzer/tikken;return 'svg:'+s+`<path d="M${x-9} 140L${x} 114L${x+9} 140Z" class="fy-ink"/><text x="220" y="190" text-anchor="middle">kracht in N</text></svg>`;
};
const X=x=>48+x*32,Y=y=>360-y*32;K.project={X,Y,x:x=>(x-48)/32,y:y=>(360-y)/32};
// Naam bij de pijlpunt, aan de buitenkant: zo staan de namen van twee pijlen niet over elkaar.
function naam(u,v,dx,dy,label){
  const links=dx<-.3,x=links?Math.max(60+label.length*8,u-8):Math.min(470-label.length*8,u+10),y=Math.max(25,v+(dy>.3?20:-10));
  return `<text x="${x}" y="${y}"${links?' text-anchor="end"':''}>${E(label)}</text>`;
}
function arrow(a,b,cls='fy-kracht',label=''){
  const x=X(a[0]),y=Y(a[1]),u=X(b[0]),v=Y(b[1]),d=Math.hypot(u-x,v-y);if(d<1e-8)return '';
  const dx=(u-x)/d,dy=(v-y)/d,size=Math.min(12,d*.4),bx=u-dx*size,by=v-dy*size;
  return `<g class="${cls}"><path d="M${x} ${y}L${u} ${v}"/><polygon points="${u},${v} ${bx-dy*size*.45},${by+dx*size*.45} ${bx+dy*size*.45},${by-dx*size*.45}"/></g>${label?naam(u,v,dx,dy,label):''}`;
}
K.pijlSVG=arrow;
K.plot=(q,{antwoord=null,model=false,rooster=true}={})=>{
  let s='<svg class="fy-plot" viewBox="0 0 480 412" role="img" xmlns="http://www.w3.org/2000/svg" aria-label="Werkvlak in modelcentimeters. Horizontaal x naar rechts, verticaal y omhoog. De rastermaat is geen fysieke schermcentimeter."><title>Werkvlak met modelcentimeters</title>';
  if(rooster){for(let i=0;i<=24;i++)s+=`<path d="M${X(i/2)} ${Y(0)}V${Y(10)}" class="fy-grid"/>`;for(let i=0;i<=20;i++)s+=`<path d="M${X(0)} ${Y(i/2)}H${X(12)}" class="fy-grid"/>`;for(let i=0;i<=12;i+=2)s+=`<text x="${X(i)}" y="383" text-anchor="middle">${i}</text>`;for(let i=0;i<=10;i+=2)s+=`<text x="38" y="${Y(i)+6}" text-anchor="end">${i}</text>`;s+='<text x="48" y="20">y (cm) ↑</text><text x="432" y="405" text-anchor="end">x (cm) →</text>';}
  const z=q.scenario||{},cx=z.cx??6,cy=z.cy??5,w=z.w??3,h=z.h??2;
  if(['doos','lamp','veer'].includes(z.soort)){
    s+=`<rect x="${X(cx-w/2)}" y="${Y(cy+h/2)}" width="${w*32}" height="${h*32}" class="fy-last"/>`;
    if(z.soort==='doos')s+=`<path d="M${X(cx-w/2-1)} ${Y(cy-h/2)}H${X(cx+w/2+1)}" class="fy-lijn"/>`;
    else s+=`<path d="M${X(cx)} ${Y(cy+h/2)}V${Y(9)}M${X(cx-2)} ${Y(9)}H${X(cx+2)}" class="${z.soort==='veer'?'fy-veer':'fy-lijn'}"/>`;
  }else if(z.soort==='bal'){
    s+=`<rect x="${X(2)}" y="${Y(8)}" width="256" height="224" class="fy-water"/><circle cx="${X(cx)}" cy="${Y(cy)}" r="${w*16}" class="fy-last"/><circle cx="${X(z.kern[0])}" cy="${Y(z.kern[1])}" r="8" class="fy-ink"/><text x="${X(6.8)}" y="${Y(3.5)}">zware kern</text>`;
  }else if(z.soort==='ring')s+=`<circle cx="${X(cx)}" cy="${Y(cy)}" r="10" class="fy-last"/>`;
  if(q.puntZichtbaar){const p=q.puntZichtbaar;s+=`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4" class="fy-ink"/><text x="${X(p[0])+10}" y="${Y(p[1])-10}">P</text>`;}
  (q.gegevenPijlen||[]).forEach((p,i)=>{s+=arrow(p.begin,p.eind,'fy-gegeven',p.label||'F'+(i+1));});
  if(antwoord){if(antwoord.begin&&antwoord.eind)s+=arrow(antwoord.begin,antwoord.eind,model?'fy-model':'fy-kracht');else if(antwoord.punt)s+=`<circle cx="${X(antwoord.punt[0])}" cy="${Y(antwoord.punt[1])}" r="6" class="${model?'fy-modelpunt':'fy-leerlingpunt'}"/>`;}
  return 'svg:'+s+'</svg>';
};
window.ToetslabKrachten=K;
})();
