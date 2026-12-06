// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {newOutdoorProjects} from './landgoed-projectaanwinsten.js';
// Voorlopige buitenprijzen. De rekenbeloningen worden hier niet gewijzigd.
export const estateRules=Object.freeze({parcelPrice:1500,parcelSize:24,maxParcels:16,maxProjects:40,maxCoordinate:96,minZoom:.5,maxZoom:4});
export const areaTypes={garden:{name:'Tuin',enabled:true},projects:{name:'Sport & grote projecten',enabled:true},zoo:{name:'Dierentuin',enabled:false},stadium:{name:'Stadion',enabled:false},villa:{name:'Luxe villa',enabled:false},helipad:{name:'Helikopterplatform',enabled:false},castle:{name:'Fantasiekasteel',enabled:false},space:{name:'Ruimtevaart',enabled:false}};
const visual=(id,w,d,height)=>({views:[0,1,2,3].map(r=>`assets/outdoor/${id}-${r}.svg`),size:{width:1024,height:768},anchor:{x:512,y:240}});
const item=(id,name,price,width,depth,height,category='garden',layer='furniture')=>({id,name,price,width,depth,height,category,layer,style:'garden',kind:'furniture',locations:['outdoor'],rotations:[0,1,2,3],variants:['standaard'],assetVersion:4,visual:visual(id,width,depth,height)});
export const outdoorCatalog=[
 item('garden-tree','Boom',80,2,2,160),item('garden-shrub','Struik',25,1,1,42),item('garden-flowers','Bloemenperk',20,2,1,20),
 item('garden-bench','Tuinbank',60,2,1,55),item('garden-table','Tuintafel',90,2,2,52),item('garden-swing','Schommel',250,3,2,150,'play'),
 item('garden-trampoline','Trampoline',300,3,3,90,'play'),item('garden-pond','Vijver',450,3,3,12,'outdoor-water'),item('garden-fountain','Fontein',600,2,2,100,'outdoor-water'),
 item('garden-path','Tuinpad',10,1,1,2,'garden','floor'),item('garden-fence','Hek',30,1,1,55),item('garden-umbrella','Parasol',150,2,2,130),
 item('garden-lounger','Ligstoel',180,1,2,65),item('garden-shed','Tuinhuisje',750,3,3,140),item('garden-light','Buitenverlichting',50,1,1,120),item('garden-vegetables','Moestuin',65,2,2,25)
];
outdoorCatalog.find(i=>i.id==='garden-light').visual.animation={kind:'light',duration:1200};
const project=(id,name,width,depth,height,steps)=>({id,name,width,depth,height,price:steps.reduce((n,s)=>n+s[1],0),category:'sports',style:'garden',kind:'project',layer:'furniture',locations:['outdoor'],zones:['projects'],rotations:[0,1,2,3],variants:['standaard'],stages:steps.map(([name,price],i)=>({name,price,views:[0,1,2,3].map(r=>`assets/outdoor/${id}-stage${i+1}-${r}.svg`)})),visual:visual(id,width,depth,height)});
export const outdoorProjects=[
 project('sport-basketball','Basketbalveld',6,4,100,[['Grond voorbereiden',250],['Sportvloer en baskets',700],['Lijnen en afwerking',250]]),
 project('sport-football','Voetbalveld',10,7,95,[['Grond voorbereiden',600],['Gras en doelen',1800],['Lijnen en omheining',600]]),
 project('sport-tennis','Tennisbaan',8,5,70,[['Grond voorbereiden',500],['Baan en net',1500],['Lijnen en hekwerk',500]]),
 project('sport-pool','Zwembad',8,6,75,[['Grond voorbereiden',400],['Zwembad aanleggen',2600],['Terras bouwen',1400],['Ligstoelen en decoratie',600]]),
 project('sport-skate','Skatepark',6,5,95,[['Grond voorbereiden',300],['Rampen en rails',1100],['Afwerking en zitplek',400]]),
 project('sport-stand','Kleine tribune',4,2,115,[['Fundering voorbereiden',150],['Zitrijen bouwen',450],['Dak en afwerking',150]]),
 ...newOutdoorProjects
];
for(const p of outdoorProjects)p.visual.views=p.stages.at(-1).views;
export const projectType=id=>outdoorProjects.find(p=>p.id===id);
export const phaseView=(item,phase,rotation)=>item.stages?item.stages[Math.max(0,Math.min(item.stages.length-1,phase-1))].views[rotation]:item.visual.views[rotation];
