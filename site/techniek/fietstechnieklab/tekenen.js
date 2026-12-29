export const color={ink:'#25364a',metal:'#d9e3ed',dark:'#52677d',paper:'#f7fafc',motion:'#087568',force:'#b6461c',electric:'#7046a8',air:'#176caa',gold:'#ad680b'};
const TAU=Math.PI*2;
// Bij Oefenen staan krachtpijlen niet op schaal: de lengte mag het antwoord niet verraden.
let opSchaal=true;
export const toonSchaal=aan=>{opSchaal=aan;};

// Binnenkant van een ratelring: per tand een steile kant en daarna een schuine kant (rechtsom gezien).
// Een pal die rechtsom duwt, staat tegen de steile kant; draait de ring sneller, dan glijdt hij over de schuine kant.
const RATEL=[[0.03,0],[0.09,1],[0.2,1],[0.97,0]];
const ratelhoogte=teeth=>Math.min(11,900/teeth);
export function ratelstraal(rad,teeth,f){
  const g=(f+1-0.03)%1+0.03;
  const i=RATEL.findIndex(([x],j)=>g>=x&&g<=(RATEL[j+1]?.[0]??1.03));
  const [x0,h0]=RATEL[i],[x1,h1]=RATEL[i+1]??[1.03,0];
  return rad-ratelhoogte(teeth)*(h0+(h1-h0)*(g-x0)/(x1-x0));
}

export function drawing(ctx, focus) {
  function stroke(points, ink=color.ink, width=2, close=false, fill=null) {
    ctx.beginPath();
    points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    if(close)ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}
    ctx.strokeStyle=ink;ctx.lineWidth=width;ctx.stroke();
  }
  function disk(x,y,r,fill=null,ink=color.ink,width=2){
    ctx.beginPath();ctx.arc(x,y,r,0,TAU);
    if(fill){ctx.fillStyle=fill;ctx.fill();}
    ctx.strokeStyle=ink;ctx.lineWidth=width;ctx.stroke();
  }
  function box(x,y,w,h,fill=color.metal,ink=color.ink,r=5){
    ctx.beginPath();ctx.roundRect(x,y,w,h,r);
    ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=2;ctx.stroke();
  }
  function text(x,y,label,ink=color.ink,size=16){
    ctx.font='700 '+size+'px Atkinson Hyperlegible, sans-serif';
    ctx.fillStyle=ink;ctx.fillText(label,x,y);
  }
  function at(x,y,angle,paint){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);paint();ctx.restore();
  }
  function part(id,paint){
    ctx.save();
    if(focus>=0&&focus!==id)ctx.globalAlpha=0.36;
    paint();ctx.restore();
  }
  function arrow(x,y,x2,y2,ink=color.force,w=3){
    const a=Math.atan2(y2-y,x2-x);
    if(Math.hypot(x2-x,y2-y)<2)return;
    stroke([[x,y],[x2,y2]],ink,w);
    const kop=Math.min(11,Math.hypot(x2-x,y2-y)*0.7);
    stroke([[x2-kop*Math.cos(a-0.42),y2-kop*Math.sin(a-0.42)],[x2,y2],[x2-kop*Math.cos(a+0.42),y2-kop*Math.sin(a+0.42)]],ink,w);
  }
  // Krachtenschaal zoals in Druk: alle krachtpijlen in een beeld delen één schaal, met een vast lijntje van 1, 2 of 5 × 10^n.
  // Tekent het lijntje (rechts uitgelijnd op x) en geeft pijl(x,y,Fx,Fy) terug.
  function krachten(waarden,ruimte,eenheid='N',x=704,y=54){
    const max=Math.max(...waarden.map(Math.abs)), ruw=max/2||1, m=10**Math.floor(Math.log10(ruw)), lang=ruimte/2;
    const per=[1,2,5,10].map(k=>k*m).find(v=>v>=ruw*(1-1e-9));
    if(max){
      const tekst=opSchaal?per.toLocaleString('nl-NL')+' '+eenheid:'Krachtpijlen niet op schaal';
      const b=tekst.length*8.6, x0=x-b-(opSchaal?lang+8:0);
      ctx.save();ctx.globalAlpha=0.9;ctx.fillStyle='#fff';ctx.fillRect(x0-6,y-13,x-x0+10,26);ctx.restore();
      if(opSchaal){stroke([[x0,y],[x0+lang,y]],color.ink,3);stroke([[x0,y-6],[x0,y+6]],color.ink,3);stroke([[x0+lang,y-6],[x0+lang,y+6]],color.ink,3);}
      text(x-b,y+5,tekst,color.ink,15);
    }
    return (px,py,fx,fy,ink=color.force)=>{
      const F=Math.hypot(fx,fy);if(!F)return;
      const L=opSchaal?F/per*lang:ruimte*0.6;
      arrow(px,py,px+fx/F*L,py+fy/F*L,ink);
    };
  }
  function flow(points, phase, ink, width=4){
    stroke(points,ink,1.3);
    ctx.save();ctx.setLineDash([6,13]);ctx.lineDashOffset=-phase*5;
    stroke(points,ink,width);ctx.restore();
  }
  function gear(x,y,rad,teeth,angle,fill=color.metal,inside=false,ratchet=false){
    at(x,y,angle,()=>{
      const points=[];
      const depth=ratchet?ratelhoogte(teeth):Math.min(5,rad*0.18);
      for(let tooth=0;tooth<teeth;tooth++){
        for(const [f,d] of (ratchet?RATEL:[[0,0],[0.2,1],[0.65,1],[0.86,0]])){
          const a=(tooth+f)*TAU/teeth;
          const radius=rad+(inside?-1:1)*depth*d;
          points.push([radius*Math.cos(a),radius*Math.sin(a)]);
        }
      }
      if(inside)disk(0,0,rad+10,fill);
      stroke(points,color.ink,1.4,true,inside?color.paper:fill);
      if(!inside){
        disk(0,0,rad*0.28,color.paper);
        for(let i=0;i<5;i++)at(0,0,i*TAU/5,()=>disk(rad*0.57,0,rad*0.16,color.paper,color.dark,1.4));
      }
    });
  }
  function wheel(x,y,r,angle,train=false){
    at(x,y,angle,()=>{
      disk(0,0,r,train?color.metal:color.paper,color.ink,train?5:8);
      disk(0,0,r-7,null,color.dark,2);
      for(let i=0;i<(train?10:16);i++)at(0,0,i*TAU/(train?10:16),()=>{
        stroke([[r*0.22,0],[r-8,0]],color.dark,train?3:1.6);
      });
      disk(0,0,r*0.2,color.metal);
    });
  }
  function spring(x,y1,y2,ink=color.dark){
    const pts=[[x,y1]];
    for(let i=1;i<12;i++)pts.push([x+(i%2?7:-7),y1+(y2-y1)*i/12]);
    pts.push([x,y2]);stroke(pts,ink,2.7);
  }
  function actuator(x,y,size,travel,ink=color.air){
    box(x,y,size,21,color.paper);
    box(x+3,y+3,Math.max(3,travel),15,ink,ink,2);
    stroke([[x+travel+4,y+2],[x+travel+4,y+19]],color.dark,4);
    stroke([[x+travel+4,y+10],[x+size+travel/2,y+10]],color.dark,5);
  }
  function motor(x,y,r,angle){
    disk(x,y,r,color.metal,color.ink,3);disk(x,y,r*0.78,color.paper,color.dark,2);
    for(let i=0;i<8;i++)at(x,y,i*TAU/8,()=>box(r*0.67,-4,r*0.26,8,'#ca925f',color.gold,2));
    at(x,y,angle,()=>{disk(0,0,r*0.56,color.dark);box(-r*0.47,-5,r*0.94,10,color.metal,color.metal,2);});
    disk(x,y,4,color.paper);
  }
  function label(x,y,x2,y2,title,ink=color.ink){
    stroke([[x,y],[x2,y2],[x2+8,y2]],ink,1.3);
    disk(x,y,2.6,ink,ink,1);
    // Witte rand om de letters: het bijschrift blijft leesbaar als het over de tekening valt.
    ctx.save();ctx.font='700 14px Atkinson Hyperlegible, sans-serif';ctx.lineJoin='round';ctx.strokeStyle='#f7fafc';ctx.lineWidth=5;ctx.strokeText(title,x2+12,y2-5);ctx.restore();
    text(x2+12,y2-5,title,ink,14);
  }
  // Aanklikbaar punt zonder bijschrift; de werkbank onthoudt de plek.
  function klik(){}
  return {ctx,stroke,disk,box,text,at,part,arrow,krachten,flow,gear,wheel,spring,actuator,motor,label,klik};
}

export function paintBase(ctx, title, mode){
  const g=ctx.createLinearGradient(0,0,0,400);
  g.addColorStop(0,'#f8fbff');g.addColorStop(1,'#e8eff7');
  ctx.fillStyle=g;ctx.fillRect(0,0,720,400);
  ctx.strokeStyle='#d9e4ee';ctx.lineWidth=1;ctx.beginPath();
  for(let x=0;x<720;x+=24){ctx.moveTo(x,0);ctx.lineTo(x,400);}
  for(let y=0;y<400;y+=24){ctx.moveTo(0,y);ctx.lineTo(720,y);}
  ctx.stroke();
  // Geen kop- en voettekst in het beeld: de proefnaam staat al in de keuzelijst erboven.
}

export function bicycle(d,x,y,scale,frontAngle,rearAngle,crank,posture=0){
  d.ctx.save();d.ctx.translate(x,y);d.ctx.scale(scale,scale);
  d.wheel(0,0,67,rearAngle);d.wheel(276,0,67,frontAngle);
  const frame=[[0,0],[81,-105],[113,1],[0,0],[81,-105],[208,-103],[113,1],[208,-103],[276,0]];
  d.stroke(frame,color.ink,12);d.stroke(frame,'#7896aa',7);
  d.stroke([[81,-105],[73,-130],[47,-130],[95,-130]],color.ink,6);
  d.stroke([[208,-103],[208,-143],[232,-148],[247,-138]],color.ink,6);
  d.gear(113,1,24,24,crank);
  d.at(113,1,crank,()=>{d.stroke([[0,0],[38,0]],color.dark,5);d.stroke([[38,-8],[38,8]],color.ink,4);});
  if(posture>0){
    const shoulder=[153+19*posture,-178+14*posture];
    d.stroke([[65,-136],shoulder,[223,-143]],color.ink,10);
    d.stroke([[65,-136],[122,-62],[113,2]],color.ink,8);
    d.disk(shoulder[0]+14,shoulder[1]-15,12,'#e9b18a');
  }
  d.ctx.restore();
}
