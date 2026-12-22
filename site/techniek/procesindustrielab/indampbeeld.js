// Zelfgetekende functionele doorsnede. Stoom/condensaat is een hulpstroom,
// geen deel van de procesmassabalans. De lucht passeert één keer de band.
// GEA: steam-heated evaporators; ANDRITZ: ventilated belt dryers.
export const ROUTES = Object.freeze({
  feed: [[50,150],[205,150]],
  vapor: [[264,95],[264,42],[395,42]],
  steam: [[50,218],[202,218],[315,218],[315,244],[207,244],[207,269]],
  condensate: [[207,269],[315,269],[315,288],[183,288],[50,288]],
  concentrate: [[264,313],[264,353],[383,353],[383,182],[438,182],[438,220]],
  air: [[731,346],[650,346],[650,292]],
  moistAir: [[553,159],[553,106],[731,106]],
  product: [[690,236],[706,258],[737,258]]
});
const col = { ink:'#243c51', seam:'#546d80', metal:'#c4d2de', blue:'#186993', vapor:'#7757a0', steam:'#bf531f', condensate:'#257bb6', concentrate:'#a66e16', hotAir:'#bb5a25', moistAir:'#1c767d' };
export const INDAMP_LEGENDA = Object.freeze([[col.blue,'Natte voeding'],[col.steam,'Verwarmingsstoom'],[col.condensate,'Condensaat'],[col.vapor,'Waterdamp uit voeding'],[col.concentrate,'Concentraat en product'],[col.hotAir,'Warme lucht'],[col.moistAir,'Vochtige lucht']]);
const mix=(a,b,f)=>a+(b-a)*f;
export function drawIndampen(d,v,tank,pump){
  const {feed,vapor,steam,condensate,concentrate,air,moistAir,product}=ROUTES;
  d.floor(55,406,650);
  // Alle media lopen door een eigen, aangesloten leiding.
  tank(d,183,78,162,251,.65,'#efc477');
  d.pipe(feed,col.blue,v.flow); d.arrow([[205,151],[205,186]],col.blue,v.flow,28,4); d.label('Natte voeding',50,125,{strong:true});
  d.pipe(vapor,col.vapor,v.evaporation*2); d.label('Waterdamp uit voeding',395,20,{align:'right',strong:true,size:15});
  d.label('Onder vacuüm',264,119,{align:'center',size:15});
  d.pipe(steam,col.steam,v.heatFlow,14);
  d.pipe(condensate,col.condensate,v.heatFlow,14);
  d.label('Verwarmingsstoom',50,197,{strong:true,size:15});
  d.label('Condensaat',50,310,{strong:true,size:15});
  d.label('Verwarmingsbundel',52,251,{size:13});
  d.line([[170,251],[202,244]],col.seam,1.3);
  for(let i=0;i<18;i++){
    const f=(i*.171+d.phase*.4*v.evaporation)%1;
    if(i/18>=v.evaporation) continue;
    const x=199+i*31%130,y=213-f*105;
    if(y>=173) d.ball(x,y,1.9+f*2.7,'#fff7dd',col.steam,.8);
    else d.ball(x,y,1.8,'#d7cce5',null);
  }
  d.code('PT',345,104);
  d.pipe(concentrate.slice(0,4),col.concentrate,v.concentrateFlow,14);
  pump(d,330,353,v.concentrateFlow*800);
  d.label('Concentraat',330,392,{align:'center',strong:true,size:15});
  // Band en plenum in doorsnede: lucht stroomt onderaan in, door het
  // geperforeerde draagvlak + product en voert het water bovenaan af.
  d.rect(408,151,275,166,d.gradient(408,151,275),col.ink,14);
  d.rect(419,161,253,144,'#fbedd9',col.seam,8);
  d.rect(422,269,246,34,'#f3c9a9',col.seam,5);
  d.rect(423,163,245,48,'#d7e8e7',null,5);
  d.pipe(moistAir,col.moistAir,v.airFlow,14);
  d.label('Vochtige lucht uit',731,82,{align:'right',strong:true,size:15});
  d.pipe(air,col.hotAir,v.airFlow,14);
  // Heater in luchttoevoer; niet de productleiding.
  d.rect(683,334,30,24,'#c4d2de',col.ink,5);
  d.line([[687,346],[691,339],[698,353],[704,339],[709,346]],v.airFlow?col.hotAir:'#8b9aa5',3);
  d.label('Lucht in',731,374,{align:'right',strong:true,size:15});
  d.label('Verwarmer',679,390,{align:'right',size:13});
  // Invoeropening en verdeelbak aan de bovenzijde van de band.
  d.pipe(concentrate.slice(3),col.concentrate,v.concentrateFlow,14);
  d.poly([[427,217],[451,217],[445,231],[433,231]],'#e3b45e',col.ink);
  for(const x of [431,659]) d.ball(x,247,11,'#8fa8b9',col.ink,1.3);
  d.rect(430,238,230,18,'#546d80',col.ink,7);
  for(let x=434;x<=656;x+=12){d.rect(x,241,4,6,'#ebf3f5');d.rect(x,250,4,3,'#ebf3f5');}
  for(let i=0;i<15;i++){
    const progress=((i/15+d.phase*.12*v.concentrateFlow)%1);
    const x=433+progress*227;
    const moisture=mix(v.concentrateMoisture,v.productMoisture,progress);
    const color=moisture>.45?'#bb914c':'#d5a257';
    d.ball(x,234-mix(2,7,moisture)*.4,mix(2,7,moisture),color,col.ink,.65);
  }
  // Perforaties hebben een luchtpijl door de band. Droogproces neemt
  // zichtbaar af wanneer drogervermogen daalt; bij nul geen dampdeeltjes.
  for(let i=0;i<5;i++){
    const x=454+i*45;
    d.arrow([[x,295],[x,244],[x,213],[x,175]],col.hotAir,v.airFlow,42,4);
    if(v.drying>0){const f=(i*.173+d.phase*.18*v.drying)%1; d.ball(x+7,221-f*47,2.4,'#fdfefe',col.moistAir,.8);}
  }
  d.pipe(product,col.concentrate,v.productFlow,12);
  d.line([[659,234],[690,236]],col.concentrate,6);
  d.line([[659,242],[690,244]],col.ink,2);d.label('Product uit',737,277,{align:'right',strong:true,size:13});
  d.label('Banddroger',666,139,{align:'right',strong:true,size:16});
  d.tag('Lucht door de band',665,201,[610,261],'right');
  return [[45,178,302,161],[180,22,227,144],[407,83,336,311]];
}
