() => {
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const click=s=>document.querySelector(s).click();
 const counts=()=>[progress.total,progress.independent,progress.helped];
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const fixtures={
  factoren:{a:1,b:1,c:-6,answers:[['(6+2x)/2','x-2'],['2x+6=0','x=2'],['-3','4/2']],wrong:[['x+2','x-3'],['x=2','x=2'],['3','-2']]},
  kwadraat:{a:1,b:3,c:2,answers:[['-2=x*x+3x'],['6/4'],['3/2+x','1/4'],['x+3/2=1/2','x+3/2=-1/2'],['-2','-1']],wrong:[['x²+3x=2'],['3'],['x+3/2','-2'],['x+3/2=1/2','x+3/2=1/2'],['2','1']]},
  abc:{a:-2,b:6,c:-4,answers:[['-4/2','2*3','-2²'],['6²-4*(-2)*(-4)'],['-3*2','2²','2*(-2)'],['1','2']],wrong:[['2','6','4'],['-4'],['-6','4','-2'],['-1','-2']]}
 };
 const original=Quadratic.generate;let stagesChecked=0;
 try{
  for(const [kind,fixture] of Object.entries(fixtures)){
   Quadratic.generate=()=>({...fixture,kind,question:'Test',steps:['Test'],feedback:'Test',roots:kind==='factoren'?[-3,2]:kind==='kwadraat'?[-2,-1]:[1,2]});
   click('[data-topic='+kind+']');click('[data-mode=oefenen]');
   assert(document.querySelector('[data-route=stappen]').getAttribute('aria-pressed')==='true','tussenstappen standaard voor '+kind);
   const host=document.querySelector('[data-step-topic='+kind+']'),find=s=>host.querySelector(s),inputs=()=>[...host.querySelectorAll('[data-fields] input')];
   const fill=values=>inputs().forEach((el,i)=>{el.value=values[i]??'';el.dispatchEvent(new Event('input'));});
   const check=()=>find('button[type=submit]').click();
   const snapshot=()=>[inputs().map(e=>e.value),find('[data-position]').textContent,find('[data-feedback]').textContent,find('[data-help]').textContent,find('[data-review]').textContent,counts()];
   const travel=()=>{
    const before=snapshot();click('[data-mode=uitleg]');click('[data-mode=vrij]');click('[data-mode=oefenen]');
    assert(same(snapshot(),before),'werkvorm behoudt staptoestand');
    click('[data-route=eindantwoord]');click('[data-route=stappen]');assert(same(snapshot(),before),'aanpak behoudt staptoestand');
    click('[data-topic=grafiek]');click('[data-mode=vrij]');click('[data-topic='+kind+']');click('[data-mode=oefenen]');
    assert(same(snapshot(),before),'onderwerp behoudt staptoestand');
   };
   for(const assisted of [false,true]){
    find('[data-next]').click();const before=counts();
    // Ongeldige invoer telt niet als beoordeling of als hulp.
    fill(['(']);check();assert(same(counts(),before),'ongeldige invoer telt niet');assert(find('[aria-invalid=true]'),'invoerfout gemarkeerd');
    for(let i=0;i<fixture.answers.length;i++){
     fill(fixture.answers[i]);travel();
     if(assisted){
      fill(fixture.wrong[i]);check();assert(find('[data-feedback]').textContent.includes('✗'),'foutieve tussenstap afgekeurd: '+kind+'/'+i);
      assert(find('[data-position]').textContent.startsWith('Stap '+(i+1)+' '),'fout slaat geen stap over');
      if(i===0){
       const hints=[];for(let level=1;level<=4;level++){find('[data-hint]').click();hints.push(find('[data-help]').textContent);assert(hints.at(-1).startsWith('Hint '+level+' van 4:'),'oplopende hint');}
       assert(new Set(hints).size===4&&hints[3].includes('Antwoord:'),'vier verschillende hints, antwoord als laatste');
      }
      travel();fill(fixture.answers[i]);
     }
     check();assert(find('[data-feedback]').textContent.startsWith('✓ Goed.'),'correcte equivalente tussenstap: '+kind+'/'+i);
     assert(document.documentElement.scrollWidth<=innerWidth,'geen overloop bij tussenstap '+kind+'/'+i);
     const final=i===fixture.answers.length-1;
     assert(same(counts(),[before[0]+1,before[1]+Number(final&&!assisted),before[2]+Number(final&&assisted)]),'een score per hele reeks');
     check();assert(same(counts(),[before[0]+1,before[1]+Number(final&&!assisted),before[2]+Number(final&&assisted)]),'herhaalde controle telt niet dubbel');
     stagesChecked++;
     if(!final)find('[data-advance]').click();
    }
    const completed=counts();travel();find('[data-restart]').click();
    for(let i=0;i<fixture.answers.length;i++){fill(fixture.answers[i]);check();if(i<fixture.answers.length-1)find('[data-advance]').click();}
    assert(same(counts(),completed),'opnieuw na afronding scoort niet dubbel');
   }
  }
 }finally{Quadratic.generate=original;}
 return {kinds:3,checkedStages:stagesChecked,retention:true,hints:4,scorePerProblem:true};
}
