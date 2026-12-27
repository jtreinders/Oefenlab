/* ============================================================
   DEELTJESLAB: elementen en verbindingen · periodiek systeem · atoommodel · ionen · metaal, moleculaire stof of zout
   ============================================================ */
/* ---------- gegevens: het periodiek systeem zoals in Binas (tabel 34), atoommassa's uit tabel 33 ---------- */
const ELEM=[
 [1,'H','waterstof','1,0',1,1],[2,'He','helium','4,0',18,1],
 [3,'Li','lithium','6,9',1,2],[4,'Be','beryllium','9,0',2,2],[5,'B','boor','10,8',13,2],[6,'C','koolstof','12,0',14,2],[7,'N','stikstof','14,0',15,2],[8,'O','zuurstof','16,0',16,2],[9,'F','fluor','19,0',17,2],[10,'Ne','neon','20,2',18,2],
 [11,'Na','natrium','23,0',1,3],[12,'Mg','magnesium','24,3',2,3],[13,'Al','aluminium','27,0',13,3],[14,'Si','silicium','28,1',14,3],[15,'P','fosfor','31,0',15,3],[16,'S','zwavel','32,1',16,3],[17,'Cl','chloor','35,5',17,3],[18,'Ar','argon','39,9',18,3],
 [19,'K','kalium','39,1',1,4],[20,'Ca','calcium','40,1',2,4],[21,'Sc','scandium','45,0',3,4],[22,'Ti','titaan','47,9',4,4],[23,'V','vanadium','50,9',5,4],[24,'Cr','chroom','52,0',6,4],[25,'Mn','mangaan','54,9',7,4],[26,'Fe','ijzer','55,8',8,4],[27,'Co','kobalt','58,9',9,4],[28,'Ni','nikkel','58,7',10,4],[29,'Cu','koper','63,5',11,4],[30,'Zn','zink','65,4',12,4],[31,'Ga','gallium','69,7',13,4],[32,'Ge','germanium','72,6',14,4],[33,'As','arseen','74,9',15,4],[34,'Se','seleen','79,0',16,4],[35,'Br','broom','79,9',17,4],[36,'Kr','krypton','83,8',18,4],
 [37,'Rb','rubidium','85,5',1,5],[38,'Sr','strontium','87,6',2,5],[39,'Y','yttrium','88,9',3,5],[40,'Zr','zirkonium','91,2',4,5],[41,'Nb','niobium','92,9',5,5],[42,'Mo','molybdeen','95,9',6,5],[43,'Tc','technetium','97',7,5],[44,'Ru','ruthenium','101,1',8,5],[45,'Rh','rhodium','102,9',9,5],[46,'Pd','palladium','106,4',10,5],[47,'Ag','zilver','107,9',11,5],[48,'Cd','cadmium','112,4',12,5],[49,'In','indium','114,8',13,5],[50,'Sn','tin','118,7',14,5],[51,'Sb','antimoon','121,8',15,5],[52,'Te','telluur','127,6',16,5],[53,'I','jood','126,9',17,5],[54,'Xe','xenon','131,3',18,5],
 [55,'Cs','cesium','132,9',1,6],[56,'Ba','barium','137,3',2,6],[57,'La','lanthaan','138,9',3,6],[72,'Hf','hafnium','178,5',4,6],[73,'Ta','tantaal','180,9',5,6],[74,'W','wolfraam','183,9',6,6],[75,'Re','renium','186,2',7,6],[76,'Os','osmium','190,2',8,6],[77,'Ir','iridium','192,2',9,6],[78,'Pt','platina','195,1',10,6],[79,'Au','goud','197,0',11,6],[80,'Hg','kwik','200,6',12,6],[81,'Tl','thallium','204,4',13,6],[82,'Pb','lood','207,2',14,6],[83,'Bi','bismut','209,0',15,6],[84,'Po','polonium','209,0',16,6],[85,'At','astaat','210',17,6],[86,'Rn','radon','222,0',18,6],
 [87,'Fr','francium','223',1,7],[88,'Ra','radium','226',2,7],[89,'Ac','actinium','227',3,7],[104,'Rf','rutherfordium','259',4,7],[105,'Db','dubnium','262',5,7],[106,'Sg','seaborgium','263',6,7],[107,'Bh','bohrium','262',7,7],[108,'Hs','hassium','265',8,7],[109,'Mt','meitnerium','265',9,7],[110,'Ds','darmstadtium','271',10,7],[111,'Rg','roentgenium','272',11,7]];
const EL={}; ELEM.forEach(([z,s,n,m,g,p])=>EL[s]={z,s,n,m,mass:num(m),g,p});
const NIETMET=new Set('H He B C N O F Ne Si P S Cl Ar Ge As Se Br Kr Sb Te I Xe At Rn'.split(' '));
const isMetaal=s=>!NIETMET.has(s);
const EDEL=['He','Ne','Ar','Kr','Xe','Rn'], HALO=['F','Cl','Br','I'];
const TWEE=[['H','waterstof','g'],['N','stikstof','g'],['O','zuurstof','g'],['F','fluor','g'],['Cl','chloor','g'],['Br','broom','l'],['I','jood','s']];
/* ionen uit het boek (tabel 1) en de samengestelde ionen */
const IONEN=[['Ag',1,'zilverion'],['K',1,'kaliumion'],['Na',1,'natriumion'],['Ba',2,'bariumion'],['Ca',2,'calciumion'],['Cu',2,'koperion'],['Mg',2,'magnesiumion'],['Pb',2,'loodion'],['Sn',2,'tinion'],['Zn',2,'zinkion'],['Al',3,'aluminiumion'],
 ['Fe',2,'ijzer(II)-ion'],['Fe',3,'ijzer(III)-ion'],['Br',-1,'bromide-ion'],['Cl',-1,'chloride-ion'],['F',-1,'fluoride-ion'],['I',-1,'jodide-ion'],['O',-2,'oxide-ion'],['S',-2,'sulfide-ion']];
const SAMION=[['OH',-1,'hydroxide-ion'],['NO3',-1,'nitraat-ion'],['CO3',-2,'carbonaat-ion'],['SO4',-2,'sulfaat-ion'],['PO4',-3,'fosfaat-ion'],['NH4',1,'ammonium-ion']];
const GROEPLAD={1:1,2:2,13:3,16:-2,17:-1};
const qtxt=q=>q>0?(q===1?'+':q+'+'):(q===-1?'−':(-q)+'−');
const sub=f=>f.replace(/(\d+)/g,'<sub>$1</sub>');
const ionH=(f,q)=>`<span class="fm">${sub(f)}<sup>${qtxt(q)}</sup></span>`;
const ionTxt=(f,q)=>f+qtxt(q);
const fmlH=f=>`<span class="fm">${f.replace(/([A-Za-z)])(\d+)/g,'$1<sub>$2</sub>')}</span>`;
const atomsOf=f=>[...new Set(f.match(/[A-Z][a-z]?/g)||[])];
const SR=seed=>{ let s=seed%2147483647||7; return ()=>(s=s*16807%2147483647)/2147483647; };

/* ---------- het periodiek systeem als tekening ---------- */
const PSC={met:'#a8d5ec',niet:'#f6ea7a',leeg:'#ffffff',hl:'#c2410c'};
function psSVG(o={}){ const W=31,H=34,x0=26,y0=26, mode=o.mode||'binas', mark=new Set(o.mark||[]), dim=o.dim, gh=o.groups||[];
  let s=''; for(let g=1;g<=18;g++) s+=`<text x="${x0+(g-.5)*W}" y="${y0-8}" text-anchor="middle" font-size="9" fill="var(--muted)">${g}</text>`;
  for(let p=1;p<=7;p++) s+=`<text x="${x0-9}" y="${y0+(p-.5)*H+3}" text-anchor="middle" font-size="9" fill="var(--muted)">${p}</text>`;
  gh.forEach(([g,lab])=>{ s+=`<rect x="${x0+(g-1)*W-1}" y="${y0-2}" width="${W+2}" height="${7*H+4}" rx="4" fill="none" stroke="${PSC.hl}" stroke-width="2.5" stroke-dasharray="5 3"/>`; if(lab) s+=`<text x="${x0+(g-.5)*W}" y="${y0+7*H+16}" text-anchor="middle" font-size="12" font-weight="700" fill="${PSC.hl}">${lab}</text>`; });
  ELEM.forEach(([z,sy,n,m,g,p])=>{ const x=x0+(g-1)*W, y=y0+(p-1)*H, on=mark.has(sy);
    const fill=mode==='plain'?PSC.leeg:isMetaal(sy)?PSC.met:PSC.niet, op=dim&&!on?.35:1;
    s+=`<g data-sym="${sy}" class="pscell" opacity="${op}"><rect x="${x+.5}" y="${y+.5}" width="${W-1}" height="${H-1}" fill="${fill}" stroke="${on?PSC.hl:'#6b7a90'}" stroke-width="${on?3:.6}"/>
      <text x="${x+3}" y="${y+9}" font-size="7" fill="#16233b">${z}</text><text x="${x+W/2}" y="${y+24}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#16233b">${sy}</text></g>`; });
  const lg=mode==='plain'?'':`<g font-size="10" fill="var(--ink)"><rect x="${x0+3*W}" y="${y0+2}" width="12" height="12" fill="${PSC.met}" stroke="#6b7a90" stroke-width=".6"/><text x="${x0+3*W+16}" y="${y0+12}">metalen</text><rect x="${x0+3*W}" y="${y0+18}" width="12" height="12" fill="${PSC.niet}" stroke="#6b7a90" stroke-width=".6"/><text x="${x0+3*W+16}" y="${y0+28}">niet-metalen</text></g>`;
  return `<svg viewBox="0 0 ${x0+18*W+6} ${y0+7*H+(gh.some(g=>g[1])?22:8)}" role="img" aria-label="periodiek systeem" class="pssvg">${s}${lg}${o.extra||''}</svg>`; }
const vPS=(o,capt)=>({html:`<div class="svgwrap pswrap">${psSVG(o)}</div>`,cap:capt});

/* ---------- een atoom met kern (protonen blauw, neutronen groen) en elektronenwolk (rood), zoals in het boek ---------- */
function atomSVG({p,n,e,sym=''}){ const N=p+n, rnd=SR(p*31+n*7+3), cx=150, cy=120;
  const kind=[...Array(p).fill('p'),...Array(n).fill('n')]; for(let i=kind.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [kind[i],kind[j]]=[kind[j],kind[i]]; }
  let nuc='', rN;
  if(N<=40){ const d=11; rN=Math.max(12,d*.62*Math.sqrt(N)+8);
    kind.forEach((k,i)=>{ const r=d*.6*Math.sqrt(i+.4), a=i*2.39996, x=cx+r*Math.cos(a), y=cy+r*Math.sin(a);
      nuc+=k==='p'?`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#2f6fb0" stroke="#16233b" stroke-width=".8"/><text x="${x.toFixed(1)}" y="${(y+3.6).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">+</text>`
        :`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#3f9b4f" stroke="#16233b" stroke-width=".8"/>`; }); }
  else { rN=30; nuc=`<circle cx="${cx}" cy="${cy}" r="30" fill="#7fa7cf" stroke="#16233b"/><text x="${cx}" y="${cy-2}" text-anchor="middle" font-size="12" font-weight="700" fill="#16233b">${p} p⁺</text><text x="${cx}" y="${cy+13}" text-anchor="middle" font-size="12" font-weight="700" fill="#16233b">${n} n</text>`; }
  const R1=rN+18, R2=Math.min(108,rN+18+Math.sqrt(e)*9);
  let el=''; for(let i=0;i<e;i++){ const a=i*2.39996+.7, r=R1+(R2-R1)*((i*.618)%1), x=cx+r*Math.cos(a), y=cy+r*Math.sin(a)*.86;
    el+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#d33b2f" stroke="#16233b" stroke-width=".6"/>`; }
  return `<svg viewBox="0 0 300 240" role="img" aria-label="atoom">
    <ellipse cx="${cx}" cy="${cy}" rx="${R2+12}" ry="${(R2+12)*.86}" fill="rgba(211,59,47,.07)" stroke="rgba(211,59,47,.35)" stroke-dasharray="4 4"/>${el}${nuc}
    ${sym?`<text x="16" y="30" font-size="22" font-weight="700" fill="var(--ink)">${sym}</text>`:''}</svg>`; }
/* boekstijl: kern met lading (11+) en elektronen eromheen; elektronen kunnen weggaan of erbij komen */
/* ---------- het schillenmodel: elektronen in ringen (1e ring max. 2, daarna 8) ---------- */
const symOfZ=z=>(ELEM.find(x=>x[0]===z)||[])[1];
const valOf=s=>{ const g=(EL[s]||{}).g||2; return s==='He'?2:g<=2?g:g>=13?g-10:2; };
function shellCfg(Z,e,sym){ sym=sym||symOfZ(Z);
  if(Z<=20){ const caps=[2,8,8,8], s=[]; let r=e; for(const c of caps){ if(r<=0) break; const k=Math.min(c,r); s.push(k); r-=k; }
    const rings=Z<=2?1:Z<=10?2:Z<=18?3:4; while(s.length<rings) s.push(0); return {core:0,shells:s}; }
  const v=valOf(sym), core=Z-v; return {core,shells:[Math.max(0,e-core)]}; }
const ringCap=(cfg,k)=>cfg.core?8:(k===0?2:8);
/* plekken op een ring: hoek van plek i (van cap plekken), te beginnen bij a0 */
const slotAng=(cap,i,a0=-Math.PI/2)=>a0+i*2*Math.PI/cap+(cap===8?Math.PI/8:0);
function ringR(cfg,k){ return cfg.core?(36+k*18):(22+k*15); }
const outerR=cfg=>ringR(cfg,cfg.shells.length-1);
function eDot(x,y,o={}){ return `<g${o.op!=null?` opacity="${o.op}"`:''}><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${o.r||4.6}" fill="${o.fill||'#d33b2f'}" stroke="#16233b" stroke-width="${o.hl?1.6:.6}"/><text x="${x.toFixed(1)}" y="${(y+2.9).toFixed(1)}" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff">−</text></g>`; }
/* één atoom (of ion) als schillenmodel; skip = plekken op de buitenste ring die je zelf tekent */
function shellAtom(cx,cy,Z,e,{sym,label='',skip=[],dashOuter=false,hlOuter=false,q=null}={}){ const cfg=shellCfg(Z,e,sym); let s='';
  if(cfg.core) s+=`<circle cx="${cx}" cy="${cy}" r="${ringR(cfg,0)-8}" fill="rgba(120,130,150,.18)" stroke="rgba(120,130,150,.5)"/>`;
  cfg.shells.forEach((n,k)=>{ const R=ringR(cfg,k), last=k===cfg.shells.length-1, cap=ringCap(cfg,k);
    s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${hlOuter&&last?'#c2410c':'rgba(211,59,47,.55)'}" stroke-width="${hlOuter&&last?2.2:1.3}" ${dashOuter&&last&&!n?'stroke-dasharray="4 4"':''}/>`;
    for(let i=0;i<n;i++){ if(last&&skip.includes(i)) continue; const a=slotAng(cap,i); s+=eDot(cx+R*Math.cos(a),cy+R*Math.sin(a)); } });
  s+=`<circle cx="${cx}" cy="${cy}" r="${cfg.core?14:12}" fill="#2f6fb0" stroke="#16233b"/><text x="${cx}" y="${cy+4}" text-anchor="middle" font-size="${Z>9?10:11}" font-weight="700" fill="#fff">${Z}+</text>`;
  if(cfg.core) s+=`<text x="${cx}" y="${cy+ringR(cfg,0)-11}" text-anchor="middle" font-size="8" fill="#16233b">${cfg.core} e⁻ binnen</text>`;
  if(label) s+=`<text x="${cx}" y="${cy+outerR(cfg)+20}" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">${label}</text>`;
  return s; }
const shellSVG=(Z,e,o={})=>`<svg viewBox="0 0 300 240" role="img" aria-label="atoom met schillen">${shellAtom(150,112,Z,e,o)}</svg>`;
const ionLab=(sym,q)=>`${sym}<tspan dy="-7" font-size="11">${qtxt(q)}</tspan>`;
/* boekstijl blijft bestaan als naam (labIon gebruikt hem), nu met schillen */
function bookAtom(cx,cy,p,e,{label=''}={}){ return shellAtom(cx,cy,p,e,{label,dashOuter:true}); }
/* één atoom staat elektronen af of neemt ze op */
function ionFormSVG(sym,q,t){ const E=EL[sym], Z=E.z, k=Math.abs(q), give=q>0, done=t>.86, cfg=shellCfg(Z,Z,sym), R=outerR(cfg), n=cfg.shells[cfg.shells.length-1], cap=ringCap(cfg,cfg.shells.length-1), cx=125, cy=112, f=easeIO(clamp01(t/.8));
  let s;
  if(give){ const idx=[...Array(k)].map((_,j)=>n-1-j); s=done?shellAtom(cx,cy,Z,Z-k,{sym,dashOuter:true,label:ionLab(sym,q)}):shellAtom(cx,cy,Z,Z,{sym,skip:idx,label:E.n+'atoom'});
    if(!done) idx.forEach((i,j)=>{ const a=slotAng(cap,i), x0=cx+R*Math.cos(a), y0=cy+R*Math.sin(a); s+=eDot(lerp(x0,285,f),lerp(y0,60+j*24,f),{hl:1}); }); }
  else { s=shellAtom(cx,cy,Z,done?Z+k:Z,{sym,label:done?ionLab(sym,q):E.n+'atoom',hlOuter:done});
    if(!done) for(let j=0;j<k;j++){ const a=slotAng(cap,n+j), x1=cx+R*Math.cos(a), y1=cy+R*Math.sin(a); s+=eDot(lerp(285,x1,f),lerp(50+j*24,y1,f),{hl:1}); } }
  const v=n, full=give?'De buitenste ring is nu leeg: de ring eronder is vol.':'De buitenste ring is nu vol: 8 elektronen.';
  return `<svg viewBox="0 0 300 240" role="img" aria-label="${E.n} vormt een ion">${s}<text x="150" y="232" text-anchor="middle" font-size="12" fill="var(--muted)">${done?full:give?`${v} elektron${v>1?'en':''} in de buitenste ring: ${k} gaat weg`:`${v} elektronen in de buitenste ring: er ${k>1?'komen':'komt'} er ${k} bij`}</text></svg>`; }
/* metaal geeft elektronen aan niet-metaal: zo ontstaat een zout */
function transferSVG(M,X,t){ const m=EL[M], x=EL[X], k=Math.abs(GROEPLAD[x.g]||1), done=t>.84, f=easeIO(clamp01(t/.8));
  const cm=shellCfg(m.z,m.z,M), cx=shellCfg(x.z,x.z,X), Rm=outerR(cm), Rx=outerR(cx), nm=cm.shells[cm.shells.length-1], nx=cx.shells[cx.shells.length-1], capm=ringCap(cm,cm.shells.length-1), capx=ringCap(cx,cx.shells.length-1);
  const mx=Math.max(Rm+12,62), xx=Math.min(300-Rx-8,236), y=110;
  let s='';
  if(!done){ const idx=[...Array(k)].map((_,j)=>nm-1-j);
    s+=shellAtom(mx,y,m.z,m.z,{sym:M,skip:idx,label:m.n})+shellAtom(xx,y,x.z,x.z,{sym:X,label:x.n});
    idx.forEach((i,j)=>{ const a0=slotAng(capm,i), a1=slotAng(capx,nx+j); const x0=mx+Rm*Math.cos(a0), y0=y+Rm*Math.sin(a0), x1=xx+Rx*Math.cos(a1), y1=y+Rx*Math.sin(a1);
      s+=eDot(lerp(x0,x1,f),lerp(y0,y1,f)-Math.sin(f*Math.PI)*34,{hl:1}); }); }
  else { s+=shellAtom(mx,y,m.z,m.z-k,{sym:M,dashOuter:true,label:ionLab(M,k)})+shellAtom(xx,y,x.z,x.z+k,{sym:X,hlOuter:true,label:ionLab(X,-k)});
    s+=`<text x="150" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">+ en − trekken elkaar aan: ionbinding</text>`; }
  return `<svg viewBox="0 0 300 240" role="img" aria-label="${m.n} geeft elektronen aan ${x.n}">${s}<text x="150" y="234" text-anchor="middle" font-size="12" fill="var(--muted)">${done?'elektronen weggegeven en opgenomen':`${m.n} geeft ${k} elektron${k>1?'en':''} aan ${x.n}`}</text></svg>`; }
/* niet-metalen delen elektronen: zo ontstaat een molecuul */
const SHARE={H2:{c:'H',l:['H'],ang:[0]},Cl2:{c:'Cl',l:['Cl'],ang:[0]},HCl:{c:'Cl',l:['H'],ang:[180]},H2O:{c:'O',l:['H','H'],ang:[150,30]},NH3:{c:'N',l:['H','H','H'],ang:[150,30,270]},CH4:{c:'C',l:['H','H','H','H'],ang:[0,90,180,270]}};
function shareSVG(f,t){ const S=SHARE[f], C=EL[S.c], cc=shellCfg(C.z,C.z,S.c), Rc=outerR(cc), capc=ringCap(cc,cc.shells.length-1), vc=valOf(S.c);
  const f1=easeIO(clamp01(t/.45)), f2=easeIO(clamp01((t-.45)/.35)), done=t>.84, cxy=S.l.length===1?[105,112]:[150,112];
  let s='', bonds=[]; const box=[[cxy[0],cxy[1],Rc]]; const lx0=x=>x;
  const used=new Set();
  S.l.forEach((L,j)=>{ const E=EL[L], cl=shellCfg(E.z,E.z,L), Rl=outerR(cl), capl=ringCap(cl,cl.shells.length-1), vl=valOf(L), a=S.ang[j]*Math.PI/180, d0=Rc+Rl-14, d=d0+44*(1-f1); box.push([lx0(cxy[0]+(d0)*Math.cos(a)),cxy[1]+d0*Math.sin(a),Rl]);
    const lx=cxy[0]+d*Math.cos(a), ly=cxy[1]+d*Math.sin(a);
    // eigen elektronen van de ligand: eentje gaat naar de overlap
    const ownIdx=[...Array(vl).keys()];
    s+=shellAtom(lx,ly,E.z,E.z,{sym:L,skip:ownIdx});
    const toward=a+Math.PI;
    ownIdx.forEach(i=>{ const ang=i===0?toward:toward+Math.PI/2+(i-1)*(Math.PI/Math.max(1,vl-2)); const ex=lx+Rl*Math.cos(ang), ey=ly+Rl*Math.sin(ang);
      if(i===0) bonds.push({x0:ex,y0:ey,a,lx,ly,Rl,who:'l'}); else s+=eDot(ex,ey); });
    // elektron van het centrale atoom richting deze ligand
    const ex=cxy[0]+Rc*Math.cos(a), ey=cxy[1]+Rc*Math.sin(a); bonds.push({x0:ex,y0:ey,a,lx,ly,Rl,who:'c'});
    used.add(j); });
  // overige elektronen van het centrale atoom: in paren op de vrije kant
  const free=vc-S.l.length, A=S.ang.map(x=>x*Math.PI/180);
  if(free>0){ const cand=[...Array(8).keys()].map(i=>-Math.PI/2+i*Math.PI/4).filter(b=>A.every(a=>Math.abs(Math.atan2(Math.sin(b-a),Math.cos(b-a)))>.6));
    for(let i=0;i<free;i++){ const bb=cand[i%cand.length]; s+=eDot(cxy[0]+Rc*Math.cos(bb),cxy[1]+Rc*Math.sin(bb)); } }
  s+=shellAtom(cxy[0],cxy[1],C.z,C.z,{sym:S.c,skip:[...Array(vc).keys()]});
  // gedeelde paren
  bonds.forEach(b=>{ const d0=Rc+b.Rl-11, mx=cxy[0]+(Rc-7)*Math.cos(b.a), my=cxy[1]+(Rc-7)*Math.sin(b.a), off=b.who==='c'?-4.5:4.5, px=-Math.sin(b.a)*off, py=Math.cos(b.a)*off;
    const x=lerp(b.x0,mx+px,f2), y=lerp(b.y0,my+py,f2);
    if(done&&b.who==='c') s+=`<ellipse cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" rx="11" ry="11" fill="rgba(246,234,122,.85)" stroke="#c9a227"/>`;
    b.draw=eDot(x,y,{hl:1}); });
  bonds.forEach(b=>s+=b.draw);
  const nmTxt={H2:'waterstof (H₂)',Cl2:'chloor (Cl₂)',HCl:'waterstofchloride (HCl)',H2O:'water (H₂O)',NH3:'ammoniak (NH₃)',CH4:'methaan (CH₄)'}[f];
  const x0=Math.min(...box.map(b=>b[0]-b[2]))-14, x1=Math.max(...box.map(b=>b[0]+b[2]))+14, y0=Math.min(...box.map(b=>b[1]-b[2]))-34, y1=Math.max(...box.map(b=>b[1]+b[2]))+30, W=Math.max(230,x1-x0,(y1-y0)*1.25), H=W/1.25, vx=(x0+x1)/2-W/2, vy=(y0+y1)/2-H/2;
  return `<svg viewBox="${vx.toFixed(0)} ${vy.toFixed(0)} ${W.toFixed(0)} ${H.toFixed(0)}" role="img" aria-label="atomen delen elektronen: ${nmTxt}">${s}<text x="${(vx+W/2).toFixed(0)}" y="${(vy+16).toFixed(0)}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">${done?'gedeelde elektronenparen (geel)':'niet-metalen delen elektronen'}</text><text x="${(vx+W/2).toFixed(0)}" y="${(vy+H-6).toFixed(0)}" text-anchor="middle" font-size="11" fill="var(--muted)">${nmTxt}</text></svg>`; }
/* ---------- deeltjes in een potje: moleculen, roosters ---------- */
const ACOL={H:'#f4f4f4',O:'#d83a3a',C:'#3a3a3a',N:'#2f6fb0',Cl:'#3fae49',S:'#e3c524',Na:'#8a5cc2',Fe:'#9a6a4a',Cu:'#c87533',He:'#f2b5d4',Mg:'#9ccf6a',Ca:'#b7b7b7',P:'#f08a24',K:'#a67ad6'};
const MOLS={H2:[['H',-5,0],['H',5,0]],O2:[['O',-6,0],['O',6,0]],N2:[['N',-6,0],['N',6,0]],Cl2:[['Cl',-6,0],['Cl',6,0]],H2O:[['O',0,0],['H',-8,6],['H',8,6]],CO2:[['C',0,0],['O',-11,0],['O',11,0]],
 CH4:[['C',0,0],['H',-8,-6],['H',8,-6],['H',-8,6],['H',8,6]],NH3:[['N',0,0],['H',-9,5],['H',9,5],['H',0,-9]],CO:[['C',-5,0],['O',6,0]],He:[['He',0,0]],SO2:[['S',0,0],['O',-11,4],['O',11,4]],NO:[['N',-5,0],['O',6,0]]};
const molSVG=(f,x,y,s=1)=>(MOLS[f]||[[atomsOf(f)[0],0,0]]).map(([a,dx,dy])=>`<circle cx="${(x+dx*s).toFixed(1)}" cy="${(y+dy*s).toFixed(1)}" r="${(a==='H'?5:7)*s}" fill="${ACOL[a]||'#999'}" stroke="#16233b" stroke-width=".8"/>`).join('');
function jarSVG2(content,{lab=''}={}){ // content: {mols:[[formule,aantal]]} of {rooster:'metaal'|'zout', a, b}
  const rnd=SR(JSON.stringify(content).length*97+(content.mols?content.mols.length:3)); let s='';
  if(content.mols){ const list=[]; content.mols.forEach(([f,k])=>{ for(let i=0;i<k;i++) list.push(f); });
    const cells=[]; for(let r=0;r<5;r++) for(let c=0;c<4;c++) cells.push([62+c*44+(r%2)*14,72+r*36]);
    const order=cells.map((c,i)=>[rnd(),i]).sort((a,b)=>a[0]-b[0]).map(x=>cells[x[1]]);
    list.forEach((f,i)=>{ const [x,y]=order[i%order.length]; s+=molSVG(f,x+rnd()*8-4,y+rnd()*8-4); }); }
  else { const metaal=content.rooster==='metaal';
    for(let r=0;r<5;r++) for(let c=0;c<6;c++){ const x=66+c*30, y=78+r*30, A=metaal?content.a:((r+c)%2?content.b:content.a);
      s+=`<circle cx="${x}" cy="${y}" r="${metaal?11:(r+c)%2?12:8}" fill="${ACOL[A]||'#999'}" stroke="#16233b" stroke-width=".8"/>`;
      if(metaal) s+=`<text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#16233b">+</text>`;
      else s+=`<text x="${x}" y="${y+4}" text-anchor="middle" font-size="${(r+c)%2?11:9}" font-weight="700" fill="#16233b">${(r+c)%2?'−':'+'}</text>`; }
    if(metaal) for(let i=0;i<16;i++){ s+=`<circle cx="${(70+rnd()*170).toFixed(1)}" cy="${(70+rnd()*125).toFixed(1)}" r="3" fill="#d33b2f"/>`; } }
  return `<svg viewBox="0 0 300 240" role="img" aria-label="deeltjes${lab?': '+esc(lab):''}"><path d="M44 40 L44 206 Q44 220 58 220 L242 220 Q256 220 256 206 L256 40" fill="rgba(200,220,240,.18)" stroke="var(--ink)" stroke-width="3"/>${s}${lab?`<text x="150" y="236" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${lab}</text>`:''}</svg>`; }
/* stoffen met hun deeltjes en hun plek in het schema */
const STOFFEN=[
 {f:'O2',n:'zuurstof',k:'element',s:'niet-metaal',d:{mols:[['O2',10]]}},{f:'N2',n:'stikstof',k:'element',s:'niet-metaal',d:{mols:[['N2',10]]}},{f:'H2',n:'waterstof',k:'element',s:'niet-metaal',d:{mols:[['H2',10]]}},
 {f:'He',n:'helium',k:'element',s:'niet-metaal',d:{mols:[['He',12]]}},{f:'Fe',n:'ijzer',k:'element',s:'metaal',d:{rooster:'metaal',a:'Fe'}},{f:'Cu',n:'koper',k:'element',s:'metaal',d:{rooster:'metaal',a:'Cu'}},
 {f:'H2O',n:'water',k:'verbinding',s:'moleculaire stof',d:{mols:[['H2O',11]]}},{f:'CO2',n:'koolstofdioxide',k:'verbinding',s:'moleculaire stof',d:{mols:[['CO2',9]]}},{f:'CH4',n:'methaan (aardgas)',k:'verbinding',s:'moleculaire stof',d:{mols:[['CH4',9]]}},
 {f:'NH3',n:'ammoniak',k:'verbinding',s:'moleculaire stof',d:{mols:[['NH3',9]]}},{f:'NaCl',n:'natriumchloride (keukenzout)',k:'verbinding',s:'zout',d:{rooster:'zout',a:'Na',b:'Cl'}},{f:'MgO',n:'magnesiumoxide',k:'verbinding',s:'zout',d:{rooster:'zout',a:'Mg',b:'O'}},
 {f:'lucht',n:'lucht',k:'mengsel',d:{mols:[['N2',8],['O2',3],['CO2',1]]}},{f:'koolzuurhoudend water',n:'spuitwater',k:'mengsel',d:{mols:[['H2O',10],['CO2',3]]}}];
function schemaSVG(hl=[]){ const H=new Set(hl), node=(id,x,y,t,w=96)=>`<g><rect x="${x-w/2}" y="${y-13}" width="${w}" height="26" rx="13" fill="${H.has(id)?'var(--vak-soft,#eee6fb)':'var(--card)'}" stroke="${H.has(id)?'var(--vak,#6d28d9)':'var(--line)'}" stroke-width="${H.has(id)?3:1.5}"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${t}</text></g>`;
  const ln=(a,b,c,d,on)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${on?'var(--vak,#6d28d9)':'var(--line)'}" stroke-width="${on?3:1.5}"/>`;
  return `<svg viewBox="0 0 360 252" role="img" aria-label="schema van stoffen">
   ${ln(170,32,72,64,H.has('mengsel'))}${ln(170,32,236,64,H.has('zuiver'))}${ln(236,88,140,124,H.has('verbinding'))}${ln(236,88,276,124,H.has('element'))}
   ${ln(140,148,62,190,H.has('moleculair'))}${ln(140,148,160,190,H.has('zout'))}${ln(276,148,234,190,H.has('metaal'))}${ln(276,148,312,190,H.has('nietmetaal'))}
   ${node('stof',170,20,'stoffen')}${node('mengsel',72,76,'mengsels')}${node('zuiver',236,76,'zuivere stoffen',110)}${node('verbinding',140,136,'verbindingen')}${node('element',276,136,'elementen',90)}
   ${node('moleculair',62,202,'moleculaire stoffen',116)}${node('zout',160,202,'zouten',64)}${node('metaal',234,202,'metalen',62)}${node('nietmetaal',312,202,'niet-metalen',86)}
   <text x="150" y="70" text-anchor="middle" font-size="11" fill="var(--muted)">scheiden</text><text x="212" y="118" text-anchor="middle" font-size="11" fill="var(--muted)">ontleden</text>
   <text x="110" y="236" text-anchor="middle" font-size="10.5" fill="var(--muted)">alleen niet-metalen · metaal + niet-metaal</text><text x="110" y="249" text-anchor="middle" font-size="10.5" fill="var(--muted)">(moleculen) · (ionen)</text></svg>`; }
const PAD=st=>st.k==='mengsel'?['stof','mengsel']:st.k==='element'?['stof','zuiver','element',st.s==='metaal'?'metaal':'nietmetaal']:['stof','zuiver','verbinding',st.s==='zout'?'zout':'moleculair'];
const vStof=(st,capt,showPad=true)=>({html:`<div class="duo2"><div class="svgwrap">${jarSVG2(st.d,{lab:st.f.length<9?'':''})}</div><div class="svgwrap">${schemaSVG(showPad?PAD(st):[])}</div></div>`,cap:capt});

/* ---------- 1. ELEMENTEN EN VERBINDINGEN (voorkennis) ---------- */
const SYMLIST=['Ba','Br','Cl','Au','Fe','Pb','Ne','H','Ar','Cu','Hg','K','N','Na','Ni','S','Ag','Sn','Zn','C','O','P','Ca','Mg','Al','I','He','F'];
const FAKE={K:['Ka','Kl','Ca'],Na:['N','Nt','Ni'],S:['Z','Zw','Sn'],Ag:['Zi','Au','Al'],Au:['Go','Ag','Al'],Hg:['Kw','Kr','H'],Pb:['Lo','Ld','P'],Sn:['Ti','Tn','S'],Fe:['Ij','Ir','F'],Cu:['Ko','Kp','Co'],N:['S','St','Ni'],H:['W','Ws','He'],O:['Z','Zu','Os'],C:['K','Ko','Ca'],Cl:['C','Ch','Ca'],Br:['B','Bo','Ba'],I:['J','Jo','In'],Ba:['B','Br','Bi'],Ne:['N','Ni','Na'],Ar:['A','Ag','Al'],Ni:['N','Na','Nk'],Zn:['Z','Zi','Sn'],P:['F','Fo','Pb'],Ca:['C','Cl','K'],Mg:['M','Mn','Ma'],Al:['A','Am','Ag'],He:['H','Hl','Hg'],F:['Fl','Fe','Fu']};
const ONTL=[['CO2',1],['CO',1],['N2O',1],['Na',0],['O2',0],['Fe',0],['H2O',1],['NaCl',1],['S',0],['Cl2',0],['CH4',1],['Cu',0],['NH3',1],['He',0],['MgO',1],['N2',0]];
const WO_SV=[['Bij het scheiden van stoffen ontstaan er nieuwe stoffen.',0],['Bij ontleden ontstaan uit één beginstof meerdere nieuwe stoffen.',1],['Bij het scheiden van stoffen blijven de moleculen heel.',1],['Bij het ontleden van een stof blijven de moleculen heel.',0],['Een zuivere stof kun je scheiden.',0],['Een verbinding kun je ontleden.',1],['Een element bestaat uit één atoomsoort.',1],['Een element kun je ontleden.',0],['Een verbinding bestaat uit twee of meer atoomsoorten.',1]];
GEN.sv=(sup,niv)=>{ const v=pick(['ontl','ontl','sym','sym','wo','pot']);
  if(v==='ontl'){ const R=shuffle(ONTL).slice(0,4);
    return {key:'so'+R.map(r=>r[0]).join(),label:'Ontleedbaar of niet?',prompt:`<div class="ask">Ontleedbaar of niet ontleedbaar?</div><div class="small" style="text-align:center">Kijk naar de formule: hoeveel atoomsoorten zie je?</div>`,
      steps:[rw('Kies bij elke stof',R.map(r=>({l:fmlH(r[0]),right:r[1]?'ontleedbaar':'niet ontleedbaar'})),['ontleedbaar','niet ontleedbaar'],{hint:'Twee of meer atoomsoorten (hoofdletters) = verbinding = ontleedbaar. Eén atoomsoort = element = niet ontleedbaar. O₂ is één atoomsoort!',why:R.map(r=>`${fmlH(r[0])}: ${atomsOf(r[0]).length} atoomsoort${atomsOf(r[0]).length>1?'en':''}`).join(' · ')})],
      view:Q=>vSVG(schemaSVG(Q.done?['zuiver','verbinding','element']:['zuiver']),cap('Een verbinding kun je ontleden. Een element niet.'))}; }
  if(v==='sym'){ const s=pick(SYMLIST), E=EL[s], dir=Math.random()<.5;
    if(dir){ const opts=shuffle([s,...(FAKE[s]||[])].slice(0,4));
      return {key:'sy'+s,label:`Symbool van ${E.n}`,prompt:`<div class="ask">Wat is het symbool van</div><div class="big">${E.n}</div>`,steps:[ch('Kies het symbool',opts,s,{hint:'Het symbool komt vaak van de Latijnse naam. De eerste letter is een hoofdletter, een tweede letter is klein.',why:`${E.n} = ${s}`})],
        view:Q=>vPS({mark:Q.done?[s]:[],mode:'binas'},cap('Zoek het op in het periodiek systeem.'))}; }
    const opts=shuffle([E.n,...shuffle(SYMLIST.filter(x=>x!==s)).slice(0,3).map(x=>EL[x].n)]);
    return {key:'sn'+s,label:`Naam van ${s}`,prompt:`<div class="ask">Welke atoomsoort heeft het symbool</div><div class="big">${s}</div>`,steps:[ch('Kies de naam',opts,E.n,{why:`${s} = ${E.n}`})],view:Q=>vPS({mark:Q.done?[s]:[],mode:'binas'},cap('Het periodiek systeem'))}; }
  if(v==='wo'){ const R=shuffle(WO_SV).slice(0,3);
    return {key:'sw'+R.map(r=>r[0].slice(4,14)).join(),label:'Scheiden of ontleden',prompt:`<div class="ask">Waar of niet waar?</div>`,
      steps:[rw('Kies bij elke bewering',R.map(r=>({l:r[0],right:r[1]?'waar':'niet waar'})),['waar','niet waar'],{hint:'Scheiden: een mengsel uit elkaar halen, de moleculen blijven heel. Ontleden: een verbinding valt uit elkaar in nieuwe stoffen.',why:'Scheiden doe je met een mengsel: de stoffen blijven dezelfde. Ontleden doe je met een verbinding: er ontstaan nieuwe stoffen.'})],view:()=>vSVG(schemaSVG(['mengsel','zuiver','verbinding','element']),cap('Scheiden en ontleden'))}; }
  const st=pick(STOFFEN), right=st.k;
  return {key:'sp'+st.f,label:`Deeltjes: ${st.n}`,prompt:`<div class="ask">Wat zit er in het potje?</div><div class="small" style="text-align:center">Elke kleur is een andere atoomsoort.</div>`,
    steps:[ch('Mengsel, element of verbinding?',['mengsel','element','verbinding'],right,{hint:'Meer soorten deeltjes: mengsel. Eén soort deeltjes met één atoomsoort: element. Eén soort deeltjes met meer atoomsoorten: verbinding.',why:`Het is ${st.n}: ${right==='mengsel'?'meer soorten deeltjes':right==='element'?'één atoomsoort':'één soort deeltjes, met meer atoomsoorten'}.`})],
    view:Q=>({html:`<div class="duo2"><div class="svgwrap">${jarSVG2(st.d)}</div><div class="svgwrap">${schemaSVG(Q.done?PAD(st):[])}</div></div>`,cap:cap(Q.done?`${st.n}`:'Kijk naar de deeltjes.')})}; };

/* ---------- 2. HET PERIODIEK SYSTEEM ---------- */
const PSPOOL=ELEM.filter(e=>e[0]<=56||[79,80,82,78,86,85].includes(e[0])).map(e=>e[1]);
const EIG_MN=[['glimt als je het oppoetst','metaal'],['is buigbaar','metaal'],['geleidt warmte en elektriciteit goed','metaal'],['is dof','niet-metaal'],['is breekbaar','niet-metaal'],['geleidt warmte en elektriciteit slecht','niet-metaal']];
const EH_Q=[
 ['In welke groep staan de edelgassen?',['18','17','1','8'],'18','Groep 18: helium, neon, argon …'],
 ['In welke groep staan de halogenen?',['17','18','7','16'],'17','Groep 17: fluor, chloor, broom, jood.'],
 ['Welke eigenschap hebben de edelgassen gemeen?',['Ze reageren vrijwel niet met andere stoffen.','Ze reageren explosief met water.','Ze zijn allemaal giftige gele gassen.','Ze geleiden stroom goed.'],'Ze reageren vrijwel niet met andere stoffen.','Edelgassen reageren vrijwel niet. Daarom gebruik je helium in ballonnen en argon in lampen.'],
 ['Welke eigenschap hebben de halogenen gemeen?',['Ze gaan gemakkelijk een verbinding aan met een metaal.','Ze reageren vrijwel niet.','Het zijn allemaal metalen.','Ze komen als losse atomen voor.'],'Ze gaan gemakkelijk een verbinding aan met een metaal.','Een metaal en een halogeen vormen samen een zout, zoals natriumchloride.'],
 ['Tot welke groep stoffen behoort fluor?',['halogenen','edelgassen','metalen','alkalimetalen'],'halogenen','Fluor staat in groep 17: een halogeen.'],
 ['Tot welke groep stoffen behoort argon?',['edelgassen','halogenen','metalen','verbindingen'],'edelgassen','Argon staat in groep 18: een edelgas.'],
 ['Welk metaal reageert het heftigst met water?',['kalium','goud','ijzer','koper'],'kalium','De metalen in groep 1 reageren heel heftig, soms explosief, met water en zuurstof.'],
 ['Waarom gebruik je helium in ballonnen?',['Het is lichter dan lucht en reageert vrijwel niet.','Het is zwaarder dan lucht.','Het brandt goed.','Het is een halogeen.'],'Het is lichter dan lucht en reageert vrijwel niet.','Helium is een edelgas: veilig en lichter dan lucht.']];
GEN.ps=(sup,niv)=>{ const v=pick(['gp','gp','zoek','mnm','mnm','eig','eh','eh','twee','twee']);
  if(v==='gp'){ const s=pick(PSPOOL), E=EL[s];
    const steps=[]; if(sup==='full') steps.push(ch(`Zoek ${E.n} op. Wat is het symbool?`,shuffle([s,...(FAKE[s]||shuffle(PSPOOL.filter(x=>x!==s)).slice(0,3))].slice(0,4)),s,{why:`${E.n} = ${s}`}));
    steps.push(nf(`In welke groep en periode staat ${E.n}?`,[{id:'g',pre:'groep',want:E.g,tol:.1,w:'4em',aria:'groep',msg:x=>near(x,E.p,.1)?'Groep en periode verwisseld? Een groep is een kolom (van boven naar beneden), een periode een rij.':'Tel de kolommen: groep 1 tot en met 18.'},{id:'p',pre:'periode',want:E.p,tol:.1,w:'4em',aria:'periode',msg:x=>near(x,E.g,.1)?'Groep en periode verwisseld?':'Tel de rijen: periode 1 tot en met 7.'}],{hint:'Een <b>groep</b> is een kolom (verticaal). Een <b>periode</b> is een rij (horizontaal).',why:`${E.n} (${s}) staat in groep ${E.g} en periode ${E.p}.`}));
    return {key:'pg'+s,label:`Groep en periode van ${E.n}`,prompt:`<div class="ask">Zoek op in het periodiek systeem</div><div class="big">${E.n}</div>`,steps,
      view:Q=>vPS({mark:Q.done||sup==='full'&&Q.si>0?[s]:[],mode:'binas'},cap('Groep: kolom (1 tot en met 18). Periode: rij (1 tot en met 7).'))}; }
  if(v==='zoek'){ const s=pick(PSPOOL.filter(x=>EL[x].p<=5)), E=EL[s]; const opts=shuffle([s,...shuffle(PSPOOL.filter(x=>x!==s&&(EL[x].g===E.g||EL[x].p===E.p))).slice(0,3)]);
    return {key:'pz'+s,label:`Groep ${E.g}, periode ${E.p}`,prompt:`<div class="ask">Welk element staat in</div><div class="big">groep ${E.g}, periode ${E.p}</div>`,
      steps:[ch('Kies het element',opts.map(x=>({v:x,h:`${x} <small>${EL[x].n}</small>`})),s,{hint:'Ga eerst naar de goede kolom (groep), dan naar de goede rij (periode).',why:`Groep ${E.g}, periode ${E.p}: ${E.n} (${s}).`})],view:Q=>vPS({mark:Q.done?[s]:[],mode:'binas'},cap('Kolom = groep, rij = periode.'))}; }
  if(v==='mnm'){ const pool=shuffle(PSPOOL.filter(x=>!EDEL.includes(x))); const met=pool.filter(isMetaal).slice(0,2), niet=pool.filter(x=>!isMetaal(x)).slice(0,2), R=shuffle([...met,...niet]);
    return {key:'pm'+R.join(),label:'Metaal of niet-metaal?',prompt:`<div class="ask">Metaal of niet-metaal?</div><div class="small" style="text-align:center">Gebruik het periodiek systeem (Binas): blauw zijn de metalen, geel de niet-metalen.</div>`,
      steps:[rw('Kies bij elk element',R.map(x=>({l:`${x} <small>(${EL[x].n})</small>`,right:isMetaal(x)?'metaal':'niet-metaal'})),['metaal','niet-metaal'],{hint:'Zoek het element op. Let op: waterstof (H) is een niet-metaal, al staat het links.',why:R.map(x=>`${EL[x].n}: ${isMetaal(x)?'metaal':'niet-metaal'}`).join(' · ')})],
      view:Q=>vPS({mark:sup==='full'||Q.done?R:[],mode:'binas'},cap('Blauw: metalen. Geel: niet-metalen.'))}; }
  if(v==='eig'){ const R=shuffle(EIG_MN).slice(0,4);
    return {key:'pe'+R.map(r=>r[0]).join(),label:'Eigenschappen van metalen',prompt:`<div class="ask">Metaal of niet-metaal?</div><div class="small" style="text-align:center">Welke eigenschap hoort bij een metaal en welke bij een niet-metaal (in vaste toestand)?</div>`,
      steps:[rw('Kies bij elke eigenschap',R.map(r=>({l:r[0],right:r[1]})),['metaal','niet-metaal'],{hint:'Denk aan koper (draad) en zwavel (geel poeder).',why:'Metalen glimmen, zijn buigbaar en geleiden goed. Niet-metalen zijn dof, breekbaar en geleiden slecht.'})],
      view:()=>({html:`<div class="cards">${typeof stofCard==='function'&&typeof SF==='function'&&SF('koper')?stofCard(SF('koper'),{big:true})+stofCard(SF('zwavel'),{big:true}):''}</div>`,cap:cap('Koper is een metaal, zwavel een niet-metaal.')})}; }
  if(v==='eh'){ const [q,o,r,why]=pick(EH_Q);
    return {key:'ph'+q.slice(0,20),label:q,prompt:`<div class="ask">${q}</div>`,steps:[ch('Kies het goede antwoord',shuffle(o),r,{wide:o[0].length>6,why})],
      view:Q=>vPS({groups:[[17,Q.done||sup==='full'?'halogenen':''],[18,Q.done||sup==='full'?'edelgassen':'']],mode:'binas'},cap('Groep 17 en groep 18'))}; }
  const [s,n,t]=pick(TWEE), right=`${s}2(${t})`, opts=shuffle([right,`${s}(${t})`,`${s}2(${t==='g'?'l':'g'})`,`${s}2(${t==='s'?'l':'s'})`].filter((x,i,a)=>a.indexOf(x)===i));
  if(Math.random()<.5) return {key:'p2'+s,label:`Formule van ${n}`,prompt:`<div class="ask">Geef de molecuulformule met toestandsaanduiding van</div><div class="big">${n}</div><div class="small" style="text-align:center">bij kamertemperatuur</div>`,
    steps:[ch('Kies de formule',opts.map(o=>({v:o,h:fmlH(o)})),right,{hint:'Zeven elementen komen als twee-atomig molecuul voor: H₂, N₂, O₂, F₂, Cl₂, Br₂ en I₂. Broom is vloeibaar, jood is vast.',why:`${n}: ${fmlH(right)}`})],
    view:Q=>({html:`<div class="svgwrap">${jarSVG2({mols:[[s+'2',10]]})}</div>`,cap:cap(Q.done?`${n}: ${fmlH(right)}`:'Moleculen van twee atomen.')})};
  const pool=shuffle(['H','N','O','Cl','Br','I','F']).slice(0,2).concat(shuffle(['He','Na','S','C','Ar','Fe','Mg','Ne']).slice(0,2)); const R=shuffle(pool);
  return {key:'pt'+R.join(),label:'Twee-atomige moleculen',prompt:`<div class="ask">Komt dit element voor als twee-atomig molecuul?</div>`,
    steps:[rw('Kies bij elk element',R.map(x=>({l:`${EL[x].n} (${x})`,right:TWEE.some(t=>t[0]===x)?'ja':'nee'})),['ja','nee'],{hint:'Leer de zeven: waterstof, stikstof, zuurstof, fluor, chloor, broom en jood.',why:'Twee-atomig: H₂(g), N₂(g), O₂(g), F₂(g), Cl₂(g), Br₂(l) en I₂(s).'})],
    view:Q=>vPS({mark:Q.done?TWEE.map(t=>t[0]):[],mode:'binas'},cap('De zeven twee-atomige elementen.'))}; };

/* ---------- 3. HET ATOOMMODEL ---------- */
const NEUT={H:0,He:2,Li:4,Be:5,B:6,C:6,N:7,O:8,F:10,Ne:10,Na:12,Mg:12,Al:14,Si:14,P:16,S:16,Cl:18,Ar:22,K:20,Ca:20};
const MASSAGETAL=[['Mn',55],['Fe',56],['Al',27],['Cl',35],['Cl',37],['Cu',63],['Zn',64],['Na',23],['Ca',40],['K',39],['Ag',107],['Au',197],['Pb',207],['S',32],['O',16],['C',12],['C',14],['U',238]].filter(x=>EL[x[0]]);
const DEELTAB=[['proton','1+','1 u','in de kern'],['neutron','geen','1 u','in de kern'],['elektron','1−','verwaarloosbaar','in de elektronenwolk']];
const AT_Q=[
 ['In welke eenheid druk je de massa van een atoom uit?',['u (atomaire massa-eenheid)','kg','g','mL'],'u (atomaire massa-eenheid)','De massa van een atoom in kilogram is een heel klein getal. Daarom gebruik je de atomaire massa-eenheid u: 1 u = 1,66 · 10⁻²⁷ kg.'],
 ['Waarom is een atoom elektrisch neutraal?',['Er zijn evenveel protonen als elektronen.','Er zijn evenveel protonen als neutronen.','Neutronen hebben geen lading.','Elektronen hebben geen massa.'],'Er zijn evenveel protonen als elektronen.','De positieve lading van de protonen en de negatieve lading van de elektronen heffen elkaar op.'],
 ['Wat geeft het atoomnummer aan?',['het aantal protonen','het aantal neutronen','het aantal protonen en neutronen samen','de massa van het atoom'],'het aantal protonen','Atoomnummer = aantal protonen (en in een atoom ook het aantal elektronen).'],
 ['Wat is het massagetal?',['het aantal protonen en neutronen samen','het aantal protonen','het aantal elektronen','de massa in kg'],'het aantal protonen en neutronen samen','Massagetal = protonen + neutronen. Het massagetal heeft geen eenheid.'],
 ['Waarom tel je de elektronen niet mee voor de massa van een atoom?',['Een elektron is veel lichter dan een proton of neutron.','Elektronen zijn negatief.','Elektronen zitten in de kern.','Elektronen hebben geen lading.'],'Een elektron is veel lichter dan een proton of neutron.','Een elektron is ongeveer 1800 keer zo licht als een proton: verwaarloosbaar.'],
 ['Waar in het atoom zit bijna alle massa?',['in de kern','in de elektronenwolk','gelijk verdeeld','tussen kern en elektronenwolk'],'in de kern','Protonen en neutronen zitten in de kern en bepalen de massa. Een atoom is verder vooral lege ruimte.'],
 ['Een atoom is ongeveer 100 000 keer zo groot als zijn kern. Wat zit er tussen de kern en de elektronen?',['niets: lege ruimte','lucht','neutronen','water'],'niets: lege ruimte','Een atoom bestaat grotendeels uit lege ruimte.']];
GEN.at=(sup,niv)=>{ const v=pick(['lees','lees','reken','reken','tab','vraag']);
  if(v==='lees'){ const s=pick(Object.keys(NEUT).filter(x=>EL[x].z<=12)), E=EL[s], p=E.z, n=NEUT[s], e=p;
    const steps=[]; if(sup!=='none') steps.push(nf('Tel de deeltjes',[{id:'p',pre:'protonen',want:p,tol:.1,w:'4em',aria:'protonen'},{id:'n',pre:'neutronen',want:n,tol:.1,w:'4em',aria:'neutronen'},{id:'e',pre:'elektronen',want:e,tol:.1,w:'4em',aria:'elektronen'}],{hint:'Blauw met + = proton, groen = neutron, rood = elektron.',why:`${p} protonen, ${n} neutronen en ${e} elektronen.`}));
    steps.push(nf('Atoomnummer en massagetal',[{id:'z',pre:'atoomnummer',want:p,tol:.1,w:'4em',aria:'atoomnummer',msg:x=>near(x,p+n,.1)?'Dat is het massagetal. Het atoomnummer is alleen het aantal protonen.':'Atoomnummer = aantal protonen.'},{id:'a',pre:'massagetal',want:p+n,tol:.1,w:'4em',aria:'massagetal',msg:x=>near(x,p+n+e,.1)?'Elektronen tel je niet mee: het massagetal is protonen + neutronen.':'Massagetal = protonen + neutronen.'}],{hint:'Atoomnummer = protonen. Massagetal = protonen + neutronen.',why:`Atoomnummer ${p}, massagetal ${p} + ${n} = ${p+n}.`}));
    steps.push(ch('Welk element is het?',shuffle([s,...shuffle(Object.keys(NEUT).filter(x=>x!==s&&Math.abs(EL[x].z-p)<=3)).slice(0,3)]).map(x=>({v:x,h:`${x} <small>${EL[x].n}</small>`})),s,{hint:'Zoek het atoomnummer op in het periodiek systeem.',why:`Atoomnummer ${p}: ${E.n} (${s}).`}));
    return {key:'al'+s,label:`Tekening van een atoom (${E.n})`,prompt:`<div class="ask">Lees de tekening van het atoom af.</div><div class="small" style="text-align:center">blauw (+) = proton · groen = neutron · rood = elektron</div>`,steps,
      view:Q=>vSVG(atomSVG({p,n,e,sym:Q.done?s:''}),cap(Q.done?`${E.n}: ${p} p⁺, ${n} n, ${e} e⁻`:'De kern met daaromheen de elektronenwolk.'))}; }
  if(v==='reken'){ const [s,A]=pick(MASSAGETAL), E=EL[s], p=E.z, n=A-p;
    const steps=[]; if(sup==='full') steps.push(nf(`Zoek het atoomnummer van ${E.n} op`,[{id:'z',pre:'atoomnummer',want:p,tol:.1,w:'4em',aria:'atoomnummer',msg:x=>near(x,E.mass,1)?'Dat is de atoommassa. Het atoomnummer is het kleine gehele getal.':'Zoek het element op in het periodiek systeem.'}],{hint:'Het atoomnummer staat linksboven in het vakje.',why:`${E.n} heeft atoomnummer ${p}.`}));
    steps.push(nf('Hoeveel protonen, neutronen en elektronen?',[{id:'p',pre:'protonen',want:p,tol:.1,w:'4em',aria:'protonen'},{id:'n',pre:'neutronen',want:n,tol:.1,w:'4em',aria:'neutronen',msg:x=>near(x,A,.1)?'Dat is het massagetal. Trek het aantal protonen eraf.':near(x,A+p,.1)?'Aftrekken, niet optellen: neutronen = massagetal − protonen.':'Neutronen = massagetal − atoomnummer.'},{id:'e',pre:'elektronen',want:p,tol:.1,w:'4em',aria:'elektronen',msg:x=>near(x,n,.1)?'Het aantal elektronen is gelijk aan het aantal protonen (een atoom is neutraal).':'Een atoom is neutraal: evenveel elektronen als protonen.'}],{hint:'Protonen = atoomnummer. Neutronen = massagetal − atoomnummer. Elektronen = protonen.',why:`${p} protonen, ${A} − ${p} = ${n} neutronen, ${p} elektronen.`}));
    return {key:'ar'+s+A,label:`${E.n} met massagetal ${A}`,prompt:`<div class="ask">Een atoom ${E.n} heeft massagetal ${A}.</div><div class="big">${s}, massagetal ${A}</div>`,steps,
      view:Q=>Q.done?vSVG(atomSVG({p,n,e:p,sym:s}),cap(`${p} p⁺, ${n} n, ${p} e⁻`)):vPS({mark:sup==='full'?[s]:[],mode:'binas'},cap('Zoek het atoomnummer op.'))}; }
  if(v==='tab'){ const col=pick([1,2,3]), name=['','lading','massa','plaats'][col], O=[...new Set(DEELTAB.map(r=>r[col]))];
    return {key:'at'+col,label:`${cap1(name)} van de deeltjes`,prompt:`<div class="ask">Wat is de ${name} van de deeltjes in een atoom?</div>`,
      steps:[rw('Kies bij elk deeltje',DEELTAB.map(r=>({l:r[0],right:r[col]})),O,{hint:'Proton: positief, in de kern. Neutron: neutraal, in de kern. Elektron: negatief, om de kern.',why:DEELTAB.map(r=>`${r[0]}: ${r[col]}`).join(' · ')})],
      view:()=>vSVG(atomSVG({p:3,n:4,e:3,sym:'Li'}),cap('Lithium: 3 protonen (blauw), 4 neutronen (groen), 3 elektronen (rood).'))}; }
  const [q,o,r,why]=pick(AT_Q.concat(niv==='havo'?[['Hoeveel is 1 u?',['1,66 · 10⁻²⁷ kg','1 g','1,66 · 10²⁷ kg','1,0 kg'],'1,66 · 10⁻²⁷ kg','1 u = 1,66 · 10⁻²⁷ kg: een heel klein getal.']]:[]));
  return {key:'aq'+q.slice(0,20),label:q,prompt:`<div class="ask">${q}</div>`,steps:[ch('Kies het goede antwoord',shuffle(o),r,{wide:1,why})],view:()=>vSVG(atomSVG({p:2,n:2,e:2,sym:'He'}),cap('Helium: 2 protonen, 2 neutronen, 2 elektronen.'))}; };

/* ---------- 4. IONEN ---------- */
const VORM=['Na','K','Mg','Ca','Al','Ba','Li','O','S','Cl','F','Br','I'];
const INZ=[['LaCl3','La',3,'Cl',-1,3,'lanthaan'],['FeCl3','Fe',3,'Cl',-1,3,'ijzer'],['CuO','Cu',2,'O',-2,1,'koper'],['PbO2','Pb',4,'O',-2,2,'lood'],['SnCl4','Sn',4,'Cl',-1,4,'tin'],['Ag2O','Ag',1,'O',-2,1,'zilver'],['CrCl3','Cr',3,'Cl',-1,3,'chroom'],['MnO2','Mn',4,'O',-2,2,'mangaan'],['CoS','Co',2,'S',-2,1,'kobalt'],['NiCl2','Ni',2,'Cl',-1,2,'nikkel']];
const allIon=()=>IONEN.map(([f,q,n])=>({f,q,n})).concat(SAMION.map(([f,q,n])=>({f,q,n,sam:1})));
GEN.io=(sup,niv)=>{ const v=pick(['vorm','vorm','groep','naam','naam','pm','sam','inz']);
  if(v==='vorm'){ const s=pick(VORM), E=EL[s], q=GROEPLAD[E.g], k=Math.abs(q), give=q>0;
    const steps=[]; if(sup==='full') steps.push(ch(`${cap1(E.n)} staat in groep ${E.g}. Staat het elektronen af of neemt het ze op?`,['afstaan','opnemen'],give?'afstaan':'opnemen',{hint:'Metalen staan elektronen af. Niet-metalen nemen elektronen op.',why:`${cap1(E.n)} is een ${give?'metaal: het staat':'niet-metaal: het neemt'} ${k} elektron${k>1?'en':''} ${give?'af':'op'}.`}));
    steps.push(nf('Hoeveel protonen en elektronen heeft het ion?',[{id:'p',pre:'protonen',want:E.z,tol:.1,w:'4em',aria:'protonen',msg:()=>'Het aantal protonen verandert niet: dat is het atoomnummer.'},{id:'e',pre:'elektronen',want:E.z-q,tol:.1,w:'4em',aria:'elektronen',msg:x=>near(x,E.z+q,.1)?'Andersom! Afstaan = minder elektronen, opnemen = meer.':'Tel: atoomnummer '+(give?'min':'plus')+' de elektronen die '+(give?'weggaan':'erbij komen')+'.'}],{hint:'Bij ionvorming verandert de kern niet. Alleen het aantal elektronen verandert.',why:`${E.z} protonen en ${E.z} ${give?'−':'+'} ${k} = ${E.z-q} elektronen.`}));
    const opts=[ionTxt(s,q),ionTxt(s,-q),ionTxt(s,q>0?q+1:q-1),ionTxt(s,q>0?-(q+1):-(Math.abs(q)+1))].filter((x,i,a)=>a.indexOf(x)===i);
    steps.push(ch('Welk ion ontstaat?',shuffle(opts).map(o=>({v:o,h:o.replace(/^([A-Za-z]+)(.*)$/,'<span class="fm">$1<sup>$2</sup></span>')})),ionTxt(s,q),{why:`${E.z} protonen (${E.z}+) en ${E.z-q} elektronen (${E.z-q}−): lading ${qtxt(q)}. ${ionH(s,q)} heet het ${IONEN.find(i=>i[0]===s&&i[1]===q)?IONEN.find(i=>i[0]===s&&i[1]===q)[2]:E.n+'ion'}.`,wrong:o=>o===ionTxt(s,-q)?'Het teken klopt niet. Minder elektronen dan protonen geeft een positieve lading.':'Het aantal klopt niet: de lading is het aantal elektronen dat het atoom heeft afgestaan of opgenomen.'}));
    return {key:'iv'+s,label:`${cap1(E.n)} wordt een ion`,prompt:`<div class="ask">${cap1(E.n)} (${s}) ${give?`staat ${k} elektron${k>1?'en':''} af`:`neemt ${k} elektron${k>1?'en':''} op`}.</div><div class="big">Welk ion ontstaat?</div>`,steps,
      view:Q=>({html:'<div class="svgwrap wa"></div>',cap:cap(Q.done?`${ionH(s,q)}: ${E.z} protonen en ${E.z-q} elektronen.`:'De kern verandert niet. Alleen de elektronen verplaatsen.'),after:el=>animate(el.querySelector('.wa'),2600,t=>ionFormSVG(s,q,Q.done?1:t*.84))})}; }
  if(v==='groep'){ const s=pick(VORM.filter(x=>x!=='Li')), E=EL[s], q=GROEPLAD[E.g];
    const opts=['1+','2+','3+','2−','1−'].map(o=>({v:o,h:o.replace('1','')}));
    return {key:'ig'+s,label:`Lading van het ${E.n}ion`,prompt:`<div class="ask">${cap1(E.n)} staat in groep ${E.g}. Welke lading krijgt het ion?</div>`,
      steps:[ch('Kies de lading',opts,(Math.abs(q)===1?'1':Math.abs(q))+(q>0?'+':'−'),{hint:'Groep 1: +, groep 2: 2+, aluminium: 3+, groep 16: 2−, groep 17: −.',why:`${cap1(E.n)}: ${ionH(s,q)}.`})],
      view:Q=>vPS({mode:'binas',mark:Q.done?[s]:[],groups:[[1,'+'],[2,'2+'],[13,'3+ (Al)'],[16,'2−'],[17,'−']]},cap('De lading volgt uit de groep.'))}; }
  if(v==='naam'){ const I=pick(allIon().filter(i=>sup!=='full'||!i.sam||Math.random()<.4)), dir=Math.random()<.5;
    const others=shuffle(allIon().filter(x=>x.n!==I.n));
    if(dir){ const opts=shuffle([I,...others.filter(x=>x.f===I.f||Math.sign(x.q)===Math.sign(I.q)).slice(0,3)]);
      return {key:'in'+I.n,label:`Naam van ${ionTxt(I.f,I.q)}`,prompt:`<div class="ask">Wat is de naam van dit ion?</div><div class="big">${ionH(I.f,I.q)}</div>`,
        steps:[ch('Kies de naam',opts.map(o=>({v:o.n})),I.n,{hint:I.q<0&&!I.sam?'Negatieve ionen van één atoomsoort eindigen op -ide.':I.f==='Fe'?'IJzer kan 2+ en 3+ zijn: het Romeinse cijfer geeft de lading.':'',why:`${ionH(I.f,I.q)} = ${I.n}`})],view:Q=>ionView(I,Q.done)}; }
    const opts=shuffle([I,...others.filter(x=>x.f===I.f||Math.sign(x.q)===Math.sign(I.q)).slice(0,2),{f:I.f,q:-I.q,n:'x'}]).filter((x,i,a)=>a.findIndex(y=>y.f===x.f&&y.q===x.q)===i);
    return {key:'if'+I.n,label:`Formule van het ${I.n}`,prompt:`<div class="ask">Wat is de formule van het</div><div class="big">${I.n}</div>`,
      steps:[ch('Kies de formule',opts.map(o=>({v:ionTxt(o.f,o.q),h:ionH(o.f,o.q)})),ionTxt(I.f,I.q),{why:`${I.n} = ${ionH(I.f,I.q)}`})],view:Q=>ionView(I,Q.done)}; }
  if(v==='pm'){ const R=shuffle(IONEN).slice(0,4);
    return {key:'ip'+R.map(r=>r[0]+r[1]).join(),label:'Positief of negatief?',prompt:`<div class="ask">Welke lading heeft het ion van deze atoomsoort?</div>`,
      steps:[rw('Kies bij elk ion',R.map(r=>({l:r[2],right:r[1]>0?'positief (metaalion)':'negatief (niet-metaalion)'})),['positief (metaalion)','negatief (niet-metaalion)'],{hint:'Metaalionen zijn positief. Enkelvoudige niet-metaalionen zijn negatief (en eindigen op -ide).',why:R.map(r=>`${r[2]} = ${ionH(r[0],r[1])}`).join(' · ')})],
      view:Q=>vPS({mode:'binas',mark:Q.done?R.map(r=>r[0]):[]},cap('Metalen: positieve ionen. Niet-metalen: negatieve ionen.'))}; }
  if(v==='sam'){ const [f,q,n]=pick(SAMION), at=atomsOf(f), tot=(f.match(/[A-Z][a-z]?\d*/g)||[]).reduce((s,x)=>s+(+(x.match(/\d+/)||[1])[0]),0);
    const steps=[ch(`Uit welke atoomsoorten bestaat het ${n}?`,shuffle([at.map(a=>EL[a].n).join(' en '),...[['zwavel en zuurstof'],['stikstof en zuurstof'],['koolstof en zuurstof'],['fosfor en zuurstof'],['stikstof en waterstof'],['zuurstof en waterstof']].map(x=>x[0]).filter(x=>x!==at.map(a=>EL[a].n).join(' en ')).slice(0,3)]),at.map(a=>EL[a].n).join(' en '),{wide:1,why:`${ionH(f,q)}: ${at.map(a=>EL[a].n).join(' en ')}.`})];
    steps.push(nf('Uit hoeveel atomen bestaat één ion?',[{id:'n',want:tot,tol:.1,w:'4em',aria:'aantal atomen',msg:x=>'Tel alle atomen: de kleine getallen (index) zeggen hoeveel er van een atoomsoort zijn.'}],{why:`${ionH(f,q)}: ${tot} atomen. Het hele deeltje heeft de lading ${qtxt(q)}.`}));
    return {key:'is'+f,label:`Het ${n}`,prompt:`<div class="ask">Een samengesteld ion</div><div class="big">${ionH(f,q)} <small style="font-size:1rem">${n}</small></div>`,steps,
      view:()=>({html:`<div class="tablewrap">${smallTable(['formule','naam'],SAMION.map(([F,Q,N])=>[F===f?`<b>${ionH(F,Q)}</b>`:ionH(F,Q),F===f?`<b>${N}</b>`:N]))}</div>`,cap:cap('Een samengesteld ion bestaat uit meer atoomsoorten.')})}; }
  const [F,M,qm,X,qx,nx,mn]=pick(INZ);
  const steps=[]; if(sup!=='none') steps.push(nf(`Hoeveel negatieve lading zit er in totaal in ${fmlH(F)}?`,[{id:'t',pre:'totale negatieve lading',want:nx*Math.abs(qx),tol:.1,w:'4em',unit:'−',aria:'totale negatieve lading'}],{hint:`${ionH(X,qx)}: ${nx} keer ${qtxt(qx)}.`,why:`${nx} × ${Math.abs(qx)} = ${nx*Math.abs(qx)} negatieve lading.`}));
  const nm=(F.match(new RegExp('^'+M+'(\\d*)'))[1]||'1')*1;
  steps.push(ch(`Wat is de lading van het ${mn}ion?`,['1+','2+','3+','4+'].map(o=>({v:o,h:o.replace(/^1/,'')})),qm+'+',{hint:`Een zout is neutraal: de totale positieve lading = de totale negatieve lading.${nm>1?` Let op: er zijn ${nm} ${mn}ionen.`:''}`,why:`${nx} × ${qtxt(qx)} = ${nx*Math.abs(qx)}−${nm>1?`, verdeeld over ${nm} ${mn}ionen`:''}: ${ionH(M,qm)}.`}));
  return {key:'ii'+F,label:`De lading in ${F}`,prompt:`<div class="ask">${fmlH(F)} bestaat uit ionen. Je kent het ${mn}ion misschien niet.</div><div class="big">${fmlH(F)}</div>`,steps,
    view:Q=>({html:`<div class="bigformula"><div>(${M}<sup>?</sup>)${nm>1?`<sub>${nm}</sub>`:''}(${ionH(X,qx)})${nx>1?`<sub>${nx}</sub>`:''}</div>${Q.done?`<div>(${ionH(M,qm)})${nm>1?`<sub>${nm}</sub>`:''}(${ionH(X,qx)})${nx>1?`<sub>${nx}</sub>`:''}</div>`:''}</div>`,cap:cap('Totale positieve lading = totale negatieve lading.')})}; };
function ionView(I,done){ if(!I.sam&&EL[I.f]) return {html:'<div class="svgwrap wa"></div>',cap:cap(done?`${ionH(I.f,I.q)}: ${I.n}`:'Een ion is een geladen deeltje.'),after:el=>animate(el.querySelector('.wa'),2200,t=>ionFormSVG(I.f,I.q,done?1:t*.84))};
  return {html:`<div class="tablewrap">${smallTable(['formule','naam'],SAMION.map(([F,Q,N])=>[ionH(F,Q),done||F!==I.f?N:'?']))}</div>`,cap:cap('Samengestelde ionen: leer ze uit je hoofd.')}; }

/* ---------- 5. METAAL, MOLECULAIRE STOF OF ZOUT? ---------- */
const SOORT=[['Fe','metaal','ijzer'],['Cu','metaal','koper'],['Pb','metaal','lood'],['Ca','metaal','calcium'],['Na','metaal','natrium'],['Al','metaal','aluminium'],['Zn','metaal','zink'],['Hg','metaal','kwik'],['Ag','metaal','zilver'],
 ['CO2','moleculaire stof','koolstofdioxide'],['H2O','moleculaire stof','water'],['PCl5','moleculaire stof','fosforpentachloride'],['CH4','moleculaire stof','methaan'],['N2','moleculaire stof','stikstof'],['O2','moleculaire stof','zuurstof'],['NH3','moleculaire stof','ammoniak'],['SO2','moleculaire stof','zwaveldioxide'],['C6H12O6','moleculaire stof','glucose'],['NO2','moleculaire stof','stikstofdioxide'],
 ['NaCl','zout','natriumchloride'],['CaCO3','zout','calciumcarbonaat'],['MgO','zout','magnesiumoxide'],['CdO','zout','cadmiumoxide'],['NH4Cl','zout','ammoniumchloride'],['CuSO4','zout','kopersulfaat'],['KNO3','zout','kaliumnitraat'],['Fe2O3','zout','ijzer(III)oxide'],['BaBr2','zout','bariumbromide'],['ZnS','zout','zinksulfide'],['Ca(NO3)2','zout','calciumnitraat']];
const soortOf=f=>{ const A=atomsOf(f); if(/^NH4/.test(f)) return 'zout'; const m=A.filter(isMetaal); return m.length===A.length?'metaal':m.length?'zout':'moleculaire stof'; };
const STAT_SZ=[['Zouten zijn bij kamertemperatuur vast, door de sterke ionbinding.',1],['Een moleculaire stof bestaat uit ionen.',0],['In een zout is de totale positieve lading gelijk aan de totale negatieve lading.',1],['NaCl is een molecuulformule.',0],['Elke verbinding tussen een metaal en een niet-metaal is een zout.',1],['Moleculaire stoffen bestaan uit moleculen; moleculen bestaan uit atomen.',1],['Ammoniumchloride (NH₄Cl) is een zout, ook al zit er geen metaal in.',1],['In een metaal zitten negatieve ionen.',0]];
const DEELKIES=[['metaal','Fe','metaalatomen (een metaalrooster)'],['zout','NaCl','positieve en negatieve ionen'],['moleculaire stof','H2O','moleculen']];
let vSoort=(f,soort,done)=>{ const d=soort==='metaal'?{rooster:'metaal',a:atomsOf(f)[0]}:soort==='zout'?{rooster:'zout',a:atomsOf(f).find(isMetaal)||'Na',b:atomsOf(f).filter(x=>!isMetaal(x)).pop()||'Cl'}:{mols:[[MOLS[f]?f:'CO2',9]]};
  return {html:`<div class="svgwrap pswrap">${psSVG({mode:'binas',mark:atomsOf(f.replace('NH4','')),dim:true})}</div>${done?`<div class="svgwrap jarsmall">${jarSVG2(d,{lab:soort==='zout'?'ionen':soort==='metaal'?'metaalatomen':'moleculen'})}</div>`:''}`,cap:cap(done?`${fmlH(f)}: ${soort}`:'Geel + blauw: zout. Alleen geel: moleculaire stof. Alleen blauw: metaal.')}; };
GEN.sz=(sup,niv)=>{ const v=pick(['kleur','kleur','rows','rows','welk','deel','wo']);
  if(v==='kleur'){ const [f,soort,n]=pick(SOORT), A=atomsOf(f);
    const steps=[]; if(sup!=='none') steps.push(rw('Kleur de atoomsoorten: metaal (blauw) of niet-metaal (geel)?',A.map(a=>({l:`${a} <small>(${EL[a].n})</small>`,right:isMetaal(a)?'metaal (blauw)':'niet-metaal (geel)'})),['metaal (blauw)','niet-metaal (geel)'],{hint:'Zoek elke atoomsoort op in het periodiek systeem (Binas).',why:A.map(a=>`${a}: ${isMetaal(a)?'blauw':'geel'}`).join(' · ')}));
    steps.push(ch('Wat voor stof is het?',['metaal','moleculaire stof','zout'],soort,{hint:'Geel + blauw: zout. Alleen geel: moleculaire stof. Alleen blauw: metaal. Let op: ammonium (NH₄⁺) gedraagt zich als een metaalion.',why:`${fmlH(f)} (${n}): ${soort==='zout'?/^NH4/.test(f)?'ammonium + niet-metaal: een zout':'metaal + niet-metaal: een zout':soort==='metaal'?'alleen een metaal':'alleen niet-metalen: een moleculaire stof'}.`}));
    return {key:'zk'+f,label:`${f}: metaal, moleculair of zout?`,prompt:`<div class="ask">Is dit een metaal, een moleculaire stof of een zout?</div><div class="big">${fmlH(f)}</div>`,steps,view:Q=>vSoort(f,soort,Q.done)}; }
  if(v==='rows'){ const by=k=>shuffle(SOORT.filter(s=>s[1]===k)); const R=shuffle([by('metaal')[0],by('moleculaire stof')[0],by('zout')[0],pick(SOORT)].filter((x,i,a)=>a.indexOf(x)===i));
    return {key:'zr'+R.map(r=>r[0]).join(),label:'Metaal, moleculaire stof of zout?',prompt:`<div class="ask">Wat voor stof is het?</div>`,
      steps:[rw('Kies bij elke stof',R.map(r=>({l:fmlH(r[0]),right:r[1]})),['metaal','moleculaire stof','zout'],{hint:'Kijk naar de atoomsoorten: geel + blauw = zout, alleen geel = moleculaire stof, alleen blauw = metaal.',why:R.map(r=>`${fmlH(r[0])}: ${r[1]}`).join(' · ')})],
      view:Q=>vPS({mode:'binas',mark:Q.done?[...new Set(R.flatMap(r=>atomsOf(r[0])))]:[]},cap('Blauw: metalen. Geel: niet-metalen.'))}; }
  if(v==='welk'){ const want=pick(['zout','moleculaire stof','metaal']); const good=pick(SOORT.filter(s=>s[1]===want)), bad=shuffle(SOORT.filter(s=>s[1]!==want)).slice(0,3), O=shuffle([good,...bad]);
    return {key:'zw'+good[0]+want,label:`Welke stof is een ${want}?`,prompt:`<div class="ask">Welke stof is een ${want}?</div>`,
      steps:[ch('Kies de stof',O.map(o=>({v:o[0],h:fmlH(o[0])})),good[0],{why:`${fmlH(good[0])} is een ${want}. ${O.filter(o=>o!==good).map(o=>`${fmlH(o[0])}: ${o[1]}`).join(', ')}.`,wrong:x=>{ const o=SOORT.find(s=>s[0]===x); return `${fmlH(x)} is een ${o[1]}.`; }})],
      view:Q=>vPS({mode:'binas',mark:Q.done?atomsOf(good[0]):[]},cap('Kleur de atomen: geel en blauw?'))}; }
  if(v==='deel'){ const [soort,f,d]=pick(DEELKIES), dd=soort==='metaal'?{rooster:'metaal',a:'Fe'}:soort==='zout'?{rooster:'zout',a:'Na',b:'Cl'}:{mols:[['H2O',10]]};
    return {key:'zd'+soort,label:`Deeltjes in een ${soort}`,prompt:`<div class="ask">Welke stof hoort bij deze deeltjes?</div>`,
      steps:[ch('Kies',['metaal','moleculaire stof','zout'],soort,{hint:'+ en − deeltjes om en om: ionen. Losse groepjes atomen: moleculen. Positieve deeltjes met losse elektronen ertussen: een metaal.',why:`Een ${soort} bestaat uit ${d}.`})],
      view:Q=>vSVG(jarSVG2(dd),cap(Q.done?`${fmlH(f)}: ${d}`:'Kijk naar de deeltjes en de ladingen.'))}; }
  const R=shuffle(STAT_SZ).slice(0,3);
  return {key:'zo'+R.map(r=>r[0].slice(0,10)).join(),label:'Zouten en moleculaire stoffen',prompt:`<div class="ask">Waar of niet waar?</div>`,
    steps:[rw('Kies bij elke bewering',R.map(r=>({l:r[0],right:r[1]?'waar':'niet waar'})),['waar','niet waar'],{hint:'Zout = ionen (verhoudingsformule). Moleculaire stof = moleculen (molecuulformule, telwoorden).',why:R.map(r=>`${r[0]} → ${r[1]?'waar':'niet waar'}`).join('<br>')})],
    view:()=>({html:`<div class="duo2"><div class="svgwrap">${jarSVG2({rooster:'zout',a:'Na',b:'Cl'},{lab:'zout: ionen'})}</div><div class="svgwrap">${jarSVG2({mols:[['CO2',9]]},{lab:'moleculaire stof'})}</div></div>`,cap:cap('Links ionen, rechts moleculen.')})}; };

/* ---------- VRIJ PROBEREN ---------- */
let dlSt={stof:'H2O',sym:'Na',p:3,n:4,e:3,ion:'Na',ie:0,f:'NaCl',psm:'binas'};
function labStof(ui){ ui.innerHTML=`<label class="partsel"><span class="small">Kies een stof</span><select id="dsel">${STOFFEN.map(s=>`<option value="${esc(s.f)}" ${s.f===dlSt.stof?'selected':''}>${esc(s.n)}</option>`).join('')}</select></label><div class="fb good" id="dfb"></div>`;
  const upd=()=>{ dlSt.stof=$('#dsel').value; const st=STOFFEN.find(s=>s.f===dlSt.stof);
    $('#dfb').innerHTML=`<b>${esc(st.n)}</b>${st.k!=='mengsel'?` (${fmlH(st.f)})`:''}: ${st.k==='mengsel'?'een mengsel van meer stoffen. Je kunt het scheiden.':st.k==='element'?`een element (${st.s}): één atoomsoort, niet ontleedbaar.`:`een verbinding: ${st.s}. Je kunt het ontleden.`}`;
    showView(vStof(st,cap(st.n))); };
  $('#dsel').onchange=upd; upd(); }
function labPS(ui){ ui.innerHTML=`<div>${segHTML('psm',[['binas','metalen en niet-metalen'],['twee','twee-atomig'],['groep','edelgassen en halogenen'],['ion','lading van ionen']],dlSt.psm)}</div><div class="fb good" id="pfb">Klik op een element in het periodiek systeem.</div>`;
  const info=s=>{ const E=EL[s], two=TWEE.find(t=>t[0]===s), ions=IONEN.filter(i=>i[0]===s);
    $('#pfb').innerHTML=`<b>${E.n} (${s})</b>: atoomnummer ${E.z}, atoommassa ${E.m} u, groep ${E.g}, periode ${E.p}. ${isMetaal(s)?'Een metaal.':'Een niet-metaal.'}${EDEL.includes(s)?' Een edelgas: reageert vrijwel niet.':''}${HALO.includes(s)?' Een halogeen.':''}${two?` Komt voor als ${fmlH(two[0]+'2')}(${two[2]}).`:''}${ions.length?` Ion: ${ions.map(i=>`${ionH(i[0],i[1])} (${i[2]})`).join(', ')}.`:''}`; dlSt.sym=s; draw(); };
  const draw=()=>{ const m=dlSt.psm, o=m==='twee'?{mode:'binas',mark:TWEE.map(t=>t[0]),dim:true}:m==='groep'?{mode:'binas',groups:[[17,'halogenen'],[18,'edelgassen']]}:m==='ion'?{mode:'binas',groups:[[1,'+'],[2,'2+'],[13,'3+ (Al)'],[16,'2−'],[17,'−']]}:{mode:'binas'};
    if(dlSt.sym&&m==='binas') o.mark=[dlSt.sym];
    showView({html:`<div class="svgwrap pswrap pick">${psSVG(o)}</div>`,cap:cap(m==='twee'?'H₂, N₂, O₂, F₂, Cl₂, Br₂ en I₂':m==='groep'?'Groep 17: halogenen. Groep 18: edelgassen.':m==='ion'?'Metaalionen zijn positief, niet-metaalionen negatief.':'Klik op een element.'),after:el=>el.querySelectorAll('[data-sym]').forEach(g=>{ g.style.cursor='pointer'; g.onclick=()=>info(g.dataset.sym); })}); };
  wireSeg('psm',k=>{ dlSt.psm=k; draw(); }); info(dlSt.sym); }
function labAtoom(ui){ const row=(k,t)=>`<div class="frow"><span class="fname">${t}</span><div class="opts"><button class="opt" type="button" data-d="${k}" data-s="-1" aria-label="${t} eraf">−</button><b id="c${k}" style="min-width:2.2em;text-align:center">0</b><button class="opt" type="button" data-d="${k}" data-s="1" aria-label="${t} erbij">+</button></div></div>`;
  ui.innerHTML=`<div class="forms">${row('p','protonen')}${row('n','neutronen')}${row('e','elektronen')}</div><div class="fb good" id="afb"></div>`;
  const upd=()=>{ const {p,n,e}=dlSt, E=ELEM.find(x=>x[0]===p), q=p-e; ['p','n','e'].forEach(k=>$('#c'+k).textContent=dlSt[k]);
    const name=E?`${E[2]} (${E[1]})`:'?';
    $('#afb').innerHTML=p<1?'Zonder protonen is er geen atoom.':`${q===0?'Een <b>atoom</b>':'Een <b>ion</b>'} ${name}: atoomnummer ${p}, massagetal ${p+n}, massa ongeveer ${p+n} u, lading ${q===0?'0 (neutraal)':qtxt(q)}${q&&E?` → ${ionH(E[1],q)}`:''}.`;
    showView(vSVG(atomSVG({p:Math.max(p,0),n,e,sym:E?E[1]:''}),cap(p<1?'':q===0?'Evenveel protonen als elektronen: neutraal.':q>0?'Minder elektronen dan protonen: een positief ion.':'Meer elektronen dan protonen: een negatief ion.','blauw = proton · groen = neutron · rood = elektron'))); };
  ui.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{ const k=b.dataset.d; dlSt[k]=Math.max(k==='p'?1:0,Math.min(k==='n'?24:20+(k==='e'?2:0),dlSt[k]+ +b.dataset.s)); upd(); }); upd(); }
function labIon(ui){ ui.innerHTML=`<label class="partsel"><span class="small">Kies een atoom</span><select id="isel">${VORM.map(s=>`<option value="${s}" ${s===dlSt.ion?'selected':''}>${EL[s].n} (${s})</option>`).join('')}</select></label>
   <div class="actions"><button class="btn sec" id="iaf" type="button">Elektron afstaan</button><button class="btn sec" id="iop" type="button">Elektron opnemen</button><button class="link" id="ire" type="button">Opnieuw</button></div><div class="fb good" id="ifb"></div>
   <h3 style="margin:6px 0 0">Een zout maken</h3><label class="partsel"><span class="small">Metaal en niet-metaal</span><select id="zsel">${[['Na','Cl'],['K','F'],['Mg','O'],['Ca','S'],['Li','Br'],['Ba','O']].map(([a,b])=>`<option value="${a},${b}">${EL[a].n} + ${EL[b].n}</option>`).join('')}</select></label><button class="btn sec" id="zgo" type="button">Laat zien</button>`;
  const upd=()=>{ const s=dlSt.ion, E=EL[s], q=-dlSt.ie, nat=GROEPLAD[E.g], known=IONEN.find(i=>i[0]===s&&i[1]===q);
    $('#ifb').innerHTML=q===0?`Een ${E.n}atoom: ${E.z} protonen en ${E.z} elektronen. Neutraal.`:`${E.z} protonen en ${E.z-q} elektronen: ${ionH(s,q)}${known?` (${known[2]})`:''}. ${q===nat?'<b>Dit ion komt echt voor.</b>':Math.sign(q)!==Math.sign(nat)?`Een ${isMetaal(s)?'metaal staat elektronen af':'niet-metaal neemt elektronen op'}.`:`In het echt vormt ${E.n} ${ionH(s,nat)}.`}`;
    showView(vSVG(`<svg viewBox="0 0 300 240">${bookAtom(150,115,E.z,E.z-q,{label:q?ionTxt(s,q):E.n+'atoom'})}</svg>`,cap('De kern verandert niet. Alleen het aantal elektronen.'))); };
  $('#isel').onchange=e=>{ dlSt.ion=e.target.value; dlSt.ie=0; upd(); }; $('#iaf').onclick=()=>{ dlSt.ie=Math.max(-3,dlSt.ie-1); upd(); }; $('#iop').onclick=()=>{ dlSt.ie=Math.min(3,dlSt.ie+1); upd(); }; $('#ire').onclick=()=>{ dlSt.ie=0; upd(); };
  $('#zgo').onclick=()=>{ const [a,b]=$('#zsel').value.split(','); showView({html:'<div class="svgwrap wa"></div>',cap:cap(`${EL[a].n} geeft elektronen aan ${EL[b].n}. De ionen ${ionH(a,GROEPLAD[EL[a].g])} en ${ionH(b,GROEPLAD[EL[b].g])} trekken elkaar aan: een zout.`),after:el=>animate(el.querySelector('.wa'),3000,t=>transferSVG(a,b,t))}); $('#ifb').innerHTML=`Zo ontstaat een zout. Formules van zouten oefen je bij Formules en namen.`; };
  upd(); }
function labSoort(ui){ ui.innerHTML=`<label class="nf"><span>Typ een formule</span><input class="nin" id="sf" value="${esc(dlSt.f)}" style="width:8em" aria-label="formule" autocomplete="off" spellcheck="false"></label>
   <div class="opts" id="sfq">${['NaCl','CO2','Fe','NH4Cl','CaCO3','PCl5','Cu','H2O'].map(f=>`<button class="opt" type="button" data-f="${f}"><span>${fmlH(f)}</span></button>`).join('')}</div><div class="fb good" id="sfb"></div>`;
  const upd=()=>{ const f=$('#sf').value.trim().replace(/\s/g,''); dlSt.f=f; const A=atomsOf(f), bad=A.filter(a=>!EL[a]);
    if(!A.length||bad.length){ $('#sfb').className='fb bad'; $('#sfb').innerHTML=bad.length?`Onbekend symbool: ${bad.join(', ')}. Let op hoofdletters: Co is kobalt, CO is koolstofmono-oxide.`:'Typ een formule, bijvoorbeeld CaCl2.'; return; }
    const s=soortOf(f); $('#sfb').className='fb good';
    $('#sfb').innerHTML=`${fmlH(f)}: ${A.map(a=>`${a} ${isMetaal(a)?'(metaal, blauw)':'(niet-metaal, geel)'}`).join(', ')}. Dus een <b>${s}</b>${s==='zout'?/^NH4/.test(f)?': ammonium + niet-metaal, opgebouwd uit ionen.':': opgebouwd uit ionen.':s==='metaal'?(A.length>1?': een mengsel van metalen (legering).':'.'):': opgebouwd uit moleculen.'}`;
    showView(vSoort(f,s,true)); };
  $('#sf').oninput=upd; ui.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{ $('#sf').value=b.dataset.f; upd(); }); upd(); }
Object.assign(LABFN,{sv:[labStof,'Kies een stof: bekijk de deeltjes en waar de stof in het schema hoort.'],ps:[labPS,'Klik op een element. Kies bovenaan wat je wilt zien.'],at:[labAtoom,'Bouw een atoom: voeg protonen, neutronen en elektronen toe.'],io:[labIon,'Laat een atoom elektronen afstaan of opnemen. Of maak een zout.'],sz:[labSoort,'Typ een formule: is het een metaal, een moleculaire stof of een zout?']});

/* ---------- SAMENVATTING ---------- */
Object.assign(SAMV,{
 sv:()=>`<p>Een <b>zuivere stof</b> bestaat uit één soort moleculen. Een <b>mengsel</b> bestaat uit meer stoffen; die kun je <b>scheiden</b>. De moleculen blijven dan heel.</p><p>Een <b>verbinding</b> bestaat uit twee of meer atoomsoorten en kun je <b>ontleden</b> (bijvoorbeeld met warmte): er ontstaan nieuwe stoffen. Een <b>element</b> bestaat uit één atoomsoort en kun je niet ontleden.</p><p>Aan de formule zie je het: CO₂ heeft twee atoomsoorten (verbinding), O₂ één (element).</p>`,
 ps:()=>`<p>In het <b>periodiek systeem</b> staan de elementen op atoomnummer. Een rij heet een <b>periode</b>, een kolom een <b>groep</b>. Elementen in dezelfde groep lijken op elkaar.</p><p><b>Metalen</b> glimmen (gepolijst), zijn buigbaar en geleiden warmte en elektriciteit goed. <b>Niet-metalen</b> zijn dof, breekbaar en geleiden slecht. De metalen in groep 1 en 2 reageren heftig.</p><p>Groep 18: <b>edelgassen</b>, reageren vrijwel niet. Groep 17: <b>halogenen</b>, gaan gemakkelijk een verbinding aan met een metaal (dan ontstaat een zout).</p><p>Zeven twee-atomige elementen: H₂(g), N₂(g), O₂(g), F₂(g), Cl₂(g), Br₂(l) en I₂(s).</p>`,
 at:()=>`<p>Een atoom bestaat uit een <b>kern</b> met protonen en neutronen, en een <b>elektronenwolk</b> met elektronen. Daartussen is lege ruimte.</p><div class="tbl">${smallTable(['deeltje','lading','massa','plaats'],DEELTAB)}</div><p><b>Atoomnummer</b> = aantal protonen (= aantal elektronen in een atoom). <b>Massagetal</b> = protonen + neutronen (geen eenheid). Een atoom is elektrisch neutraal.</p><p>De massa van een atoom druk je uit in <b>u</b>: 1 u = 1,66 · 10⁻²⁷ kg. De atoommassa (in u) staat in Binas.</p>`,
 io:()=>`<p>Een <b>ion</b> is een geladen deeltje. Een metaalatoom staat elektronen af: een <b>positief ion</b> (natriumion Na⁺). Een niet-metaalatoom neemt elektronen op: een <b>negatief ion</b>, met de uitgang -ide (chloride-ion Cl⁻, oxide-ion O²⁻, sulfide-ion S²⁻).</p><div class="tbl">${smallTable(['ion','naam'],IONEN.map(([f,q,n])=>[ionH(f,q),n]))}</div><p>IJzer kan 2+ en 3+ zijn: ijzer(II)-ion en ijzer(III)-ion. Het Romeinse cijfer geeft de lading.</p><div class="tbl">${smallTable(['samengesteld ion','naam'],SAMION.map(([f,q,n])=>[ionH(f,q),n]))}</div>`,
 sz:()=>`<p><b>Metaal</b>: alleen metaalatomen. <b>Moleculaire stof</b>: alleen niet-metalen, opgebouwd uit moleculen (molecuulformule). <b>Zout</b> (ionaire verbinding): metaal + niet-metaal, opgebouwd uit positieve en negatieve ionen (verhoudingsformule). Ook ammoniumzouten (NH₄⁺) zijn zouten.</p><p>Namen en formules opstellen oefen je bij Formules en namen.</p><p>Kleur de atomen in het periodiek systeem: geel + blauw = zout, alleen geel = moleculaire stof, alleen blauw = metaal.</p><p>De <b>ionbinding</b> is sterk: zouten zijn bij kamertemperatuur vast. In een zout is de totale positieve lading gelijk aan de totale negatieve lading.</p>`,
});

/* ---------- UITLEG STAP VOOR STAP ---------- */
const _bwDeel=buildWalks;
buildWalks=function(){ const W=_bwDeel(); const st=f=>STOFFEN.find(s=>s.f===f); return Object.assign(W,{
 sv:[
  {uid:'sv-groepen',h:'Twee groepen stoffen',p:'Je kunt alle stoffen in twee groepen verdelen: <b>mengsels</b> en <b>zuivere stoffen</b>. Een mengsel bestaat uit twee of meer stoffen. Een zuivere stof bestaat uit één soort stof.',c:'stoffen → mengsels en zuivere stoffen',v:()=>vSVG(schemaSVG(['stof','mengsel','zuiver']),cap('Het schema van stoffen'))},
  {uid:'sv-scheiden',h:'Een mengsel scheiden',p:'Een mengsel kun je <b>scheiden</b>, bijvoorbeeld door te filtreren of te destilleren. De moleculen blijven daarbij heel: er ontstaan geen nieuwe stoffen.',c:'mengsel → scheiden → zuivere stoffen',v:()=>vStof(st('lucht'),cap('Lucht: een mengsel van stikstof, zuurstof en een beetje koolstofdioxide.'))},
  {uid:'sv-verbinding',h:'Verbindingen',p:'Zuivere stoffen zijn er weer in twee soorten. Een <b>verbinding</b> bestaat uit minstens twee atoomsoorten, zoals CH₄ en CO₂. Een verbinding kun je <b>ontleden</b>: er ontstaan nieuwe stoffen.',clr:1,c:'verbinding: minstens 2 atoomsoorten → ontleedbaar',v:()=>vStof(st('CO2'),cap('Koolstofdioxide: koolstof en zuurstof.'))},
  {uid:'sv-element',h:'Elementen',p:'Een <b>element</b> bestaat uit één atoomsoort, zoals O₂, C en H₂. Een element kun je niet ontleden. O₂ heeft twee atomen, maar maar één atoomsoort!',c:'element: 1 atoomsoort → niet ontleedbaar',v:()=>vStof(st('O2'),cap('Zuurstof: één atoomsoort.'))},
  {uid:'sv-symbolen',h:'Atoomsoorten en symbolen',p:'Elke atoomsoort heeft een <b>symbool</b>: C voor koolstof (carbon), O voor zuurstof (oxygen), H voor waterstof (hydrogen). De eerste letter is altijd een hoofdletter, een tweede letter is klein.',clr:1,c:'C = koolstof · O = zuurstof · H = waterstof',v:()=>vPS({mode:'binas',mark:['C','O','H']},cap('Hydrogen → waterstof · Carbon → koolstof · Oxygen → zuurstof'))},
  {uid:'sv-verder',h:'Hoe verder?',p:'Elementen verdeel je in <b>metalen</b> en <b>niet-metalen</b>. Verbindingen verdeel je in <b>moleculaire stoffen</b> en <b>zouten</b>. Daarover gaat de rest van dit lab.',c:'elementen → metalen, niet-metalen · verbindingen → moleculaire stoffen, zouten',v:()=>vSVG(schemaSVG(['verbinding','element','moleculair','zout','metaal','nietmetaal']),cap('Het hele schema'))}],
 ps:[
  {uid:'ps-systeem',h:'Het periodiek systeem',p:'Alle stoffen zijn opgebouwd uit iets meer dan honderd elementen. Ze staan in het <b>periodiek systeem</b>, op volgorde van atoomnummer: waterstof 1, helium 2 …',c:'gerangschikt op atoomnummer',v:()=>vPS({mode:'binas',mark:['H','He']},cap('Het periodiek systeem zoals in Binas'))},
  {uid:'ps-groepen',h:'Groepen en perioden',p:'Een kolom heet een <b>groep</b> (1 tot en met 18), een rij een <b>periode</b> (1 tot en met 7). Koolstof staat in groep 14 en periode 2. Elementen in dezelfde groep hebben overeenkomstige eigenschappen.',c:'C: groep 14, periode 2',v:()=>vPS({mode:'binas',mark:['C']},cap('Groep = kolom · periode = rij'))},
  {uid:'ps-metalen',h:'Metalen en niet-metalen',p:'In Binas zijn de metalen blauw en de niet-metalen geel. Let op: waterstof is een niet-metaal, ook al staat het links.',c:'blauw = metaal · geel = niet-metaal',v:()=>vPS({mode:'binas'},cap('Blauw: metalen. Geel: niet-metalen.'))},
  {uid:'ps-eigenschappen-metaal',h:'Eigenschappen van metalen',p:'Metalen glimmen als je ze oppoetst, ze zijn buigbaar en ze geleiden warmte en elektriciteit goed. Daarom maak je stroomdraden van koper.',c:'metaal: glimt, buigbaar, geleidt goed',v:()=>({html:`<div class="cards">${typeof stofCard==='function'&&SF('koper')?stofCard(SF('koper'),{big:true,props:['kleur','stroom']}):''}</div>`,cap:cap('Koper geleidt stroom goed.')})},
  {uid:'ps-eigenschappen-niet-metaal',h:'Eigenschappen van niet-metalen',p:'Niet-metalen zijn (in vaste toestand) dof en breekbaar en ze geleiden warmte en elektriciteit slecht. Denk aan zwavel: een geel poeder.',c:'niet-metaal: dof, breekbaar, geleidt slecht',v:()=>({html:`<div class="cards">${typeof stofCard==='function'&&SF('zwavel')?stofCard(SF('zwavel'),{big:true,props:['kleur','stroom']}):''}</div>`,cap:cap('Zwavel geleidt geen stroom.')})},
  {uid:'ps-edelgassen',h:'Edelgassen en halogenen',p:'Groep 18 zijn de <b>edelgassen</b>: ze reageren vrijwel niet. Groep 17 zijn de <b>halogenen</b>: ze gaan gemakkelijk een verbinding aan met een metaal. Dan ontstaat een zout. De metalen in groep 1 reageren juist heel heftig, die in groep 2 meestal wat minder.',clr:1,c:'groep 18: edelgassen · groep 17: halogenen',v:()=>vPS({mode:'binas',groups:[[17,'halogenen'],[18,'edelgassen']]},cap('Groep 17 en 18'))},
  {uid:'ps-tweeatomig',h:'Zeven twee-atomige elementen',p:'Zeven elementen bestaan normaal uit moleculen van twee atomen. Leer ze uit je hoofd, met hun toestand bij kamertemperatuur.',c:['H₂(g) · N₂(g) · O₂(g) · F₂(g)','Cl₂(g) · Br₂(l) · I₂(s)'],v:()=>vPS({mode:'binas',mark:TWEE.map(t=>t[0]),dim:true},cap('Broom is vloeibaar, jood is vast.'))}],
 at:[
  {uid:'at-kern',h:'De kern',p:'In het midden van een atoom zit de <b>kern</b>. Daarin zitten <b>protonen</b> (positief, 1+) en meestal ook <b>neutronen</b> (neutraal). Het aantal protonen heet het <b>atoomnummer</b>.',c:'kern: protonen (1+) en neutronen (0)',v:()=>vSVG(atomSVG({p:2,n:2,e:0,sym:'He'}),cap('De kern van helium: 2 protonen en 2 neutronen.'))},
  {uid:'at-wolk',h:'De elektronenwolk',p:'Om de kern bewegen de <b>elektronen</b> (negatief, 1−) in een elektronenwolk. Een atoom heeft evenveel elektronen als protonen: het is <b>elektrisch neutraal</b>.',c:'elektronen (1−) · evenveel als protonen → neutraal',v:()=>vSVG(atomSVG({p:2,n:2,e:2,sym:'He'}),cap('Helium: 2+ en 2− → lading 0.'))},
  {uid:'at-leeg',h:'Veel lege ruimte',p:'Een atoom is ongeveer 100 000 keer zo groot als zijn kern. Tussen de kern en de elektronen zit niets: lege ruimte.',c:'atoom ≈ 100 000 × de kern',v:()=>vSVG(atomSVG({p:3,n:4,e:3,sym:'Li'}),cap('(In het echt is de kern nog veel kleiner.)'))},
  {uid:'at-massa',h:'De massa van een atoom',p:'Een atoom is zo licht dat je een speciale eenheid gebruikt: de atomaire massa-eenheid <b>u</b> (1 u = 1,66 · 10⁻²⁷ kg). Een proton en een neutron wegen elk ongeveer 1 u. Een elektron is zo licht dat je het niet meetelt.',clr:1,c:['proton 1 u · neutron 1 u · elektron ≈ 0 u'],v:()=>({html:`<div class="tablewrap">${smallTable(['deeltje','lading','massa','plaats'],DEELTAB)}</div>`,cap:cap('Lading en massa van de deeltjes')})},
  {uid:'at-massagetal',h:'Het massagetal',p:'Het <b>massagetal</b> is het aantal protonen plus neutronen. Lithium heeft 3 protonen en 4 neutronen: massagetal 7, massa 7 u.',c:'massagetal = protonen + neutronen = 3 + 4 = 7',v:()=>vSVG(atomSVG({p:3,n:4,e:3,sym:'Li'}),cap('Lithium: 3 p⁺, 4 n, 3 e⁻'))},
  {uid:'at-neutronen',h:'Neutronen uitrekenen',p:'Mangaan heeft atoomnummer 25 en massagetal 55. Dan zijn er 25 protonen, 55 − 25 = 30 neutronen en 25 elektronen.',clr:1,c:['Mn: atoomnummer 25 → 25 p⁺ en 25 e⁻','neutronen = 55 − 25 = 30'],v:()=>vPS({mode:'binas',mark:['Mn']},cap('Zoek het atoomnummer op in Binas.'))},
  {uid:'at-atoommassa',h:'Massagetal en atoommassa',p:'Let op het verschil. Het massagetal is een aantal deeltjes en heeft geen eenheid. De atoommassa is een massa in u. In Binas staat de gemiddelde atoommassa, bijvoorbeeld 54,9 u voor mangaan.',c:'massagetal: geen eenheid · atoommassa: in u',v:()=>vPS({mode:'binas',mark:['Mn']},cap('Mangaan: atoommassa 54,9 u'))}],
 io:[
  {uid:'io-elektronen',h:'Elektronen verplaatsen',p:'Bij een reactie verandert de kern van een atoom niet. Alleen de elektronen aan de buitenkant kunnen weggaan of erbij komen. Dan is het atoom niet meer neutraal: het is een <b>ion</b> geworden.',c:'ion = geladen deeltje',v:()=>({html:'<div class="svgwrap wa"></div>',cap:cap('Natrium staat één elektron af.'),after:el=>animate(el.querySelector('.wa'),2600,t=>ionFormSVG('Na',1,t))})},
  {uid:'io-positief',h:'Positieve ionen',p:'Een natriumatoom heeft 11 protonen en 11 elektronen. Het staat één elektron af. Dan heeft het 11 protonen en 10 elektronen: lading 1+. Je schrijft Na⁺, het natriumion. Metaalionen zijn altijd positief.',c:'Na → Na⁺ + e⁻ (11+ en 10−)',v:()=>vSVG(`<svg viewBox="0 0 300 240">${bookAtom(150,115,11,10,{label:'Na⁺'})}</svg>`,cap('11 protonen en 10 elektronen.'))},
  {uid:'io-negatief',h:'Negatieve ionen',p:'Een chlooratoom neemt één elektron op: 17 protonen en 18 elektronen, lading 1−. Dat is het <b>chloride-ion</b> Cl⁻. Negatieve ionen van één atoomsoort krijgen de uitgang <b>-ide</b>: oxide-ion O²⁻, sulfide-ion S²⁻.',c:'Cl + e⁻ → Cl⁻ (chloride-ion)',v:()=>({html:'<div class="svgwrap wa"></div>',cap:cap('Chloor neemt één elektron op.'),after:el=>animate(el.querySelector('.wa'),2600,t=>ionFormSVG('Cl',-1,t))})},
  {uid:'io-groep',h:'De lading uit het periodiek systeem',p:'De lading kun je vaak afleiden uit de groep. Groep 1: +, groep 2: 2+, aluminium: 3+. Groep 16: 2−, groep 17: −. Groep 18 vormt geen ionen.',clr:1,c:'groep 1: + · groep 2: 2+ · Al: 3+ · groep 16: 2− · groep 17: −',v:()=>vPS({mode:'binas',groups:[[1,'+'],[2,'2+'],[13,'3+ (Al)'],[16,'2−'],[17,'−']]},cap('Kijk naar de groep.'))},
  {uid:'io-romeins',h:'Romeinse cijfers',p:'Sommige metalen kunnen verschillende ionen vormen. IJzer kan Fe²⁺ en Fe³⁺ zijn. Dan geef je de lading aan met een <b>Romeins cijfer</b>: ijzer(II)-ion en ijzer(III)-ion.',c:'Fe²⁺ = ijzer(II)-ion · Fe³⁺ = ijzer(III)-ion',v:()=>({html:`<div class="tablewrap">${smallTable(['cijfer','Romeins'],[['1','I'],['2','II'],['3','III'],['4','IV'],['5','V'],['6','VI']])}</div>`,cap:cap('Romeinse cijfers')})},
  {uid:'io-samengesteld',h:'Samengestelde ionen',p:'Een ion kan ook uit meer atoomsoorten bestaan: een <b>samengesteld ion</b>. Het hele deeltje heeft dan de lading. Deze zes moet je kennen.',clr:1,c:'OH⁻ · NO₃⁻ · CO₃²⁻ · SO₄²⁻ · PO₄³⁻ · NH₄⁺',v:()=>({html:`<div class="tablewrap">${smallTable(['formule','naam'],SAMION.map(([f,q,n])=>[ionH(f,q),n]))}</div>`,cap:cap('Samengestelde ionen')})},
  {uid:'io-zout',h:'Een zout ontstaat',p:'Natrium en chloor reageren: het natriumatoom geeft een elektron aan het chlooratoom. Het Na⁺-ion en het Cl⁻-ion trekken elkaar sterk aan. Zo ontstaat natriumchloride: een <b>zout</b>.',clr:1,c:'Na⁺ + Cl⁻ → natriumchloride (keukenzout)',v:()=>({html:'<div class="svgwrap wa"></div>',cap:cap('Het elektron springt over.'),after:el=>animate(el.querySelector('.wa'),3200,t=>transferSVG('Na','Cl',t))})}],
 sz:[
  {uid:'sz-drie',h:'Drie soorten stoffen',p:'Bij zuivere stoffen onderscheid je drie soorten: <b>metalen</b>, <b>moleculaire stoffen</b> en <b>zouten</b>. Welke soort het is, zie je aan de atoomsoorten.',c:'metaal · moleculaire stof · zout',v:()=>vSVG(schemaSVG(['moleculair','zout','metaal']),cap('Drie soorten'))},
  {uid:'sz-kleuren',h:'De kleurmethode',p:'Zoek de atoomsoorten op in het periodiek systeem van Binas. Kleur ze: blauw voor een metaal, geel voor een niet-metaal.',c:'blauw = metaal · geel = niet-metaal',v:()=>vPS({mode:'binas',mark:['Na','Cl'],dim:true},cap('NaCl: natrium (blauw) en chloor (geel).'))},
  {uid:'sz-zout',h:'Geel + blauw: een zout',p:'Zie je geel én blauw, dan is het een <b>zout</b>: metaal + niet-metaal. Een zout bestaat uit positieve en negatieve ionen. Ook ammoniumzouten (NH₄Cl) zijn zouten.',clr:1,c:'geel + blauw → zout (ionen)',v:()=>vSoort('NaCl','zout',true)},
  {uid:'sz-moleculair',h:'Alleen geel: een moleculaire stof',p:'Zie je alleen geel, dan is het een <b>moleculaire stof</b>: alleen niet-metalen. De stof bestaat uit moleculen, en de moleculen uit atomen.',c:'alleen geel → moleculaire stof (moleculen)',v:()=>vSoort('CO2','moleculaire stof',true)},
  {uid:'sz-metaal',h:'Alleen blauw: een metaal',p:'Zie je alleen blauw, dan is het een <b>metaal</b>. In een metaal zitten metaalatomen dicht op elkaar, met elektronen die vrij kunnen bewegen. Daarom geleiden metalen stroom.',c:'alleen blauw → metaal',v:()=>vSoort('Fe','metaal',true)},
  {h:'Zouten zijn vast',p:'Positieve en negatieve ionen trekken elkaar sterk aan: de <b>ionbinding</b>. Daarom zijn alle zouten bij kamertemperatuur vast. In een zout is de totale positieve lading gelijk aan de totale negatieve lading.',clr:1,c:'ionbinding is sterk → zouten zijn vast',v:()=>vSVG(jarSVG2({rooster:'zout',a:'Na',b:'Cl'},{lab:'natriumchloride: Na⁺ en Cl⁻'}),cap('De ionen in een vast patroon.'))},
  {h:'En dan de formule',p:'Weet je wat voor stof het is, dan kun je de naam en de formule opschrijven. Bij een zout combineer je ionen tot een verhoudingsformule. Bij een moleculaire stof gebruik je telwoorden. Dat oefen je in het <b>Formules en namen</b>.',c:'zout → verhoudingsformule · moleculaire stof → molecuulformule',v:()=>vSVG(schemaSVG(['moleculair','zout']),cap('Volgende stap: het onderdeel Formules en namen.'))}],
}); };

/* ---------- startbeeld en links naar andere labs ---------- */
const _hvDeel=homeView;
homeView=function(){ if(APPCFG.home==='deeltjes') return vPS({mode:'binas'},cap('Alle stoffen zijn opgebouwd uit iets meer dan honderd atoomsoorten: het periodiek systeem.')); return _hvDeel(); };
