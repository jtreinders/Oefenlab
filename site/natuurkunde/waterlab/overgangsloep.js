/* Kwalitatieve doorsnede. De massa's en temperatuur komen uit de branderproef;
   getekende afstanden, bewegingen en dichtheden staan niet op schaal. */
const TAU=2*Math.PI, R=72, N=24, BOVEN=-5;
const klem=(x,a,b)=>Math.max(a,Math.min(b,x));
const rng=seed=>()=>((seed=seed*16807%2147483647)/2147483647);
const hex=(()=>{
  const m=new Map(), d=24;
  for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)for(let k=0;k<6;k++){
    const a=k*TAU/6,x=i*d*1.5+d*Math.cos(a),y=(j+(i&1)*.5)*d*Math.sqrt(3)+d*Math.sin(a);
    m.set(Math.round(x*10)+','+Math.round(y*10),{x,y,h:a+.25});
  }
  return [...m.values()].filter(p=>Math.hypot(p.x,p.y)<66)
    .sort((a,b)=>Math.hypot(a.x,a.y)-Math.hypot(b.x,b.y)).slice(0,N);
})();
const buren=[];
for(let i=0;i<hex.length;i++)for(let j=i+1;j<hex.length;j++)
  if(Math.abs(Math.hypot(hex[i].x-hex[j].x,hex[i].y-hex[j].y)-24)<.1)buren.push([i,j]);

function rand(p,minY=-R,maxY=R,r=R) {
  const d=Math.hypot(p.x,p.y);
  if(d>r){const x=p.x/d,y=p.y/d,u=p.vx*x+p.vy*y;
    p.x=x*r;p.y=y*r;if(u>0){p.vx-=1.9*u*x;p.vy-=1.9*u*y;}}
  if(p.y<minY){p.y=minY;p.vy=Math.abs(p.vy);}
  if(p.y>maxY){p.y=maxY;p.vy=-Math.abs(p.vy);}
  const xMax=Math.sqrt(Math.max(0,r*r-p.y*p.y));
  p.x=klem(p.x,-xMax,xMax);
}
function bots(a,b,min=15) {
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
  if(d>=min)return;
  const x=d>.01?dx/d:1,y=d>.01?dy/d:0,u=(a.vx-b.vx)*x+(a.vy-b.vy)*y;
  const q=(min-d)/2;a.x-=q*x;a.y-=q*y;b.x+=q*x;b.y+=q*y;
  if(u>0){a.vx-=u*x;a.vy-=u*y;b.vx+=u*x;b.vy+=u*y;}
}
function nieuwDeeltje(i,x,y,R) {
  const a=R()*TAU,s=20+R()*28;
  return {i,x,y,h:R()*TAU,z:(R()-.5)*26,vx:Math.cos(a)*s,vy:Math.sin(a)*s,w:(R()-.5)*3,o:R()*TAU,fase:'water',spoor:0};
}
export function nieuweOvergangsloep() {
  const R=rng(5089);
  return {R,t:0,losOver:.55,verdamping:0,nIjs:-1,
    bulk:Array.from({length:hex.length},(_,i)=>nieuwDeeltje(i,((i%6)-2.5)*19,(Math.floor(i/6)-1.5)*25,R)),
    grens:Array.from({length:18},(_,i)=>{
      const p=nieuwDeeltje(i,((i%6)-2.5)*19,9+Math.floor(i/6)*19,R);
      if(i<2){p.fase='damp';p.x=22-i*57;p.y=-40+i*18;p.vy=-37;p.vx=i?32:-23;}
      return p;
    })};
}
function ijsPlek(p,n,t,tril) {
  const a=hex[p.i], mix=n<hex.length;
  const y=mix?-30*(1-n/hex.length)-12:0;
  const sch=mix?.84:1;
  p.x=a.x*sch+tril*Math.sin(t*9+p.o);
  p.y=a.y*sch+y+tril*Math.cos(t*10+p.o);
  p.h=a.h+tril*.06*Math.sin(t*8+p.o);
}
export function stelLoep(m,S,water,stil=false) {
  const fractie=klem(S.ijs/Math.max(1,S.ijs+water),0,1);
  // Zolang er fysiek twee fasen zijn blijven beide herkenbaar, ook aan het eind.
  const n=water<.015?hex.length:S.ijs<.015?0:klem(Math.round(hex.length*fractie),1,hex.length-1);
  if(n!==m.nIjs||stil)for(const p of m.bulk){
    if(p.i<n){p.fase='ijs';ijsPlek(p,n,m.t,0);}
    else if(p.fase==='ijs'){
      // Loslaten daar waar het molecuul al zit; geen sprong naar een tweede deeltjesgroep.
      p.fase='water';p.vx=(m.R()-.5)*50;p.vy=(m.R()-.35)*34;
      if(stil){p.x=((p.i%6)-2.5)*18;p.y=(Math.floor(p.i/6)-1.5)*19+(n?34:0);rand(p);}
    }
  }
  if(n===0&&m.nIjs!==0)for(const p of m.bulk)rand(p,-57,57,57);
  m.nIjs=n;
  m.water=water>=.015;
  m.heet=S.T>=99.9&&S.gas&&!S.droog;
}
function vloeistof(P,dt,T,m,minY,sneeuw=[],r=R) {
  const snelheid=38*Math.sqrt(klem(T+273,210,400)/293);
  for(const p of P){
    p.vx+=(m.R()-.5)*100*dt;
    p.vy+=(m.R()-.5)*100*dt;
    const snel=Math.hypot(p.vx,p.vy)||1, c=1+(klem(snelheid/snel,.45,2)-1)*dt*1.9;
    p.vx*=c;p.vy*=c;p.x+=p.vx*dt;p.y+=p.vy*dt;p.h+=p.w*dt;
  }
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)bots(P[i],P[j]);
  for(const a of P)for(const b of sneeuw){
    const dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);
    if(d>0&&d<15){a.x=b.x+15*dx/d;a.y=b.y+15*dy/d;}
  }
  P.forEach(p=>rand(p,Math.max(minY,-r),r,r));
}
export function stapOvergangsloep(m,dt,S,water) {
  if(!(dt>0&&Number.isFinite(dt)))return;
  dt=Math.min(.05,dt);
  stelLoep(m,S,water);
  m.t+=dt;
  const vaste=m.bulk.filter(p=>p.fase==='ijs');
  vaste.forEach(p=>ijsPlek(p,m.nIjs,m.t,klem((S.T+35)/30,.25,1)*1.3));
  vloeistof(m.bulk.filter(p=>p.fase==='water'),dt,S.T,m,-R,vaste,m.nIjs===0?57:R);
  if(!m.water)return;
  const vloeibaar=m.grens.filter(p=>p.fase==='water');
  vloeistof(vloeibaar,dt,S.T,m,BOVEN);
  m.losOver-=dt;
  if(m.losOver<=0&&m.grens.filter(p=>p.fase==='damp').length<(m.heet?5:3)){
    // De tekenkap zet dichtbij het oppervlak een snel, opwaarts molecuul
    // voort als damp. Geen willekeurige omzetting midden in de vloeistof.
    const top=vloeibaar.filter(p=>p.y<BOVEN+14&&p.vy<-5).sort((a,b)=>a.vy-b.vy)[0];
    if(top){
      top.fase='over';top.vy=-Math.max(51,Math.abs(top.vy));top.vx*=.56;
      top.beginX=top.x;top.beginY=top.y;top.spoor=1.1;
      m.losOver=m.heet?.65:klem(1.95-S.T*.011,.9,2.1);
    }
  }
  for(const p of m.grens){
    if(p.fase==='water')continue;
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.h+=p.w*dt*1.3;p.spoor=Math.max(0,p.spoor-dt);
    if(p.fase==='over'&&p.y<BOVEN){p.fase='damp';m.verdamping++;}
    if(Math.hypot(p.x,p.y)>R+9){
      // Dit is een open kijkvenster, geen gesloten doos. Een afgevoerd
      // dampdeeltje verdwijnt uit beeld; vers water stroomt onderaan in.
      p.fase='water';p.spoor=0;p.x=(m.R()-.5)*62;p.y=Math.sqrt(R*R-p.x*p.x)+8;
      p.vx=(m.R()-.5)*37;p.vy=-29;
    }
  }
}
export function loepBeeld(m,kijk) {
  if(kijk==='oppervlak'||kijk==='lucht'){
    const lucht=kijk==='lucht';
    const deeltjes=m.water ? (lucht ? m.grens.filter(p=>p.fase==='damp') : m.grens) : [];
    return {soort:m.water?kijk:'leeg',deeltjes,buren:[],lijn:m.water&&!lucht?BOVEN:null,
      titel:!m.water?'geen vloeibaar water':lucht?'waterdamp boven het water':'aan het wateroppervlak',
      bijschrift:!m.water?'Het oppervlak verschijnt zodra er vloeibaar water is.':lucht?'Alleen H₂O getekend; luchtdeeltjes zijn weggelaten.':m.heet?'Ook binnenin ontstaan dampbellen.':'Ook onder 100 °C ontsnapt water als damp.'};
  }
  return {soort:m.nIjs===hex.length?'ijs':m.nIjs>0?'smelten':'water',deeltjes:m.bulk,buren:buren.filter(([a,b])=>a<m.nIjs&&b<m.nIjs),lijn:null,
    titel:m.nIjs===hex.length?'ijs':m.nIjs>0?'ijs en vloeibaar water':'vloeibaar water',
    bijschrift:m.nIjs===hex.length?'De moleculen trillen in het open rooster.':m.nIjs>0?'De ijsrand smelt; H₂O blijft H₂O.':'De moleculen zitten dicht bij elkaar en wisselen van buren.'};
}
