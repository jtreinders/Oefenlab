// Zelfgetekende functionele doorsnede. Stoom/condensaat is een hulpstroom,
// geen deel van de procesmassabalans. De lucht passeert één keer de band.
// GEA: steam-heated evaporators; ANDRITZ: ventilated belt dryers.
export const ROUTES = Object.freeze({
  feed: [[50,150],[205,150],[205,164]],
  vapor: [[264,95],[264,42],[395,42]],
  steam: [[50,218],[202,218],[315,218],[315,244],[207,244],[207,269],[254,269]],
  condensate: [[254,269],[315,269],[315,288],[183,288],[50,288]],
  concentrate: [[264,313],[264,353],[383,353],[383,182],[438,182],[438,220]],
  coldAir: [[731,346],[702,346]],
  air: [[702,346],[650,346],[650,292]],
  moistAir: [[553,159],[553,106],[731,106]],
  product: [[690,236],[706,258],[737,258]]
});
const col = { ink:'#243c51', seam:'#546d80', metal:'#c4d2de', blue:'#186993', vapor:'#7757a0', steam:'#bf531f', condensate:'#257bb6', concentrate:'#a66e16', hotAir:'#bb5a25', coldAir:'#5f8196', moistAir:'#1c767d' };
export const INDAMP_LEGENDA = Object.freeze([[col.blue,'Natte voeding'],[col.steam,'Verwarmingsstoom'],[col.condensate,'Condensaat'],[col.vapor,'Waterdamp uit voeding'],[col.concentrate,'Concentraat en product'],[col.coldAir,'Koude lucht'],[col.hotAir,'Warme lucht'],[col.moistAir,'Vochtige lucht']]);
const mix=(a,b,f)=>a+(b-a)*f;
export function drawIndampen(d,v,tank,pump){
  const {feed,vapor,steam,condensate,concentrate,coldAir,air,moistAir,product}=ROUTES;
  d.floor(55,406,650);
  // Alle media lopen door een eigen, aangesloten leiding.
  tank(d,183,78,162,251,.65,'#efc477');
  d.pipe(feed,col.blue,v.flow,16,true); d.arrow([[205,164],[205,185]],col.blue,v.flow,19,3); d.label('Natte voeding',50,125,{strong:true});
  d.pipe(vapor,col.vapor,v.evaporation*2,16,true); d.label('Waterdamp uit voeding',395,20,{align:'right',strong:true,size:15});
  d.label('Onder vacuüm',264,119,{align:'center',size:15});
  // Exact één buiswand over de hele warmtewisselaar. Alleen het medium
  // verandert van kleur waar de stoom schematisch condenseert.
  d.pipe([...steam,...condensate.slice(1)],col.steam,v.heatFlow,14,true);
  d.line(condensate,v.heatFlow>0?col.condensate:'#9aabb8',7,[],'butt');
  d.arrow(condensate,'#fff',v.heatFlow,43,4);
  d.label('Verwarmingsstoom',50,197,{strong:true,size:15});
  d.label('Condensaat',50,310,{strong:true,size:15});
  d.label('Verwarmingsbundel',52,251,{size:13});
  d.line([[170,251],[202,244]],col.seam,1.3);
  d.label('Stoom wordt water',52,270,{size:13});
  d.line([[171,270],[254,269]],col.seam,1,[],'butt');
  for(let i=0;i<18;i++){
    const f=(i*.171+d.phase*.4*v.evaporation)%1;
    if(i/18>=v.evaporation) continue;
    const x=199+i*31%130,y=213-f*105;
    if(y>=173) d.ball(x,y,1.9+f*2.7,'#fff7dd',col.steam,.8);
    else d.ball(x,y,1.8,'#d7cce5',null);
  }
  d.code('PT',345,104);
  
  d.label('Concentraat',330,397,{align:'center',strong:true,size:15});
  // Band en plenum in doorsnede: lucht stroomt onderaan in, door het
  // geperforeerde draagvlak + product en voert het water bovenaan af.
  d.rect(408,151,275,166,d.gradient(408,151,275),col.ink,14);
  d.rect(419,161,253,144,'#fbedd9',col.seam,8);
  d.rect(422,269,246,34,'#f3c9a9',col.seam,5);
  d.rect(423,163,245,48,'#d7e8e7',null,5);
  d.pipe(moistAir,col.moistAir,v.airFlow,14,true);
  d.label('Vochtige lucht uit',731,82,{align:'right',strong:true,size:15});
  d.pipe([...coldAir,...air.slice(1)],col.hotAir,v.airFlow,14,true);
  d.line(coldAir,v.airFlow>0?col.coldAir:'#9aabb8',7,[],'butt'); d.arrow(coldAir,'#fff',v.airFlow,23,3);
  // Verwarmingsweerstand in een open luchtkanaal, met medium vóór/na.
  d.rect(678,329,45,6,'#a9b8c5',col.ink,2);
  d.rect(678,357,45,6,'#a9b8c5',col.ink,2);
  d.line([[722,335],[684,335]],col.seam,2,[],'butt');
  d.line([[722,357],[684,357]],col.seam,2,[],'butt');
  d.line([[685,340],[690,352],[695,340],[700,352],[705,340],[710,352],[716,340]],v.airFlow?col.steam:'#8797a2',2.4);
  d.label('Koude lucht in',735,375,{align:'right',strong:true,size:14});
  d.label(v.airFlow>0?'Lucht wordt warm':'Verwarmer uit',711,399,{align:'right',size:13});
  d.line([[675,395],[699,362]],col.seam,1.2);
  // Invoeropening en verdeelbak aan de bovenzijde van de band.
  d.poly([[427,217],[451,217],[445,231],[433,231]],'#e3b45e',null);
  d.line([[427,217],[433,231],[445,231],[451,217]],col.ink,1.8);
  d.pipe(concentrate,col.concentrate,v.concentrateFlow,14,true);
  pump(d,330,353,v.concentrateFlow*800);
  // Luchtstroom door echte zichtbare gaten in de band en het productbed.
  // Tussen de rollen loopt de bovenste perforatieband naar rechts.
  const holes=[461,506,551,596,641];
  for(const x of holes){
    if(v.airFlow>0) d.line([[x,295],[x,181]],'#d39062',1.6,[4,5],'butt');
    d.arrow([[x,295],[x,251],[x,228],[x,181]],col.hotAir,v.airFlow,35,3.8);
  }
  for(const x of [431,659]){
    d.ball(x,247,11,'#8fa8b9',col.ink,1.3);
    for(let i=0;i<5;i++){const a=i*Math.PI*2/5+d.phase*v.concentrateFlow*4;d.line([[x,247],[x+7*Math.cos(a),247+7*Math.sin(a)]],col.seam,1.4);}
    d.ball(x,247,2.7,col.ink,null);
  }
  // Zichtbaar luchtkanaal tussen de boven- en onderzijde van de band.
  d.line([[431,256],[659,256]],col.ink,3,[],'butt');
  for(let x=436;x<659;x+=9){d.rect(x,238,5,4,'#526d80',col.ink,0);}
  for(let i=0;i<15;i++){
    const progress=((i/15+d.phase*.12*v.concentrateFlow)%1);
    const x=433+progress*227;
    const moisture=mix(v.concentrateMoisture,v.productMoisture,progress);
    const r=mix(2,7,moisture), cy=238-r;
    d.ball(x,cy,r,'#c8a05a',col.ink,.65);
    // Water in natte korrels: de marker wordt kleiner als het vocht afneemt.
    if(moisture>.08)d.ball(x,cy,mix(.8,2.3,moisture),col.blue,null);
    if(v.drying>0 && i%3===0){const f=(i*.173+d.phase*.34*v.drying)%1; d.ball(x,cy-8-f*49,2.1,'#e1f6f7',col.moistAir,.8);}
  }
  d.arrow([[451,218],[649,218]],col.concentrate,v.concentrateFlow,60,3.2);
  d.label(v.drying>0?'Natter':'Vochtig',456,211,{size:11});d.label(v.drying>0?'Droger':'Zelfde vocht',651,211,{size:11,align:'right'});
  d.label(v.drying>0?'Water verdampt':'Geen waterverdamping',662,185,{align:'right',strong:true,size:13,color:col.moistAir});
  d.pipe(product,col.concentrate,v.productFlow,12,true);
  d.line([[659,234],[690,236]],col.concentrate,6);
  d.line([[659,242],[690,244]],col.ink,2);d.label('Product uit',737,280,{align:'right',strong:true,size:12});
  d.label('Banddroger',666,139,{align:'right',strong:true,size:16});
  d.label('Geperforeerde band',545,283,{align:'center',size:13});
  d.line([[545,274],[550,242]],col.seam,1.1);
  return [[45,178,302,161],[180,22,227,144],[407,83,336,311]];
}
