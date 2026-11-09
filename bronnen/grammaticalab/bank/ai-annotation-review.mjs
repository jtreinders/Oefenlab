import {contentHash,hash} from './model.mjs';
import {inventory,inventoryComponents,componentHash,sentenceHash,topicHash,grammarTopics,positions,validateAnswer} from '../../../site/nederlands/grammaticalab/annotations.mjs';
import {reviewAnnotation} from './annotation-review.mjs';
const canonical=value=>JSON.stringify(value,(key,v)=>v&&typeof v==="object"&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
export const ANNOTATED_REVIEW_VERSION='independent-nl-2';
export function importAnnotatedAI(bank,input,manifest) {
  if(input?.reviewVersion!==ANNOTATED_REVIEW_VERSION || input.schemaVersion!==1 || manifest?.reviewVersion!==input.reviewVersion || manifest.batchId!==input.batchId ||
    typeof input.model!=='string' || !input.model.trim() || input.model.length>200 || !['agent','model-api'].includes(input.invocation?.kind) || !Number.isInteger(input.invocation.count) || input.invocation.count<1 || typeof input.invocation.reference!=='string' || !input.invocation.reference.trim() || input.invocation.reference.length>500 || !Array.isArray(input.decisions)||input.decisions.length>500||!input.decisions.length)throw Error('Ongeldig volledig AI-annotatiebestand');
  const pending=new Map(),byId=new Map(bank.records.map(r=>[r.id,r])),seen=new Set();let duplicates=0;
  for(const d of input.decisions) {
    const original=byId.get(d.id),r=original?structuredClone(original):null, item=manifest.items.find(i=>i.id===d.id);
    if(!r||seen.has(d.id)||!item||d.contentHash!==contentHash(r)||item.contentHash!==d.contentHash||!d.independentInventory||!d.componentVerdicts)throw Error('Onbekende, dubbele, gewijzigde of onvolledige inventarisbeoordeling');
    seen.add(d.id);
    const sourceKey=input.batchId+':'+d.id+':'+d.contentHash, prior=(r.annotatedAIReviews||[]).find(e=>e.sourceKey===sourceKey);
    if(prior){if(prior.resultHash!==hash(d))throw Error('Conflicterende herbeoordeling');duplicates++;continue;}
    if(!["safe","risk","blocked"].includes(d.sentence?.safety))throw Error("Zelfstandig veiligheidsoordeel ontbreekt");
    const independent=d.independentInventory,gen=inventory(r.sentence),components=inventoryComponents(gen);
    if(independent.version!==gen.version || independent.tokens?.length!==gen.tokens.length || !independent.wordClasses || !Array.isArray(independent.clauses)||!independent.structure)throw Error('Onvolledige zelfstandige inventaris');
    for(let i=0;i<gen.tokens.length;i++) {
      const t=independent.tokens[i], expected=gen.tokens[i];
      if(t.id!==expected.id||t.index!==i||t.start!==expected.start||t.end!==expected.end||t.text!==expected.text||!['zn','lw','bn','ww','vn','bw','vz','vw','punct'].includes(t.pos))throw Error('Onjuiste zelfstandige tokenpositie');
    }
    if(independent.structure.span?.start!==0||independent.structure.span?.end!==r.sentence.text.length)throw Error("Ongeldige zinsgrenzen");
    if(JSON.stringify(Object.keys(independent.wordClasses).sort())!==JSON.stringify(Object.keys(gen.wordClasses).sort()) || independent.clauses.length>10 || new Set(independent.clauses.map(c=>c.id)).size!==independent.clauses.length)throw Error('Grammaticaonderdelen ontbreken of deelzin-ID dubbel');
    const own=inventoryComponents(independent), keys=[...new Set([...Object.keys(components),...Object.keys(own)])].sort();
    if(JSON.stringify(Object.keys(d.componentVerdicts).sort())!==JSON.stringify(keys))throw Error('Grammaticaonderdeelbesluiten ontbreken');
    const ids=new Set(r.sentence.tokens.map(t=>t.id));
    for(const key of keys) {
      const a=own[key] || null, verdict=d.componentVerdicts[key];
      if(a?.tokenIds && (!Array.isArray(a.tokenIds)||new Set(a.tokenIds).size!==a.tokenIds.length||a.tokenIds.some(id=>!ids.has(id))||JSON.stringify(a.positions)!==JSON.stringify(positions(r.sentence,a.tokenIds))||!['present','absent','not-applicable','uncertain'].includes(a.state)))throw Error('Ongeldige onderdeelposities of aanwezigheid');
      if(!['approved','rejected','doubtful','unreviewed'].includes(verdict))throw Error('Ongeldig onderdeelbesluit');
      const uncertainties=d.componentUncertainties?.[key] || [];
      if(!Array.isArray(uncertainties)||uncertainties.some(x=>typeof x!=='string'||!x.trim()||x.length>1000)||(verdict==='doubtful'&&!uncertainties.length))throw Error('Concrete onzekerheid bij onderdeel ontbreekt');
      const equal=canonical(a)===canonical(components[key]);
      if(verdict==='approved'&&(!equal||!a||a.state==='uncertain'))throw Error('Afwijkend of onzeker onderdeel niet goedkeuren zonder correctie');
      (r.componentReviews||=[]).push({key,hash:componentHash(r.sentence,key,components[key]||null),generator:components[key]||null,independent:a,agreement:equal,differences:equal?[]:["Zelfstandige analyse verschilt; zie beide analyses"],uncertainties,ambiguous:verdict==="doubtful"||a?.state==="uncertain",verdict,kind:'ai',actor:input.model,sourceVersion:input.reviewVersion,sourceKey,at:d.at});
    }
    if(!Array.isArray(d.topics)||d.topics.length!==grammarTopics.length||new Set(d.topics.map(t=>t.topic)).size!==grammarTopics.length)throw Error('Alle negen onderwerpbeoordelingen vereist (unreviewed toegestaan)');
    const topics=d.topics.filter(t=>t.verdict!=='unreviewed');
    for(const t of d.topics){if(!grammarTopics.includes(t.topic)||t.hash!==topicHash(r,t.topic)||item.topicHashes?.[t.topic]!==t.hash||!Array.isArray(t.differences)||!Array.isArray(t.uncertainties))throw Error('Verouderd of onvolledig onderwerpmodel');validateAnswer(r,t.topic,t.analysis);}
    reviewAnnotation(r,{kind:'ai',actor:input.model,sourceVersion:input.reviewVersion,at:d.at,rationale:d.rationale,sentence:d.sentence,topics});
    (r.annotatedAIReviews||=[]).push({sourceKey,resultHash:hash(d),batchId:input.batchId,contentHash:d.contentHash,invocation:input.invocation,at:d.at,model:input.model,reviewVersion:input.reviewVersion});
    pending.set(r.id,r);
  }
  // Volledige import wordt pas na alle controles toegepast.
  bank.records=bank.records.map(r=>pending.get(r.id)||r);
  return {imported:input.decisions.length-duplicates,duplicates,invocation:input.invocation};
}
