/* ============================================================
   INGEZOOMD (SVG): deeltjes tijdens het scheiden, eenhedentrap ×10,
   en kleine proefjes voor stofeigenschappen
   ============================================================ */
const srng=seed=>{ let s=(Math.abs(seed*2654435761)%2147483646)+1; const f=()=>(s=(s*16807)%2147483647)/2147483647; f();f();f(); return f; };
const clamp01=x=>Math.max(0,Math.min(1,x));
const INK='#1d211c';
const bl=(x,y,r,c,sw=1.2)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}" stroke="${INK}" stroke-width="${sw}"/>`;
const ZM={
  w:(x,y,a)=>bl(x+Math.cos(a-.95)*7.5,y+Math.sin(a-.95)*7.5,4.2,'#fff',1)+bl(x+Math.cos(a+.95)*7.5,y+Math.sin(a+.95)*7.5,4.2,'#fff',1)+bl(x,y,7,'#d83a3a'),
  a:(x,y,a)=>{ const ux=Math.cos(a)*9,uy=Math.sin(a)*9; return bl(x-ux,y-uy,5.5,'#555')+bl(x,y,5.5,'#555')+bl(x+ux,y+uy,5,'#e05252'); },
  na:(x,y)=>bl(x,y,5.5,'#3f9a4c')+`<text x="${x.toFixed(1)}" y="${(y+3.5).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">+</text>`,
  cl:(x,y)=>bl(x,y,8,'#7d4fc0')+`<text x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">−</text>`,
  s:(x,y)=>bl(x,y,8.5,'#f4f1e6'),
  k:(x,y)=>bl(x,y,6,'#9b59c9'),
  m:(x,y)=>bl(x,y,5,'#8a4a1a'),
  z:(x,y,a)=>clusterZ(x,y,a,'#c9a15a'),
  c:(x,y,a)=>clusterZ(x,y,a,'#f29a3a'),
  r:(x,y,a)=>clusterZ(x,y,a,'#3a3a3a'),
  o:(x,y)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="19" fill="rgba(242,207,60,.35)" stroke="#c99a12" stroke-width="1.5"/>`+[[-7,-5],[6,-6],[-2,6],[8,5]].map(([dx,dy])=>bl(x+dx,y+dy,4.6,'#f2cf3c',1)).join(''),
  n:(x,y,a)=>{ const ux=Math.cos(a)*4,uy=Math.sin(a)*4; return bl(x-ux,y-uy,5,'#5b8fd9',1)+bl(x+ux,y+uy,5,'#5b8fd9',1); },
  dr:(x,y,a)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="20" fill="rgba(140,190,236,.35)" stroke="#2f6fb0" stroke-width="1.5"/>`+[[-8,-4],[7,-7],[0,8]].map(([dx,dy],i)=>ZM.w(x+dx,y+dy,a+i)).join(''),
};
function clusterZ(x,y,a,c){ return [[0,0],[11,0],[-11,0],[5.5,9.5],[-5.5,9.5],[5.5,-9.5],[-5.5,-9.5]].map(([dx,dy])=>bl(x+dx*Math.cos(a)-dy*Math.sin(a),y+dx*Math.sin(a)+dy*Math.cos(a),6,c,1)).join(''); }
/* samenstelling van de mengsels in het scheidingslab */
const ZKIND={'zand + water':'zand','krijt + water':'krijt','zout water':'zout','suikerwater':'suiker','alcohol + water':'alcohol','olie + water (geschud)':'olie','theeblaadjes':'thee','water met kleurstof':'kleur'};
function zParts(kind){
  const R=srng(({zand:11,krijt:23,zout:37,suiker:41,alcohol:53,olie:67,thee:71,kleur:83})[kind]||5), P=[];
  const add=(k,n)=>{ for(let i=0;i<n;i++) P.push({k,x:24+R()*252,y:62+R()*160,a:R()*6.3}); };
  add('w',kind==='alcohol'?10:15);
  ({zand:()=>add('z',3),krijt:()=>add('c',3),zout:()=>{add('na',4);add('cl',4);},suiker:()=>add('s',5),alcohol:()=>add('a',7),olie:()=>add('o',3),kleur:()=>add('k',6),
    thee:()=>{ for(let i=0;i<7;i++) P.push({k:'m',x:110+R()*80,y:182+R()*22,a:0,leaf:1}); }})[kind]();
  // ruimte tussen de deeltjes
  for(let it=0;it<60;it++) for(let i=0;i<P.length;i++) for(let j=i+1;j<P.length;j++){ const p=P[i],q=P[j]; if(p.leaf||q.leaf) continue; const r=(rad(p)+rad(q))*.95, dx=q.x-p.x, dy=q.y-p.y, d=Math.hypot(dx,dy)||.1;
    if(d<r){ const m=(r-d)/2, ux=dx/d, uy=dy/d; p.x-=ux*m; p.y-=uy*m; q.x+=ux*m; q.y+=uy*m; } P.forEach(o=>{ o.x=Math.max(22,Math.min(278,o.x)); o.y=Math.max(60,Math.min(224,o.y)); }); }
  return P; }
const rad=p=>({z:17,c:17,o:19,s:9,cl:8,w:10,a:12})[p.k]||7;
/* zoomMix: hoe ziet het scheiden eruit als je heel ver inzoomt? t = 0..1 */
function zoomMix(kind,meth,t){ t=Math.max(0,Math.min(1,+t||0));
  const P=zParts(kind), n=P.length; let liq='', deco='', labs='', lev=50;
  const tint={kleur:'rgba(155,89,201,.22)'}[kind]||'rgba(140,190,236,.25)';
  const jit=(p,i)=>[Math.sin(t*26+i*1.7)*2.2,Math.cos(t*23+i*1.3)*2.2];
  const L=(x,y,s,anc='start',c='var(--ink)')=>`<text x="${x}" y="${y}" font-size="13" font-weight="700" text-anchor="${anc}" fill="${c}" paint-order="stroke" stroke="var(--card)" stroke-width="3">${s}</text>`;
  const pos=[];
  const blad=(y,ry)=>`<ellipse cx="150" cy="${y}" rx="62" ry="${ry}" fill="#5aa84a" stroke="${INK}" stroke-width="2" opacity=".85"/>`;
  if(meth==='filtreren'){
    const holes=[40,100,160,220,270], top=y=>18+(y-60)/165*82;
    const opp=12+110*t; // de vloeistof staat op het filter; het oppervlak zakt
    liq=`<rect x="0" y="${opp.toFixed(1)}" width="300" height="${(122-opp).toFixed(1)}" fill="${tint}"/><rect x="0" y="${(236-90*t).toFixed(1)}" width="300" height="${(90*t).toFixed(1)}" fill="${tint}"/>`;
    deco=`<rect x="0" y="122" width="300" height="12" fill="#e9e3d2" stroke="${INK}" stroke-width="1.5"/>${holes.map(h=>`<rect x="${h-10}" y="121" width="20" height="14" fill="var(--card)"/>`).join('')}`;
    P.forEach((p,i)=>{ const y0=top(p.y), big=p.k==='z'||p.k==='c'; const d=i/n*.4, q=clamp01((t-d)/.55);
      if(big){ pos.push([p.x,Math.min(104,Math.max(lerp(y0,104,q),opp+16))]); return; }
      if(p.leaf){ pos.push([p.x,88+(p.y-182)*.5]); return; } // niet geëxtraheerd: de smaakstoffen zitten nog in het blad
      const hx=holes.reduce((a,h)=>Math.abs(h-p.x)<Math.abs(a-p.x)?h:a,holes[0]), R=srng(i*7+3), x1=20+R()*260, y1=150+R()*76;
      pos.push(q<.5?[lerp(p.x,hx,q*2),Math.min(128,Math.max(lerp(y0,128,q*2),opp+9))]:[lerp(hx,x1,(q-.5)*2),lerp(128,y1,(q-.5)*2)]); });
    if(kind==='thee') deco+=blad(94,17);
    labs=L(6,116,'filter')+L(294,232,'filtraat','end')+(['zand','krijt','thee'].includes(kind)&&t>.5?L(294,92,'residu','end'):'');
  } else if(meth==='bezinken'||meth==='centrifugeren'){
    liq=`<rect x="0" y="${lev}" width="300" height="${240-lev}" fill="${tint}"/>`;
    if(kind==='thee') deco=`<ellipse cx="150" cy="195" rx="62" ry="28" fill="#5aa84a" stroke="${INK}" stroke-width="2" opacity=".85"/>`;
    const sp=meth==='centrifugeren'?1.8:1;
    P.forEach((p,i)=>{ const q=clamp01(t*sp-(i%3)*.05); if(p.k==='z'||p.k==='c') pos.push([p.x,lerp(p.y,212,easeIO(q))]); else if(p.k==='o') pos.push([p.x,lerp(p.y,lev+22,easeIO(q))]); else pos.push([p.x,p.y]); });
    if(t>.6){ if(['zand','krijt'].includes(kind)) labs=L(294,190,meth==='centrifugeren'?'naar de bodem geslingerd':'bezinksel','end'); if(kind==='olie') labs=L(294,lev+56,'olie drijft boven','end'); }
    if(meth==='centrifugeren') labs+=L(6,36,'↓ snel ronddraaien: zware deeltjes naar beneden');
  } else if(meth==='extraheren'){
    liq=`<rect x="0" y="${lev}" width="300" height="${240-lev}" fill="${kind==='thee'?`rgba(185,99,31,${(.08+.3*t).toFixed(2)})`:tint}"/>`;
    if(kind==='thee'){ deco=`<ellipse cx="150" cy="195" rx="62" ry="28" fill="#5aa84a" stroke="${INK}" stroke-width="2" opacity=".85"/>`; labs=L(150,234,'theeblaadje','middle')+(t>.4?L(6,40,'smaakstoffen lossen op in heet water'):''); }
    P.forEach((p,i)=>{ if(p.leaf){ const R=srng(i*13+5), q=clamp01((t-i*.05)/.6); pos.push([lerp(p.x,20+R()*260,q),lerp(p.y,70+R()*90,q)]); } else pos.push([p.x,p.y]); });
  } else if(meth==='adsorberen'){
    liq=`<rect x="0" y="${lev}" width="300" height="${240-lev}" fill="${kind==='kleur'?`rgba(155,89,201,${(.22*(1-t)).toFixed(2)})`:tint}"/>`;
    deco=[[80,214],[215,214]].map(([x,y])=>`<path d="M${x-34} ${y+20} Q${x-38} ${y-14} ${x-6} ${y-22} Q${x+30} ${y-26} ${x+36} ${y+4} Q${x+40} ${y+22} ${x-34} ${y+20}Z" fill="#2e2e2e" stroke="${INK}" stroke-width="2"/>`).join('');
    let kk=0; P.forEach((p,i)=>{ if(p.k==='k'){ const g=kk%2?[215,214]:[80,214], ang=-2.6+(Math.floor(kk/2))*.75, q=clamp01((t-kk*.06)/.55); kk++; pos.push([lerp(p.x,g[0]+Math.cos(ang)*34,q),lerp(Math.min(p.y,170),g[1]+Math.sin(ang)*26,q)]); }
      else pos.push([p.x,Math.min(p.y,172)]); });
    labs=L(150,234,'actieve kool','middle')+(kind==='kleur'&&t>.5?L(6,40,'de kleurstof plakt aan de kool'):'');
  } else if(meth==='indampen'||meth==='destilleren'){
    const vol=meth==='indampen'?['w','a']:(kind==='alcohol'?['a']:['w']);
    const leaving=P.filter(p=>vol.includes(p.k)).length, stay=n-leaving, endLev=meth==='indampen'?(stay?205:236):(kind==='alcohol'?110:150);
    lev=lerp(50,endLev,easeIO(t));
    liq=`<rect x="0" y="${lev.toFixed(1)}" width="300" height="${(240-lev).toFixed(1)}" fill="${tint}"/>`;
    const order=P.map((p,i)=>[p.y,i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]); const rank=[]; order.forEach((i,r)=>rank[i]=r);
    let ion=0;
    // Bij destilleren kook je de kolf niet droog: een deel van het water blijft achter.
    const blijft=meth==='destilleren'&&kind!=='alcohol'?new Set(order.filter(i=>P[i].k==='w').slice(-5)):new Set();
    if(kind==='thee') deco=blad(212,20);
    P.forEach((p,i)=>{ if(p.leaf){ pos.push([p.x,203+(p.y-182)*.8]); return; }
      if(vol.includes(p.k)&&!blijft.has(i)){ const d=rank[i]/n*.6, q=clamp01((t-d)/.4); pos.push([p.x+Math.sin(i)*20*q,lerp(p.y,-24,easeIO(q))]); return; }
      let y=lev+12+(p.y-60)/164*Math.max(0,224-lev-12);
      if(meth==='indampen'&&(p.k==='na'||p.k==='cl')&&t>.7){ const q=clamp01((t-.7)/.3), j=ion++, col=j%4, row=Math.floor(j/4); const gx=114+col*24, gy=200+row*20+(row%2?0:0); const tx=(row+col)%2?'na':'cl';
        // het rooster: om en om natrium- en chloride-ionen
        p.k=tx; pos.push([lerp(p.x,gx,q),lerp(y,gy,q)]); return; }
      pos.push([p.x,Math.max(y,p.k==='z'||p.k==='c'?212:y)]); });
    labs=t>.15&&t<.97?L(6,24,meth==='indampen'?`${kind==='alcohol'?'alcohol en water verdampen':'het water verdampt'}`:(kind==='alcohol'?'78 °C: de alcohol verdampt eerst':'het water verdampt naar de koeler')):'';
    if(t>.95) labs=L(6,24,meth==='indampen'?(stay?'dit blijft over':'er blijft niets over'):(kind==='alcohol'?'water blijft in de kolf (residu)':'dit blijft in de kolf (residu)'));
  }
  const parts=P.map((p,i)=>{ const [x,y]=pos[i]||[p.x,p.y]; if(y<-20) return ''; const [jx,jy]=jit(p,i);
    if(meth==='filtreren'&&p.k==='o'){ // een oliedruppel is zacht en perst zich door het gat
      const n=Math.max(0,1-Math.abs(y-128)/40); return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(1-.55*n).toFixed(2)} ${(1+.6*n).toFixed(2)}) translate(${(-x).toFixed(1)} ${(-y).toFixed(1)})">${ZM.o(x,y)}</g>`; }
    return ZM[p.k](x+jx,y+jy,p.a+t*2); }).join('');
  return `<svg viewBox="0 0 300 240" role="img" aria-label="ingezoomd: ${esc(meth)}"><defs><clipPath id="zc"><rect x="2" y="2" width="296" height="236" rx="16"/></clipPath></defs>
    <g clip-path="url(#zc)">${liq}${deco}${parts}</g>${labs}<rect x="2" y="2" width="296" height="236" rx="16" fill="none" stroke="${INK}" stroke-width="3"/></svg>`;
}
/* deeltjes in een gas (rook, nevel, lucht) als SVG */
function zoomGas(kind,t=0){ const R=srng(kind==='rook'?5:kind==='nevel'?9:13); let s='';
  for(let i=0;i<16;i++){ const x=20+R()*260, y=20+R()*200, a=R()*6; s+=ZM.n(x+Math.sin(t*20+i)*14,y+Math.cos(t*17+i)*14,a+t*3); }
  const big=kind==='rook'?'r':kind==='nevel'?'dr':null;
  if(big) for(let i=0;i<4;i++){ const x=45+i*70+R()*20, y=50+R()*140; s+=ZM[big](x+Math.sin(t*6+i)*6,y+Math.cos(t*5+i)*6,R()*6); }
  return `<svg viewBox="0 0 300 240" role="img" aria-label="ingezoomd ${esc(kind)}"><rect x="2" y="2" width="296" height="236" rx="16" fill="var(--card)" stroke="${INK}" stroke-width="3"/>${s}</svg>`; }

/* ============================================================
   EENHEDENTRAP MET STAPJES VAN 10
   fade 0..1: de tussenstappen verdwijnen en er blijven stappen van × 1000 over
   ============================================================ */
const LAD10={massa:{u:['kg','hg','dag','g','dg','cg','mg'],main:['kg','g','mg'],big:'× 1000'},volume:{u:['L','dL','cL','mL'],main:['L','mL'],big:'× 1000'}};
function ladder10SVG(kind,{fade=0,from=null,to=null}={}){
  const D=LAD10[kind], U=D.u, n=U.length, dx=n>5?42:70, dy=n>5?30:46, bw=n>5?50:62, bh=26, x0=10, y0=14;
  const P=U.map((u,k)=>[x0+k*dx,y0+k*dy]); const i=U.indexOf(from), j=U.indexOf(to);
  const isMain=u=>D.main.includes(u);
  const on=k=>i>=0&&j>=0&&((i<j&&k>=i&&k<j)||(i>j&&k>=j&&k<i));
  let arr='';
  for(let k=0;k<n-1;k++){ const [x,y]=P[k], op=(1-fade)*(on(k)?1:.55)+(fade>0?0:0);
    arr+=`<g opacity="${op.toFixed(2)}"><path d="M${x+bw} ${y+bh/2} Q${x+bw+18} ${y+bh/2+4} ${x+dx+bw/2} ${y+dy-2}" fill="none" stroke="var(--red)" stroke-width="${on(k)?3:2}" marker-end="url(#l10r)"/>
      <text x="${x+dx+bw/2+9}" y="${y+dy-5}" font-size="12" font-weight="700" fill="var(--red)">× 10</text></g>`; }
  // grote sprongen tussen de hoofdeenheden
  let big='';
  if(fade>0){ const M=D.main.map(u=>U.indexOf(u)); for(let k=0;k<M.length-1;k++){ const [xa,ya]=P[M[k]],[xb,yb]=P[M[k+1]];
    big+=`<g opacity="${fade.toFixed(2)}"><path d="M${xa+bw} ${ya+4} C${xb+bw+40} ${ya} ${xb+bw+30} ${yb-10} ${xb+bw+4} ${yb+bh/2}" fill="none" stroke="var(--red)" stroke-width="3.5" marker-end="url(#l10r)"/>
      <text x="${(xa+xb)/2+bw+46}" y="${(ya+yb)/2+18}" font-size="15" font-weight="700" fill="var(--red)">× 1000</text></g>`; } }
  const box=(u,k)=>{ const [x,y]=P[k], m=isMain(u), op=m?1:1-fade*.85, hl=k===i?'var(--red)':k===j?'var(--green)':m&&fade>0?'var(--ink)':'var(--line)';
    return `<g opacity="${op.toFixed(2)}"><rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="7" fill="${k===i||k===j?'var(--wash)':'var(--card)'}" stroke="${hl}" stroke-width="${k===i||k===j?3:2}"/>
      <text x="${x+bw/2}" y="${y+18}" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">${u}</text></g>`; };
  const W=x0+(n-1)*dx+bw+150, H=y0+(n-1)*dy+bh+18;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="eenhedentrap ${kind}"><defs>${mk('l10r','var(--red)')}</defs>${arr}${big}${U.map(box).join('')}
    <text x="${W-6}" y="${H-6}" text-anchor="end" font-size="12" fill="var(--muted)">naar beneden: keer · naar boven: delen</text></svg>`; }

/* ============================================================
   PROEFJES VOOR STOFEIGENSCHAPPEN
   ============================================================ */
function onderStroom(s,on){
  const licht=on&&s.stroom.startsWith('geleidt stroom'), id='ob-stroom-'+(++onderBeeldId);
  const links='M69 68C66 35 98 50 131 75M59 145C69 191 93 183 114 173';
  const rechts='M169 75C235 22 267 67 259 123Q249 177 185 173';
  return `<svg viewBox="0 0 300 230" role="img" aria-label="Stroomtest ${esc(s.n)}" data-ob-stroom="">
    <defs><radialGradient id="${id}-licht"><stop stop-color="#fff5c3"/><stop offset="1" stop-color="#ffbf3e" stop-opacity="0"/></radialGradient>
      <linearGradient id="${id}-metaal" x2="0%" y2="100%"><stop stop-color="#e4edf4"/><stop offset="1" stop-color="#859aae"/></linearGradient></defs>
    <path d="M22 182h255l12 20H11z" fill="#dce8f0" stroke="#7995a9" stroke-width="1.2"/>
    ${licht?`<circle cx="150" cy="51" r="44" fill="url(#${id}-licht)"/>`:''}
    <path d="${links}" fill="none" stroke="#b65547" stroke-width="4" stroke-linecap="round"/>
    <path d="${rechts}" fill="none" stroke="#536f86" stroke-width="4" stroke-linecap="round"/>
    <rect x="36" y="69" width="47" height="73" rx="6" fill="#36536c" stroke="#263b4d" stroke-width="1.8"/>
    <rect x="44" y="79" width="31" height="50" rx="3" fill="#d2e1ed"/>
    <rect x="63" y="62" width="12" height="8" rx="2" fill="#a2b3c2" stroke="#334d63"/>
    <rect x="53" y="141" width="12" height="7" rx="2" fill="#a2b3c2" stroke="#334d63"/>
    <text x="60" y="107" text-anchor="middle" fill="#374f64" font-size="15" font-weight="700">+ −</text>
    <path d="M137 68v-6a21 21 0 1 1 26 0v6z" fill="${licht?'#fff2a1':'#eff8fb'}" stroke="#57758a" stroke-width="1.85"/>
    <path d="M141 66v-8l9-10 9 10v8" fill="none" stroke="${licht?'#ad6222':'#576f82'}" stroke-width="1.3"/>
    <rect x="128" y="70" width="45" height="14" rx="3" fill="url(#${id}-metaal)" stroke="#4d697f" stroke-width="1.4"/>
    <circle cx="131" cy="75" r="4" fill="#a35a50"/><circle cx="169" cy="75" r="4" fill="#3a526a"/>
    <path d="M113 167l10-8h57l7 8v17h-74z" fill="${s.c}" stroke="#3b5567" stroke-width="1.65"/>
    <path d="M123 160h56l7 7h-72z" fill="#fff" opacity=".36"/>
    <path d="M105 168h16v7h-16m72-7h17v7h-17" fill="url(#${id}-metaal)" stroke="#587182" stroke-width="1"/>
    <text x="150" y="221" text-anchor="middle" fill="#263e52" font-size="14" font-weight="700">${esc(s.n)}</text>
  </svg>`;
}
function onderMagneet(s,t){
  const aantrekking=s.mag==='magnetisch', dx=aantrekking?lerp(0,68,easeIO(t)):0, x=201-dx;
  const id='ob-magneet-'+(++onderBeeldId);
  return `<svg viewBox="0 0 300 205" role="img" aria-label="Magneettest ${esc(s.n)}" data-ob-magneet="">
    <defs><linearGradient id="${id}" x2="0%" y2="100%"><stop stop-color="#d8e6e9"/><stop offset="1" stop-color="#778d9e"/></linearGradient></defs>
    <path d="M18 146h264l12 21H7z" fill="#dfeaf1" stroke="#92a9b9" stroke-width="1.45"/>
    <path d="M104 71H69q-33 0-33 34t33 33h35v-19H70q-15 0-15-14t15-14h34z" fill="#c16958" stroke="#724742" stroke-width="2"/>
    <path d="M83 71h23v20H83zM83 119h23v19H83z" fill="url(#${id})" stroke="#5b7384" stroke-width="1.2"/>
    <text x="94" y="85" text-anchor="middle" font-size="11" font-weight="700" fill="#293d4b">N</text>
    <text x="94" y="133" text-anchor="middle" font-size="11" font-weight="700" fill="#293d4b">Z</text>
    <ellipse cx="${x+24}" cy="143" rx="29" ry="5" fill="#91a9ba" opacity=".55"/>
    <path d="M${x} 116l8-6h44l-8 6z" fill="${s.c}" stroke="#435e72" stroke-width="1.25"/>
    <path d="M${x+44} 116l8-6v23l-8 8z" fill="#6a8293" stroke="#435e72" stroke-width="1.2"/>
    <path d="M${x} 116h44v25h-44z" fill="${s.c}" stroke="#435e72" stroke-width="1.35"/>
    ${t>.92?`<text x="150" y="47" text-anchor="middle" fill="#334d63" font-size="14" font-weight="700">${aantrekking?'wordt aangetrokken':'wordt niet aangetrokken'}</text>`:''}
    <text x="150" y="190" text-anchor="middle" fill="#263e52" font-size="14" font-weight="700">${esc(s.n)}</text>
  </svg>`;
}
function stroomSVG(s,on){ if(stoffenOnderbouwBeeld())return onderStroom(s,on); const glow=on&&s.stroom.startsWith('geleidt stroom');
  return `<svg viewBox="0 0 300 220" role="img" aria-label="stroomtest ${esc(s.n)}">
    <path d="M60 60 L60 30 L240 30 L240 60" fill="none" stroke="${INK}" stroke-width="3"/>
    <rect x="40" y="60" width="40" height="70" rx="6" fill="#e2b33a" stroke="${INK}" stroke-width="2.5"/><rect x="52" y="52" width="16" height="9" fill="${INK}"/><text x="60" y="102" text-anchor="middle" font-size="16" font-weight="700" fill="${INK}">+ −</text>
    <circle cx="150" cy="30" r="17" fill="${glow?'#ffe066':'var(--card)'}" stroke="${INK}" stroke-width="2.5"/>${glow?`<g stroke="#e8a500" stroke-width="3">${[0,1,2,3,4,5,6,7].map(k=>{const a=k*Math.PI/4;return `<line x1="${150+Math.cos(a)*22}" y1="${30+Math.sin(a)*22}" x2="${150+Math.cos(a)*32}" y2="${30+Math.sin(a)*32}"/>`;}).join('')}</g>`:''}
    <path d="M139 19 L161 41 M161 19 L139 41" stroke="${INK}" stroke-width="1.5"/>
    <path d="M60 130 L60 180 L110 180 M240 60 L240 180 L190 180" fill="none" stroke="${INK}" stroke-width="3"/>
    <rect x="110" y="166" width="80" height="28" rx="6" fill="${s.c}" stroke="${INK}" stroke-width="2.5"/><text x="150" y="214" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${esc(s.n)}</text></svg>`; }
function magneetSVG(s,t=1){ if(stoffenOnderbouwBeeld())return onderMagneet(s,t); const pull=s.mag==='magnetisch', dx=pull?lerp(0,58,easeIO(t)):0;
  return `<svg viewBox="0 0 300 200" role="img" aria-label="magneettest ${esc(s.n)}">
    <path d="M40 60 L100 60 L100 80 L60 80 L60 120 L100 120 L100 140 L40 140Z" fill="#d83a3a" stroke="${INK}" stroke-width="2.5"/><rect x="80" y="60" width="20" height="20" fill="#ddd" stroke="${INK}" stroke-width="2"/><rect x="80" y="120" width="20" height="20" fill="#ddd" stroke="${INK}" stroke-width="2"/>
    <rect x="${200-dx}" y="85" width="52" height="30" rx="5" fill="${s.c}" stroke="${INK}" stroke-width="2.5"/>
    ${pull&&t>.9?`<text x="150" y="40" text-anchor="middle" font-size="14" font-weight="700" fill="var(--green)">trekt aan!</text>`:t>.9&&!pull?`<text x="150" y="40" text-anchor="middle" font-size="14" font-weight="700" fill="var(--muted)">gebeurt niets</text>`:''}
    <text x="${226-dx}" y="140" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${esc(s.n)}</text></svg>`; }
function brandSVG(s,t=1){ const b=s.brand==='brandbaar', f=b?easeIO(t):0;
  return `<svg viewBox="0 0 300 220" role="img" aria-label="brandtest ${esc(s.n)}">
    <path d="M120 120 L180 120 L172 150 L128 150Z" fill="${s.c}" stroke="${INK}" stroke-width="2.5"/>
    ${f>0?`<path d="M150 ${120-60*f} Q${172} ${100-20*f} 164 118 L136 118 Q128 ${100-20*f} 150 ${120-60*f}Z" fill="#f28c28" opacity=".9"/><path d="M150 ${120-34*f} Q160 106 156 118 L144 118 Q140 106 150 ${120-34*f}Z" fill="#ffe066"/>`:''}
    <path d="M60 180 L240 180" stroke="${INK}" stroke-width="3"/><path d="M110 150 L190 150 L200 180 L100 180Z" fill="#b9bec7" stroke="${INK}" stroke-width="2"/>
    <path d="M${230-50*Math.min(1,t*1.4)} 70 l40 -30" stroke="#8a5a2a" stroke-width="5"/><circle cx="${270-50*Math.min(1,t*1.4)}" cy="40" r="5" fill="#f28c28"/>
    <text x="150" y="208" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${esc(s.n)}${t>.9?(b?' brandt':' brandt niet'):''}</text></svg>`; }
function oplosSVG(s,t=1){ const st=s.opl, look=st.startsWith('lost op')?{liquid:'#cfe6f7',clear:true}:st.startsWith('mengt')?{liquid:'#cfe6f7',clear:true}:s.s==='vloeibaar'?{liquid:'#bfe0f5',clear:true,layerTop:s.c}:{liquid:'#d9e8f0',clear:true,sediment:s.c};
  return beakerSVG(t<.5?{liquid:'#bfe0f5',clear:true}:look); }
/* capillaire buisjes: diameter d (mm), vloeistof water of kwik.
   De hoogte is op schaal: 16 px per cm, met h = 3/d cm voor water en -0,47 keer zoveel voor kwik.
   van = de diameter en vloeistof van daarvoor: dan loopt het peil zichtbaar van het oude naar het nieuwe peil. loep = vergroting van de rand. */
const capHoogte=(d,liq)=>16*3/d*(liq==='water'?1:-.47);
function capLoep(liq){ const water=liq==='water', cx=334, cy=112, R=82, glas=272, r=9, c=water?'#5b95dd':'#aab0bb', rand=water?'#2f6fb0':'#6d7480', mol=[];
  /* de rand: x = afstand tot het glas. Water kruipt langs het glas omhoog, kwik trekt zich terug. */
  const top=x=>water?cy-2+34*(1-Math.exp(-x/34)):cy+30-34*(1-Math.exp(-x/34));
  for(let i=0;i<7;i++) for(let j=0;j<8;j++) mol.push([glas+r+2+(water?0:5)+i*21,top(i*21)+j*20]);
  const [x0,y0]=mol[0],pijl=(x1,y1,x2,y2,k)=>{ const a=Math.atan2(y2-y1,x2-x1); return `<path d="M${x1} ${y1}L${x2-7*Math.cos(a)} ${y2-7*Math.sin(a)}" stroke="${k}" stroke-width="4"/><path d="M${x2} ${y2}L${x2-11*Math.cos(a-.45)} ${y2-11*Math.sin(a-.45)}L${x2-11*Math.cos(a+.45)} ${y2-11*Math.sin(a+.45)}Z" fill="${k}"/>`; };
  const ad=water?34:15, co=water?20:36;
  return `<clipPath id="caploep"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#caploep)"><rect x="${cx-R}" y="${cy-R}" width="${2*R}" height="${2*R}" fill="#fff"/><rect x="${cx-R}" y="${cy-R}" width="${glas-cx+R}" height="${2*R}" fill="#dbe7ee"/>
    ${Array.from({length:9},(_,i)=>`<circle cx="${glas-9}" cy="${cy-R+8+i*20}" r="8" fill="#b7c9d4" stroke="#6b8593"/>`).join('')}
    <g class="cap-klim" style="--cap:${water?46:-30}px">${mol.map(([x,y],i)=>`<circle class="cap-tril" style="animation-delay:${-(i*37%90)/100}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}" stroke="${i?rand:INK}" stroke-width="${i?1.2:2.4}"/>`).join('')}
    ${pijl(x0,y0,x0-ad*.72,y0-ad*.72,'#c2410c')}${pijl(x0,y0,x0+co*.8,y0+co*.75,'#1d4fd8')}</g></g>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${INK}" stroke-width="3"/>
    <text x="${cx}" y="216" text-anchor="middle" font-size="17" font-weight="700" fill="#c2410c">adhesie: glas trekt</text><text x="${cx}" y="238" text-anchor="middle" font-size="17" font-weight="700" fill="#1d4fd8">cohesie: ${water?'water':'kwik'} trekt</text>`; }
function capSVG(d,liq='water',{van=null,loep=false}={}){ const k=liq==='water'?1:-.47, h=capHoogte(d,liq), real=3/d*Math.abs(k), w=Math.max(6,d*9), base=190, L=130-w/2, R=130+w/2, bol=k*Math.min(12,w*.45);
  const c=liq==='water'?'rgb(124,169,229)':'rgb(174,179,188)', id='capbuis'+(loep?'l':'');
  return `<svg viewBox="0 0 ${loep?424:260} 260" role="img" ${ruimteSpec('capillair',{d,liq})} aria-label="${liq==='water'?'water':'kwik'} in een buisje van ${nl(d,1)} millimeter: het ${h>0?'stijgt':'zakt'} ${nl(real,real<1?2:1)} centimeter${loep?'. Vergroot: het glas en de vloeistof trekken aan het buitenste deeltje':''}">
    <rect x="20" y="${base}" width="220" height="56" fill="${c}"/><path d="M18 140 L18 248 L242 248 L242 140" fill="none" stroke="${INK}" stroke-width="3"/>
    <clipPath id="${id}"><rect x="${L-1}" y="20" width="${w+2}" height="216"/></clipPath>
    <g clip-path="url(#${id})"><rect x="${L-1}" y="20" width="${w+2}" height="216" fill="var(--card)"/><g ${van===null?'':`class="cap-klim" style="--cap:${(h-van).toFixed(1)}px"`}><path d="M${L} ${base-h} Q130 ${base-h+bol} ${R} ${base-h} V460 H${L}Z" fill="${c}"/><path d="M${L} ${base-h} Q130 ${base-h+bol} ${R} ${base-h}" fill="none" stroke="${liq==='water'?'#2f6fb0':'#777'}" stroke-width="1.5"/></g></g>
    <path d="M${L-2} 20 L${L-2} 236 M${R+2} 20 L${R+2} 236" stroke="${INK}" stroke-width="2.5"/>
    <line x1="${L-16}" y1="${base}" x2="${L-16}" y2="${base-h}" stroke="var(--red)" stroke-width="2"/>
    <text x="${L-22}" y="${h>0?Math.min(base-28,base-h/2-6):base-28}" text-anchor="end" font-size="17" font-weight="700" fill="var(--red)">${h>0?'stijgt':'zakt'}<tspan x="${L-22}" dy="20">${nl(real,real<1?2:1)} cm</tspan></text>
    ${loep?`<circle cx="${L}" cy="${base-h}" r="9" fill="none" stroke="${INK}" stroke-width="2"/><path d="M${L+7} ${base-h-6}L262 74" stroke="${INK}" stroke-width="1.5" stroke-dasharray="4 4"/>${capLoep(liq)}`:''}</svg>`; }
