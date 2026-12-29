// Oefenlab — goedgekeurde ontwerpversie 22-12-2026.
// Onafhankelijke educatieve doorsnede. Proces- en warmtedragerkringen gescheiden.
// Vakinhoudelijk referentieschema: University of Waterloo, Distillation lab, fig. 2.2.
// https://chemengvirtual.uwaterloo.ca/distillation-lab/media/documents/image-descriptions.html
const ink = '#24445b';
const paper = '#f6fafb';
const liquid = '#26807d';
const vapor = '#d0782e';
const cooling = '#17699c';
const heat = '#8557aa';
const view = { x: -155, y: 0, w: 1120, h: 655 };
const sx = 760 / view.w;
const sy = 440 / view.h;
const compactLabels = [
  '1 · Voeding: van voedingsvat naar de middenschotel.',
  '2 · Procesdamp: van de verdamper terug naar de kolom boven het vloeistofniveau.',
  '3 · Verdamper: procesvloeistof kookt; damp verzamelt boven de vloeistof.',
  '4 · Verwarmingscircuit: stoom uit het stoomnet, water naar de condensaatretour. Een afgesloten spiraal.',
  '5 · Koelkring: koelwater van en terug naar het koelsysteem, gescheiden van de procesdamp.',
  '6 · Procesvloeistof: uit de kolombodem naar de verdamper, niet naar de stoomspiraal.',
  '7 · Destillaat: via het refluxvat en het verdeelpunt naar de destillaattank; reflux gaat terug naar de kolom.',
  '8 · Bodemproduct: via de aparte onderste productleiding naar de producttank.'
].map(text => text.replace(/^\d+ · /, ''));

export function destillatieRoutes(v) {
  const count = v.trays;
  const rows = Array.from({ length: count }, (_, i) => 178 + 252 * i / (count - 1));
  const feedY = rows[Math.floor(count / 2)] - 16;
  const flow = v.flow;
  const reflux = v.reflux;
  // Snelheden zijn indicatief, niet gekalibreerd in kg/h. Reflux nul is een stilstaande leiding.
  const hotFlow = flow * (1 + reflux) / 3;
  const routes = [
    { id: 'voeding', points: [[-17,feedY],[345,feedY]], color: liquid, flow },
    { id: 'topdamp', points: [[360,105],[360,48],[590,48],[590,99]], color: vapor, flow: hotFlow },
    // Koelwater loopt achter de procesbuis door de mantel. De volgende route tekent
    // de procesbuis eroverheen, met gescheiden wanden; er is geen T-koppeling.
    { id: 'koelwater', points: [[785,165],[674,165],[674,150],[627,150],[619,146],[615,137],[551,137],[540,133],[536,118],[785,118]], color: cooling, flow: hotFlow },
    { id: 'condensor', points: [[590,99],[590,175]], color: liquid, flow: hotFlow },
    { id: 'naar-vat', points: [[590,175],[590,228]], color: liquid, flow: hotFlow },
    { id: 'uit-vat', points: [[590,294],[590,355]], color: liquid, flow: hotFlow },
    { id: 'reflux', points: [[590,355],[462,355],[462,176],[415,176]], color: liquid, flow: flow * reflux / 2 },
    { id: 'destillaat', points: [[590,355],[785,355]], color: liquid, flow },
    { id: 'bodemproduct', points: [[360,515],[360,570],[785,570]], color: liquid, flow },
    { id: 'naar-verdamper', points: [[302,505],[220,505]], color: liquid, flow: hotFlow },
    { id: 'damp-terug', points: [[222,449],[253,449],[253,407],[300,407]], color: vapor, flow: hotFlow },
    { id: 'stoom', points: [[-17,482],[128,482],[192,482],[192,494],[133,494],[133,512],[103,512]], color: heat, flow: hotFlow },
    { id: 'condensaat', points: [[103,512],[77,512],[77,554],[-17,554]], color: heat, flow: hotFlow }
  ];
  return { rows, feedY, routes };
}

function label(g, text, x, y, {size=17, bold=true, align='center', color='#17364b', maxWidth}={}) {
  g.save();
  g.font = `${bold?'700':'400'} ${size}px "Atkinson Hyperlegible", Arial, sans-serif`;
  g.textAlign = align;
  g.textBaseline = 'middle';
  g.lineJoin = 'round';
  g.lineWidth = 3;
  g.strokeStyle = paper;
  if(maxWidth)g.strokeText(text,x,y,maxWidth);else g.strokeText(text,x,y);
  g.fillStyle = color;
  if(maxWidth)g.fillText(text,x,y,maxWidth);else g.fillText(text,x,y);
  g.restore();
}
function pipe(d, points, color, flow) {
  const g = d.ctx;
  g.save();
  g.beginPath();
  g.moveTo(...points[0]);points.slice(1).forEach(p=>g.lineTo(...p));
  g.lineJoin = 'round';
  g.lineCap = 'butt';
  for(const [w,c] of [[14,ink],[10,'#e2eaef'],[6.2,flow>0?color:'#889aa4']]){
    g.lineWidth=w;g.strokeStyle=c;g.stroke();
  }
  g.restore();
  d.arrow(points,'#fff',flow,52,4.2);
}
function vessel(d,x,y,w,h,inner,level=0) {
  d.rect(x,y,w,h,d.gradient(x,y,w),ink,Math.min(w/4,38));
  d.rect(x+10,y+10,w-20,h-20,inner,'#66869a',Math.min(w/5,30));
  if(level>0) {
    const g=d.ctx, z=y+10+(h-20)*(1-level);
    g.save();g.beginPath();g.roundRect(x+10,y+10,w-20,h-20,Math.min(w/5,30));g.clip();
    g.beginPath();g.moveTo(x+10,z);
    for(let i=x+10;i<x+w-9;i+=2)g.lineTo(i,z+1.6*Math.sin(i/15+d.phase*2.6));
    g.lineTo(x+w-10,y+h-10);g.lineTo(x+10,y+h-10);g.closePath();g.fillStyle='#78c0b9';g.fill();
    g.restore();
  }
}
function box(d, compact, x,y,w,h,c,t1,t2,num) {
  d.rect(x,y,w,h,'#fff',c,7);
  d.rect(x,y,5,h,c,null,2);
  if(compact){
    label(d.ctx,String(num),x+w/2,y+h/2,{size:31,color:c});
  }else{
    label(d.ctx,t1,x+w/2,y+14,{size:14.5,maxWidth:w-14});
    label(d.ctx,t2,x+w/2,y+31,{size:12.5,bold:false,maxWidth:w-14});
  }
}
function port(d,x,y,orientation) {
  // Flange is only next to the open lumen; it cannot be confused with a closed cap.
  for(const n of [-3,3]) {
    const points=orientation==='h'?[
      [[x+n,y-12],[x+n,y-6]],[[x+n,y+6],[x+n,y+12]]
    ]:[
      [[x-12,y+n],[x-6,y+n]],[[x+6,y+n],[x+12,y+n]]
    ];
    points.forEach(seg=>d.line(seg,ink,2.7));
  }
}
function arrowhead(d,x,y,direction,color) {
  if(direction==='up') d.poly([[x,y-8],[x-5,y],[x-2,y],[x-2,y+7],[x+2,y+7],[x+2,y],[x+5,y]],color,null);
  else if(direction==='down') d.poly([[x,y+8],[x-5,y],[x-2,y],[x-2,y-7],[x+2,y-7],[x+2,y],[x+5,y]],color,null);
  else if(direction==='left') d.poly([[x-8,y],[x,y-5],[x,y-2],[x+7,y-2],[x+7,y+2],[x,y+2],[x,y+5]],color,null);
  else d.poly([[x+8,y],[x,y-5],[x,y-2],[x-7,y-2],[x-7,y+2],[x,y+2],[x,y+5]],color,null);
}
function badge(d,x,y,n,compact) {
  d.ball(x,y,compact?16:11,'#fff','#bc5928',2.2);
  label(d.ctx,String(n),x,y+0.5,{size:compact?22:14,color:'#a24420'});
}

export function drawDestillatie(d,v) {
  const g=d.ctx;
  const compact=Array.isArray(d.labels);
  const {rows,feedY,routes}=destillatieRoutes(v);
  g.save();g.scale(sx,sy);g.translate(-view.x,-view.y);
  try {
    d.rect(view.x,view.y,view.w,view.h,paper);
    for(let x=view.x+24;x<view.x+view.w;x+=24)d.line([[x,0],[x,655]],'#e8eff2',1);
    for(let y=24;y<655;y+=24)d.line([[view.x,y],[view.x+view.w,y]],'#e8eff2',1);
    // Apparaatdoorsneden: proceskolom, koelwatermantel, opvangvat, reboiler.
    const temp=g.createLinearGradient(0,106,0,511);
    temp.addColorStop(0,'#ecf7f8');temp.addColorStop(.48,'#f7f3e8');temp.addColorStop(1,'#f8d7af');
    vessel(d,285,95,150,430,temp,.105);
    d.flange(278,124,164,8);d.flange(278,488,164,8);
    d.line([[315,525],[315,540],[300,540]],ink,5);
    d.line([[405,525],[405,540],[420,540]],ink,5);
    // Schotels blijven aan aantal en temperatuurverdeling uit het model gekoppeld.
    const delta=252/(rows.length-1);
    rows.forEach((y,i)=>{
      const left=i%2?302:334,right=i%2?386:418;
      const temperature=v.temperature[Math.round((rows.length-i)/rows.length*(v.temperature.length-1))];
      const hue=Math.max(0,Math.min(1,(temperature-75)/35));
      d.rect(left,y-8,right-left,8,`hsl(${174-14*hue} 37% 66%)`,null,2);
      d.rect(left,y,right-left,5,'#55788a',null,2);
      // Dezelfde perforaties voor elke schotel, buiten de valpijpen.
      for(const x of [344,352,360,368,376])d.rect(x-2,y,4,5,'#d3e2e8',null,0);
      const x=i%2?right+4:left-4;
      if(i<rows.length-1){
        const nat=v.reflux>0||i>=Math.floor(rows.length/2);
        const start=i%2?left:right;
        d.line([[x,y-8],[x,y+delta-5]],'#225e69',3);
        if(nat){
          const snelheid=i<Math.floor(rows.length/2)?v.reflux:1+v.reflux;
          const afstand=Math.abs(start-x);
          for(let j=0;j<4;j++){
            const stap=(d.phase*35*v.flow*snelheid+j*(afstand+delta)/4)%(afstand+delta);
            d.ball(start+Math.sign(x-start)*Math.min(stap,afstand),y-5+Math.max(0,stap-afstand),2,liquid,null);
          }
        }
      }
    });
    for(let i=0;i<16;i++) {
      const y=455-((i*47+d.phase*38*v.flow*(1+v.reflux)/3)%295);
      d.ball(344+8*(i%5),y,1.9,vapor,null);
    }
    d.rect(514,99,152,76,d.gradient(514,99,152),ink,15);
    d.rect(526,109,128,56,'#d1eaf4','#4080a1',8);
    for(const y of [123,137,151])d.line([[529,y],[650,y]],'#a1c8da',2);
    vessel(d,532,209,119,95,'#f7fcfc',.47);
    d.line([[550,304],[550,316],[541,316]],ink,4);
    d.line([[633,304],[633,316],[642,316]],ink,4);
    vessel(d,103,414,131,116,'#f7dfb4',.51);
    // Bubbles begin in the bath, change to rising vapor at the liquid surface.
    for(let i=0;i<7;i++){
      const f=(i/7+d.phase*.7*v.flow*(1+v.reflux)/3)%1;
      const x=126+(i*11)%72+Math.sin(f*5+i)*2,y=512-f*54;
      g.save();g.globalAlpha=f>.91?(1-f)*10:0.9;
      d.ball(x,y,1.8+1.5*f,'#ffd2a0','#ab671e',1.2);g.restore();
    }
    // One source of geometry for both the pipe casing and the moving arrows.
    const phaseChange=g.createLinearGradient(590,99,590,175);
    phaseChange.addColorStop(0,vapor);phaseChange.addColorStop(1,liquid);
    routes.forEach(r=>pipe(d,r.points,r.id==='condensor'?phaseChange:r.color,r.flow));
    const ports=[[285,feedY,'h'],[435,176,'h'],[285,407,'h'],[285,505,'h'],[234,449,'h'],[234,505,'h'],[103,482,'h'],[103,512,'h'],[360,95,'v'],[360,525,'v'],[590,99,'v'],[590,175,'v'],[590,209,'v'],[590,304,'v'],[666,150,'h'],[666,118,'h']];
    ports.forEach(p=>port(d,...p));
    // Open flow inside the vessels, without a closed pipe end.
    d.line([[345,feedY+4],[345,feedY+11]],liquid,3);arrowhead(d,345,feedY+10,'down',liquid);
    d.line([[184,449],[217,449]],vapor,3);arrowhead(d,215,449,'right',vapor);
    d.line([[302,407],[316,407],[316,390]],vapor,3);arrowhead(d,316,390,'up',vapor);
    d.line([[216,505],[209,505]],liquid,3);arrowhead(d,209,505,'left',liquid);
    d.ball(590,355,7,liquid,ink,2);
    d.ball(493,355,15,'#e7eef2',ink,2);
    d.poly([[501,350],[486,355],[501,360]],v.reflux>0?liquid:'#889aa4',null);
    box(d,compact,-142,feedY-23,125,46,liquid,'Van voedingsvat','procesmengsel',1);
    box(d,compact,-142,459,125,46,heat,'Van stoomnet','verwarmingsstoom','4a');
    box(d,compact,-142,529,125,51,heat,'Naar retour','condensaat (water)','4b');
    box(d,compact,785,95,165,44,cooling,'Naar koelsysteem','opgewarmd koelwater','5b');
    box(d,compact,785,143,165,44,cooling,'Van koelsysteem','koelwater','5a');
    box(d,compact,785,333,165,44,liquid,'Naar destillaattank','topproduct',7);
    box(d,compact,785,548,165,44,liquid,'Naar producttank','bodemproduct',8);
    const marks=[[258,feedY-21,1],[270,389,2],[130,450,3],[72,531,4],[759,103,5],[260,531,6]];
    marks.forEach(p=>badge(d,...p,compact));
    if(compact) {
      d.labels.push(...compactLabels);
      label(g,'Reflux',480,382,{size:23});
      label(g,'Kolom',360,26,{size:24});
      label(g,'Verdamper',169,399,{size:23});
      label(g,'Condensor',700,77,{size:23});
    }else{
      label(g,'Destillatiekolom',360,25,{size:17});
      label(g,'Binnen de kolom',143,78,{size:17});
      arrowhead(d,54,101,'up',vapor);label(g,'damp stijgt op',66,101,{align:'left',size:15,bold:false});
      arrowhead(d,54,127,'down',liquid);label(g,'vloeistof loopt terug',66,129,{align:'left',size:15,bold:false});
      label(g,'contact op schotels',53,151,{align:'left',size:15,bold:false});
      label(g,'koeler',360,154,{size:17});label(g,'warmer',360,459,{size:17});
      label(g,'Condensor',700,77);label(g,'Refluxvat',665,240,{align:'left'});
      label(g,'condensaat',590,277,{size:13,bold:false});
      label(g,'Verdamper',169,399);label(g,'(reboiler)',169,417,{size:13,bold:false});
      label(g,'dampruimte',177,433,{size:13,bold:false});
      label(g,'Voeding',75,feedY-16,{align:'left'});
      label(g,'Reflux',480,382);label(g,'Destillaat',700,382);
      label(g,'Bodemproduct',675,595);
      label(g,'stoom in',38,466,{size:13,bold:false});label(g,'water terug',38,578,{size:13,bold:false});
      label(g,'Paarse stoomspiraal en groene procesvloeistof zijn gescheiden door de metalen buiswand.',-142,628,{align:'left',size:14,bold:false});
    }
  }finally{g.restore();}
  // Zelfde drie Uitleg-stappen, met focusrechthoeken in de oorspronkelijke canvascoördinaten.
  return [[-145,feedY-36,590,600-(feedY-36)],[275,130,176,333],[445,80,510,310]].map(([x,y,w,h])=>[(x-view.x)*sx,y*sy,w*sx,h*sy]);
}
