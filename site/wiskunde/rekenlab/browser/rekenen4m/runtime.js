// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {definitions,generate} from './index.js';

export const foundationRows=Object.entries(definitions).map(([id,[label,variants,tiers]])=>({
  id,module:'G',label,variants,tiers,prerequisites:[]
}));
export const foundationIds=foundationRows.map(row=>row.id);
export const foundationPolicies=Object.fromEntries(foundationRows.map(({id,variants})=>[
  id,{
    minContents:4,minStructures:2,allowedStructures:variants,
    signalPolicy:{
      minContents:2,maxAgeDays:7,requireFreshIssue:true,
      signals:Object.fromEntries(variants.map(variant=>[variant,{minTier:1,tier:1,variant}]))
    }
  }
]));

export function makeFoundationQuestion(skillId,tier,variant,random){
  const q=generate({skillId,tier,variant,random});
  const numbers=(q.prompt.replaceAll('−','-').match(/-?\d+/g)??[]).map(Number);
  const content=skillId==='rk.g.010'?(q.commutative?q.expected.slice(0,2).sort((a,b)=>a-b):q.expected)
    :skillId==='rk.g.046'&&tier===4?[[numbers[0],numbers[1]],[numbers[2],numbers[3]]]
      .map(pair=>variant==='vermenigvuldigen'?pair.sort((a,b)=>a-b):pair).sort((a,b)=>a[0]-b[0]||a[1]-b[1])
    :skillId==='rk.g.044'&&variant==='volgorde'?[...numbers].sort((a,b)=>a-b)
    :q.visual?.kind==='line'?[q.visual.marker-Number(Object.keys(q.visual.labels)[0]),Object.values(q.visual.labels)[0]]
    :numbers;
  const fields=q.fields.map((label,i)=>({id:'v'+i,label,feedback:q.feedback}));
  const anchor=Object.entries(q.visual?.labels??{})[0];
  const visual=q.visual?.kind==='line'?{
    ...q.visual,
    description:`De pijl staat bij streepje ${q.visual.marker+1} van links. Het getal ${anchor[1]} staat bij streepje ${Number(anchor[0])+1} van links. Tussen twee streepjes is de stap 1.`
  }:q.visual;
  return {
    prompt:q.prompt,instruction:'Vul elk vak in met een heel getal.',presentation:'unit-values',
    data:{fields,labels:q.fields,legend:definitions[skillId][0],foundation4m:true,...(visual?{visual}:{})},
    features:{
      contentKey:JSON.stringify([variant,tier,content]),coverageKey:variant,coverageSignals:[variant],primaryEvidenceEligible:true,
      operations:[variant],steps:fields.length,strategy:'expliciet-gevraagde-handelingen',conceptualComplexity:`t${tier}`,
      contextComplexity:skillId==='rk.g.013'||tier>=4?1:0
    },
    answer:{kind:'composite',parts:fields.map((field,i)=>({id:field.id,kind:'number',value:String(q.expected[i])})),
      ...(q.commutative?{commutativeFirstPair:true}:{}),hints:q.hints},
    patterns:[]
  };
}
