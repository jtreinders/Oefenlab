// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Regels uit fase 5F; prijzen en beschikbaarheid blijven in config.js.
import {catalog,building} from './config.js';
import {outdoorProjects} from './estate-config.js';
export const RULES_VERSION=1;
export const proposals=[
 ['reading-armchair','Leesfauteuil',40],['low-display','Lage vitrinekast',50],['round-dining-table','Ronde eettafel',60],['workbench','Werkbank',70],['indoor-plant-rack','Plantenrek',80],['sideboard','Dressoir',90],['corner-sofa','Grote hoekbank',100],['music-console','Muziekmeubel',120],['table-football','Tafelvoetbaltafel',150],['grand-piano','Vleugelpiano',200]
].map(([id,name,price])=>({id,name,price,proposed:true}));
export const items=[...catalog,...proposals];
const set=(id,name,ids)=>({id,name,ids});
export const sets=[
 set('reading','Leeshoek',['chair','lamp','cabinet','side-table','rug']),
 set('bedroom','Slaapkamer',['bed','plant','wall-art','cabinet','rug']),
 set('gaming','Gaminghoek',['gaming-desk','gaming-chair','gaming-pc','gaming-monitors','gaming-headset']),
 set('lounge','Woonhoek',['sofa','side-table','rug','lamp','wall-art']),
 set('gaming-studio','Gamingstudio',['gaming-cabinet','gaming-led','gaming-rig','gaming-sofa','gaming-wall-art']),
 set('garden','Basistuin',['garden-tree','garden-shrub','garden-flowers','garden-bench','garden-path']),
 set('terrace','Terras',['garden-table','garden-umbrella','garden-lounger','garden-light','garden-fence']),
 set('play','Buitenspelen',['garden-swing','garden-trampoline','garden-vegetables']),
 set('water','Watertuin',['garden-pond','garden-fountain','garden-shed']),
 set('music','Muziekkamer',['music-console','grand-piano','reading-armchair','low-display'])
];
// Tachtig unieke rechten: 46 artikelen + 10 sets + 5 bouwrechten + 19 sportfasen.
const grid=[
 ['chair','desk','plant','lamp'],
 ['bed','cabinet','rug','side-table'],
 ['sofa','wall-art','gaming-desk','gaming-chair'],
 ['build:small','parcel:garden','parcel:projects','set:reading'],
 ['build:large','sport-stand:1','sport-stand:2','sport-stand:3'],
 ['build:floor','sport-basketball:1','sport-basketball:2','sport-basketball:3'],
 ['sport-football:1','sport-football:2','sport-football:3','garden-path'],
 ['sport-tennis:1','sport-tennis:2','sport-tennis:3','garden-flowers'],
 ['sport-pool:1','sport-pool:2','sport-pool:3','sport-pool:4'],
 ['sport-skate:1','sport-skate:2','sport-skate:3','set:bedroom'],
 ['gaming-pc','gaming-monitors','gaming-headset','set:gaming'],
 ['gaming-cabinet','gaming-led','gaming-rig','gaming-sofa'],
 ['gaming-wall-art','set:gaming-studio','set:lounge','garden-shrub'],
 ['garden-tree','garden-bench','garden-light','set:garden'],
 ['garden-table','garden-umbrella','garden-lounger','garden-fence'],
 ['garden-swing','garden-trampoline','garden-vegetables','set:play'],
 ['garden-pond','garden-fountain','garden-shed','set:water'],
 ['reading-armchair','low-display','music-console','set:terrace'],
 ['grand-piano','workbench','round-dining-table','set:music'],
 ['indoor-plant-rack','sideboard','corner-sofa','table-football']
];
export const threshold=level=>8*level*(level-1);
export const proofNeed=level=>Math.max(0,Math.ceil((level-8)/3));
export const masteryNeed=level=>Math.ceil(28*(level-1)/19);
export const levels=grid.map((unlocks,i)=>({level:i+1,xp:threshold(i+1),proofs:proofNeed(i+1),mastery:masteryNeed(i+1),unlocks}));
export const rights=new Map(grid.flatMap((list,i)=>list.map(id=>[id,i+1])));
export const isBuild=id=>id.startsWith('build:')||id.startsWith('parcel:')||id.startsWith('sport-');
export const label=id=>items.find(i=>i.id===id)?.name??(id.startsWith('set:')?'Album: '+sets.find(s=>s.id===id.slice(4)).name:id.startsWith('build:')?building[id.slice(6)].name:id.startsWith('parcel:')?(id.endsWith('garden')?'Extra tuin':'Sportkavel'):(()=>{const [project,phase]=id.split(':');const p=outdoorProjects.find(p=>p.id===project);return `${p.name}: ${p.stages[Number(phase)-1].name}`;})());
