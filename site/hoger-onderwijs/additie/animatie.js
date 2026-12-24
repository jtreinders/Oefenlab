/* =====================================================================
   Geanimeerd reactiemechanisme (SVG). Geen afhankelijkheden.
   Een mechanisme is een lijst beelden (frames):
     {atomen:{id:{t,x,y,q?,zwak?}}, bindingen:[[a,b,orde,'stip'?]],
      pijlen:[{van:['b',a,b]|['a',a], naar:['a',x]|['b',a,b], bocht?}], tekst}
   Tussen twee beelden:
     fase 1: de kromme pijlen van het huidige beeld tekenen zich en
             een elektronenpaar (twee stippen) loopt langs elke pijl;
     fase 2: atomen schuiven, bindingen vervagen of verschijnen,
             ladingen wisselen.
   Optie lq:[dx,dy] bij een atoom: plaats van de lading (bijv. binnen een ring).
   Optie anker:'eind'|'begin' bij een atoom: het label loopt naar links of
   rechts weg en de binding sluit aan op het bindende atoom (bijv. EtO–).
   Ook gebruikt door Reactiemechanismen.
   ===================================================================== */
const FONT='font-family="Atkinson Hyperlegible, system-ui, sans-serif"';
const glad=u=>u<.5?2*u*u:1-((-2*u+2)**2)/2;
const mix=(a,b,u)=>a+(b-a)*u;
const sleutel=(a,b)=>a<b?a+'~'+b:b+'~'+a;
// straal waarbinnen een binding stopt (hangt af van de lengte van het label)
const straal=t=>t?Math.max(10,4+String(t).replace(/[₀-₉⁺⁻]/g,'').length*6):4;

function pos(fA,fB,id,u){const a=fA.atomen[id],b=fB?.atomen[id];
  if(a&&b)return {x:mix(a.x,b.x,u),y:mix(a.y,b.y,u)};const z=a||b;return {x:z.x,y:z.y};}
function punt(frame,ref,P){ // beginpunt of eindpunt van een pijl
  if(ref[0]==='a')return {...P(ref[1]),atoom:ref[1]};
  const p=P(ref[1]),q=P(ref[2]);return {x:(p.x+q.x)/2,y:(p.y+q.y)/2,binding:true};}
// kromme pijl als kwadratische bézier; bocht >0 buigt links af
export function pijlPad(van,naar,bocht=.35){
  let x1=van.x,y1=van.y,x2=naar.x,y2=naar.y;const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1;
  // begin net naast het atoom (vrij elektronenpaar), eindig net voor het doelatoom
  if(van.atoom){x1+=dx/l*12-dy/l*8;y1+=dy/l*12+dx/l*8;}
  if(naar.atoom){x2-=dx/l*16;y2-=dy/l*16;}
  const cx=(x1+x2)/2-(y2-y1)*bocht,cy=(y1+y2)/2+(x2-x1)*bocht;
  return {x1,y1,cx,cy,x2,y2,d:`M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`};
}
const opPad=(p,s)=>({x:(1-s)**2*p.x1+2*(1-s)*s*p.cx+s*s*p.x2,y:(1-s)**2*p.y1+2*(1-s)*s*p.cy+s*s*p.y2});
const lengte=p=>{let l=0,a=opPad(p,0);for(let i=1;i<=20;i++){const b=opPad(p,i/20);l+=Math.hypot(b.x-a.x,b.y-a.y);a=b;}return l;};

function lijnen(p,q,orde,o,stip,kleur){
  const dx=q.x-p.x,dy=q.y-p.y,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l;
  const ra=p.r,rb=q.r;if(l<ra+rb+2)return '';
  const x1=p.x+ux*ra,y1=p.y+uy*ra,x2=q.x-ux*rb,y2=q.y-uy*rb,nx=-uy*4.2,ny=ux*4.2;
  const st=`stroke="${kleur}" stroke-width="2.6" stroke-linecap="round" opacity="${o.toFixed(2)}" ${stip?'stroke-dasharray="4 5"':''}`;
  const L=(f)=>`<line x1="${(x1+nx*f).toFixed(1)}" y1="${(y1+ny*f).toFixed(1)}" x2="${(x2+nx*f).toFixed(1)}" y2="${(y2+ny*f).toFixed(1)}" ${st}/>`;
  return orde===1?L(0):orde===2?L(-1)+L(1):L(-1.6)+L(0)+L(1.6);
}

/* Teken beeld i, op weg naar beeld i+1 (t van 0 tot 1). */
export function teken(frames,i,t=0,{vak='#6d28d9',inkt='#1d211c'}={}){
  const A=frames[i],B=frames[i+1];if(!B)t=0;
  const fase1=Math.min(1,t/.45),u=t<=.45?0:glad((t-.45)/.55);
  const P=id=>{const p=pos(A,B,id,u);const la=A.atomen[id]?.t,lb=B?.atomen[id]?.t;const an=(u<.5?A.atomen[id]??B?.atomen[id]:B?.atomen[id]??A.atomen[id])?.anker;p.r=an?9:straal(u<.5?la??lb:lb??la);return p;};
  let s='';
  // bindingen
  const ba=new Map(A.bindingen.map(b=>[sleutel(b[0],b[1]),b])),bb=new Map((B?.bindingen||[]).map(b=>[sleutel(b[0],b[1]),b]));
  for(const k of new Set([...ba.keys(),...bb.keys()])){
    const x=ba.get(k),y=bb.get(k),r=x||y,p=P(r[0]),q=P(r[1]);
    if(x&&y&&x[2]===y[2]&&x[3]===y[3])s+=lijnen(p,q,x[2],1,x[3],inkt);
    else{if(x)s+=lijnen(p,q,x[2],1-u,x[3],inkt);if(y&&u>0)s+=lijnen(p,q,y[2],u,y[3],inkt);}
  }
  // atomen
  for(const id of new Set([...Object.keys(A.atomen),...Object.keys(B?.atomen||{})])){
    const a=A.atomen[id],b=B?.atomen[id],p=P(id);
    const o=a&&b?1:a?1-u:u;if(o<=0.01)continue;
    const label=(z,op)=>z&&op>0.01?`<text x="${(p.x+(z.anker==='eind'?8:z.anker==='begin'?-8:0)).toFixed(1)}" y="${p.y.toFixed(1)}" text-anchor="${z.anker==='eind'?'end':z.anker==='begin'?'start':'middle'}" dominant-baseline="central" font-size="${z.klein?15:19}" font-weight="700" fill="${z.kleur||(z.zwak?'#8a929c':inkt)}" opacity="${op.toFixed(2)}">${z.t}</text>`:'';
    if(a&&b&&a.t===b.t&&a.kleur===b.kleur&&a.zwak===b.zwak)s+=label(a,1);else{s+=label(a,(a?1-u:0)*(b?1:o));s+=label(b,(b?u:0)*(a?1:o));}
    const lx=(z)=>z?.lq?p.x+z.lq[0]:z?.t==='C'?p.x:z?.anker?p.x+(z.anker==='eind'?12:-12):p.x+p.r+3,ly=(z)=>z?.lq?p.y+z.lq[1]:z?.t==='C'?p.y+24:p.y-13;
    const lading=(z,op)=>z?.q&&op>0.01?`<g opacity="${op.toFixed(2)}"><circle cx="${lx(z).toFixed(1)}" cy="${ly(z).toFixed(1)}" r="${z.q.startsWith('δ')?0:8}" fill="#fff" stroke="${inkt}" stroke-width="1.4"/><text x="${lx(z).toFixed(1)}" y="${(ly(z)+.5).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="14" font-weight="700" fill="${inkt}">${z.q.startsWith('δ')?z.q:z.q==='+'?'+':'−'}</text></g>`:'';
    if((a?.q||'')===(b?.q||''))s+=lading(a||b,o);else{s+=lading(a,(1-u)*(a&&!b?o:1));s+=lading(b,u*(b&&!a?o:1));}
  }
  // kromme pijlen van het huidige beeld: zichtbaar tot de atomen gaan schuiven
  const po=t<=.45?1:Math.max(0,1-u*2.5);
  if(po>0)for(const pj of A.pijlen||[]){
    const PA=id=>{const p=pos(A,null,id,0);return p;};
    const pad=pijlPad(punt(A,pj.van,PA),punt(A,pj.naar,PA),pj.bocht??.35),L=lengte(pad);
    const deel=t>0&&B?fase1:1;
    s+=`<path d="${pad.d}" fill="none" stroke="${vak}" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="${L.toFixed(1)}" stroke-dashoffset="${(L*(1-deel)).toFixed(1)}" opacity="${po.toFixed(2)}" ${deel>.97?'marker-end="url(#ani-kop)"':''}/>`;
    if(t>0&&t<.45&&B){const e=opPad(pad,Math.min(1,fase1*1.02));const n=Math.hypot(pad.x2-pad.x1,pad.y2-pad.y1)||1;
      const ox=-(pad.y2-pad.y1)/n*4,oy=(pad.x2-pad.x1)/n*4;
      s+=`<circle cx="${(e.x+ox).toFixed(1)}" cy="${(e.y+oy).toFixed(1)}" r="3.2" fill="${vak}"/><circle cx="${(e.x-ox).toFixed(1)}" cy="${(e.y-oy).toFixed(1)}" r="3.2" fill="${vak}"/>`;}
  }
  const defs=`<defs><marker id="ani-kop" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" refX="10" refY="6.5" orient="auto"><path d="M0,0 L13,6.5 L0,13 z" fill="${vak}"/></marker></defs>`;
  return `<g ${FONT}>${defs}${(A.achter||'')}${s}</g>`;
}

/* Afspeler: koppelt een mechanisme aan een <svg> en knoppen. */
export class Afspeler{
  constructor(svg,{opBeeld=()=>{},duur=2400,rust=1300,stil=false,kleur}={}){
    Object.assign(this,{svg,opBeeld,duur,rust,stil,kleur});this.frames=null;this.i=0;this.t=0;this.speelt=false;this.raf=0;this.wacht=0;
  }
  laad(frames){this.stop();this.frames=frames;this.i=0;this.t=0;this.teken();}
  teken(){if(!this.frames)return;this.svg.innerHTML=teken(this.frames,this.i,this.t,this.kleur);this.opBeeld(this.i,this.frames.length,this.speelt);}
  stop(){cancelAnimationFrame(this.raf);clearTimeout(this.wacht);this.speelt=false;if(this.frames&&this.t>0&&this.t<1){this.t=0;}}
  // één overgang naar het volgende beeld
  volgende(klaar){
    if(!this.frames||this.i>=this.frames.length-1){klaar?.();return;}
    cancelAnimationFrame(this.raf);
    if(this.stil){this.i++;this.t=0;this.teken();klaar?.();return;}
    const start=performance.now();
    const stap=nu=>{this.t=Math.min(1,(nu-start)/this.duur);
      if(this.t>=1){this.i++;this.t=0;this.teken();klaar?.();return;}
      this.svg.innerHTML=teken(this.frames,this.i,this.t,this.kleur);this.raf=requestAnimationFrame(stap);};
    this.raf=requestAnimationFrame(stap);
  }
  // Knop Stap: midden in een overgang maakt een klik die overgang af en gaat meteen door naar het volgende beeld.
  stapVerder(){const bezig=!!this.frames&&this.t>0&&this.t<1,i=this.i;this.stop();if(bezig){this.i=i+1;this.t=0;this.teken();}this.volgende();}
  vorige(){this.stop();if(this.i>0)this.i--;this.t=0;this.teken();}
  naar(i){this.stop();this.i=Math.max(0,Math.min(i,this.frames.length-1));this.t=0;this.teken();}
  speel(){
    if(!this.frames)return;if(this.i>=this.frames.length-1)this.i=0;
    this.speelt=true;this.teken();
    const door=()=>{if(!this.speelt)return;if(this.i>=this.frames.length-1){this.speelt=false;this.teken();return;}
      this.volgende(()=>{if(!this.speelt)return;this.wacht=setTimeout(door,this.rust);});};
    this.wacht=setTimeout(door,this.stil?this.rust:300);
  }
  pauze(){this.stop();this.teken();}
}
