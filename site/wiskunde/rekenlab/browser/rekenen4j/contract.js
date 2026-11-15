// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Inactieve bronfaçade: alle antwoorddelen gebruiken de bestaande corrector.
import {check} from '../check.js';
export function publicQuestion(q){const {expected,solution,hints,...p}=q;return structuredClone(p);}
export function assess(q,response={}){
 const parts=q.fields.map(f=>{const result=check({skillId:q.skillId,generatorVersion:q.generatorVersion,answer:q.expected[f.id],patterns:[],rules:{geometricTolerance:0.12}},response?.[f.id]);return {id:f.id,correct:result.correct,feedback:result.correct?'✓ Goed.':result.numericCorrect&&!result.notationCorrect?result.feedback:f.feedback};});
 return {correct:parts.every(x=>x.correct),parts,primaryEvidenceEligible:false,automaticMasteryAllowed:false};
}
