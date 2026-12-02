/* =====================================================================
   deeltjes.js – het bewegende deeltjesvat van Oefenlab (zie LABSTIJL.md §8)
   Overgenomen uit het Titreerlab en Buffers: zelfde deeltjes, kleuren en beweging.

   Gebruik (ES-module):
     import {Box, maakBuffervenster, hLabel, zetHModus} from '../gedeeld/deeltjes.js';
     const vat = maakBuffervenster(document.querySelector('canvas'));
     vat.sync({hz:10, z:10, h:0, oh:0, cl:0, na:0});        // aantallen direct zetten
     vat.sync({hz:11, z:9,  h:0, oh:0, cl:1, na:0}, 'zuur'); // H⁺ vliegt naar Z⁻ (animatie)
     vat.zetKleur('#fbe887'); vat.pauzeer(true);

   Deeltjes: watermolecuul = rood met twee witte H'tjes · H⁺ = klein wit bolletje · H₃O⁺ = water met drie H'tjes ·
   OH⁻ = rood met één H · Cl⁻ = paars · Na⁺ = groen · zuurvorm HZ = blauw duo met H · basevorm Z⁻ = blauw duo met −.
   Een reactie krijgt een geel kringetje. Met "minder beweging" staan de deeltjes stil.

   Meer deeltjes (november 2026, voor het Zuren-en-basenlab; atoomkleuren uit LABSTIJL §8.2):
     zuren   hcl · hno3 · h2so4 · hac (azijnzuur)          zuurrest-ionen  no3 · so4 · ac (acetaat) · co3
     basen   oxide (O²⁻) · nh3 · co3 · oh                   overig          nh4 · h2 · co2 · o2 · suiker
     metaal-ionen  ca · mg · k · ba · fe (Fe²⁺) · zn · cu (Cu²⁺)
   Zoutenlab (november 2026): fe3 · al · ag · pb · hg · cd · sr · li en br · i · s2 (S²⁻) · f · po4
   Chemisch evenwicht (december 2026): no2 · n2o4 · i2 (jood) · hi · scn (SCN⁻) · fescn (FeSCN²⁺) · ne (edelgas)
   Elk deeltje heeft een naam en formule in DEELTJES; tekenIcoon(canvas,type) tekent een legenda-icoon.
   Extra gedrag per deeltje (zet het op het object dat add() teruggeeft):
     p.stijg = true  → stijgt op als gasbelletje en verdwijnt bovenin (H₂, CO₂)
     p.zink  = true  → zakt naar de bodem en blijft liggen (neerslag)
     p.drift = getal → beweegt zijwaarts met die snelheid in px/s (ionen naar een elektrode)
   Wil je nog een soort deeltje? Voeg een geval toe in tekenDeeltje(), in dezelfde tekenstijl.
   ===================================================================== */

const PR={w:7,cl:10,na:7.5,ac:6.5};
const MAX_BUFFER=40, MAX_ION=12, WATER=12;

let HMODE='h';
const HKEY='oefenlab_hmode';
try{if(localStorage.getItem(HKEY)==='h3o')HMODE='h3o';}catch(e){}
export const hLabel=()=>HMODE==='h'?'H⁺':'H₃O⁺';
export function zetHModus(m){HMODE=m==='h3o'?'h3o':'h';try{localStorage.setItem(HKEY,HMODE);}catch(e){}}
export function hModus(){return HMODE;}

const reduced=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}};

export class Box{
  constructor(canvas,{w=360,h=210}={}){
    this.cv=canvas;this.W=w;this.H=h;this.P=[];this.tint='#ffffff';this.paused=false;
    const dpr=Math.min(2,window.devicePixelRatio||1);
    canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.aspectRatio=`${w}/${h}`;
    this.ctx=canvas.getContext('2d');this.ctx.scale(dpr,dpr);this.rng=Math.random;this.onMeet=null;
  }
  add(type,x,y){const p={type,x:x??(14+this.rng()*(this.W-28)),y:y??(14+this.rng()*(this.H-28)),vx:(this.rng()-.5)*18,vy:(this.rng()-.5)*18,a:this.rng()*6.28,va:(this.rng()-.5)*1.2,ring:0,target:null};this.P.push(p);return p;}
  count(t){return this.P.filter(p=>p.type===t).length;}
  remove(p){const i=this.P.indexOf(p);if(i>=0)this.P.splice(i,1);}
  nearest(type,from,skip){let best=null,bd=1e9;for(const q of this.P){if(q.type!==type||skip?.has(q))continue;const d=(q.x-from.x)**2+(q.y-from.y)**2;if(d<bd){bd=d;best=q;}}return best;}
  step(dt){
    const still=this.paused||reduced();
    for(const p of [...this.P]){
      if(p.target&&(still||!this.P.includes(p.target))){const t=p.target;p.target=null;if(this.P.includes(t))this.onMeet?.(p,t);continue;}
      if(!still){
        p.vx+=(this.rng()-.5)*60*dt;p.vy+=(this.rng()-.5)*60*dt;const v=Math.hypot(p.vx,p.vy),m=22;if(v>m){p.vx*=m/v;p.vy*=m/v;}
        if(p.drift){p.vx=p.vx*.85+p.drift*.15;}
        if(p.stijg&&!p.target){p.vy=-34;p.vx*=.6;if(p.y<13){this.remove(p);continue;}}
        if(p.zink&&!p.target){p.vy=p.y>=this.H-12?0:26;p.vx*=.5;}
        if(p.target){const t=p.target,dx=t.x-p.x,dy=t.y-p.y,d=Math.hypot(dx,dy)||1;p.vx=dx/d*70;p.vy=dy/d*70;if(d<9){p.target=null;this.onMeet?.(p,t);continue;}}
        p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;
      }
      if(p.x<10){p.x=10;p.vx=Math.abs(p.vx);}if(p.x>this.W-10){p.x=this.W-10;p.vx=-Math.abs(p.vx);}
      if(p.y<10){p.y=10;p.vy=Math.abs(p.vy);}if(p.y>this.H-10){p.y=this.H-10;p.vy=-Math.abs(p.vy);}
      p.ring=Math.max(0,p.ring-dt*(still?0.15:0.35));
    }
    this.draw();
  }
  draw(){
    const c=this.ctx;c.clearRect(0,0,this.W,this.H);
    c.fillStyle=this.tint;c.fillRect(0,0,this.W,this.H);
    c.strokeStyle='#1d211c';c.lineWidth=2.5;c.strokeRect(1.5,1.5,this.W-3,this.H-3);
    const ball=(x,y,r,fill,stroke)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=fill;c.fill();c.lineWidth=1.4;c.strokeStyle=stroke||'#1d211c';c.stroke();};
    const hball=(x,y)=>{c.beginPath();c.arc(x,y,2.8,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=1.3;c.strokeStyle='#1d211c';c.stroke();};
    const ring=p=>{if(p.ring>0){c.beginPath();c.arc(p.x,p.y,14,0,7);c.lineWidth=2.2;c.strokeStyle=`rgba(240,180,20,${Math.min(1,p.ring*1.4)})`;c.stroke();}};
    // H₃O⁺-weergave: elk los H⁺ hangt aan het dichtstbijzijnde watermolecuul
    const h3o=new Map();
    if(HMODE==='h3o'){const used=new Set();this.P.filter(p=>p.type==='h'&&!p.target).forEach(h=>{const w=this.nearest('h2o',h,used);if(w){used.add(w);h3o.set(w,h);}});}
    const hidden=new Set(h3o.values());
    for(const p of this.P){
      if(hidden.has(p))continue;const {x,y,a}=p;const off=(ang,d)=>[x+Math.cos(a+ang)*d,y+Math.sin(a+ang)*d];
      if(h3o.has(p)){ball(x,y,PR.w,'#e8343c');hball(...off(-1.05,PR.w+2));hball(...off(1.05,PR.w+2));hball(...off(Math.PI,PR.w+2));
        c.fillStyle='#1d211c';c.font='700 10px system-ui,sans-serif';c.fillText('+',x+PR.w+3,y-PR.w+2);
        const hp=h3o.get(p);if(hp.ring>0){c.beginPath();c.arc(x,y,14,0,7);c.lineWidth=2.2;c.strokeStyle=`rgba(240,180,20,${Math.min(1,hp.ring*1.4)})`;c.stroke();}continue;}
      tekenStandaard(c,p);
      ring(p);
    }
  }
}


/* ---------- meer deeltjes: tekenen, namen en legenda ---------- */
const AK={C:'#4a4a4a',N:'#4d8fe0',O:'#e8343c',S:'#f1d03a',Cl:'#7a2d8f',I:'#8a4cc4',Fe:'#a9531f'}; // O en Cl zoals water en Cl⁻ in het vat
const ION={ca:['#e3a63b','2+'],mg:['#b9c6d3','2+'],k:['#e07b9b','+'],ba:['#6fb5a5','2+'],fe:['#d9824f','2+'],zn:['#93a1ae','2+'],cu:['#4aa3c9','2+'],
  fe3:['#a9531f','3+'],al:['#e9b3b3','3+'],ag:['#eef1f4','+'],pb:['#5f6873','2+'],hg:['#8ea2c8','2+'],cd:['#d8c06a','2+'],sr:['#e2574c','2+'],li:['#f3a3b5','+'],
  br:['#a8503a','−'],i:['#8a4cc4','−'],s2:['#f1d03a','2−'],f:['#b6e88f','−']};
export const DEELTJES={
  h2o:{naam:'watermolecuul',f:'H₂O'},h:{naam:'waterstof-ion',f:'H⁺'},oh:{naam:'hydroxide-ion',f:'OH⁻'},
  cl:{naam:'chloride-ion',f:'Cl⁻'},na:{naam:'natrium-ion',f:'Na⁺'},hz:{naam:'zwak zuur',f:'HZ'},z:{naam:'zuurrest-ion',f:'Z⁻'},
  hcl:{naam:'waterstofchloride',f:'HCl'},hno3:{naam:'salpeterzuur',f:'HNO₃'},h2so4:{naam:'zwavelzuur',f:'H₂SO₄'},hac:{naam:'azijnzuur',f:'HAc'},
  no3:{naam:'nitraat-ion',f:'NO₃⁻'},so4:{naam:'sulfaat-ion',f:'SO₄²⁻'},ac:{naam:'acetaat-ion',f:'Ac⁻'},co3:{naam:'carbonaat-ion',f:'CO₃²⁻'},
  oxide:{naam:'oxide-ion',f:'O²⁻'},nh3:{naam:'ammoniak',f:'NH₃'},nh4:{naam:'ammonium-ion',f:'NH₄⁺'},
  h2:{naam:'waterstof',f:'H₂'},co2:{naam:'koolstofdioxide',f:'CO₂'},o2:{naam:'zuurstof',f:'O₂'},suiker:{naam:'suikermolecuul',f:'C₁₂H₂₂O₁₁'},
  ca:{naam:'calcium-ion',f:'Ca²⁺'},mg:{naam:'magnesium-ion',f:'Mg²⁺'},k:{naam:'kalium-ion',f:'K⁺'},ba:{naam:'barium-ion',f:'Ba²⁺'},
  fe:{naam:'ijzer(II)-ion',f:'Fe²⁺'},zn:{naam:'zink-ion',f:'Zn²⁺'},cu:{naam:'koper(II)-ion',f:'Cu²⁺'},
  fe3:{naam:'ijzer(III)-ion',f:'Fe³⁺'},al:{naam:'aluminium-ion',f:'Al³⁺'},ag:{naam:'zilver-ion',f:'Ag⁺'},pb:{naam:'lood(II)-ion',f:'Pb²⁺'},
  hg:{naam:'kwik(II)-ion',f:'Hg²⁺'},cd:{naam:'cadmium-ion',f:'Cd²⁺'},sr:{naam:'strontium-ion',f:'Sr²⁺'},li:{naam:'lithium-ion',f:'Li⁺'},
  br:{naam:'bromide-ion',f:'Br⁻'},i:{naam:'jodide-ion',f:'I⁻'},s2:{naam:'sulfide-ion',f:'S²⁻'},f:{naam:'fluoride-ion',f:'F⁻'},po4:{naam:'fosfaat-ion',f:'PO₄³⁻'},
  no2:{naam:'stikstofdioxide',f:'NO₂'},n2o4:{naam:'distikstoftetraoxide',f:'N₂O₄'},i2:{naam:'jood',f:'I₂'},hi:{naam:'waterstofjodide',f:'HI'},
  scn:{naam:'thiocyanaat-ion',f:'SCN⁻'},fescn:{naam:'ijzer(III)thiocyanaat-ion',f:'FeSCN²⁺'},ne:{naam:'neonatoom (edelgas)',f:'Ne'},
};
// De vaste deeltjes van het Titreerlab en Buffers (ongewijzigd) en daarna de nieuwe.
export function tekenStandaard(c,p){
  const {x,y}=p,a=p.a||0,off=(ang,d)=>[x+Math.cos(a+ang)*d,y+Math.sin(a+ang)*d];
  const ball=(bx,by,r,fill,stroke)=>{c.beginPath();c.arc(bx,by,r,0,7);c.fillStyle=fill;c.fill();c.lineWidth=1.4;c.strokeStyle=stroke||'#1d211c';c.stroke();};
  const hball=(bx,by)=>{c.beginPath();c.arc(bx,by,2.8,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=1.3;c.strokeStyle='#1d211c';c.stroke();};
  switch(p.type){
    case 'h2o':ball(x,y,PR.w,'#e8343c');hball(...off(-0.9,PR.w+2));hball(...off(0.9,PR.w+2));break;
    case 'h':hball(x,y);break;
    case 'cl':ball(x,y,PR.cl,'#7a2d8f','#4d1a5c');break;
    case 'na':ball(x,y,PR.na,'#2d9a48','#1c6a30');break;
    case 'oh':ball(x,y,PR.w,'#e8343c');hball(...off(0,PR.w+2));break;
    case 'hz':ball(...off(Math.PI,5),PR.ac,'#2aa6d6','#17708f');ball(x,y,PR.ac,'#2aa6d6','#17708f');hball(...off(0,PR.ac+2.5));break;
    case 'z':ball(...off(Math.PI,5),PR.ac,'#2aa6d6','#17708f');ball(x,y,PR.ac,'#2aa6d6','#17708f');c.fillStyle='#1d211c';c.font='700 11px system-ui,sans-serif';c.fillText('−',...off(0,PR.ac+1));break;
    default:tekenDeeltje(c,p);
  }
}
// Tekent één nieuw deeltje p ({type,x,y,a}) op context c, in de stijl van het vat.
export function tekenDeeltje(c,p){
  const {x,y}=p,a=p.a||0,off=(ang,d,cx=x,cy=y)=>[cx+Math.cos(a+ang)*d,cy+Math.sin(a+ang)*d];
  const ball=(bx,by,r,fill,stroke)=>{c.beginPath();c.arc(bx,by,r,0,7);c.fillStyle=fill;c.fill();c.lineWidth=1.4;c.strokeStyle=stroke||'#1d211c';c.stroke();};
  const hb=(bx,by)=>{c.beginPath();c.arc(bx,by,2.8,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=1.3;c.strokeStyle='#1d211c';c.stroke();};
  const lad=(t,dx,dy)=>{c.fillStyle='#1d211c';c.font='700 9.5px system-ui,sans-serif';c.fillText(t,x+dx,y+dy);};
  // centraal atoom met n zuurstofatomen eromheen (+ eventueel H's aan de buitenste O's)
  const ster=(kern,rk,n,nh,lading)=>{const ps=[];for(let i=0;i<n;i++){const q=off(i*2*Math.PI/n,rk+3.2);ps.push(q);}
    ps.forEach((q,i)=>{ball(...q,4.4,AK.O);if(i<nh)hb(...off(i*2*Math.PI/n,rk+9));});ball(x,y,rk,kern);if(lading)lad(lading,rk+5,-rk-1);};
  const t=p.type;
  if(ION[t]){const [k,l]=ION[t];ball(x,y,7.5,k);lad(l,7,-6);return;}
  switch(t){
    case 'hcl':ball(x,y,PR.cl,AK.Cl,'#4d1a5c');hb(...off(0,PR.cl+2));break;
    case 'no3':ster(AK.N,5,3,0,'−');break;
    case 'hno3':ster(AK.N,5,3,1,'');break;
    case 'so4':ster(AK.S,6,4,0,'2−');break;
    case 'h2so4':ster(AK.S,6,4,2,'');break;
    case 'co3':ster(AK.C,5,3,0,'2−');break;
    case 'po4':ster('#a77ce0',6,4,0,'3−');break;
    case 'ac':case 'hac':{const c1=off(Math.PI,4.5),c2=off(0,4.5);ball(...c1,5,AK.C);ball(...off(-0.9,6,...c2),4.2,AK.O);ball(...off(0.9,6,...c2),4.2,AK.O);ball(...c2,5,AK.C);
      if(t==='hac')hb(...off(1.2,11,...c2));else lad('−',10,-6);break;}
    case 'oxide':ball(x,y,PR.w,AK.O);lad('2−',PR.w+2,-PR.w);break;
    case 'nh3':case 'nh4':{const n=t==='nh3'?3:4;for(let i=0;i<n;i++)hb(...off(i*2*Math.PI/n+0.3,PR.w+2));ball(x,y,PR.w-.5,AK.N);if(t==='nh4')lad('+',PR.w+3,-PR.w);break;}
    case 'h2':hb(...off(Math.PI,2.6));hb(...off(0,2.6));break;
    case 'o2':ball(...off(Math.PI,3.6),4.6,AK.O);ball(...off(0,3.6),4.6,AK.O);break;
    case 'co2':ball(...off(Math.PI,7.4),4.4,AK.O);ball(...off(0,7.4),4.4,AK.O);ball(x,y,4.6,AK.C);break;
    case 'suiker':{c.beginPath();for(let i=0;i<6;i++){const q=off(i*Math.PI/3,9);i?c.lineTo(...q):c.moveTo(...q);}c.closePath();c.fillStyle='#e9e4d4';c.fill();c.lineWidth=1.4;c.strokeStyle='#1d211c';c.stroke();
      for(let i=0;i<6;i+=2)ball(...off(i*Math.PI/3,9),2.6,AK.O);break;}
    // chemisch evenwicht
    case 'no2':ball(...off(Math.PI/2-1.17,6.6),4.3,AK.O);ball(...off(Math.PI/2+1.17,6.6),4.3,AK.O);ball(x,y,5,AK.N);break;
    case 'n2o4':{const n1=off(Math.PI,4.2),n2=off(0,4.2);
      ball(...off(Math.PI-1,6.4,...n1),4.1,AK.O);ball(...off(Math.PI+1,6.4,...n1),4.1,AK.O);ball(...off(-1,6.4,...n2),4.1,AK.O);ball(...off(1,6.4,...n2),4.1,AK.O);
      ball(...n1,4.6,AK.N);ball(...n2,4.6,AK.N);break;}
    case 'i2':ball(...off(Math.PI,4.4),5.8,AK.I);ball(...off(0,4.4),5.8,AK.I);break;
    case 'hi':hb(...off(Math.PI,7));ball(...off(0,1.2),5.8,AK.I);break;
    case 'scn':ball(...off(Math.PI,7.2),4.6,AK.S);ball(x,y,3.9,AK.C);ball(...off(0,7),4.2,AK.N);lad('−',9,-6);break;
    case 'fescn':ball(...off(0,16.5),4.4,AK.S);ball(...off(0,9.8),3.8,AK.C);ball(...off(0,3.2),4.2,AK.N);ball(...off(Math.PI,5),7,AK.Fe);lad('2+',-14,-9);break;
    case 'ne':ball(x,y,4.5,'#d7dde3');break;
  }
}
// Legenda-icoon: tekent één stilstaand deeltje midden in een (klein) canvas.
export function tekenIcoon(canvas,type,{maat=26}={}){
  const dpr=Math.min(2,(typeof window!=='undefined'&&window.devicePixelRatio)||1);
  canvas.width=maat*dpr;canvas.height=maat*dpr;canvas.style.width=canvas.style.height=maat+'px';
  const c=canvas.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,maat,maat);
  tekenStandaard(c,{type,x:maat/2,y:maat/2,a:0});
}

// Hoeveel mol stelt één getekend deeltje voor? Minstens 1 mmol, en nooit meer dan 40 bufferdeeltjes.
export function eenheid(state){return Math.max(0.001,state.nTotal/MAX_BUFFER);}

// Doelaantallen uit de berekening (evaluate) en de toegevoegde sterke zuren en basen.
// opties: unit (mol per deeltje, standaard eenheid(state)), maxIon (hoeveel losse ionen hooguit).
export function doelAantallen(state,r,{unit,maxIon=MAX_ION}={}){
  const u=unit||eenheid(state),rond=n=>Math.max(0,Math.round(n/u+1e-9));
  const vrijH=Math.max(0,r.H*r.volume),vrijOH=Math.max(0,r.OH*r.volume);
  return{
    hz:Math.min(MAX_BUFFER,rond(r.acidMoles)),z:Math.min(MAX_BUFFER,rond(r.baseMoles)),
    h:Math.min(maxIon,rond(vrijH)),oh:Math.min(maxIon,rond(vrijOH)),
    cl:Math.min(maxIon,rond(state.strongAcid||0)),na:Math.min(maxIon,rond(state.strongBase||0))
  };
}

// Koppelt een Box aan de berekening en speelt de protonoverdracht af.
export function maakBuffervenster(canvas){
  const box=new Box(canvas);
  for(let i=0;i<WATER;i++)box.add('h2o');
  box.onMeet=(p,t)=>{
    if(p.type==='h'&&t.type==='z'){box.remove(p);t.type='hz';t.ring=1;}          // H⁺ + Z⁻ → HZ
    else if(p.type==='oh'&&t.type==='hz'){t.type='z';p.type='h2o';p.ring=1;t.ring=1;} // OH⁻ + HZ → Z⁻ + H₂O
    else if(p.type==='oh'&&t.type==='h'){box.remove(t);p.type='h2o';p.ring=1;}   // OH⁻ + H⁺ → H₂O
    else if(p.type==='h'&&t.type==='oh'){box.remove(p);t.type='h2o';t.ring=1;}
  };
  // Rond lopende animaties direct af, zodat de aantallen weer kloppen.
  function afronden(){for(const p of [...box.P]){if(p.target){const t=p.target;p.target=null;if(box.P.includes(t)&&box.P.includes(p))box.onMeet(p,t);}}}
  // Zet het aantal deeltjes van één soort op n; deeltjes die bij een animatie horen blijven staan.
  function zet(t,n,bezet){
    n=Math.max(0,n);
    while(box.count(t)<n){const p=box.add(t);if(t==='na'||t==='cl'){p.y=12+box.rng()*box.H*.25;p.vy=30;}}
    while(box.count(t)>n){const p=box.P.filter(q=>q.type===t&&!q.target&&!bezet.has(q)).pop();if(!p)break;box.remove(p);}
  }
  // Nieuwe ionen komen bovenin binnen en vliegen naar hun partner.
  function stuur(type,doelType,aantal,bezet){
    let gestuurd=0;
    for(let i=0;i<aantal;i++){
      const p=box.add(type,box.W/2+(i-(aantal-1)/2)*16,12);p.vy=40;
      const t=box.nearest(doelType,p,bezet);
      if(!t){box.remove(p);break;}
      bezet.add(t);p.target=t;gestuurd++;
    }
    return gestuurd;
  }
  // soort: 'zuur' of 'base' bij een toevoeging; anders worden de aantallen direct gelijkgezet.
  function sync(doel,soort){
    afronden();
    const bezet=new Set();
    if(soort==='zuur'){
      stuur('h','oh',Math.max(0,box.count('oh')-doel.oh),bezet);   // eerst vrije OH⁻ opmaken
      const k=stuur('h','z',Math.max(0,box.count('z')-doel.z),bezet); // H⁺ + Z⁻ → HZ
      zet('hz',doel.hz-k,bezet);
      const vrij=box.P.filter(p=>p.type==='h'&&!p.target).length,nieuw=Math.max(0,doel.h-vrij);
      for(let i=0;i<nieuw;i++){const p=box.add('h',box.W/2+i*14,12);p.vy=40;p.ring=1;}
      zet('cl',doel.cl,bezet);zet('na',doel.na,bezet);
      zet('h',doel.h+box.P.filter(p=>p.type==='h'&&p.target).length,bezet);
      zet('oh',doel.oh,bezet);zet('z',doel.z+k,bezet);
    }else if(soort==='base'){
      const vrijH=box.P.filter(p=>p.type==='h'&&!p.target).length;
      stuur('oh','h',Math.max(0,vrijH-doel.h),bezet);                 // eerst vrije H⁺ opmaken
      const k=stuur('oh','hz',Math.max(0,box.count('hz')-doel.hz),bezet); // OH⁻ + HZ → Z⁻ + H₂O
      zet('z',doel.z-k,bezet);
      const vrijOH=box.P.filter(p=>p.type==='oh'&&!p.target).length,nieuw=Math.max(0,doel.oh-vrijOH);
      for(let i=0;i<nieuw;i++){const p=box.add('oh',box.W/2+i*16,12);p.vy=40;p.ring=1;}
      zet('cl',doel.cl,bezet);zet('na',doel.na,bezet);
      zet('oh',doel.oh+box.P.filter(p=>p.type==='oh'&&p.target).length,bezet);
      zet('hz',doel.hz+k,bezet);
    }else{
      for(const t of ['hz','z','h','oh','cl','na'])zet(t,doel[t],bezet);
    }
    // ontstaan water houdt het venster rustig: hooguit 20 watermoleculen
    while(box.count('h2o')>20){const w=box.P.find(q=>q.type==='h2o'&&!q.ring&&!bezet.has(q))||box.P.find(q=>q.type==='h2o'&&!bezet.has(q));if(!w)break;box.remove(w);}
  }
  let last=0,raf=0;
  function frame(t){
    const dt=Math.min(.05,(t-(last||t))/1000);last=t;
    if(canvas.isConnected&&canvas.offsetParent!==null&&!document.hidden)box.step(dt);
    raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
  return{
    box,sync,
    zetKleur(k){box.tint=k||'#ffffff';box.draw();},
    pauzeer(aan){box.paused=!!aan;},
    gepauzeerd:()=>box.paused,
    stop(){cancelAnimationFrame(raf);}
  };
}
