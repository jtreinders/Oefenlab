/* Water als drie fasen, bij benadering bij normale luchtdruk.
   Kwalitatief deeltjesmodel: dezelfde H₂O-moleculen, geen tijd- of lengteschaal
   en geen verandering aan het warmtemodel van de branderproef. */
export const BAK={x0:36,x1:504,y0:74,y1:343};
export const AANTAL=36;
const SPACING=26, LINE=SPACING*Math.sqrt(3), PI2=2*Math.PI;
const klem=(x,a,b)=>Math.max(a,Math.min(b,x));
const meng=(a,b,t)=>a+(b-a)*t;
const rad=9;
function rng(seed) { let x=seed;return ()=>((x=x*16807%2147483647)/2147483647); }
const rijen=(()=>{
  const punten=new Map();
  for(let rij=-4;rij<=4;rij++)for(let kol=-5;kol<=5;kol++){
    const x=kol*SPACING*1.5,y=(rij+((kol&1)?.5:0))*LINE;
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3,px=x+Math.cos(a)*SPACING,py=y+Math.sin(a)*SPACING;
      punten.set(Math.round(px*100)+','+Math.round(py*100),{x:px,y:py,h:a+.25});
    }
  }
  const p=[...punten.values()].sort((a,b)=>Math.hypot(a.x*.76,a.y)-Math.hypot(b.x*.76,b.y)).slice(0,AANTAL);
  const top=Math.max(...p.map(a=>a.y));
  return p.map(a=>({x:a.x+270,y:a.y+BAK.y1-19-top,h:a.h}));
})();
const links=[];
for(let i=0;i<rijen.length;i++)for(let j=i+1;j<rijen.length;j++)if(Math.abs(Math.hypot(rijen[i].x-rijen[j].x,rijen[i].y-rijen[j].y)-SPACING)<.01)links.push([i,j]);

export function fasesBij(T){
  if(T<0)return ['vast'];
  if(T===0)return ['vast','vloeibaar'];
  if(T<100)return ['vloeibaar'];
  if(T===100)return ['vloeibaar','gas'];
  return ['gas'];
}
const faseVoor=(fasen,i)=>fasen.length===1?fasen[0]:fasen[Number(i>=AANTAL/2)];
const snelheid=(fase,T)=>fase==='gas'?klem(112+(T-100)*1.25,85,184):klem(32+T*.26,25,66);

function beginPlek(fase,i,R,al){
  if(fase==='vast')return {...rijen[i]};
  const gas=fase==='gas', xb=gas?54:100, xe=gas?486:440, yb=gas?94:249, ye=gas?325:328;
  const min=gas?30:19;
  // Trek ruimtelijk verspreide posities; een gas is geen uitvergroot rooster.
  let beste=null, groot=-1;
  for(let pog=0;pog<180;pog++){
    const p={x:meng(xb,xe,R()),y:meng(yb,ye,R()),h:R()*PI2};
    const afstand=al.reduce((a,q)=>Math.min(a,Math.hypot(p.x-q.x,p.y-q.y)),Infinity);
    if(afstand>=min)return p;
    if(afstand>groot){groot=afstand;beste=p;}
  }
  return beste;
}
function hervatRichting(p,richting,s){
  p.vx=Math.cos(richting)*s; p.vy=Math.sin(richting)*s;
}
export function maakFaseModel(T=20,seed=1829){
  const R=rng(seed), fasen=fasesBij(T);
  const deeltjes=[];
  for(let i=0;i<AANTAL;i++){
    const doel=faseVoor(fasen,i), positie=beginPlek(doel,i,R,deeltjes);
    const p={...positie,doel,vx:0,vy:0,w:(R()-.5)*5,o:R()*PI2};
    hervatRichting(p,R()*PI2,snelheid(doel,T)*(.7+R()*.6));
    deeltjes.push(p);
  }
  return {T,fasen,deeltjes,R,t:0};
}
export function stelFaseTemperatuur(m,T){
  if(!Number.isFinite(T))return;
  T=klem(T,-40,140);
  m.T=T;
  m.fasen=fasesBij(T);
  m.deeltjes.forEach((p,i)=>{
    const nieuw=faseVoor(m.fasen,i);
    if(p.doel===nieuw)return;
    const a=nieuw==='gas'?(-2.6+m.R()*2):(m.R()*PI2);
    hervatRichting(p,a,snelheid(nieuw,T)*(.7+m.R()*.5));
    p.doel=nieuw;
  });
}
function bots(a,b,min,energie){
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
  if(d>=min)return;
  const nx=d>1e-8?dx/d:1,ny=d>1e-8?dy/d:0;
  const overlap=(min-d)/2;
  a.x-=nx*overlap;a.y-=ny*overlap;b.x+=nx*overlap;b.y+=ny*overlap;
  const samen=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;
  if(samen>0){
    const j=samen*energie;
    a.vx-=j*nx;a.vy-=j*ny;b.vx+=j*nx;b.vy+=j*ny;
  }
}
function randen(p,x0,x1,y0,y1){
  if(p.x<x0){p.x=x0;p.vx=Math.abs(p.vx);}else if(p.x>x1){p.x=x1;p.vx=-Math.abs(p.vx);}
  if(p.y<y0){p.y=y0;p.vy=Math.abs(p.vy);}else if(p.y>y1){p.y=y1;p.vy=-Math.abs(p.vy);}
}
export function stapFaseModel(m,dt){
  if(!Number.isFinite(dt)||dt<=0)return;
  dt=Math.min(.05,dt);
  m.t+=dt;
  const P=m.deeltjes;
  P.forEach((p,i)=>{
    if(p.doel==='vast'){
      const a=rijen[i], tr=meng(.55,1.65,klem((m.T+40)/40,0,1));
      const q=1-Math.exp(-7*dt);
      p.x=meng(p.x,a.x+Math.sin(m.t*10+p.o)*tr,q);
      p.y=meng(p.y,a.y+Math.cos(m.t*9+p.o)*tr,q);
      p.h=meng(p.h,a.h+Math.sin(m.t*9+p.o)*.08,q);
      return;
    }
    const gas=p.doel==='gas', lim=snelheid(p.doel,m.T);
    if(!gas){
      p.vx+=(m.R()-.5)*57*dt;
      p.vy+=(m.R()-.5)*68*dt+(p.y<BAK.y1-105?140:1)*dt;
    }
    const l=Math.hypot(p.vx,p.vy)||1, norm=meng(1,klem(lim/l,.55,2),1-Math.exp(-dt*(gas?.9:1.55)));
    p.vx*=norm;p.vy*=norm;
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.h+=p.w*dt*(gas?1.5:.82);
    randen(p,BAK.x0+rad,BAK.x1-rad,BAK.y0+rad,BAK.y1-rad);
  });
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
    const a=P[i],b=P[j];
    if(a.doel!=='vast'&&b.doel!=='vast')bots(a,b,a.doel==='gas'||b.doel==='gas'?18:23,.94);
    else if(a.doel!==b.doel){
      const gebonden=a.doel==='vast'?a:b, vrij=gebonden===a?b:a;
      const dx=vrij.x-gebonden.x,dy=vrij.y-gebonden.y,d=Math.hypot(dx,dy);
      if(d<20){const nx=d>.001?dx/d:1,ny=d>.001?dy/d:0;
        vrij.x=gebonden.x+nx*20;vrij.y=gebonden.y+ny*20;
        const naar=vrij.vx*nx+vrij.vy*ny;if(naar<0){vrij.vx-=1.85*naar*nx;vrij.vy-=1.85*naar*ny;}
      }
    }
  }
  for(const p of P)randen(p,BAK.x0+rad,BAK.x1-rad,BAK.y0+rad,BAK.y1-rad);
}
export function faseBanden(m){
  if(!m.fasen.includes('vast'))return [];
  return links.filter(([i,j])=>m.deeltjes[i].doel==='vast'&&m.deeltjes[j].doel==='vast');
}

/* In het bestaande vergrootglas: vloeistof wisselt buren, damp gaat
   rechtdoor tussen botsingen. Blijft dezelfde punten aan de 3D-weergave leveren. */
export function stapRondeLoep(P,dt,r,T,gas=false,R=Math.random){
  const v=Math.sqrt(klem(T+273,180,430)/293), bes=gas?115:44;
  for(const p of P){
    const snel=Math.hypot(p.vx,p.vy);
    if(snel<.5)hervatRichting(p,R()*PI2,bes*v);
    if(!gas){
      p.vx+=(R()-.5)*118*dt;
      p.vy+=(R()-.5)*118*dt;
    }
    const l=Math.hypot(p.vx,p.vy)||1,scale=meng(1,klem(bes*v/l,.35,2),1-Math.exp(-dt*2));
    p.vx*=scale;p.vy*=scale;p.x+=p.vx*dt;p.y+=p.vy*dt;p.h+=p.w*dt*v;
  }
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)bots(P[i],P[j],gas?17:20,.95);
  for(const p of P){
    const d=Math.hypot(p.x,p.y);
    if(d>r){
      const nx=p.x/d,ny=p.y/d,uit=p.vx*nx+p.vy*ny;
      p.x=nx*r;p.y=ny*r;
      if(uit>0){p.vx-=1.88*uit*nx;p.vy-=1.88*uit*ny;}
    }
  }
}
