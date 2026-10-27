// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {load,KEY} from './storage.js';
import {updateGame} from './transactions.js';
import {renderAlbum} from './album-ui.js';
let initializing=true;
window.RekenBouwNavigatie?.configure({busy:()=>initializing});
try{
const target=document.getElementById('album-overview'),status=document.getElementById('album-status');
let storage;try{storage=localStorage;}catch{storage={getItem(){throw Error('Opslag geblokkeerd');}};}
const loaded=load(storage);let state=loaded.state;
status.textContent=loaded.message;
renderAlbum(target,state);
if(loaded.writable){
 try{
  const expected=storage.getItem(KEY);
  const tx=await updateGame(storage,()=>({}),{expected,initial:state});
  state=tx.state;renderAlbum(target,state);
 }catch(e){status.textContent='! '+e.message+' Je bestaande opslag blijft staan.';}
}
window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null)status.textContent='Een ander tabblad heeft je voortgang gewijzigd. Herlaad om de nieuwste verzameling te zien.';});

}finally{initializing=false;}
