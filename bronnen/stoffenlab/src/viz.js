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
    for(const da of [-.95,.95]){ ball(ctx,x+Math.cos(a+da)*dd,y+Math.sin(a+da)*dd,h,'#4a84d6',ink); }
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
function onderGlasMetVulling(id,L,top,inner){
  const kap=L.gasOnly;
  const wand='M40 36L40 190Q40 208 58 208H162Q180 208 180 190V36';
  const licht='M49 49v137q0 11 8 13m112-146v130';
  const peil=`M44 ${top}Q110 ${top+11} 176 ${top}`;
  return `<defs>
    <linearGradient id="${id}-obglas"><stop stop-color="#b9d1df"/><stop offset=".18" stop-color="#edf6fa"/><stop offset=".67" stop-color="#f8fcfd"/><stop offset="1" stop-color="#b6cfde"/></linearGradient>
    <linearGradient id="${id}-obglans" x2="0%" y2="100%"><stop stop-color="#e7f2f8" stop-opacity=".12"/><stop offset=".75" stop-color="#6498b2" stop-opacity=".31"/><stop offset="1" stop-color="#4f809a" stop-opacity=".2"/></linearGradient>
    <clipPath id="${id}c"><path d="${wand}Z"/></clipPath></defs>
    <ellipse cx="110" cy="214" rx="83" ry="7" fill="#b9c9d4" opacity=".58"/>
    <path d="${wand}Z" fill="url(#${id}-obglas)" opacity=".8"/>
    ${!kap&&!L.foam?`<ellipse cx="110" cy="${top+1}" rx="67" ry="6" fill="${L.layerTop||L.liquid}" opacity=".72"/>`:''}
    <g clip-path="url(#${id}c)">${inner}
       ${kap?'':`<path d="${peil}V209H44Z" fill="url(#${id}-obglans)"/>`}
    </g>
    ${!kap&&!L.foam?`<path d="${peil}" fill="none" stroke="#648da5" stroke-width="1.2"/>`:''}
    <path d="${wand}" fill="none" stroke="#46677d" stroke-width="2.1"/>
    <path d="${licht}" stroke="#fff" stroke-width="3.3" opacity=".85" fill="none" stroke-linecap="round"/>
    <ellipse cx="110" cy="35" rx="70" ry="8" fill="none" stroke="#607f93" stroke-width="1.6"/>
    ${kap?`<path d="M37 24h146v12q-73 13-146 0z" fill="#7595a9" stroke="#415f72" stroke-width="1.45"/><path d="M39 30q71 8 142 0" fill="none" stroke="#bbcbd4" stroke-width="1.4"/>`
      :`<path d="M49 33l-19-7 11 12" fill="#e1eff5" stroke="#607f93" stroke-width="1.5" stroke-linejoin="round"/>${[73,89,105,121,137,153,169,185].map((y,i)=>`<path d="M${i%2?151:157} ${y}h${i%2?16:10}" fill="none" stroke="#50778f" stroke-width="1"/>`).join('')}`}`;
}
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
  if(stoffenOnderbouwBeeld())return `<svg viewBox="0 0 220 230" class="beaker" role="img" aria-label="${esc(o.label||(L.gasOnly?'afgesloten pot':'bekerglas'))}" data-ob-mengglas="">
    <defs><pattern id="${id}n" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#fff" opacity=".35"/><circle cx="6" cy="5" r="1" fill="#000" opacity=".12"/></pattern>
    <filter id="${id}f"><feTurbulence baseFrequency=".035" numOctaves="2" seed="${ri(1,99)}"/><feDisplacementMap in="SourceGraphic" scale="30"/><feGaussianBlur stdDeviation="3.3"/></filter></defs>
    ${onderGlasMetVulling(id,L,top,inner)}</svg>`;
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
  return `<svg viewBox="0 0 360 290" role="img" aria-label="bak met ${L.n}">
   <rect x="40" y="${top}" width="280" height="${bot-top}" fill="${L.c}"/>${bl}
   <path d="M40 50 L40 ${bot} L320 ${bot} L320 50" fill="none" stroke="var(--ink)" stroke-width="3"/>
   <text x="320" y="40" text-anchor="end" font-size="13" fill="var(--ink)">${L.n} (ρ = ${nl(L.rho,2)} g/cm³)</text></svg>`; }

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
    ${[[80,128,14],[140,112,18],[190,128,10],[110,148,8]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.85}" fill="rgba(210,235,255,.85)" stroke="#2f6fb0" stroke-width="1.5"/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.25}" fill="#fff"/>`).join('')}</svg>`;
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
  geom(){ const W=this.W,H=this.H; const x0=20,x1=W*.62,yB=H-20,yTmax=30; const yT=yB-(yB-yTmax)*Math.min(1,this.o.V); return {x0,x1,yB,yT}; }
  sync(){ const n=Math.round(this.o.n); while(this.parts.length<n){ const g=this.geom(); const a=rnd(0,6.3); this.parts.push({x:rnd(g.x0+8,g.x1-8),y:rnd(g.yT+8,g.yB-8),vx:Math.cos(a),vy:Math.sin(a),sp:rnd(.7,1.3)}); } this.parts.length=n; }
  p(){ return this.o.n*this.o.T/this.o.V; }
  draw(){ const ctx=this.ctx,W=this.W,H=this.H,g=this.geom(), ink=cssv('--ink')||'#1d211c';
    ctx.clearRect(0,0,W,H);
    const v=Math.sqrt(this.o.T/293)*1.8;
    for(const q of this.parts){ if(!reduced){ q.x+=q.vx*v*q.sp; q.y+=q.vy*v*q.sp; } const r=5;
      if(q.x<g.x0+r){q.x=g.x0+r;q.vx=Math.abs(q.vx);} if(q.x>g.x1-r){q.x=g.x1-r;q.vx=-Math.abs(q.vx);} if(q.y<g.yT+r){q.y=g.yT+r;q.vy=Math.abs(q.vy);} if(q.y>g.yB-r){q.y=g.yB-r;q.vy=-Math.abs(q.vy);}
      ball(ctx,q.x,q.y,5,'#7d7f80',ink); }
    // cilinder en zuiger
    ctx.strokeStyle=ink; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(g.x0,10); ctx.lineTo(g.x0,g.yB); ctx.lineTo(g.x1,g.yB); ctx.lineTo(g.x1,10); ctx.stroke();
    if(!this.o.fixedV){ ctx.fillStyle='#9aa1a8'; ctx.fillRect(g.x0+2,g.yT-12,g.x1-g.x0-4,12); ctx.strokeRect(g.x0+2,g.yT-12,g.x1-g.x0-4,12); ctx.fillRect((g.x0+g.x1)/2-5,0,10,g.yT-12); }
    else { ctx.fillStyle='#9aa1a8'; ctx.fillRect(g.x0,g.yT-6,g.x1-g.x0,6); }
    // thermometer
    const tx=W*.7, tTop=40, tBot=H-40, f=Math.max(0,Math.min(1,(this.o.T-200)/500));
    ctx.fillStyle=cssv('--card')||'#fff'; ctx.fillRect(tx-6,tTop,12,tBot-tTop); ctx.strokeRect(tx-6,tTop,12,tBot-tTop);
    ctx.fillStyle='#e0393e'; ctx.fillRect(tx-3,tBot-(tBot-tTop)*f,6,(tBot-tTop)*f); ctx.beginPath(); ctx.arc(tx,tBot+8,9,0,7); ctx.fill(); ctx.stroke();
    // manometer
    if(this.o.showGauge){ const gx=W*.87, gy=H*.42, R=Math.min(38,W*.1); ctx.beginPath(); ctx.arc(gx,gy,R,0,7); ctx.fillStyle=cssv('--card')||'#fff'; ctx.fill(); ctx.stroke();
      const pr=this.p()/(30*293), ang=Math.PI*.75+Math.min(1,pr/4)*Math.PI*1.5; for(let k=0;k<=8;k++){ const a=Math.PI*.75+k/8*Math.PI*1.5; ctx.beginPath(); ctx.moveTo(gx+Math.cos(a)*R*.78,gy+Math.sin(a)*R*.78); ctx.lineTo(gx+Math.cos(a)*R*.95,gy+Math.sin(a)*R*.95); ctx.lineWidth=1.5; ctx.stroke(); }
      ctx.strokeStyle='#e0393e'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(gx,gy); ctx.lineTo(gx+Math.cos(ang)*R*.8,gy+Math.sin(ang)*R*.8); ctx.stroke(); ctx.strokeStyle=ink;
      ctx.fillStyle=ink; ctx.font='12px sans-serif'; ctx.textAlign='center'; ctx.fillText('druk',gx,gy+R+16); if(this.o.pLabel) ctx.fillText(this.o.pLabel,gx,gy+R+32);
      ctx.beginPath(); ctx.moveTo(g.x1,gy); ctx.lineTo(gx-R,gy); ctx.stroke(); }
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
