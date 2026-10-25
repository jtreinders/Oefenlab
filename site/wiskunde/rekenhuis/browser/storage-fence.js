// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Alleen een controlegetal, geen spelgegevens. IndexedDB geeft dit controlegetal
// procesoverstijgend door vóór de Web Lock naar de volgende schrijver gaat.
// Zo kan een verouderde localStorage-cache nooit als de nieuwste save dienen.
export const SYNC_DB='rekenhuis-opslagsynchronisatie-v1';
const syncError=()=>Error('De opslag is nog niet gelijk in alle tabbladen. Herlaad en probeer opnieuw; er zijn geen nieuwe munten bevestigd.');
async function digest(text){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));
 return Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
}
async function checkpoint(key,value){
 if(!globalThis.indexedDB)throw syncError();
 const db=await new Promise((resolve,reject)=>{
  const request=indexedDB.open(SYNC_DB,1);
  request.onupgradeneeded=()=>request.result.createObjectStore('commits');
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(syncError());request.onblocked=()=>reject(syncError());
 });
 try{return await new Promise((resolve,reject)=>{
  const tx=db.transaction('commits',value===undefined?'readonly':'readwrite'),store=tx.objectStore('commits');
  const request=value===undefined?store.get(key):store.put(value,key);
  tx.oncomplete=()=>resolve(request.result);
  tx.onabort=tx.onerror=()=>reject(syncError());
 });}finally{db.close();}
}
export async function storageFence(storage,key,{recover=false}={}){
 // Modeltests en expliciete opslagadapters hebben geen browsercache.
 if(typeof window==='undefined'||storage!==window.localStorage)return {read:()=>storage.getItem(key),confirm:async()=>{}};
 if(!globalThis.crypto?.subtle)throw syncError();
 const expected=await checkpoint(key),deadline=Date.now()+3000;
 return {
  async read(){
   let raw=storage.getItem(key);
   if(raw===null||recover||expected===undefined)return raw;
   while(await digest(raw)!==expected){
    if(Date.now()>=deadline)throw syncError();
    await new Promise(resolve=>setTimeout(resolve,20));
    raw=storage.getItem(key);if(raw===null)throw syncError();
   }
   return raw;
  },
  async confirm(text){await checkpoint(key,await digest(text));}
 };
}
