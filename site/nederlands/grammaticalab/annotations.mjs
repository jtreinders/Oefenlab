import { digest } from './quality.mjs';
export const ANNOTATION_VERSION='grammar-inventory-1';
export const grammarTopics=['pv','wg','og','lv','mv','zn','lw','bn','vn'];
export const sentenceHash=s=>digest({text:s.text});
export const effectiveAnswer=(r,t)=>r.topicOverrides?.[t]?.answer || r.sentence.answers[t];
export const topicHash=(r,t)=>digest({text:r.sentence.text,tokens:r.sentence.tokens.map(({id,text})=>({id,text})),targetClause:r.sentence.targetClause,level:r.sentence.level,topic:t,metadata:["zn","lw","bn","vn"].includes(t)?r.sentence.tokens.filter(w=>w.pos===t).map(({id,pos,subtype})=>({id,pos,subtype:subtype||null})):null,answer:effectiveAnswer(r,t)});
export function positions(s,ids) {
  const selected=new Set(ids),out=[];let start=0;
  for(let i=0;i<s.tokens.length;i++) {const t=s.tokens[i];if(i&&t.pos!=='punct')start++;
    if(selected.has(t.id))out.push({id:t.id,index:i,start,end:start+t.text.length});start+=t.text.length;}
  return out;
}
export function component(s,ids,{applicable=true,uncertain=false}={}) {
  const ps=positions(s,ids),segments=[];
  for(const p of ps){if(!segments.length || p.index!==segments.at(-1).at(-1).index+1)segments.push([]);segments.at(-1).push(p);}
  return {state:!applicable?'not-applicable':uncertain?'uncertain':ids.length?'present':'absent',tokenIds:ids,positions:ps,segments:segments.map(a=>a.map(p=>p.id)),discontinuous:segments.length>1};
}
export function inventory(s, { subordinateAdverbials = ["scenario-nl-3","scenario-nl-4"].includes(s.semanticPlan?.version) } = {}) {
  const wordClasses=Object.fromEntries(['zn','lw','bn','ww','vn','bw','vz','vw'].map(pos=>[pos,component(s,s.tokens.filter(t=>t.pos===pos).map(t=>t.id))]));
  const clauses=s.clauses.map(c=>({id:c.id,type:c.type||'uncertain',boundary:component(s,c.tokens),
    roles:Object.fromEntries(['subject','pv','wg','lv','mv','bwb'].map(role=>{
      const ids=role==='bwb'?(c.groups||[]).filter(g=>g.role==='bwb').flatMap(g=>g.ids):([...(c[role]||[])]);
      // Opt-in voor de volledige zinsdeelfunctie; historische inventarissen
      // blijven reproduceerbaar. De lokale hoofdzinbegrenzing verandert niet.
      if(subordinateAdverbials && role==='bwb' && c.id==='hoofdzin')
        ids.push(...s.clauses.filter(d=>d.type==='bijzin').flatMap(d=>d.tokens));
      ids.sort((a,b)=>s.tokens.findIndex(t=>t.id===a)-s.tokens.findIndex(t=>t.id===b));
      return [role,component(s,ids,{uncertain:role==='bwb'&&!c.groups})];
    }))}));
  return {version:ANNOTATION_VERSION,source:'generator',independentlyApproved:false,textHash:sentenceHash(s),
    tokens:s.tokens.map((t,index)=>({...positions(s,[t.id])[0],text:t.text,pos:t.pos,subtype:t.subtype||null,verbForm:t.pos==='ww'?(t.subtype||'uncertain'):'not-applicable',clause:t.clause??null})),
    wordClasses,clauses,
    structure:{span:{start:0,end:s.text.length},punctuation:positions(s,s.tokens.filter(t=>t.pos==='punct').map(t=>t.id)),
      mainClauses:clauses.filter(c=>c.type==='hoofdzin').map(c=>c.id),subClauses:clauses.filter(c=>c.type==='bijzin').map(c=>c.id),
      coordination:component(s,s.tokens.filter(t=>t.pos==='vw'&&t.subtype==='nevenschikkend').map(t=>t.id))},
    topics:Object.fromEntries(grammarTopics.map(t=>[t,{generator:s.answers[t],presence:t==='og'?component(s,Object.values(s.answers[t]).flat()):component(s,s.answers[t].woorden),scope:['zn','lw','bn','vn'].includes(t)?'whole-sentence':s.targetClause}]))};
}
export function validateAnswer(r,topic,answer) {
  if(!grammarTopics.includes(topic)||!answer||typeof answer!=='object')throw Error('Onbekend grammaticaonderwerp');
  const keys=topic==='og'?['gezegde','onderwerp']:['woorden'],ids=new Set(r.sentence.tokens.filter(t=>t.pos!=='punct').map(t=>t.id));
  if(JSON.stringify(Object.keys(answer).sort())!==JSON.stringify(keys))throw Error('Ongeldige antwoordvelden');
  for(const value of Object.values(answer))if(!Array.isArray(value)||new Set(value).size!==value.length||value.some(id=>!ids.has(id)))throw Error('Ongeldige antwoordposities');
}
export function suitable(r,t) {
  const a=effectiveAnswer(r,t);validateAnswer(r,t,a);
  return !((['bn','vn'].includes(t)||(r.sentence.level==='1F'&&['lv','mv'].includes(t)))&&!Object.values(a).flat().length);
}
export function inventoryComponents(a) {
  const out={};
  for(const [pos,c]of Object.entries(a.wordClasses))out['word:'+pos]=c;
  for(const c of a.clauses){out['clause:'+c.id+':boundary']=c.boundary;out['clause:'+c.id+':type']={type:c.type};for(const [role,v]of Object.entries(c.roles))out['clause:'+c.id+':'+role]=v;}
  for(const t of a.tokens)out['token:'+t.id]={pos:t.pos,subtype:t.subtype,verbForm:t.verbForm};
  out['structure:coordination']=a.structure.coordination;out['structure:boundaries']={span:a.structure.span,punctuation:a.structure.punctuation};
  return out;
}
export const componentHash=(s,key,value)=>digest({text:s.text,key,value});
