/* ============================================================
   DEELTJESLAB: 3D-deeltjes (three.js), schillen, delen of weggeven
   three.js komt op de site uit gedeeld/three (lokaal), in de losse versie van jsDelivr.
   Lukt het laden niet, dan blijft de gewone tekening staan.
   ============================================================ */
let THREE_P=null;
const loadThree=()=>THREE_P||(THREE_P=import(window.THREE_URL||'../gedeeld/three/three.module.min.js').catch(()=>null));
const HEX=c=>parseInt(String(c).replace('#',''),16);
function v3D(build,fallback,capt){ return {html:`<div class="v3d"><div class="v3dfb">${fallback}</div><span class="v3dtip" hidden>sleep om te draaien</span></div>`,cap:capt,after:el=>mount3D(el.querySelector('.v3d')||el,build)}; }
async function mount3D(box,build){ if(box){box._olBuild=build;if(document.querySelector('script[data-ruimte-app]'))return;} const T=await loadThree(); if(!T||!box||!box.isConnected) return;
  let R; try{ R=new T.WebGLRenderer({antialias:true,alpha:true}); }catch(e){ return; }
  const w=Math.max(240,box.clientWidth||300), h=Math.round(Math.min(380,Math.max(240,w*.78)));
  R.setPixelRatio(Math.min(2,window.devicePixelRatio||1)); R.setSize(w,h); R.domElement.setAttribute('aria-hidden','true');
  const scene=new T.Scene(), cam=new T.PerspectiveCamera(38,w/h,.1,300);
  scene.add(new T.AmbientLight(0xffffff,.75)); const dl=new T.DirectionalLight(0xffffff,1.25); dl.position.set(6,9,12); scene.add(dl); const dl2=new T.DirectionalLight(0xffffff,.35); dl2.position.set(-8,-4,-6); scene.add(dl2);
  const B=build(T); scene.add(B.g); cam.position.set(0,0,B.dist||16); cam.lookAt(0,0,0); B.g.rotation.x=B.rx??.35;
  box.classList.add('on'); box.appendChild(R.domElement); const tip=box.querySelector('.v3dtip'); if(tip) tip.hidden=false;
  let drag=null, idle=0; const cv=R.domElement;
  cv.addEventListener('pointerdown',e=>{ drag=[e.clientX,e.clientY]; cv.setPointerCapture(e.pointerId); if(tip) tip.hidden=true; });
  cv.addEventListener('pointermove',e=>{ if(!drag) return; B.g.rotation.y+=(e.clientX-drag[0])*.01; B.g.rotation.x=Math.max(-1.4,Math.min(1.4,B.g.rotation.x+(e.clientY-drag[1])*.01)); drag=[e.clientX,e.clientY]; idle=0; });
  const up=()=>{ drag=null; }; cv.addEventListener('pointerup',up); cv.addEventListener('pointercancel',up);
  const t0=window.OefenlabAnimatie.now(); let last=t0;
  const loop=now=>{ if(!box.isConnected){ R.dispose(); return; } const dt=Math.min(.05,(now-last)/1000); last=now; idle+=dt;
    if(B.tick&&!reduced) B.tick((now-t0)/1000,dt); if(!drag&&!reduced&&idle>.6&&B.spin!==0) B.g.rotation.y+=dt*(B.spin||.35);
    R.render(scene,cam); window.OefenlabAnimatie.frame(loop); };
  window.OefenlabAnimatie.frame(loop); }
/* bouwstenen */
const GEO={}; const sphereG=(T,r)=>GEO['s'+r]||(GEO['s'+r]=new T.SphereGeometry(r,24,16));
const ball3=(T,r,col,o={})=>new T.Mesh(sphereG(T,r),new T.MeshStandardMaterial({color:HEX(col),roughness:.42,metalness:o.metal?.35:.05,transparent:!!o.op,opacity:o.op||1}));
function stick(T,a,b,r=.11,col='#9aa3b2'){ const A=new T.Vector3(...a), Bv=new T.Vector3(...b), d=Bv.clone().sub(A), L=d.length();
  const m=new T.Mesh(new T.CylinderGeometry(r,r,L,12),new T.MeshStandardMaterial({color:HEX(col),roughness:.6})); m.position.copy(A.clone().add(Bv).multiplyScalar(.5)); m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()); return m; }
/* een atoom met kern en elektronen in ringen die ronddraaien */
function atom3D(p,n,e){ return T=>{ const g=new T.Group(), N=p+n, kind=[...Array(p).fill(0),...Array(n).fill(1)], rnd=SR(p*13+n);
  for(let i=kind.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [kind[i],kind[j]]=[kind[j],kind[i]]; }
  kind.forEach((k,i)=>{ const r=.34*Math.cbrt(i+.5)*1.15, y=1-2*((i+.5)/N), rr=Math.sqrt(1-y*y), th=i*2.39996; const m=ball3(T,.3,k?'#3f9b4f':'#2f6fb0'); m.position.set(r*rr*Math.cos(th),r*y,r*rr*Math.sin(th)); g.add(m); });
  const cfg=shellCfg(Math.max(p,1),e), E=[]; const nShell=cfg.shells.length;
  cfg.shells.forEach((cnt,k)=>{ const R=2+k*1.45, ring=new T.Group(); ring.rotation.set(rnd()*1.2,rnd()*3,rnd()*.8);
    const tor=new T.Mesh(new T.TorusGeometry(R,.025,8,96),new T.MeshBasicMaterial({color:0xd33b2f,transparent:true,opacity:.45})); ring.add(tor);
    for(let i=0;i<cnt;i++){ const el=ball3(T,.17,'#d33b2f'); const a=i*2*Math.PI/Math.max(cnt,1); el.position.set(R*Math.cos(a),R*Math.sin(a),0); ring.add(el); E.push({el,R,a,sp:.9/(1+k*.5)}); }
    g.add(ring); });
  return {g,dist:4.2+nShell*2.7,tick:(t)=>E.forEach(o=>{ const a=o.a+t*o.sp; o.el.position.set(o.R*Math.cos(a),o.R*Math.sin(a),0); })}; }; }
/* moleculen: coördinaten (ongeveer, in Å) */
const MOL3={H2:[['H',-.37,0,0],['H',.37,0,0]],O2:[['O',-.6,0,0],['O',.6,0,0]],N2:[['N',-.55,0,0],['N',.55,0,0]],Cl2:[['Cl',-1,0,0],['Cl',1,0,0]],HCl:[['H',-.64,0,0],['Cl',.64,0,0]],
 H2O:[['O',0,.12,0],['H',.76,-.47,0],['H',-.76,-.47,0]],CO2:[['C',0,0,0],['O',-1.16,0,0],['O',1.16,0,0]],CO:[['C',-.56,0,0],['O',.56,0,0]],
 CH4:[['C',0,0,0],['H',.63,.63,.63],['H',-.63,-.63,.63],['H',-.63,.63,-.63],['H',.63,-.63,-.63]],NH3:[['N',0,.12,0],['H',.94,-.27,0],['H',-.47,-.27,.81],['H',-.47,-.27,-.81]],
 NO2:[['N',0,.2,0],['O',1.1,-.3,0],['O',-1.1,-.3,0]],SO2:[['S',0,.25,0],['O',1.24,-.35,0],['O',-1.24,-.35,0]],He:[['He',0,0,0]]};
const ARAD={H:.32,He:.45,C:.5,N:.5,O:.5,S:.62,Cl:.62};
function molGroup(T,f,sc=1.55){ const g=new T.Group(), A=MOL3[f]||MOL3.CO2; A.forEach(([s,x,y,z])=>{ const m=ball3(T,(ARAD[s]||.55)*sc*.62,ACOL[s]||'#999'); m.position.set(x*sc,y*sc,z*sc); g.add(m); });
  const bonded=A.length===2?[[0,1]]:A.slice(1).map((_,i)=>[0,i+1]); bonded.forEach(([i,j])=>g.add(stick(T,A[i].slice(1).map(v=>v*sc),A[j].slice(1).map(v=>v*sc)))); return g; }
function mol3D(f,count=1){ return T=>{ const g=new T.Group(); if(count===1){ g.add(molGroup(T,f)); return {g,dist:6.5}; }
  const rnd=SR(f.length*31+count), M=[]; for(let i=0;i<count;i++){ const m=molGroup(T,f); m.position.set((rnd()-.5)*7,(rnd()-.5)*5,(rnd()-.5)*5); m.rotation.set(rnd()*6,rnd()*6,rnd()*6); g.add(m); M.push({m,v:[(rnd()-.5)*.6,(rnd()-.5)*.6,(rnd()-.5)*.6],w:(rnd()-.5)*1.2}); }
  return {g,dist:12,spin:.12,tick:(t,dt)=>M.forEach(o=>{ ['x','y','z'].forEach((k,i)=>{ o.m.position[k]+=o.v[i]*dt; const L=i===0?3.8:2.8; if(Math.abs(o.m.position[k])>L) o.v[i]*=-1; }); o.m.rotation.y+=o.w*dt; })}; }; }
/* zout: ionrooster (positief klein, negatief groot) */
function zout3D(a='Na',b='Cl'){ return T=>{ const g=new T.Group(), d=1.45; for(let i=-1;i<=1;i++) for(let j=-1;j<=1;j++) for(let k=-1;k<=1;k++){ const neg=(i+j+k+3)%2===1; const m=ball3(T,neg?.68:.42,ACOL[neg?b:a]||(neg?'#3fae49':'#8a5cc2')); m.position.set(i*d,j*d,k*d); g.add(m); }
  return {g,dist:7.6}; }; }
/* metaal: metaalionen dicht op elkaar, elektronen bewegen vrij */
function metaal3D(el='Fe'){ return T=>{ const g=new T.Group(), d=1.2, col=ACOL[el]||'#9aa3b2';
  for(let i=-1.5;i<=1.5;i++) for(let j=-1;j<=1;j++) for(let k=-1;k<=1;k++){ const m=ball3(T,.52,col,{metal:1}); m.position.set(i*d,j*d,k*d); g.add(m); }
  const rnd=SR(7), E=[]; for(let i=0;i<22;i++){ const e=ball3(T,.16,'#e0392b'); e.position.set((rnd()-.5)*4.6,(rnd()-.5)*3.4,(rnd()-.5)*3.4); g.add(e); E.push({e,v:[(rnd()-.5)*2.4,(rnd()-.5)*2.4,(rnd()-.5)*2.4]}); }
  return {g,dist:8,spin:.2,tick:(t,dt)=>E.forEach(o=>['x','y','z'].forEach((k,i)=>{ o.e.position[k]+=o.v[i]*dt; const L=i===0?2.4:1.8; if(Math.abs(o.e.position[k])>L){ o.v[i]*=-1; o.e.position[k]=Math.sign(o.e.position[k])*L; } }))}; }; }
/* welk 3D-beeld hoort bij een stof? */
function stof3D(f,soort){ const A=atomsOf(f.replace('NH4',''));
  if(soort==='metaal') return v3D(metaal3D(A[0]),jarSVG2({rooster:'metaal',a:A[0]}),cap('Metaalatomen dicht op elkaar. De elektronen (rood) bewegen vrij.'));
  if(soort==='zout'){ const a=/^NH4/.test(f)?'N':A.find(isMetaal)||'Na', b=A.filter(x=>!isMetaal(x)).pop()||'Cl'; return v3D(zout3D(a,b),jarSVG2({rooster:'zout',a,b}),cap('Een ionrooster: positieve en negatieve ionen om en om.')); }
  const m=MOL3[f]?f:null; return v3D(mol3D(m||'CO2',m?6:6),jarSVG2({mols:[[m||'CO2',9]]}),cap(m?'Losse moleculen. Binnen een molecuul delen de atomen elektronen.':'Losse moleculen (voorbeeld: koolstofdioxide).')); }

/* ---------- beelden in de oefeningen vervangen door 3D waar dat helpt ---------- */
vSoort=(f,soort,done)=>{ if(!done) return {html:`<div class="svgwrap pswrap">${psSVG({mode:'binas',mark:atomsOf(f.replace('NH4','')),dim:true})}</div>`,cap:cap('Geel + blauw: zout. Alleen geel: moleculaire stof. Alleen blauw: metaal.')};
  const v=stof3D(f,soort); return {html:`<div class="svgwrap pswrap">${psSVG({mode:'binas',mark:atomsOf(f.replace('NH4','')),dim:true})}</div>${v.html}`,cap:cap(`${fmlH(f)}: ${soort}`),after:v.after}; };

/* ---------- nieuwe oefeningen ---------- */
const ELEKVB=[['share','CH4','moleculaire stof'],['share','H2O','moleculaire stof'],['share','Cl2','moleculaire stof'],['share','HCl','moleculaire stof'],['share','NH3','moleculaire stof'],['share','H2','moleculaire stof'],
 ['give','Na','Cl','zout'],['give','Mg','O','zout'],['give','K','F','zout'],['give','Ca','S','zout'],['give','Be','O','zout'],['give','Li','Br','zout'],['metal','Fe','metaal'],['metal','Cu','metaal']];
const ELOPT=['De atomen delen elektronen.','Het ene atoom geeft elektronen aan het andere.','De elektronen bewegen vrij tussen de atomen.'];
const GEN_SZ0=GEN.sz;
GEN.sz=(sup,niv)=>{ if(Math.random()>.3) return GEN_SZ0(sup,niv);
  const E=pick(ELEKVB), kind=E[0], soort=E[E.length-1];
  const right=kind==='share'?ELOPT[0]:kind==='give'?ELOPT[1]:ELOPT[2];
  const naam=kind==='share'?{H2:'waterstof',Cl2:'chloor',HCl:'waterstofchloride',H2O:'water',NH3:'ammoniak',CH4:'methaan'}[E[1]]:kind==='give'?`${EL[E[1]].n} en ${EL[E[2]].n}`:EL[E[1]].n;
  const view=Q=>kind==='share'?{html:'<div class="svgwrap wa"></div>',cap:cap(Q.done?'Niet-metalen delen elektronen: een molecuul.':'Kijk wat de elektronen doen.'),after:el=>animate(el.querySelector('.wa'),3600,t=>shareSVG(E[1],t))}
    :kind==='give'?{html:'<div class="svgwrap wa"></div>',cap:cap(Q.done?'Een metaal geeft elektronen aan een niet-metaal: ionen, een zout.':'Kijk wat de elektronen doen.'),after:el=>animate(el.querySelector('.wa'),3200,t=>transferSVG(E[1],E[2],t))}
    :v3D(metaal3D(E[1]),jarSVG2({rooster:'metaal',a:E[1]}),cap(Q.done?'In een metaal bewegen de elektronen vrij.':'Kijk wat de elektronen (rood) doen.'));
  return {key:'ze'+E.slice(0,3).join(),label:`Elektronen: ${naam}`,prompt:`<div class="ask">Wat gebeurt er met de elektronen?</div><div class="big">${naam}</div>`,
    steps:[ch('Kies wat je ziet',ELOPT,right,{wide:1,hint:'Kijk naar de rode bolletjes: blijven ze tussen twee atomen (delen), springen ze over (geven), of bewegen ze overal heen (vrij)?',why:right}),
      ch('Wat voor stof ontstaat er?',['metaal','moleculaire stof','zout'],soort,{why:kind==='share'?'Delen van elektronen: niet-metalen vormen moleculen. Een moleculaire stof.':kind==='give'?'Geven en opnemen van elektronen: er ontstaan ionen. Een zout.':'Vrije elektronen tussen metaalatomen: een metaal.'})],view}; };
STAT_SZ.push(['In een moleculaire stof delen de atomen elektronen.',1],['In een zout delen de atomen elektronen.',0],['Bij een zout geeft het metaalatoom elektronen aan het niet-metaalatoom.',1],['In een metaal kunnen de elektronen vrij bewegen.',1]);
/* buitenste ring tellen */
const RINGSET=['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca'];
const GEN_AT0=GEN.at;
GEN.at=(sup,niv)=>{ if(Math.random()>.3) return GEN_AT0(sup,niv);
  const s=pick(RINGSET), E=EL[s], cfg=shellCfg(E.z,E.z,s), out=cfg.shells[cfg.shells.length-1];
  const steps=[]; if(sup!=='none') steps.push(nf(`Hoeveel elektronen heeft een ${E.n}atoom?`,[{id:'e',want:E.z,tol:.1,w:'4em',aria:'elektronen',msg:()=>'Een atoom heeft evenveel elektronen als protonen: het atoomnummer.'}],{hint:'Zoek het atoomnummer op.',why:`${E.n}: atoomnummer ${E.z}, dus ${E.z} elektronen.`}));
  steps.push(nf('Hoeveel elektronen zitten er in de buitenste ring?',[{id:'o',want:out,tol:.1,w:'4em',aria:'buitenste ring',msg:x=>near(x,E.z,.1)?'Dat zijn alle elektronen. Verdeel ze: de eerste ring 2, de volgende ringen 8.':'Vul de ringen van binnen naar buiten: eerst 2, dan 8, dan 8.'}],{hint:'De eerste ring heeft plaats voor 2 elektronen, de tweede en derde ring voor 8.',why:`${E.z} = ${cfg.shells.join(' + ')}: in de buitenste ring ${out}.`}));
  return {key:'ar'+s,label:`Buitenste ring van ${E.n}`,prompt:`<div class="ask">Teken de elektronen in ringen.</div><div class="big">${E.n} (${s})</div>`,steps,
    view:Q=>vSVG(shellSVG(E.z,Q.done?E.z:0,{sym:s,label:Q.done?s:''}),cap(Q.done?`${cfg.shells.join(', ')} elektronen per ring.`:'Eerste ring: 2. Daarna: 8.'))}; };
/* ionen: waarom afstaan of opnemen? */
const GEN_IO0=GEN.io;
GEN.io=(sup,niv)=>{ if(Math.random()>.25) return GEN_IO0(sup,niv);
  const s=pick(['Na','K','Mg','Ca','Al','Li','O','S','F','Cl','N']), E=EL[s], cfg=shellCfg(E.z,E.z,s), out=cfg.shells[cfg.shells.length-1], give=out<=3, k=give?out:8-out;
  return {key:'iw'+s,label:`Waarom wordt ${E.n} een ion?`,prompt:`<div class="ask">${cap1(E.n)} heeft ${out} elektron${out>1?'en':''} in de buitenste ring.</div><div class="big">Wat doet het atoom?</div>`,
    steps:[ch('Kies',[`${k} elektron${k>1?'en':''} afstaan`,`${k} elektron${k>1?'en':''} opnemen`],`${k} elektron${k>1?'en':''} ${give?'afstaan':'opnemen'}`,{wide:1,hint:'Een atoom wil een volle buitenste ring (8). Wat is het makkelijkst: een paar elektronen weg, of een paar erbij?',why:give?`${out} elektron${out>1?'en':''} afstaan is makkelijker dan ${8-out} opnemen. Dan is de ring eronder (vol) de buitenste.`:`${8-out} opnemen is makkelijker dan ${out} afstaan. Dan zit de buitenste ring vol met 8.`}),
      ch('Welk ion ontstaat?',[ionTxt(s,give?k:-k),ionTxt(s,give?-k:k)].map(o=>({v:o,h:o.replace(/^([A-Za-z]+)(.*)$/,'<span class="fm">$1<sup>$2</sup></span>')})),ionTxt(s,give?k:-k),{why:`${ionH(s,give?k:-k)}`})],
    view:Q=>({html:'<div class="svgwrap wa"></div>',cap:cap('Een volle buitenste ring: 8 elektronen.'),after:el=>animate(el.querySelector('.wa'),2600,t=>ionFormSVG(s,give?k:-k,Q.done?1:Math.min(t,.84)*(Q.si>0?1:0)))})}; };

/* ---------- vrij proberen: atoom ook in 3D, schillen ernaast ---------- */
labAtoom=function(ui){ const row=(k,t)=>`<div class="frow"><span class="fname">${t}</span><div class="opts"><button class="opt" type="button" data-d="${k}" data-s="-1" aria-label="${t} eraf">−</button><b id="c${k}" style="min-width:2.2em;text-align:center">0</b><button class="opt" type="button" data-d="${k}" data-s="1" aria-label="${t} erbij">+</button></div></div>`;
  ui.innerHTML=`<div class="forms">${row('p','protonen')}${row('n','neutronen')}${row('e','elektronen')}</div><div class="fb good" id="afb"></div>`;
  const upd=()=>{ const {p,n,e}=dlSt, E=ELEM.find(x=>x[0]===p), q=p-e; ['p','n','e'].forEach(k=>$('#c'+k).textContent=dlSt[k]);
    const name=E?`${E[2]} (${E[1]})`:'?', cfg=shellCfg(p,e);
    $('#afb').innerHTML=`${q===0?'Een <b>atoom</b>':'Een <b>ion</b>'} ${name}: atoomnummer ${p}, massagetal ${p+n}, lading ${q===0?'0 (neutraal)':qtxt(q)}${q&&E?` → ${ionH(E[1],q)}`:''}. Elektronen per ring: ${cfg.shells.filter((x,i)=>x||i===0).join(', ')}.`;
    const v=v3D(atom3D(p,n,e),atomSVG({p,n,e,sym:E?E[1]:''}),'');
    showView({html:`<div class="duo2"><div class="svgwrap">${shellSVG(p,e,{label:E?(q?ionLab(E[1],q):E[1]):''})}</div>${v.html}</div>`,cap:cap(q===0?'Evenveel protonen als elektronen: neutraal.':q>0?'Minder elektronen dan protonen: een positief ion.':'Meer elektronen dan protonen: een negatief ion.','Links de ringen, rechts in 3D: sleep om te draaien.'),after:v.after}); };
  ui.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{ const k=b.dataset.d; dlSt[k]=Math.max(k==='p'?1:0,Math.min(k==='n'?24:k==='p'?20:22,dlSt[k]+ +b.dataset.s)); upd(); }); upd(); };
LABFN.at=[labAtoom,'Bouw een atoom: voeg protonen, neutronen en elektronen toe.'];
labIon=(function(old){ return function(ui){ old(ui); const h=document.createElement('div'); h.innerHTML=`<h3 style="margin:6px 0 0">Delen</h3><label class="partsel"><span class="small">Twee niet-metalen</span><select id="msel">${Object.keys(SHARE).map(f=>`<option>${f}</option>`).join('')}</select></label><button class="btn sec" id="mgo" type="button">Laat zien</button>`; ui.appendChild(h);
  $('#mgo').onclick=()=>{ const f=$('#msel').value; showView({html:'<div class="svgwrap wa"></div>',cap:cap('Niet-metalen delen elektronen. Elk gedeeld paar telt voor beide atomen mee.'),after:el=>animate(el.querySelector('.wa'),3600,t=>shareSVG(f,t))}); $('#ifb').innerHTML=`${fmlH(f)}: de atomen delen elektronen. Zo ontstaat een molecuul.`; }; }; })(labIon);
LABFN.io=[labIon,'Laat een atoom elektronen afstaan of opnemen. Of laat zien hoe een zout of een molecuul ontstaat.'];

/* ---------- uitleg ---------- */
const _bwDeel3=buildWalks;
buildWalks=function(){ const W=_bwDeel3();
 W.at=W.at.concat([
  {uid:'at-ringen',h:'Elektronen in ringen',p:'Je kunt de elektronen ook tekenen in ringen (schillen) om de kern. In de eerste ring passen 2 elektronen, in de tweede en derde ring 8. Lithium (3 elektronen): 2 in de eerste ring, 1 in de tweede.',clr:1,c:'1e ring: 2 · 2e ring: 8 · 3e ring: 8',v:()=>vPair(shellSVG(3,3,{label:'Li'}),shellSVG(10,10,{label:'Ne'}),cap('Lithium: 2 en 1. Neon: 2 en 8.'))},
  {uid:'at-argon',h:'Van waterstof tot argon',p:'Zo vul je de ringen steeds verder. Natrium (11) heeft 2, 8 en 1. Argon (18) heeft 2, 8 en 8.',c:'Na: 2, 8, 1 · Ar: 2, 8, 8',v:()=>vPair(shellSVG(11,11,{label:'Na'}),shellSVG(18,18,{label:'Ar'}),cap('Natrium en argon'))},
  {uid:'at-vol',h:'De buitenste ring wil vol',p:'Atomen “willen” een volle buitenste ring: 8 elektronen (bij waterstof en helium 2). Edelgassen hebben al een volle buitenste ring. Daarom reageren ze vrijwel niet.',c:'volle buitenste ring = stabiel (edelgas)',v:()=>vSVG(shellSVG(18,18,{label:'Ar',hlOuter:true}),cap('Argon: de buitenste ring is vol.'))},
  {uid:'at-3d',h:'Het atoom in 3D',p:'Zo kun je je een atoom voorstellen: in het midden de kern, daaromheen draaien de elektronen. Sleep in het beeld om het atoom te draaien.',c:'koolstof: 6 p⁺, 6 n, 6 e⁻ (2 en 4)',v:()=>v3D(atom3D(6,6,6),atomSVG({p:6,n:6,e:6,sym:'C'}),cap('Koolstof: kies 3D en sleep om te draaien. In het echt is de kern nog veel kleiner.'))}]);
 W.io[1]=Object.assign({},W.io[1],{p:'Een natriumatoom heeft 11 protonen en 11 elektronen: 2, 8 en 1. Dat ene elektron in de buitenste ring staat het af. Dan is de ring met 8 de buitenste: vol. Er zijn nu 11 protonen en 10 elektronen: lading 1+. Je schrijft Na⁺, het natriumion. Metaalionen zijn altijd positief.',v:()=>({html:'<div class="svgwrap wa"></div>',cap:cap('Natrium: 1 elektron weg, dan een volle ring.'),after:el=>animate(el.querySelector('.wa'),2600,t=>ionFormSVG('Na',1,t))})});
 W.io[2]=Object.assign({},W.io[2],{p:'Een chlooratoom heeft 7 elektronen in de buitenste ring. Er komt er 1 bij: dan zit de ring vol met 8. Nu zijn er 17 protonen en 18 elektronen: lading 1−. Dat is het <b>chloride-ion</b> Cl⁻. Negatieve ionen van één atoomsoort krijgen de uitgang <b>-ide</b>: oxide-ion O²⁻, sulfide-ion S²⁻.'});
 const st=f=>vSVG(shellSVG(EL[f].z,EL[f].z,{sym:f,label:f}),'');
 W.sz=[
  W.sz[0],W.sz[1],W.sz[2],W.sz[3],W.sz[4],
  {uid:'sz-vrije-elektronen',h:'Metalen: elektronen bewegen vrij',p:'Metaalatomen hebben weinig elektronen in hun buitenste ring en staan die gemakkelijk af. In een metaal zitten de atomen dicht op elkaar. De buitenste elektronen bewegen redelijk vrij tussen de atomen. Daarom geleiden metalen stroom.',clr:1,c:'metaal: elektronen bewegen vrij',v:()=>v3D(metaal3D('Cu'),jarSVG2({rooster:'metaal',a:'Cu'}),cap('Koper: kies 3D en sleep om te draaien. De rode bolletjes zijn vrije elektronen.'))},
  {uid:'sz-delen',h:'Niet-metalen: elektronen delen',p:'Koolstof heeft 4 elektronen in de buitenste ring en “wil” er 8. Het deelt elektronen met 4 waterstofatomen. Elk gedeeld paar (geel) telt voor beide atomen mee. Koolstof heeft nu 8 in de buitenste ring, elk waterstofatoom 2. Zo ontstaat een molecuul: CH₄.',clr:1,c:'moleculaire stof: atomen delen elektronen',v:()=>({html:'<div class="svgwrap wa"></div>',cap:cap('Methaan: vier gedeelde elektronenparen.'),after:el=>animate(el.querySelector('.wa'),4200,t=>shareSVG('CH4',t))})},
  {uid:'sz-water-chloor',h:'Ook bij water en chloor',p:'Zuurstof (6 in de buitenste ring) deelt met twee waterstofatomen: H₂O. Twee chlooratomen (elk 7) delen één paar: Cl₂. Steeds delen niet-metalen elektronen.',c:'H₂O · Cl₂: gedeelde paren',v:()=>vDuo(t=>shareSVG('H2O',t),t=>shareSVG('Cl2',t),4200,cap('Water en chloor'))},
  {uid:'sz-moleculen-3d',h:'Moleculen in 3D',p:'Een moleculaire stof bestaat uit losse moleculen. Binnen een molecuul houden de gedeelde elektronen de atomen bij elkaar. Tussen de moleculen zit ruimte.',c:'losse moleculen',v:()=>v3D(mol3D('H2O',7),jarSVG2({mols:[['H2O',10]]}),cap('Watermoleculen: kies 3D en sleep om te draaien.'))},
  {uid:'sz-geven',h:'Metaal + niet-metaal: geven en nemen',p:'Een metaal en een niet-metaal delen niet. Het metaalatoom geeft zijn buitenste elektronen weg, het niet-metaalatoom neemt ze op. Zo krijgen allebei een volle buitenste ring. Er ontstaan ionen: Na⁺ en Cl⁻.',clr:1,c:'zout: elektronen weggeven en opnemen → ionen',v:()=>({html:'<div class="svgwrap wa"></div>',cap:cap('Natrium geeft, chloor neemt.'),after:el=>animate(el.querySelector('.wa'),3400,t=>transferSVG('Na','Cl',t))})},
  {uid:'sz-twee-elektronen',h:'Twee elektronen tegelijk',p:'Beryllium heeft 2 elektronen in de buitenste ring, zuurstof 6. Beryllium geeft er 2 aan zuurstof. Zo ontstaan Be²⁺ en O²⁻.',c:'Be → Be²⁺ · O → O²⁻',v:()=>({html:'<div class="svgwrap wa"></div>',cap:cap('Twee elektronen springen over.'),after:el=>animate(el.querySelector('.wa'),3400,t=>transferSVG('Be','O',t))})},
  {uid:'sz-rooster',h:'Een zout in 3D',p:'Positieve en negatieve ionen trekken elkaar sterk aan: de <b>ionbinding</b>. Ze zitten om en om in een rooster. Daarom zijn zouten bij kamertemperatuur vast.',c:'ionbinding is sterk → zouten zijn vast',v:()=>v3D(zout3D('Na','Cl'),jarSVG2({rooster:'zout',a:'Na',b:'Cl'}),cap('Natriumchloride: Na⁺ (paars, klein) en Cl⁻ (groen, groot).'))},
  {uid:'sz-verschil',h:'Delen of geven: het verschil',p:'Dit is het grote verschil. Bij een moleculaire stof <b>delen</b> de atomen elektronen. Bij een zout <b>geeft</b> het metaal elektronen en <b>neemt</b> het niet-metaal ze <b>op</b>. Bij een metaal bewegen de elektronen <b>vrij</b>.',clr:1,c:['moleculair: delen · zout: geven en nemen','metaal: vrij bewegen'],v:()=>({html:`<div class="tablewrap">${smallTable(['soort stof','atomen','elektronen','deeltjes'],[['metaal','alleen metaal','bewegen vrij','metaalatomen'],['moleculaire stof','alleen niet-metalen','worden gedeeld','moleculen'],['zout','metaal + niet-metaal','gegeven en opgenomen','ionen']])}</div>`,cap:cap('Drie soorten stoffen, drie manieren')})},
  {uid:'sz-naam',h:'Naamgeving in het kort',p:'Moleculaire stof: met telwoorden, NO₂ = stikstof<b>di</b>oxide. Zout: zonder telwoorden. Mg²⁺ en Cl⁻ geeft (Mg²⁺)(Cl⁻)₂ = MgCl₂: magnesiumchloride. Kan een metaal meer ladingen hebben, dan komt er een Romeins cijfer bij: lood(IV)sulfaat bevat Pb⁴⁺. Dit oefen je in het <b>Formules en namen</b>.',clr:1,c:['NO₂ = stikstofdioxide','(Mg²⁺)(Cl⁻)₂ → MgCl₂ = magnesiumchloride'],v:()=>({html:`<div class="bigformula small2"><div>NO₂ → stikstof<b>di</b>oxide</div><div>(Mg<sup>2+</sup>)(Cl<sup>−</sup>)<sub>2</sub> → MgCl<sub>2</sub></div><div>magnesiumchloride</div></div>`,cap:cap('Uitgebreid oefenen: Formules en namen.')})}];
 return W; };
