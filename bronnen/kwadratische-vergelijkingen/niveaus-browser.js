() => {
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const click=s=>document.querySelector(s).click();
 const choose=(id,value)=>{const e=document.getElementById(id);e.value=value;e.dispatchEvent(new Event('change'));};
 const open=topic=>{click('[data-topic='+topic+']');click('[data-mode=oefenen]');};
 const score=()=>[progress.total,progress.independent,progress.helped];
 let legacy=0,stepped=0;const counts=new Set();
 const topics={herleiden:'voorkennis',bordjes:'voorkennis',gemeenschappelijk:'factoren',merkwaardig:'voorkennis',factoren:'factoren',kwadraat:'kwadraat',abc:'abc'};
 for(const chosen of ['gevorderd','uitdaging'])for(const [kind,topic] of Object.entries(topics)){
  open(topic);if(topic in exerciseRoutes)click('[data-route=eindantwoord]');choose('niveau',chosen);
  if($('onderwerp').value!==kind)choose('onderwerp',kind);
  for(let j=0;j<10;j++){
   click('#volgende');assert($('opgave').getClientRects().length,'opgave zichtbaar');
   const before=score(),roots=problem.exactRoots;counts.add(roots.length);
   if(j%2===0)click('#hint');
   $('antwoord1').value=roots[0]||'';$('antwoord2').value=roots[1]||'';$('geen-oplossingen').checked=!roots.length;click('#controleer');
   assert($('feedback').textContent.startsWith('✓ Goed!'),chosen+'/'+kind+' '+$('feedback').textContent);
   assert(JSON.stringify(score())===JSON.stringify([before[0]+1,before[1]+Number(j%2!==0),before[2]+Number(j%2===0)]),'legacy score exact één keer');
   click('#controleer');assert(progress.total===before[0]+1,'geen dubbeltelling');legacy++;
   assert(document.documentElement.scrollWidth<=innerWidth,'geen overloop '+kind);
  }
 }
 for(const chosen of ['gevorderd','uitdaging'])for(const topic of ['factoren','kwadraat','abc']){
  open(topic);choose('niveau',chosen);click('[data-route=stappen]');
  const host=document.querySelector('#stappen-route > div:not([hidden])'),get=s=>host.querySelector(s);
  for(let n=0;n<10;n++){
   get('[data-next]').click();const before=score();
   let stages=0;
   while(true){
    for(let h=0;h<4;h++)get('[data-hint]').click();
    const answer=get('[data-help]').textContent.split('Antwoord: ')[1];assert(answer,'hint 4 bevat antwoord');
    const values=answer.split(' ; ');[...host.querySelectorAll('[data-fields] input')].forEach((e,i)=>{e.value=values[i]||'';e.dispatchEvent(new Event('input'));});
    get('button[type=submit]').click();assert(get('[data-feedback]').textContent.startsWith('✓ Goed.'),topic+'/'+chosen+' '+get('[data-feedback]').textContent);
    assert(document.documentElement.scrollWidth<=innerWidth,'geen overloop bij wortels/hints');stages++;
    if(get('[data-advance]').hidden)break;get('[data-advance]').click();assert(stages<8,'reeks eindigt');
   }
   assert(JSON.stringify(score())===JSON.stringify([before[0]+1,before[1],before[2]+1]),'volledige reeks goed met hulp');stepped++;
  }
 }
 open('kwadraat');choose('niveau','gevorderd');click('[data-route=stappen]');
 const originalHost=document.querySelector('#stappen-route > div:not([hidden])');originalHost.querySelector('[data-next]').click();
 const field=originalHost.querySelector('input');field.value='x²';field.dispatchEvent(new Event('input'));originalHost.querySelector('[data-hint]').click();
 const question=originalHost.querySelector('[data-question]').textContent,hint=originalHost.querySelector('[data-help]').textContent,before=score();
 choose('niveau','basis');choose('niveau','uitdaging');open('abc');open('kwadraat');choose('niveau','gevorderd');
 assert(!originalHost.hidden&&field.value==='x²'&&originalHost.querySelector('[data-help]').textContent===hint&&originalHost.querySelector('[data-question]').textContent===question,'niveauwissel bewaart stapinvoer en hints');
 assert(JSON.stringify(score())===JSON.stringify(before),'niveauwissels veranderen geen totalen');
 click('[data-route=eindantwoord]');click('#volgende');$('antwoord1').value='1/2';click('#hint');
 const legacyQuestion=$('opgave').textContent,legacyHint=$('feedback').textContent,legacyTotals=score();
 choose('niveau','basis');choose('niveau','uitdaging');choose('niveau','gevorderd');
 assert($('antwoord1').value==='1/2'&&$('opgave').textContent===legacyQuestion&&$('feedback').textContent===legacyHint,'niveauwissel bewaart eindantwoorden en hint');
 assert(JSON.stringify(score())===JSON.stringify(legacyTotals),'niveauwissel verandert legacy-score niet');
 const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);assert(new Set(ids).size===ids.length,'unieke veld- en statusnamen per niveau');
 assert(counts.has(0)&&counts.has(1)&&counts.has(2),'0/1/2 oplossingen in echte interface');
 return {legacy,stepped,solutionCounts:[...counts].sort(),levelRetention:true};
}
