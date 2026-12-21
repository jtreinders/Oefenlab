// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {factorText,multiplierBps} from './permanent-bonus.js';
import {renderAlbum} from './album-ui.js';
import {updateGame,receiveResult,mergeRewardHistory} from './transactions.js';
import {GARDEN_KEY,gardenIds,loadGardenTrial} from './garden-review.js';
import {URBAN_DEMO_KEY,URBAN_ATELIER_KEY,loadUrbanExample,loadUrbanAtelier} from './urban-review.js';
import {catalog,product,rules,collections,categories,catalogCollections} from './config.js';
import {simulate} from './results.js';
import {activate} from './boosters.js';
import {buy} from './shop.js';
import {place,store,fits} from './world.js';
import {load,exportGame,importGame,KEY} from './storage.js';
import {workspace,roomStyle} from './presets.js';
import {renderScene,thumbnail} from './renderer.js';
import {bindGestures,bindTouchActions,boundedCamera} from './gestures.js';
import {selectedRoom,defaultFinish,houseCameraBounds} from './house.js';
import {renderHouse} from './house-renderer.js';
import {bindHouseUI} from './house-ui.js';
import {OUTSIDE,outdoorItems,fitsOutdoor,placeOutdoor,rotateOutdoor,storeOutdoor,startProject,estateCameraLimits} from './estate.js';
import {estateRules,projectType} from './estate-config.js';
import {renderEstate} from './estate-renderer.js';
import {parkingGarage,placementLocked} from './parkeren.js';
import {bindEstateUI} from './estate-ui.js';
import {applyVisualQuality,qualityThumbnails,qualityApplies} from './visual-quality.js';
import {applyTreeQuality,treeThumbnails} from './tree-quality.js';
const gardenTrial=new URLSearchParams(location.search).get('tuinproef')==='1';
const cozyTrial=new URLSearchParams(location.search).get('cozyproef')==='1';
const urbanTrial=new URLSearchParams(location.search).get('urbanproef')==='1';
const urbanExampleChoice=new URLSearchParams(location.search).get('urbanvoorbeeld');
const urbanExample=urbanTrial&&!gardenTrial&&['1','atelier'].includes(urbanExampleChoice);
const urbanAtelier=urbanExample&&urbanExampleChoice==='atelier';
const treeCandidate=!gardenTrial&&new URLSearchParams(location.search).get('boomkandidaat')==='1';
const treeTrial=!gardenTrial&&new URLSearchParams(location.search).get('boomproef')==='1';
const visualTrial=!gardenTrial&&(treeTrial||new URLSearchParams(location.search).get('ontwerpproef')==='1');
// Historische proeven wisselen de vectorbronnen om; actuele WebP's hebben andere ankers.
const profile=urbanTrial?'urban-trial':cozyTrial?'cozy-trial':gardenTrial?'garden-4d':visualTrial||treeCandidate?'illustratieproef':'standard';
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const docent=params.get('docent')==='1';
const exampleMode=['cozy-nature','hardcore-gaming'].includes(params.get('voorbeeld'))?params.get('voorbeeld'):null;
const existingTrial=gardenTrial||cozyTrial||urbanTrial||treeTrial||treeCandidate||visualTrial;
const editIntent=['huis','tuin'].includes(params.get('inrichten'))?params.get('inrichten'):null;
let editing=existingTrial||!!exampleMode||!!editIntent;
const shopActive=()=>location.hash==='#winkel';
const home=()=>!editing&&!shopActive();

for(const [id,title] of Object.entries(catalogCollections)){
 if($('filter-style').querySelector(`option[value="${id}"]`))continue;
 const opt=document.createElement('option');opt.value=id;opt.textContent=title;$('filter-style').append(opt);
}
if(urbanTrial)$('room-style').querySelector('option[value="cozy-nature"]').textContent='Urban & Street';
const collectionFromLink=params.get('collectie');
let shopArea=collectionFromLink&&Object.hasOwn(catalogCollections,collectionFromLink)?(collectionFromLink==='garden'?'estate':'house'):null;
if(collectionFromLink&&Object.hasOwn(catalogCollections,collectionFromLink))$('filter-style').value=collectionFromLink;

let storage;try{storage=window.localStorage;}catch{}
const loaded=urbanAtelier?loadUrbanAtelier(storage):urbanExample?loadUrbanExample(storage):gardenTrial?loadGardenTrial(storage):load(storage);
const gameKey=urbanAtelier?URBAN_ATELIER_KEY:urbanExample?URBAN_DEMO_KEY:gardenTrial?GARDEN_KEY:KEY;
let state=loaded.state,writable=loaded.writable,selected=null,rotation=0,lastResult=null,externalChange=false;
let expectedRaw;try{expectedRaw=storage.getItem(gameKey);}catch{}
const uiKey='oefenlab:rekenhuis-ui:v1';
let uiProfile,earnedSeen=null,earnedHere=0,tourDone=false,tourStep=0;
function readUi(id){
 try{const saved=JSON.parse(storage?.getItem(uiKey)??'null');if(saved?.profile===id)return saved;}catch{}
 return {};
}
function writeUi(){try{storage?.setItem(uiKey,JSON.stringify({profile:uiProfile,earned:earnedSeen,tourDone}));}catch{}}
function updateUi(){
 if(existingTrial||exampleMode||docent)return;
 if(uiProfile!==state.profile.id){
  uiProfile=state.profile.id;const prior=readUi(uiProfile);
  earnedSeen=Number.isSafeInteger(prior.earned)&&prior.earned>=0?prior.earned:null;
  earnedHere=0;tourDone=prior.tourDone===true;tourStep=0;
 }
 if(earnedSeen!==null&&state.earnedCoins>earnedSeen)earnedHere+=state.earnedCoins-earnedSeen;
 if(earnedSeen!==state.earnedCoins){earnedSeen=state.earnedCoins;writeUi();}
}
const tour=[
 ['Rekenen','Maak tien opgaven af om munten te verdienen.'],
 ['Winkel','Kies iets voor je huis. Je aankoop komt in je inventaris.'],
 ['Kamer inrichten','Kies je aankoop uit de inventaris en zet hem op een vrije plek.'],
];
const firstVisit=()=>home()&&!docent&&!tourDone&&state.inventory.length===0&&state.earnedCoins===0&&state.coins===rules.startCoins;
function finishTour(){tourDone=true;writeUi();render();$('open-shop').focus();}
function renderTour(){
 $('huis-welkom').hidden=!firstVisit();
 $('huis-welkom').textContent='Je hebt '+rules.startCoins+' munten. Kies je eerste meubel in de winkel.';
 $('huis-rondleiding').hidden=!firstVisit();
 $('rondleiding-kop').textContent=(tourStep+1)+' van 3 · '+tour[tourStep][0];
 $('rondleiding-tekst').textContent=tour[tourStep][1];
 $('rondleiding-next').textContent=tourStep===tour.length-1?'Klaar':'Volgende';
}
$('rondleiding-next').onclick=()=>{if(tourStep===tour.length-1)finishTour();else{tourStep++;renderTour();}};
$('rondleiding-skip').onclick=finishTour;
function toggleHelp(show){
 $('spel-uitleg').hidden=!show;
 $('huis-uitleg').setAttribute('aria-expanded',String(show));
 (show?$('spel-uitleg-kop'):$('huis-uitleg')).focus();
}
$('huis-uitleg').onclick=()=>toggleHelp($('spel-uitleg').hidden);
$('sluit-uitleg').onclick=()=>toggleHelp(false);
const extraPanels=document.querySelectorAll('.huis-extra > details');
for(const panel of extraPanels)panel.querySelector('summary').addEventListener('click',()=>{
 // Sluit de vorige sectie vóór de browser de gekozen sectie opent.
 if(!panel.open)for(const other of extraPanels)if(other!==panel)other.open=false;
});
const docentLab=$('test-lab');
docentLab.hidden=!docent;docentLab.open=docent;

const shopProgress=document.createElement('p');shopProgress.id='shop-progress';shopProgress.className='shop-progress';shopProgress.setAttribute('role','status');shopProgress.textContent='Aankoop verwerken…';shopProgress.hidden=true;document.querySelector('main').before(shopProgress);
let initializing=true,transactionBusy=false,navigationFailures=0,unsavedChanges=false,detailOpen=false,busyFocus=null;
const world=$('world');
const currentTile=()=>world.querySelector('.tile[tabindex="0"]');
function setTransactionBusy(value){
 if(value)busyFocus=document.activeElement;
 transactionBusy=value;document.querySelector('main').inert=value;document.querySelector('main').setAttribute('aria-busy',String(value));
 $('shop-progress').hidden=!value||location.hash!=='#winkel';
 const key=busyFocus?.dataset.focus;
 $('shop-progress').textContent=key?.startsWith('buy:')||key?.startsWith('booster-buy:')?'Aankoop verwerken…':'Even wachten…';
 if(value||!busyFocus)return;
 const previous=busyFocus;
 busyFocus=null;
 if(document.activeElement!==document.body&&document.activeElement!==previous)return;
 let target=previous;
 if(key){
  target=document.querySelector(`[data-focus="${CSS.escape(key)}"]`);
  if(target?.disabled)target=target.closest('[data-product]')?.querySelector('.product-visual');
 }else if(previous instanceof SVGElement){
  const attribute=['data-instance','data-house-room'].find(name=>previous.hasAttribute(name));
  target=(attribute&&world.querySelector(`[${attribute}="${CSS.escape(previous.getAttribute(attribute))}"]`))||currentTile()||world.querySelector('[data-house-room]');
 }
 if(target?.getClientRects().length&&!target.disabled)target.focus({preventScroll:true});
}
let panel=null,previewItem='bed',preview=null,draft=null,cell=state.design.mode==='own'&&state.design.estate.view==='estate'?{x:state.estate.parcels.find(p=>p.id===state.design.estate.zoneId).x,y:state.estate.parcels.find(p=>p.id===state.design.estate.zoneId).y}:{x:0,y:0},panMode=false,camera={...savedCamera(state)},shopLimit=24,inventoryLimit=24,scheduled=false;
function savedCamera(s){return s.design.mode==='own'&&s.design.estate.view==='estate'?s.design.estate.camera:s.design.cameras[s.design.mode];}
const savedOutside=()=>state.design.mode==='own'&&state.design.estate.view==='estate';
const outside=()=>shopActive()&&shopArea?shopArea==='estate':savedOutside();
const zone=()=>state.estate.parcels.find(p=>p.id===state.design.estate.zoneId);
const board=()=>workspace(state),activeItems=()=>outside()?outdoorItems(state):board().inventory,chosen=()=>activeItems().find(i=>i.id===selected)??(draft?.id===selected?draft:null);
const roomId=()=>state.design.mode==='own'?state.design.house.roomId:'room-1';
const activeRoom=()=>outside()?zone():board().world.rooms.find(r=>r.id===roomId());
const overview=()=>!outside()&&state.design.mode==='own'&&state.design.house.view==='house';
const clampCamera=c=>boundedCamera(c,outside()?estateCameraLimits(state,Math.max(estateRules.minZoom,Math.min(estateRules.maxZoom,c.zoom))):overview()?houseCameraBounds(state.world,state.design.house.floorId,Math.max(.7,Math.min(2.5,c.zoom))):undefined);
function selectionContext(){
 if(state.design.mode!=='own')return state.design.mode;
 if(savedOutside())return 'garden:'+zone().id;
 return state.design.house.view==='room'?'room:'+roomId():null;
}
const selections=new Map();
let activeSelectionContext=selectionContext();
function syncSelection(){
 const context=selectionContext();
 if(context===activeSelectionContext)return;
 if(activeSelectionContext){
  if(selected)selections.set(activeSelectionContext,{id:selected,rotation});
  else selections.delete(activeSelectionContext);
 }
 activeSelectionContext=context;
 const choice=selections.get(context);
 const items=savedOutside()?outdoorItems(state):board().inventory;
 const item=choice&&items.find(i=>i.id===choice.id);
 selected=item?.id??null;
 rotation=item?.placement?.rotation??(item?choice.rotation:0);
}
function clearNavigation(){
 if(draft)selected=null;
 draft=null;preview=null;panMode=false;cell=outside()?{x:zone().x,y:zone().y}:{x:0,y:0};camera={x:0,y:0,zoom:1};
}
function openRoom(id,view='room'){const room=state.world.rooms.find(r=>r.id===id);if(!room)return;clearNavigation();cell={x:0,y:0};return transact(s=>{s.design.estate.view='house';s.design.house={roomId:id,floorId:room.floorId,view};s.design.cameras.own={...camera};});}
function changeLocation(view){clearNavigation();panel=null;$('filter-style').value='all';$('filter-category').value='all';camera={...(view==='estate'?state.design.estate.camera:state.design.cameras.own)};cell=view==='estate'?{x:zone().x,y:zone().y}:{x:0,y:0};transact(s=>{s.design.mode='own';s.design.estate.view=view;});}
function selectZone(id){const p=state.estate.parcels.find(p=>p.id===id);if(!p)return;clearNavigation();cell={x:p.x,y:p.y};return transact(s=>{s.design.mode='own';s.design.estate.view='estate';s.design.estate.zoneId=id;s.design.estate.camera={...camera};});}
function planProject(type){const p=projectType(type);if(!p)return;clearNavigation();const projectId=crypto.randomUUID();draft={id:'draft:'+projectId,projectId,catalogId:type,phase:1,placement:null,draft:true};selected=draft.id;rotation=0;render();tell('Kies vrije grond op een sportkavel. Een geldige plaatsing betaalt alleen de eerste bouwfase.');$('world').scrollIntoView({block:'center'});}
function tell(text,error=false){
 if(location.hash==='#winkel'){
  if(error&&/Opslaan kon niet worden bevestigd/.test(text))text='Opslaan is niet bevestigd. Controleer na herladen je munten en inventaris voordat je opnieuw koopt. Bewaar waar mogelijk eerst een export bij Bewaren & meenemen.';
  if(!error&&/gekocht/.test(text))text+=writable?' Je hebt nu '+state.coins+' munten.':' Alleen in dit venster: opslaan is niet bevestigd. Exporteer je voortgang bij Bewaren & meenemen.';
  const card=document.activeElement?.closest('[data-product]');if(card)card.after($('feedback'));
 }
 $('feedback').classList.add('has-feedback');
 const verdict=document.createElement('strong');verdict.textContent=error?'! Let op. ':'✓ ';$('feedback').replaceChildren(verdict,document.createTextNode(text));$('feedback').classList.toggle('error',error);
}

async function transact(fn,{requiresVerifiedStorage=false}={}){
 if(transactionBusy)return {ok:false};
 setTransactionBusy(true);
 try{
  if(externalChange)throw Error('Een ander tabblad heeft dit spel gewijzigd. Herlaad deze pagina eerst.');
  if(!writable&&requiresVerifiedStorage)throw Error('Opslag is niet beschikbaar. De afwerking is niet gekocht.');
  if(!writable){
   // Blijven inrichten zonder opslag kan nog; beloningen lopen altijd via receiveResult.
   const next=structuredClone(state),result=fn(next);exportGame(next);unsavedChanges=true;state=next;render();return {ok:true,result};
  }
  const tx=await updateGame(storage,next=>({result:fn(next)}),{expected:expectedRaw,initial:state,key:gameKey});
  state=tx.state;expectedRaw=tx.raw;render();return {ok:true,result:tx.result};
 }catch(e){navigationFailures++;tell(e.message+(/opslag|opslaan/i.test(e.message)?' Exporteer je voortgang bij Bewaren & meenemen voordat je dit venster sluit. Vraag je docent om hulp.':''),true);return {ok:false};}finally{setTransactionBusy(false);}
}
function button(label,fn,key=label){const b=document.createElement('button');b.className='ol-btn-ghost';b.textContent=label;b.dataset.focus=key;b.onclick=fn;return b;}
function renderSceneOnly(){
 if(home()){
  const ownState={...state,design:{...state.design,mode:'own'}};
  const ownRoom=selectedRoom(ownState);
  renderScene($('world'),ownState,{style:roomStyle(ownState),roomId:ownRoom.id,camera:{x:0,y:0,zoom:1},showGrid:false,cell:{x:0,y:0},paused:state.design.paused||document.hidden,profile});
  return;
 }
 if(outside())renderEstate($('world'),state,{camera,selected,rotation,preview,cell,draft,panMode,profile});else if(overview())renderHouse($('world'),state,camera,profile);else renderScene($('world'),board(),{style:roomStyle(state),roomId:roomId(),selected,rotation,preview,camera,showGrid:!!selected&&!panMode,cell,paused:state.design.paused||document.hidden,profile});if(visualTrial)applyVisualQuality($('world'),state,{outside:outside(),roomId:roomId(),overview:overview()});if((treeTrial||treeCandidate)&&outside())applyTreeQuality($('world'),state,{allGardens:treeCandidate});$('zoom-value').textContent=Math.round(camera.zoom*100)+'%';}
function sceneSoon(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;renderSceneOnly();});}
function setPreview(p){if(!editing||!p||!chosen()||overview()){preview=null;}else preview={...p,valid:outside()?(!placementLocked(state,chosen().id)&&fitsOutdoor(state,chosen(),p.x,p.y,rotation)):fits(board(),chosen(),roomId(),p.x,p.y,rotation)};sceneSoon();}
async function select(id){
 if(!editing||transactionBusy)return false;
 const i=activeItems().find(i=>i.id===id);
 if(!i)return false;
 if(!outside()&&state.design.mode==='own'&&(overview()||i.placement&&i.placement.roomId!==roomId())){
  const tx=await openRoom(i.placement?.roomId??roomId());
  if(!tx?.ok)return false;
 }
 draft=null;selected=id;rotation=i.placement?.rotation??0;preview=null;panMode=false;render();
 tell(product(i.catalogId).name+(outside()&&placementLocked(state,i.id)?' gekozen. Open Garage & parkeren om eerst uit te rijden.':product(i.catalogId).avoidWindows?' gekozen. Kies een achterwand zonder raam. Naar de andere wand? Berg de poster op, draai hem en kies een nieuwe plek.':' gekozen. Versleep het of kies een vrije tegel.'));
 return true;
}
async function choose(x,y){if(!editing)return; if(!selected||overview()){tell('Kies eerst een object in de kamer, winkel of inventaris.',true);return;}const pending=draft;preview=null;const tx=await transact(s=>outside()?(pending?startProject(s,pending.catalogId,pending.projectId,x,y,rotation):placeOutdoor(s,selected,x,y,rotation)):place(workspace(s),selected,roomId(),x,y,rotation));if(tx.ok){if(pending){draft=null;selected=tx.result;render();}tell(pending?'Eerste bouwfase betaald en gebouwd. Selecteer het project om verder te bouwen.':'Object geplaatst. Je kunt het opnieuw verplaatsen.');}return tx.ok;}
function setMode(mode){clearNavigation();cell=mode==='own'&&state.design.estate.view==='estate'?{x:zone().x,y:zone().y}:{x:0,y:0};camera={...savedCamera({...state,design:{...state.design,mode}})};transact(s=>{s.design.mode=mode;});}
function openPanel(kind){
 if(kind==='shop'){location.hash=location.hash==='#winkel'?'':'winkel';return;}
 if(location.hash==='#winkel')location.hash='';
 panel=panel===kind?null:kind;render();if(panel&&innerWidth<760)$('collection-panel').scrollIntoView({block:'nearest'});
}
function filtered(items){return items.filter(i=>{const p=i.catalogId?product(i.catalogId):i;return (!p.finish||!i.catalogId)&&(!gardenTrial||!outside()||gardenIds.includes(p.id))&&p.locations.includes(outside()?'outdoor':'indoor')&&($('filter-style').value==='all'||p.style===$('filter-style').value)&&($('filter-category').value==='all'||p.category===$('filter-category').value);});}
function renderLists(){
 $('collection-panel').hidden=!panel;$('builder-layout').classList.toggle('has-panel',!!panel);$('shop-panel').hidden=panel!=='shop';$('inventory-panel').hidden=panel!=='inventory';$('panel-title').textContent=panel==='inventory'?'Jouw inventaris':'Winkel';
 for(const [id,kind]of [['open-inventory','inventory']])$(id).setAttribute('aria-expanded',String(panel===kind));
 document.querySelector('.selection-tools').after($('feedback'));
 $('shop-panel').append($('item-preview'));
 $('shop').replaceChildren();
 const inShop=location.hash==='#winkel';
 $('shop-panel').prepend($('shop-count'));
 $('shop-count').textContent=filtered(catalog).length+' voorwerpen · '+(outside()?'Tuin & buiten':'Binnen');
 $('shop-categories').replaceChildren();
 for(const [id,label]of [['all','Alle voorwerpen'],...Object.entries(categories).filter(([id])=>catalog.some(p=>p.category===id&&p.locations.includes(outside()?'outdoor':'indoor'))) ]){
  const category=button(label,()=>{$('filter-category').value=id;shopLimit=24;detailOpen=false;render();},'category:'+id);
  category.setAttribute('aria-pressed',String($('filter-category').value===id));$('shop-categories').append(category);
 }
 // These are the existing shared filters, constrained only in the standalone shop.
 for(const o of $('filter-style').options)o.hidden=inShop&&o.value!=='all'&&!catalog.some(p=>p.style===o.value&&p.locations.includes(outside()?'outdoor':'indoor'));
 $('shop-context-toggle').textContent=outside()?'Wissel naar binnen':'Wissel naar tuin';
 $('shop-place').textContent=outside()?'Naar mijn tuininventaris':'Naar mijn inventaris';
 if(inShop)$('collection-panel').append($('feedback'));else document.querySelector('.selection-tools').after($('feedback'));

 const items=filtered(catalog);
 if(!items.some(i=>i.id===previewItem))previewItem=items[0]?.id;
 const example=product(previewItem);$('item-preview').replaceChildren();$('item-preview').hidden=!detailOpen;
 if(example){$('item-preview').innerHTML=thumbnail(example,0,profile);const info=document.createElement('div'),name=document.createElement('strong'),description=document.createElement('p');name.textContent=example.name;description.textContent=`${example.price} munten · ${example.width} × ${example.depth} tegels. ${catalogCollections[example.style]}`;info.append(name,description);$('item-preview').append(info);}
 for(const item of items.slice(0,shopLimit)){
  const card=document.createElement('div');card.className='product'+(detailOpen&&item.id===previewItem?' selected':'');card.dataset.product=item.id;
  const image=button('',()=>{previewItem=item.id;detailOpen=true;render();},'preview:'+item.id);image.className='product-visual';image.setAttribute('aria-label',item.name+' bekijken');image.setAttribute('aria-expanded',String(detailOpen&&previewItem===item.id));image.setAttribute('aria-controls','item-preview');image.innerHTML=thumbnail(item,0,profile);
  const name=document.createElement('strong');name.textContent=item.name;const owned=document.createElement('span');owned.className='owned';const count=state.inventory.filter(i=>i.catalogId===item.id).length;owned.textContent=(count?'✓ ':'')+'In bezit: '+count;owned.classList.toggle('has-owned',count>0);
  const purchase=button('Koop '+item.name,async()=>{const tx=await transact(s=>buy(s,item.id),{requiresVerifiedStorage:!!item.finish});if(tx.ok)tell(item.name+' gekocht voor '+item.price+' munten. '+(item.finish?'Kies deze afwerking bij Kamer inrichten.':'Open je eigen inventaris om het te plaatsen.'));},'buy:'+item.id);purchase.disabled=state.coins<item.price||!!item.finish&&count>0;
  const price=document.createElement('span');price.className='shop-price';price.id='price-'+item.id;price.textContent=item.price+' munten';
  const availability=document.createElement('span');availability.className='shop-availability';availability.id='availability-'+item.id;availability.textContent=item.finish&&count?'In bezit · kies bij Kamer inrichten':state.coins<item.price?'! Je mist nog '+(item.price-state.coins)+' munten.':'Beschikbaar';
  if(item.spansPond)availability.textContent+=' · Alleen over een vijver van 3 × 3, met vrije oevers.';
  const buyPrice=document.createElement('span');buyPrice.setAttribute('aria-hidden','true');buyPrice.className='buy-price';buyPrice.textContent=' · '+item.price+' munten';purchase.append(buyPrice);purchase.setAttribute('aria-describedby',price.id+' '+availability.id);purchase.classList.add('shop-buy');
  card.append(image,name,price,owned,availability,purchase);$('shop').append(card);
  if(detailOpen&&item.id===previewItem){
   const close=button('Details sluiten',()=>{detailOpen=false;render();[...document.querySelectorAll('[data-focus]')].find(el=>el.dataset.focus==='preview:'+item.id)?.focus();},'close-detail');
   $('item-preview').append(close);$('shop').append($('item-preview'));
  }
 }
 if(!items.length)$('shop').textContent='Geen artikelen met deze filters. Kies Alle voorwerpen of Alle collecties.';
 if(items.length>shopLimit)$('shop').append(button('Meer voorwerpen',()=>{shopLimit+=24;render();}));
 $('inventory-help').textContent=state.design.mode==='own'?'Dit zijn jouw gekochte meubels. Kies er één om te plaatsen. Naar een andere kamer? Berg het eerst op, kies die kamer en plaats het daar.':'Dit zijn geleende voorbeeldmeubels uit beide collecties. Je kunt ze vrij combineren. Je eigen aankopen blijven apart.';
 if(outside())$('inventory-help').textContent='Jouw gekochte tuinartikelen. Kies een artikel en plaats het op een vrije plek. Bouwprojecten staan apart bij Sportvoorzieningen & bouwprojecten.';
 document.querySelector('#shop-panel .panel-note').textContent=outside()?'Koop tuinartikelen en plaats ze daarna vanuit je inventaris. Grote sportvoorzieningen vind je bij de bouwprojecten.':'Koop voor je eigen kamer. Kiezen en plaatsen doe je daarna in je inventaris.';
 $('inventory').replaceChildren();const inventory=filtered(board().inventory);
 if(!inventory.length)$('inventory').textContent=board().inventory.length?'Geen meubels met dit filter.':'Je eigen inventaris is leeg. Open de winkel om een meubel te kopen.';
 const totals=new Map(),numbers=new Map();
 for(const i of inventory)totals.set(i.catalogId,(totals.get(i.catalogId)??0)+1);
 for(const i of inventory.slice(0,inventoryLimit)){
  const p=product(i.catalogId),card=document.createElement('div');card.className='product'+(i.id===selected?' selected':'');card.dataset.inventoryId=i.id;card.innerHTML=thumbnail(p,0,profile);
  const number=(numbers.get(i.catalogId)??0)+1;numbers.set(i.catalogId,number);
  const label=p.name+(totals.get(i.catalogId)>1?' '+number:'');
  const location=i.placement?.roomId===OUTSIDE?'het landgoed':i.placement&&state.design.mode==='own'?state.world.rooms.find(r=>r.id===i.placement.roomId).name:'kamer';
  const chooseButton=button(label+(outside()&&parkingGarage(state,i.id)?' · in garage':i.placement?' · in '+location:' · opgeborgen'),async()=>{
   if(!await select(i.id))return;
   if(innerWidth>=760)return;
   panel=null;render();
   (currentTile()??$('open-inventory')).focus();
   world.scrollIntoView({block:'center'});
  },'inventory:'+i.id);
  chooseButton.setAttribute('aria-pressed',String(i.id===selected));card.append(chooseButton);$('inventory').append(card);
 }
 if(inventory.length>inventoryLimit)$('inventory').append(button('Meer meubels',()=>{inventoryLimit+=24;render();}));
}
function render(){
 syncSelection();
 if(location.hash==='#winkel')panel='shop';
 document.body.classList.toggle('spel-winkel',location.hash==='#winkel');
 document.body.classList.toggle('huis-inrichten',editing&&!shopActive());
 document.body.classList.toggle('huis-overzicht',home());
 $('world').inert=home();
 $('own-room').setAttribute('aria-expanded',String(editing&&!shopActive()));
 $('own-room').textContent=editing?'Klaar met inrichten':'Kamer inrichten';
 $('voorbeeld-kiezer').hidden=!exampleMode&&!existingTrial;
 updateUi();renderTour();
 const earnedLabel=$('munttoename');
 earnedLabel.hidden=!earnedHere;
 if(earnedHere){earnedLabel.textContent='+'+earnedHere;earnedLabel.setAttribute('aria-label',earnedHere+' munten verdiend sinds je vorige bezoek');}

 document.title=location.hash==='#winkel'?'Winkel · Rekenhuis | Oefenlab':'Rekenhuis · Maak er jouw plek van | Oefenlab';
 if($('shop-context'))$('shop-context').textContent=outside()?'Landgoed & tuin':'Binnen · Jouw huis';
 renderAlbum($('album-overview'),state);
 const focus=document.activeElement?.dataset.focus,focusedObject=document.activeElement?.dataset.instance;
 $('coins').textContent=state.coins;$('earned').textContent=state.earnedCoins+' verdiend';$('storage-status').textContent=loaded.message;
 const style=roomStyle(state),own=state.design.mode==='own';$('room-mode').value=state.design.mode;$('room-style').value=style;$('room-kicker').textContent=collections[style];$('room-title').textContent=own?'Maak er jouw plek van.':style==='cozy-nature'?'Een plek om thuis te komen.':'Jouw plek aan de start.';
 $('mode-description').textContent=own?(overview()?'Kies een kamer op deze verdieping. Versleep de achtergrond om rond te kijken.':selectedRoom(state).name+' · Jouw meubels, jouw indeling. Combineer gerust verschillende collecties.'):'Een ingerichte voorbeeldkamer. Alles is te kiezen, draaien en verplaatsen.';$('room-badge').textContent=own?(overview()?'Jouw huis · verdiepingoverzicht':selectedRoom(state).name):'Voorbeeld · geleende meubels';document.querySelector('.room-stage').classList.toggle('gaming',style==='hardcore-gaming');
 if(outside()){$('room-kicker').textContent='Tuin & buiten';$('room-title').textContent='Ruimte voor jouw plannen.';$('mode-description').textContent='Je huis, tuin en sportvoorzieningen op één perceel. Werk op een kavel of bekijk het geheel.';$('room-badge').textContent=zone().name;document.querySelector('.room-stage').classList.remove('gaming');}
 document.querySelector('.room-stage').classList.toggle('estate-stage',outside());$('inside-tools').hidden=outside();document.querySelector('label[for="room-style"]').hidden=outside();
 const i=chosen();$('selection').textContent=i?`${product(i.catalogId).name} gekozen · ${rotation*90}°`:(outside()?'Kies een tuinartikel of bouwproject.':'Kies een meubel om te beginnen.');
 for(const key of ['rotate','store','cancel'])$(key).disabled=!i;
 if(i?.projectId)$('store').disabled=true;
 if(i&&outside()&&placementLocked(state,i.id)){$('rotate').disabled=true;$('store').disabled=true;}
 $('power').hidden=!i||!product(i.catalogId).visual.animation;$('power').textContent=i?.powered===false?'Licht aan':'Licht uit';
 $('camera-mode').setAttribute('aria-pressed',String(panMode));$('camera-mode').textContent=panMode?'Objecten kiezen':outside()?'Landgoed schuiven':'Kamer schuiven';
 $('pause-motion').setAttribute('aria-pressed',String(state.design.paused));$('pause-motion').textContent=state.design.paused?'Animaties hervatten':'Animaties pauzeren';
 const receipt=state.receipts.at(-1),activeBonus=`Actieve permanente muntbonus ${factorText(multiplierBps(state.progression.setAwards.length))}. `,pupilReward=activeBonus+(receipt?`Laatste afgeronde reeks: ${receipt.total} munten verdiend. ${receipt.bonus?`Permanente bonus ${factorText(receipt.bonus.bps)}: +${receipt.permanentExtra} munten. ${receipt.bonus.remainderAfter?`Delen van een bonusmunt blijven bewaard. `:``}`:``}Je hebt nu ${state.coins} munten om te besteden.`:`Je begint met ${rules.startCoins} munten. Verdien meer door tien opgaven af te maken.`);if($('pupil-reward').textContent!==pupilReward)$('pupil-reward').textContent=pupilReward;if(receipt)$('receipt').textContent=`Laatste reeks: +${receipt.total} munten. Antwoorden ${receipt.answers}, booster ${receipt.extra}, permanent ${receipt.permanentExtra??0}${receipt.bonus?` (${factorText(receipt.bonus.bps)})`:``}, reeks ${receipt.completion}, alles goed ${receipt.perfect}, beheersing ${receipt.mastery}.`;
 $('booster-status').textContent=state.boosters.active?`${rules.boosters[state.boosters.active.type].name} actief · ${state.boosters.active.remaining} geschikte reeks over`:'Geen booster actief.';
 $('boosters').replaceChildren();for(const [type,spec]of Object.entries(rules.boosters)){const use=button(`Activeer ${spec.name} (${state.boosters.stock[type]})`,async()=>{if((await transact(s=>activate(s,type))).ok)tell(spec.name+' staat klaar.');},'activate:'+type);use.disabled=!!state.boosters.active||state.boosters.stock[type]<1;const purchase=button(`Koop ${spec.name} · ${spec.price} munten`,async()=>{if((await transact(s=>buy(s,type))).ok)tell('Booster gekocht.');},'booster-buy:'+type);purchase.disabled=state.coins<spec.price;$('boosters').append(use,purchase);}
 $('world-help').textContent=panMode?'Gebruik de pijltjes op de cameraknop of versleep het beeld. Kies Objecten kiezen om verder in te richten.':outside()?'Tik op een buitenobject of project om het te kiezen. Versleep het of kies een vrije plek. Tik op het huis om naar binnen te gaan. Twee vingers verschuiven en zoomen.':overview()?'Tik op een kamer om die in te richten. Versleep de achtergrond of gebruik twee vingers om te zoomen.':'Tik op een meubel om het te kiezen. Versleep het of tik op een vrije plek. Met twee vingers kun je zoomen en de kamer verschuiven.';
 if(home()){
  const ownRoom=selectedRoom(state);$('room-title').textContent='Jouw rekenhuis';
  $('room-kicker').textContent='REKENHUIS';$('mode-description').textContent=ownRoom.name+' · Jouw eigen kamer';
  $('room-badge').textContent=ownRoom.name;
  document.querySelector('.room-stage').classList.remove('estate-stage');
  document.querySelector('.room-stage').classList.toggle('gaming',ownRoom.style==='hardcore-gaming');
 }
 $('world').setAttribute('aria-label',home()?'Jouw eigen isometrische kamer':outside()?'Isometrisch landgoed':'Isometrische kamer');
 document.querySelector('.coordinate-details').hidden=overview();
 document.querySelector('.coordinate-details > p').textContent=outside()?'Tab naar het perceel en gebruik de pijltjes. Enter of spatie plaatst het gekozen object. Rij en kolom horen bij de gekozen buitenkavel. Een project past alleen op een sportkavel. Tuinpaden mogen onder tuinmeubels liggen.':'Tab naar de vloer en gebruik de pijltjes. Enter of spatie plaatst je gekozen meubel. Je kunt ook de vakjes gebruiken. Wanddecoratie past aan een achterwand; een vloerkleed kan onder meubels liggen.';
 if(urbanTrial&&style==='cozy-nature')$('room-kicker').textContent='Urban & Street';
 $('urban-example').hidden=!urbanTrial;$('urban-atelier').hidden=!urbanTrial;
 if(urbanTrial){$('urban-atelier').href=urbanAtelier?'?urbanproef=1&urbanvoorbeeld=1':'?urbanproef=1&urbanvoorbeeld=atelier';$('urban-atelier').textContent=urbanAtelier?'Open 6×6-voorbeeldkamer':'Open 6×8-atelier';}
 if(urbanTrial){$('urban-example').href=urbanExample?'?urbanproef=1':'?urbanproef=1&urbanvoorbeeld=1';$('urban-example').textContent=urbanExample?'Terug naar je eigen kamer':'Open ingerichte voorbeeldkamer';}
 $('garden-trial').hidden=!gardenTrial;
 $('visual-trial').hidden=(!visualTrial||treeTrial)&&!cozyTrial&&!urbanTrial;if(urbanTrial){$('visual-trial').querySelector('strong').textContent='Urban & Street · meubelproef';$('visual-trial').querySelector('p').textContent=urbanAtelier?'Een atelier van 6 bij 8 tegels om zelf te veranderen. Dit voorbeeld bewaart zijn eigen voortgang. Je gewone spel en de andere voorbeeldkamer blijven apart.':urbanExample?'Een ingerichte jongerenkamer om zelf te veranderen. Dit voorbeeld bewaart zijn eigen voortgang. Je gewone spel blijft apart.':'Baksteen, beton, hout en staal met losse Urban-meubels. Alleen zichtbaar via deze proeflink. Je voortgang wordt normaal bewaard.';}if(cozyTrial&&!urbanTrial){$('visual-trial').querySelector('strong').textContent='Cozy & Nature · visuele proef';$('visual-trial').querySelector('p').textContent='Beoordeel materialen, meubels en kamer. Je voortgang wordt op de gebruikelijke manier bewaard.';}$('tree-trial').hidden=!(treeTrial||treeCandidate);if(treeCandidate){$('tree-trial').querySelector('strong').textContent='Boomkandidaat 4C';$('tree-trial').querySelector('p').textContent='De bestaande 4C-boom is ter beoordeling zichtbaar in winkel, inventaris en alle tuinkavels. Je spelgegevens blijven hetzelfde.';}document.querySelector('.studio').classList.toggle('quality-trial',visualTrial);document.querySelector('.studio').classList.toggle('quality-active',visualTrial&&qualityApplies(state,outside(),roomId()));
 houseUI.render();estateUI.render();renderLists();if(visualTrial)qualityThumbnails($('collection-panel'),state,qualityApplies(state,outside(),roomId()));if(treeCandidate||(treeTrial&&outside()&&zone().id==='garden-1'))treeThumbnails($('collection-panel'));renderSceneOnly();
 if(focus)[...document.querySelectorAll('[data-focus]')].find(el=>el.dataset.focus===focus&&!el.disabled)?.focus({preventScroll:true});
 if(focusedObject)[...$('world').querySelectorAll('[data-instance]')].find(el=>el.dataset.instance===focusedObject)?.focus({preventScroll:true});
}
function cameraDone(){if(!editing)return;transact(s=>{if(outside())s.design.estate.camera={...camera};else s.design.cameras[s.design.mode]={...camera};});}
bindGestures($('world'),{camera:()=>camera,boundCamera:clampCamera,zoomRange:()=>outside()?{min:estateRules.minZoom,max:estateRules.maxZoom}:{min:.7,max:2.5},setCamera:c=>{camera=c;sceneSoon();},cameraDone,panMode:()=>panMode,selected:()=>selected,select,openRoom,placement:id=>activeItems().find(i=>i.id===id)?.placement,preview:setPreview,choose,drop:()=>{if(preview)choose(preview.x,preview.y);}});
const arrowStep={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
function activateWorld(target){
 if(!editing||transactionBusy)return;
 const room=target.closest('[data-house-room]');
 const object=target.closest('[data-instance]');
 const tile=target.closest('.tile');
 if(room)openRoom(room.dataset.houseRoom);
 else if(object)select(object.dataset.instance);
 else if(tile)choose(Number(tile.dataset.x),Number(tile.dataset.y));
}
// Schermlezers kunnen SVG-knoppen met een klik activeren zonder een aanwijzer.
world.addEventListener('click',e=>{if(e.detail===0)activateWorld(e.target);});
world.addEventListener('keydown',e=>{
 if(!editing||!e.target.closest('[role="button"]'))return;
 if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)activateWorld(e.target);return;}
 const tile=e.target.closest('.tile'),d=arrowStep[e.key];
 if(!tile||!d)return;
 e.preventDefault();
 const x=outside()?zone().x:0,y=outside()?zone().y:0,room=activeRoom();
 cell={x:Math.max(x,Math.min(x+room.width-1,Number(tile.dataset.x)+d[0])),y:Math.max(y,Math.min(y+room.depth-1,Number(tile.dataset.y)+d[1]))};
 setPreview(cell);
 world.querySelector(`[data-x="${cell.x}"][data-y="${cell.y}"]`)?.focus();
});
world.addEventListener('focusin',e=>{
 const tile=e.target.closest('.tile');
 if(!tile)return;
 cell={x:Number(tile.dataset.x),y:Number(tile.dataset.y)};
 for(const candidate of world.querySelectorAll('.tile[tabindex="0"]'))candidate.setAttribute('tabindex','-1');
 tile.setAttribute('tabindex','0');
 // Ook een tegel achter een meubel of muur krijgt een zichtbare focusrand.
 const scene=world.querySelector('#scene');
 let outline=scene.querySelector('.tile-focus-outline');
 if(!outline){
  outline=document.createElementNS(world.namespaceURI,'polygon');
  outline.setAttribute('class','tile-focus-outline');
  outline.setAttribute('aria-hidden','true');
  scene.append(outline);
 }
 outline.setAttribute('points',tile.getAttribute('points'));
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('.spel-vertrek[open]')){if(!$('spel-uitleg').hidden){toggleHelp(false);return;}if(!editing)return;selected=null;draft=null;preview=null;panMode=false;render();}});
$('open-inventory').onclick=()=>openPanel('inventory');
$('close-panel').onclick=()=>{
 const wasShop=shopActive();if(wasShop)location.hash='';
 panel=null;render();
 (wasShop?$('open-shop'):$('open-inventory')).focus();
};
$('own-room').onclick=async()=>{
 if(editing){
  if(draft||!$('building-panel').hidden&&$('build-buy').textContent!=='Gebouwd'){
   if(!window.confirm('Wil je stoppen met inrichten? Je onbetaalde bouwplan vervalt.'))return;
  }
  editing=false;panel=null;clearNavigation();houseUI.resetPlan();estateUI.reset();render();$('own-room').focus();return;
 }
 editing=true;
 if(state.design.mode!=='own'||outside()){
  changeLocation('house');
  while(transactionBusy)await new Promise(resolve=>setTimeout(resolve,30));
 }
 camera={...savedCamera(state)};render();$('open-inventory').focus();
};
$('room-mode').onchange=()=>setMode($('room-mode').value);
$('room-style').onchange=()=>{const style=$('room-style').value;if(state.design.mode==='own')transact(s=>{s.design.style=style;Object.assign(selectedRoom(s),defaultFinish(style));});else setMode(style);};
for(const key of ['filter-style','filter-category'])$(key).onchange=()=>{shopLimit=24;inventoryLimit=24;detailOpen=false;render();};
for(const [id,label]of Object.entries(categories)){const o=document.createElement('option');o.value=id;o.textContent=label;$('filter-category').append(o);}
$('rotate').onclick=async()=>{const i=chosen(),p=i?.placement;if(!i)return;const allowed=product(i.catalogId).rotations,next=allowed[(allowed.indexOf(rotation)+1)%allowed.length];if(p&&!(await transact(s=>outside()?rotateOutdoor(s,selected,next):place(workspace(s),selected,p.roomId,p.x,p.y,next))).ok)return;rotation=next;preview=null;render();tell(outside()?'Buitenobject gedraaid.':'Meubel gedraaid. Wanddecoratie moet bij een passende achterwand blijven.');};
$('store').onclick=async()=>{if((await transact(s=>outside()?storeOutdoor(s,selected):store(workspace(s),selected))).ok){preview=null;tell((outside()?'Buitenobject':'Meubel')+' opgeborgen. Je vindt het terug in de inventaris.');}};
$('cancel').onclick=()=>{selected=null;draft=null;preview=null;render();(currentTile()??$('open-inventory')).focus();tell('Keuze gewist.');};
$('power').onclick=async()=>{if((await transact(s=>{const item=workspace(s).inventory.find(i=>i.id===selected);item.powered=item.powered===false;})).ok)tell('Verlichting aangepast.');};
$('pause-motion').onclick=()=>transact(s=>{s.design.paused=!s.design.paused;});
document.addEventListener('visibilitychange',()=>{document.documentElement.classList.toggle('page-hidden',document.hidden);sceneSoon();});
$('coordinates').onsubmit=e=>{e.preventDefault();choose(Number($('tile-x').value)-1+(outside()?zone().x:0),Number($('tile-y').value)-1+(outside()?zone().y:0));};
$('camera-mode').addEventListener('keydown',e=>{
 const direction=arrowStep[e.key];
 if(!panMode||!direction)return;
 e.preventDefault();
 camera=clampCamera({...camera,x:camera.x+48*direction[0],y:camera.y+48*direction[1]});
 cameraDone();
});
$('camera-mode').onclick=()=>{panMode=!panMode;preview=null;render();};
for(const [id,amount]of [['zoom-in',.2],['zoom-out',-.2]])$(id).onclick=()=>{camera=clampCamera({...camera,zoom:camera.zoom+amount});cameraDone();};
$('camera-reset').onclick=()=>{camera={x:0,y:0,zoom:1};cameraDone();};
async function receive(input){
 if(transactionBusy)return false;
 setTransactionBusy(true);
 try{
  if(externalChange)throw Error('Een ander tabblad heeft dit spel gewijzigd. Herlaad deze pagina eerst.');
  const tx=await receiveResult(storage,input,{expected:expectedRaw,initial:state,key:gameKey});
  state=tx.state;expectedRaw=tx.raw;writable=true;render();
  tell(tx.result.alreadyProcessed?'Deze sessie is al beloond. Er zijn geen extra munten toegekend.':`Reeks verwerkt en opgeslagen. Je krijgt ${tx.result.receipt.total} munten voor je huis en landgoed.`);
  return true;
 }catch(e){navigationFailures++;tell('Beloning niet verwerkt: '+e.message,true);return false;}finally{setTransactionBusy(false);}
}
document.addEventListener('rekenhuis:result',e=>receive(e.detail));
$('simulate').onsubmit=e=>{e.preventDefault();try{lastResult=simulate({correct:Number($('correct').value),relation:$('relation').value,mastery:$('mastery').checked});receive(lastResult);$('repeat').disabled=false;}catch(err){tell(err.message,true);}};
$('repeat').onclick=()=>receive(lastResult);
function download(text,name){const url=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$('export').onclick=()=>download(exportGame(state),'rekenhuis-voortgang.json');
async function readFile(input,fn){try{const f=input.files[0];if(!f)return;if(f.size>5_000_000)throw Error('Kies een JSON-bestand kleiner dan 5 MB.');await fn(await f.text());}catch(e){tell('Import mislukt: '+e.message,true);}finally{input.value='';}}
$('import').onchange=()=>readFile($('import'),async text=>{
 const imported=importGame(text);
 if(transactionBusy||externalChange)throw Error('Herlaad eerst deze pagina.');
 setTransactionBusy(true);
 try{
  const tx=await updateGame(storage,current=>({state:mergeRewardHistory(imported,current)}),{expected:expectedRaw,initial:state,key:gameKey,recover:!loaded.writable});
  state=tx.state;expectedRaw=tx.raw;selections.clear();selected=null;draft=null;preview=null;cell=outside()?{x:zone().x,y:zone().y}:{x:0,y:0};panMode=false;lastResult=null;camera={...savedCamera(state)};
  $('repeat').disabled=true;$('receipt').textContent='Voortgang geïmporteerd.';writable=true;unsavedChanges=false;loaded.message='Voortgang wordt op dit apparaat bewaard.';render();houseUI.resetPlan();estateUI.reset();tell('Spelvoortgang hersteld. Bestaande munten en meubels zijn behouden. Reeds verwerkte reeksen blijven één keer beloond.');
 }finally{setTransactionBusy(false);}
});
$('result-import').onchange=()=>readFile($('result-import'),text=>receive(JSON.parse(text)));
window.addEventListener('storage',e=>{if(e.key===gameKey||e.key===null){externalChange=true;tell('Een ander tabblad heeft de voortgang gewijzigd. Herlaad voordat je verdergaat.',true);}});
$('rules').textContent=`Goed onder niveau: ${rules.answers.below}. Passend: ${rules.answers.appropriate}. Hoger: ${rules.answers.above}. Fout: 0. Tien afgerond: +${rules.completed}. Alles goed: +${rules.perfect}. Eerste beheersing: +${rules.mastery}. Boosters tellen alleen voor goede passende/hogere antwoorden. Eén geschikte reeks bevat minstens één passende/hogere opgave. Startmunten tellen niet mee als verdiende munten.`;
for(const option of $('relation').options)option.textContent+=` · ${rules.answers[option.value]} munt(en)`;
const houseUI=bindHouseUI({getState:()=>state,transact,tell,navigate:openRoom,clear:clearNavigation});
const estateUI=bindEstateUI({getState:()=>state,getSelected:chosen,transact,tell,location:changeLocation,selectZone,clear:clearNavigation,planProject,selectExisting:select});
if(outside())cell={x:zone().x,y:zone().y};
bindTouchActions(document);
window.RekenBouwNavigatie?.configure({busy:()=>initializing||transactionBusy,failure:()=>navigationFailures,risk:()=>{
 if(unsavedChanges)return {unsafe:true,message:'Je huiswijzigingen zijn niet veilig opgeslagen. Exporteer je voortgang bij Bewaren & meenemen voordat je weggaat. Blijf hier om je werk te bewaren.'};
 if(editing&&(draft||!$('building-panel').hidden&&$('build-buy').textContent!=='Gebouwd'))return {unsafe:true,message:'Je onbetaalde bouwplan wordt niet bewaard. Als je weggaat, moet je dit plan opnieuw kiezen.'};
 if(gardenTrial||visualTrial)return {unsafe:true,message:'Je verlaat een proefomgeving. Gewone winkel en album horen bij je gewone spel. De proef blijft apart.'};
}});

try{
// Ook eerste aanleg/migratie gebruikt dezelfde lock; nooit ongevraagd een oude tab overschrijven.
if(writable){
 try{const tx=await updateGame(storage,()=>({}),{expected:expectedRaw,initial:state,key:gameKey});state=tx.state;expectedRaw=tx.raw;}
 catch(e){writable=false;loaded.message='! '+e.message;}
}
if(editIntent&&!exampleMode){
 changeLocation(editIntent==='tuin'?'estate':'house');while(transactionBusy)await new Promise(resolve=>setTimeout(resolve,30));
}
if(exampleMode&&state.design.mode!==exampleMode){
 setMode(exampleMode);while(transactionBusy)await new Promise(resolve=>setTimeout(resolve,30));
}
render();
if(docent&&location.hash==='#test-lab')docentLab.scrollIntoView({block:'start'});
}finally{initializing=false;}

// Hashgeschiedenis verandert alleen de presentatie, nooit de save of camera.
let shopRoute=location.hash==='#winkel';
window.addEventListener('hashchange',async()=>{
 while(transactionBusy)await new Promise(resolve=>setTimeout(resolve,30));
 const next=location.hash==='#winkel';
 if(!next&&shopRoute&&panel==='shop')panel=null;
 if(!$('spel-uitleg').hidden){$('spel-uitleg').hidden=true;$('huis-uitleg').setAttribute('aria-expanded','false');}
 const changed=next!==shopRoute;
 shopRoute=next;render();
 if(changed&&next)$('shop-heading').focus({preventScroll:true});
 if(changed&&!next&&!editing)$('open-shop').focus({preventScroll:true});
});
$('shop-place').onclick=async()=>{
 const target=outside()?'estate':'house';
 editing=true;location.hash='';
 if(state.design.mode!=='own'||state.design.estate.view!==target)changeLocation(target);
 while(transactionBusy)await new Promise(resolve=>setTimeout(resolve,30));
 panel='inventory';render();$('panel-title').focus();$('collection-panel').scrollIntoView({block:'start'});
};
// Enter op een knop kan bij ingedrukt houden opnieuw klikken nadat de opslag klaar is.
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.repeat&&e.target.closest('button:is([data-focus^="buy:"],[data-focus^="booster-buy:"],#build-buy,#parcel-buy,#project-advance)')){
  e.preventDefault();
 }
});
$('shop-context-toggle').onclick=()=>{detailOpen=false;shopArea=outside()?'house':'estate';$('filter-style').value='all';$('filter-category').value='all';render();};

window.addEventListener('pageshow',e=>{
 if(e.persisted&&!unsavedChanges&&!draft&&!transactionBusy){
  try{if(storage?.getItem(gameKey)!==expectedRaw)location.reload();}catch{}
 }
});
