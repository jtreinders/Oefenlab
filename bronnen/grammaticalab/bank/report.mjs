import { topicState, sentenceReview } from "./annotation-review.mjs";
import { grammarTopics, suitable } from "../../../site/nederlands/grammaticalab/annotations.mjs";
import { admitted } from "../../../site/nederlands/grammaticalab/quality.mjs";
import { topics } from "../../../site/nederlands/grammaticalab/catalog.mjs";
import { fingerprint } from "../../../site/nederlands/grammaticalab/engine.mjs";
import { lexicon } from "../../../site/nederlands/grammaticalab/lexicon/index.mjs";
import { selectSentences } from "../../../site/nederlands/grammaticalab/bank-runtime.mjs";
import { statuses, levels, quality, exportProduction, admission, currentAI } from "./model.mjs";
export function report(bank) {
  const admissions=new Map(bank.records.map(r=>[r,admission(r)]));
  const getAdmission=r=>admissions.get(r);
  const qualities=new Map(bank.records.map(r=>[r,quality(r,bank)]));
  const production = exportProduction(bank),
    counts = Object.fromEntries(statuses.map((s) => [s, 0])),
    coverage = [],
    constructions = {},
    verbs = {},
    nouns = {},
    domains = {},
    categories = {},
    near = new Set();
  let nearRepeats = 0;
  const lengths = {},
    families = {},
    used = {};
  for (const r of bank.records) {
    counts[r.status]++;
    constructions[r.constructionId] =
      (constructions[r.constructionId] || 0) + 1;
    const s = r.sentence,
      k = fingerprint(s);
    lengths[s.difficulty.length] = (lengths[s.difficulty.length] || 0) + 1;
    families[s.construction.family] =
      (families[s.construction.family] || 0) + 1;
    for (const t of s.tokens) {
      (used[t.pos] ||= new Set()).add(t.lemma || t.text.toLowerCase());
    }
    if (near.has(k)) nearRepeats++;
    near.add(k);
    const v = s.clauses.find((c) => c.id === s.targetClause).verb;
    verbs[v] = (verbs[v] || 0) + 1;
    for (const t of s.tokens.filter((t) => t.pos === "zn")) {
      nouns[t.lemma] = (nouns[t.lemma] || 0) + 1;
      domains[t.domain] = (domains[t.domain] || 0) + 1;
    }
    for (const e of [
      ...(r.checks?.errors || []),
      ...r.reports.map((m) => ({ category: "melding:" + m.type })),
    ])
      categories[e.category] = (categories[e.category] || 0) + 1;
  }
  for (const level of levels)
    for (const t of topics) {
      const suitable = bank.records.filter(
        (r) => r.sentence.level === level && r.checks?.supported[t.id],
      );
      coverage.push({
        topic: t.id,
        level,
        candidates: suitable.length,
        individual: suitable.filter((r) => qualities.get(r) === "individual")
          .length,
        construction: suitable.filter(
          (r) => qualities.get(r) === "construction",
        ).length,
        automatic: suitable.filter((r) => qualities.get(r) === "automatic")
          .length,
        production: production.sentences.filter(
          (s) => s.level === level && s.supportedTopics.includes(t.id),
        ).length,
        reviewGap: Math.max(
          0,
          10 - suitable.filter((r) => qualities.get(r) === "individual").length,
        ),
        qualities: Object.fromEntries(["teacher","ai","experimental"].map(q=>[q,{
          available: production.sentences.filter(s=>s.level===level && s.supportedTopics.includes(t.id) && admitted(s,q,t.id)).length,
          series: Object.fromEntries([5,10,15,20,30].map(count=>{try{selectSentences(production,{level,topic:t.id,count,quality:q});return [count,true];}catch{return [count,false];}}))
        }])),
        series: Object.fromEntries(
          [5, 10, 15, 20, 30].map((count) => {
            try {
              selectSentences(production, { level, topic: t.id, count });
              return [count, true];
            } catch {
              return [count, false];
            }
          }),
        ),
      });
    }
  return {
    schemaVersion: 1,
    statuses: counts,
    annotationVersion: bank.annotationVersion || null,
    inventoried: bank.records.filter(r=>r.annotations).length,
    independentlyInventoried: bank.records.filter(r=>r.annotatedAIReviews?.length).length,
    annotationCoverage: grammarTopics.map(t=>({topic:t,
      suitable:bank.records.filter(r=>suitable(r,t)).length,
      aiApproved:bank.records.filter(r=>{const a=getAdmission(r),p=a.topics[t];return a.technical&&a.aiApproved&&!a.aiRejected&&!a.teacherRejected&&p.available&&p.aiApproved&&!p.aiRejected&&!p.teacherRejected&&!['blocked','risk'].includes(a.safety.status);}).length,
      teacherApproved:bank.records.filter(r=>{const a=getAdmission(r),p=a.topics[t];return a.technical&&a.teacherApproved&&!a.aiRejected&&!a.teacherRejected&&p.available&&p.teacherApproved&&!p.aiRejected&&!p.teacherRejected&&!['blocked','risk'].includes(a.safety.status);}).length,
      independentComponentReviews:bank.records.filter(r=>r.componentReviews?.length).length})),
    dimensions: {
      generated: bank.records.length,
      technicallyValidated: bank.records.filter(r=>getAdmission(r).technical).length,
      aiReviewed: bank.records.filter(r=>currentAI(r)||r.annotatedAIReviews?.length).length,
      aiApproved: bank.records.filter(r=>sentenceReview(r,"ai")?.verdict === "approved" || (!r.sentenceReviews?.length && currentAI(r)?.verdict === "approved")).length,
      aiRejected: bank.records.filter(r=>(sentenceReview(r,"ai")||currentAI(r))?.verdict === "rejected").length,
      doubtful: bank.records.filter(r=>(sentenceReview(r,"ai")||currentAI(r))?.verdict === "doubtful").length,
      teacherApproved: bank.records.filter(r=>getAdmission(r).teacherApproved).length,
      teacherRejected: bank.records.filter(r=>getAdmission(r).teacherRejected).length,
      safetyBlocked: bank.records.filter(r=>["risk","blocked"].includes(getAdmission(r).safety.status)).length,
      safetySafe: bank.records.filter(r=>getAdmission(r).safety.independent && getAdmission(r).safety.status === "safe").length,
      safetyUnreviewed: bank.records.filter(r=>!getAdmission(r).safety.independent).length,
      studentReports: bank.records.reduce((n,r)=>n+r.reports.length,0),
      available: Object.fromEntries(["teacher","ai","experimental"].map(q=>[q,production.sentences.filter(s=>admitted(s,q)).length])),
    },
    reviewInvocations: [...new Set(bank.records.flatMap(r=>[...(r.aiReviews||[]),...(r.annotatedAIReviews||[])].map(d=>JSON.stringify(d.invocation))))].map(JSON.parse),
    targetedReviewCategories: Object.fromEntries([...new Set(bank.records.flatMap(r=>r.reviewRisks||[]))].map(k=>[k,bank.records.filter(r=>r.reviewRisks?.includes(k)).length])),
    aiErrorCategories: (()=>{
      const counts={};
      for(const r of bank.records) {
        const a=currentAI(r);if(!a || a.verdict==="approved")continue;
        const text=a.rationale.toLowerCase(), keys=[];
        if(a.differences.length)keys.push("antwoordmodelverschil");
        if(/voornaamwoord|verwijz|zichzelf|zelfde persoon/.test(text))keys.push("voornaamwoord-verwijzing");
        if(/voorzetsel|in de brug|in het plein|in het strand/.test(text))keys.push("plaats-voorzetsel");
        if(/rijp|adjectief|bijvoeglijk/.test(text))keys.push("adjectief-betekenis-of-volgorde");
        if(/object|valentie|monument|vergelijken/.test(text))keys.push("werkwoord-objectbetekenis");
        if(!keys.length)keys.push("natuurlijkheid-of-context");
        for(const k of keys)counts[k]=(counts[k]||0)+1;
      }
      return counts;
    })(),
    aiTeacherComparison: (()=>{
      const rows=bank.records.filter(r=>currentAI(r) && r.teacherReviews?.some(d=>["approved","rejected"].includes(d.status) && d.contentHash===currentAI(r).contentHash));
      return {size:rows.length,disagreements:rows.filter(r=>(currentAI(r).verdict==="approved")!==getAdmission(r).teacherApproved).length,
        note:rows.length?"Individuele huidige oordelen; geen automatische antwoordwijziging.":"Nog geen vergelijkbare docentbesluiten beschikbaar."};
    })(),
    teacherSample: (()=>{
      const sample=bank.records.filter(r=>currentAI(r)?.verdict==="approved" && r.teacherReviews?.some(d=>d.sample && ["approved","rejected"].includes(d.status) && d.contentHash===currentAI(r).contentHash));
      const errors=sample.filter(r=>getAdmission(r).teacherRejected).length;
      return {size:sample.length,errors,errorPercentage:sample.length?100*errors/sample.length:null,
        note:"Gerichte steekproef; geen schatting voor de hele bank. Zonder docentbesluiten geen gemeten foutpercentage."};
    })(),
    total: bank.records.length,
    reportedSentences: bank.records.filter((r) => r.reports.length).length,
    individual: counts.approved,
    production: production.sentences.length,
    lexicon: Object.fromEntries(
      Object.entries(lexicon)
        .filter(([, v]) => Array.isArray(v))
        .map(([k, v]) => [
          k,
          {
            records: v.length,
            lemmas: new Set(v.map((e) => e.lemma)).size,
            review: "interne vorm-/schemacontrole; geen externe goedkeuring",
          },
        ]),
    ),
    coverage,
    constructions,
    verbs,
    nouns,
    domains,
    lengths,
    families,
    usedLexicon: Object.fromEntries(
      Object.entries(used).map(([k, v]) => [k, v.size]),
    ),
    errorCategories: categories,
    variation: {
      exactDuplicates:
        bank.records.length -
        new Set(bank.records.map((r) => r.sentence.text)).size,
      nearRepeats,
      fingerprintDefinition:
        "naamwoorden vervangen door categorieën, adjectieven door bn; geen parafrasemeting",
    },
    limits: [
      "Automatische controles bewijzen geen natuurlijkheid.",
      "Constructiebeoordeling is geen individuele zinsgoedkeuring.",
      "Reekscapaciteit gemeten met seed 1 en lege historie; lokale historie kan de ruimte verkleinen.",
    ],
  };
}
