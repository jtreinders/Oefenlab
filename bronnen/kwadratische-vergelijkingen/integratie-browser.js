/* Draait in Chromium via browser.py; bediening loopt via dezelfde DOM-events. */
() => {
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 let seed=147,calls=0;
 Math.random=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);
 const original=KwadratischeExact;
 window.KwadratischeExact={...original,checkQuadraticAnswers(...args){calls++;assert(args[2]==='exact','exacte modus');return original.checkQuadraticAnswers(...args);}};
 Quadratic.check=()=>{throw Error('Oude numerieke controle aangeroepen');};
 const click=id=>document.getElementById(id).click();
 const answer=values=>{['antwoord1','antwoord2'].forEach((id,i)=>$(id).value=values[i]??'');click('controleer');};
 const fresh=()=>{newProblem();};
 const counts=()=>[progress.total,progress.independent,progress.helped];
 const expect=(expected,label)=>assert(JSON.stringify(counts())===JSON.stringify(expected),label+' '+counts());
 let n=0;
 for(const kind of ['herleiden','bordjes','gemeenschappelijk','merkwaardig','factoren','kwadraat','abc']){
  $('onderwerp').value=kind;
  for(let i=0;i<1000;i++){
   fresh();const before=calls;
   answer(problem.roots.map(r=>String(r)+'/1').reverse());n++;
   assert(calls===before+1,'Controleer gebruikt parser');
   assert($('feedback').textContent.startsWith('✓ Goed!'),kind+' '+problem.question);
   expect([n,n,0],'zelfstandig per opgave');click('controleer');expect([n,n,0],'niet dubbel tellen');
  }
 }
 // Vaste extra opgaven testen antwoordvormen die de huidige generatoren niet maken.
 for(const [a,b,c,answers] of [[2,1,-1,['1/2','-1']],[4,4,1,['-1/2']],[1,0,-2,['2√2/2','-sqrt(8)/2']],[1,-1,-1,['(1+√5)/2','(1-√5)/2']]]){
  fresh();problem={...problem,a,b,c};answer(answers);n++;expect([n,n,0],'exacte fixtures');
 }
 fresh();let total=n,independent=n,helped=0;
 answer([]);expect([total,independent,helped],'leeg telt niet');
 click('hint');assert(progress.help,'hint geldt als hulp');
 answer(problem.roots.map(String));total++;helped++;expect([total,independent,helped],'na hint');
 click('hint');click('opnieuw');answer(problem.roots.map(String));expect([total,independent,helped],'afgerond niet dubbel tellen');
 fresh();answer(['999','998']);total++;expect([total,independent,helped],'fout beoordeeld');
 click('opnieuw');assert(!$('antwoord1').value&&!$('antwoord2').value,'Opnieuw wist invoer');
 assert(progress.help&&progress.checked,'Opnieuw bewaart hulphistorie');answer(problem.roots.map(String));helped++;expect([total,independent,helped],'herstel na fout');
 fresh();click('opnieuw');answer(problem.roots.map(String));total++;helped++;expect([total,independent,helped],'Opnieuw voor eerste controle');
 for(const invalid of ['1/0','(1+2','±sqrt(2)','1,5','1.5','x=2','sqrt(1/2)','1/sqrt(2)','<script>']){
  fresh();answer([invalid]);expect([total,independent,helped],'ongeldige invoer');
  assert($('feedback').textContent.startsWith('! Controleer je invoer.'),'gerichte invoerfeedback');
  assert($('antwoord1').getAttribute('aria-invalid')==='true'&&document.activeElement===$('antwoord1'),'fout gemarkeerd en focus');
  click('opnieuw');assert(!$('antwoord1').hasAttribute('aria-invalid'),'foutmarkering gewist');
  answer(problem.roots.map(String));total++;helped++;expect([total,independent,helped],'goed na invoerfout telt met hulp');
 }
 fresh();assert(!progress.help&&!progress.checked&&!progress.done,'Volgende reset opgavestatus');
 expect([total,independent,helped],'Volgende bewaart totalen');
 window.KwadratischeExact=original;
 return {generated:7000,parserCalls:calls,score:counts(),seed:147};
}
