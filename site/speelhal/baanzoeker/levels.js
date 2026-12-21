import {W,H,trace} from './model.js';
export const levels=[
 {name:'De eerste bocht',desc:'Raak de scanring en laat de zwaartekracht je naar het station buigen.',start:[58,274],planets:[{name:'Iona',x:352,y:270,r:55,mu:480000,tint:263}],rings:[{x:261,y:184,r:28}],goal:{x:650,y:190,r:31},initial:[-17,106],hint:[-27,106]},
 {name:'Tussen twee werelden',desc:'Duik onder de eerste planeet door. Zoek daarna de tweede scanring.',start:[58,320],planets:[{name:'Mira',x:300,y:247,r:50,mu:690000,tint:295},{name:'Nox',x:535,y:345,r:39,mu:300000,tint:182}],rings:[{x:299,y:335,r:27},{x:539,y:198,r:25}],goal:{x:650,y:160,r:30},initial:[3,100],hint:[11,106]},
 {name:'De driedubbele passage',desc:'Drie scanringen, drie planeten. Een kleine koerswijziging kan het verschil maken.',start:[58,220],planets:[{name:'Talos',x:245,y:312,r:49,mu:620000,tint:29},{name:'Vega',x:482,y:154,r:59,mu:810000,tint:243},{name:'Neri',x:626,y:290,r:28,mu:190000,tint:168}],rings:[{x:259,y:204,r:23},{x:383,y:240,r:23},{x:517,y:260,r:23}],goal:{x:650,y:262,r:30},initial:[-7,90],hint:[-15,90]},
 {"name":"Sterrenstof","desc":"Buig langs de witte dwerg. De zwaartekracht is sterk, ook al is deze ster klein.","start":[57,300],"planets":[{"name":"Witte dwerg","x":340,"y":232,"r":25,"mu":970000,"tint":207,"kind":"dwerg"}],"rings":[{"x":224,"y":181,"r":24},{"x":456,"y":153,"r":24}],"goal":{"x":649,"y":218,"r":31},"hint":[-39,124],"initial":[-31,124]},
 {"name":"Terug naar de basis","desc":"Scan de route naar het station. Vlieg na het koppelen terug naar je lanceerbasis.","start":[56,315],"planets":[{"name":"Elara","x":350,"y":225,"r":47,"mu":670000,"tint":176,"kind":"planeet"}],"rings":[{"x":251,"y":353,"r":24},{"x":461,"y":335,"r":24}],"goal":{"x":648,"y":259,"r":31},"hint":[14,111],"initial":[22,111],"return":{"start":[648,259],"goal":{"x":56,"y":315,"r":32},"rings":[{"x":364,"y":342,"r":25}],"hint":[159,133],"initial":[167,133]}},
 {"name":"De neutronenster","desc":"Een zeer compacte ster trekt je koers scherp om. Geef de heldere kern voldoende ruimte.","start":[52,272],"planets":[{"name":"Neutronenster","x":348,"y":223,"r":13,"mu":1380000,"tint":198,"kind":"neutron"}],"rings":[{"x":260,"y":328,"r":24},{"x":494,"y":265,"r":24}],"goal":{"x":648,"y":124,"r":31},"hint":[20,131],"initial":[28,131]},
 {"name":"De drie wachters","desc":"Vlieg achtereenvolgens langs drie hemellichamen. Alle scanringen tellen.","start":[58,260],"planets":[{"name":"Oker","x":217,"y":298,"r":39,"mu":340000,"tint":31,"kind":"planeet"},{"name":"Vio","x":390,"y":155,"r":37,"mu":390000,"tint":290,"kind":"planeet"},{"name":"Mint","x":549,"y":292,"r":35,"mu":320000,"tint":165,"kind":"planeet"}],"rings":[{"x":212,"y":156,"r":24},{"x":350,"y":103,"r":24},{"x":499,"y":114,"r":24}],"goal":{"x":649,"y":172,"r":31},"hint":[-40,125],"initial":[-32,125]},
 {"name":"Zwarte horizon","desc":"Gebruik de zwaartekracht van het zwarte gat, maar blijf buiten de zwarte schijf.","start":[56,289],"planets":[{"name":"Zwart gat","x":355,"y":217,"r":17,"mu":1900000,"tint":22,"kind":"zwartgat"}],"rings":[{"x":251,"y":338,"r":24},{"x":471,"y":308,"r":24}],"goal":{"x":648,"y":199,"r":31},"hint":[18,160],"initial":[26,160]},
 {"name":"Pulsarpatrouille","desc":"Bezoek het buitenstation en breng de meetgegevens langs een andere scanring terug naar de basis.","start":[55,280],"planets":[{"name":"Neutronenster","x":318,"y":229,"r":14,"mu":1400000,"tint":203,"kind":"neutron"},{"name":"Tess","x":526,"y":328,"r":28,"mu":270000,"tint":315,"kind":"planeet"}],"rings":[{"x":274,"y":323,"r":24},{"x":497,"y":209,"r":24}],"goal":{"x":648,"y":71,"r":31},"hint":[18,132],"initial":[26,132],"return":{"start":[648,71],"goal":{"x":55,"y":280,"r":32},"rings":[{"x":399,"y":268,"r":25}],"hint":[140,147],"initial":[148,147]}},
 {"name":"Tweelingsterren","desc":"Zoek de opening tussen een witte dwerg en een neutronenster.","start":[56,270],"planets":[{"name":"Witte dwerg","x":299,"y":174,"r":26,"mu":820000,"tint":205,"kind":"dwerg"},{"name":"Neutronenster","x":438,"y":324,"r":13,"mu":1350000,"tint":181,"kind":"neutron"}],"rings":[{"x":231,"y":275,"r":21},{"x":460,"y":250,"r":21}],"goal":{"x":649,"y":342,"r":31},"hint":[4,124],"initial":[12,124]},
 {"name":"Verre expeditie","desc":"Leg de lange route rond het zwarte gat af en keer met je scans terug naar huis.","start":[57,313],"planets":[{"name":"Zwart gat","x":361,"y":232,"r":18,"mu":1900000,"tint":32,"kind":"zwartgat"},{"name":"IJsmaan","x":528,"y":142,"r":24,"mu":280000,"tint":264,"kind":"planeet"}],"rings":[{"x":229,"y":357,"r":21},{"x":384,"y":358,"r":21},{"x":521,"y":302,"r":21}],"goal":{"x":648,"y":203,"r":31},"hint":[18,152],"initial":[26,152],"return":{"start":[648,203],"goal":{"x":57,"y":313,"r":32},"rings":[{"x":368,"y":347,"r":22}],"hint":[141,185],"initial":[149,185]}},
 {"name":"Het laatste baken","desc":"Laat drie heel verschillende zwaartekrachtvelden voor je werken. Breng je scans terug naar de basis.","start":[57,293],"planets":[{"name":"Zeta","x":218,"y":180,"r":31,"mu":340000,"tint":314,"kind":"planeet"},{"name":"Zwart gat","x":366,"y":260,"r":16,"mu":1650000,"tint":33,"kind":"zwartgat"},{"name":"Neutronenster","x":510,"y":152,"r":13,"mu":1090000,"tint":197,"kind":"neutron"}],"rings":[{"x":219,"y":250,"r":21},{"x":390,"y":221,"r":21},{"x":531,"y":309,"r":21}],"goal":{"x":650,"y":385,"r":31},"hint":[-14,143],"initial":[-6,143],"return":{"start":[650,385],"goal":{"x":57,"y":293,"r":32},"rings":[{"x":367,"y":211,"r":22}],"hint":[-148,135],"initial":[-140,135]}}
];
/** The return leg shares the same solar system; the station supplies a second launch. */
export function stageOf(m,stage){return stage===1&&m.return?{...m,...m.return}:m;}
const normalize=a=>((a+540)%360)-180;
const by=(p,fn)=>{const [x,y]=fn([p.x,p.y]);return {...p,x,y};};
function mirror(m,sx,sy){
 const fn=([x,y])=>[sx===1?x:W-x,sy===1?y:H-y];
 const aim=([a,v])=>[normalize((sx===1?a:180-a)*sy),v];
 return {...m,return:undefined,start:fn(m.start),goal:by(m.goal,fn),rings:m.rings.map(p=>by(p,fn)),planets:m.planets.map(p=>by(p,fn)),hint:aim(m.hint),initial:aim(m.initial)};
}
function track(base,heading,speed,rng,radii){
 const l={...base,rings:[],goal:{x:999,y:999,r:0}};
 const {path}=trace(l,heading,speed,undefined,5);
 const finish=path.findIndex(([x,y])=>x>645&&y>65&&y<375);
 if(finish<27||path.slice(0,finish+1).some(([,y])=>y<40||y>399))return;
 const [x,y]=path[finish],goal={x:Math.round(x),y:Math.round(y),r:29};
 const rings=radii.map((r,i)=>{
  const [x,y]=path[Math.round(finish*((i+1)/(radii.length+1)))];
  return {x:Math.round(x+14*(rng()-.5)),y:Math.round(y+14*(rng()-.5)),r};
 });
 if([goal,...rings].some(t=>base.planets.some(p=>Math.hypot(p.x-t.x,p.y-t.y)<p.r+t.r+6)))return;
 const mission={...base,goal,rings,hint:[heading,speed],initial:[heading+9,speed]};
 const result=trace(mission,heading,speed).state;
 const test=trace({...mission,planets:mission.planets.map(p=>({...p,mu:0}))},heading,speed).state;
 if(result.result!=='gelukt'||test.result==='gelukt')return;
 let robust=0;
 for(const a of [-2,0,2])for(const v of [-4,0,4]) if(trace(mission,heading+a,speed+v).state.result==='gelukt')robust++;
 if(robust>=4)return mission;
}
/** Date seeds and random seeds use the same validated generator. No network or synchronization needed. */
export function challenge(token,daily=false){
 let seed=2166136261;
 for(const ch of token){seed=Math.imul(seed^ch.charCodeAt(0),16777619)>>>0;}
 const id='challenge-'+(daily?'dag-':'vrij-')+token;
 const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const int=(lo,hi)=>lo+Math.floor(rng()*(hi-lo+1));
 const desc=daily?`Dagbaan ${token}: voor iedereen dezelfde uitdaging.`:'Een nieuwe baan om te verkennen. Kun je alle scanringen raken?';
 const name=daily?'Dagbaan':'Vrije baan';
 const theme=[{kind:'planeet',r:44,mu:560000,tint:275,name:'Astra'},{kind:'dwerg',r:24,mu:930000,tint:209,name:'Witte dwerg'},{kind:'neutron',r:13,mu:1350000,tint:198,name:'Neutronenster'},{kind:'zwartgat',r:17,mu:1780000,tint:31,name:'Zwart gat'}][int(0,3)];
 for(let batch=0;batch<12;batch++){
  const central={...theme,x:int(270,390),y:int(173,258),mu:theme.mu+int(-60000,60000)};
  const second={kind:'planeet',x:int(462,535),y:int(226,315),r:int(24,36),mu:int(190000,370000),tint:int(150,315),name:'Solis'};
  const base={name,desc,start:[55,int(194,310)],planets:batch%3?[central,second]:[central]};
  for(let i=0;i<18;i++){
   const found=track(base,int(-36,36),int(93,169),rng,batch%3===0?[26,25]:[25,22,22]);
   if(found){return {...mirror(found,rng()<.5?1:-1,rng()<.5?1:-1),id,daily};}
  }
 }
 // This authored fallback and its four mirror images are geometrically equivalent and verified in tests.
 return {...mirror(levels[2],rng()<.5?1:-1,rng()<.5?1:-1),id,daily,name,desc};
}
