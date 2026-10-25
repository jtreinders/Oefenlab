// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Alleen controlegetallen, geen spelgegevens. IndexedDB geeft deze hashes
// procesoverstijgend door vóór de Web Lock naar de volgende schrijver gaat.
// Zo kan een verouderde localStorage-cache nooit als de nieuwste save dienen.
export const SYNC_DB='rekenhuis-opslagsynchronisatie-v1';
const syncError=()=>Error('De opslag is nog niet gelijk in alle tabbladen. Herlaad en probeer opnieuw; er zijn geen nieuwe munten bevestigd.');
const hash=value=>typeof value==='string'&&/^[a-f0-9]{64}$/.test(value);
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
 if(typeof window==='undefined'||storage!==window.localStorage)return {read:()=>storage.getItem(key),prepare:async()=>{},confirm:async()=>{},cancel:async()=>{}};
 if(!globalThis.crypto?.subtle)throw syncError();
 const expected=await checkpoint(key),deadline=Date.now()+3000;
 const pending=expected?.pending;
 if(expected!=null&&!hash(expected)&&(!Array.isArray(pending)||!pending.length||pending.some(value=>value!==null&&!hash(value))))throw syncError();
 return {
  async read(){
   let raw=storage.getItem(key);
   if(recover||expected==null)return raw;
   let observed=raw===null?null:await digest(raw);
   // Ook een lege tabbladcache moet op de laatst bevestigde JSON wachten.
   while(pending?!pending.includes(observed):observed!==expected){
    if(Date.now()>=deadline)throw syncError();
    await new Promise(resolve=>setTimeout(resolve,20));
    raw=storage.getItem(key);observed=raw===null?null:await digest(raw);
   }
   if(pending){
    // Een afgesloten tab kan tussen JSON-write en bevestiging zijn gestopt.
    // De wijziging was nog onbevestigd; behoud de leesbare, bekende
    // toestand met alle eerdere bevestigde betalingen. Whitespace dwingt één atomaire backend-write af, ook als deze
    // renderer een oudere cache heeft. Er wordt nooit eerst data verwijderd.
    if(raw!==null){
     const restored=raw+'\n',restoredHash=await digest(restored);
     await checkpoint(key,{pending:[...new Set([...pending,restoredHash])]});
     storage.setItem(key,restored);
     if(storage.getItem(key)!==restored)throw syncError();
     raw=restored;observed=restoredHash;
    }
    await checkpoint(key,observed);
   }
   return raw;
  },
  // Schrijf vóór de JSON alleen de twee controlegetallen, geen spelgegevens.
  async prepare(text,raw){await checkpoint(key,{pending:[raw===null?null:await digest(raw),await digest(text)]});},
  async confirm(text){await checkpoint(key,await digest(text));},
  async cancel(raw){await checkpoint(key,raw===null?null:await digest(raw));}
 };
}
