// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {product} from './config.js';
// Geïsoleerde dragerproef. Geen wijziging van gewone spelopslag of botsingen.
import {gamingReviewState} from './gaming-review.js';
import {exportGame,importGame} from './storage.js';
import {place,store} from './world.js';
export const ATELIER_KEY='rekenhuis_gaming_atelier_v1';
export const deskId='gaming-2:gaming-desk';
export function newAtelier(){return {version:1,game:gamingReviewState(),mounts:[]};}
const instance=(a,id)=>{const i=a.game.inventory.find(i=>i.id===id);if(!i)throw Error('Voorwerp ontbreekt.');return i;};
export function mount(a,childId,parentId=deskId){
 const child=instance(a,childId),parent=instance(a,parentId);
 if(parent.catalogId!=='gaming-desk'||!parent.placement||!['gaming-monitors','gaming-headset'].includes(child.catalogId))throw Error('Kies een geplaatst bureau en monitoren of headset.');
 if(a.mounts.some(m=>m.parentId===parentId&&instance(a,m.childId).catalogId===child.catalogId&&m.childId!==childId))throw Error('Dit bevestigingspunt is bezet.');
 store(a.game,childId);a.mounts=a.mounts.filter(m=>m.childId!==childId);a.mounts.push({childId,parentId,rotation:0});
}
export function storeAtelier(a,id){
 instance(a,id);const children=a.mounts.filter(m=>m.parentId===id).map(m=>m.childId);
 a.mounts=a.mounts.filter(m=>m.childId!==id&&m.parentId!==id);
 for(const child of children)store(a.game,child);store(a.game,id);
}
export function placeAtelier(a,id,x,y,rotation=0){
 const roomId=a.game.design.house.roomId;
 // Eerst botsing valideren; een mislukte vloerplaatsing verbreekt geen relatie.
 place(a.game,id,roomId,x,y,rotation);a.mounts=a.mounts.filter(m=>m.childId!==id);
}
export function rotateAtelier(a,id){
 const m=a.mounts.find(m=>m.childId===id);
 // De tafelsteun blijft op zijn punt; het apparaat draait in lokale ruimte.
 if(m){m.rotation=(m.rotation+1)%4;return;}
 const i=instance(a,id);if(!i.placement)throw Error('Plaats het voorwerp eerst.');
 const p=i.placement,allowed=product(i.catalogId).rotations;placeAtelier(a,id,p.x,p.y,allowed[(allowed.indexOf(p.rotation)+1)%allowed.length]);
}
export function exportAtelier(a){validateAtelier(a);return JSON.stringify({version:1,game:JSON.parse(exportGame(a.game)),mounts:a.mounts},null,2);}
export function importAtelier(raw){
 const value=JSON.parse(raw);
 // Oude gewone saves mogen als atelierbasis openen; de originele opslag blijft apart.
 const a=value.version===1&&value.game?{version:1,game:importGame(JSON.stringify(value.game)),mounts:value.mounts}: {version:1,game:importGame(raw),mounts:[]};
 validateAtelier(a);return a;
}
export function validateAtelier(a){
 importGame(exportGame(a.game));if(a.version!==1||!Array.isArray(a.mounts))throw Error('Ongeldig atelierbestand.');
 const children=new Set(),slots=new Set();
 for(const m of a.mounts){
  const child=instance(a,m.childId),parent=instance(a,m.parentId),slot=m.parentId+':'+child.catalogId;
  if(children.has(m.childId)||slots.has(slot)||child.placement||parent.catalogId!=='gaming-desk'||!parent.placement||!['gaming-monitors','gaming-headset'].includes(child.catalogId)||!Number.isInteger(m.rotation)||m.rotation<0||m.rotation>3)throw Error('Ongeldige dragerrelatie.');
  children.add(m.childId);slots.add(slot);
 }
 return a;
}
