// Onderzoeksdefinities; niet geladen door de leerlingapp.
import {catalog,building,rules} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {outdoorProjects,estateRules} from '../../../site/wiskunde/rekenhuis/estate-config.mjs';
export const basis='b26f77e12227c43fa94a538dcaedc3a378c251d7';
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
export const economies={A:{small:building.small.price,large:building.large.price,floor:building.floor.price,parcel:estateRules.parcelPrice,factor:1},B:{small:600,large:building.large.price,floor:building.floor.price,parcel:1200,factor:1},C:{small:400,large:900,floor:1200,parcel:750,factor:.5}};
export const profiles=[
 {id:'hulp',name:'Veel hulp',p:.5,below:4,growthEvery:12,masteryEvery:Infinity},
 {id:'gemiddeld',name:'Gemiddeld',p:.75,below:0,growthEvery:8,masteryEvery:8},
 {id:'sterk',name:'Sterk',p:.9,below:0,growthEvery:5,masteryEvery:4}
].map(p=>({...p,answers:p.p*(p.below*rules.answers.below+(10-p.below)*rules.answers.appropriate),eligible:p.p*(10-p.below)*rules.answers.appropriate,bonuses:rules.completed+rules.perfect*p.p**10}));
export function multiplier(model,n,cap=Infinity){
 const raw=model==='A'?1+.15*n:model==='B'?1.15**n:model==='C'?1+.15*Math.min(n,4)+.075*Math.min(Math.max(0,n-4),4)+.05*Math.max(0,n-8):1;
 return Math.min(cap,Math.floor((raw+1e-9)*10000)/10000);
}
export const progress=state=>Math.max(1,...levels.filter(l=>l.xp<=state.xp).map(l=>l.level));
export function levelOf(state,gate='hybride'){
 if(gate==='geen')return 20;
 if(gate==='munten')return Math.max(1,...levels.filter(l=>l.xp<=state.earned).map(l=>l.level));
 if(gate==='beheersing')return Math.max(1,...levels.filter(l=>l.mastery<=state.mastered).map(l=>l.level));
 return Math.max(1,...levels.filter(l=>l.xp<=state.xp&&l.proofs<=state.proofs).map(l=>l.level));
}
export function unlocked(id,state,gate){
 if(gate==='geen')return true;
 const required=rights.get(id);
 if(required===undefined)throw Error('Onbekend recht: '+id);
 // Basisbouw blijft bereikbaar zonder zelfstandigheidsdrempel; late collectie niet.
 return gate==='hybride'&&isBuild(id)?state.xp>=threshold(required):levelOf(state,gate)>=required;
}
export function awardSets(state,gate,series){
 const added=[];
 for(const s of sets)if(!state.awards.has(s.id)&&unlocked('set:'+s.id,state,gate)&&s.ids.every(id=>state.owned.has(id))){state.awards.set(s.id,series);added.push(s.id);}
 return added;
}
// Exacte integer-afronding van uitsluitend de extra permanente antwoordmunten.
// Remainder blijft onderdeel van dezelfde toekomstige ontvangsttransactie.
export function extraCoins(base,bps,remainder=0){
 if(![base,bps,remainder].every(Number.isSafeInteger)||base<0||bps<10000||remainder<0||remainder>=10000)throw Error('Ongeldige afrondingsinvoer');
 const numerator=BigInt(base)*BigInt(bps-10000)+BigInt(remainder);
 const paid=numerator/10000n;
 if(paid>BigInt(Number.MAX_SAFE_INTEGER))throw Error('Muntlimiet');
 return {extra:Number(paid),remainder:Number(numerator%10000n)};
}
export function growthProof(answers){
 const good=answers.filter(a=>a.correct&&!a.helped&&a.relation!=='below');
 return good.length>=4&&new Set(good.map(a=>a.skillId)).size===1&&new Set(good.map(a=>a.eventId)).size===good.length&&new Set(good.map(a=>a.questionId)).size===good.length&&new Set(good.map(a=>a.variant)).size>=2&&new Set(good.map(a=>a.session)).size>=2;
}
