import test from 'node:test';import assert from 'node:assert/strict';import {generate,assess,publicQuestion} from '../instrumenten.mjs';import {createRecord,submit,markHelp,review} from '../review-record.mjs';import {planTask,criteria} from '../meetplan.mjs';import {evidenceStatus} from '../bewijsvoorstel.mjs';
test('4I: onafhankelijk bereik, resolutie en tijd; nul tot drie geschikte instrumenten en gelijke winnaars',()=>{
 const counts=new Set(),ties=new Set(),ranks=new Set();
 for(let seed=0;seed<160;seed++)for(const variant of ['vergelijk','beste']){
  const q=generate({seed,variant}),d=publicQuestion(q).data,suitable=d.tools.filter(t=>!(t.min>d.low||t.max<d.high||t.resolution>d.resolution)),times=suitable.map(t=>t.time),minimum=times.length?Math.min(...times):null,expected={};counts.add(suitable.length);
  for(const t of d.tools){expected[t.id+'lowerMargin']=String(d.low-t.min);expected[t.id+'rangeMargin']=String(t.max-d.high);expected[t.id+'resolutionMargin']=String(d.resolution-t.resolution);expected[t.id+'range']=t.min<=d.low&&t.max>=d.high?'ja':'nee';expected[t.id+'resolution']=t.resolution<=d.resolution?'ja':'nee';expected[t.id+'suitable']=suitable.some(x=>x.id===t.id)?'ja':'nee';if(variant==='beste')expected[t.id+'best']=suitable.includes(t)&&t.time===minimum?'ja':'nee';}
  assert.ok(assess(q,expected).correct);assert.equal(assess(q,{}).correct,false);for(const key of Object.keys(expected))assert.equal(assess(q,{...expected,[key]:key.endsWith('Margin')?'99999':expected[key]==='ja'?'nee':'ja'}).correct,false);
  if(variant==='beste'){const best=suitable.filter(t=>t.time===minimum);ties.add(best.length);for(const t of best)ranks.add([...d.tools].sort((a,b)=>a.resolution-b.resolution).indexOf(t));}
  assert.equal('expected' in publicQuestion(q),false);assert.deepEqual(q,generate({seed,variant}));
 }
 assert.deepEqual([...counts].sort(),[0,1,2,3]);assert.ok(ties.has(2));assert.ok(ties.has(3));assert.equal(ranks.size,3);
});
test('4I: eerste antwoord, hulp en docentfeedback blijven aan juiste planversie gekoppeld',()=>{
 const initial=createRecord('plan'),response={methode:'Samen meten en delen',bereik:'Totale band binnen instrument A'};const first=submit(initial,response);response.methode='Gewijzigd';assert.equal(submit(first,{methode:'Verbetering na feedback'}).attempts[1].helped,true);const helped=markHelp(first),second=submit(helped,{methode:'Na uitleg'});assert.equal(initial.attempts.length,0);assert.equal(second.attempts[0].response.methode,'Samen meten en delen');assert.equal(second.attempts[0].helped,false);assert.equal(second.attempts[1].helped,true);
 const ratings=Object.fromEntries(criteria.map(c=>[c,'voldoende'])),noted=review(second,second.attempts[0].id,ratings,'Controleer uitvoerbaarheid');assert.equal(noted.reviews[0].attemptId,second.attempts[0].id);assert.equal(noted.reviews[0].evidenceEligible,false);assert.throws(()=>review(second,'onbekend',ratings,''));
 const q=planTask();assert.equal(q.check('1/80').primaryEvidenceEligible,false);assert.equal(q.check('1/80').evidenceEligible,false);assert.doesNotMatch(planTask({structure:'inhoud'}).prompt,/voorwerpen|zonder tussenruimte/);assert.doesNotMatch(planTask({structure:'inhoud'}).calculation().prompt,/voorwerpen|zonder tussenruimte/);
});
test('4I: bewijsbehoud is bereikbaar zonder lager bewijs als promotie te gebruiken; G3 vereist nieuw bewijs',()=>{
 const day=86400000,signals=['aflezen','afronden','interval','budget','besluit'],policy={skillId:'rk.m.010',signals,signalTiers:Object.fromEntries(signals.map((s,i)=>[s,i+1])),now:day},events=signals.flatMap((signal,i)=>[0,1].map(k=>({skillId:policy.skillId,signal,tier:i+1,first:true,primaryEvidenceEligible:true,helped:false,correct:true,at:100+k,contentKey:signal+k})));
 assert.equal(evidenceStatus(events.map(e=>({...e,tier:1})),policy).complete,false);const result=evidenceStatus(events,policy);assert.equal(result.complete,true);assert.equal(result.promotionEligible,false);
 assert.equal(evidenceStatus(events.filter(e=>e.tier===5),policy).complete,false);assert.equal(evidenceStatus(events,{...policy,now:9*day}).complete,false);assert.equal(evidenceStatus(events,{...policy,since:1000}).complete,false);
 assert.equal(evidenceStatus([...events,{...events[0],at:200,correct:false}],policy).complete,false);
 assert.equal(evidenceStatus(events.map(e=>({...e,helped:true})),policy).complete,false);assert.equal(evidenceStatus(events.map(e=>({...e,first:false})),policy).complete,false);assert.equal(evidenceStatus(events.map(e=>({...e,skillId:'ander'})),policy).complete,false);
 assert.equal(evidenceStatus(events.map(e=>({...e,teacherRequired:true,teacherApproved:false})),policy).complete,false);
 assert.equal(evidenceStatus(events.map(e=>({...e,primaryEvidenceEligible:false})),policy).complete,false);
 const rechecks=events.map(e=>({...e,at:e.at+1000}));assert.equal(evidenceStatus([...events,...rechecks],{...policy,since:1000}).complete,true);
});

test('4I: hulpinhoud en feedback zijn bewaard zonder eerste antwoord te herschrijven',()=>{
 let s=submit(createRecord('plan'),{methode:'Eerste eigen plan'});
 s=markHelp(s,'Controleer de totale stapelhoogte.');
 assert.deepEqual(s.events,[{kind:'hint',text:'Controleer de totale stapelhoogte.',afterAttempt:1}]);
 const next=submit(s,{methode:'Verbeterd plan'});assert.equal(next.attempts[0].helped,false);assert.equal(next.attempts[1].helped,true);assert.equal(next.attempts[0].response.methode,'Eerste eigen plan');
});

test('4I: volle log blijft ongewijzigd en exporteerbaar',()=>{
 let s=createRecord('plan');for(let i=0;i<100;i++)s=submit(s,{methode:'Eigen plan'});
 const before=structuredClone(s);assert.throws(()=>submit(s,{methode:'101'}),/Dossier vol/);assert.deepEqual(s,before);
 let events=createRecord('plan');for(let i=0;i<500;i++)events=markHelp(events,'hulp');assert.throws(()=>markHelp(events,'extra'),/Dossier vol/);assert.equal(events.events.length,500);
 assert.throws(()=>submit(createRecord('plan'),{methode:'x'.repeat(900000)}),/Dossier vol/);
});
