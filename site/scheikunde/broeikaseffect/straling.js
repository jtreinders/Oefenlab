/* Straling en moleculen voor het lab Broeikaseffect.
   - Een rekenmodel zonder DOM (maakModel): zonlicht, warmtestraling (infrarood) en moleculen in de dampkring.
     Een broeikasmolecuul neemt infrarood op, houdt de energie even vast en zendt dan nieuw infrarood uit
     in een willekeurige richting. Stikstof en zuurstof laten infrarood door.
   - Een SVG-tekening van dat model (maakDampkring).
   Getest met: node --test bronnen/tests/broeikaseffect.test.mjs
   Het model laat meer of minder zien; het is geen klimaatmodel. De °C bij de thermometer is een schatting bij de
   standen van het lab (kern.js, temperatuur), geen voorspelling. */

/* ---------- moleculen ---------- */
/* atomen: [element, x, y]; trilling: verplaatsing per atoom (zelfde volgorde) bij buigen;
   strek: verplaatsing bij strekken (de bindingen worden langer en korter). Alleen trillingen die infrarood
   kunnen opnemen: bij CO₂, N₂O en CH₄ is dat de asymmetrische strektrilling. */
export const KLEUR={C:'#5b6472',O:'#e2483d',H:'#f5f5f4',N:'#3b6fd8'};
export const STRAAL={C:3.6,O:3.4,N:3.4,H:2.3};
export const MOLECULEN={
  co2:{f:'CO₂',naam:'koolstofdioxide',atomen:[['O',-7,0],['C',0,0],['O',7,0]],bindingen:[[0,1],[1,2]],trilling:[[0,1.3],[0,-1.6],[0,1.3]],strek:[[1.1,0],[-1.6,0],[1.1,0]],broeikas:true},
  h2o:{f:'H₂O',naam:'waterdamp',atomen:[['H',-5.2,3.2],['O',0,-1.2],['H',5.2,3.2]],bindingen:[[0,1],[1,2]],trilling:[[1,.8],[0,-.3],[-1,.8]],strek:[[-1.1,.9],[0,-.3],[1.1,.9]],broeikas:true},
  ch4:{f:'CH₄',naam:'methaan',atomen:[['C',0,0],['H',-5,-5],['H',5,-5],['H',-5,5],['H',5,5]],bindingen:[[0,1],[0,2],[0,3],[0,4]],trilling:[[0,0],[.9,0],[-.9,0],[-.9,0],[.9,0]],strek:[[0,1.4],[0,-.35],[0,-.35],[0,-.35],[0,-.35]],broeikas:true},
  n2o:{f:'N₂O',naam:'lachgas',atomen:[['N',-6.6,0],['N',0,0],['O',6.6,0]],bindingen:[[0,1],[1,2]],trilling:[[0,1.1],[0,-1.5],[0,1.1]],strek:[[1.1,0],[-1.5,0],[1.1,0]],broeikas:true},
  o3:{f:'O₃',naam:'ozon',atomen:[['O',-5.6,2.6],['O',0,-1.6],['O',5.6,2.6]],bindingen:[[0,1],[1,2]],trilling:[[.8,.7],[0,-.5],[-.8,.7]],strek:[[-.9,.8],[0,-.6],[.9,.8]],broeikas:true},
  n2:{f:'N₂',naam:'stikstof',atomen:[['N',-3.3,0],['N',3.3,0]],bindingen:[[0,1]],trilling:[[0,0],[0,0]],strek:[[0,0],[0,0]],broeikas:false},
  o2:{f:'O₂',naam:'zuurstof',atomen:[['O',-3.3,0],['O',3.3,0]],bindingen:[[0,1]],trilling:[[0,0],[0,0]],strek:[[0,0],[0,0]],broeikas:false},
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
export function molSVG(soort,schaal=1,{trilling=0,gloed=false,id='',vorm='buig'}={}){
  const M=MOLECULEN[soort],T=vorm==='strek'?M.strek:M.trilling,p=M.atomen.map(([e,x,y],i)=>[e,(x+T[i][0]*trilling)*schaal,(y+T[i][1]*trilling)*schaal]);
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
/* streepjes op de thermometer: de uitkomst van ijkThermometer(), afgerond. Het rekenmodel zelf kent geen °C; de graden bij
   de streepjes komen uit kern.js (IJKPUNTEN) en worden via maakDampkring({graden}) meegegeven. */
export const THERMO_STREEP=[['geen gas',17.6],['ijstijd',20.1],['1750',23.6],['nu',25.4],['meer',28.1]];
export const kwikHoogte=E=>Math.max(6,Math.min(96,6+90*(E-GRENS.laag)/(GRENS.hoog-GRENS.laag)));
export function ijkThermometer(){
  const E=inst=>{let som=0;for(let k=0;k<3;k++){let s=12345+k*7;const M=maakModel({rng:()=>((s=(s*16807)%2147483647)/2147483647)});M.zet(inst);M.loop(120);let e=0;for(let i=0;i<60;i++){M.loop(1);e+=M.E;}som+=e/60;}return som/3;};
  return {geen:E({stap:2,co2:0,ch4:false,n2o:false}),ijstijd:E({stap:5,co2:-1,ch4:false,n2o:false}),jaar1750:E({stap:5,co2:0}),nu:E({stap:5,co2:1}),meer:E({stap:5,co2:2})};
}

/* graden: °C per streepje, bijvoorbeeld {'1750':14}; temperatuur: inst => tekst onder het beeld ('' = niets tonen) */
export function maakDampkring(el,{beeldmap='./',graden={},temperatuur=null}={}){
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
    <g class="thermo" transform="translate(452 196)"><rect x="0" y="0" width="16" height="104" rx="8" fill="#fff" stroke="#1d211c"/><rect class="kwik" x="2" y="100" width="12" height="2" rx="6" fill="#dc2626"/>${THERMO_STREEP.map(([t,E])=>{const y=(100-kwikHoogte(E)).toFixed(1),d=t==='nu'?1:t==='1750'?6:4,c=graden[t];return `<line x1="-5" x2="3" y1="${y}" y2="${y}" stroke="#fff" stroke-width="1.6"/><text x="-8" y="${(+y+d).toFixed(1)}" text-anchor="end" font-size="11" fill="#fff" stroke="#0b1530" stroke-width="3" paint-order="stroke">${t}${c===undefined?'':`<tspan font-weight="700"> ${String(c).replace('-','−')} °C</tspan>`}</text>`;}).join('')}${Object.keys(graden).length?'<text x="16" y="-6" text-anchor="end" font-size="10" fill="#fff" stroke="#0b1530" stroke-width="3" paint-order="stroke">schatting</text>':''}</g>
  </svg>
  <div class="dkpanel">
    <div class="dklegenda" aria-hidden="true"><span><svg viewBox="-12 -6 24 12" width="30" height="15"><path d="${GOLF.zon}" fill="none" stroke="${GOLFKLEUR.zon}" stroke-width="2.4"/></svg>zonlicht</span><span><svg viewBox="-12 -6 24 12" width="30" height="15"><path d="${GOLF.ir}" fill="none" stroke="${GOLFKLEUR.ir}" stroke-width="2.4"/></svg>warmte (infrarood)</span></div>
    <p class="dktemp" hidden><b>Temperatuur:</b> <span class="dkgraden"></span> <span class="dknoot">(schatting, geen voorspelling)</span></p>
    <div class="dkbalans" hidden><b>Energie</b>
      <span class="r">erin</span><span class="balk"><i class="erin"></i></span>
      <span class="r">eruit</span><span class="balk"><i class="eruit"></i></span>
      <span class="oordeel" style="grid-column:1/-1"></span></div>
    <div class="dkteller" hidden><b>Uitgezonden door broeikasgassen</b><span>↑ omhoog: <b class="op">0</b></span><span>↓ terug naar de aarde: <b class="neer">0</b></span></div>
  </div>`;
  const svg=el.querySelector('svg'),gMol=svg.querySelector('.mols'),gGolf=svg.querySelector('.golven'),kwik=svg.querySelector('.kwik'),thermo=svg.querySelector('.thermo');
  const P={balans:el.querySelector('.dkbalans'),teller:el.querySelector('.dkteller'),erin:el.querySelector('i.erin'),eruit:el.querySelector('i.eruit'),oordeel:el.querySelector('.oordeel'),op:el.querySelector('.op'),neer:el.querySelector('.neer'),temp:el.querySelector('.dktemp'),graden:el.querySelector('.dkgraden')};
  let Es=M.E,tellen={erin:ZONSTROOM,eruit:ZONSTROOM},vorig={erin:0,eruit:0},klokPanel=0,draait=false,raf=0,laatst=0;
  function teken(){
    gMol.innerHTML=M.mols.map(m=>`<g transform="translate(${m.x.toFixed(1)} ${m.y.toFixed(1)}) rotate(${m.hoek.toFixed(0)})">${molSVG(m.soort,1.2,{trilling:m.bezet?Math.sin(m.trilt*55):0,gloed:!!m.bezet})}</g>`).join('');
    gGolf.innerHTML=M.fotonen.map(f=>golfSVG(f.soort,f.x,f.y,Math.atan2(f.vy,f.vx))).join('');
    const h=kwikHoogte(Es);kwik.setAttribute('y',(100-h).toFixed(1));kwik.setAttribute('height',h.toFixed(1));
  }
  function panelen(dt){
    /* gemiddelde stroom erin en eruit over de laatste seconden */
    if(dt>.05){const k=Math.min(1,dt/6);tellen.erin+=((M.erin-vorig.erin)/Math.max(dt,1e-6)-tellen.erin)*k;tellen.eruit+=((M.eruit-vorig.eruit)/Math.max(dt,1e-6)-tellen.eruit)*k;vorig={erin:M.erin,eruit:M.eruit};}
    P.balans.hidden=M.stap<2;thermo.style.display=M.stap<2?'none':'';P.teller.hidden=M.stap<3;
    const max=ZONSTROOM*2;P.erin.style.width=Math.min(100,tellen.erin/max*100)+'%';P.eruit.style.width=Math.min(100,tellen.eruit/max*100)+'%';
    const r=tellen.eruit/tellen.erin;P.oordeel.textContent=r<.9?'Er gaat minder uit dan erin: de aarde warmt op.':r>1.1?'Er gaat meer uit dan erin: de aarde koelt af.':'Erin en eruit zijn ongeveer gelijk: de temperatuur blijft gelijk.';
    P.op.textContent=M.omhoog;P.neer.textContent=M.omlaag;
    const tt=temperatuur?temperatuur({...M.instelling,stap:M.stap}):'';P.temp.hidden=!tt;P.temp.querySelector('.dknoot').hidden=!tt.startsWith('≈');if(P.graden.textContent!==tt)P.graden.textContent=tt;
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

/* ---------- moleculen en straling (naar het idee van PhET Molecules and Light) ---------- */
export const STRALING={
  microgolf:{naam:'microgolven',kort:'Microgolven',kleur:'#d4d4d8',golf:'M-14 0 q3.5 -4 7 0 t7 0 t7 0 t7 0',energie:1},
  ir:{naam:'infrarood (warmte)',kort:'Infrarood',kleur:GOLFKLEUR.ir,golf:GOLF.ir,energie:2},
  zichtbaar:{naam:'zichtbaar licht',kort:'Zichtbaar licht',kleur:GOLFKLEUR.zon,golf:GOLF.zon,energie:3},
  uv:{naam:'uv-straling',kort:'Uv',kleur:'#c084fc',golf:'M-9 0 q1 -3 2 0 t2 0 t2 0 t2 0 t2 0 t2 0 t2 0 t2 0 t2 0',energie:4},
};
export const MOL_VOLGORDE=['n2','o2','co2','h2o','ch4','n2o','o3'];
/* wat gebeurt er? 'door' | 'draait' (sneller draaien) | 'trilt' (trillen) | 'breekt' (valt uit elkaar) */
const POLAIR=new Set(['h2o','n2o','o3']);
export function reactie(straling,mol){
  if(straling==='microgolf')return POLAIR.has(mol)?'draait':'door';
  if(straling==='ir')return MOLECULEN[mol].broeikas?'trilt':'door';
  if(straling==='uv')return mol==='o3'?'breekt':'door';
  return 'door';
}
export const REACTIETEKST={door:'gaat erdoorheen: het molecuul neemt niets op',draait:'wordt opgenomen: het molecuul gaat sneller draaien en zendt daarna een nieuw golfje uit, in een willekeurige richting',trilt:'wordt opgenomen: het molecuul gaat trillen en zendt daarna een nieuw golfje uit, in een willekeurige richting',breekt:'wordt opgenomen: het molecuul valt uit elkaar'};

export function maakMolecuulLab(el,{opTelling=()=>{}}={}){
  const W=360,H=200,MX=210,MY=100,SCH=3.4;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" xmlns="${NS}" aria-hidden="true" focusable="false">
    <defs><radialGradient id="gloedm"><stop offset="0" stop-color="#fb923c" stop-opacity=".9"/><stop offset="1" stop-color="#fb923c" stop-opacity="0"/></radialGradient></defs>
    <rect width="${W}" height="${H}" rx="10" fill="#0b1530"/>
    <g class="lamp" transform="translate(22 ${MY})"><rect x="0" y="-20" width="46" height="40" rx="8" fill="#e5e7eb" stroke="#94a3b8"/><path d="M46 -20 L60 -28 L60 28 L46 20 Z" fill="#cbd5e1" stroke="#94a3b8"/><circle class="lampkleur" cx="23" cy="0" r="9"/></g>
    <g class="mol"></g><g class="golven"></g>
    <text class="status" x="${W/2}" y="${H-12}" text-anchor="middle" font-size="13" fill="#e2e8f0"></text>
  </svg>`;
  const gMol=el.querySelector('.mol'),gGolf=el.querySelector('.golven'),status=el.querySelector('.status'),lamp=el.querySelector('.lampkleur');
  const S={vorm:'strek',straling:'ir',mol:'co2',golven:[],t:0,wacht:.3,bezet:0,soortBezet:null,fase:0,breuk:0,opgenomen:0,door:0,draait:false,raf:0,laatst:0};
  const rnd=(a,b)=>a+(b-a)*Math.random();
  function golfje(x,y,h){S.golven.push({x,y,vx:120*Math.cos(h),vy:120*Math.sin(h),soort:S.straling,nieuw:x>MX-30});}
  function stap(dt){
    S.t+=dt;S.wacht-=dt;
    if(S.wacht<=0&&!S.bezet&&!S.breuk&&!S.golven.some(g=>!g.nieuw)){golfje(82,MY,0);S.wacht=rnd(1.2,1.8);}
    if(S.bezet>0){S.bezet-=dt;S.fase+=dt;if(S.bezet<=0){S.bezet=0;golfje(MX,MY,rnd(0,2*Math.PI));S.wacht=Math.max(S.wacht,.6);}}
    if(S.breuk>0){S.breuk+=dt;if(S.breuk>3){S.breuk=0;S.wacht=.5;}}
    const blijf=[];
    for(const g of S.golven){g.x+=g.vx*dt;g.y+=g.vy*dt;
      if(!g.nieuw&&!g.gepasseerd&&g.x>=MX-6){const r=reactie(g.soort,S.mol);
        if(r==='door'){g.gepasseerd=true;S.door++;opTelling(S);}
        else{S.opgenomen++;opTelling(S);if(r==='breekt'){S.breuk=.001;}else{S.bezet=rnd(1,1.8);S.soortBezet=r;S.fase=0;if(r==='trilt')S.vorm=S.vorm==='buig'?'strek':'buig';}continue;}}
      if(g.x<-20||g.x>W+20||g.y<-20||g.y>H+20)continue;blijf.push(g);}
    S.golven=blijf;
  }
  function teken(){
    const st=STRALING[S.straling];lamp.setAttribute('fill',st.kleur);
    let mol='';
    if(S.breuk){/* O₃ → O₂ + O: de stukken bewegen uit elkaar en vervagen */
      const d=Math.min(1,S.breuk/1.2)*26,o=Math.max(0,1-Math.max(0,S.breuk-1.6)/1.2);
      mol=`<g opacity="${o.toFixed(2)}"><g transform="translate(${MX-d} ${MY+d*.5}) scale(${SCH}) rotate(-20)">${molSVG('o2',1)}</g><g transform="translate(${MX+d*1.2} ${MY-d*.6}) scale(${SCH})"><circle r="${STRAAL.O}" fill="${KLEUR.O}" stroke="#0b1530" stroke-width=".7"/></g></g>`;
      if(S.breuk>2.4)mol+=`<g opacity="${Math.min(1,(S.breuk-2.4)/.6).toFixed(2)}" transform="translate(${MX} ${MY}) scale(${SCH})">${molSVG(S.mol,1)}</g>`;
    }else{
      const tr=S.bezet&&S.soortBezet==='trilt'?Math.sin(S.fase*14):0,hoek=S.bezet&&S.soortBezet==='draait'?S.fase*360:0;
      mol=`<g transform="translate(${MX} ${MY}) rotate(${hoek.toFixed(0)}) scale(${SCH})">${molSVG(S.mol,1,{trilling:tr,gloed:!!S.bezet,id:'m',vorm:S.vorm})}</g>`;
    }
    gMol.innerHTML=mol;
    gGolf.innerHTML=S.golven.map(g=>`<path d="${STRALING[g.soort].golf}" transform="translate(${g.x.toFixed(1)} ${g.y.toFixed(1)}) rotate(${(Math.atan2(g.vy,g.vx)*180/Math.PI).toFixed(0)}) scale(1.4)" fill="none" stroke="${STRALING[g.soort].kleur}" stroke-width="2.2" stroke-linecap="round"/>`).join('');
    status.textContent=S.breuk?'Het ozonmolecuul valt uit elkaar: O₂ + O':S.bezet?(S.soortBezet==='trilt'?(S.vorm==='buig'?'Opgenomen: het molecuul trilt en buigt':'Opgenomen: het molecuul trilt en strekt'):'Opgenomen: het molecuul draait sneller'):'';
  }
  function tik(t){if(!S.draait)return;const dt=Math.min(.05,(t-S.laatst)/1000||0);S.laatst=t;stap(dt);teken();S.raf=requestAnimationFrame(tik);}
  const L={
    zet({straling=S.straling,mol=S.mol}={}){const anders=straling!==S.straling||mol!==S.mol;S.straling=straling;S.mol=mol;
      if(anders){S.golven=[];S.bezet=0;S.breuk=0;S.wacht=.3;S.opgenomen=0;S.door=0;opTelling(S);}teken();},
    /* stilstaand beeld (minder beweging): toon het golfje vlak vóór het molecuul en wat er daarna gebeurt */
    stil(){S.golven=[];const r=reactie(S.straling,S.mol);S.bezet=0;S.breuk=0;
      if(r==='door'){S.golven=[{x:MX+50,y:MY,vx:120,vy:0,soort:S.straling,gepasseerd:true}];}
      else if(r==='breekt'){S.breuk=1.2;}
      else{S.bezet=1;S.soortBezet=r;S.fase=.05;const h=-.9;S.golven=[{x:MX+40*Math.cos(h),y:MY+40*Math.sin(h),vx:120*Math.cos(h),vy:120*Math.sin(h),soort:S.straling,nieuw:true}];}
      S.golven.push({x:60+40,y:MY,vx:120,vy:0,soort:S.straling});teken();},
    speel(aan){if(aan===S.draait)return;S.draait=aan;cancelAnimationFrame(S.raf);if(aan){S.laatst=performance.now();S.raf=requestAnimationFrame(tik);}},
    stop(){S.draait=false;cancelAnimationFrame(S.raf);},
    get toestand(){return S;},
  };
  return L;
}
