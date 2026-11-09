// Werkelijke export, geen synthetische goedkeuringen. Geen browser.
import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';
import fs from 'node:fs';
import production from '../../../site/nederlands/grammaticalab/production.mjs';
import {assertProduction,selectSentences} from '../../../site/nederlands/grammaticalab/bank-runtime.mjs';
import {admitted,defaultQuality} from '../../../site/nederlands/grammaticalab/quality.mjs';
const initial=process.memoryUsage().heapUsed,start=performance.now();assertProduction(production);const loadMs=performance.now()-start;
const rows=[];let checks=0;
for(const quality of ['teacher','ai','experimental']) for(const level of ['1F','2F','3F']) for(const topic of ['pv','wg','og','lv','mv','zn','lw','bn','vn']) {
 const pool=production.sentences.filter(s=>s.level===level&&s.supportedTopics.includes(topic)&&admitted(s,quality,topic));
 const unique=new Set(pool.map(s=>s.fingerprint)).size;
 for(const count of [5,10,15,20,30]) {
   checks++;const t=performance.now();let available=true;
   try{const selected=selectSentences(production,{quality,level,topic,count,seed:420});assert.equal(selected.length,count);assert(selected.every(s=>admitted(s,quality,topic)));assert.equal(new Set(selected.map(s=>s.fingerprint)).size,count);}
   catch(e){if(unique>=count)throw e;available=false;assert.match(e.message,/onvoldoende/);}
   rows.push({quality,level,topic,count,available,milliseconds:Math.round((performance.now()-t)*100)/100});
 }
}
assert(rows.filter(r=>r.quality==='experimental').every(r=>r.available),'Experimenteel moet alle 135 reeksen ondersteunen');
assert(rows.filter(r=>r.quality==='teacher').every(r=>!r.available),'Geen fictieve docentgoedkeuring');
const out={environment:'Node; geen echte mobiele browser of layoutmeting',checks,passed:checks,defaultQuality:defaultQuality(production),exportBytes:fs.statSync(new URL('../../../site/nederlands/grammaticalab/production.mjs',import.meta.url)).size,loadMilliseconds:Math.round(loadMs),heapDeltaBytes:process.memoryUsage().heapUsed-initial,maxSelectionMilliseconds:Math.max(...rows.map(r=>r.milliseconds)),series:rows};
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(out,null,2)+'\n');
console.log({checks,defaultQuality:out.defaultQuality,exportBytes:out.exportBytes,loadMilliseconds:out.loadMilliseconds,heapDeltaBytes:out.heapDeltaBytes,maxSelectionMilliseconds:out.maxSelectionMilliseconds,available:Object.fromEntries(['teacher','ai','experimental'].map(q=>[q,rows.filter(r=>r.quality===q&&r.available).length]))});
