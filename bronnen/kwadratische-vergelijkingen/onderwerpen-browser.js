() => {
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const click=s=>{document.querySelector(s).click();if(s==='[data-mode=oefenen]'&&currentTopic==='grafiek')document.querySelector('[data-graph-route=basis]').click();if(s==='[data-mode=oefenen]'&&currentTopic==='methode')document.querySelector('[data-method-route=keuze]').click();if(s==='[data-mode=oefenen]'||s==='#naar-oefenen'){const legacy=document.querySelector('[data-route=eindantwoord]');if(!document.getElementById('oefenroutes').hidden)legacy.click();}};
 const topics=[...document.querySelectorAll('[data-topic]')];
 assert(topics.length===9,'negen gevulde onderwerpen');
 for(const button of topics){
  button.click();assert(!$('uitleg').hidden,'onderwerp opent uitleg');
  assert($('onderwerp-uitleg').querySelectorAll('article').length>=2,'twee uitgewerkte voorbeelden per onderwerp');
  assert($('onderwerp-uitleg').querySelectorAll('ol li').length>=6,'genummerde tussenstappen');
  click('#naar-oefenen');
  const panel=button.dataset.topic==='grafiek'?'grafiek-oefenen':button.dataset.topic==='methode'?'methode-oefenen':button.dataset.topic==='context'?'context-oefenen':'oefenen';
  assert(!$(panel).hidden,'direct passende oefening');
  assert(panel!=='oefenen'||$('opgave').textContent,'opgave gevuld');
  click('[data-mode=vrij]');assert(!$('vrij').hidden,'gezamenlijk vrij proberen');
 }
 click('[data-topic=factoren]');click('[data-mode=oefenen]');
 $('antwoord1').value='1/2';$('antwoord2').value='-3';click('#hint');
 const question=problem.question,hint=$('feedback').innerHTML,totals=[progress.total,progress.independent,progress.helped];
 click('[data-topic=kwadraat]');click('[data-mode=oefenen]');$('antwoord1').value='2√2';
 click('[data-topic=factoren]');click('[data-mode=oefenen]');
 assert(problem.question===question&&$('antwoord1').value==='1/2'&&$('antwoord2').value==='-3','antwoorden en opgave per onderwerp');
 assert($('feedback').innerHTML===hint&&hints===1&&progress.help,'hint en hulphistorie blijven');
 assert(JSON.stringify(totals)===JSON.stringify([progress.total,progress.independent,progress.helped]),'wisselen verandert totalen niet');
 click('[data-topic=kwadraat]');click('[data-mode=oefenen]');assert($('antwoord1').value==='2√2','tweede onderwerp behoudt invoer');
 click('[data-topic=factoren]');click('[data-mode=oefenen]');newProblem();
 problem.roots.forEach((r,i)=>$('antwoord'+(i+1)).value=String(r));click('#controleer');
 const completed=progress.independent;
 click('[data-topic=kwadraat]');click('[data-topic=factoren]');click('[data-mode=oefenen]');click('#controleer');
 assert(progress.done&&progress.independent===completed,'afgeronde opgave blijft afgerond na onderwerpwissel');
 $('antwoord1').value='(';click('#controleer');
 click('[data-topic=abc]');click('[data-topic=factoren]');click('[data-mode=oefenen]');
 assert($('antwoord1').getAttribute('aria-invalid')==='true','invoermarkering behouden');
 $('antwoord1').value='';$('antwoord2').value='';$('geen-oplossingen').checked=true;
 click('[data-topic=abc]');click('[data-topic=factoren]');click('[data-mode=oefenen]');assert($('geen-oplossingen').checked,'nuloplossingenkeuze behouden');

 click('[data-topic=voorkennis]');click('[data-mode=oefenen]');
 $('onderwerp').value='herleiden';$('onderwerp').dispatchEvent(new Event('change'));$('antwoord1').value='7';
 $('onderwerp').value='bordjes';$('onderwerp').dispatchEvent(new Event('change'));$('antwoord1').value='8';
 $('onderwerp').value='herleiden';$('onderwerp').dispatchEvent(new Event('change'));assert($('antwoord1').value==='7','varianten behouden invoer');
 click('[data-topic=discriminant]');click('[data-mode=oefenen]');
 for(const [a,b,c] of [[1,0,1],[1,-6,9],[-2,3,4]]){
  problem={...problem,a,b,c};reset();const D=b*b-4*a*c;
  $('discriminant-antwoord').value=String(D);$('aantal-oplossingen').value=String(D<0?0:D===0?1:2);
  const before=progress.independent;click('#controleer');click('#controleer');assert(progress.independent===before+1,'D en aantal, eenmaal scoren');
 }
 click('#volgende');const before=progress.total;$('discriminant-antwoord').value='?';click('#controleer');assert(progress.total===before,'ongeldige D telt niet');
 click('#hint');const D=problem.b**2-4*problem.a*problem.c;
 $('discriminant-antwoord').value=String(D);$('aantal-oplossingen').value=String(D<0?0:D===0?1:2);
 const helped=progress.helped;click('#controleer');assert(progress.helped===helped+1,'D na hint met hulp');
 // Wis uitsluitend testinvoer; nieuwe opgaven hebben een eigen scorehistorie.
 for(const t of topics){t.click();if(!['grafiek','methode'].includes(t.dataset.topic))newProblem();}
 click('[data-topic=factoren]');newProblem();
 return {topics:topics.length,discriminantCases:3,answerRetention:true};
}
