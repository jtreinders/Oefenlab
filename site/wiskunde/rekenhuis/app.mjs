import {catalog,product,rules,collections,categories} from './config.mjs';
import {simulate} from './results.mjs';
import {reward} from './rewards.mjs';
import {activate} from './boosters.mjs';
import {buy} from './shop.mjs';
import {place,store,fits} from './world.mjs';
import {load,save,exportGame,importGame,KEY} from './storage.mjs';
import {workspace,roomStyle} from './presets.mjs';
import {renderScene,thumbnail} from './renderer.mjs';
import {bindGestures,bindTouchActions,boundedCamera} from './gestures.mjs';
import {selectedRoom,defaultFinish,houseCameraBounds} from './house.mjs';
import {renderHouse} from './house-renderer.mjs';
import {bindHouseUI} from './house-ui.mjs';
const $=id=>document.getElementById(id);
let storage;try{storage=window.localStorage;}catch{}
const loaded=load(storage);
let state=loaded.state,writable=loaded.writable,selected=null,rotation=0,lastResult=null,externalChange=false;
let panel=null,previewItem='bed',preview=null,cell={x:0,y:0},panMode=false,camera={...state.design.cameras[state.design.mode]},shopLimit=24,inventoryLimit=24,scheduled=false;
const board=()=>workspace(state),chosen=()=>board().inventory.find(i=>i.id===selected);
const roomId=()=>state.design.mode==='own'?state.design.house.roomId:'room-1';
const activeRoom=()=>board().world.rooms.find(r=>r.id===roomId());
const overview=()=>state.design.mode==='own'&&state.design.house.view==='house';
const clampCamera=c=>boundedCamera(c,overview()?houseCameraBounds(state.world,state.design.house.floorId,Math.max(.7,Math.min(2.5,c.zoom))):undefined);
function clearNavigation(){selected=null;preview=null;panMode=false;cell={x:0,y:0};camera={x:0,y:0,zoom:1};}
function openRoom(id,view='room'){const room=state.world.rooms.find(r=>r.id===id);if(!room)return;clearNavigation();transact(s=>{s.design.house={roomId:id,floorId:room.floorId,view};s.design.cameras.own={...camera};});}
function tell(text,error=false){const verdict=document.createElement('strong');verdict.textContent=error?'! Let op. ':'✓ ';$('feedback').replaceChildren(verdict,document.createTextNode(text));$('feedback').classList.toggle('error',error);}
function persist(){if(writable&&!save(storage,state)){writable=false;loaded.message='! Opslaan lukt niet. Exporteer je voortgang voordat je dit venster sluit.';}}
function transact(fn){try{if(externalChange)throw Error('Een ander tabblad heeft dit spel gewijzigd. Herlaad deze pagina eerst.');const next=structuredClone(state),result=fn(next);exportGame(next);state=next;persist();render();return {ok:true,result};}catch(e){tell(e.message,true);return {ok:false};}}
function button(label,fn,key=label){const b=document.createElement('button');b.className='ol-btn-ghost';b.textContent=label;b.dataset.focus=key;b.onclick=fn;return b;}
function renderSceneOnly(){if(overview())renderHouse($('world'),state,camera);else renderScene($('world'),board(),{style:roomStyle(state),roomId:roomId(),selected,rotation,preview,camera,showGrid:!!selected&&!panMode,cell,paused:state.design.paused||document.hidden});$('zoom-value').textContent=Math.round(camera.zoom*100)+'%';}
function sceneSoon(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;renderSceneOnly();});}
function setPreview(p){if(!p||!chosen()||overview()){preview=null;}else preview={...p,valid:fits(board(),chosen(),roomId(),p.x,p.y,rotation)};sceneSoon();}
function select(id){const i=board().inventory.find(i=>i.id===id);if(!i)return;if(state.design.mode==='own'&&(overview()||i.placement&&i.placement.roomId!==roomId()))openRoom(i.placement?.roomId??roomId());selected=id;rotation=i.placement?.rotation??0;preview=null;panMode=false;render();tell(product(i.catalogId).name+' gekozen. Versleep het of kies een vrije tegel.');}
function choose(x,y){if(!selected||overview()){tell('Kies eerst een meubel in de kamer of inventaris.',true);return;}const tx=transact(s=>place(workspace(s),selected,roomId(),x,y,rotation));if(tx.ok){preview=null;tell('Meubel geplaatst. Je kunt het opnieuw verplaatsen.');}return tx.ok;}
function setMode(mode){selected=null;preview=null;panMode=false;cell={x:0,y:0};camera={...state.design.cameras[mode]};transact(s=>{s.design.mode=mode;});}
function openPanel(kind){panel=panel===kind?null:kind;render();if(panel&&innerWidth<760)$('collection-panel').scrollIntoView({block:'nearest'});}
function filtered(items){return items.filter(i=>{const p=i.catalogId?product(i.catalogId):i;return ($('filter-style').value==='all'||p.style===$('filter-style').value)&&($('filter-category').value==='all'||p.category===$('filter-category').value);});}
function renderLists(){
 $('collection-panel').hidden=!panel;$('builder-layout').classList.toggle('has-panel',!!panel);$('shop-panel').hidden=panel!=='shop';$('inventory-panel').hidden=panel!=='inventory';$('panel-title').textContent=panel==='inventory'?'Jouw inventaris':'Winkel';
 for(const [id,kind]of [['open-shop','shop'],['open-inventory','inventory']])$(id).setAttribute('aria-expanded',String(panel===kind));
 $('shop').replaceChildren();
 const items=filtered(catalog);
 if(!items.some(i=>i.id===previewItem))previewItem=items[0]?.id;
 const example=product(previewItem);$('item-preview').replaceChildren();
 if(example){$('item-preview').innerHTML=thumbnail(example);const info=document.createElement('div'),name=document.createElement('strong'),description=document.createElement('p');name.textContent=example.name;description.textContent=`${example.price} munten · ${example.width} × ${example.depth} tegels. ${collections[example.style]}`;info.append(name,description);$('item-preview').append(info);}
 for(const item of items.slice(0,shopLimit)){
  const card=document.createElement('div');card.className='product'+(item.id===previewItem?' selected':'');card.dataset.product=item.id;
  const image=button('',()=>{previewItem=item.id;render();},'preview:'+item.id);image.className='product-visual';image.setAttribute('aria-label',item.name+' bekijken');image.innerHTML=thumbnail(item);
  const name=document.createElement('strong');name.textContent=item.name;const owned=document.createElement('span');owned.className='owned';owned.textContent='In bezit: '+state.inventory.filter(i=>i.catalogId===item.id).length;
  const purchase=button('Koop '+item.name,()=>{const tx=transact(s=>buy(s,item.id));if(tx.ok)tell(item.name+' gekocht voor '+item.price+' munten. Open je eigen inventaris om het te plaatsen.');},'buy:'+item.id);purchase.disabled=state.coins<item.price;
  const price=document.createElement('small');price.textContent=item.price+' munten';card.append(image,name,price,owned,purchase);$('shop').append(card);
 }
 if(!items.length)$('shop').textContent='Geen voorwerpen in deze combinatie. Kies een ander filter.';
 if(items.length>shopLimit)$('shop').append(button('Meer voorwerpen',()=>{shopLimit+=24;render();}));
 $('inventory-help').textContent=state.design.mode==='own'?'Dit zijn jouw gekochte meubels. Kies er één om te plaatsen. Naar een andere kamer? Berg het eerst op, kies die kamer en plaats het daar.':'Dit zijn geleende voorbeeldmeubels uit beide collecties. Je kunt ze vrij combineren. Je eigen aankopen blijven apart.';
 $('inventory').replaceChildren();const inventory=filtered(board().inventory);
 if(!inventory.length)$('inventory').textContent=board().inventory.length?'Geen meubels met dit filter.':'Je eigen inventaris is leeg. Open de winkel om een meubel te kopen.';
 for(const i of inventory.slice(0,inventoryLimit)){const p=product(i.catalogId),card=document.createElement('div');card.className='product'+(i.id===selected?' selected':'');card.dataset.inventoryId=i.id;card.innerHTML=thumbnail(p);
  const location=i.placement&&state.design.mode==='own'?state.world.rooms.find(r=>r.id===i.placement.roomId).name:'kamer';
  const chooseButton=button(p.name+(i.placement?' · in '+location:' · opgeborgen'),()=>{if(innerWidth<760)panel=null;select(i.id);if(innerWidth<760)$('world').scrollIntoView({block:'center'});},'inventory:'+i.id);chooseButton.setAttribute('aria-pressed',String(i.id===selected));card.append(chooseButton);$('inventory').append(card);
 }
 if(inventory.length>inventoryLimit)$('inventory').append(button('Meer meubels',()=>{inventoryLimit+=24;render();}));
}
function render(){
 const focus=document.activeElement?.dataset.focus,focusedObject=document.activeElement?.dataset.instance;
 $('coins').textContent=state.coins;$('earned').textContent=state.earnedCoins+' verdiend';$('storage-status').textContent=loaded.message;
 const style=roomStyle(state),own=state.design.mode==='own';$('room-mode').value=state.design.mode;$('room-style').value=style;$('room-kicker').textContent=collections[style];$('room-title').textContent=own?'Maak er jouw plek van.':style==='cozy-nature'?'Een plek om thuis te komen.':'Jouw plek aan de start.';
 $('mode-description').textContent=own?(overview()?'Kies een kamer op deze verdieping. Versleep de achtergrond om rond te kijken.':selectedRoom(state).name+' · Jouw meubels, jouw indeling. Combineer gerust verschillende collecties.'):'Een ingerichte voorbeeldkamer. Alles is te kiezen, draaien en verplaatsen.';$('room-badge').textContent=own?(overview()?'Jouw huis · verdiepingoverzicht':selectedRoom(state).name):'Voorbeeld · geleende meubels';document.querySelector('.room-stage').classList.toggle('gaming',style==='hardcore-gaming');
 const i=chosen();$('selection').textContent=i?`${product(i.catalogId).name} gekozen · ${rotation*90}°`:'Kies een meubel om te beginnen.';
 for(const key of ['rotate','store','cancel'])$(key).disabled=!i;
 $('power').hidden=!i||!product(i.catalogId).visual.animation;$('power').textContent=i?.powered===false?'Licht aan':'Licht uit';
 $('camera-mode').setAttribute('aria-pressed',String(panMode));$('camera-mode').textContent=panMode?'Meubels kiezen':'Kamer schuiven';
 $('pause-motion').setAttribute('aria-pressed',String(state.design.paused));$('pause-motion').textContent=state.design.paused?'Animaties hervatten':'Animaties pauzeren';
 const receipt=state.receipts.at(-1);if(receipt)$('receipt').textContent=`Laatste reeks: +${receipt.total} munten. Antwoorden ${receipt.answers}, booster ${receipt.extra}, reeks ${receipt.completion}, alles goed ${receipt.perfect}, beheersing ${receipt.mastery}.`;
 $('booster-status').textContent=state.boosters.active?`${rules.boosters[state.boosters.active.type].name} actief · ${state.boosters.active.remaining} geschikte reeks over`:'Geen booster actief.';
 $('boosters').replaceChildren();for(const [type,spec]of Object.entries(rules.boosters)){const use=button(`Activeer ${spec.name} (${state.boosters.stock[type]})`,()=>{if(transact(s=>activate(s,type)).ok)tell(spec.name+' staat klaar.');},'activate:'+type);use.disabled=!!state.boosters.active||state.boosters.stock[type]<1;const purchase=button(`Koop ${spec.name} · ${spec.price} munten`,()=>{if(transact(s=>buy(s,type)).ok)tell('Booster gekocht.');},'booster-buy:'+type);purchase.disabled=state.coins<spec.price;$('boosters').append(use,purchase);}
 $('world-help').textContent=overview()?'Tik op een kamer om die in te richten. Versleep de achtergrond of gebruik twee vingers om te zoomen.':'Tik op een meubel om het te kiezen. Versleep het of tik op een vrije plek. Met twee vingers kun je zoomen en de kamer verschuiven.';
 document.querySelector('.coordinate-details').hidden=overview();
 houseUI.render();renderLists();renderSceneOnly();
 if(focus)[...document.querySelectorAll('[data-focus]')].find(el=>el.dataset.focus===focus&&!el.disabled)?.focus({preventScroll:true});
 if(focusedObject)[...$('world').querySelectorAll('[data-instance]')].find(el=>el.dataset.instance===focusedObject)?.focus({preventScroll:true});
}
function cameraDone(){transact(s=>{s.design.cameras[s.design.mode]={...camera};});}
bindGestures($('world'),{camera:()=>camera,boundCamera:clampCamera,setCamera:c=>{camera=c;sceneSoon();},cameraDone,panMode:()=>panMode,selected:()=>selected,select,openRoom,placement:id=>board().inventory.find(i=>i.id===id)?.placement,preview:setPreview,choose,drop:()=>{if(preview)choose(preview.x,preview.y);}});
$('world').addEventListener('keydown',e=>{
 const houseRoom=e.target.closest('[data-house-room]');if(houseRoom&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openRoom(houseRoom.dataset.houseRoom);return;}
 const object=e.target.closest('[data-instance]');if(object&&(e.key==='Enter'||e.key===' ')){e.preventDefault();select(object.dataset.instance);return;}
 const tile=e.target.closest('[data-x]');if(!tile)return;
 cell={x:Number(tile.dataset.x),y:Number(tile.dataset.y)};
 if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(cell.x,cell.y);}else{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;e.preventDefault();cell={x:Math.max(0,Math.min(activeRoom().width-1,cell.x+d[0])),y:Math.max(0,Math.min(activeRoom().depth-1,cell.y+d[1]))};setPreview(cell);}
 $('world').querySelector(`[data-x="${cell.x}"][data-y="${cell.y}"]`)?.focus();
});
$('world').addEventListener('focusin',e=>{if(e.target.dataset.x!==undefined){cell={x:Number(e.target.dataset.x),y:Number(e.target.dataset.y)};for(const tile of $('world').querySelectorAll('[data-x]'))tile.setAttribute('tabindex',tile===e.target?'0':'-1');}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){selected=null;preview=null;panMode=false;render();}});
$('open-shop').onclick=()=>openPanel('shop');$('open-inventory').onclick=()=>openPanel('inventory');$('close-panel').onclick=()=>{panel=null;render();$('open-shop').focus();};
$('room-mode').onchange=()=>setMode($('room-mode').value);$('own-room').onclick=()=>{setMode('own');panel='inventory';render();};
$('room-style').onchange=()=>{const style=$('room-style').value;if(state.design.mode==='own')transact(s=>{s.design.style=style;Object.assign(selectedRoom(s),defaultFinish(style));});else setMode(style);};
for(const key of ['filter-style','filter-category'])$(key).onchange=()=>{shopLimit=24;inventoryLimit=24;render();};
for(const [id,label]of Object.entries(categories)){const o=document.createElement('option');o.value=id;o.textContent=label;$('filter-category').append(o);}
$('rotate').onclick=()=>{const i=chosen(),p=i?.placement;if(!i)return;const allowed=product(i.catalogId).rotations,next=allowed[(allowed.indexOf(rotation)+1)%allowed.length];if(p&&!transact(s=>place(workspace(s),selected,p.roomId,p.x,p.y,next)).ok)return;rotation=next;preview=null;render();tell('Meubel gedraaid. Wanddecoratie moet bij een passende achterwand blijven.');};
$('store').onclick=()=>{if(transact(s=>store(workspace(s),selected)).ok){preview=null;tell('Meubel opgeborgen. Je vindt het terug in de inventaris.');}};
$('cancel').onclick=()=>{selected=null;preview=null;render();tell('Keuze gewist.');};
$('power').onclick=()=>{if(transact(s=>{const item=workspace(s).inventory.find(i=>i.id===selected);item.powered=item.powered===false;}).ok)tell('Verlichting aangepast.');};
$('pause-motion').onclick=()=>transact(s=>{s.design.paused=!s.design.paused;});
document.addEventListener('visibilitychange',()=>{document.documentElement.classList.toggle('page-hidden',document.hidden);sceneSoon();});
$('coordinates').onsubmit=e=>{e.preventDefault();choose(Number($('tile-x').value)-1,Number($('tile-y').value)-1);};
$('camera-mode').onclick=()=>{panMode=!panMode;preview=null;render();};
for(const [id,amount]of [['zoom-in',.2],['zoom-out',-.2]])$(id).onclick=()=>{camera=clampCamera({...camera,zoom:camera.zoom+amount});cameraDone();};
$('camera-reset').onclick=()=>{camera={x:0,y:0,zoom:1};cameraDone();};
function receive(input){const tx=transact(s=>reward(s,input));if(tx.ok)tell(`Reeks verwerkt. Je krijgt ${tx.result.total} munten voor je eigen kamer.`);return tx.ok;}
document.addEventListener('rekenhuis:result',e=>receive(e.detail));
$('simulate').onsubmit=e=>{e.preventDefault();try{lastResult=simulate({correct:Number($('correct').value),relation:$('relation').value,mastery:$('mastery').checked});receive(lastResult);$('repeat').disabled=false;}catch(err){tell(err.message,true);}};
$('repeat').onclick=()=>receive(lastResult);
function download(text,name){const url=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$('export').onclick=()=>download(exportGame(state),'rekenhuis-voortgang.json');
async function readFile(input,fn){try{const f=input.files[0];if(!f)return;if(f.size>5_000_000)throw Error('Kies een JSON-bestand kleiner dan 5 MB.');await fn(await f.text());}catch(e){tell('Import mislukt: '+e.message,true);}finally{input.value='';}}
$('import').onchange=()=>readFile($('import'),text=>{const next=importGame(text);if(externalChange)throw Error('Herlaad eerst deze pagina.');state=next;selected=null;preview=null;cell={x:0,y:0};panMode=false;lastResult=null;camera={...state.design.cameras[state.design.mode]};$('repeat').disabled=true;$('receipt').textContent='Voortgang geïmporteerd.';writable=true;loaded.message='Voortgang wordt op dit apparaat bewaard.';persist();render();houseUI.resetPlan();tell('Spelvoortgang hersteld. Bestaande munten en meubels zijn behouden.');});
$('result-import').onchange=()=>readFile($('result-import'),text=>receive(JSON.parse(text)));
window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null){externalChange=true;tell('Een ander tabblad heeft de voortgang gewijzigd. Herlaad voordat je verdergaat.',true);}});
$('rules').textContent=`Goed onder niveau: ${rules.answers.below}. Passend: ${rules.answers.appropriate}. Hoger: ${rules.answers.above}. Fout: 0. Tien afgerond: +${rules.completed}. Alles goed: +${rules.perfect}. Eerste beheersing: +${rules.mastery}. Boosters tellen alleen voor goede passende/hogere antwoorden. Eén geschikte reeks bevat minstens één passende/hogere opgave. Startmunten tellen niet mee als verdiende munten.`;
for(const option of $('relation').options)option.textContent+=` · ${rules.answers[option.value]} munt(en)`;
const houseUI=bindHouseUI({getState:()=>state,transact,tell,navigate:openRoom,clear:clearNavigation});
bindTouchActions(document);persist();render();
