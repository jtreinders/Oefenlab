import { inventory, topicHash, sentenceHash, effectiveAnswer, validateAnswer, grammarTopics, suitable, inventoryComponents, componentHash } from '../../../site/nederlands/grammaticalab/annotations.mjs';
import { inspectSafety } from "../../../site/nederlands/grammaticalab/safety.mjs";
import { contentHash, currentAI, individuallyApproved, admission } from './model.mjs';
export function migrateAnnotations(bank) {
  for(const r of bank.records) {
    r.annotations=inventory(r.sentence);r.topicReviews||=[];r.sentenceReviews||=[];
    for(const e of r.topicReviews) {
      if(!e.generator){e.generator=structuredClone(r.sentence.answers[e.topic]);e.agreement=JSON.stringify(e.analysis)===JSON.stringify(e.generator);}
      if(e.legacyContentHash===contentHash(r) && !e.invalidatedByCorrection && !r.topicOverrides?.[e.topic])e.hash=topicHash(r,e.topic);
    }
    const ai=currentAI(r),teacher=individuallyApproved(r)?r.audit.at(-1):null;
    for(const [kind,source] of [['ai',ai],['teacher',teacher]]) {
      if(!source)continue;
      const sourceKey=kind+':'+(source.batchId||source.at)+':'+contentHash(r);
      if(r.sentenceReviews.some(e=>e.sourceKey===sourceKey))continue;
      const verdict=kind==='ai'?source.verdict:'approved';
      r.sentenceReviews.push({kind,sourceKey,hash:sentenceHash(r.sentence),verdict,at:source.at,sourceVersion:source.reviewVersion||'teacher-legacy-1',actor:source.model||source.actor,legacyContentHash:contentHash(r),rationale:source.rationale||source.basis});
      // Alleen werkelijk eerder goedgekeurde onderwerpen vertalen. Extra inventaris blijft generatoranalyse.
      for(const t of grammarTopics) {
        const reviewed=kind==='ai'?verdict==='approved':source.reviewedTopics.includes(t);
        if(reviewed && !r.topicOverrides?.[t])r.topicReviews.push({kind,sourceKey,topic:t,hash:topicHash(r,t),verdict:'approved',at:source.at,sourceVersion:source.reviewVersion||'teacher-legacy-1',actor:source.model||source.actor,
          generator:structuredClone(r.sentence.answers[t]),agreement:true,analysis:kind==='ai'?source.independentAnswers[t]:effectiveAnswer(r,t),differences:[],uncertainties:[],legacyContentHash:contentHash(r)});
      }
    }
  }
  bank.annotationVersion='grammar-inventory-1';return bank;
}
export function sentenceReview(r,kind) {return (r.sentenceReviews||[]).filter(e=>e.kind===kind&&e.hash===sentenceHash(r.sentence)).at(-1);}
export function topicState(r,t) {
  const hash=topicHash(r,t),rows=(r.topicReviews||[]).filter(e=>e.topic===t&&e.hash===hash&&!e.invalidatedByCorrection),ai=rows.filter(e=>e.kind==='ai').at(-1),teacher=rows.filter(e=>e.kind==='teacher').at(-1);
  const teacherRejected=['rejected','doubtful'].includes(teacher?.verdict),aiRejected=['rejected','doubtful'].includes(ai?.verdict)&&!(teacher?.verdict==='approved'&&Date.parse(teacher.at)>=Date.parse(ai.at));
  const legacyAI=!r.topicOverrides?.[t] && !r.topicReviews && currentAI(r)?.verdict==='approved';
  const legacyTeacher=!r.topicOverrides?.[t] && !teacher && !r.topicReviews?.some(e=>e.topic===t&&e.kind==='teacher'&&e.invalidatedByCorrection) && individuallyApproved(r) && r.audit.at(-1).reviewedTopics.includes(t);
  return {hash,available:suitable(r,t)&&!teacherRejected&&!aiRejected&&(!r.topicOverrides?.[t]||ai?.verdict==='approved'||teacher?.verdict==='approved'),teacherApproved:teacher?.verdict==='approved'||legacyTeacher,aiApproved:ai?.verdict==='approved'||legacyAI,teacherRejected,aiRejected,
    generator:r.sentence.answers[t],effective:effectiveAnswer(r,t),ai:ai||null,teacher:teacher||null};
}
export function reviewAnnotation(r,input) {
  if(!['ai','teacher'].includes(input?.kind)||!input.actor?.trim()||!input.sourceVersion?.trim()||!Number.isFinite(Date.parse(input.at))||!input.rationale?.trim()||input.rationale.length>4000||input.actor.length>200||input.sourceVersion.length>100)throw Error('Beoordelingsherkomst ontbreekt');
  if(input.sentence?.safety && !["safe","risk","blocked"].includes(input.sentence.safety))throw Error("Ongeldig veiligheidsoordeel");
  if(input.sentence?.verdict === "approved" && input.sentence?.safety && input.sentence.safety!=="safe")throw Error("Onveilige zin kan niet worden goedgekeurd");
  const changes=[];
  if(input.sentence) {
    if(input.sentence.hash!==sentenceHash(r.sentence)||!['approved','rejected','doubtful'].includes(input.sentence.verdict))throw Error('Gewijzigde zin of ongeldig zinsoordeel');
    changes.push(['sentenceReviews',{...input.sentence,kind:input.kind,actor:input.actor,at:input.at,sourceVersion:input.sourceVersion,rationale:input.rationale}]);
  }
  if(!Array.isArray(input.topics)||new Set(input.topics.map(x=>x.topic)).size!==input.topics.length)throw Error('Dubbele of ontbrekende onderwerplijst');
  for(const d of input.topics) {
    if(!grammarTopics.includes(d.topic)||d.hash!==topicHash(r,d.topic)||!['approved','rejected','doubtful'].includes(d.verdict)||!Array.isArray(d.differences)||!Array.isArray(d.uncertainties)||d.differences.some(x=>typeof x!=='string'||!x.trim()||x.length>1000)||d.uncertainties.some(x=>typeof x!=='string'||!x.trim()||x.length>1000))throw Error('Gewijzigd of ongeldig onderwerpbesluit');
    validateAnswer(r,d.topic,d.analysis);
    const equal=Object.keys(d.analysis).every(k=>JSON.stringify([...d.analysis[k]].sort())===JSON.stringify([...effectiveAnswer(r,d.topic)[k]].sort()));
    if(d.verdict==='approved'&&(!equal||d.differences.length||d.uncertainties.length))throw Error('Onderwerpgoedkeuring met afwijking of onzekerheid');
    changes.push(['topicReviews',{...d,generator:structuredClone(r.sentence.answers[d.topic]),agreement:Object.keys(d.analysis).every(k=>JSON.stringify([...d.analysis[k]].sort())===JSON.stringify([...r.sentence.answers[d.topic][k]].sort())),effectiveAgreement:equal,kind:input.kind,actor:input.actor,at:input.at,sourceVersion:input.sourceVersion,rationale:input.rationale}]);
  }
  const generated=inventoryComponents(inventory(r.sentence));
  if(input.components!==undefined && (!Array.isArray(input.components)||new Set(input.components.map(c=>c.key)).size!==input.components.length))throw Error('Ongeldige onderdeelbesluiten');
  for(const d of input.components || []) {
    if(!Object.hasOwn(generated,d.key)||d.hash!==componentHash(r.sentence,d.key,generated[d.key])||!['approved','rejected','doubtful'].includes(d.verdict)||!Array.isArray(d.uncertainties))throw Error('Verouderd of ongeldig grammaticaonderdeel');
    const equal=JSON.stringify(d.analysis)===JSON.stringify(generated[d.key]);
    if(d.verdict==='approved'&&(!equal||d.uncertainties.length))throw Error('Onderdeel met afwijking of onzekerheid niet goedkeuren');
    changes.push(['componentReviews',{...d,generator:generated[d.key],independent:d.analysis,agreement:equal,ambiguous:d.verdict==='doubtful',kind:input.kind,actor:input.actor,at:input.at,sourceVersion:input.sourceVersion,rationale:input.rationale}]);
  }
  if(!changes.length)throw Error('Geen individuele besluiten');
  for(const [key,value]of changes)(r[key]||=[]).push(value);
  if(input.sentence?.safety) {
    if(!['safe','risk','blocked'].includes(input.sentence.safety))throw Error('Ongeldig veiligheidsoordeel');
    (r.safetyAssessments||=[]).push({hash:sentenceHash(r.sentence),status:input.sentence.safety,kind:input.kind,actor:input.actor,at:input.at,sourceVersion:input.sourceVersion});
    if(input.sentence.safety==='blocked')(r.safetyReviews||=[]).push({status:'blocked',actor:input.actor,at:input.at,basis:input.rationale});
  }
}
export function correctTopic(r,{topic,hash,answer,actor,at,reason}) {
  if(hash!==topicHash(r,topic)||!actor?.trim()||!reason?.trim()||!Number.isFinite(Date.parse(at)))throw Error('Verouderde of onvolledige antwoordcorrectie');
  validateAnswer(r,topic,answer);
  const old=structuredClone(effectiveAnswer(r,topic));
  (r.topicCorrectionHistory||=[]).push({topic,hash,old,answer:structuredClone(answer),actor,at,reason});
  (r.topicOverrides||={})[topic]={answer:structuredClone(answer),at,actor,reason,revision:(r.topicOverrides?.[topic]?.revision||0)+1};
  // Ook terugzetten naar een eerder model vraagt herbeoordeling: bestaande hashes niet hergebruiken.
  r.topicReviews=(r.topicReviews||[]).map(e=>e.topic===topic?{...e,invalidatedByCorrection:at}:e);
  const role={og:['subject','wg'],pv:['pv'],wg:['wg'],lv:['lv'],mv:['mv']}[topic] || [];
  r.componentReviews=(r.componentReviews||[]).map(e=>(e.key==='word:'+topic || role.some(k=>e.key==='clause:'+r.sentence.targetClause+':'+k))?{...e,invalidatedByCorrection:at}:e);
}
export function annotationIndex(bank) {
  const policies=new Map(bank.records.map(r=>[r,admission(r)]));
  return Object.fromEntries(grammarTopics.map(t=>[t,bank.records.filter(r=>suitable(r,t)).map(r=>{
    const a=topicState(r,t),p=policies.get(r);
    const available=a.available&&p.technical&&!p.aiRejected&&!p.teacherRejected&&!['flagged','rejected','retired'].includes(p.status)&&p.safety.rulesPassed&&!['risk','blocked'].includes(p.safety.status);
    return {id:r.id,level:r.sentence.level,construction:r.constructionId,features:Object.entries(r.annotations?.wordClasses||{}).filter(([,v])=>v.state==='present').map(([k])=>k),
      hash:a.hash,safetyStatus:p.safety.status,available,aiApproved:available&&p.aiApproved&&a.aiApproved,teacherApproved:available&&p.teacherApproved&&a.teacherApproved};
  })]));
}

export function assertAnnotations(bank) {
  for(const r of bank.records) {
    const expected=inventory(r.sentence);
    if(JSON.stringify(r.annotations)!==JSON.stringify(expected))throw Error('Onvolledige of verouderde grammaticale inventaris');
    for(const t of grammarTopics)validateAnswer(r,t,effectiveAnswer(r,t));
  }
  return bank;
}
