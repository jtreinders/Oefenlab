import {skills} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {coverageSatisfied} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {defaults} from '../../../site/wiskunde/rekenlab/skills.mjs';
// Reproduceer de historische tierfilterklem met de actuele productiefunctie.
export function tierGate(){
 const id='rk.m.010',signals=Array.from({length:5},(_,i)=>'tier-'+(i+1));
 const state={skillId:id,tier:5,history:signals.flatMap((signal,i)=>[0,1].map(k=>({tier:i+1,correct:true,helped:false,contentKey:signal+k,coverageKey:k?'vorm-b':'vorm-a',coverageSignals:[signal]})))};
 const config={...defaults,coveragePolicies:{...defaults.coveragePolicies,[id]:{minContents:2,minStructures:2,requiredSignals:signals}}};
 return {productionActive:Object.hasOwn(skills,id),allFiveTierEvidencePresent:signals.every(s=>state.history.some(h=>h.coverageSignals.includes(s))),productionCoverageAcceptsAllEvidence:coverageSatisfied(state,config),integrationGo:false,blockers:['G2 filtert lagere noodzakelijke signalen weg; een uitsluitend T5-beleid laat lagere handelingen onbewezen.','Bronvormen zijn toegankelijk gemaakt; de runtime heeft nog geen beoordeelde schaalrenderer en registratie van gebruikte representaties.','Een kandidaatadapter zonder volledige planner-/sessie-/herhaalacceptatie krijgt geen beheersingscredit of nieuwe productieversie.']};
}
if(process.argv[1]?.endsWith('/poort.mjs'))console.log(JSON.stringify(tierGate(),null,2));
