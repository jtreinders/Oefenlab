// Bewijst gegevensbehoud ten opzichte van de geteste fase-4-basis. Geen beoordeling.
import fs from 'node:fs';import {execFileSync}from'node:child_process';import{gunzipSync}from'node:zlib';import{contentHash}from'./model.mjs';
const source=process.argv[2]||'e615090',path='bronnen/grammaticalab/bank/kandidaten.json.gz';
const prior=(()=>{const bank=JSON.parse(gunzipSync(execFileSync('git',['show',source+':'+path],{maxBuffer:250000000})));return new Map(bank.records.map(r=>[r.id,{hash:contentHash(r),audit:JSON.stringify(r.audit),reviews:JSON.stringify(r.aiReviews||[])}]));})();
const bank=JSON.parse(gunzipSync(fs.readFileSync(path)));let content=0,audit=0,reviews=0;
for(const r of bank.records){const old=prior.get(r.id);if(!old)throw Error('Zins-ID verdwenen of toegevoegd');if(contentHash(r)!==old.hash||JSON.stringify(r.audit)!==old.audit||JSON.stringify(r.aiReviews||[])!==old.reviews)throw Error('Oorspronkelijke inhoud of beoordelingshistorie gewijzigd');content++;audit++;if(r.aiReviews?.length)reviews++;}
const out={schemaVersion:1,sourceCommit:execFileSync('git',['rev-parse',source],{encoding:'utf8'}).trim(),records:bank.records.length,unchangedIDs:content,unchangedContent:content,unchangedAudit:audit,unchangedLegacyReviewedSentences:reviews,inventoried:bank.records.filter(r=>r.annotations).length,translatedExistingTopicApprovals:bank.records.reduce((n,r)=>n+(r.topicReviews||[]).filter(e=>e.legacyContentHash&&e.verdict==='approved').length,0),newIndependentInventoryReviews:bank.records.filter(r=>r.annotatedAIReviews?.length).length};
if(prior.size!==bank.records.length)throw Error('Zinnen ontbreken na migratie');
if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(out,null,2)+'\n');console.log(out);
