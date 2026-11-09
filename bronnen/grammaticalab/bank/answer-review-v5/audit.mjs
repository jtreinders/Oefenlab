import {readFileSync,writeFileSync} from 'node:fs';
import {gunzipSync,gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {reference,rows} from './reference.mjs';
import {inventory,inventoryComponents,componentHash,topicHash} from '../../../../site/nederlands/grammaticalab/annotations.mjs';
import {contentHash} from '../model.mjs';
const bank=JSON.parse(gunzipSync(readFileSync(new URL('../semantic-review-v3/candidates.json.gz',import.meta.url))));
const blind=JSON.parse(readFileSync(new URL('../semantic-review-v3/blind.json',import.meta.url)));
const specs=rows();
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const counts={};
const tally=(key,status)=>{const c=counts[key]||={checked:0,correct:0,corrected:0,uncertain:0,unreleased:0};c.checked++;c[status]++;if(status==='uncertain')c.unreleased++;};
const decisions=bank.records.map((r,i)=>{
  if(r.id!==blind[i].id||r.sentence.text!==blind[i].text)throw Error('Referentieset gewijzigd');
  const s=r.sentence, own=reference(blind[i].text,specs[i]);
  const ids=indices=>indices.map(i=>s.tokens[i].id);
  if(!eq(own.tokens.map(t=>t.text),s.tokens.map(t=>t.text)))throw Error('Tokenisering verschilt');
  const part=indices=>{
    const positions=indices.map(i=>({id:s.tokens[i].id,index:i,start:own.tokens[i].start,end:own.tokens[i].end}));
    const segments=[];for(const p of positions){if(!segments.length||p.index!==segments.at(-1).at(-1).index+1)segments.push([]);segments.at(-1).push(p);}
    return {state:indices.length?'present':'absent',tokenIds:ids(indices),positions,segments:segments.map(a=>a.map(p=>p.id)),discontinuous:segments.length>1};
  };
  const expected={};
  for(const pos of ['zn','lw','bn','ww','vn','bw','vz','vw'])expected['word:'+pos]=part(own.tokens.filter(t=>t.pos===pos).map(t=>t.index));
  for(const c of own.clauses){
    expected['clause:'+c.id+':boundary']=part(c.boundary);expected['clause:'+c.id+':type']={type:c.type};
    for(const [role,indices]of Object.entries(c.roles))expected['clause:'+c.id+':'+role]=part([...indices,...(role==='bwb'&&c.id==='hoofdzin'?own.subordinateAdverbial:[])].sort((a,b)=>a-b));
  }
  for(const t of own.tokens)expected['token:'+s.tokens[t.index].id]={pos:t.pos,subtype:t.subtype,verbForm:t.verbForm};
  expected['structure:coordination']=part(own.tokens.filter(t=>t.subtype==='nevenschikkend').map(t=>t.index));
  expected['structure:boundaries']={span:{start:0,end:s.text.length},punctuation:own.tokens.filter(t=>t.pos==='punct').map(t=>({id:s.tokens[t.index].id,index:t.index,start:t.start,end:t.end}))};
  const original=inventoryComponents(inventory(s)), correctedInventory=inventory(s,{subordinateAdverbials:true}), corrected=inventoryComponents(correctedInventory);
  if(!eq(Object.keys(original).sort(),Object.keys(expected).sort()))throw Error('Inventarisscope verschilt');
  const components=Object.entries(expected).map(([key,analysis])=>{
    const agrees=eq(original[key],analysis),fixed=eq(corrected[key],analysis);
    const status=agrees?'correct':fixed?'corrected':'uncertain';
    const category=key.startsWith('clause:')?'clause:'+key.split(':')[2]:key.startsWith('token:')?'token:forms':key;
    tally(category,status);
    return {key,hash:componentHash(s,key,original[key]),status,original:original[key],analysis,correctedHash:componentHash(s,key,analysis),
      differences:agrees?[]:[key.endsWith(':bwb')?'Tijdsbijzin ontbreekt als bijwoordelijke bepaling bij de hoofdzin.':'Zelfstandige analyse wijkt af.'],
      uncertainties:fixed?[]:['Verschil nog niet opgelost; niet vrijgeven.'],release:fixed};
  });
  const topics=Object.entries(own.topics).map(([topic,a])=>{
    const analysis=Object.fromEntries(Object.entries(a).map(([k,v])=>[k,ids(v)]));
    const agrees=Object.keys(a).every(k=>eq(analysis[k],s.answers[topic][k]));
    const status=agrees?'correct':'uncertain';tally('topic:'+topic,status);
    return {topic,hash:topicHash(r,topic),status,analysis,original:s.answers[topic],differences:agrees?[]:['Antwoord verschilt van handmatige referentie.'],uncertainties:agrees?[]:['Niet vrijgeven voor dit onderwerp.'],release:agrees};
  });
  // Deelzinbinding en beide structuurverzamelingen vallen buiten inventoryComponents.
  const binding=own.tokens.every(t=>t.clause===correctedInventory.tokens[t.index].clause);
  const structure=eq(own.clauses.filter(c=>c.type==='hoofdzin').map(c=>c.id),correctedInventory.structure.mainClauses)&&eq(own.clauses.filter(c=>c.type==='bijzin').map(c=>c.id),correctedInventory.structure.subClauses);
  if(!binding||!structure)throw Error('Deelzinbinding/structuur wijkt af');
  return {id:r.id,text:s.text,contentHash:contentHash(r),reference:own,topics,components,correctedInventory,
    clauseBindingConfirmed:binding,structureConfirmed:structure,formalTeacherApproval:false,
    notes:['Lege selecties zijn expliciet als afwezig gecontroleerd; geen onzekerheid.',...(own.clauses.length>1?['Elke persoonsvorm en elk gezegde is afzonderlijk per deelzin gecontroleerd.']:[])]};
});
const preservedPaths=['../kandidaten.json.gz','../semantic-review-v3/candidates.json.gz','../semantic-review-v3/teacher-decisions.json','../../../../site/nederlands/grammaticalab/production.mjs','../kwaliteit.json','../bruikbaarheid.json','../ai-review-a.json','../semantic-review-v3/independent-a.json','../semantic-review-v3/independent-b.json','../semantic-review-v3/history-audit.json'];
const preserved=preservedPaths.map(path=>({path,sha256:createHash('sha256').update(readFileSync(new URL(path,import.meta.url))).digest('hex')}));
const result={schemaVersion:1,reviewer:'Codex, handmatige referentieanalyse in fase 5',method:'100 expliciete rolannotaties en afzonderlijk geschreven woordsoortenlijst vanuit de zinsteksten; materialisatie zonder generatorimports. Dezelfde agent kent de implementatie: onafhankelijk afgeleid, niet blind. Eén beoordelaar, geen tweede onafhankelijke modelreview.',source:'semantic-review-v3',counts,preserved,decisions};
const output=JSON.stringify(result,null,2)+'\n';
if(process.argv.includes('--check')){if(gunzipSync(readFileSync(new URL('results.json.gz',import.meta.url))).toString()!==output)throw Error('Rapport verouderd');}
else writeFileSync(new URL('results.json.gz',import.meta.url),gzipSync(output,{level:9}));
const summary=JSON.stringify({schemaVersion:1,sentences:decisions.length,counts,preserved},null,2)+'\n';
const readable=decisions.map((d,i)=>{
 const spell=ix=>ix.map(j=>d.reference.tokens[j].text).join(' ')||'afwezig';
 return `## ${i+1}. ${d.text}\n\nID: \`${d.id}\` · inhoudshash: \`${d.contentHash}\`\n\n`+
 d.topics.map(t=>`- ${t.topic}: ${Object.entries(d.reference.topics[t.topic]).map(([k,v])=>k+': **'+spell(v)+'**').join('; ')} — ${t.status}`).join('\n')+
 '\n\nAlle deelzinnen (in tekstvolgorde):\n\n'+d.reference.clauses.map(c=>`- ${c.id}: `+Object.entries(c.roles).map(([k,v])=>k+' = '+spell([...v,...(k==='bwb'&&c.id==='hoofdzin'?d.reference.subordinateAdverbial:[])].sort((a,b)=>a-b))).join('; ')).join('\n')+
 '\n\nWoordsoorten en vormen: '+d.reference.tokens.filter(t=>t.pos!=='punct').map(t=>`${t.index}: ${t.text} (${t.pos}${t.subtype?', '+t.subtype:''})`).join(' · ')+
 '\n\nVerschillen: '+(d.components.filter(c=>c.status!=='correct').map(c=>c.key+': '+c.differences.join(' ')).join('; ')||'geen')+'. Onzekerheden: '+(d.components.some(c=>c.status==='uncertain')?'zie machinebestand':'geen')+'.\n';
}).join('\n');
for(const [name,value]of [['summary.json',summary],['PER-ZIN.md','# Antwoordmodellen — 100 zinnen\n\nAfwezig is een gecontroleerde lege selectie. `bwb` omvat in de gecorrigeerde inventaris ook de tijdsbijzin. De onderwerpcodes staan in RAPPORT.md.\n\n'+readable]]) {
 if(process.argv.includes('--check')){if(readFileSync(new URL(name,import.meta.url),'utf8')!==value)throw Error(name+' verouderd');}
 else writeFileSync(new URL(name,import.meta.url),value);
}
console.log('100 zinnen gecontroleerd; '+Object.values(counts).reduce((n,c)=>n+c.checked,0)+' model-/onderdeelbesluiten.');
