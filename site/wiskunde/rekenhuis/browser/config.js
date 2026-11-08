// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {outdoorCatalog,outdoorProjects} from './estate-config.js';
// Voorlopige spelbalans; evalueren tijdens de klassentest.
export const rules = Object.freeze({startCoins:25, answers:{below:1,appropriate:2,above:3},
  completed:5,perfect:5,mastery:20,boostedRelations:['appropriate','above'],
  boosters:{double:{name:'×2-booster',multiplier:2,series:1,price:12},triple:{name:'×3-booster',multiplier:3,series:1,price:24}}});
export const styles = ['cozy-nature','scandinavisch','industrieel','modern','klassiek','bohemian','landelijk','retro','japandi','hardcore-gaming','neon-cyber','urban-street'];
export const collections = {'cozy-nature':'Cozy & Nature','hardcore-gaming':'Hardcore Gaming'};
export const categories = {seating:'Zitten',tables:'Bureaus & tafels',storage:'Opbergen',sleep:'Slapen',plants:'Planten',lighting:'Verlichting',decor:'Aankleding',equipment:'Gamingapparatuur',garden:'Tuin & buiten',play:'Buitenspelen','outdoor-water':'Water in de tuin'};
export const catalogCollections={...collections,'urban-street':'Urban & Street',garden:'Tuin & buiten'};
const item=(id,name,price,width,depth,category,asset,height,layer='furniture')=>({id,name,price,width,depth,category,asset,height,layer});
// De zes fase-1-ID's, prijzen en voetafdrukken blijven identiek.
const cozy=[
 item('chair','Bureaustoel',5,1,1,'seating','cozy-chair',70),
 item('desk','Bureau',12,2,1,'tables','cozy-desk',57),
 item('plant','Plant',4,1,1,'plants','cozy-plant',95),
 item('bed','Houten bed',15,1,2,'sleep','cozy-bed',63),
 item('cabinet','Boekenkast',9,2,1,'storage','cozy-cabinet',120),
 item('lamp','Staande lamp',6,1,1,'lighting','cozy-lamp',115),
 item('sofa','Zachte bank',18,2,1,'seating','cozy-sofa',65),
 item('rug','Geweven vloerkleed',7,3,2,'decor','cozy-rug',2,'floor'),
 item('side-table','Bijzettafel',6,1,1,'tables','cozy-side-table',38),
 item('wall-art','Botanische wanddecoratie',8,2,1,'decor','cozy-wall-art',115,'wall')
];
const gaming=[
 item('gaming-desk','Gamingbureau',18,2,1,'tables','gaming-desk',65),
 item('gaming-chair','Gamingstoel',14,1,1,'seating','gaming-chair',88),
 item('gaming-pc','Gaming-pc',19,1,1,'equipment','gaming-pc',70),
 item('gaming-monitors','Meerdere monitoren',20,2,1,'equipment','gaming-monitors',100),
 item('gaming-headset','Headsethouder',8,1,1,'equipment','gaming-headset',80),
 item('gaming-cabinet','Gamingkast',15,2,1,'storage','gaming-cabinet',115),
 item('gaming-led','LED-verlichting',9,1,1,'lighting','gaming-led',110),
 item('gaming-rig','Simracecockpit',24,2,2,'equipment','gaming-rig',95),
 item('gaming-sofa','Gamingbank',18,2,1,'seating','gaming-sofa',65),
 item('gaming-wall-art','E-sports-wanddecoratie',10,2,1,'decor','gaming-wall-art',115,'wall'),
 {...item('gaming-bed','Gamingbed',22,1,2,'sleep','gaming-bed',68),trial:'gaming'},
 {...item('gaming-rug','Gamingvloerkleed',9,3,2,'decor','gaming-rug',3,'floor'),trial:'gaming'}
];
const urban=[
 item('urban-desk','Industrieel bureau',16,2,1,'tables','urban-desk',86),
 item('urban-shelf','Stalen boekenkast',14,2,1,'storage','urban-shelf',118),
 item('urban-sofa','Petrolkleurige bank',20,2,1,'seating','urban-sofa',70),
 item('urban-bed','Industrieel bed',18,1,2,'sleep','urban-bed',66),
 item('urban-chair','Petrolkleurige stoel',9,1,1,'seating','urban-chair',79),
 item('urban-rug','Grafisch vloerkleed',8,3,2,'decor','urban-rug',3,'floor'),
 item('urban-skateboard','Street-skateboard',7,1,1,'decor','urban-skateboard',12),
 {...item('urban-sport-poster','Sportposter',10,2,1,'decor','urban-sport-poster',115,'wall'),avoidWindows:true},
 item('urban-floor-lamp','Industriële vloerlamp',11,1,1,'lighting','urban-floor-lamp',124)
];
export const catalog = [...cozy.map(i=>({...i,style:'cozy-nature'})),...gaming.map(i=>({...i,style:'hardcore-gaming'})),...urban.map(i=>({...i,style:'urban-street'}))].map(i=>Object.freeze({
 ...i,kind:'furniture',locations:['indoor'],rotations:i.layer==='wall'?[0,3]:[0,1,2,3],variants:['standaard'],assetVersion:2,
 visual:{views:[0,1,2,3].map(r=>i.trial==='gaming'?`assets/gaming-trial/${i.asset}-${r}.svg`:i.style==='urban-street'?`assets/urban-trial/${i.asset}-${r}.svg`:`assets/${i.asset}-${r}.svg`),size:{width:320,height:320},anchor:{x:160,y:180},
 animation:i.category==='lighting'?{kind:'light',duration:1200}:null}
}));
catalog.push(...outdoorCatalog);
export const product = id => catalog.find(item=>item.id===id)??outdoorProjects.find(item=>item.id===id);
// Bouwprijzen en technische grenzen staan los van de beloningsberekening.
export const building = Object.freeze({small:{name:'Kleine kamer',price:800,width:4,depth:4},large:{name:'Grote kamer',price:1500,width:6,depth:8},floor:{name:'Extra verdieping',price:2000,width:6,depth:6}});
export const houseRules = Object.freeze({maxFloors:8,maxRoomsPerFloor:12,maxCoordinate:64,levelEvery:800});
export const floorFinishes={oak:'Warm eiken',ash:'Licht hout',dark:'Donker hout'};
export const wallFinishes={cream:'Warm wit',sage:'Saliegroen',charcoal:'Antraciet'};
