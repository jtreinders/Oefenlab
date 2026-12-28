const ruimteSpec=(model,data)=>`data-ruimte-model="${model}" data-ruimte-spec="${esc(JSON.stringify(data))}"`;
/* ============================================================
   HULPFUNCTIES
   ============================================================ */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=(a,b)=>a+Math.random()*(b-a);
const ri=(a,b)=>Math.floor(rnd(a,b+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const sample=(a,n)=>shuffle(a).slice(0,n);
const reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* getal netjes met komma; d = aantal decimalen (of 'sig3' voor 3 significante cijfers) */
function nl(x,d){ if(x==null||Number.isNaN(x)) return '?';
  if(d===undefined){ const r=Math.abs(x)>=1?Math.round(x*1000)/1000:+x.toPrecision(4); return String(r).replace('.',','); }
  return x.toFixed(d).replace('.',','); }
/* wetenschappelijke notatie: 2,5 · 10⁶ */
const SUPN={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
function sci(x,sig=2){ if(x===0) return '0'; const [m,e0]=x.toExponential(sig-1).split('e'); const e=+e0;
  if(e>=-2&&e<=3) return String(+x.toPrecision(sig)).replace('.',',');
  return m.replace('.',',')+' · 10'+String(e).split('').map(c=>SUPN[c]).join(''); }
function sciHTML(x,sig=2){ return sci(x,sig).replace(/10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/,(m,p)=>'10<sup>'+p.split('').map(c=>Object.keys(SUPN).find(k=>SUPN[k]===c)).join('')+'</sup>'); }
/* invoer lezen: komma's, spaties, 2,5·10^6, 2,5x10^6, 2,5e6, 10⁶ */
function num(s){ if(s==null) return NaN; let t=String(s).trim().replace(/\s+/g,'').replace(/[−–]/g,'-');
  t=t.replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>'^'+m.split('').map(c=>Object.keys(SUPN).find(k=>SUPN[k]===c)).join(''));
  t=t.replace(/\^\^/g,'^');
  t=t.replace(/(\d)\.(\d{3})(?=[.,]|$)/g,(m,a,b)=>t.includes(',')?a+b:m); // 1.000,5
  t=t.replace(',', '.');
  const m=t.match(/^(-?\d*\.?\d+)(?:[·*x×]10\^?(-?\d+))?$/i); if(m) return parseFloat(m[1])*(m[2]!=null?Math.pow(10,+m[2]):1);
  const m2=t.match(/^10\^(-?\d+)$/); if(m2) return Math.pow(10,+m2[1]);
  const v=Number(t); return t===''?NaN:v; }
const near=(a,b,tol)=>Number.isFinite(a)&&Math.abs(a-b)<=tol;
const nearRel=(a,b,rel=.02)=>Number.isFinite(a)&&Math.abs(a-b)<=Math.abs(b)*rel+1e-12;
const cssv=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const isDark=()=>false; // site-afspraak: altijd licht

/* ============================================================
   DEELTJES OP CANVAS (bewegend deeltjesmodel)
   water = rode O met twee blauwe H (zoals de tekeningen van JT)
   ============================================================ */
const SP={
  water:{n:'water',r:1.0},
  zout:{n:'zout',r:.62,c:'#f29a3a'},
  na:{n:'natriumion',r:.6,c:'#3f9a4c',q:'+'},
  cl:{n:'chloride-ion',r:.9,c:'#7d4fc0',q:'−'},
  suiker:{n:'suiker',r:.95,c:'#f4f1e6'},
  krijt:{n:'krijt',r:2.3,c:'#f29a3a',cl:7},
  zand:{n:'zand',r:2.5,c:'#c9a15a',cl:8},
  olie:{n:'olie',r:.8,c:'#f2cf3c'},
  druppel:{n:'oliedruppel',r:2.6,c:'#f2cf3c',cl:9},
  kleur:{n:'kleurstof',r:.8,c:'#9b59c9'},
  alcohol:{n:'alcohol',r:1.0},
  n2:{n:'stikstof',r:.9,c:'#5b8fd9'},
  o2:{n:'zuurstof',r:.9,c:'#e05252'},
  co2:{n:'koolstofdioxide',r:1.05},
  grijs:{n:'deeltje',r:1.0,c:'#7d7f80'},
  kwik:{n:'kwik',r:1.0,c:'#b9bec7'},
  goud:{n:'goud',r:1.0,c:'#e6c34a'},
  koper:{n:'koper',r:1.0,c:'#c9763f'},
  ijzer:{n:'ijzer',r:1.0,c:'#8a8d91'},
  roet:{n:'roet',r:1.6,c:'#3a3a3a',cl:5},
  bel:{n:'gasbel',r:2.4},
  kool:{n:'actieve kool',r:2.6,c:'#2e2e2e',cl:8},
  wdrup:{n:'waterdruppel',r:2.6,c:'#4a84d6',cl:6},
};
function ball(ctx,x,y,r,fill,ink){ ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fillStyle=fill; ctx.fill(); ctx.lineWidth=Math.max(1,r*.16); ctx.strokeStyle=ink; ctx.stroke();
  ctx.beginPath(); ctx.arc(x-r*.32,y-r*.34,r*.28,0,7); ctx.fillStyle='rgba(255,255,255,.55)'; ctx.fill(); }
function drawSp(ctx,p,s,ink){
  const x=p.x,y=p.y,a=p.a||0, d=SP[p.sp]||SP.grijs;
  if(p.sp==='water'||p.sp==='alcohol'){
    if(p.sp==='alcohol'){ // C-C-O keten met H's vereenvoudigd
      const ux=Math.cos(a),uy=Math.sin(a); ball(ctx,x-ux*s*.9,y-uy*s*.9,s*.62,'#555',ink); ball(ctx,x,y,s*.62,'#555',ink); ball(ctx,x+ux*s*.85,y+uy*s*.85,s*.55,'#e05252',ink); return; }
    const h=s*.5, dd=s*.78;
    for(const da of [-.95,.95]){ ball(ctx,x+Math.cos(a+da)*dd,y+Math.sin(a+da)*dd,h,'#fff',ink); }
    ball(ctx,x,y,s*.72,'#d83a3a',ink); return; }
  if(p.sp==='n2'||p.sp==='o2'){ const ux=Math.cos(a)*s*.45,uy=Math.sin(a)*s*.45; ball(ctx,x-ux,y-uy,s*.55,d.c,ink); ball(ctx,x+ux,y+uy,s*.55,d.c,ink); return; }
  if(p.sp==='co2'){ const ux=Math.cos(a)*s*.72,uy=Math.sin(a)*s*.72; ball(ctx,x-ux,y-uy,s*.48,'#e05252',ink); ball(ctx,x+ux,y+uy,s*.48,'#e05252',ink); ball(ctx,x,y,s*.5,'#555',ink); return; }
  if(p.sp==='bel'){ ctx.beginPath(); ctx.arc(x,y,s*d.r,0,7); ctx.fillStyle='rgba(255,255,255,.25)'; ctx.fill(); ctx.lineWidth=1.5; ctx.strokeStyle=ink; ctx.stroke();
    ctx.beginPath(); ctx.arc(x-s*.8,y-s*.8,s*.5,0,7); ctx.fillStyle='rgba(255,255,255,.7)'; ctx.fill(); return; }
  if(d.cl){ // cluster (krijt, zand, oliedruppel, roet)
    if(p.sp==='wdrup'){ ctx.beginPath(); ctx.arc(x,y,s*d.r,0,7); ctx.fillStyle='rgba(140,190,236,.35)'; ctx.fill(); ctx.lineWidth=1.4; ctx.strokeStyle='#2f6fb0'; ctx.stroke();
      for(const [qx,qy,qa] of [[-.9,-.5,0],[.8,-.7,2],[0,.9,4]]) drawSp(ctx,{x:x+qx*s,y:y+qy*s,a:a+qa,sp:'water'},s*.6,ink); return; }
    if(p.sp==='druppel'){ ctx.beginPath(); ctx.arc(x,y,s*d.r,0,7); ctx.fillStyle='rgba(242,207,60,.22)'; ctx.fill(); ctx.lineWidth=1.4; ctx.strokeStyle='#c99a12'; ctx.stroke(); }
    const pts=p.cl||(p.cl=clusterPts(d.cl)); for(const q of pts){ const cx=x+(q[0]*Math.cos(a)-q[1]*Math.sin(a))*s*.62, cy=y+(q[0]*Math.sin(a)+q[1]*Math.cos(a))*s*.62; ball(ctx,cx,cy,s*.55,d.c,ink); } return; }
  ball(ctx,x,y,s*d.r,d.c,ink);
  if(d.q){ ctx.fillStyle='#fff'; ctx.font=`700 ${Math.round(s*d.r*1.3)}px system-ui,sans-serif`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(d.q,x,y+.5); }
}
function clusterPts(n){ const pts=[[0,0]]; let k=0; while(pts.length<n&&k<400){ k++; const b=pick(pts), ang=rnd(0,6.28), c=[b[0]+Math.cos(ang)*1.7,b[1]+Math.sin(ang)*1.7];
  if(pts.every(q=>Math.hypot(q[0]-c[0],q[1]-c[1])>1.6)&&Math.hypot(c[0],c[1])<2.9) pts.push(c); } return pts; }

/* PBox: een bewegend bakje deeltjes.
   groups: [{sp, n, mode:'solid'|'liquid'|'gas'|'cluster'|'drop'|'float'}]
   opties: fill (deel van de hoogte met vloeistof), temp (0..1 snelheid), settle (0..1: bezinken/ontmengen), border, tint */
class PBox{
  constructor(canvas,spec){ this.c=canvas;canvas._olBox=this;canvas.dataset.olId='box-'+(window.OefenlabBoxId=(window.OefenlabBoxId||0)+1); this.ctx=canvas.getContext('2d'); this.spec=Object.assign({fill:.8,temp:.5,s:9,settle:0,border:true},spec); this.parts=[]; this.t=0; this.resize(); this.build(); this.loop=this.loop.bind(this); this.running=true; window.OefenlabAnimatie.frame(this.loop); }
  resize(){ const r=this.c.getBoundingClientRect(), dpr=Math.min(2,window.devicePixelRatio||1); this.W=Math.max(80,r.width); this.H=Math.max(60,r.height); this.c.width=this.W*dpr; this.c.height=this.H*dpr; this.ctx.setTransform(dpr,0,0,dpr,0,0); }
  region(mode){ const W=this.W,H=this.H,pad=this.spec.s*1.2, f=this.spec.fill; if(mode==='gas') return [pad,pad,W-pad,H-pad]; return [pad,H*(1-f)+pad*.6,W-pad,H-pad]; }
  build(){ this._olRevision=(this._olRevision||0)+1; const S=this.spec; this.parts=[];
    if(S.dense&&!S._dd){ S._dd=1; const reg=this.region('liquid'), area=(reg[2]-reg[0])*(reg[3]-reg[1]); const fl=S.groups.filter(g=>g.mode!=='gas'&&g.mode!=='solid');
      const occ=fl.reduce((a,g)=>a+g.n*Math.PI*Math.pow((SP[g.sp]||SP.grijs).r*S.s*.9,2),0); const k=occ>0?Math.max(1,area*S.dense/occ):1; S.groups=S.groups.map(g=>fl.includes(g)?Object.assign({},g,{n:Math.round(g.n*k)}):g); }
    if(S.lattice){ // één rooster met verschillende soorten (bv. legering)
      const all=shuffle(S.groups.flatMap(g=>Array(g.n).fill(g.sp))), n=all.length, R=S.s*1.05, cols=Math.ceil(Math.sqrt(n*1.6)), rows=Math.ceil(n/cols), gap=R*2.25, x0=(this.W-(cols-1)*gap)/2, y0=this.H-S.s*1.4-(rows-1)*gap-R;
      all.forEach((sp,i)=>{ const cx=x0+(i%cols)*gap, cy=y0+Math.floor(i/cols)*gap; this.parts.push({sp,mode:'solid',hx:cx,hy:cy,x:cx,y:cy,a:rnd(0,6.3),R}); }); return; }
    for(const g of S.groups){ const reg=this.region(g.mode), R=(SP[g.sp]||SP.grijs).r*S.s;
      if(g.mode==='solid'){ const cols=g.cols||Math.ceil(Math.sqrt(g.n*1.6)), rows=Math.ceil(g.n/cols), gap=R*2.25; const x0=(this.W-(cols-1)*gap)/2, y0=this.H-S.s*1.4-(rows-1)*gap-R;
        for(let i=0;i<g.n;i++){ const cx=x0+(i%cols)*gap, cy=y0+Math.floor(i/cols)*gap; this.parts.push({sp:g.sp,mode:'solid',hx:cx,hy:cy,x:cx,y:cy,vx:0,vy:0,a:rnd(0,6.3),R}); } continue; }
      for(let i=0;i<g.n;i++){ const p={sp:g.sp,mode:g.mode,x:rnd(reg[0]+R,reg[2]-R),y:rnd(reg[1]+R,reg[3]-R),a:rnd(0,6.3),va:rnd(-.02,.02),R};
        const sp=g.mode==='gas'?1.6:.35; const ang=rnd(0,6.3); p.vx=Math.cos(ang)*sp; p.vy=Math.sin(ang)*sp; if(g.y!=null) p.y=g.y; this.parts.push(p); } }
    this.relax(40); }
  relax(it){ for(let k=0;k<it;k++) this.separate(1); }
  separate(str){ const P=this.parts; for(let i=0;i<P.length;i++) for(let j=i+1;j<P.length;j++){ const a=P[i],b=P[j]; if(a.mode==='solid'&&b.mode==='solid') continue; if(a.mode==='gas'||b.mode==='gas') continue;
      const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01,m=(a.R+b.R)*.92; if(d<m){ const push=(m-d)/2*str, ux=dx/d,uy=dy/d; if(a.mode!=='solid'){a.x-=ux*push;a.y-=uy*push;} if(b.mode!=='solid'){b.x+=ux*push;b.y+=uy*push;} } } }
  set(o){ Object.assign(this.spec,o); }
  /* fase van alle deeltjes: 'vast' | 'smelt' | 'vloeibaar' | 'kook' | 'gas'; f = deel dat al over is */
  setPhase(ph,f=0){ const n=this.parts.length; let nSolid=0,nGas=0;
    if(ph==='vast') nSolid=n; else if(ph==='smelt') nSolid=Math.round(n*(1-f)); else if(ph==='kook') nGas=Math.round(n*f); else if(ph==='gas') nGas=n; else if(ph==='sublim'){ nGas=Math.round(n*f); nSolid=n-nGas; }
    this.setCounts(nSolid,nGas); }
  setCounts(nSolid,nGas){ const P=this.parts, n=P.length, S=this.spec;
    const want=P.map((p,i)=>i<nSolid?'solid':i>=n-nGas?'gas':'liquid');
    if(nSolid){ const cols=Math.ceil(Math.sqrt(n*1.6)), gap=S.s*2.25, x0=(this.W-(cols-1)*gap)/2, rows=Math.ceil(n/cols), y0=this.H-S.s*1.4-(rows-1)*gap-S.s;
      P.forEach((p,i)=>{ if(i<nSolid&&p.mode!=='solid'){ p.hx=x0+(i%cols)*gap; p.hy=y0+Math.floor(i/cols)*gap; } }); }
    P.forEach((p,i)=>{ if(p.mode!==want[i]){ p.mode=want[i]; if(want[i]==='gas'){ const a=rnd(0,6.3); p.vx=Math.cos(a); p.vy=Math.sin(a)-.6; } } });
    S.fill=n-nSolid-nGas>0?.55*(1-nGas/n)+.05:0; }
  step(){ const S=this.spec, T=S.temp, s=S.s;
    for(const p of this.parts){
      if(p.mode==='solid'){ const amp=s*.18*(.3+T); const tx=p.hx+Math.sin(this.t*.31+p.hx)*amp*rnd(.6,1), ty=p.hy+Math.cos(this.t*.27+p.hy)*amp*rnd(.6,1);
        if(Math.hypot(p.x-tx,p.y-ty)>s*.6){ p.x+=(tx-p.x)*.12; p.y+=(ty-p.y)*.12; } else { p.x=tx; p.y=ty; } continue; }
      const reg=this.region(p.mode==='gas'?'gas':'liquid'); let v=p.mode==='gas'?(1+T*3.2):(.25+T*.9);
      if(p.mode==='cluster'||p.mode==='drop') v*=.35;
      if(p.mode==='gas'){ p.x+=p.vx*v; p.y+=p.vy*v; }
      else { p.vx+=rnd(-.25,.25); p.vy+=rnd(-.25,.25); const sp=Math.hypot(p.vx,p.vy)||1; p.vx/=sp; p.vy/=sp; p.x+=p.vx*v; p.y+=p.vy*v;
        if(p.mode==='cluster') p.y+=S.settle*1.4; if(p.mode==='drop'||p.mode==='float') p.y-=S.settle*1.4; }
      p.a+=p.va||0;
      const R=p.R; if(p.x<reg[0]+R){p.x=reg[0]+R;p.vx=Math.abs(p.vx);} if(p.x>reg[2]-R){p.x=reg[2]-R;p.vx=-Math.abs(p.vx);}
      if(p.y<reg[1]+R){p.y=reg[1]+R;p.vy=Math.abs(p.vy);} if(p.y>reg[3]-R){p.y=reg[3]-R;p.vy=-Math.abs(p.vy);} }
    this.separate(.5); this.t++; }
  draw(){ const ctx=this.ctx,W=this.W,H=this.H,S=this.spec, ink=isDark()?'#0d0f0c':'#1d211c';
    ctx.clearRect(0,0,W,H);
    if(S.fill>0&&S.groups.some(g=>g.mode!=='gas'&&g.mode!=='solid')){ ctx.fillStyle=S.tint||(isDark()?'rgba(90,140,200,.16)':'rgba(140,190,236,.22)'); ctx.fillRect(0,H*(1-S.fill),W,H*S.fill); }
    for(const p of this.parts) drawSp(ctx,p,S.s,ink);
    if(S.border){ ctx.strokeStyle=cssv('--line')||'#ccc'; ctx.lineWidth=2; ctx.strokeRect(1,1,W-2,H-2); } }
  loop(){ if(!this.c.isConnected){ this.running=false; return; } if(!reduced||this.t<2) this.step(); this.draw(); window.OefenlabAnimatie.frame(this.loop); }
}

/* ============================================================
   BEKERGLAS (SVG) met uiterlijk van een mengsel
   look: {liquid:'#..', clear:true/false, sediment:'#..', layerTop:'#..', drops:'#..', foam:true, smoke:'#..', mist:true, gasOnly:false}
   ============================================================ */
const stoffenOnderbouwBeeld=()=>window.APP_ID==='stoffenlab'&&typeof NIV!=='undefined'&&NIV==='onder';
let onderBeeldId=0;
function beakerSVG(o={}){
  const L=Object.assign({liquid:'#bfe0f5',clear:true,level:.62},o), id='b'+Math.random().toString(36).slice(2,7);
  const x0=40,x1=180,y0=30,y1=210, top=y1-(y1-y0)*L.level;
  let inner='';
  if(L.gasOnly){ // rook of nevel in een afgesloten pot
    inner+=`<rect x="${x0+4}" y="${y0+4}" width="${x1-x0-8}" height="${y1-y0-8}" fill="${L.smoke||'#bbb'}" opacity=".55" filter="url(#${id}f)"/>`;
  } else {
    inner+=`<rect x="${x0+4}" y="${top}" width="${x1-x0-8}" height="${y1-top-4}" fill="${L.liquid}" opacity="${L.clear?.55:.95}"/>`;
    if(!L.clear) inner+=`<rect x="${x0+4}" y="${top}" width="${x1-x0-8}" height="${y1-top-4}" fill="url(#${id}n)" opacity=".7"/>`;
    if(L.sediment) inner+=`<path d="M${x0+4} ${y1-4} L${x0+4} ${y1-22} Q${(x0+x1)/2} ${y1-30} ${x1-4} ${y1-20} L${x1-4} ${y1-4}Z" fill="${L.sediment}" class="sed"/>`;
    if(L.layerTop) inner+=`<rect x="${x0+4}" y="${top}" width="${x1-x0-8}" height="20" fill="${L.layerTop}" opacity=".9"/>`;
    if(L.drops) for(let i=0;i<16;i++){ const cx=rnd(x0+16,x1-16), cy=rnd(top+14,y1-14); inner+=`<circle cx="${cx}" cy="${cy}" r="${rnd(3,7)}" fill="${L.drops}" stroke="#b8901a" stroke-width="1"/>`; }
    if(L.foam){ for(let i=0;i<26;i++){ const cx=rnd(x0+12,x1-12), cy=rnd(top-30,top+6); inner+=`<circle cx="${cx}" cy="${cy}" r="${rnd(5,11)}" fill="#fff" stroke="#9aa" stroke-width="1"/>`; } }
    if(L.lumps) for(let i=0;i<10;i++){ inner+=`<circle cx="${rnd(x0+14,x1-14)}" cy="${rnd(top+10,y1-10)}" r="${rnd(2,4)}" fill="${L.lumps}"/>`; }
  }
  return `<svg viewBox="0 0 220 230" class="beaker" role="img" aria-label="${esc(o.label||'bekerglas')}">
   <defs><pattern id="${id}n" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#fff" opacity=".35"/><circle cx="6" cy="5" r="1" fill="#000" opacity=".12"/></pattern>
   <filter id="${id}f"><feTurbulence baseFrequency=".035" numOctaves="2" seed="${ri(1,99)}"/><feDisplacementMap in="SourceGraphic" scale="30"/><feGaussianBlur stdDeviation="4"/></filter>
   <clipPath id="${id}c"><path d="M${x0} ${y0} L${x0} ${y1-10} Q${x0} ${y1} ${x0+10} ${y1} L${x1-10} ${y1} Q${x1} ${y1} ${x1} ${y1-10} L${x1} ${y0}Z"/></clipPath></defs>
   <g clip-path="url(#${id}c)">${inner}</g>
   ${L.gasOnly?`<rect x="${x0-4}" y="${y0-8}" width="${x1-x0+8}" height="10" rx="3" fill="var(--muted)"/>`:''}
   <path d="M${x0-8} ${y0-4} Q${x0} ${y0-2} ${x0} ${y0+6} L${x0} ${y1-10} Q${x0} ${y1} ${x0+10} ${y1} L${x1-10} ${y1} Q${x1} ${y1} ${x1} ${y1-10} L${x1} ${y0}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>
   ${[.25,.45,.65].map(f=>`<line x1="${x1-26}" x2="${x1-6}" y1="${y1-(y1-y0)*f}" y2="${y1-(y1-y0)*f}" stroke="var(--ink)" stroke-width="1.5" opacity=".55"/>`).join('')}
  </svg>`;
}
/* uiterlijk per soort mengsel */
const LOOK={
  oplossing:{liquid:'#f0a63a',clear:true},
  zoutwater:{liquid:'#bfe0f5',clear:true},
  suiker:{liquid:'#cfe6f7',clear:true},
  thee:{liquid:'#b9631f',clear:true},
  limonade:{liquid:'#e2475a',clear:true},
  suspensie:{liquid:'#d9d4c6',clear:false},
  krijt:{liquid:'#e8e4da',clear:false},
  modder:{liquid:'#8a6a43',clear:false},
  verf:{liquid:'#3f7fc4',clear:false},
  emulsie:{liquid:'#f7f2dc',clear:false},
  melk:{liquid:'#fbfaf4',clear:false},
  ontmengd:{liquid:'#bfe0f5',clear:true,layerTop:'#f2cf3c'},
  bezonken:{liquid:'#d9e8f0',clear:true,sediment:'#b9b2a2'},
  schuim:{liquid:'#f4f0e4',clear:false,foam:true,level:.45},
  rook:{gasOnly:true,smoke:'#6d6d6d'},
  nevel:{gasOnly:true,smoke:'#dfe9f2'},
  water:{liquid:'#bfe0f5',clear:true},
};

/* ============================================================
   SCHEIDINGSOPSTELLINGEN (SVG); stap 0..1 voor animatie; nums = cijfers voor labelopgaven
   ============================================================ */
function numTag(x,y,n){ return `<g class="ntag"><circle cx="${x}" cy="${y}" r="11" fill="var(--red)"/><text x="${x}" y="${y+4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--red-ink)">${n}</text></g>`; }
function lbl(x,y,t,anchor='start'){ return `<text x="${x}" y="${y}" font-size="13" text-anchor="${anchor}" fill="var(--ink)" font-family="var(--font-body)">${t}</text>`; }
function burner(x,y,on=true){ return `<g><g transform="translate(${x-21} ${y-31.5}) scale(.21)">${tecluLijf({slang:true})}</g>
  ${on?`<path class="flame" d="M${x} ${y-34} Q${x+12} ${y-14} ${x+7} ${y-2} L${x-7} ${y-2} Q${x-12} ${y-14} ${x} ${y-34}Z" fill="#4f8ff0" opacity=".85"/><path class="flame" d="M${x} ${y-22} Q${x+6} ${y-10} ${x+3} ${y-2} L${x-3} ${y-2} Q${x-6} ${y-10} ${x} ${y-22}Z" fill="#a9d4ff"/>`:''}</g>`; }
const APP={
  filtreren(o={}){ const t=o.t||0, liq=o.liq||'#e8e4da', filt=o.filt||'#cfe6f7', res=o.res||'#b9a27c', N=o.nums;
    const lvl=272-48*t, xl=lvl>=200?115-(lvl-200)/70*20:115, xr=320-xl;
    return `<svg viewBox="0 0 320 300" role="img" ${ruimteSpec('filtreren',o)} aria-label="filtreren">
      <path d="M95 60 L225 60 L170 130 L170 175 L150 175 L150 130 Z" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>
      <path d="M103 64 L217 64 L164 128 L156 128Z" fill="#fff" stroke="#aaa" stroke-dasharray="4 3" stroke-width="2"/>
      ${t<1?`<path d="M${108+44*t} ${68+42*t} L${212-44*t} ${68+42*t} L162 ${122} L158 ${122}Z" fill="${liq}" opacity="${1-t*.5}"/>`:''}
      ${t>0?`<path d="M140 116 Q160 ${104-8*t} 180 116 L164 128 L156 128Z" fill="${res}"/>`:''}
      ${t>0&&t<1?`<rect x="157" y="175" width="6" height="${Math.max(0,lvl-175)}" fill="${filt}"/>`:''}
      ${t>0?`<path d="M${xl} ${lvl} L${xr} ${lvl} L223 271 Q224 277 216 277 L104 277 Q96 277 97 271Z" fill="${filt}" opacity=".85"/>`:''}
      <path d="M115 190 L115 200 L95 270 Q92 280 104 280 L216 280 Q228 280 225 270 L205 200 L205 190" fill="none" stroke="var(--ink)" stroke-width="3"/>
      ${o.labels?lbl(232,100,'filter')+lbl(232,122,'residu')+lbl(232,262,'filtraat')+lbl(30,150,'trechter'):''}
      ${N?numTag(240,70,N[0])+numTag(185,112,N[1])+numTag(240,250,N[2])+numTag(80,150,N[3]):''}
    </svg>`; },
  bezinken(o={}){ const t=o.t||0, sed=o.sed||'#b9a27c', liq=o.liq||'#d8c7a2', pour=o.pour, N=o.nums;
    const tube=(x,phase)=>`<g transform="translate(${x},0)"><path d="M0 50 L0 230 Q0 258 26 258 Q52 258 52 230 L52 50" fill="none" stroke="var(--ink)" stroke-width="3"/>
      <path d="M3 90 L3 230 Q3 255 26 255 Q49 255 49 230 L49 90Z" fill="${phase>0?'#eef4f6':liq}" opacity="${phase>0?.9:.95}"/>
      ${phase>0?`<path d="M3 ${255-26*phase} L49 ${255-26*phase} L49 230 Q49 255 26 255 Q3 255 3 230Z" fill="${sed}"/>`:`<rect x="3" y="90" width="46" height="165" fill="url(#np)" opacity=".7"/>`}</g>`;
    return `<svg viewBox="0 0 320 290" role="img" ${ruimteSpec('bezinken',o)} aria-label="bezinken"><defs><pattern id="np" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#7a5a2a" opacity=".5"/></pattern></defs>
      ${tube(40,0)}<path d="M108 150 L148 150" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah)"/><text x="128" y="140" font-size="12" text-anchor="middle" fill="var(--ink)">wachten</text>
      ${tube(170,Math.max(.02,t))}
      ${pour?`<g transform="translate(250,40) rotate(-35)"><rect x="0" y="0" width="30" height="110" rx="12" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="2" y="70" width="26" height="38" rx="10" fill="#eef4f6"/></g>`:''}
      <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs>
      ${o.labels?lbl(228,140,'helder')+lbl(228,250,'neerslag'):''}
      ${N?numTag(240,140,N[0])+numTag(240,248,N[1]):''}
    </svg>`; },
  centrifugeren(o={}){ const t=o.t||0, ang=t*720;
    return `<svg viewBox="0 0 320 290" role="img" ${ruimteSpec('centrifugeren',o)} aria-label="centrifuge">
      <circle cx="160" cy="150" r="110" fill="var(--wash)" stroke="var(--ink)" stroke-width="3"/>
      <g transform="rotate(${ang} 160 150)">${[0,90,180,270].map(a=>`<g transform="rotate(${a} 160 150)"><rect x="150" y="50" width="20" height="78" rx="9" fill="#fff" stroke="var(--ink)" stroke-width="2"/>
        <rect x="152" y="60" width="16" height="62" rx="7" fill="${t>=1?'#eef4f6':'#c4a77d'}" opacity=".9"/>${t>=1?`<rect x="152" y="52" width="16" height="18" rx="7" fill="#9c7a48"/>`:''}</g>`).join('')}</g>
      <circle cx="160" cy="150" r="10" fill="var(--ink)"/>
      ${t>=1?lbl(20,280,'zware deeltjes zijn naar buiten (de bodem van de buis) geslingerd'):''}</svg>`; },
  extraheren(o={}){ const t=o.t||0;
    return `<svg viewBox="0 0 320 290" role="img" ${ruimteSpec('extraheren',o)} aria-label="extraheren">
      <path d="M70 60 L70 250 Q70 262 82 262 L238 262 Q250 262 250 250 L250 60" fill="none" stroke="var(--ink)" stroke-width="3"/>
      <rect x="73" y="90" width="174" height="169" fill="${t>0?`rgba(185,99,31,${.15+.6*t})`:'rgba(191,224,245,.6)'}"/>
      <g>${[[110,200],[150,220],[200,205],[130,240],[185,240],[220,232]].map(([x,y],i)=>`<path d="M${x} ${y} q12 -16 26 0 q-12 14 -26 0z" fill="${t>.5?'#7c5a2e':'#3f8a3a'}" stroke="var(--ink)" stroke-width="1.5" transform="rotate(${i*31} ${x+13} ${y})"/>`).join('')}</g>
      ${[...Array(Math.round(16*t))].map((_,i)=>`<circle cx="${rnd(85,235)}" cy="${rnd(100,190)}" r="3" fill="#8a3e10"/>`).join('')}
      ${o.labels?lbl(256,120,'oplosmiddel')+lbl(256,230,'blaadjes'):''}</svg>`; },
  adsorberen(o={}){ const t=o.t||0;
    return `<svg viewBox="0 0 320 290" role="img" ${ruimteSpec('adsorberen',o)} aria-label="adsorberen">
      <path d="M70 60 L70 250 Q70 262 82 262 L238 262 Q250 262 250 250 L250 60" fill="none" stroke="var(--ink)" stroke-width="3"/>
      <rect x="73" y="90" width="174" height="169" fill="rgba(155,89,201,${.55*(1-t)+.05})"/>
      ${[...Array(14)].map((_,i)=>{const x=90+(i%7)*22, y=t>0?240-(i>6?16:0):110+Math.floor(i/7)*30; return `<circle cx="${x}" cy="${y}" r="7" fill="#2e2e2e" stroke="var(--ink)"/>${t>0?`<circle cx="${x+5}" cy="${y-5}" r="3" fill="#9b59c9"/><circle cx="${x-5}" cy="${y-3}" r="3" fill="#9b59c9"/>`:''}`;}).join('')}
      ${o.labels?lbl(256,110,'kleurstof'):''}${t>0?lbl(256,245,'kool + kleurstof'):lbl(256,130,'actieve kool')}</svg>`; },
  indampen(o={}){ const t=o.t||0, N=o.nums;
    return `<svg viewBox="0 0 320 290" role="img" ${ruimteSpec('indampen',o)} aria-label="indampen">
      <path d="M80 120 Q160 190 240 120" fill="${t<1?'rgba(191,224,245,.8)':'none'}" stroke="var(--ink)" stroke-width="3"/>
      ${t>0?[...Array(Math.round(12*t))].map(()=>`<circle cx="${rnd(120,200)}" cy="${rnd(60,110)}" r="3.5" fill="#4a84d6" opacity=".7"/>`).join(''):''}
      ${t>.6?[...Array(10)].map(()=>(()=>{const x=rnd(120,195),y=rnd(140,150);return `<rect x="${x}" y="${y}" width="6" height="6" fill="#fff" stroke="var(--ink)" stroke-width="1" transform="rotate(${ri(0,45)} ${x+3} ${y+3})"/>`;})()).join(''):''}
      <line x1="90" y1="175" x2="230" y2="175" stroke="var(--ink)" stroke-width="3"/>${burner(160,200)}
      ${o.labels?lbl(250,120,'indampschaal'):''}${t>.6?lbl(205,160,'zout blijft over'):''}${t>0&&t<1?lbl(210,70,'water verdampt'):''}</svg>`; },
  destilleren(o={}){ const t=o.t||0, N=o.nums, temp=o.temp;
    return `<svg viewBox="-20 0 360 290" role="img" ${ruimteSpec('destilleren',o)} aria-label="destilleren">
      <circle cx="80" cy="170" r="45" fill="none" stroke="var(--ink)" stroke-width="3"/>
      <path d="M38 185 A45 45 0 0 0 122 185 Z" fill="${o.liq||'rgba(216,58,58,.45)'}" opacity="${1-t*.4}"/>
      <rect x="72" y="70" width="16" height="62" fill="none" stroke="var(--ink)" stroke-width="3"/>
      <line x1="80" y1="40" x2="80" y2="110" stroke="var(--ink)" stroke-width="3"/><circle cx="80" cy="112" r="5" fill="var(--red)"/><line x1="80" y1="${110-(temp!=null?Math.min(60,temp*.5):20)}" x2="80" y2="110" stroke="var(--red)" stroke-width="3"/>
      ${temp!=null?`<text x="96" y="52" font-size="13" font-weight="700" fill="var(--red)">${nl(temp,0)} °C</text>`:''}
      <path d="M88 85 L250 155" stroke="var(--ink)" stroke-width="3"/><path d="M140 95 L250 143 L240 165 L130 117Z" fill="rgba(140,190,236,.35)" stroke="var(--ink)" stroke-width="2"/>
      <path d="M150 90 l0 -18 M232 168 l0 18" stroke="#4a84d6" stroke-width="5"/>
      ${t>0?[...Array(5)].map((_,i)=>`<circle cx="${110+i*28}" cy="${92+i*12}" r="3" fill="#4a84d6"/>`).join(''):''}
      <path d="M250 155 L262 170" stroke="var(--ink)" stroke-width="3"/>
      <path d="M262 180 L262 260 Q262 268 270 268 L300 268 Q308 268 308 260 L308 180" fill="none" stroke="var(--ink)" stroke-width="3"/>
      <rect x="265" y="${265-50*t}" width="40" height="${50*t}" fill="rgba(140,190,236,.7)"/>
      ${burner(80,240)}
      ${o.labels?lbl(66,60,'thermometer','end')+lbl(240,205,'koelwater')+lbl(256,240,'destillaat','end')+lbl(32,226,'residu','end'):''}
      ${N?numTag(62,42,N[0])+numTag(248,200,N[1])+numTag(285,215,N[2])+numTag(22,195,N[3])+numTag(118,262,N[4]):''}
    </svg>`; },
};

/* ============================================================
   EENHEDENTRAP (massa of volume)
   ============================================================ */
const MASS_U=['mg','g','kg','t'];
const VOL_U=['mL','L'], VOL3=['cm³','dm³','m³'];
function ladderSVG(kind,from,to){
  if(kind==='massa'){ const U=MASS_U, i=U.indexOf(from), j=U.indexOf(to);
    const rows=U.map((u,k)=>`<g transform="translate(${70+k*55},${40+k*52})"><rect x="0" y="0" width="92" height="34" rx="8" fill="${k===i||k===j?'var(--wash)':'var(--card)'}" stroke="${k===i?'var(--red)':k===j?'var(--green)':'var(--line)'}" stroke-width="3"/><text x="46" y="23" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">${u==='t'?'ton (t)':u}</text></g>`).join('');
    let arr=''; for(let k=0;k<3;k++){ const on=(i<j&&k>=i&&k<j)||(i>j&&k>=j&&k<i); const down=i<j;
      arr+=`<g opacity="${on?1:.3}"><path d="M${162+k*55} ${57+k*52} Q${200+k*55} ${70+k*52} ${180+k*55} ${92+k*52}" fill="none" stroke="var(--green)" stroke-width="3" marker-end="url(#ad)"/><text x="${205+k*55}" y="${85+k*52}" font-size="14" font-weight="700" fill="var(--green)">: 1000</text>
        <path d="M${125+k*55} ${92+k*52} Q${60+k*55} ${85+k*52} ${80+k*55} ${57+k*52}" fill="none" stroke="var(--red)" stroke-width="3" marker-end="url(#ar)"/><text x="${10+k*55}" y="${80+k*52}" font-size="14" font-weight="700" fill="var(--red)">× 1000</text></g>`; }
    return `<svg viewBox="0 0 330 260" role="img" aria-label="eenhedentrap massa"><defs>${mk('ad','var(--green)')}${mk('ar','var(--red)')}</defs>${arr}${rows}</svg>`; }
  // volume: twee rijen; cm³=mL, dm³=L
  const pos={ 'cm³':[30,40],'dm³':[140,40],'m³':[250,40],'mL':[30,160],'L':[140,160] };
  const a=pos[from], b=pos[to];
  const box=(u)=>{ const [x,y]=pos[u]; const hl=u===from?'var(--red)':u===to?'var(--green)':'var(--line)'; return `<g transform="translate(${x},${y})"><rect width="70" height="34" rx="8" fill="${u===from||u===to?'var(--wash)':'var(--card)'}" stroke="${hl}" stroke-width="3"/><text x="35" y="23" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">${u}</text></g>`; };
  const link=(x1,x2,y,lab1,lab2)=>`<path d="M${x1} ${y-6} Q${(x1+x2)/2} ${y-34} ${x2} ${y-6}" fill="none" stroke="var(--green)" stroke-width="3" marker-end="url(#ad)"/><text x="${(x1+x2)/2}" y="${y-30}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--green)">${lab1}</text>
    <path d="M${x2} ${y+40} Q${(x1+x2)/2} ${y+66} ${x1} ${y+40}" fill="none" stroke="var(--red)" stroke-width="3" marker-end="url(#ar)"/><text x="${(x1+x2)/2}" y="${y+76}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--red)">${lab2}</text>`;
  return `<svg viewBox="0 0 340 260" role="img" aria-label="eenhedentrap volume"><defs>${mk('ad','var(--green)')}${mk('ar','var(--red)')}</defs>
    ${link(100,140,40,': 1000','× 1000')}${link(210,250,40,': 1000','× 1000')}${link(100,140,160,': 1000','× 1000')}
    <line x1="65" y1="76" x2="65" y2="158" stroke="var(--muted)" stroke-width="3" stroke-dasharray="5 4"/><line x1="175" y1="76" x2="175" y2="158" stroke="var(--muted)" stroke-width="3" stroke-dasharray="5 4"/>
    <text x="70" y="120" font-size="12" fill="var(--muted)">=</text><text x="180" y="120" font-size="12" fill="var(--muted)">=</text>
    ${Object.keys(pos).map(box).join('')}</svg>`;
}
function mk(id,c){ return `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`; }

/* ============================================================
   MAATCILINDER met schaalverdeling en meniscus
   ============================================================ */
let cilNummer=0;
function cylinderSVG({cap=100,lev=60,stone=false,zoom=false,label='',w=110}={}){
  const div=cap<=10?.2:cap<=25?.5:cap<=50?1:cap<=100?1:cap<=250?2:5, major=cap<=10?1:cap<=25?5:cap<=50?10:cap<=100?10:cap<=250?50:100;
  const y0=40,y1=300, schaal=(y1-y0)/cap, yv=v=>y1-v*schaal;
  const id='cil-'+(++cilNummer), midX=(20+w)/2, ly=yv(lev), hol=5;
  let ticks=''; for(let v=0;v<=cap+1e-9;v+=div){
    const groot=Math.abs(v/major-Math.round(v/major))<1e-6, tussen=!groot&&Math.abs((v*2)/major-Math.round((v*2)/major))<1e-6;
    ticks+=`<line x1="30" x2="${30+(groot?22:tussen?15:9)}" y1="${yv(v)}" y2="${yv(v)}" stroke="#416077" stroke-width="${groot?1.5:.85}"/>`;
    if(groot&&v>0)ticks+=`<text x="56" y="${yv(v)+4}" font-size="11.5" font-weight="600" fill="#294359">${nl(v)}</text>`;
  }
  /* Kwadratische kromme: uiteinden op ly−5 en controlepunt op ly+5.
     Het diepste punt valt exact samen met de af te lezen schaalhoogte ly. */
  const meniscus=`M23 ${ly-hol}Q${midX} ${ly+hol} ${w-3} ${ly-hol}`;
  return `<svg viewBox="0 0 ${w+20} 330" role="img" ${ruimteSpec('maatcilinder',{cap,lev,stone})} aria-label="${esc(label||'maatcilinder')}" class="cyl">
    <defs><linearGradient id="${id}-glas"><stop stop-color="#b9d1df"/><stop offset=".13" stop-color="#eef7fa"/><stop offset=".65" stop-color="#f8fcfd"/><stop offset="1" stop-color="#b6cfde"/></linearGradient>
    <linearGradient id="${id}-water" x2="0%" y2="100%"><stop stop-color="#a9d8f0"/><stop offset="1" stop-color="#79b5d3"/></linearGradient></defs>
    <ellipse cx="${midX}" cy="315" rx="${w*.49}" ry="5" fill="#9eb4c2" opacity=".4"/>
    <path d="M20 22v${y1-20}q0 8 10 8h${w-40}q10 0 10-8V22" fill="url(#${id}-glas)" stroke="#4c6a7b" stroke-width="1.8"/>
    ${lev>0?`<path d="${meniscus}V${y1-3}q0 7-10 7H33q-10 0-10-7Z" fill="url(#${id}-water)" opacity=".72"/>
    <path d="${meniscus}" fill="none" stroke="#386f97" stroke-width="1.75" data-meniscus-y="${ly}"/>`:''}
    ${stone?`<path d="M${midX-23} ${y1-5}q-10-11 0-27l9-10 19-1 14 15 3 13-9 10z" fill="#798894" stroke="#4b5c6a" stroke-width="1.4"/><path d="M${midX-19} ${y1-29}l11-8m12 6 9 10" fill="none" stroke="#b3c2c9" stroke-width="1.5"/>`:''}
    <path d="M26 30v${y1-43}m${w-56} -3V30" stroke="#fff" stroke-opacity=".78" stroke-width="2.35" fill="none"/>
    <ellipse cx="${midX}" cy="22" rx="${(w-20)/2}" ry="4.25" fill="#e4f0f7" stroke="#5b7a8e" stroke-width="1.2"/>
    <path d="M10 ${y1+5}H${w+10}l4 4v5H6v-5z" fill="#6c8598" stroke="#496477" stroke-width="1.3"/>
    ${ticks}<text x="${midX}" y="14" text-anchor="middle" font-size="11" fill="#456479">mL</text>
  </svg>`;
}

/* ============================================================
   DOOS met afmetingen
   ============================================================ */
function onderMeetblok(l,b,h){
  const id='ob-meting-'+(++onderBeeldId), rand='#4c667b', maat='#a54b37';
  const dim=(d,x,y,tekst)=>`<path d="${d}" fill="none" stroke="${maat}" stroke-width="1.6" marker-start="url(#${id})" marker-end="url(#${id})"/>
    <text x="${x}" y="${y}" text-anchor="middle" fill="${maat}" font-size="13" font-weight="700">${esc(tekst)}</text>`;
  return `<svg viewBox="0 0 325 238" role="img" aria-label="Blok: ${esc(l)}, ${esc(b)}, ${esc(h)}" data-ob-meetblok="">
    <defs><marker id="${id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L8 4 0 8z" fill="${maat}"/></marker></defs>
    <path d="M57 92l47-42h134l-47 42z" fill="#dbeaf3" stroke="${rand}" stroke-width="1.6"/>
    <path d="M191 92l47-42v105l-47 42z" fill="#7597af" stroke="${rand}" stroke-width="1.6"/>
    <path d="M57 92h134v105H57z" fill="#a2c2d7" stroke="${rand}" stroke-width="1.6"/>
    <path d="M61 98h122m-124 0v92m49-135h119" stroke="#eef8fc" stroke-width="2.5" fill="none"/>
    <path d="M57 199v21m134-21v21M192 200l9 9m37-54 9 9M238 50h22m-22 105h22" stroke="#8098a7" stroke-width="1" fill="none"/>
    ${dim('M59 216h130',124,235,l)}
    ${dim('M202 205l45-40',245,203,b)}
    ${dim('M256 52v101',288,105,h)}
  </svg>`;
}
function boxSVG(l,b,h){ if(stoffenOnderbouwBeeld())return onderMeetblok(l,b,h); return `<svg viewBox="0 0 320 240" role="img" aria-label="doos">
  <path d="M60 90 L200 90 L250 50 L110 50Z" fill="#d8b46a" stroke="var(--ink)" stroke-width="2"/><path d="M200 90 L250 50 L250 160 L200 200Z" fill="#a8843f" stroke="var(--ink)" stroke-width="2"/><rect x="60" y="90" width="140" height="110" fill="#c79d4e" stroke="var(--ink)" stroke-width="2"/>
  <path d="M120 90 L170 50" stroke="#7a5a2a" stroke-width="10" opacity=".5"/>
  <line x1="60" y1="216" x2="200" y2="216" stroke="var(--red)" stroke-width="2.5" marker-start="url(#r1)" marker-end="url(#r2)"/><text x="130" y="236" text-anchor="middle" font-size="15" font-weight="700" fill="var(--red)">${l}</text>
  <line x1="212" y1="206" x2="262" y2="166" stroke="var(--red)" stroke-width="2.5" marker-start="url(#r1)" marker-end="url(#r2)"/><text x="262" y="200" font-size="15" font-weight="700" fill="var(--red)">${b}</text>
  <line x1="268" y1="50" x2="268" y2="150" stroke="var(--red)" stroke-width="2.5" marker-start="url(#r1)" marker-end="url(#r2)"/><text x="276" y="105" font-size="15" font-weight="700" fill="var(--red)">${h}</text>
  <defs><marker id="r2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--red)"/></marker><marker id="r1" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M10 0L0 5L10 10z" fill="var(--red)"/></marker></defs></svg>`; }

/* ============================================================
   ETIKET + PERCENTAGESTAAF
   ============================================================ */
function labelSVG(title,lines,color='#e2475a'){ return `<svg viewBox="0 0 260 170" role="img" aria-label="etiket ${esc(title)}">
  <rect x="10" y="10" width="240" height="150" rx="14" fill="${color}" stroke="var(--ink)" stroke-width="2.5"/>
  <text x="130" y="44" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" font-family="var(--font-hand)">${esc(title)}</text>
  ${lines.map((t,i)=>`<text x="26" y="${76+i*22}" font-size="15" fill="#fff">${t}</text>`).join('')}</svg>`; }
function pctBar(p,lab,color='var(--red)'){ const w=Math.max(0,Math.min(100,p)); return `<div class="pctbar"><div class="pb"><i style="width:${w}%;background:${color}"></i></div><span>${lab}</span></div>`; }

/* ============================================================
   DICHTHEIDSBAK: blokjes drijven / zweven / zinken
   ============================================================ */
const LIQ={water:{n:'water',rho:1.00,c:'rgba(110,170,230,.45)'},olie:{n:'olie',rho:.92,c:'rgba(242,207,60,.5)'},alcohol:{n:'alcohol',rho:.80,c:'rgba(200,220,240,.45)'},kwik:{n:'kwik',rho:13.5,c:'rgba(185,190,199,.85)'},zoutwater:{n:'zout water',rho:1.20,c:'rgba(150,200,230,.5)'},glycerol:{n:'glycerol',rho:1.26,c:'rgba(230,230,240,.6)'}};
function onderDrijfstand(rho,vloeistof){
  return Math.abs(rho-vloeistof)<1e-7?'zweeft':rho<vloeistof?'drijft':'zinkt';
}
function onderDichtbak(L,blocks,dropped,t){
  const id='ob-bak-'+(++onderBeeldId), top=92, bodem=255, grootte=38;
  const glas=`M37 67v173q0 17 20 17h246q20 0 20-17V67`;
  const objecten=blocks.map((b,i)=>{
    const x=58+i*69, stand=onderDrijfstand(b.rho,L.rho);
    const eind=stand==='drijft'?top-grootte*(1-b.rho/L.rho):stand==='zweeft'?159:bodem-grootte-3;
    const y=dropped?28+(eind-28)*t:28;
    return `<g transform="translate(${x} ${y.toFixed(2)})" data-ob-blokstand="${dropped&&t>.999?stand:'voor'}">
      <path d="M0 0l8-5h${grootte}l-8 5Z" fill="${b.c}" stroke="#435e72" stroke-width="1.25"/>
      <path d="M${grootte} 0l8-5v${grootte}l-8 5Z" fill="${b.c}" stroke="#435e72" stroke-width="1.15"/>
      <path d="M${grootte} 0l8-5v${grootte}l-8 5Z" fill="#263d50" opacity=".27"/>
      <path d="M0 0h${grootte}v${grootte}H0z" fill="${b.c}" stroke="#435e72" stroke-width="1.3"/>
      <path d="M3 4h${grootte-6}M4 4v${grootte-9}" stroke="#fff" opacity=".56" stroke-width="1.5" fill="none"/>
      <text x="${grootte/2+2}" y="${grootte/2+4}" text-anchor="middle" font-size="9.4" font-weight="700" fill="#24394d" paint-order="stroke" stroke="#f8fcff" stroke-width="2">${esc(b.n)}</text>
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 360 295" role="img" aria-label="Glazen bak met ${L.n}" data-ob-dichtbak="">
   <defs><clipPath id="${id}-water"><path d="M38 ${top}h284V239q0 16-19 16H57q-19 0-19-16z"/></clipPath></defs>
   <ellipse cx="180" cy="260" rx="150" ry="7" fill="#b9c9d4" opacity=".58"/>
   <path d="${glas}Z" fill="#f3f9fc"/>
   <path d="M37 67q142-15 286 0m-286 0q142 16 286 0" fill="none" stroke="#a8bfce" stroke-width="1.45"/>
   <path d="M38 ${top}q142-11 284 0v147q0 16-19 16H57q-19 0-19-16z" fill="${L.c}"/>
   ${objecten}
   <rect x="38" y="${top}" width="284" height="164" fill="${L.c}" opacity=".21" clip-path="url(#${id}-water)"/>
   <path d="M39 ${top}H321" fill="none" stroke="#688ca7" stroke-width="1.45"/>
   <path d="${glas}" fill="none" stroke="#4b6c81" stroke-width="2.15"/>
   <path d="M46 78v154q0 11 8 14m261-170v155" fill="none" stroke="#fff" opacity=".9" stroke-width="2.2" stroke-linecap="round"/>
   <text x="180" y="280" text-anchor="middle" font-size="13" font-weight="700" fill="#324d62">${L.n} · dichtheid ${nl(L.rho,2)} g/cm³</text></svg>`;
}
function tankSVG(liq,blocks,{dropped=true,t=1}={}){ const L=LIQ[liq], top=90, bot=270;
  if(stoffenOnderbouwBeeld())return onderDichtbak(L,blocks,dropped,t);
  const bl=blocks.map((b,i)=>{ const x=70+i*80, size=44; let yEnd; const r=b.rho/L.rho;
    if(r<0.98) yEnd=top-size*(1-r); else if(r<=1.02) yEnd=(top+bot)/2-size/2; else yEnd=bot-size-2;
    const y=dropped?20+(yEnd-20)*t:20;
    return `<g><rect x="${x}" y="${y}" width="${size}" height="${size}" rx="4" fill="${b.c}" stroke="var(--ink)" stroke-width="2"/><text x="${x+size/2}" y="${y+size/2+5}" text-anchor="middle" font-size="12" font-weight="700" fill="${b.ink||'#1d211c'}">${esc(b.n)}</text></g>`; }).join('');
  return `<svg viewBox="0 0 360 300" role="img" aria-label="bak met ${L.n}">
   <rect x="40" y="${top}" width="280" height="${bot-top}" fill="${L.c}"/>${bl}
   <path d="M40 50 L40 ${bot} L320 ${bot} L320 50" fill="none" stroke="var(--ink)" stroke-width="3"/>
   <text x="180" y="292" text-anchor="middle" font-size="13" fill="var(--ink)">${L.n} (ρ = ${nl(L.rho,2)} g/cm³)</text></svg>`; }

/* weegschaal met display */
function scaleSVG(m,unit='g',obj=''){ return `<svg viewBox="0 0 220 150" role="img" aria-label="weegschaal">
  ${obj}<rect x="30" y="80" width="160" height="16" rx="5" fill="#c8ccd0" stroke="var(--ink)" stroke-width="2"/><path d="M45 96 L175 96 L190 140 L30 140Z" fill="#9aa1a8" stroke="var(--ink)" stroke-width="2"/>
  <rect x="70" y="108" width="80" height="24" rx="4" fill="#1c2b1c"/><text x="144" y="126" text-anchor="end" font-size="16" font-family="monospace" fill="#8ef0a0">${esc(m)} ${unit}</text></svg>`; }

/* ============================================================
   FASEDRIEHOEK
   ============================================================ */
const TRANS={smelten:['vast','vloeibaar'],stollen:['vloeibaar','vast'],verdampen:['vloeibaar','gas'],condenseren:['gas','vloeibaar'],sublimeren:['vast','gas'],rijpen:['gas','vast']};
function triangleSVG({hi=null,names=true,ask=null,mp=false}={}){
  const P={gas:[180,40],vast:[50,250],vloeibaar:[310,250]};
  const arrow=(a,b,off,name)=>{ const [x1,y1]=P[a],[x2,y2]=P[b]; const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux;
    const s=[x1+ux*44+nx*off,y1+uy*44+ny*off],e=[x2-ux*44+nx*off,y2-uy*44+ny*off]; const on=[].concat(hi).includes(name), q=ask===name;
    const ang=Math.atan2(uy,ux)*180/Math.PI, flip=ang>90||ang<-90; const mx=(s[0]+e[0])/2+nx*14*(off>0?1:-1), my=(s[1]+e[1])/2+ny*14*(off>0?1:-1);
    return `<g class="tarr${on?' on':''}"><line x1="${s[0]}" y1="${s[1]}" x2="${e[0]}" y2="${e[1]}" stroke="${on||q?'var(--red)':'#5b8fd9'}" stroke-width="${on||q?5:3.5}" marker-end="url(#${on||q?'tr':'tb'})"/>
      ${names||q?`<text x="${mx}" y="${my+4}" text-anchor="middle" font-size="${q?18:14}" font-weight="700" fill="${q?'var(--red)':'var(--ink)'}" transform="rotate(${flip?ang+180:ang} ${mx} ${my})">${q?'?':name}</text>`:''}</g>`; };
  return `<svg viewBox="0 0 360 290" role="img" aria-label="faseovergangen"><defs>${mk('tb','#5b8fd9')}${mk('tr','var(--red)')}</defs>
    ${Object.entries(P).map(([k,[x,y]])=>`<text x="${x}" y="${y+7}" text-anchor="middle" font-size="22" font-weight="700" fill="var(--green)" font-family="var(--font-hand)">${k}</text>`).join('')}
    ${arrow('vast','vloeibaar',-9,'smelten')}${arrow('vloeibaar','vast',-9,'stollen')}${arrow('vloeibaar','gas',-9,'verdampen')}${arrow('gas','vloeibaar',-9,'condenseren')}${arrow('vast','gas',-9,'sublimeren')}${arrow('gas','vast',-9,'rijpen')}
    ${mp?`<text x="180" y="285" text-anchor="middle" font-size="13" fill="#7a3fb0">smeltpunt = stolpunt · kookpunt = condensatiepunt</text>`:''}</svg>`; }

/* ============================================================
   OPWARMKROMME (temperatuur tegen tijd)
   ============================================================ */
function heatModel({mp,bp,pure=true,t0=-20,tEnd=150,rate=12,plat=3}){
  // tijd in minuten; constant verwarmen
  const pts=[[0,t0]]; let t=0,T=t0; const add=(dt,dT)=>{ t+=dt; T+=dT; pts.push([t,T]); };
  if(pure){ if(mp>t0){ add((mp-T)/rate,mp-T); add(plat,0); } if(bp>T&&bp<tEnd){ add((bp-T)/rate,bp-T); add(plat*1.6,0); } add((tEnd-T)/(rate*1.6),tEnd-T); }
  else { const tr=8; if(mp>t0){ add((mp-tr/2-T)/rate,mp-tr/2-T); add(plat,tr); } if(bp<tEnd){ add((bp-tr-T)/rate,bp-tr-T); add(plat*1.6,tr*2); } add((tEnd-T)/(rate*1.6),tEnd-T); }
  return pts; }
function curveSVG(model,{marks=[],showVal=false,mp,bp,title=''}={}){
  const W=360,H=270,ml=46,mr=14,mt=24,mb=40, tmax=model[model.length-1][0], Ts=model.map(p=>p[1]); const Tmin=Math.min(...Ts), Tmax=Math.max(...Ts);
  const step=(Tmax-Tmin)>400?100:(Tmax-Tmin)>150?50:(Tmax-Tmin)>80?20:10; const lo=Math.floor(Tmin/step)*step, hi=Math.ceil(Tmax/step)*step;
  const X=t=>ml+t/tmax*(W-ml-mr), Y=T=>H-mb-(T-lo)/(hi-lo)*(H-mt-mb);
  let g=''; for(let v=lo;v<=hi;v+=step){ g+=`<line x1="${ml}" x2="${W-mr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${ml-6}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="var(--muted)">${v}</text>`; }
  const tstep=tmax>40?10:tmax>20?5:2; for(let v=0;v<=tmax;v+=tstep){ g+=`<line y1="${mt}" y2="${H-mb}" x1="${X(v)}" x2="${X(v)}" stroke="var(--line)" stroke-width="1" opacity=".6"/><text y="${H-mb+15}" x="${X(v)}" text-anchor="middle" font-size="11" fill="var(--muted)">${v}</text>`; }
  const path=model.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join(' ');
  const mk2=marks.map(m=>{ const T=interpT(model,m.t); return `<circle cx="${X(m.t)}" cy="${Y(T)}" r="7" fill="var(--red)" stroke="var(--card)" stroke-width="2"/><text x="${X(m.t)}" y="${Y(T)-12}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--red)">${m.l}</text>`; }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="opwarmkromme">${g}
    <line x1="${ml}" y1="${H-mb}" x2="${W-mr}" y2="${H-mb}" stroke="var(--ink)" stroke-width="2"/><line x1="${ml}" y1="${mt}" x2="${ml}" y2="${H-mb}" stroke="var(--ink)" stroke-width="2"/>
    <path d="${path}" fill="none" stroke="#2f6fb0" stroke-width="3.5" stroke-linejoin="round"/>${mk2}
    ${showVal&&mp!=null?`<line x1="${ml}" x2="${W-mr}" y1="${Y(mp)}" y2="${Y(mp)}" stroke="#7a3fb0" stroke-dasharray="5 4" stroke-width="2"/>`:''}
    ${showVal&&bp!=null?`<line x1="${ml}" x2="${W-mr}" y1="${Y(bp)}" y2="${Y(bp)}" stroke="#7a3fb0" stroke-dasharray="5 4" stroke-width="2"/>`:''}
    <text x="${(W+ml)/2}" y="${H-6}" text-anchor="middle" font-size="12" fill="var(--ink)">tijd (min)</text><text x="12" y="${(H)/2}" text-anchor="middle" font-size="12" fill="var(--ink)" transform="rotate(-90 12 ${H/2})">temperatuur (°C)</text>
    ${title?`<text x="${W-mr}" y="16" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">${esc(title)}</text>`:''}</svg>`; }
function interpT(model,t){ for(let i=1;i<model.length;i++){ const [a,A]=model[i-1],[b,B]=model[i]; if(t<=b) return A+(B-A)*(t-a)/((b-a)||1); } return model[model.length-1][1]; }
/* in welke fase is de stof op tijdstip t? */
function phaseAt(model,t,mp,bp){ for(let i=1;i<model.length;i++){ const [a,A]=model[i-1],[b,B]=model[i]; if(t<=b){ if(A===B){ return A===mp?'smelt':'kook'; } const T=A+(B-A)*(t-a)/(b-a); return T<mp?'vast':T<bp?'vloeibaar':'gas'; } } return 'gas'; }

/* ============================================================
   MENISCUS / DRUPPELS / CAPILLAIR
   ============================================================ */
function meniscusSVG(kind){ // 'hol' (water in glas), 'bol' (kwik), 'cap' (capillair), 'blad' (druppel op blad), 'draad'
  if(kind==='hol'||kind==='bol'){ const c=kind==='hol'?'#4fae5a':'#b9bec7', y=110, d=kind==='hol'?40:-40;
    return `<svg viewBox="0 0 200 260" role="img" aria-label="vloeistof in een buis"><path d="M60 ${y} Q100 ${y+d} 140 ${y} L140 240 L60 240Z" fill="${c}"/><path d="M58 30 L58 242 L142 242 L142 30" fill="none" stroke="var(--ink)" stroke-width="4"/></svg>`; }
  if(kind==='cap') return `<svg viewBox="0 0 240 260" role="img" aria-label="capillaire werking"><rect x="30" y="170" width="180" height="70" fill="#4747c8" opacity=".85"/>
    <rect x="70" y="60" width="18" height="180" fill="#4747c8" opacity=".85"/><path d="M70 60 Q79 70 88 60" fill="var(--card)"/><rect x="150" y="130" width="34" height="110" fill="#4747c8" opacity=".85"/><path d="M150 130 Q167 145 184 130" fill="var(--card)"/>
    <path d="M28 120 L28 242 L212 242 L212 120 M68 20 L68 200 M90 20 L90 200 M148 90 L148 200 M186 90 L186 200" fill="none" stroke="var(--ink)" stroke-width="3"/>
    <text x="79" y="14" text-anchor="middle" font-size="12" fill="var(--ink)">dun</text><text x="167" y="84" text-anchor="middle" font-size="12" fill="var(--ink)">dik</text></svg>`;
  if(kind==='blad') return `<svg viewBox="0 0 260 200" role="img" aria-label="druppels op een blad"><path d="M20 150 Q130 60 240 150 Q130 190 20 150Z" fill="#5aa84a" stroke="var(--ink)" stroke-width="2.5"/>
    ${[[80,128,14],[140,112,18],[190,128,10],[110,148,8]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.85}" fill="rgba(210,235,255,.85)" stroke="#2f6fb0" stroke-width="1.5"/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.25}" fill="#fff"/>`).join('')}<image href="data:image/webp;base64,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" x="0" y="0" width="260" height="200" preserveAspectRatio="xMidYMid slice"/></svg>`;
  if(kind==='draad') return `<svg viewBox="0 0 260 200" role="img" aria-label="druppel aan een draad"><line x1="10" y1="70" x2="250" y2="90" stroke="#888" stroke-width="5"/>
    <path d="M120 78 Q138 80 134 104 Q128 128 122 104 Q112 82 120 78Z" fill="rgba(210,235,255,.9)" stroke="#2f6fb0" stroke-width="1.5"/></svg>`;
  return ''; }

/* ============================================================
   DRAAD MET GEWICHT (rek)
   ============================================================ */
function wireSVG({l0='',dl='',m='',stretch=.25,label=''}={}){ const top=20, L0=150, L=L0*(1+stretch);
  return `<svg viewBox="0 0 300 300" role="img" ${ruimteSpec('trekdraad',{l0,dl,m,stretch})} aria-label="draad met gewicht">
   <rect x="20" y="10" width="260" height="12" fill="#8b6b3a"/>
   <line x1="90" y1="${top}" x2="90" y2="${top+L0}" stroke="#c98a4a" stroke-width="4" opacity=".45"/>
   <line x1="190" y1="${top}" x2="190" y2="${top+L}" stroke="#c98a4a" stroke-width="4"/>
   <rect x="170" y="${top+L}" width="40" height="34" rx="4" fill="#6d7177" stroke="var(--ink)" stroke-width="2"/><text x="190" y="${top+L+22}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${esc(m)}</text>
   ${l0!==null?`<line x1="60" y1="${top}" x2="60" y2="${top+L0}" stroke="var(--red)" stroke-width="2"/><text x="54" y="${top+L0/2}" text-anchor="end" font-size="14" font-weight="700" fill="var(--red)">ℓ₀</text>
   <text x="54" y="${top+L0/2+18}" text-anchor="end" font-size="12" fill="var(--red)">${esc(l0)}</text>`:''}
   ${dl!==null?`<line x1="235" y1="${top+L0}" x2="235" y2="${top+L}" stroke="var(--green)" stroke-width="3"/><text x="242" y="${top+L0+(L-L0)/2+4}" font-size="14" font-weight="700" fill="var(--green)">Δℓ ${esc(dl)}</text>`:''}
   <line x1="80" x2="250" y1="${top+L0}" y2="${top+L0}" stroke="var(--muted)" stroke-dasharray="4 4"/>
   <text x="90" y="${top+L0+18}" text-anchor="middle" font-size="11" fill="var(--muted)">zonder kracht</text><text x="190" y="${top+L+52}" text-anchor="middle" font-size="11" fill="var(--muted)">met kracht</text></svg>`; }

/* ============================================================
   GASCILINDER (canvas): zuiger, temperatuur, hoeveelheid gas, manometer
   ============================================================ */
class GasBox{
  constructor(canvas,o){ this.c=canvas;canvas._olBox=this;canvas.dataset.olId='box-'+(window.OefenlabBoxId=(window.OefenlabBoxId||0)+1); this.ctx=canvas.getContext('2d'); this.o=Object.assign({V:1,T:293,n:30,showGauge:true,pLabel:null,fixedV:false},o); this.parts=[]; this.t=0; this.resize(); this.sync(); this.loop=this.loop.bind(this); window.OefenlabAnimatie.frame(this.loop); }
  resize(){ const r=this.c.getBoundingClientRect(), dpr=Math.min(2,window.devicePixelRatio||1); this.W=Math.max(120,r.width); this.H=Math.max(120,r.height); this.c.width=this.W*dpr; this.c.height=this.H*dpr; this.ctx.setTransform(dpr,0,0,dpr,0,0); }
  set(o){ Object.assign(this.o,o); this.sync(); }
  geom(){ const W=this.W,H=this.H; const x0=34,x1=W*.62,yB=H-20,yTmax=30; const yT=yB-(yB-yTmax)*Math.min(1,this.o.V); return {x0,x1,yB,yT}; }
  /* Naam voor schermlezers: wat je ziet en de toestand (LABSTIJL §10). Alleen bijwerken als er iets verandert. */
  noem(){ const o=this.o, t=`Gasdeeltjes in een cilinder met ${o.fixedV?'een vaste wand':'een beweegbare zuiger'}: ${Math.round(o.n)} deeltjes, temperatuur ${Math.round(o.T)} K${o.pLabel?', druk '+o.pLabel:''}. Hoe heter, hoe sneller de deeltjes; de wijzer van de drukmeter laat zien hoe vaak ze tegen de wand botsen.`;
    if(this.c.getAttribute('aria-label')!==t){ this.c.setAttribute('role','img'); this.c.setAttribute('aria-label',t); if(!this.c.hasAttribute('aria-describedby')&&document.getElementById('caption')) this.c.setAttribute('aria-describedby','caption'); } }
  /* Na het begin gaat gas erbij of eraf door het ventiel links onderin: hoogstens een deeltje per beeld. */
  sync(){ this.noem(); const n=Math.round(this.o.n); if(this.begonnen&&!reduced) return; this.begonnen=true; while(this.parts.length<n){ const g=this.geom(); const a=rnd(0,6.3); this.parts.push({x:rnd(g.x0+8,g.x1-8),y:rnd(g.yT+8,g.yB-8),vx:Math.cos(a),vy:Math.sin(a),sp:rnd(.7,1.3)}); } this.parts.length=n; }
  stroom(){ const g=this.geom(), yV=g.yB-24, n=Math.round(this.o.n);
    if(this.parts.length<n){ const a=rnd(-.6,.6); this.parts.push({x:g.x0+6,y:yV,vx:Math.cos(a),vy:Math.sin(a),sp:rnd(.7,1.3)}); this.open=25; this.kant=1; }
    else if(this.parts.length>n){ let k=0,best=1e9; this.parts.forEach((q,i)=>{ const d=(q.x-g.x0)**2+(q.y-yV)**2; if(d<best){best=d;k=i;} }); this.parts.splice(k,1); this.open=25; this.kant=-1; }
    else if(this.open>0) this.open--; }
  p(){ return this.o.n*this.o.T/this.o.V; }
  draw(){ const ctx=this.ctx,W=this.W,H=this.H,g=this.geom(), ink=cssv('--ink')||'#1d211c';
    ctx.clearRect(0,0,W,H);
    const v=Math.sqrt(this.o.T/293)*1.8; if(!reduced) this.stroom();
    for(const q of this.parts){ if(!reduced){ q.x+=q.vx*v*q.sp; q.y+=q.vy*v*q.sp; } const r=5;
      if(q.x<g.x0+r){q.x=g.x0+r;q.vx=Math.abs(q.vx);} if(q.x>g.x1-r){q.x=g.x1-r;q.vx=-Math.abs(q.vx);} if(q.y<g.yT+r){q.y=g.yT+r;q.vy=Math.abs(q.vy);} if(q.y>g.yB-r){q.y=g.yB-r;q.vy=-Math.abs(q.vy);}
      ball(ctx,q.x,q.y,5,'#7d7f80',ink); }
    // cilinder en zuiger
    ctx.strokeStyle=ink; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(g.x0,10); ctx.lineTo(g.x0,g.yB); ctx.lineTo(g.x1,g.yB); ctx.lineTo(g.x1,10); ctx.stroke();
    // ventiel: open (groen, met pijl) zolang er gas in of uit stroomt
    const yV=g.yB-24, open=this.open>0; ctx.lineWidth=2; ctx.fillStyle=open?'#bfe5c9':'#c5cbd1'; ctx.fillRect(4,yV-6,g.x0-4,12); ctx.strokeRect(4,yV-6,g.x0-4,12);
    ctx.beginPath(); if(open){ ctx.moveTo(19,yV-6); ctx.lineTo(19,yV-19); } else { ctx.moveTo(11,yV-12); ctx.lineTo(27,yV-12); ctx.moveTo(19,yV-6); ctx.lineTo(19,yV-12); } ctx.stroke();
    if(open){ const d=this.kant, m=17; ctx.strokeStyle='#17703f'; ctx.beginPath(); ctx.moveTo(m-9*d,yV); ctx.lineTo(m+9*d,yV); ctx.moveTo(m+4*d,yV-4); ctx.lineTo(m+9*d,yV); ctx.lineTo(m+4*d,yV+4); ctx.stroke(); ctx.strokeStyle=ink; } ctx.lineWidth=3;
    if(!this.o.fixedV){ ctx.fillStyle='#9aa1a8'; ctx.fillRect(g.x0+2,g.yT-12,g.x1-g.x0-4,12); ctx.strokeRect(g.x0+2,g.yT-12,g.x1-g.x0-4,12); ctx.fillRect((g.x0+g.x1)/2-5,0,10,g.yT-12); }
    else { ctx.fillStyle='#9aa1a8'; ctx.fillRect(g.x0,g.yT-6,g.x1-g.x0,6); }
    // leiding van het gas naar de manometer: onderin, dus bij elke stand van de zuiger op het gas aangesloten
    if(this.o.showGauge){ const R=Math.min(38,W*.1), px=W*.87-R-7; ctx.beginPath(); ctx.moveTo(g.x1,g.yB-8); ctx.lineTo(px,g.yB-8); ctx.lineTo(px,H*.42); ctx.lineTo(W*.87-R,H*.42); ctx.stroke(); }
    // thermometer
    const tx=W*.7, tTop=40, tBot=H-64, f=Math.max(0,Math.min(1,(this.o.T-100)/600));
    // de voeler steekt door de wand in het gas; de schaal loopt van 100 tot 700 K, zodat de vloeistof bij elke stand zichtbaar is
    ctx.beginPath(); ctx.moveTo(tx,tBot+8); ctx.lineTo(g.x1-22,tBot+8); ctx.lineWidth=6; ctx.stroke(); ctx.strokeStyle='#e0393e'; ctx.lineWidth=2.5; ctx.stroke(); ctx.strokeStyle=ink; ctx.lineWidth=3;
    ctx.fillStyle=cssv('--card')||'#fff'; ctx.fillRect(tx-6,tTop,12,tBot-tTop); ctx.strokeRect(tx-6,tTop,12,tBot-tTop);
    ctx.fillStyle='#e0393e'; ctx.fillRect(tx-3,tBot-(tBot-tTop)*f,6,(tBot-tTop)*f); ctx.beginPath(); ctx.arc(tx,tBot+8,9,0,7); ctx.fill(); ctx.stroke();
    // manometer
    if(this.o.showGauge){ const gx=W*.87, gy=H*.42, R=Math.min(38,W*.1); ctx.beginPath(); ctx.arc(gx,gy,R,0,7); ctx.fillStyle=cssv('--card')||'#fff'; ctx.fill(); ctx.stroke();
      const pr=this.parts.length*this.o.T/this.o.V/(30*293), bereik=pr<=4?4:20, ang=Math.PI*.75+Math.min(1,pr/bereik)*Math.PI*1.5; for(let k=0;k<=8;k++){ const a=Math.PI*.75+k/8*Math.PI*1.5; ctx.beginPath(); ctx.moveTo(gx+Math.cos(a)*R*.78,gy+Math.sin(a)*R*.78); ctx.lineTo(gx+Math.cos(a)*R*.95,gy+Math.sin(a)*R*.95); ctx.lineWidth=1.5; ctx.stroke(); }
      ctx.strokeStyle='#e0393e'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(gx,gy); ctx.lineTo(gx+Math.cos(ang)*R*.8,gy+Math.sin(ang)*R*.8); ctx.stroke(); ctx.strokeStyle=ink;
      ctx.fillStyle=ink; ctx.font='12px sans-serif'; ctx.textAlign='center'; ctx.fillText('druk',gx,gy+R+16); if(this.o.pLabel) ctx.fillText(this.o.pLabel,gx,gy+R+32);
      ctx.font='10px sans-serif'; ctx.fillText('0',gx-R*.45,gy+R*.75); ctx.fillText(bereik+'×',gx+R*.42,gy+R*.75); }
  }
  loop(){ if(!this.c.isConnected) return; this.draw(); this.t++; window.OefenlabAnimatie.frame(this.loop); }
}

/* ============================================================
   STOFKAART (pot met stof + eigenschappen)
   ============================================================ */
function onderBuis(fill,state,w){
  const id='ob-buis-'+(++onderBeeldId), wand='M16 20h58v65q0 13-14 13H30q-14 0-14-13Z';
  return `<svg viewBox="0 0 90 106" width="${w}" aria-hidden="true" data-ob-stofmonster="">
    <defs><linearGradient id="${id}"><stop stop-color="#b3cbd8"/><stop offset=".2" stop-color="#ecf7fb"/><stop offset=".7" stop-color="#f8fcfd"/><stop offset="1" stop-color="#b5cddb"/></linearGradient></defs>
    <ellipse cx="45" cy="100" rx="36" ry="4" fill="#b8cbd8" opacity=".57"/><path d="${wand}" fill="url(#${id})" stroke="#466578" stroke-width="1.6"/>
    ${state==='vloeibaar'?`<path d="M19 54q26 5 52 0v30q0 12-11 12H30q-11 0-11-12z" fill="${fill}" opacity=".82"/><path d="M19 54q26 5 52 0" fill="none" stroke="#7695a7" stroke-width="1"/>`
      :state==='gas'?`<path d="M20 24h50v60q0 11-11 11H31q-11 0-11-11z" fill="${fill}" opacity=".34"/>`
      :`<path d="M19 84q6-13 18-11l7-5 15 7 11 3v9q0 9-12 9H31q-12 0-12-10z" fill="${fill}" stroke="#82929d" stroke-width=".8"/><path d="M27 86l9-5m9 0 5-6m6 12 7-5m-29 9 4-2" stroke="#edf4f6" stroke-width="1" fill="none" opacity=".68"/>`}
    <path d="M22 30v49q0 9 5 12m41-60v52" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round"/>
    <rect x="13" y="9" width="64" height="15" rx="4" fill="#7e9bac" stroke="#436174" stroke-width="1.4"/>
    <path d="M18 10v12m6-12v12m6-12v12m6-12v12m6-12v12m6-12v12m6-12v12m6-12v12m6-12v12m6-12v12" fill="none" stroke="#5d7c8f" stroke-width=".65"/>
  </svg>`;
}
function jarSVG(fill,state='vast',{w=90}={}){ if(stoffenOnderbouwBeeld())return onderBuis(fill,state,w); const id='j'+Math.random().toString(36).slice(2,6);
  const cont=state==='vloeibaar'?`<rect x="14" y="52" width="62" height="46" fill="${fill}" opacity=".85"/>`:state==='gas'?`<rect x="14" y="26" width="62" height="72" fill="${fill}" opacity=".3"/>`:state==='korrels'?[...Array(30)].map(()=>`<circle cx="${rnd(18,72)}" cy="${rnd(60,96)}" r="3.2" fill="${fill}" stroke="rgba(0,0,0,.35)" stroke-width=".8"/>`).join(''):`<rect x="22" y="58" width="46" height="38" rx="3" fill="${fill}" stroke="rgba(0,0,0,.35)"/>`;
  return `<svg viewBox="0 0 90 106" width="${w}" aria-hidden="true"><rect x="22" y="6" width="46" height="12" rx="3" fill="#e2b33c" stroke="var(--ink)" stroke-width="2"/>${cont}<path d="M14 22 Q10 22 10 30 L10 96 Q10 102 18 102 L72 102 Q80 102 80 96 L80 30 Q80 22 76 22Z" fill="none" stroke="var(--ink)" stroke-width="2.5"/></svg>`; }

/* ============================================================
   VOORSPEL-CIRKEL (naar de tekening van JT)
   ============================================================ */
function cycleSVG({green=0,state=null}={}){ const gw=Math.min(9,2.5+green*.8);
  return `<svg viewBox="0 0 360 250" role="img" aria-label="cirkel: ik kan het">
   <defs>${mk('cr','#d83a3a')}${mk('cg','#1f8a4c')}</defs>
   <path d="M150 52 Q90 40 82 88" fill="none" stroke="#d83a3a" stroke-width="${state==='red'?6:3.5}" marker-end="url(#cr)" opacity="${state==='green'?.35:1}"/>
   <path d="M100 120 Q130 140 160 128" fill="none" stroke="#d83a3a" stroke-width="${state==='red'?6:3.5}" marker-end="url(#cr)" opacity="${state==='green'?.35:1}"/>
   <path d="M250 120 Q270 80 220 52" fill="none" stroke="#d83a3a" stroke-width="${state==='red'?6:3.5}" marker-end="url(#cr)" opacity="${state==='green'?.35:1}"/>
   <path d="M120 175 Q150 150 170 145" fill="none" stroke="#1f8a4c" stroke-width="${gw}" marker-end="url(#cg)"/>
   <path d="M245 148 Q262 190 240 205" fill="none" stroke="#1f8a4c" stroke-width="${gw}" marker-end="url(#cg)"/>
   <path d="M175 225 Q120 225 105 195" fill="none" stroke="#1f8a4c" stroke-width="${gw}" marker-end="url(#cg)"/>
   <g font-family="var(--font-hand)" font-size="17" fill="var(--ink)">
    <text x="190" y="44" text-anchor="middle">zie je wel!</text>
    <text x="40" y="112">Ik kan het niet</text>
    <text x="172" y="140">Mijn voorspelling klopt!</text>
    <text x="40" y="188" fill="#1f8a4c" font-weight="700">Ik kan het</text>
    <text x="182" y="220">Wat ging goed?</text><text x="182" y="240">Wat kan anders?</text></g></svg>`; }
