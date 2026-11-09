import {makeRecord,contentHash,runValidation,transition} from './model.mjs';
import {inspectSafety} from '../../../site/nederlands/grammaticalab/safety.mjs';
// Een correctie vereist volledig geannoteerde nieuwe inhoud. Geen vrije-tekstparser.
export function amend(bank, input) {
  const old=bank.records.find(r=>r.id===input?.id);
  if(!old || input.contentHash!==contentHash(old) || typeof input.actor!=='string' || !input.actor.trim() ||
    typeof input.reason!=='string' || !input.reason.trim() || !Number.isFinite(Date.parse(input.at)) || !input.sentence)
    throw Error('Onvolledige of verouderde correctie');
  const next=makeRecord(input.sentence,input.at);
  if(bank.records.some(r=>r.id===next.id)) throw Error('Correctie vereist een nieuw uniek zinsrecord');
  if(!runValidation(next,input.at).passed || !inspectSafety(next.sentence.text).rulesPassed)
    throw Error('Correctie slaagt niet voor technische of verplichte veiligheidscontrole');
  if(!['flagged','rejected','retired'].includes(old.status)) transition(old,'flagged',{actor:input.actor,basis:input.reason,at:input.at});
  next.correctionOf={id:old.id,contentHash:contentHash(old),actor:input.actor,reason:input.reason,at:input.at};
  bank.records.push(next);
  return {oldId:old.id,newId:next.id,status:next.status,review:'Nieuwe onafhankelijke inhoudelijke beoordeling vereist'};
}
