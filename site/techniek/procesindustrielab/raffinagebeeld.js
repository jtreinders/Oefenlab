// Zelfstandige, goedgekeurde KGT-tekenlaag (22-12-2026).
// Bronnen voor de proceslogica: EIA, Refining crude oil – the refining process;
// BINAS vmbo-kgt, destilleerkolom met producten en toepassingen (terminologie).
// Geen overgenomen BINAS-afbeelding. Alle routes en afmetingen zijn schematisch.
const paper = '#f8f6f1', ink = '#35434a', raw = '#503527', hot = '#af6135';
export const productStyles = [
  ['gas', '#82719c', 'Raffinaderijgas', 'Bijv. LPG en chemie'],
  ['benzine', '#dfb642', 'Benzinefractie', 'Grondstof voor autobenzine'],
  ['nafta', '#b49b35', 'Nafta', 'Grondstof voor chemie / kraken'],
  ['kerosine', '#c88a29', 'Kerosine', 'Vliegtuigbrandstof na behandeling'],
  ['gasolie', '#a85a37', 'Gasolie', 'Diesel en huisbrandolie'],
  ['zwaar', '#824737', 'Zware destillaten', 'Smeerolie, was na verwerking'],
  ['residu', '#59413a', 'Residu', 'Stookolie / bitumen na verwerking']
];
const format = new Intl.NumberFormat('nl-NL',{maximumFractionDigits:1});
const Y = [208,248,288,328,368,408,448,488,528,568];
const area = { x: 15, y: 82, w: 1410, h: 700 };
const sx = 760 / area.w, sy = 440 / area.h;
const productPoints = [
  [[941,152],[995,152]], [[900,212],[900,222],[995,222]],
  [[762,284],[995,284]], [[762,364],[995,364]], [[762,444],[995,444]], [[762,524],[995,524]],
  [[670,704],[670,745],[995,745]]
];

export function raffinageRoutes(v) {
  const product = Object.fromEntries(v.products.map(p => [p.id, p.mass]));
  const routes = [
    { id: 'toevoer', color: raw, flow: v.flow, points: [[189,533],[216,533],[216,471],[245,471]] },
    { id: 'ovenspiraal', color: raw, flow: v.flow, points: [[245,471],[425,471],[425,503],[274,503],[274,536],[425,536],[425,565],[348,565]] },
    { id: 'warme-voeding', color: hot, flow: v.flow, points: [[348,565],[293,565],[293,589],[454,589],[484,589],[484,600],[568,600]] },
    { id: 'topdamp', color: productStyles[0][1], flow: (product.gas + product.benzine) / 200, points: [[670,130],[670,106],[822,106],[822,152],[865,152]] }
  ];
  productStyles.forEach(([id,color],i)=> routes.push({ id,color,flow: product[id]/200, mass:product[id],points: productPoints[i] }));
  return routes;
}
function label(g,t,x,y,{size=19,weight=700,color=ink,align='left',max}={}){
  g.save();g.font=`${weight} ${size}px "Atkinson Hyperlegible", Arial, sans-serif`;g.textAlign=align;g.textBaseline='middle';
  g.fillStyle=color;if(max)g.fillText(t,x,y,max);else g.fillText(t,x,y);g.restore();
}
function oilPipe(d,routes){
  const all=routes.flatMap((r,i)=>i?r.points.slice(1):r.points);
  d.line(all,ink,19);d.line(all,'#dddeda',15);
  routes.forEach(r=>{d.line(r.points,r.color,10);d.arrow(r.points,'#fff9ed',r.flow,68,4.2);});
}
function pipe(d,r){
  const color=r.flow>0?r.color:'#a5a9a7';
  d.line(r.points,ink,19);d.line(r.points,'#dddeda',15);d.line(r.points,color,10);
  // Arrow geometry is identical to the tube geometry; stopped product routes are grey.
  d.arrow(r.points,'#fff9ed',r.flow,68,4.2);
}
function port(d,x,y,vertical=false){
  if(vertical){
    d.line([[x-14,y-4],[x-6,y-4]],ink,3);d.line([[x+6,y-4],[x+14,y-4]],ink,3);
    d.line([[x-14,y+4],[x-6,y+4]],ink,3);d.line([[x+6,y+4],[x+14,y+4]],ink,3);
  }else{
    d.line([[x-4,y-14],[x-4,y-6]],ink,3);d.line([[x-4,y+6],[x-4,y+14]],ink,3);
    d.line([[x+4,y-14],[x+4,y-6]],ink,3);d.line([[x+4,y+6],[x+4,y+14]],ink,3);
  }
}
function steel(g,x,w){
  const grad=g.createLinearGradient(x,0,x+w,0);
  for(const [a,c] of [[0,'#67737a'],[.18,'#c7c9c7'],[.5,'#e6e5df'],[.78,'#a7adaa'],[1,'#646f74']])grad.addColorStop(a,c);
  return grad;
}
function tower(g,x1,x2,top,bottom){
  g.beginPath();g.moveTo(x1,top+45);g.quadraticCurveTo(x1,top,(x1+x2)/2,top);g.quadraticCurveTo(x2,top,x2,top+45);
  g.lineTo(x2,bottom-39);g.quadraticCurveTo(x2,bottom,(x1+x2)/2,bottom);g.quadraticCurveTo(x1,bottom,x1,bottom-39);g.closePath();
}
function badge(d,x,y,n,compact){
  d.ball(x,y,compact?22:14,'#fffdf9','#985034',2.2);label(d.ctx,n,x,y+1,{size:compact?30:15,color:'#844526',align:'center'});
}
export function drawRaffinage(d,v){
  const g=d.ctx,compact=Array.isArray(d.labels),routes=raffinageRoutes(v);
  g.save();g.scale(sx,sy);g.translate(-area.x,-area.y);
  try{
    d.rect(area.x,area.y,area.w,area.h,paper);
    for(let x=area.x+24;x<area.x+area.w;x+=28)d.line([[x,area.y],[x,area.y+area.h]],'#e9e6de',1);
    for(let y=area.y+24;y<area.y+area.h;y+=28)d.line([[area.x,y],[area.x+area.w,y]],'#e9e6de',1);
    // Industrial column, cutaway and ladder.
    d.rect(594,696,18,53,'#7f8a8e',ink,3);d.rect(730,696,18,53,'#7f8a8e',ink,3);d.rect(580,747,182,7,'#67737a',null,2);
    tower(g,548,792,130,719);g.fillStyle=steel(g,548,244);g.fill();g.strokeStyle=ink;g.lineWidth=3;g.stroke();
    g.save();tower(g,568,772,136,709);g.clip();
    const temp=g.createLinearGradient(0,160,0,690);
    temp.addColorStop(0,'#e7e8e8');temp.addColorStop(.4,'#f8e9c9');
    temp.addColorStop(1,v.ovenTemperature>=300?'#eeae79':'#ead3b7');
    d.rect(568,136,204,579,temp);
    d.rect(568,678,204,36,'#503527');
    const trayColors=['#e5e1b5','#d7c585','#d5ba68','#c1a049','#ba8d39','#ae762a','#9c6730','#89502d','#75452c','#6d4634'];
    Y.forEach((y,i)=>{
      const left=i%2?568:612,right=i%2?729:772,edge=i%2?right:left;
      d.rect(left,y-8,right-left,8,trayColors[i]);d.rect(left,y,right-left,6,'#58636a');
      for(let j=0;j<6;j++)d.ball(left+16+j*(right-left-32)/5,y-12,2.1,'#ede7d7','#9e815c',.6);
      if(i<Y.length-1){
        d.line([[edge,y-13],[edge,y+37]],'#6e777b',3);
        d.arrow([[edge+(i%2?-8:8),y-6],[edge+(i%2?-8:8),y+36]],'#755248',v.flow,42,4.8);
        d.poly([[670,y+12],[664,y+22],[668,y+22],[668,y+31],[672,y+31],[672,y+22],[676,y+22]],'#946036',null);
        d.ball(680,y+26-((d.phase*10*v.flow+i*7)%12),2.1,'#946036',null);
      }
    });
    [625,670,715].forEach((x,i)=>{d.poly([[x,581],[x-8,596],[x-3,596],[x-3,625],[x+3,625],[x+3,596],[x+8,596]],'#946036',null);d.ball(x+10,628-((d.phase*24*v.flow+i*17)%47),2.8,'#946036',null);});
    d.arrow([[749,625],[749,671]],'#755248',v.products.at(-1).mass/160,42,6);
    g.restore();
    for(const y of [174,606,681]){
      d.rect(539,y,29,8,steel(g,539,29),ink,2);d.rect(772,y,29,8,steel(g,772,29),ink,2);
      [548,792].forEach(x=>d.ball(x,y+4,2,'#303a3e',null));
    }
    for(const y of [220,350,480,630]){
      d.rect(500,y,48,5,'#667579',null,1);d.line([[501,y],[539,y+24]],'#9a9f9e',2);
      d.line([[504,y],[504,y-25],[543,y-25]],'#838d8f',2);
    }
    d.line([[518,193],[518,660]],'#69777d',2.5);d.line([[534,193],[534,660]],'#69777d',2.5);
    for(let y=200;y<661;y+=16)d.line([[518,y],[534,y]],'#839194',1.6);
    // Oil reservoir and furnace. The liquid path enters and crosses the furnace, never bypasses it.
    d.rect(66,429,137,156,steel(g,66,137),ink,16);d.rect(80,442,109,125,'#efebe3','#6b7b82',9);
    d.rect(80,486,109,80,raw,null,6);g.beginPath();g.ellipse(134.5,486,54.5,9,0,0,Math.PI*2);g.fillStyle='#70513b';g.fill();
    g.beginPath();g.ellipse(134.5,430,68,14,0,0,Math.PI*2);g.fillStyle=steel(g,66,137);g.fill();g.strokeStyle=ink;g.lineWidth=2;g.stroke();
    d.rect(82,584,13,35,'#626f75');d.rect(175,584,13,35,'#626f75');
    d.rect(394,367,28,67,steel(g,394,28),ink,3);d.rect(388,366,40,8,'#647177',null,2);
    d.poly([[245,435],[265,397],[435,397],[455,435],[455,650],[245,650]],steel(g,245,210),ink);
    const fire=g.createLinearGradient(0,438,0,630);fire.addColorStop(0,'#574640');fire.addColorStop(1,'#c57248');
    d.rect(261,438,178,192,fire,'#514842',3);
    for(let y=447;y<622;y+=21){d.line([[264,y],[436,y]],'#a48a7b',.9);for(let x=275+(y%2)*10;x<433;x+=24)d.line([[x,y],[x,y+20]],'#8e756a',.6);}
    for(const [i,x] of [291,350,409].entries()){
      d.rect(x-10,616,20,10,'#34393b','#aaadad',2);
      const h=(v.ovenTemperature>=300?28:17)+Math.sin(d.phase*5+i)*2;
      g.beginPath();g.moveTo(x-8,615);g.quadraticCurveTo(x-15,600,x-2,615-h);g.quadraticCurveTo(x,603,x+7,615-h*.72);
      g.quadraticCurveTo(x+15,608,x+8,615);g.closePath();g.fillStyle='#ffb650';g.fill();
      d.poly([[x-3,615],[x,615-h*.43],[x+4,615]],'#ffe6a1',null);
    }
    d.rect(267,650,18,42,'#68747b');d.rect(415,650,18,42,'#68747b');
    // Simplified overhead cooling/separation: gas leaves in vapor space, light liquid from bottom.
    d.rect(850,126,101,103,steel(g,850,101),ink,14);d.rect(860,139,81,76,'#ebedf0','#71828c',7);
    d.rect(861,189,79,25,v.products[1].mass>0?'#d7b95e':'#d6d3c8',null,4);
    // All pipes drawn on the actual apparatus connection sites.
    oilPipe(d,routes.slice(0,3));routes.slice(3).forEach(r=>pipe(d,r));
    [[203,533],[245,471],[455,589],[548,600],[670,130,true],[850,152],[950,152],[951,222],[792,284],[792,364],[792,444],[792,524],[670,715,true]].forEach(args=>port(d,...args));
    // Product labels are also rendered as numbered and textual mobile alternatives.
    const marks=[[230,444,1],[484,570,2]];
    marks.forEach(p=>badge(d,...p,compact));
    const boxY=[119,190,258,338,418,498,713];
    productStyles.forEach(([id,color,name,sub],i)=>{
      const y=boxY[i],mass=v.products[i].mass;
      d.rect(998,y,365,55,'#fffdf9',mass>0?color:'#929897',10);
      d.rect(999,y+1,7,53,mass>0?color:'#929897',null,3);
      if(compact){
        label(g,String(i+3),1176,y+27,{size:33,align:'center',color:ink});
      }else{
        label(g,name,1018,y+18,{size:20,max:228});
        const value = mass>0 ? `${format.format(mass)} kg/h` : 'Geen afname';
        label(g,value,1350,y+18,{size:15,align:'right',weight:500,max:99});
        label(g,sub,1018,y+41,{size:15,weight:400,max:325,color:'#526169'});
      }
    });
    if(compact){
      d.labels.push('Ruwe olie: uit het voorraadvat door de gesloten ovenbuizen.','Verhitte voeding: komt onder in de kolom (deels damp, deels vloeistof).',...productStyles.map(([, ,name,use])=>name+': '+use+'.'));
      label(g,'Oven',350,350,{size:32,align:'center'});label(g,'Kolom',490,164,{size:30,align:'right'});label(g,'Topkoeling',900,94,{size:27,align:'center'});
    }else{
      label(g,'Fractioneerkolom',485,153,{size:23,align:'right'});d.line([[491,151],[550,151]],'#7c8585',1.5);
      label(g,'Ruwe olie',54,362,{size:25});label(g,'Uit voorraadvat',54,388,{size:17,weight:400});
      label(g,'Verhittingsoven',348,329,{size:24,align:'center'});label(g,'Olie blijft in gesloten buizen',348,354,{size:17,align:'center',weight:400});
      label(g,'Topkoeling en scheiding',954,94,{size:17,align:'center',max:240});
      label(g,'gas',900,170,{size:14,color:'#695780',align:'center'});label(g,'vloeistof',900,200,{size:12,color:'#735e28',align:'center'});
      label(g,'Verhitte voeding → kolom',348,710,{size:19,color:'#84482c',align:'center'});
      label(g,'Koeler bovenin',830,566,{size:19,color:'#6e7373'});
      label(g,'Damp stijgt op ↑',830,593,{size:19,color:'#946036',weight:500});
      label(g,'Vloeistof daalt ↓',1050,593,{size:19,color:'#755248',weight:500});
      label(g,'Warmer onderin',830,626,{size:19,color:'#a14e2e'});
      label(g,'Flashzone',830,661,{size:21,color:'#763c23'});label(g,'Deels damp, deels vloeistof',830,686,{size:17,weight:400,color:'#63442e'});
      d.line([[823,661],[805,661],[786,647]],'#946036',1.5);
    }
  }finally{g.restore();}
  return [[45,319,523,411],[535,125,270,599],[807,104,565,665],[827,250,545,517],[748,260,624,235]].map(([x,y,w,h])=>[(x-area.x)*sx,(y-area.y)*sy,w*sx,h*sy]);
}
