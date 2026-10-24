() => {
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const click=s=>{document.querySelector(s).click();if(s==='[data-mode=oefenen]'&&currentTopic==='grafiek')document.querySelector('[data-graph-route=basis]').click();if(s==='[data-mode=oefenen]'&&currentTopic==='methode')document.querySelector('[data-method-route=keuze]').click();if(s==='[data-mode=oefenen]'||s==='#naar-oefenen'){const legacy=document.querySelector('[data-route=eindantwoord]');if(!document.getElementById('oefenroutes').hidden)legacy.click();}};
 const open=topic=>{click('[data-topic='+topic+']');click('[data-mode=oefenen]');};
 const variant=kind=>{if($('onderwerp').value!==kind){$('onderwerp').value=kind;$('onderwerp').dispatchEvent(new Event('change'));}};
 const totals=()=>JSON.stringify([progress.total,progress.independent,progress.helped,graphProgress,methodeProgress]);
 const state=()=>JSON.stringify({topic:currentTopic,kind:$('onderwerp').value,question:$('opgave').textContent,problem,hints,flags:[progress.checked,progress.help,progress.done],values:['antwoord1','antwoord2','discriminant-antwoord','aantal-oplossingen'].map(id=>$(id).value),none:$('geen-oplossingen').checked,feedback:$('feedback').textContent,totals:totals()});
 const cases=[['voorkennis','herleiden'],['voorkennis','bordjes'],['voorkennis','merkwaardig'],['factoren','factoren'],['factoren','gemeenschappelijk'],['kwadraat','kwadraat'],['abc','abc'],['gemengd','herleiden'],['discriminant','abc']];
 for(const [topic,kind] of cases){
  open(topic);variant(kind);newProblem();
  if(topic==='discriminant'){$('discriminant-antwoord').value='-7';$('aantal-oplossingen').value='2';}
  else{$('antwoord1').value='1/2';$('antwoord2').value='2√2';}
  click('#hint');click('#hint');const before=state();
  for(const mode of ['uitleg','vrij','oefenen'])click('[data-mode='+mode+']');
  assert(state()===before,topic+'/'+kind+': werkvormen behouden antwoorden, hints en scores');
  if(['voorkennis','factoren'].includes(topic)){
   const other=(topicKinds[topic].find(k=>k!==kind));variant(other);newProblem();
   $('antwoord1').value='-8';click('#hint');const sibling=state();
   variant(kind);assert(state()===before,'originele variant volledig behouden');
   variant(other);assert(state()===sibling,'andere variant volledig behouden');variant(kind);
  }
  for(const other of Object.keys(topicNames)){
   open(other);click('[data-mode=vrij]');click('[data-mode=uitleg]');
   open(topic);assert(state()===before,topic+'/'+kind+': toestand na bezoek aan '+other);
  }
 }
 open('grafiek');const graphSelect=$('grafiek-opgave').querySelector('select'),slider=$('grafiek-opgave').querySelector('input[type=range]');
 slider.value='3';slider.dispatchEvent(new Event('input'));graphSelect.value='1';
 [...$('grafiek-opgave').querySelectorAll('button')].find(b=>b.textContent==='Hint').click();
 const graphState=()=>JSON.stringify([slider.value,graphSelect.value,$('grafiek-opgave').querySelector('[role=status]').textContent,$('grafiek-opgave').querySelector('.parabool').getAttribute('d'),totals()]);
 const graphBefore=graphState();open('abc');click('[data-mode=vrij]');open('grafiek');
 assert(graphState()===graphBefore,'grafiekkeuze, slider, hint en scores behouden');
 open('methode');$('methode-keuze').value='abc-formule';
 const methodState=()=>JSON.stringify([methodeOpgave,$('methode-keuze').value,$('methode-feedback').textContent,methodeKlaar,methodeFout,totals()]);
 const methodBefore=methodState();open('discriminant');click('[data-mode=vrij]');open('methode');
 assert(methodState()===methodBefore,'methodekeuze, opgave en scores behouden');
 // Volgende bestaande controles beginnen met nieuwe vergelijkingsopgaven.
 exerciseCache.clear();open('factoren');newProblem();
 return {exerciseVariants:cases.length,topicRoundTrips:cases.length*Object.keys(topicNames).length,graphRetention:true,methodRetention:true};
}
