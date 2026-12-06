/* Straling en moleculen voor het lab Broeikaseffect.
   - Een rekenmodel zonder DOM (maakModel): zonlicht, warmtestraling (infrarood) en moleculen in de dampkring.
     Een broeikasmolecuul neemt infrarood op, houdt de energie even vast en zendt dan nieuw infrarood uit
     in een willekeurige richting. Stikstof en zuurstof laten infrarood door.
   - Een SVG-tekening van dat model (maakDampkring).
   Getest met: node --test bronnen/tests/broeikaseffect.test.mjs
   Het model laat alleen meer of minder zien; het is geen klimaatmodel en geeft geen temperatuur. */

/* ---------- moleculen ---------- */
/* atomen: [element, x, y]; trilling: verplaatsing per atoom (zelfde volgorde) in de vorm van de echte trilling */
export const KLEUR={C:'#5b6472',O:'#e2483d',H:'#f5f5f4',N:'#3b6fd8'};
export const STRAAL={C:3.6,O:3.4,N:3.4,H:2.3};
export const MOLECULEN={
  co2:{f:'CO₂',naam:'koolstofdioxide',atomen:[['O',-7,0],['C',0,0],['O',7,0]],bindingen:[[0,1],[1,2]],trilling:[[0,1.3],[0,-1.6],[0,1.3]],broeikas:true},
  h2o:{f:'H₂O',naam:'waterdamp',atomen:[['H',-5.2,3.2],['O',0,-1.2],['H',5.2,3.2]],bindingen:[[0,1],[1,2]],trilling:[[-1.1,.8],[0,-.3],[1.1,.8]],broeikas:true},
  ch4:{f:'CH₄',naam:'methaan',atomen:[['C',0,0],['H',-5,-5],['H',5,-5],['H',-5,5],['H',5,5]],bindingen:[[0,1],[0,2],[0,3],[0,4]],trilling:[[0,0],[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]],broeikas:true},
  n2o:{f:'N₂O',naam:'lachgas',atomen:[['N',-6.6,0],['N',0,0],['O',6.6,0]],bindingen:[[0,1],[1,2]],trilling:[[0,1.1],[0,-1.5],[0,1.1]],broeikas:true},
  n2:{f:'N₂',naam:'stikstof',atomen:[['N',-3.3,0],['N',3.3,0]],bindingen:[[0,1]],trilling:[[0,0],[0,0]],broeikas:false},
  o2:{f:'O₂',naam:'zuurstof',atomen:[['O',-3.3,0],['O',3.3,0]],bindingen:[[0,1]],trilling:[[0,0],[0,0]],broeikas:false},
};

/* ---------- geometrie van het beeld (eenheden van de viewBox) ---------- */
export const G={W:480,H:320,CX:240,CY:570,R:330,DIK:100,ZON:{x:56,y:54,r:34}};
const BUITEN=G.R+G.DIK+40;

/* aantal moleculen per soort; dit zijn géén verhoudingen in de lucht (zie Voor de docent) */
export const CO2_AANTAL={'-1':2,'0':5,'1':9,'2':14};
export function samenstelling({stap=5,co2=1,ch4=true,n2o=true}={}){
  if(stap<2)return {};
  const s={n2:7,o2:2};
  if(stap>=3){s.h2o=3;s.co2=CO2_AANTAL[co2]??5;if(ch4)s.ch4=2;if(n2o)s.n2o=1;}
  return s;
}

/* ---------- rekenmodel ---------- */
export const ZONSTROOM=3.5;   // golfjes zonlicht per seconde
export const UITSTRALING=0.2; // golfjes warmte per seconde per eenheid energie in het aardoppervlak
export const SNELHEID=110;    // eenheden per seconde
const VANGST=20;              // afstand waarop een broeikasmolecuul een golfje infrarood opneemt

export function maakModel({rng=Math.random}={}){
  const M={E:ZONSTROOM/UITSTRALING,fotonen:[],mols:[],stap:5,omhoog:0,omlaag:0,erin:0,eruit:0,t:0,instelling:{}};
  const rnd=(a,b)=>a+(b-a)*rng();
  /* moleculen op een plek in de dampkring (pool-coördinaten rond het midden van de aarde) */
  const amax=r=>Math.asin(Math.min(1,(G.W/2-40)/r));
  function plaats(m){m.x=G.CX+m.r*Math.sin(m.a);m.y=G.CY-m.r*Math.cos(m.a);}
  function nieuwMol(soort){const r=rnd(G.R+16,G.R+G.DIK-8),m={soort,r,r0:r,a:rnd(-amax(r),amax(r)),w:(rng()<.5?-1:1)*rnd(.012,.03),fase:rnd(0,6.3),hoek:rnd(0,180),bezet:0,duur:0};plaats(m);return m;}
  M.zet=function(inst){
    M.instelling={...inst};M.stap=inst.stap??5;
    const nodig=samenstelling(inst),hebben={};
    for(const m of M.mols)hebben[m.soort]=(hebben[m.soort]||0)+1;
    /* behoud bestaande moleculen; voeg toe of haal weg wat verschilt */
    for(const soort of Object.keys(MOLECULEN)){
      let teveel=(hebben[soort]||0)-(nodig[soort]||0);
      while(teveel>0){const i=M.mols.findLastIndex(m=>m.soort===soort);M.mols.splice(i,1);teveel--;}
      while(teveel<0){M.mols.push(nieuwMol(soort));teveel++;}
    }
    M.omhoog=0;M.omlaag=0;
  };
  function golfje(x,y,hoek,soort,bron=null){M.fotonen.push({x,y,vx:SNELHEID*Math.cos(hoek),vy:SNELHEID*Math.sin(hoek),soort,bron});}
  function zonlicht(){const z=G.ZON,tx=rnd(110,420),ty=G.CY-Math.sqrt(G.R**2-(tx-G.CX)**2);
    const sx=z.x+rnd(-10,10),sy=z.y+rnd(-10,10);golfje(sx,sy,Math.atan2(ty-sy,tx-sx),'zon');}
  function warmte(){const a=rnd(-.62,.62),x=G.CX+G.R*Math.sin(a),y=G.CY-G.R*Math.cos(a);
    const normaal=a-Math.PI/2;golfje(x+Math.cos(normaal)*2,y+Math.sin(normaal)*2,normaal+rnd(-.95,.95),'ir');}
  let wachtZon=0,wachtIR=0;
  M.stapTijd=function(dt){
    M.t+=dt;
    if(M.stap>=1){wachtZon-=dt;while(wachtZon<=0){zonlicht();wachtZon+=1/ZONSTROOM*rnd(.5,1.5);}}
    if(M.stap>=2){wachtIR-=dt*UITSTRALING*M.E;while(wachtIR<=0){warmte();M.E-=1;wachtIR+=rnd(.5,1.5);}}
    for(const m of M.mols){
      m.a+=m.w*dt;const am=amax(m.r);if(m.a>am)m.a=-am;if(m.a<-am)m.a=am;
      m.fase+=dt;m.r=m.r0+3*Math.sin(m.fase*.7);plaats(m);
      if(m.bezet>0){m.bezet-=dt;m.trilt=(m.trilt||0)+dt;
        if(m.bezet<=0){m.bezet=0;m.trilt=0;const h=rnd(0,2*Math.PI);golfje(m.x,m.y,h,'ir',m);
          const uit=(m.x-G.CX)*Math.cos(h)+(m.y-G.CY)*Math.sin(h);if(uit>0)M.omhoog++;else M.omlaag++;}}
    }
    const blijft=[];
    for(const f of M.fotonen){
      f.x+=f.vx*dt;f.y+=f.vy*dt;const d=Math.hypot(f.x-G.CX,f.y-G.CY);
      if(d<G.R){if(M.stap>=2||f.soort==='ir')M.E+=1;if(f.soort==='zon')M.erin++;continue;}
      if((f.soort==='ir'&&d>BUITEN)||f.x<-20||f.x>G.W+20||f.y<-30||f.y>G.H+20){if(f.soort==='ir')M.eruit++;continue;}
      if(f.soort==='ir'){const m=M.mols.find(m=>MOLECULEN[m.soort].broeikas&&!m.bezet&&m!==f.bron&&Math.hypot(m.x-f.x,m.y-f.y)<VANGST);
        if(m){m.bezet=rnd(.25,.8);m.trilt=0;continue;}}
      blijft.push(f);
    }
    M.fotonen=blijft;
  };
  /* snel vooruit rekenen, bijvoorbeeld voor een stilstaand beeld */
  M.loop=function(sec,dt=1/30){for(let t=0;t<sec;t+=dt)M.stapTijd(dt);};
  return M;
}

/* ---------- tekenen ---------- */
const NS='http://www.w3.org/2000/svg';
export function molSVG(soort,schaal=1,{trilling=0,gloed=false,id=''}={}){
  const M=MOLECULEN[soort],p=M.atomen.map(([e,x,y],i)=>[e,(x+M.trilling[i][0]*trilling)*schaal,(y+M.trilling[i][1]*trilling)*schaal]);
  let s=gloed?`<circle r="${13*schaal}" fill="url(#gloed${id})"/>`:'';
  s+=M.bindingen.map(([a,b])=>`<line x1="${p[a][1].toFixed(2)}" y1="${p[a][2].toFixed(2)}" x2="${p[b][1].toFixed(2)}" y2="${p[b][2].toFixed(2)}" stroke="#cbd5e1" stroke-width="${1.6*schaal}"/>`).join('');
  s+=p.map(([e,x,y])=>`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${STRAAL[e]*schaal}" fill="${KLEUR[e]}" stroke="#0b1530" stroke-width="${.7*schaal}"/>`).join('');
  return s;
}
/* golfje: zonlicht korte golven, infrarood lange golven (ook zonder kleur te onderscheiden) */
export const GOLF={zon:'M-9 0 q1.5 -3.4 3 0 t3 0 t3 0 t3 0 t3 0 t3 0',ir:'M-10 0 q2.5 -4 5 0 t5 0 t5 0 t5 0'};
export const GOLFKLEUR={zon:'#fde047',ir:'#f87171'};
export const golfSVG=(soort,x,y,hoek,extra='')=>`<path d="${GOLF[soort]}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(hoek*180/Math.PI).toFixed(0)})" fill="none" stroke="${GOLFKLEUR[soort]}" stroke-width="2.4" stroke-linecap="round"${extra}/>`;

/* thermometer: energie in het aardoppervlak bij geen en bij veel broeikasgassen. Waarden uit ijkThermometer()
   (geen broeikasgassen ≈ 17, ijstijd ≈ 20, 1750 ≈ 22,5, nu ≈ 25, meer ≈ 27); de test controleert ze. */
export const GRENS={laag:16,hoog:30};
export function ijkThermometer(){
  const E=inst=>{let som=0;for(let k=0;k<3;k++){let s=12345+k*7;const M=maakModel({rng:()=>((s=(s*16807)%2147483647)/2147483647)});M.zet(inst);M.loop(120);let e=0;for(let i=0;i<60;i++){M.loop(1);e+=M.E;}som+=e/60;}return som/3;};
  return {geen:E({stap:2,co2:0,ch4:false,n2o:false}),ijstijd:E({stap:5,co2:-1,ch4:false,n2o:false}),jaar1750:E({stap:5,co2:0}),nu:E({stap:5,co2:1}),meer:E({stap:5,co2:2})};
}

export function maakDampkring(el,{beeldmap='./'}={}){
  const M=maakModel();
  el.innerHTML=`<svg viewBox="0 0 ${G.W} ${G.H}" xmlns="${NS}" aria-hidden="true" focusable="false">
    <defs><radialGradient id="lucht" cx="${G.CX}" cy="${G.CY}" r="${G.R+G.DIK}" gradientUnits="userSpaceOnUse"><stop offset="${(G.R/(G.R+G.DIK)).toFixed(3)}" stop-color="#7cc4ff" stop-opacity=".55"/><stop offset="1" stop-color="#7cc4ff" stop-opacity="0"/></radialGradient>
      <radialGradient id="zongloed"><stop offset=".45" stop-color="#ffd166" stop-opacity=".55"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient>
      <radialGradient id="gloed"><stop offset="0" stop-color="#fb923c" stop-opacity=".95"/><stop offset="1" stop-color="#fb923c" stop-opacity="0"/></radialGradient>
      <linearGradient id="ruimte" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#08112a"/><stop offset="1" stop-color="#15254d"/></linearGradient></defs>
    <rect width="${G.W}" height="${G.H}" fill="url(#ruimte)"/>
    <circle cx="${G.CX}" cy="${G.CY}" r="${G.R+G.DIK}" fill="url(#lucht)"/>
    <text x="${G.W-10}" y="${G.CY-G.R-G.DIK+18}" text-anchor="end" font-size="13" fill="#dbeafe">dampkring</text>
    <circle cx="${G.ZON.x}" cy="${G.ZON.y}" r="${G.ZON.r*1.9}" fill="url(#zongloed)"/>
    <image href="${beeldmap}zon.webp" x="${G.ZON.x-G.ZON.r}" y="${G.ZON.y-G.ZON.r}" width="${G.ZON.r*2}" height="${G.ZON.r*2}"/>
    <text x="${G.ZON.x}" y="${G.ZON.y+G.ZON.r+18}" text-anchor="middle" font-size="13" fill="#fef3c7">zon</text>
    <image href="${beeldmap}aarde-dampkring.webp" x="0" y="${G.CY-G.R}" width="${G.W}" height="90" preserveAspectRatio="none"/>
    <text x="${G.CX}" y="${G.H-10}" text-anchor="middle" font-size="13" fill="#fff" stroke="#0b1530" stroke-width="3" paint-order="stroke">aarde</text>
    <g class="mols"></g><g class="golven"></g>
    <g class="thermo" transform="translate(452 196)"><rect x="0" y="0" width="16" height="104" rx="8" fill="#fff" stroke="#1d211c"/><rect class="kwik" x="2" y="100" width="12" height="2" rx="6" fill="#dc2626"/></g>
  </svg>
  <div class="dkpanel">
    <div class="dklegenda" aria-hidden="true"><span><svg viewBox="-12 -6 24 12" width="30" height="15"><path d="${GOLF.zon}" fill="none" stroke="${GOLFKLEUR.zon}" stroke-width="2.4"/></svg>zonlicht</span><span><svg viewBox="-12 -6 24 12" width="30" height="15"><path d="${GOLF.ir}" fill="none" stroke="${GOLFKLEUR.ir}" stroke-width="2.4"/></svg>warmte (infrarood)</span></div>
    <div class="dkbalans" hidden><b>Energie</b>
      <span class="r">erin</span><span class="balk"><i class="erin"></i></span>
      <span class="r">eruit</span><span class="balk"><i class="eruit"></i></span>
      <span class="oordeel" style="grid-column:1/-1"></span></div>
    <div class="dkteller" hidden><b>Uitgezonden door broeikasgassen</b><span>↑ omhoog: <b class="op">0</b></span><span>↓ terug naar de aarde: <b class="neer">0</b></span></div>
  </div>`;
  const svg=el.querySelector('svg'),gMol=svg.querySelector('.mols'),gGolf=svg.querySelector('.golven'),kwik=svg.querySelector('.kwik'),thermo=svg.querySelector('.thermo');
  const P={balans:el.querySelector('.dkbalans'),teller:el.querySelector('.dkteller'),erin:el.querySelector('i.erin'),eruit:el.querySelector('i.eruit'),oordeel:el.querySelector('.oordeel'),op:el.querySelector('.op'),neer:el.querySelector('.neer')};
  let Es=M.E,tellen={erin:ZONSTROOM,eruit:ZONSTROOM},vorig={erin:0,eruit:0},klokPanel=0,draait=false,raf=0,laatst=0;
  function teken(){
    gMol.innerHTML=M.mols.map(m=>`<g transform="translate(${m.x.toFixed(1)} ${m.y.toFixed(1)}) rotate(${m.hoek.toFixed(0)})">${molSVG(m.soort,1.2,{trilling:m.bezet?Math.sin(m.trilt*55):0,gloed:!!m.bezet})}</g>`).join('');
    gGolf.innerHTML=M.fotonen.map(f=>golfSVG(f.soort,f.x,f.y,Math.atan2(f.vy,f.vx))).join('');
    const h=Math.max(6,Math.min(96,6+90*(Es-GRENS.laag)/(GRENS.hoog-GRENS.laag)));kwik.setAttribute('y',(100-h).toFixed(1));kwik.setAttribute('height',h.toFixed(1));
  }
  function panelen(dt){
    /* gemiddelde stroom erin en eruit over de laatste seconden */
    if(dt>.05){const k=Math.min(1,dt/6);tellen.erin+=((M.erin-vorig.erin)/Math.max(dt,1e-6)-tellen.erin)*k;tellen.eruit+=((M.eruit-vorig.eruit)/Math.max(dt,1e-6)-tellen.eruit)*k;vorig={erin:M.erin,eruit:M.eruit};}
    P.balans.hidden=M.stap<2;thermo.style.display=M.stap<2?'none':'';P.teller.hidden=M.stap<3;
    const max=ZONSTROOM*2;P.erin.style.width=Math.min(100,tellen.erin/max*100)+'%';P.eruit.style.width=Math.min(100,tellen.eruit/max*100)+'%';
    const r=tellen.eruit/tellen.erin;P.oordeel.textContent=r<.9?'Er gaat minder uit dan erin: de aarde warmt op.':r>1.1?'Er gaat meer uit dan erin: de aarde koelt af.':'Erin en eruit zijn ongeveer gelijk: de temperatuur blijft gelijk.';
    P.op.textContent=M.omhoog;P.neer.textContent=M.omlaag;
  }
  function tik(t){if(!draait)return;const dt=Math.min(.05,(t-laatst)/1000||0);laatst=t;M.stapTijd(dt);Es+=(M.E-Es)*Math.min(1,dt/3);teken();klokPanel+=dt;if(klokPanel>.5){panelen(klokPanel);klokPanel=0;}raf=requestAnimationFrame(tik);}
  const D={
    model:M,
    zet(inst,{stil=false}={}){M.zet(inst);if(stil){/* stilstaand beeld: eerst het model laten bijkomen, dan 10 seconden meten */M.loop(40);const e0=M.erin,u0=M.eruit;let e=0;for(let i=0;i<20;i++){M.loop(.5);e+=M.E;}Es=e/20;tellen={erin:(M.erin-e0)/10,eruit:(M.eruit-u0)/10};vorig={erin:M.erin,eruit:M.eruit};}teken();panelen(.001);},
    speel(aan){if(aan===draait)return;draait=aan;cancelAnimationFrame(raf);if(aan){laatst=performance.now();raf=requestAnimationFrame(tik);}},
    stop(){draait=false;cancelAnimationFrame(raf);},
  };
  return D;
}
