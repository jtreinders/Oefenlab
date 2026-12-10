// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {readArchive,writeArchive} from './archive.js';
import {taskIds,task} from './assessment.js';
export const storageKey='rekenlab_open_antwoorden_v1';
export function saveSnapshot(storage, previous, records, drafts, active){
 const text=writeSnapshot(records,drafts,active);
 if(storage.getItem(storageKey)!==previous)throw Error('Dit dossier is in een ander tabblad gewijzigd.');
 storage.setItem(storageKey,text);
 return text;
}
const fields=id=>task(id).kind==='plan'?Object.keys(task(id).rubric):['value','unit','reference','ref-value','ref-unit','count','explanation'];
export function writeSnapshot(records,drafts,active){
 const text=JSON.stringify({schema:1,active,records:[...records.values()].map(r=>JSON.parse(writeArchive(r))),drafts:[...drafts]});
 readSnapshot(text);return text;
}
export function readSnapshot(text){
 if(typeof text!=='string'||text.length>1000000)throw Error('Lokale opslag te groot');
 const x=JSON.parse(text);
 if(x?.schema!==1||!taskIds.includes(x.active)||!Array.isArray(x.records)||x.records.length>taskIds.length||!Array.isArray(x.drafts)||x.drafts.length>taskIds.length)throw Error('Ongeldige lokale opslag');
 const records=new Map(),drafts=new Map();
 for(const raw of x.records){const r=readArchive(JSON.stringify(raw),taskIds);if(records.has(r.taskId))throw Error('Dubbel dossier');records.set(r.taskId,r);}
 for(const entry of x.drafts){
  if(!Array.isArray(entry)||entry.length!==2)throw Error('Ongeldig concept');
  const [id,draft]=entry;
  if(!taskIds.includes(id)||drafts.has(id)||!draft||typeof draft!=='object'||Array.isArray(draft)||Object.entries(draft).some(([k,v])=>!fields(id).includes(k)||typeof v!=='string'||v.length>4000))throw Error('Ongeldig concept');
  drafts.set(id,structuredClone(draft));
 }
 return {active:x.active,records,drafts};
}
