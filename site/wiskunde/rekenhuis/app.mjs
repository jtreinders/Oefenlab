import {catalog,product,rules} from './config.mjs';
import {simulate} from './results.mjs';
import {reward} from './rewards.mjs';
import {activate} from './boosters.mjs';
import {buy} from './shop.mjs';
import {place,store,project} from './world.mjs';
import {load,save,exportGame,importGame,KEY} from './storage.mjs';
import {objectSvg,thumbnail} from './art.mjs';
const $=id=>document.getElementById(id);
let storage;try{storage=window.localStorage;}catch{}
const loaded=load(storage);let state=loaded.state,writable=loaded.writable,selected=null,rotation=0,lastResult=null,externalChange=false;
let cell={x:0,y:0};
const tell=(text,error=false)=>{$('feedback').textContent=(error?'! ':'✓ ')+text;$('feedback').classList.toggle('error',error);};
function persist(){if(writable&&!save(storage,state)){writable=false;loaded.message='! Opslaan lukt niet. Exporteer je voortgang voordat je dit venster sluit.';}}
function transact(fn){try{if(externalChange)throw Error('Een ander tabblad heeft dit spel gewijzigd. Herlaad deze pagina eerst.');const next=structuredClone(state),result=fn(next);exportGame(next);state=next;persist();render();return {ok:true,result};}catch(e){tell(e.message,true);return {ok:false};}}
function itemButton(label,action){const b=document.createElement('button');b.className='ol-btn-ghost';b.textContent=label;b.dataset.focus=label;b.onclick=action;return b;}
function render(){
 const focused=document.activeElement?.dataset.focus;
 $('coins').textContent=state.coins;$('earned').textContent=state.earnedCoins+' verdiend · startmunten tellen niet mee';
 $('storage-status').textContent=loaded.message;
 const receipt=state.receipts.at(-1);if(receipt)$('receipt').textContent=`Laatste reeks: +${receipt.total} munten. Antwoorden ${receipt.answers}, booster ${receipt.extra}, reeks ${receipt.completion}, alles goed ${receipt.perfect}, beheersing ${receipt.mastery}.`;
 $('shop').replaceChildren();for(const item of catalog){const card=document.createElement('div');card.className='product';card.innerHTML=thumbnail(item);const name=document.createElement('strong');name.textContent=item.name;card.append(name,document.createTextNode(`${item.width} × ${item.depth} tegels · ${item.price} munten`));const button=itemButton('Koop '+item.name,()=>{if(transact(s=>buy(s,item.id)).ok)tell(item.name+' gekocht. Kies het in je inventaris.');});button.disabled=state.coins<item.price;card.append(button);$('shop').append(card);}
 $('inventory').replaceChildren();if(!state.inventory.length)$('inventory').textContent=`Je inventaris is nog leeg. Een plant kost ${product('plant').price} munten.`;
 for(const instance of state.inventory){const item=product(instance.catalogId),card=document.createElement('div');card.className='product'+(selected===instance.id?' selected':'');card.innerHTML=thumbnail(item);const b=itemButton(item.name+(instance.placement?' · in kamer':' · opgeborgen'),()=>{selected=instance.id;rotation=instance.placement?.rotation??0;render();tell(item.name+' gekozen. Kies een tegel op de vloer.');});b.dataset.focus='inventory:'+instance.id;b.setAttribute('aria-pressed',String(selected===instance.id));card.append(b);$('inventory').append(card);}
 const chosen=state.inventory.find(i=>i.id===selected);$('selection').textContent=chosen?`${product(chosen.catalogId).name} gekozen · draaiing ${rotation*90}°${chosen.placement?' · kies een nieuwe plek om te verplaatsen':''}`:'Geen voorwerp gekozen.';
 for(const id of ['rotate','store','cancel'])$(id).disabled=!chosen;
 $('booster-status').textContent=state.boosters.active?`${rules.boosters[state.boosters.active.type].name} actief · ${state.boosters.active.remaining} geschikte reeks over`:'Geen booster actief.';
 $('boosters').replaceChildren();for(const [type,spec] of Object.entries(rules.boosters)){const count=state.boosters.stock[type];const use=itemButton(`Activeer ${spec.name} (${count})`,()=>{if(transact(s=>activate(s,type)).ok)tell(spec.name+' staat klaar.');});use.disabled=!!state.boosters.active||count<1;const purchase=itemButton(`Koop ${spec.name} · ${spec.price} munten`,()=>{if(transact(s=>buy(s,type)).ok)tell('Booster gekocht. Activeer hem voor een reeks.');});purchase.disabled=state.coins<spec.price;$('boosters').append(use,purchase);}
 draw();
 if(focused){const target=[...document.querySelectorAll('[data-focus]')].find(el=>el.dataset.focus===focused&&!el.disabled);target?.focus({preventScroll:true});}
}
function draw(){
 const svg=$('world');svg.replaceChildren();const ns='http://www.w3.org/2000/svg';
 function shape(tag,attrs){const el=document.createElementNS(ns,tag);for(const [k,v]of Object.entries(attrs))el.setAttribute(k,v);svg.append(el);return el;}
 shape('path',{d:'M60 220 L300 100 L540 220 L540 140 L300 20 L60 140 Z',fill:'var(--vak-soft)',stroke:'var(--ol-line)'});
 for(let y=0;y<6;y++)for(let x=0;x<6;x++){
  const corners=[[x,y],[x+1,y],[x+1,y+1],[x,y+1]].map(([a,b])=>{const p=project(a,b);return `${p.x},${p.y}`;}).join(' ');
  const tile=shape('polygon',{points:corners,class:'tile',role:'button',tabindex:x===cell.x&&y===cell.y?'0':'-1','aria-label':`Vloertegel ${x+1}, ${y+1}`,'data-x':x,'data-y':y});
  tile.addEventListener('focus',()=>{cell={x,y};for(const el of svg.querySelectorAll('.tile'))el.setAttribute('tabindex',el===tile?'0':'-1');});
  const choose=()=>{if(!selected){tell('Kies eerst een voorwerp in je inventaris.',true);return;}if(transact(s=>place(s,selected,'room-1',x,y,rotation)).ok)tell('Voorwerp geplaatst. Kies een andere tegel om het te verplaatsen.');};
  tile.addEventListener('click',choose); // Native click ondersteunt muis en touch; geen slepen nodig.
  tile.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose();focusCell();}const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(delta){e.preventDefault();cell={x:Math.max(0,Math.min(5,x+delta[0])),y:Math.max(0,Math.min(5,y+delta[1]))};focusCell();}});
 }
 const objects=state.inventory.filter(i=>i.placement).sort((a,b)=>(a.placement.x+a.placement.y)-(b.placement.x+b.placement.y));
 for(const i of objects){const p=i.placement;svg.insertAdjacentHTML('beforeend',objectSvg(product(i.catalogId),p.x,p.y,p.rotation));}
}
function focusCell(){$('world').querySelector(`[data-x="${cell.x}"][data-y="${cell.y}"]`).focus();}
function receive(input){const tx=transact(s=>reward(s,input));if(tx.ok){const r=tx.result;$('receipt').textContent=`+${r.total} munten: antwoorden ${r.answers}, booster ${r.extra}, reeks ${r.completion}, alles goed ${r.perfect}, beheersing ${r.mastery}.`;tell('Reeks verwerkt. Je munten staan klaar.');}return tx.ok;}
// Later kan een expliciete adapter receive aanroepen; geen automatische lezing van andere apps of vensterberichten.
document.addEventListener('rekenhuis:result',e=>receive(e.detail));
$('simulate').onsubmit=e=>{e.preventDefault();try{lastResult=simulate({correct:Number($('correct').value),relation:$('relation').value,mastery:$('mastery').checked});receive(lastResult);$('repeat').disabled=false;}catch(err){tell(err.message,true);}};
$('repeat').onclick=()=>receive(lastResult);
$('coordinates').onsubmit=e=>{e.preventDefault();if(!selected){tell('Kies eerst een voorwerp in je inventaris.',true);return;}const x=Number($('tile-x').value)-1,y=Number($('tile-y').value)-1;if(transact(s=>place(s,selected,'room-1',x,y,rotation)).ok)tell('Voorwerp geplaatst.');};
$('rotate').onclick=()=>{const next=(rotation+1)%4,item=state.inventory.find(i=>i.id===selected);if(item?.placement){const p=item.placement;if(!transact(s=>place(s,selected,p.roomId,p.x,p.y,next)).ok)return;}rotation=next;render();tell('Voorwerp gedraaid naar '+rotation*90+'°.');};
$('store').onclick=()=>{if(transact(s=>store(s,selected)).ok)tell('Voorwerp opgeborgen.');};
$('cancel').onclick=()=>{selected=null;render();tell('Keuze gewist.');};
function download(text,name){const url=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$('export').onclick=()=>download(exportGame(state),'rekenhuis-voortgang.json');
async function readFile(input,fn){try{const file=input.files[0];if(!file)return;if(file.size>5_000_000)throw Error('Kies een JSON-bestand kleiner dan 5 MB.');await fn(await file.text());}catch(e){tell('Import mislukt: '+e.message,true);}finally{input.value='';}}
$('import').onchange=()=>readFile($('import'),text=>{const next=importGame(text);if(externalChange)throw Error('Herlaad eerst deze pagina.');state=next;selected=null;lastResult=null;$('repeat').disabled=true;$('receipt').textContent='Voortgang geïmporteerd.';writable=true;loaded.message='Voortgang wordt op dit apparaat bewaard.';persist();render();tell('Spelvoortgang hersteld.');});
$('result-import').onchange=()=>readFile($('result-import'),text=>receive(JSON.parse(text)));
window.addEventListener('storage',e=>{if(e.key===KEY){externalChange=true;tell('Een ander tabblad heeft de voortgang gewijzigd. Herlaad voordat je verdergaat.',true);}});
$('rules').textContent=`Goede antwoorden: onder niveau ${rules.answers.below}, passend ${rules.answers.appropriate}, hoger ${rules.answers.above}. Fout: 0. Tien afgerond: +${rules.completed}. Alles goed: +${rules.perfect}. Eerste beheersing: +${rules.mastery}. Boosters vermenigvuldigen alleen goede antwoorden op passend of hoger niveau. Bonussen worden niet vermenigvuldigd. Maximaal één booster actief.`;
$('example-coins').textContent=10*rules.answers.appropriate+rules.completed+rules.perfect;$('start-coins').textContent=rules.startCoins;
for(const option of $('relation').options)option.textContent+=` · ${rules.answers[option.value]} munt(en)`;
persist();render();
