import {color,bicycle,ratelstraal} from './tekenen.js';
import {cadence,gearing,bikeBrake,dynamics,ebike,elevation,ride} from './proeven.js';
import {clamp} from './model.js';
const {ink,metal,dark,paper,motion,force,electric,gold}=color;
const TAU=Math.PI*2;

// Eén schakel is overal even lang: de straal van elk tandwiel volgt uit het aantal tanden.
const STRAAL=1.5, SCHAKEL=TAU*STRAAL;

// Ketting als riem om schijven [x, y, straal, draairichting (1 = rechtsom, −1 = linksom)], in de looprichting.
// Elk recht stuk raakt beide schijven; zo kloppen de lus en de draairichting altijd met elkaar.
export function kettingpad(schijven){
  const n=schijven.length, van=[], naar=[];
  schijven.forEach(([x1,y1,r1,d1],i)=>{
    const [x2,y2,r2,d2]=schijven[(i+1)%n];
    const dx=x2-x1,dy=y2-y1,k=d1*r1-d2*r2,dd=dx*dx+dy*dy,l=Math.sqrt(dd-k*k);
    const ux=(l*dx-k*dy)/dd,uy=(l*dy+k*dx)/dd;
    van[i]=Math.atan2(-d1*ux,d1*uy);
    naar[(i+1)%n]=Math.atan2(-d2*ux,d2*uy);
  });
  const punten=[];
  schijven.forEach(([x,y,r,d],i)=>{
    const boog=(((van[i]-naar[i])*d)%TAU+TAU)%TAU, stappen=Math.max(1,Math.ceil(boog/0.12));
    for(let j=0;j<=stappen;j++){const a=naar[i]+d*boog*j/stappen;punten.push([x+r*Math.cos(a),y+r*Math.sin(a)]);}
  });
  return punten;
}

function chainLoop(d, schijven, phase){
  const {ctx}=d;
  const punten=kettingpad(schijven);
  const lengte=punten.reduce((som,[x,y],i)=>{const [a,b]=punten[(i+1)%punten.length];return som+Math.hypot(a-x,b-y);},0);
  const schakel=lengte/Math.round(lengte/SCHAKEL);
  d.stroke(punten,dark,8,true);
  ctx.save();ctx.setLineDash([schakel*0.58,schakel*0.42]);ctx.lineDashOffset=-(phase%1)*schakel;
  d.stroke(punten,'#c9d6dd',4.5,true);
  ctx.restore();
}

function drivetrain(d,p,s,outside,derailleur){
  if(outside){
    bicycle(d,160,247,1.42,s.wheel,s.wheel,s.angle);
    d.part(3,()=>d.flow([[163,243],[320,230],[340,250],[161,256],[163,243]],s.chain,motion));
    d.text(143,320,'Achterwiel');d.text(482,320,'Voorwiel');
    return;
  }
  const front=s.front*STRAAL, rear=s.rear*STRAAL;
  // De kooi met twee wieltjes van elf tanden: boven het leidwieltje, onder het spanwieltje.
  const klein=11*STRAAL, leid=[232,185+rear+klein+7], span=[leid[0]+17,leid[1]+44];
  const schijven=[[490,185,front,1],...(derailleur?[[...span,klein,1],[...leid,klein,-1]]:[]),[220,185,rear,1]];
  const boven=x=>185-rear-(front-rear)*(x-220)/270;
  d.stroke([[154,185],[555,185]],'#adc0d0',2);
  d.part(1,()=>{
    if(derailleur){
      d.gear(207,185,44,32,s.wheel,'#b5c7d6');
      d.gear(214,185,32,24,s.wheel,'#c7d5e0');
    }
    d.gear(220,185,rear-4,Math.round(s.rear),s.wheel);
    d.label(195,153,82,103,derailleur?'Cassette':'Achtertandwiel');
  });
  d.part(0,()=>{
    d.gear(490,185,front-4,Math.round(s.front),s.angle);
    d.at(490,185,s.angle,()=>{
      d.stroke([[0,0],[83,0]],dark,9);
      d.stroke([[83,-14],[83,14]],ink,8);
    });
    d.label(529,137,537,103,'Voorblad');
  });
  d.part(derailleur?2:3,()=>{
    if(derailleur){
      // De arm (parallellogram) schuift de kooi onder het gekozen kransje.
      d.stroke([[176,207],[196,leid[1]-22],leid],dark,9);
      d.label(186,227,62,250,'Derailleur');
    }
    const [vx,vy]=derailleur?[span[0],span[1]+klein]:[220,185+rear];
    d.label(400,vy+(185+front-vy)*(400-vx)/(490-vx),420,328,'Retourzijde',motion);
  });
  d.part(derailleur?3:2,()=>{
    chainLoop(d,schijven,s.chain);
    // Spanning in de trekzijde: het verschil tussen beide kettingdelen, bij de kettingproef plus de spanning in de retourzijde.
    const trek=gearing(s.front,s.rear,0,0.7,p.pedal).pull*(derailleur?1:1.04);
    d.krachten([trek],90)(305,106,trek,0);
    d.label(343,boven(343),301,72,'Trekzijde',force);
  });
  if(derailleur)d.part(4,()=>{
    // De ketting loopt achter het spanwieltje en voor het leidwieltje langs: het leidwieltje draait dus andersom.
    const draai=s.chain/11*TAU;
    d.gear(...leid,klein-4,11,-draai);
    d.gear(...span,klein-4,11,draai);
    d.stroke([leid,span],dark,7);
    d.label((leid[0]+span[0])/2,(leid[1]+span[1])/2,266,322,'Kooi');
  });
}

function gearbox(d,p,s,outside){
  if(outside){
    bicycle(d,160,256,1.32,s.carrier,s.ring,s.carrier);
    d.disk(160,256,26,null,motion,4);
    d.label(149,246,84,108,'Naaf');
    return;
  }
  const x=313,y=198;
  d.part(2,()=>{d.gear(x,y,122,72,s.ring,metal,true);d.label(x+103,y-83,470,76,'Ringwiel');});
  d.part(3,()=>{
    d.at(x,y,s.carrier,()=>{
      for(let i=0;i<3;i++)d.at(0,0,i*TAU/3,()=>d.stroke([[0,0],[82,0]],'#9bb2c4',17));
    });
    d.label(x+61,y+80,480,302,'Planeetdrager',motion);
  });
  d.part(1,()=>{
    for(let i=0;i<3;i++){
      const a=s.carrier+i*TAU/3;
      d.gear(x+Math.cos(a)*80,y+Math.sin(a)*80,38,24,2*s.planet+i*TAU/3+(p.mode===1?s.carrier:0),'#bfded7');
    }
    d.label(x-65,y+44,100,300,'Planeetwielen');
  });
  d.part(0,()=>{
    d.gear(x,y,38,24,p.mode===1?s.carrier:0,metal);
    d.label(x,y,110,88,p.mode===1?'Zon draait mee':'Zon staat vast');
  });
  if(p.torque){
    const a=0.85;
    const marks=Array.from({length:18},(_,i)=>{
      const phi=a+i*0.07;
      return [x+132*Math.cos(phi),y-132*Math.sin(phi)];
    });
    // Ring en drager draaien in elke stand rechtsom: boven naar rechts, onder naar links.
    marks.reverse();
    d.flow(marks,s.ring*5,force);
    d.arrow(...marks.at(-3),...marks.at(-1),force);
    d.arrow(x+66,y+57,x+37,y+57,motion);
  }
  d.arrow(480,159,480+Math.min(90,p.torque*1.2),159,force);
  d.text(478,143,['Ring → drager','Directe koppeling','Drager → ring'][p.mode],force);
}

function veer(d,[x1,y1],[x2,y2]){
  const l=Math.hypot(x2-x1,y2-y1),nx=(y1-y2)/l*3.5,ny=(x2-x1)/l*3.5;
  d.stroke(Array.from({length:8},(_,i)=>{const k=i/7,z=i===0||i===7?0:i%2?1:-1;return [x1+(x2-x1)*k+nx*z,y1+(y2-y1)*k+ny*z];}),gold,2);
}

function freewheel(d,p,s,outside){
  const delta=p.mode ? Math.max(0,s.inner-s.outer) : 0;
  const climb=(delta*p.engagement/TAU)%1;
  if(outside){
    d.wheel(335,198,134,s.inner);
    d.gear(335,198,50,p.engagement,s.outer);
    d.label(368,229,475,286,'Cassette op vrijloop');
    return;
  }
  const x=284,y=196;
  // Stand van de ratelring ten opzichte van de pallen, in tanden. Bij aandrijven staat de steile kant tegen de pal.
  const steek=TAU/p.engagement, tand=p.mode?(s.inner-s.outer)/steek:0;
  const tip=0.12, ring=s.outer+tand*steek+tip;
  const f=((-tand)%1+1)%1, raak=ratelstraal(114,p.engagement,f);
  d.part(0,()=>{d.gear(x,y,114,p.engagement,ring,'#bcccda',true,true);d.label(197,102,98,72,'Ratelring');});
  d.part(2,()=>{
    d.at(x,y,s.outer,()=>{d.disk(0,0,86,metal);d.disk(0,0,25,paper);d.stroke([[0,0],[65,0]],dark,5);});
    d.label(275,230,106,306,'Vrijlooplichaam');
  });
  d.part(1,()=>{
    if(!p.type){
      // De pal scharniert op het vrijlooplichaam. De punt volgt de tand; een veer duwt hem naar buiten.
      for(let i=0;i<3;i++)d.at(x,y,s.outer+Math.round(i*p.engagement/3)*steek,()=>{
        const punt=[(raak-1)*Math.cos(tip),(raak-1)*Math.sin(tip)], as=[74*Math.cos(-0.36),74*Math.sin(-0.36)];
        const rug=[(raak-9)*Math.cos(tip-0.01),(raak-9)*Math.sin(tip-0.01)];
        const m=[(punt[0]+as[0])/2,(punt[1]+as[1])/2];
        veer(d,[72*Math.cos(0.12),72*Math.sin(0.12)],[m[0]+2,m[1]+6]);
        d.stroke([[as[0]+7,as[1]-4],punt,rug,[as[0]-3,as[1]+8]],ink,1.8,true,'#e2af6a');
        d.disk(...as,6,dark);
      });
      d.label(337,222,462,263,'Geveerde pallen',gold);
    }else{
      d.gear(x,y,94,p.engagement,s.outer,'#dfba8a',true);
      d.gear(x,y,68,p.engagement,s.inner,metal);
      d.box(449,211,45,38,metal);
      d.box(511+climb*18,211,45,38,'#dfba8a');
      for(let i=0;i<4;i++){
        const y=216+i*8;
        d.stroke([[495,y],[505,y+3],[495,y+6]],ink,1.5,true,metal);
        const x=511+climb*18;
        d.stroke([[x,y],[x-10,y+3],[x,y+6]],ink,1.5,true,'#dfba8a');
      }
      d.arrow(553,266,521,266,motion);
      d.text(443,290,'Axiale beweging',motion);
    }
  });
  d.text(455,122,p.mode?'Relatieve beweging':'Ring en naaf gekoppeld',motion);
}

function brakes(d,p,s,outside){
  const a=bikeBrake(p);
  if(outside){
    bicycle(d,134,250,1.38,s.angle,s.angle,0);
    const achter=p.mass*9.81-a.frontLoad, pijl=d.krachten([a.frontLoad,achter],80);
    pijl(513,231,0,a.frontLoad);
    pijl(134,231,0,achter);
    d.label(514,205,490,123,'Rempunt');
    return;
  }
  const travel=clamp(p.lever/30,0,1)*18;
  d.part(1,()=>{
    d.wheel(225,201,120,s.angle);
    if(p.type){
      d.disk(225,201,57,'#b7c8d6',dark,2);
      if(s.started&&a.heat>0){
        const warmed=a.heat*(1-(s.v/(p.speed/3.6))**2);
        d.ctx.save();d.ctx.globalAlpha=clamp(warmed/140,0,0.8);
        d.disk(225,201,51,null,force,5);d.ctx.restore();
      }
      d.at(225,201,s.angle,()=>{for(let i=0;i<10;i++)d.at(0,0,i*TAU/10,()=>d.disk(44,0,4,paper));});
    }
    d.label(276,p.type?196:103,p.type?372:322,p.type?104:84,p.type?'Remschijf':'Velgflank');
  });
  // De rem op het wiel (#1418): het remblok zit op de velg of de klauw op de schijf.
  // Een gestippelde cirkel en lijnen verbinden die plek met de doorsnede rechts.
  const [rx,ry]=p.type?[279,201]:[225,84];
  d.part(0,()=>{
    if(p.type)d.box(rx-9,ry-17,18,34,'#d7a66f');
    else d.box(rx-15,ry-16,30,12,'#d7a66f');
  });
  d.ctx.save();d.ctx.setLineDash([5,5]);
  d.disk(rx,ry,26,null,dark,1.6);
  d.stroke([[rx+24,ry-10],[406,140]],dark,1.4);d.stroke([[rx+24,ry+10],[406,248]],dark,1.4);
  d.ctx.restore();
  d.part(0,()=>{
    d.box(476-travel,161,29,65,'#d7a66f');
    d.box(406+travel,161,29,65,'#d7a66f');
    d.box(439,134,31,119,metal);
    d.stroke([[450,145],[450,238]],dark,2);
    if(p.lever)d.arrow(389,187,426,187,force);
    d.label(494-travel,219,535,255,'Remblok',force);
  });
  d.part(2,()=>{
    if(p.type===2){
      d.actuator(348,168,62,travel*2,gold);
      d.ctx.save();d.ctx.translate(907,0);d.ctx.scale(-1,1);
      d.actuator(348,168,62,travel*2,gold);d.ctx.restore();
      d.stroke([[360,168],[360,137],[548,137],[548,168]],gold,4);
      d.label(543,137,552,99,'Vloeistofdruk',gold);
    }else{
      d.stroke([[389,226],[388+travel,185],[399,124],[452,93],[508,124],[514-travel,185],[516,225]],dark,5);
      d.stroke([[452,93],[452,56]],ink,3);
      d.label(452,69,485,62,'Remkabel');
    }
  });
  d.part(3,()=>{d.krachten([a.frontLoad],59)(227,267,0,a.frontLoad);if(p.lever)d.text(396,280,'Pijl remblok: niet op schaal',dark,13);d.text(242,342,'Remmen: meer gewicht op het voorwiel',force);});
}

function electricBike(d,p,s,outside){
  const a=ebike(p);
  d.ctx.save();d.ctx.translate(0,-14);
  bicycle(d,134,262,1.39,s.wheel,s.wheel,s.angle);
  d.part(0,()=>{
    d.at(336,165,0.65,()=>{d.box(-53,-12,106,24,'#cbb7e9',electric);if(!outside)for(let i=-43;i<43;i+=15)d.box(i,-8,11,16,'#e7dcf6',electric,2);});
    d.label(331,163,305,71,'Accu',electric);
  });
  // De ketting loopt mee met de trapas; bij een middenmotor helpt de motor op diezelfde trapas.
  d.part(3,()=>chainLoop(d,[[290,262,21,1],[134,262,11,1]],s.angle*21/SCHAKEL));
  d.part(1,()=>{
    d.box(322,209,46,22,metal,electric);
    if(a.target>0)d.flow([[339,162],[343,218],[p.motor?134:290,258]],s.flow,electric);
    d.label(354,219,401,179,'Regelaar',electric);
  });
  d.part(2,()=>{
    const x=p.motor?134:290;
    if(outside)d.disk(x,262,30,metal,electric,4);
    else d.motor(x,262,31,p.motor?s.wheel:s.angle);
    d.label(x,278,x+30,320,p.motor?'Naafmotor':'Middenmotor');
  });
  d.part(3,()=>{d.disk(313,257,8,paper,electric,3);d.label(313,257,385,279,p.sensor?'Rotatiesensor':'Koppelsensor');});
  d.ctx.restore();
}

function lean(d,p,s,outside){
  const a=dynamics(p);
  const x=202,y=311;const h=p.height*139;
  const gx=x+Math.sin(a.lean)*h,gy=y-Math.cos(a.lean)*h;
  d.stroke([[62,y],[380,y]],dark,3);
  d.at(x,y,a.lean,()=>{
    d.box(-11,-h*0.50,22,h*0.50,ink);
    d.stroke([[0,-h*0.43],[0,-h*0.79]],dark,8);
    d.stroke([[-38,-h*0.76],[38,-h*0.76]],ink,5);
    d.stroke([[0,-h*0.56],[0,-h*0.94]],ink,18);
    d.disk(0,-h*1.08,13,'#edc0a3');
  });
  d.part(0,()=>{d.disk(gx,gy,7,gold,ink);d.label(gx,gy,59,101,'Zwaartepunt',gold);});
  d.part(1,()=>{
    const Fz=p.mass*9.81, pijl=d.krachten([Fz,a.force],90);
    pijl(gx,gy,0,Fz);
    pijl(x,y,a.force,0);
    d.stroke([[gx,gy],[x,y]],'#9f8491',1.5);
    d.klik('Bandcontact',x,y);
    d.text(54,334,'Zwaartekracht en bandkracht',force,14);
  });
  d.part(3,()=>{
    const radius=48+1.6*p.radius;
    const cx=534,cy=176;
    d.disk(cx,cy,radius,null,'#91a7b9',18);
    d.disk(cx,cy,radius,null,paper,1);
    const angle=s.angle*0.62, px=cx+Math.cos(angle)*radius,py=cy+Math.sin(angle)*radius;
    d.at(px,py,angle+Math.PI/2,()=>{d.box(-12,-5,24,10,motion,motion);d.stroke([[9,-8],[9,8]],ink,3);});
    d.arrow(px,py,cx,cy,force,2);d.klik('Bochtbaan',cx,cy);
    d.text(459,289,'Bocht van boven',motion);d.text(459,309,'Pijl geeft alleen de richting',dark,13);
  });
  d.part(2,()=>{
    if(outside)return;
    const shift=p.trail*0.4;
    d.stroke([[530,303],[496+shift,340],[577,340]],dark,2);
    d.disk(496,340,4,motion);d.disk(496+shift,340,4,gold);
    d.text(535,325,'Naloop',ink,14);
  });
}

function road(d,p,s,outside){
  const xy=x=>[58+0.60*x,284-elevation(p,x)*2.65];
  const points=Array.from({length:81},(_,i)=>xy(i*12.5));
  d.part(3,()=>{
    d.stroke([[58,312],...points,[658,312]],'#86a99a',2,true,'#d5e8df');
    d.stroke(points,motion,4);
    for(let i=0;i<=4;i++)d.text(49+i*150,334,String(i*250)+' m',dark,14);
  });
  const [x,y]=xy(s.x);
  const bx=clamp(x,82,632);
  bicycle(d,bx-20,y-12,0.16,s.x,s.x,s.x,p.posture+1);
  d.disk(x,y,5,gold);
  if(outside)return;
  d.klik('Fiets op de heuvel',bx,y-20);
  const a=ride(p,s.x);
  const pijl=d.krachten([a.drag,a.roll,a.climb],80,'N',704,122);
  const parts=[['Lucht',a.drag,force],['Rol',a.roll,gold],['Helling',a.climb,motion]];
  parts.forEach(([name,value,ink],i)=>d.part(i,()=>{
    const x=105+i*220,y=76;
    d.text(x-38,y-15,name,ink);
    d.stroke([[x,y-8],[x,y+8]],dark);
    pijl(x,y,-value,0,ink);
    d.klik(['Luchtweerstand','Rolweerstand','Hellingskracht'][i],x,y);
  }));
}

// Knie van een been van heup tot voet: twee even lange botten, knie naar voren.
function knie([hx,hy],[vx,vy],bot){
  const dx=vx-hx,dy=vy-hy,L=Math.min(Math.hypot(dx,dy),2*bot-0.01),h=Math.sqrt(bot*bot-L*L/4);
  return [hx+dx/2+dy/L*h,hy+dy/2-dx/L*h];
}
function trappen(d,p,s,outside){
  const a=cadence(p),k=0.98,x0=84,y0=238,bb=[x0+113*k,y0+k],heup=[x0+73*k,y0-134*k],crank=p.crank/170*38;
  const voet=i=>[bb[0]+crank*Math.cos(s.angle+i*Math.PI),bb[1]+crank*Math.sin(s.angle+i*Math.PI)];
  const been=(i,ink)=>{const v=voet(i),kn=knie(heup,v,92);d.stroke([heup,kn,v],ink,13);d.stroke([[v[0]-8,v[1]+2],[v[0]+17,v[1]+2]],color.ink,8);};
  d.stroke([[20,302],[468,302]],dark,4);
  been(1,'#a9b4bf');
  bicycle(d,x0,y0,k,s.wheel,s.wheel,s.angle);
  const rv=p.front*0.55,ra=p.rear*0.55;
  d.part(1,()=>{
    d.gear(...bb,rv,p.front,s.angle);d.gear(x0,y0,ra,p.rear,s.angle*a.ratio);
    chainLoop(d,[[bb[0],bb[1],rv,1],[x0,y0,ra,1]],s.angle*p.front/TAU);
    d.klik('Voorblad',bb[0]+rv*0.7,bb[1]-rv*0.7);d.klik('Tandwiel achter',x0,y0);
  });
  d.part(0,()=>{
    d.stroke([bb,voet(0)],color.ink,9);d.stroke([bb,voet(0)],'#c4d0da',5);been(0,'#5d7f9b');
    const schouder=[heup[0]+80,heup[1]-36];
    d.stroke([heup,schouder],'#5d7f9b',20);d.stroke([schouder,[x0+240*k,y0-142*k]],'#5d7f9b',8);d.disk(schouder[0]+15,schouder[1]-17,12,'#e9b18a');
    const pijl=d.krachten([a.top],78,'N',470,60);
    [0,1].forEach(i=>{
      const h=s.angle+i*Math.PI,sin=Math.sin(h+Math.PI/2);
      if(sin<=0||outside)return;
      const F=a.top*sin*sin,v=voet(i);pijl(v[0],v[1],-Math.sin(h)*F,Math.cos(h)*F);
    });
    d.klik('Trapper',...voet(0));
  });
  if(outside)return;
  // Toerenteller met de zone die de meeste mensen prettig vinden.
  const cx=590,cy=172,R=88,hoek=n=>Math.PI*(1+clamp(n,0,140)/140);
  d.part(2,()=>{
    const boog=(van,tot,ink,b)=>{const pts=[];for(let i=0;i<=24;i++){const h=hoek(van+(tot-van)*i/24);pts.push([cx+R*Math.cos(h),cy+R*Math.sin(h)]);}d.stroke(pts,ink,b);};
    boog(0,140,'#c9d4de',18);boog(60,100,'#4f9a72',18);
    for(let n=0;n<=140;n+=20){const h=hoek(n);d.ctx.save();d.ctx.textAlign='center';d.text(cx+(R+22)*Math.cos(h),cy+(R+18)*Math.sin(h)+5,String(n),dark,13);d.ctx.restore();}
    const h=hoek(a.rpm);d.stroke([[cx,cy],[cx+(R-14)*Math.cos(h),cy+(R-14)*Math.sin(h)]],force,5);d.disk(cx,cy,8,ink);
    d.ctx.save();d.ctx.textAlign='center';d.text(cx,cy+32,a.rpm>140?'meer dan 140 omw/min':Math.round(a.rpm)+' omw/min',ink,18);d.text(cx,cy+54,a.feel,a.rpm>=60&&a.rpm<=100?'#17703f':force,15);d.ctx.restore();
    d.klik('Trapfrequentie',cx,cy-R);
  });
  // Eén traprondje als afstand op de weg.
  d.part(3,()=>{
    const m=45,x=30,y=336;
    d.stroke([[x,y],[x+a.development*m,y]],motion,9);
    for(let i=0;i<=Math.min(13,Math.ceil(a.development));i++){d.stroke([[x+i*m,y-9],[x+i*m,y+9]],dark,1.6);}
    const deel=((s.angle/TAU)%1+1)%1;d.disk(x+deel*a.development*m,y,8,gold);
    d.klik('Verzet',x+a.development*m/2,y);
    d.text(530,316,'Eén traprondje:',motion,15);d.text(530,340,a.development.toLocaleString('nl-NL',{maximumFractionDigits:1})+' m vooruit',motion,18);
  });
}

export const scenes={
  derailleur:(d,p,s,o)=>drivetrain(d,p,s,o,true),
  ketting:(d,p,s,o)=>drivetrain(d,p,s,o,false),
  naaf:gearbox,vrijloop:freewheel,remmen:brakes,
  'elektrische-fiets':electricBike,dynamica:lean,rijweerstand:road,trapfrequentie:trappen,
};
