import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {generate} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {due,skillState} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {recover,validateSummary} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {oracle} from './oracle-v2.mjs';
const day=86400000,base=1000000;
let serial=0;
function play(p,n,at=base,{ids=['a.mul'],ok=true,hint=false}={}){
 const rows=[];for(let i=0;i<n;i++){
  if(p.session?.status!=='active')p.start({skillIds:ids,seed:++serial*777,sessionId:'g3-'+serial,now:at});
  const q=generate(p.next(at));if(hint)p.hint();rows.push(p.submit(q.questionId,ok?oracle(q):'onjuist',at));
 }return rows;
}
function warm(config){const p=new Practice(undefined,null,config);play(p,41);assert.equal(p.learner.skills['a.mul'].mastered,true);return p;}
function restore(p){const r=recover(JSON.parse(JSON.stringify(p.snapshot())));assert.equal(r.warning,null);return r.practice;}
function finishReview(p,at){for(let i=0;i<60&&due(p.learner.skills['a.mul'],at,p.config);i++)play(p,1,at);assert.equal(p.learner.skills['a.mul'].review.status,'passed');}

test('G3: oude streak twee plus één nieuw antwoord vernieuwt geen herhaling',()=>{
 const p=warm(),s=p.learner.skills['a.mul'];assert.equal(s.streak,2);const at=base+8*day;
 play(p,1,at);assert.equal(s.reviewPassedAt,null);assert.equal(s.review.consecutive,1);assert.equal(due(s,at,p.config),true);
});
test('G3: vóór/op/na interval en per-vaardigheidsinterval zijn exact configureerbaar',()=>{
 for(const days of [1,7,30]){const p=warm({reviewAfterDays:days}),s=p.learner.skills['a.mul'],at=s.masteredAt+days*day;assert.equal(due(s,at-1,p.config),false);assert.equal(due(s,at,p.config),true);assert.equal(due(s,at+1,p.config),true);}
 const p=warm({reviewIntervals:{'a.mul':2}}),s=p.learner.skills['a.mul'];assert.equal(due(s,s.masteredAt+2*day-1,p.config),false);assert.equal(due(s,s.masteredAt+2*day,p.config),true);
 for(const config of [{reviewAfterDays:0},{reviewIntervals:{'a.mul':NaN}},{reviewSuccesses:0},{reviewMinContents:1.5}])assert.throws(()=>new Practice(undefined,null,config));
});
test('G3: nieuwe gevarieerde herhaling sluit af en start volgende interval bij bewijsdatum',()=>{
 const p=warm(),at=base+8*day,first=structuredClone(p.learner.firstMastery);finishReview(p,at);
 const s=p.learner.skills['a.mul'];assert.equal(s.reviewPassedAt,at);assert.ok(s.review.attempts>=3);assert.equal(s.reviewHistory.length,1);assert.ok(s.review.contents.length>=3);assert.ok(s.review.structures.length>=2);
 assert.equal(due(s,at+7*day-1,p.config),false);assert.equal(due(s,at+7*day,p.config),true);assert.deepEqual(p.learner.firstMastery,first);
});
test('G3: gedeeltelijk resultaat, fout en hint blijven bewaard na sessiegrens en herstel',()=>{
 let p=warm(),at=base+8*day;play(p,1,at);const started=p.learner.skills['a.mul'].review.startedAt;
 play(p,1,at,{ok:false});let r=p.learner.skills['a.mul'].review;assert.equal(r.failures,1);assert.equal(r.consecutive,0);assert.equal(r.status,'pending');
 p.abort();p=restore(p);play(p,1,at+day,{hint:true});r=p.learner.skills['a.mul'].review;assert.equal(r.startedAt,started);assert.equal(r.failures,2);assert.equal(r.consecutive,0);assert.equal(r.lastOutcome,'helped');finishReview(p,at+day);assert.equal(p.learner.skills['a.mul'].reviewHistory[0].failures,2);
});
test('G3: verlies, tierverlaging en herwinnen behouden herhaling en historisch eerste feit',()=>{
 let p=warm(),at=base+8*day,first=structuredClone(p.learner.firstMastery);play(p,12,at,{ok:false});
 let s=p.learner.skills['a.mul'];assert.equal(s.mastered,false);assert.equal(s.review.status,'pending');assert.equal(due(s,at,p.config),true);assert.equal(s.review.referenceTier,5);assert.ok(s.tier<5);
 p.abort();p=restore(p);for(let i=0;i<240&&(p.learner.skills['a.mul'].review.status!=='passed'||!p.learner.skills['a.mul'].mastered);i++)play(p,1,at+day);
 s=p.learner.skills['a.mul'];assert.equal(s.mastered,true);assert.equal(s.review.status,'passed');assert.deepEqual(p.learner.firstMastery,first);assert.equal(s.reviewPassedAt,at+day);
});
test('G3: lagere ondersteuning kan geen hogere herhalingscontrole afronden',()=>{
 const p=warm(),at=base+8*day;play(p,1,at);p.abort();
 for(let i=0;i<8;i++){p.start({skillIds:['a.mul'],mode:'support',sessionId:'g3-low-'+(++serial),now:at});const q=p.question();assert.equal(q.tier,4);p.submit(q.questionId,oracle(generate(q)),at);p.abort();delete p.learner.planner.scaffolds['a.mul'];}
 const s=p.learner.skills['a.mul'];assert.equal(s.review.status,'pending');assert.equal(s.review.referenceTier,5);assert.equal(s.review.consecutive,1);assert.equal(s.review.lastOutcome,'below-reference');assert.equal(s.reviewPassedAt,null);
});
test('G3: hogere tier vraagt nieuw bewijs, promotie en controle zijn losgekoppeld',()=>{
 const p=warm(),s=p.learner.skills['a.mul'],at=base+8*day;s.tier=4;s.streak=2;p.next(at);play(p,1,at);
 assert.equal(s.tier,5);assert.equal(s.review.referenceTier,5);assert.equal(s.review.consecutive,0);assert.equal(s.review.status,'pending');
});
test('G3: vóór de controle uitgegeven opgave telt niet als nieuw herhalingsbewijs',()=>{
 const p=warm();p.next(base);const at=base+8*day;play(p,1,at);const s=p.learner.skills['a.mul'];assert.equal(s.review.attempts,0);assert.equal(s.reviewPassedAt,null);play(p,1,at);assert.equal(s.review.attempts,1);
});
test('G3: één vrijwel identiek feit blijft onvoldoende herhalingsbewijs',()=>{
 const p=warm(),at=base+8*day;
 for(let i=0;i<15;i++){if(p.session?.status!=='active')p.start({skillIds:['a.mul'],sessionId:'g3-identical-'+(++serial),now:at});p.next(at);p.session.pending.seed=42;p.internal=null;const q=generate(p.session.pending);p.submit(q.questionId,oracle(q),at);}
 assert.equal(p.learner.skills['a.mul'].review.status,'pending');assert.equal(p.learner.skills['a.mul'].reviewPassedAt,null);
});
test('G3: gemengde reeksen, afbreken en herstel blijven eerlijk bij mislukte herhaling',()=>{
 let p=warm(),at=base+8*day,rows=[];
 p.abort();for(let i=0;i<30;i++){rows.push(...play(p,1,at,{ids:['a.mul','b.add','c.read'],hint:true}));p.abort();p=restore(p);}
 for(const id of ['a.mul','b.add','c.read'])assert.ok(rows.filter(r=>r.skillId===id).length>=4,id);
 assert.equal(p.learner.skills['a.mul'].review.status,'pending');assert.equal(p.learner.skills['a.mul'].reviewPassedAt,null);
});
test('G3: actieve export-ID volgt inhoud; herhalen, herstel en verbeteringen veranderen haar niet',()=>{
 let p=new Practice();p.start({skillIds:['a.mul'],sessionId:'g3-export',now:base});const zero=p.summary(),q=generate(p.question());p.submit(q.questionId,'onjuist',base);const one=p.summary();
 assert.notEqual(zero.eventId,one.eventId);assert.notDeepEqual(zero,one);assert.deepEqual(p.summary(),one);p=restore(p);assert.deepEqual(p.summary(),one);
 p.retry(q,oracle(q),base,'retry-id');assert.deepEqual(p.summary(),one);assert.equal(p.session.improvements.length,1);assert.equal(p.session.results[0].correct,false);
 p.retry(q,'onjuist',base+1,'retry-id');assert.equal(p.session.improvements.length,1);assert.equal(p.session.improvements[0].result.correct,true);
 p=restore(p);assert.equal(p.session.improvements.length,1);assert.deepEqual(p.summary(),one);
});
test('G3: definitieve resultaat-ID verschilt van voltooiingsmarker en blijft stabiel',()=>{
 const p=new Practice();play(p,10);const s=p.summary();assert.equal(s.completedTen,true);assert.notEqual(s.eventId,s.events.find(e=>e.type==='session.completed').eventId);assert.deepEqual(restore(p).summary(),s);assert.deepEqual(validateResult(s),s);
 const row=p.session.results[0];p.retry(row,oracle(generate(row)),base);assert.deepEqual(p.summary(),s);assert.equal(p.session.improvements.length,1);
});
test('G3: dubbele indiening na herladen verandert bewijs of gebeurtenissen niet',()=>{
 let p=warm(),at=base+8*day,q=generate(p.next(at));p.submit(q.questionId,oracle(q),at);p=restore(p);const before=p.snapshot(),row=p.submit(q.questionId,'onjuist',at+1);assert.equal(row.correct,true);assert.deepEqual(p.snapshot(),before);
});
test('G3: ID-hergebruik, ongeldige parameters en vreemde verbeterpogingen worden afgewezen',()=>{
 const p=new Practice();p.start({skillIds:['a.mul'],sessionId:'g3-unique',now:base});const q=generate(p.question());p.submit(q.questionId,oracle(q),base);p.abort();
 assert.throws(()=>p.start({skillIds:['a.mul'],sessionId:'g3-unique'}));assert.throws(()=>p.start({skillIds:['a.mul'],sessionId:'x'.repeat(81)}));assert.throws(()=>p.start({skillIds:['a.mul'],now:NaN}));assert.throws(()=>p.next(NaN));assert.throws(()=>p.retry({...q,questionId:'vreemd'},'1'));
 const snap=p.snapshot();delete snap.learner.sessionIds;const r=recover(snap).practice;assert.throws(()=>r.start({skillIds:['a.mul'],sessionId:'g3-unique'}));
});
test('G3: beschadigde sessie verwijdert geen geldige historie of eerste feiten',()=>{
 const p=warm(),snap=p.snapshot(),ledger=structuredClone(snap.learner.firstMastery),history=structuredClone(snap.learner.skills['a.mul'].history);snap.session.pending={questionId:'fout'};
 const r=recover(snap);assert.ok(r.warning);assert.equal(r.practice.session,null);assert.deepEqual(r.practice.learner.firstMastery,ledger);assert.deepEqual(r.practice.learner.skills['a.mul'].history,history);
});
test('G3: ongeldige vaardigheid/planner/review wordt afzonderlijk geïsoleerd',()=>{
 const snap=warm().snapshot(),ledger=structuredClone(snap.learner.firstMastery);snap.learner.skills['b.add']={tier:99};snap.learner.skills['a.mul'].review={status:'pending'};snap.learner.planner.routes=null;
 const r=recover(snap);assert.ok(r.warning);assert.equal(r.practice.learner.skills['b.add'],undefined);assert.equal(r.practice.learner.skills['a.mul'].review,undefined);assert.deepEqual(r.practice.learner.firstMastery,ledger);assert.equal(r.practice.learner.skills['a.mul'].mastered,true);
});
test('G3: herstel benut aanwezige eerste gebeurtenis en verzint ontbrekend historisch feit niet',()=>{
 const p=warm(),snap=p.snapshot(),key='a.mul',event=structuredClone(snap.learner.firstMastery[key]);snap.learner.firstMastery={};snap.session.events=[event];
 assert.deepEqual(recover(snap).practice.learner.firstMastery[key],event);
 snap.session.events=[];snap.session.results.forEach(r=>{r.adaptation.firstMastery=null;});const r=recover(snap);assert.ok(r.warning);assert.equal(r.practice.learner.skills[key].firstMasteryUnknown,true);play(r.practice,40);assert.deepEqual(r.practice.learner.firstMastery,{});
});
test('G3: bestaande G1/G2-sessies en definitieve oude IDs blijven bruikbaar',()=>{
 const fixture=JSON.parse(fs.readFileSync(new URL('./fixtures/v1-compat.json',import.meta.url)));
 for(const snap of fixture.snapshots){const r=recover(snap);assert.equal(r.warning,null);assert.equal(r.practice.question().generatorVersion,'1.0.0');assert.deepEqual(recover(r.practice.snapshot()).practice.summary(),r.practice.summary());}
 const p=new Practice();play(p,10);delete p.session.identityVersion;const old=p.summary();assert.equal(old.eventId,p.session.sessionId+':completed');assert.deepEqual(recover(p.snapshot()).practice.summary(),old);
});
test('G3: contract 1.0, afgebroken reeksen en semantische tegenvoorbeelden',()=>{
 const p=new Practice();play(p,4);const active=p.summary();assert.equal(validateSummary(active),active);assert.throws(()=>validateResult(active));const stopped=p.abort();assert.equal(validateResult(stopped),stopped);assert.equal(stopped.completedTen,false);
 const complete=new Practice();play(complete,10);const good=complete.summary();validateSummary(good);validateResult(good);
 const changes=[s=>s.results.pop(),s=>s.completedTen=false,s=>s.allTenCorrect=false,s=>s.results[1].questionId=s.results[0].questionId,s=>s.results[1].eventId=s.results[0].eventId,s=>s.results[0].tier=6,s=>s.results[0].difficultyRelation='later'];
 for(const change of changes){const bad=structuredClone(good);change(bad);assert.throws(()=>validateSummary(bad));assert.throws(()=>validateResult(bad));}
});

test('G3: verschillende controle-eisen en meerdere herhalingscycli blijven gescheiden',()=>{
 const p=warm({reviewSuccesses:5,reviewMinContents:4}),at=base+8*day,first=structuredClone(p.learner.firstMastery);
 play(p,3,at);assert.equal(p.learner.skills['a.mul'].review.status,'pending');finishReview(p,at);const previous=p.learner.skills['a.mul'].review.id;
 finishReview(p,at+8*day);const s=p.learner.skills['a.mul'];assert.notEqual(s.review.id,previous);assert.equal(s.reviewHistory.length,2);assert.deepEqual(p.learner.firstMastery,first);
});
test('G3: ongeldige versies en tegenstrijdige feiten beschadigen de bestaande ledger niet',()=>{
 const p=warm(),snap=p.snapshot(),ledger=structuredClone(snap.learner.firstMastery);snap.session.pending={...p.next().data,generatorVersion:'99.0.0',questionId:snap.session.sessionId+':q2'};
 let r=recover(snap);assert.ok(r.warning);assert.deepEqual(r.practice.learner.firstMastery,ledger);
 const bad=p.snapshot();bad.session.events=[{skillId:'a.mul',eventId:'ander-feit',at:base}];r=recover(bad);assert.ok(r.warning);assert.equal(r.practice.session,null);assert.deepEqual(r.practice.learner.firstMastery,ledger);
});

test('G3: onbekende en geërfde skillnamen worden niet als geldige vaardigheid behandeld',()=>{
 for(const id of ['onbekend','constructor','__proto__','toString']){const p=new Practice();assert.throws(()=>p.start({skillIds:[id]}));assert.throws(()=>skillState(p.learner,id));}
 const p=warm(),snap=p.snapshot();snap.learner.skills.constructor=structuredClone(snap.learner.skills['a.mul']);const r=recover(snap);assert.ok(r.warning);assert.equal(Object.hasOwn(r.practice.learner.skills,'constructor'),false);assert.deepEqual(r.practice.learner.firstMastery,p.learner.firstMastery);
});

test('G3: geldige oude hulproutes migreren; defecte oude routes wissen geen historie',()=>{
 const old={schema:1,learner:{schema:1,skills:{},firstMastery:{},supportRoute:{original:'b.add',prerequisite:'b.equivalent',correct:1}},session:null};
 let r=recover(old);assert.equal(r.warning,null);r.practice.start({skillIds:['b.add']});assert.equal(r.practice.question().skillId,'b.equivalent');
 const snap=warm().snapshot(),ledger=structuredClone(snap.learner.firstMastery);snap.learner.supportRoute={original:'a.mul',prerequisite:'onbekend'};snap.session.support={original:'onbekend'};r=recover(snap);assert.ok(r.warning);assert.deepEqual(r.practice.learner.firstMastery,ledger);assert.equal(r.practice.session.sessionId,snap.session.sessionId);
});
