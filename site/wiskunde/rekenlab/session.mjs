import {skills,defaults} from './skills.mjs';
import {generate,publicQuestion,generatorVersion} from './generators.mjs';
import {check,patterns} from './check.mjs';
import {newLearner,skillState,record,relation,due} from './adaptive.mjs';
export class Practice {
 constructor(learner=newLearner(),session=null,config={}){this.learner=learner;this.session=session;this.config={...defaults,...config};this.internal=null;}
 start({skillIds,mode='adaptive',seed=1,sessionId=crypto.randomUUID()}){
  if(!skillIds?.length||skillIds.some(id=>!skills[id])||!['lesson','support','adaptive'].includes(mode))throw Error('Ongeldige sessiekeuze');
  if(this.session?.status==='active')this.abort();
  const support=this.learner.supportRoute&&skillIds.includes(this.learner.supportRoute.original)?structuredClone(this.learner.supportRoute):null;
  const returnTo=skillIds.includes(this.learner.returnTo)?this.learner.returnTo:null;
  this.session={schema:1,sessionId,skillIds:[...new Set(skillIds)],mode,seed:seed>>>0,status:'active',results:[],events:[],pending:null,support,returnTo};this.internal=null;return this.next();
 }
 question(){const p=this.session?.pending;if(!p)return null;this.internal??=generate(p);return publicQuestion(this.internal);}
 next(now=Date.now()){
  const s=this.session;if(!s||s.status!=='active')return null;if(s.pending)return this.question();
  if(s.results.length>=10)throw Error('Tien antwoorden bereikt');
  const support=s.support;let id=support?.prerequisite||s.returnTo;if(s.returnTo&&!support){delete s.returnTo;delete this.learner.returnTo;}
  if(!id){
   const chosen=s.skillIds.map((id,index)=>({id,index,state:skillState(this.learner,id),count:s.results.filter(r=>r.skillId===id).length}));
   chosen.sort((a,b)=>(due(b.state,now,this.config)?1:0)-(due(a.state,now,this.config)?1:0)||a.count-b.count||a.index-b.index);id=chosen[0].id;
  }
  const state=skillState(this.learner,id),tier=Math.max(1,state.tier-(s.mode==='support'?1:0));
  const history=state.history;const variant=skills[id].variants[history.length%skills[id].variants.length];
  const seed=(s.seed+Math.imul(s.results.length+1,2654435761))>>>0;
  s.pending={questionId:`${s.sessionId}:q${s.results.length+1}`,generatorVersion,skillId:id,tier,seed,variant,difficultyRelation:relation(tier,state.tier),helped:false,diagnostic:!!support};
  this.internal=null;return this.question();
 }
 hint(){if(!this.session?.pending)throw Error('Geen opgave');this.session.pending.helped=true;return this.question().hint;}
 submit(questionId,answer,now=Date.now()){
  const s=this.session;if(!s)throw Error('Geen sessie');const previous=s.results.find(x=>x.questionId===questionId);if(previous)return structuredClone(previous);
  if(s.status!=='active'||s.pending?.questionId!==questionId)throw Error('Deze opgave is niet actief');
  const q=this.internal??generate(s.pending),p=s.pending,result=check(q,answer);
  const adaptation=record(this.learner,q,result,p.helped,now,this.config);
  const entry={eventId:`${s.sessionId}:answer:${questionId}`,questionId,skillId:q.skillId,generatorId:q.generatorId,generatorVersion:q.generatorVersion,seed:q.seed,tier:q.tier,variant:q.variant,features:q.features,difficultyRelation:p.difficultyRelation,helped:p.helped,...result,adaptation,at:now};
  s.results.push(entry);
  if(adaptation.firstMastery)s.events.push(adaptation.firstMastery);
  if(s.support){
   s.support.correct=result.correct&&!p.helped?s.support.correct+1:0;
   if(s.support.correct>=this.config.prerequisiteSuccesses){s.returnTo=s.support.original;this.learner.returnTo=s.returnTo;s.support=null;this.learner.supportRoute=null;}
  }else if(adaptation.decision==='support'||adaptation.diagnostic){
   const prerequisite=skills[q.skillId].prerequisites[0];
   if(prerequisite)s.support={original:q.skillId,prerequisite,correct:0};
  }
  if(s.support)this.learner.supportRoute=structuredClone(s.support);
  if(adaptation.diagnostic)entry.feedback+=' '+patterns[adaptation.diagnostic]+' Dit is een vermoeden. De vervolgvraag helpt het te controleren.';
  s.pending=null;this.internal=null;
  if(s.results.length===10){s.status='completed';s.events.push({eventId:`${s.sessionId}:completed`,type:'session.completed'});}
  return structuredClone(entry);
 }
 retry(question,answer){return check(generate(question),answer);}
 abort(){if(this.session?.status==='active'){this.session.status='aborted';this.session.pending=null;this.internal=null;}return this.summary();}
 summary(){const s=this.session;if(!s)return null;return {contractVersion:'1.0',sessionId:s.sessionId,eventId:`${s.sessionId}:${s.status}`,status:s.status,completedTen:s.status==='completed'&&s.results.length===10,allTenCorrect:s.status==='completed'&&s.results.length===10&&s.results.every(r=>r.correct),results:structuredClone(s.results),firstMasteredSkills:structuredClone(s.events.filter(e=>e.skillId)),events:structuredClone(s.events)};}
 snapshot(){return structuredClone({schema:1,learner:this.learner,session:this.session});}
}
