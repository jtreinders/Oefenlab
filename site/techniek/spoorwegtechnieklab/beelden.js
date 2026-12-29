import {zuigerweg} from '../motorenlab/kern.js';
import {color} from '../fietstechnieklab/tekenen.js';
import {traction,diesel,supply,contact,headway,remkracht,remweg,autoRemweg} from './proeven.js';
import {clamp} from '../fietstechnieklab/model.js';
import {rijtuigen,luchtremRoutes,luchtremStroompaden,UITLAAT,waardeKlein} from './luchtrem-routes.js';
const {ink,metal,dark,paper,motion,force,electric,air,gold}=color;
const TAU=Math.PI*2;
const steel='#7992a8';

function rail(d,x1,y,x2){
  for(let x=x1+12;x<x2;x+=31)d.stroke([[x-8,y+7],[x+10,y+7]],'#a29180',7);
  d.stroke([[x1,y],[x2,y]],dark,5);
  d.stroke([[x1,y-2],[x2,y-2]],metal,1.4);
}
function profile(d,x,y,w,h,body='#c5d8e6'){
  const shape=[[x,y+h],[x,y+32],[x+25,y+5],[x+w-34,y+5],[x+w-16,y+17],[x+w,y+43],[x+w,y+h]];
  d.stroke(shape,ink,3,true,body);
  d.stroke([[x+2,y+h-14],[x+w-1,y+h-14]],motion,5);
  d.stroke([[x+13,y+33],[x+32,y+13],[x+62,y+13],[x+62,y+33]],ink,2,true,'#d9f0f8');
  d.stroke([[x+w-60,y+13],[x+w-34,y+13],[x+w-18,y+33],[x+w-60,y+33]],ink,2,true,'#d9f0f8');
}
function bogie(d,x,y,angle){
  d.box(x-55,y-26,110,23,dark);
  d.wheel(x-34,y,22,angle,true);d.wheel(x+34,y,22,angle,true);
  d.box(x-26,y-11,52,10,metal);
}
function pantograph(d,x,y){
  d.stroke([[x-30,y],[x-8,y-28],[x+8,y-43],[x+29,y]],dark,4,true);
  d.stroke([[x-17,y-43],[x+32,y-43]],ink,5);
}
function batteryCabinet(d,x,y){
  d.box(x,y,82,55,metal);
  for(let i=0;i<5;i++){
    d.stroke([[x+8+i*12,y+5],[x+8+i*12,y+49]],dark,3);
  }
  d.box(x+58,y+10,17,15,'#dec5ee',electric,2);
}
function trainTrack(d,x,y,angle,fill='#7c9eaf',length=52){
  d.at(x,y,angle,()=>{
    d.box(-length/2,-7,length,14,fill,ink,6);
    d.box(length/2-13,-4,8,8,'#e1f4fb',ink,2);
    d.stroke([[-9,-5],[-9,5]],paper,2);
    d.stroke([[8,-5],[8,5]],paper,2);
  });
}
function electricTrain(d,p,s,outside){
  const a=traction(p);
  rail(d,49,302,673);
  d.stroke([[65,103],[653,103]],electric,2.4);
  for(const x of [70,641]){
    d.stroke([[x,299],[x,70],[x+29,83]],dark,4);
    d.stroke([[x,79],[x+29,103]],dark,2);
  }
  profile(d,104,144,507,119,outside?'#bed5e2':'#eef4fa');
  d.part(0,()=>{pantograph(d,336,147);d.label(346,103,399,78,'Stroomafnemer',electric);});
  d.part(3,()=>{bogie(d,212,280,s.wheel);bogie(d,530,280,s.wheel);d.label(562,292,572,326,'Wielstel');});
  if(outside){
    for(let i=0;i<6;i++)d.box(187+i*61,184,39,26,'#d7eff8');
    return;
  }
  d.part(1,()=>{batteryCabinet(d,293,179);d.label(372,191,401,179,'Omvormer',electric);});
  // Tractiemotor in het draaistel, tussen de wielstellen; een tandwielkast drijft de as aan.
  d.part(2,()=>{d.stroke([[530,268],[564,280]],motion,5);d.motor(530,268,13,s.wheel*2);d.label(530,256,428,236,'Tractiemotor');});
  if(a.electrical){
    d.flow([[158,103],[334,103],[334,180],[334,211],[530,211],[530,255]],s.flow,electric);
    if(a.electrical<0)d.arrow(290,103,238,103,electric);
    else d.arrow(238,103,290,103,electric);
  }
  if(p.command<0&&a.heat>0){
    d.box(434,129,62,15,'#f0c98d',gold);d.arrow(465,128,465,108,gold);d.text(504,134,'Warmte in remweerstand',gold,14);
  }
  d.krachten([a.force/1000],104,'kN')(350,322,a.force/1000,0);
}
function engine(d,x,y,angle){
  d.box(x,y,175,84,metal);
  d.box(x+7,y+49,161,29,'#c1d0dd');
  for(let i=0;i<4;i++){
    const cx=x+25+i*41;
    const a=angle+i*Math.PI/2;
    const rise=(zuigerweg(a*180/Math.PI)/86-0.5)*18;
    d.box(cx-13,y+9,26,43,paper);
    d.box(cx-11,y+17+rise,22,12,'#b3c9d6');
    d.stroke([[cx,y+29+rise],[cx+Math.cos(a)*7,y+63+rise]],dark,4);
    d.disk(cx+Math.cos(a)*7,y+63+rise,5,gold);
    d.disk(cx,y+63,10,null,dark,2);
  }
}
function dieselTrain(d,p,s,outside){
  const a=diesel(p);
  rail(d,49,303,673);
  profile(d,82,128,547,133,outside?'#c2d5a5':'#edf2f8');
  d.part(3,()=>{bogie(d,188,281,s.wheel);bogie(d,522,281,s.wheel);});
  if(outside){
    for(let i=0;i<6;i++)d.box(157+i*69,177,49,48,'#b8c5cc');
    return;
  }
  d.part(0,()=>{engine(d,155,162,s.crank);d.box(174,245,88,21,'#dab48a');
    d.label(185,167,155,106,'Dieselmotor');d.label(196,255,86,320,'Brandstoftank',gold);});
  d.part(1,()=>{d.stroke([[329,210],[380,210]],motion,8);d.motor(383,210,35,s.crank);
    d.label(383,175,350,105,'Generator',electric);});
  // Tractiemotor in het draaistel, tussen de wielstellen; een tandwielkast drijft de as aan.
  d.part(2,()=>{d.stroke([[522,269],[556,281]],motion,5);d.motor(522,269,13,s.wheel*2);
    d.label(522,257,494,109,'Tractiemotor');});
  if(a.generator>0)d.flow([[412,211],[459,211],[459,236],[522,236],[522,256]],s.flow,electric);
  d.krachten([a.force/1000],85,'kN')(386,323,a.force/1000,0);
}

function power(d,p,s,outside){
  const a=supply(p),x=243,y=112;
  d.part(0,()=>{
    d.stroke([[85,263],[85,202],[115,176],[167,176],[190,204],[190,263]],ink,3,true,metal);
    if(!outside){
      // Hoogspanningsnet links, daarna de transformator met twee gescheiden spoelen; bij 1,5 kV volgt een gelijkrichter.
      for(const cx of [108,128])for(let i=0;i<5;i++)d.disk(cx,206+i*8,8,null,electric,2);
      d.stroke([[118,197],[118,247]],dark,3);
      d.stroke([[38,202],[108,198]],electric,2.4);d.stroke([[38,242],[108,246]],electric,2.4);
      if(!p.system){
        d.box(146,204,34,36,paper,electric);
        d.stroke([[154,214],[154,230],[168,222]],electric,2,true,'#dec5ee');d.stroke([[169,213],[169,231]],electric,2.4);
      }
      if(a.current>1)d.flow([[38,202],[108,198]],s.flow,electric,2.4);
    }
    d.label(109,186,32,144,'Onderstation');
  });
  d.part(3,()=>{rail(d,49,281,677);d.label(372,282,381,319,'Retour via spoorstaven',electric);});
  d.part(1,()=>{
    d.stroke([[187,y],[679,y]],electric,2);
    for(const xx of [207,667]){
      d.stroke([[xx,281],[xx,72],[xx+12,82]],dark,3);
      d.stroke([[xx,78],[xx+12,112]],dark,2);
    }
    d.label(350,112,369,82,'Bovenleiding',electric);
  });
  d.part(2,()=>{
    for(let i=0;i<p.trains;i++){
      const tx=x+i*85;
      d.stroke([[tx,252],[tx,181],[tx+15,166],[tx+57,166],[tx+75,181],[tx+75,252]],ink,2,true,'#c3dbe6');
      d.box(tx+9,188,23,20,'#dfedf5');
      d.box(tx+41,188,23,20,'#dfedf5');
      pantograph(d,tx+35,155);
      d.wheel(tx+20,268,12,0,true);d.wheel(tx+56,268,12,0,true);
      if(a.current>1&&!outside)d.flow([[187,y],[tx+38,y],[tx+38,239],[tx+38,281],[163,281]],s.flow,electric,2.4);
    }
    if(!outside){
      // Beide uitgangen horen bij dezelfde kant van de transformator: via bovenleiding, trein en rail is de kring gesloten.
      const uit=p.system?[[163,281],[163,246],[128,246],[128,198],[163,198],[163,162],[187,162],[187,y]]
        :[[163,281],[163,240]];
      d.stroke(uit,electric,2.4);
      if(!p.system){
        d.stroke([[128,198],[138,198],[138,212],[146,212]],electric,2);d.stroke([[128,246],[138,246],[138,232],[146,232]],electric,2);
        d.stroke([[163,204],[163,162],[187,162],[187,y]],electric,2.4);
        if(a.current>1)d.flow([[163,204],[163,162],[187,162],[187,y]],s.flow,electric,2.4);
      }
      if(a.current>1)d.flow(uit,s.flow,electric,2.4);
      d.text(168,196,p.system?'':'+',electric,14);d.text(168,256,p.system?'':'−',electric,14);
      d.text(14,192,'Net',dark,13);
    }
  });
  d.text(208,334,p.system?'25 kV wisselspanning':'1,5 kV gelijkspanning',ink,15);
}

function pneumatic(d,p,s,outside){
  const xs=rijtuigen;
  const gray='#a5b3be', duct='#edf3f7', steel='#7992a8';
  const steady={leiding:0,laden:0,remmen:0,lossen:0};
  const flux=s.stromen??xs.map(()=>steady), phase=(s.tijd??0)*15;
  const buis=(pad,w=10,k=duct)=>{d.stroke(pad,ink,w);d.stroke(pad,k,w-3);};
  const stroom=(pad,k,w=2.3)=>{
    d.flow(pad,phase,k,w);
    // Direction stays visible even when the animation is paused.
    const [a,b]=pad.slice(-2);const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);
    if(l>1){const ux=dx/l,uy=dy/l,ex=b[0]-ux*2,ey=b[1]-uy*2;
      d.stroke([[ex-ux*7+uy*3,ey-uy*7-ux*3],[ex,ey],[ex-ux*7-uy*3,ey-uy*7+ux*3]],k,2);}
  };
  d.part(0,()=>{
    // Compressor → hoofdreservoir → remkraan, of remleiding via kraan naar buiten.
    const supply=[[80,174],[80,139],[116,139],[116,119]],driverOut=[[116,105],[94,105],[77,105],[77,77]],mainEnd=[[116,105],[136,105]];
    buis([[48,222],[48,189],[36,189]],10);
    d.motor(48,229,17,s.phase);
    d.at(63,230,-Math.PI/2,()=>d.actuator(0,-8,22,6+Math.sin(s.phase)*3,air));
    d.box(34,174,79,31,'#d9e8f4',ink,13);d.box(42,180,63,19,'#9cc8e7',steel,8);
    buis(supply,11);buis(driverOut,9);buis(mainEnd,12);
    d.box(101,94,30,27,metal,ink,4);
    d.box(105,98,22,19,paper,steel,4);
    d.stroke([[73,79],[73,75]],ink,2);d.stroke([[81,79],[81,75]],ink,2);
    d.label(48,229,24,262,'Compressor',air);
    d.label(71,190,24,161,'Hoofdreservoir',air);
    d.label(116,108,31,63,'Remkraan',air);
    const front=flux[0]?.leiding??0;
    if(front>waardeKlein){stroom([[80,173],[80,139],[116,139],[116,119],[116,105],[136,105]],air);}
    else if(front<-waardeKlein){stroom([[136,105],[116,105],[94,105],[77,105],[77,77],[77,65]],UITLAAT);}
  });
  d.part(1,()=>{
    s.pipe.forEach((value,i)=>{
      const x=xs[i],left=i?xs[i-1]:136;
      const main=[[left,105],[x,105]];
      buis(main,15,'#cbdeec');d.stroke(main,air,1.5+value*1.6);
      d.text(x-18,83,value.toLocaleString('nl',{maximumFractionDigits:1})+' bar',air,14);
      buis(luchtremRoutes(x).main,9);
      const change=flux[i]?.leiding??0;
      if(change>waardeKlein)stroom(main,'#ffffff');
      else if(change<-waardeKlein)stroom([...main].reverse(),UITLAAT);
    });
    buis([[xs.at(-1),105],[692,105]],15,'#cbdeec');d.stroke([[xs.at(-1),105],[692,105]],air,1.5+s.pipe[3]*1.6);
    d.stroke([[692,98],[692,112]],ink,2.5);
    d.label(394,105,347,55,'Doorgaande remleiding',air);
  });
  xs.forEach((x,i)=>{
    if(outside){
      d.box(x-22,149,112,102,'#c2d5e0');
      d.box(x-10,162,28,21,paper);d.box(x+31,162,28,21,paper);
    }else{
      d.part(2,()=>{
        const r=luchtremRoutes(x), f=flux[i]??steady;
        buis(r.tank,10);buis(r.cylinder,9);buis(r.exhaust,9);
        d.box(x-16,155,39,46,metal,ink,4);
        d.box(x-12,159,31,38,paper,steel,3);
        // Vier vaste aansluitingen. Alleen de werkelijk gekozen, verbonden kanalen krijgen kleur.
        for(const [a,b] of [ [r.main.at(-1),[x,162]], [r.tank[0],[x+16,177]],
          [r.cylinder[0],[x,194]], [r.exhaust[0],[x-9,186]] ])buis([a,b],5);
        for(const [a,b] of [[[x-6,165],[x+6,165]],[[x+14,171],[x+14,183]],[[x-6,194],[x+6,194]],[[x-9,180],[x-9,192]]])d.stroke([a,b],gray,1.4);
        d.box(x+44,162,46,30,'#d9e8f4',ink,12);
        const width=clamp(s.tank[i]/5,0,1)*36;
        if(width>0.5)d.box(x+49,167,width,20,'#88b7d8',steel,5);
        d.stroke([[x-40,222],[x-40,226]],ink,2);d.stroke([[x-32,222],[x-32,226]],ink,2);
        // Charge/apply/release follow the same channel coordinates used to draw the cross-section.
        for(const path of luchtremStroompaden(x,f)){
          const k=path.soort==='lossen'?UITLAAT:air;
          const internal=r[path.soort];buis(internal,5,path.soort==='lossen'?'#f4ccb6':'#b8daed');
          stroom(path.pad,k,2.4);
          if(path.soort==='lossen'){
            stroom([[x-36,225],[x-36,237]],k,2.2);
            d.stroke([[x-42,231],[x-48,237]],k,1.7);d.stroke([[x-30,231],[x-24,237]],k,1.7);
          }
        }
        if(i===1){d.label(x+2,181,x-40,141,'Verdeelklep');}
        if(i===2){d.label(x+64,178,x+37,149,'Hulpreservoir',air);}
        if(i===0){d.label(x-36,225,x-31,246,'Uitlaat',UITLAAT);}
      });
      d.part(3,()=>{
        const travel=clamp(s.cyl[i],0,3.8)*4.4;
        d.actuator(x-10,262,42,travel);
        // De boor loopt door de wand van de cilinder tot de drukkamer.
        const tip=[[x-5,260],[x-5,268]];buis(tip,6);
        const local=flux[i]??steady;
        if(local.remmen>waardeKlein)d.stroke(tip,air,2.4);
        if(local.lossen>waardeKlein)d.stroke(tip,UITLAAT,2.4);
        const padX=x+37+Math.min(7,s.cyl[i]*1.9);
        d.stroke([[x+32+travel/2,272],[padX,272]],dark,3.5);
        d.box(padX,260,6,24,'#c19c80',ink,2);
      });
    }
    d.wheel(x+72,272,22,0,true);
  });
  rail(d,53,298,694);
  if(!outside){d.label(xs[2]+10,274,465,323,'Remcilinder');}
  if(!outside){
    d.stroke([[69,340],[92,340]],air,3);d.text(98,344,'Luchttoevoer',air,13);
    d.stroke([[242,340],[265,340]],UITLAAT,3);d.text(271,344,'Uitlaat naar buitenlucht',UITLAAT,13);
    d.stroke([[501,340],[524,340]],gray,3);d.text(530,344,'Gesloten / geen stroom',ink,12);
  }
}

function wheelRail(d,p,s,outside){
  const a=contact(p), shift=p.offset*4;
  if(outside){
    bogie(d,347+shift,235,s.angle);
    rail(d,155,259,566);
    d.arrow(346,161,346+shift*2,161,motion);
    d.text(203,114,'Wielstel in het draaistel');
    return;
  }
  d.stroke([[195+shift,170],[527+shift,170]],dark,14);
  const x1=208+shift,x2=516+shift;
  d.part(1,()=>{
    d.stroke([[x1-55,109],[x1+21,109],[x1+35,139],[x1+37,243],[x1+25,251],[x1+17,221],[x1-52,213]],ink,3,true,metal);
    d.stroke([[x2+55,109],[x2-21,109],[x2-35,139],[x2-37,243],[x2-25,251],[x2-17,221],[x2+52,213]],ink,3,true,metal);
    // De as ligt dwars: je ziet het wiel van opzij niet draaien, maar de merktekens op het loopvlak schuiven langs. Beide wielen draaien even snel.
    for(const [xa,xb] of [[x1-50,x1+16],[x2-16,x2+50]])for(let i=0;i<14;i++){const h=i*Math.PI/7+s.angle*.35,z=Math.sin(h);if(z<.05)continue;const y=165-50*Math.cos(h);d.stroke([[xa,y],[xb,y]],i%7?'#8fa3b2':force,i%7?1.5:4);}
    d.label(x1-32,116,75,88,'Wielprofiel');
  });
  d.part(0,()=>{
    for(const x of [194,530])d.stroke([[x-31,221],[x+31,221],[x+25,239],[x+9,245],[x+9,276],[x+35,286],
      [x+35,295],[x-35,295],[x-35,286],[x-9,276],[x-9,245],[x-25,239]],ink,2.5,true,steel);
    d.label(531,280,560,312,'Spoorstaaf');
  });
  d.part(2,()=>{
    const dy=a.diff*1600;
    d.disk(194,220-dy,6,force);d.disk(530,220+dy,6,force);
    d.arrow(337,140,337+shift*2,140,motion);
    d.text(286,250,a.slip>0?'Wielen slippen':'Genoeg grip',force,14);
    d.text(250,268,`gevraagd ${p.force} kN · grens ${Math.round(a.limit/1000)} kN`,ink,12);
  });
  d.part(3,()=>{
    d.stroke([[609,156],[609,192],[558,222]],gold,4);
    if(p.sand)for(let i=0;i<8;i++){const f=(i+s.angle)%8/8;d.disk(581-26*f,208+20*f,2,gold,gold,1);}
    d.label(606,191,595,141,'Zand');
  });
  // Bovenaanzicht: een vrij rollend wielstel op recht spoor. Het wiel op de grootste rolstraal legt meer weg af, dus de as draait terug naar het midden.
  const wissel=2*Math.PI*Math.sqrt(0.46*1.5/(2*p.conicity/100))*13, k=2*Math.PI/wissel, uitwijk=p.offset*1.7;
  const weg=(s.angle*7)%560, y=q=>358+uitwijk*Math.cos(k*q), scheef=q=>-uitwijk*k*Math.sin(k*q)*1.6;
  d.box(60,316,600,80,'#f7fafc','#b5c6d3',1);
  for(let x=70;x<655;x+=22)d.stroke([[x,326],[x,390]],'#c9b79c',5);
  for(const yr of [334,382])d.stroke([[60,yr],[660,yr]],'#6f8494',4);
  const spoor=[];for(let q=0;q<=weg;q+=6)spoor.push([80+q,y(q)]);
  if(spoor.length>1)d.stroke(spoor,force,2);
  d.at(80+weg,y(weg),scheef(weg),()=>{d.stroke([[0,-31],[0,31]],dark,5);d.box(-13,-31,26,8,metal,ink,1.5);d.box(-13,23,26,8,metal,ink,1.5);});
  const gebruikt=Math.min(p.force,a.limit/1000);
  if(gebruikt>0&&weg<470)d.arrow(100+weg,y(weg),100+weg+gebruikt*.8,y(weg),motion);
  d.text(64,309,p.offset?'Van boven: het wielstel stuurt zichzelf terug':'Van boven: het wielstel loopt recht door het midden',ink,13);
  d.text(400,309,'Pijl: gripkracht',motion,13);
}

function suspension(d,p,s,outside){
  const ty=299-s.track*1000*2.3,frame=221-s.z1*1000*2.3,body=138-s.z2*1000*2.3;
  const phase=s.x*p.speed/3.6/0.46;
  d.part(0,()=>{
    const points=Array.from({length:129},(_,i)=>{
      const x=45+i*4.92;
      const phaseOffset=(x-250)/216*TAU;
      return [x,299-p.rough*2.3*Math.sin(s.x*p.speed/3.6/18*TAU+phaseOffset)];
    });
    d.stroke(points,dark,5);
    d.wheel(250,ty-27,26,phase,true);d.wheel(466,ty-27,26,phase,true);
    d.label(251,ty-22,113,302,'Wielstel');
  });
  d.box(171,frame,374,27,steel);
  profile(d,95,body-67,523,72,outside?'#bfd5df':'#f0f4f8');
  d.part(1,()=>{
    for(const x of [215,283,433,499])d.spring(x,frame+27,ty-25,motion);
    d.label(282,ty-38,301,309,'Primaire vering',motion);
  });
  d.part(2,()=>{
    d.spring(296,body+5,frame,motion);d.spring(420,body+5,frame,motion);
    d.label(297,(body+frame)/2,101,186,'Secundaire vering',motion);
  });
  d.part(3,()=>{
    d.stroke([[358,body],[358,frame]],dark,5);
    d.box(348,frame-43,20,43,'#a8c4db',air);
    d.stroke([[358,body+4],[358,frame-37]],ink,4);
    d.label(358,frame-22,470,176,'Schokdemper',air);
  });
  d.text(114,body-18,'Rijtuigbak');
}

function turnY(x){const t=clamp((x-202)/340,0,1);return 175+107*t*t;}
function turnout(d,p,s,outside){
  const y=175, routes=Array.from({length:52},(_,i)=>[170+i*9.7,turnY(170+i*9.7)]);
  for(let x=45;x<687;x+=19){
    d.stroke([[x,159],[x,193]],'#a89483',7);
    if(x>296)d.stroke([[x,turnY(x)-17],[x,turnY(x)+17]],'#a89483',7);
  }
  // De twee buitenste spoorstaven lopen door. De binnenste twee beginnen pas waar de tongen scharnieren.
  const hiel=280, tak=(off,van)=>[...(van>170?[[van,turnY(van)+off]]:[]),...routes.filter(([x])=>x>van).map(([x,y])=>[x,y+off])];
  d.stroke([[44,y-10],[684,y-10]],dark,4);
  d.stroke([[44,y+10],[170,y+10],...tak(10,170)],dark,4);
  d.stroke([[hiel,y+10],[684,y+10]],dark,4);
  d.stroke(tak(-10,hiel),dark,4);
  // Beide tongen zitten aan één stang. Rechtdoor ligt de onderste aan, afbuigend de bovenste.
  const tong=8*(1-s.blade);
  d.part(0,()=>{
    d.stroke([[173,y-6+tong],[hiel,turnY(hiel)-10]],motion,4);
    d.stroke([[173,y-2+tong],[hiel,y+10]],motion,4);
    d.label(225,183,100,121,'Wisseltongen',motion);
  });
  d.part(1,()=>{
    d.stroke([[316,182],[368,182],[409,183]],ink,5);
    d.stroke([[325,170],[405,170]],force,3.8);
    d.stroke([[359,184],[385,194],[359,186]],ink,2,true,metal);
    d.label(377,190,424,258,'Puntstuk en strijkregel');
  });
  if(!outside){
    d.part(2,()=>{
      d.box(182,204,62,31,metal);
      d.stroke([[190,206],[190,y-6+tong]],gold,3);
      d.text(147,260,'Wisselaandrijving',gold,14);
    });
    d.part(3,()=>{
      const settled=s.blade===0||s.blade===1;
      d.box(240,128,24,17,settled?'#b4dfcf':'#f0c58f');
      d.label(265,136,283,111,settled?'Eindstand bevestigd':'Tussenstand');
    });
  }
  if(s.moving){
    const frac=s.direction?1-s.x:s.x,x=49+frac*635;
    const yy=s.route?turnY(x):y;
    const a=s.route?Math.atan2(turnY(x+1)-yy,1):0;
    trainTrack(d,x,yy,a+(s.direction?Math.PI:0),'#a6cfe1',65);
  }
  d.text(566,146,'Spoor A');
  d.text(568,315,'Spoor B');
}

function blocks(d,p,s,outside){
  const cx=325,cy=193,rx=235,ry=105;
  const pos=i=>[cx+rx*Math.cos(i*TAU/6),cy+ry*Math.sin(i*TAU/6)];
  const occupied=new Set();
  for(const t of s.trains.slice(0,p.count)){
    occupied.add(Math.floor(t.x));
    occupied.add(Math.floor((t.x-Math.min(0.65,80/p.block)+6)%6));
  }
  d.part(0,()=>{
    for(let i=0;i<6;i++){
      const points=Array.from({length:26},(_,j)=>pos(i+j/25));
      d.stroke(points,'#b4c4d2',14);d.stroke(points,dark,5);
      const [x,y]=pos(i);
      if(!outside)d.text(x+13,y-12,'Vak '+(i+1),dark,13);
    }
  });
  d.part(2,()=>{
    for(const block of occupied){
      d.stroke(Array.from({length:20},(_,j)=>pos(block+j/19)),'#bc6246',7);
    }
  });
  // Bij ERTMS staan er geen seinen langs het spoor: de machinist krijgt de rijtoestemming in de cabine.
  if(p.system!==2)d.part(1,()=>{
    for(let i=0;i<6;i++){
      const [x,y]=pos(i);
      d.box(x-6,y-9,12,18,ink);if(i===0&&!outside)d.klik('Sein',x,y);
      d.disk(x,y,4.3,occupied.has(i)?'#f48f7c':'#88d2b9');
    }
  });
  d.part(3,()=>{
    s.trains.slice(0,p.count).forEach((t,index)=>{
      const [x,y]=pos(t.x),[x2,y2]=pos(t.x+0.01);
      if(!index&&!outside)d.klik('Trein',x,y);
      trainTrack(d,x,y,Math.atan2(y2-y,x2-x),['#a8d7e8','#e6c19a','#cad7a4'][index]);
    });
  });
  d.text(246,180,['Vaste blokken','ATB: snelheidsbewaking','ERTMS: beeld in cabine'][p.system],ink,15);
  d.text(246,203,'Remweg: '+Math.round(headway(p).distance)+' m',force,14);
  d.text(246,227,'Oranje spoor = bezet',dark,14);
  if(p.system===2){
    d.text(246,250,'Paarse lijn = rijtoestemming',electric,14);
    const first=s.trains[0];
    const end=first.x+Math.min(1.7,(first.v*first.v/(2*p.decel))/p.block);
    d.stroke(Array.from({length:18},(_,i)=>{
      const point=pos(first.x+(end-first.x)*i/17);
      return [cx+(point[0]-cx)*0.89,cy+(point[1]-cy)*0.89];
    }),electric,3);
  }
}

const mooi=x=>Math.round(x).toLocaleString('nl-NL');
function braking(d,p,s,outside){
  const a=remkracht(p,s.v,s.t),weg=remweg(p),auto=autoRemweg(p.speed);
  const nodig=weg?weg.afstand:Math.max(s.x,4000),stap=[50,100,200,500,1000,2000,5000].find(n=>nodig/n<=6)??10000,eind=Math.ceil(nodig/stap)*stap;
  const px=m=>78+Math.min(m,eind)/eind*560;
  // Boven: beide voertuigen beginnen op hetzelfde punt met remmen.
  d.part(0,()=>{
    rail(d,40,108,690);
    if(weg)d.stroke([[px(0),116],[px(weg.afstand),116]],'#e0a07f',5);
    trainSide(d,px(s.x),103);d.klik('Trein',px(s.x)-26,92);
    if(weg){d.ctx.save();d.ctx.textAlign='right';d.text(690,62,'Trein: '+mooi(weg.afstand)+' m',force,17);d.ctx.restore();}
    else{d.ctx.save();d.ctx.textAlign='right';d.text(690,62,'De trein komt niet tot stilstand',force,17);d.ctx.restore();}
  });
  d.part(1,()=>{
    d.stroke([[40,166],[690,166]],dark,4);
    d.stroke([[px(0),172],[px(auto),172]],'#7fb8a0',5);
    // De auto remt met een vaste vertraging op dezelfde klok.
    const rem=0.8*9.81,v0=p.speed/3.6,t=Math.min(s.t,v0/rem),x=v0*t-rem*t*t/2,cx=px(x);
    d.stroke([[cx-30,163],[cx-30,153],[cx-22,143],[cx-8,143],[cx-1,152],[cx+2,154],[cx+2,163]],ink,1.6,true,'#bc745a');
    d.disk(cx-23,163,4.5,dark);d.disk(cx-5,163,4.5,dark);d.klik('Auto',cx-14,154);
    d.ctx.save();d.ctx.textAlign='right';d.text(690,152,'Auto: '+mooi(auto)+' m',motion,17);d.ctx.restore();
  });
  for(let i=0;i<=eind/stap;i++){const x=px(i*stap);d.stroke([[x,176],[x,183]],dark,1.6);d.ctx.save();d.ctx.textAlign='center';d.text(x,199,mooi(i*stap)+(i===eind/stap?' m':''),dark,13);d.ctx.restore();}
  if(outside)return;
  // Onder: het wiel met remblok op de rail.
  const wx=196,wy=262,R=56,vast=a.glijdt&&!p.wsp&&!s.stil;
  d.part(2,()=>{
    d.box(30,wy+R,330,22,'#a9b8c4');
    if(p.surface===2)for(let i=0;i<14;i++){const x=36+((i*24-s.stip*4)%324+324)%324;d.at(x,wy+R-2,i,()=>{d.ctx.beginPath();d.ctx.ellipse(0,0,8,3,0,0,TAU);d.ctx.fillStyle=i%2?'#8a5a12':'#a9762c';d.ctx.fill();});}
    if(p.surface===1)d.stroke([[32,wy+R-1],[358,wy+R-1]],'#5fa8d3',4);
    for(let i=0;i<9;i++){const x=34+((i*40-s.stip*4)%324+324)%324;d.stroke([[x,wy+R+8],[x+14,wy+R+8]],'#6d808f',2);}
    d.wheel(wx,wy,R,s.wiel,true);
    if(vast){d.stroke([[wx-13,wy+R-1],[wx+13,wy+R-1]],force,5);d.text(wx-190+30,wy-34,'Wiel glijdt',force,16);}
    const vr=!s.stil&&a.rem>0.01;
    d.box(wx-R-(vr?13:18),wy-20,12,40,'#c58b56',ink,2);d.klik('Remblok',wx-R-8,wy);
    d.klik('Contactvlak',wx,wy+R);
    if(!s.stil&&!outside){const kn=a.rem*p.mass;const pijl=d.krachten([a.vraag*p.mass,a.grens*p.mass,kn],88,'kN',360,222);pijl(wx+4,wy+R+11,-kn,0,force);}
  });
  // Rechts: gevraagd, grens en geleverd in één staafbeeld.
  d.part(3,()=>{
    const x=420,y=326,h=92,max=Math.max(p.demand,adh(p),0.5)*1.1,hoog=v=>v/max*h;
    d.stroke([[x-6,y],[x+262,y]],dark,2);
    [['Gevraagd',a.vraag,'#c9b48f'],['Geleverd',s.stil?0:a.rem,force]].forEach(([naam,v,vul],i)=>{
      d.box(x+16+i*92,y-hoog(v),56,Math.max(1,hoog(v)),vul,ink,1);
      d.ctx.save();d.ctx.textAlign='center';d.text(x+44+i*92,y+16,naam,ink,14);d.ctx.restore();});
    const gy=y-hoog(a.grens);
    if(gy>214){d.ctx.save();d.ctx.setLineDash([8,5]);d.stroke([[x-6,gy],[x+176,gy]],air,3);d.ctx.restore();d.text(x+182,gy+5,'Grens',air,15);d.klik('Adhesiegrens',x+88,gy);}
  });
}
const adh=p=>remkracht({...p},0,0).grens;
function trainSide(d,x,y){
  // Voorkant (rechts) staat op x.
  d.stroke([[x-58,y],[x-58,y-22],[x-13,y-22],[x-3,y-10],[x,y]],ink,2,true,'#f2c230');
  d.stroke([[x-57,y-5],[x-1,y-5]],'#2b5fa8',4);
  for(let i=0;i<4;i++)d.box(x-52+i*10,y-18,7,6,'#d9f0f8',ink,1);
  for(const i of [-48,-38,-20,-10])d.disk(x+i,y+1,3.4,dark,ink,1);
}

export const scenes={
  'elektrische-tractie':electricTrain,'diesel-elektrisch':dieselTrain,spoorvoeding:power,luchtrem:pneumatic,
  'wiel-rail':wheelRail,draaistel:suspension,wissels:turnout,treinbeveiliging:blocks,remweg:braking,
};
