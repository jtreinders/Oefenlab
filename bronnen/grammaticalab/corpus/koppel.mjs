import { createHash } from 'node:crypto';
import { answer } from '../../../site/nederlands/grammaticalab/answers.mjs';
import { payloadHash } from '../../../site/nederlands/grammaticalab/quality.mjs';
import { inspectSafety } from '../../../site/nederlands/grammaticalab/safety.mjs';

export function convert(r) {
  const id = 'gl-' + createHash('md5').update('corpus-v1:' + r.id).digest('hex');
  const tokenId = i => `${id}:${i - 1}`;
  if (r.tokens.some((t, i) => t.i !== i + 1)) throw Error('Ongeldige corpustokens');
  const tokens = r.tokens.map(t => ({id:tokenId(t.i), text:t.tekst, pos:t.woordsoort === 'lt' ? 'punct' : t.woordsoort, ...(t.subtype ? {subtype:t.subtype} : {})}));
  const ids = new Set(tokens.map(t=>t.id));
  const role = name => {
    const values = r.analyse_hoofdzin[name] || [];
    if (values.some(i=>!ids.has(tokenId(i)))) throw Error('Ongeldige corpusverwijzing');
    return values.map(tokenId);
  };
  const c = {id:'hoofdzin', subject:role('onderwerp'), pv:role('persoonsvorm'), wg:role('werkwoordelijk_gezegde'), lv:role('lijdend_voorwerp'), mv:role('meewerkend_voorwerp'), tokens:tokens.filter(t=>t.pos!=='punct').map(t=>t.id)};
  const supportedTopics = r.geschikt_voor;
  const required = {pv:['persoonsvorm'], wg:['werkwoordelijk_gezegde'], og:['onderwerp','werkwoordelijk_gezegde'], lv:['lijdend_voorwerp'], mv:['meewerkend_voorwerp']};
  for (const topic of supportedTopics) for (const name of required[topic] || []) {
    if (!Array.isArray(r.analyse_hoofdzin[name])) throw Error('Onbepaald corpusantwoord');
  }
  const s = {id, text:r.zin, level:r.niveau_indicatie, pattern:'corpus-enkelvoudig', targetClause:c.id, tokens, clauses:[c],
    answers:{}, generatorVersion:'grammaticalab-corpus-1', quality:'individual', supportedTopics,
    features:[...new Set(tokens.map(t=>t.pos))], fingerprint:'corpus:'+r.zin.toLocaleLowerCase('nl'),
    mainVerb:tokens.find(t=>c.pv.includes(t.id))?.text.toLowerCase() || '', domains:['corpus'],
    source:{id:r.id, name:r.bron, reference:r.herkomst, license:r.licentie, ...(r.tatoeba ? {url:`https://tatoeba.org/nl/sentences/show/${r.tatoeba.id}`, contributor:r.tatoeba.bijdrager} : {})}};
  // Alleen geschikte onderwerpen krijgen een antwoord. Hulproutes respecteren dit.
  for (const topic of supportedTopics) s.answers[topic] = answer(s,topic);
  s.admission = {technical:true, status:'approved', teacherApproved:true, teacherRejected:false, aiApproved:false, aiRejected:false,
    safety:inspectSafety(s.text, {teacherCorpus:true}), scopePolicy:'uniform-supported-topics'};
  s.admission.safety.vocabularyReview = 'teacher-corpus';
  s.admission.payloadHash = payloadHash(s);
  return s;
}
