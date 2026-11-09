import {assertBank,contentHash} from './model.mjs';
// Voorlopige taalfeedback geeft nooit toelating als formeel docentgoedgekeurd.
export function importTeacherFeedback(bank,input) {
  assertBank(bank);
  if(input?.schemaVersion!==1 || !Array.isArray(input.decisions) || input.decisions.length>500)
    throw Error('Ongeldig feedbackbestand');
  const ids=new Set(), pending=[];
  for(const d of input.decisions) {
    const r=bank.records.find(r=>r.id===d.id);
    if(!r||ids.has(d.id)||d.contentHash!==contentHash(r)||d.sentence!==r.sentence.text)
      throw Error('Onbekende, dubbele of gewijzigde volledige zins-ID');
    ids.add(d.id);
    if(d.formalTeacherApproval!==false) throw Error('Voorlopige feedback kent geen formele goedkeuring toe');
    if(d.provisionalTeacherVerdict===null) continue;
    if(!['provisional-approved','rejected'].includes(d.provisionalTeacherVerdict) ||
      !d.reason?.trim() || !d.reviewer?.trim() || !Number.isFinite(Date.parse(d.at)))
      throw Error('Besluit vereist oordeel, toelichting, beoordelaar en datum');
    for(const k of ['grammar','meaning','naturalness'])
      if(!['approved','rejected','doubtful','unreviewed',null].includes(d[k])) throw Error('Onbekend afzonderlijk oordeel');
    if(!['safe','risk','blocked','unreviewed',null].includes(d.safety)) throw Error('Onbekend veiligheidsoordeel');
    const row=structuredClone(d);
    const previous=(r.teacherFeedback||[]).find(x=>x.at===d.at&&x.reviewer===d.reviewer);
    if(previous && JSON.stringify(previous)!==JSON.stringify(row)) throw Error('Conflicterende feedback');
    if(!previous) pending.push({r,row});
  }
  // Pas na controle van het hele bestand schrijven; CLI vervangt de bank atomair.
  for(const {r,row} of pending) (r.teacherFeedback||=[]).push(row);
  return {imported:pending.length,formalApprovals:0};
}
