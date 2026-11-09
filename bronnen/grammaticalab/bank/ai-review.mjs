import { importAnnotatedAI } from "./ai-annotation-review.mjs";
import { inventory, topicHash, grammarTopics, sentenceHash } from "../../../site/nederlands/grammaticalab/annotations.mjs";
import { contentHash, hash } from './model.mjs';
import { validate } from './validate.mjs';
export const REVIEW_VERSION='independent-nl-1';
const text=(v,max=4000)=>typeof v==='string'&&v.trim().length>0&&v.length<=max;
export function importAI(bank,input,manifest) {
  if(input?.reviewVersion==="independent-nl-2")return importAnnotatedAI(bank,input,manifest);
  if(input?.schemaVersion!==1 || input.reviewVersion!==REVIEW_VERSION || !text(input.batchId,100) || !text(input.model,200) ||
    !['agent','model-api'].includes(input.invocation?.kind) || !Number.isInteger(input.invocation.count) || input.invocation.count<1 ||
    !text(input.invocation.reference,500) || !Array.isArray(input.decisions) || !input.decisions.length || input.decisions.length>500)
    throw Error('Ongeldig onafhankelijk beoordelingsbestand');
  if(!manifest || manifest.batchId!==input.batchId || manifest.reviewVersion!==input.reviewVersion) throw Error('Beoordeling mist passend geëxporteerd pakket');
  const permitted=new Map(manifest.items.map(x=>[x.id,x.contentHash])),seen=new Set(),pending=[];
  for(const d of input.decisions) {
    const r=bank.records.find(x=>x.id===d.id);
    if(!r || seen.has(d.id) || d.contentHash!==contentHash(r) || permitted.get(d.id)!==d.contentHash ||
      !Number.isFinite(Date.parse(d.at)) || !text(d.analysis) || !text(d.rationale) ||
      !['approved','rejected','doubtful'].includes(d.verdict) || !['safe','risk','blocked'].includes(d.safety) ||
      !Array.isArray(d.differences) || d.differences.some(x=>!text(x,1000)) ||
      !Array.isArray(d.uncertainties) || d.uncertainties.some(x=>!text(x,1000)) || !d.independentAnswers || JSON.stringify(Object.keys(d.independentAnswers).sort()) !== JSON.stringify(Object.keys(r.sentence.answers).sort()))
      throw Error('Onbekende, dubbele, gewijzigde of onvolledige AI-beoordeling');
    seen.add(d.id);
    const checks=validate(r.sentence),ids=new Set(r.sentence.tokens.map(t=>t.id)); let equal=true;
    for(const t of Object.keys(r.sentence.answers)) {
      const expected=r.sentence.answers[t],got=d.independentAnswers[t];
      if(!got || JSON.stringify(Object.keys(got).sort())!==JSON.stringify(Object.keys(expected).sort())) throw Error('Eigen antwoordanalyse ontbreekt');
      for(const key of Object.keys(expected)) {
        if(!Array.isArray(got[key]) || new Set(got[key]).size!==got[key].length || got[key].some(id=>!ids.has(id))) throw Error('Ongeldige eigen tokenanalyse');
        if(checks.supported[t] && JSON.stringify([...got[key]].sort())!==JSON.stringify([...expected[key]].sort())) equal=false;
      }
    }
    if(d.verdict==='approved' && (!checks.passed || !equal || d.differences.length || d.uncertainties.length || d.safety!=='safe')) throw Error('Goedkeuring met afwijkingen, onzekerheid of veiligheidsrisico');
    const entry={...d,model:input.model,reviewVersion:input.reviewVersion,batchId:input.batchId,invocation:input.invocation};
    const previous=(r.aiReviews||[]).find(x=>x.batchId===entry.batchId&&x.contentHash===entry.contentHash);
    if(previous && hash(previous)!==hash(entry)) throw Error('Conflicterende dubbele beoordeling');
    if(!previous) pending.push([r,entry]);
  }
  if(bank.annotationVersion && pending.length)throw Error("Nieuwe beoordelingen vereisen independent-nl-2 met volledige inventaris en onderwerpbesluiten");
  for(const [r,d] of pending) {
    (r.aiReviews||=[]).push(d);
    if(d.safety === "blocked") (r.safetyReviews||=[]).push({status:"blocked",contentHash:d.contentHash,actor:"ai:"+d.model,at:d.at,basis:d.rationale,batchId:d.batchId});
  }
  return {imported:pending.length,duplicates:input.decisions.length-pending.length,invocation:input.invocation};
}
export function packageBatch(records,batchId,reviewVersion=REVIEW_VERSION) {
  if(![REVIEW_VERSION,"independent-nl-2"].includes(reviewVersion))throw Error("Onbekende beoordelingsversie");
  return {schemaVersion:1,batchId,reviewVersion,
    procedure:'Lees blind.json eerst. Bepaal zelfstandig alle negen analyses. Open daarna comparison.json en leg verschillen vast. Bij twijfel nooit goedkeuren.',
    items:records.map(r=>({id:r.id,contentHash:contentHash(r),...(reviewVersion==="independent-nl-2"?{topicHashes:Object.fromEntries(grammarTopics.map(t=>[t,topicHash(r,t)]))}:{})})),
    blind:records.map(r=>({id:r.id,text:r.sentence.text,level:r.sentence.level,targetClause:r.sentence.targetClause,targetText:r.sentence.tokens.filter(t=>r.sentence.clauses.find(c=>c.id===r.sentence.targetClause).tokens.includes(t.id)&&t.pos!=="vw").map(t=>t.text).join(" ")})),
    comparison:records.map(r=>({id:r.id,contentHash:contentHash(r),tokens:r.sentence.tokens.map(({id,text})=>({id,text})),answers:r.sentence.answers,supported:r.checks.supported,...(reviewVersion==="independent-nl-2"?{generatorInventory:inventory(r.sentence),sentenceHash:sentenceHash(r.sentence),topicHashes:Object.fromEntries(grammarTopics.map(t=>[t,topicHash(r,t)])),effectiveAnswers:Object.fromEntries(grammarTopics.map(t=>[t,r.topicOverrides?.[t]?.answer||r.sentence.answers[t]]))}: {})}))};
}
export function planBatches(bank,first) {
  const ids=new Set(bank.records.map(r=>r.id));
  if(first.records.some(r=>!ids.has(r.id)))throw Error("Eerste batch bevat onbekende kandidaten");
  const seen=new Set(first.records.map(r=>r.id)),groups=new Map();
  for(const r of bank.records.filter(r=>!seen.has(r.id)).sort((a,b)=>a.id.localeCompare(b.id))) {
    const key=r.sentence.level+':'+r.constructionId;if(!groups.has(key)) groups.set(key,[]);groups.get(key).push(r);
  }
  const rest=[];while([...groups.values()].some(a=>a.length)) for(const a of groups.values()) if(a.length) rest.push(a.shift());
  return [['A',first.records],['B',rest.slice(0,1000)],['C',rest.slice(1000,3000)],['D',rest.slice(3000)]];
}
export function checkpoint(bank,manifest) {
  const byId=new Map(bank.records.map(r=>[r.id,r]));
  const current=i=>!i.topicHashes || Object.entries(i.topicHashes).every(([t,h])=>byId.get(i.id)&&topicHash(byId.get(i.id),t)===h);
  const done=manifest.items.filter(i=>current(i) && byId.get(i.id) && [...(byId.get(i.id).aiReviews||[]),...(byId.get(i.id).annotatedAIReviews||[])].some(d=>d.batchId===manifest.batchId&&d.contentHash===i.contentHash));
  const ids=new Set(done.map(d=>d.id));
  return {schemaVersion:1,batchId:manifest.batchId,completed:done.length,stale:manifest.items.filter(i=>!current(i)).map(i=>i.id),pending:manifest.items.filter(i=>!ids.has(i.id)),
    invocations:[...new Set(bank.records.flatMap(r=>[...(r.aiReviews||[]),...(r.annotatedAIReviews||[])].filter(d=>d.batchId===manifest.batchId).map(d=>JSON.stringify(d.invocation))))].map(JSON.parse)};
}
