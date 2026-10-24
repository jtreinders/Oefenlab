() => {
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)},click=s=>document.querySelector(s).click();
 const choose=(id,value)=>{const e=document.getElementById(id);e.value=value;e.dispatchEvent(new Event('change'));};
 const open=t=>{click('[data-topic='+t+']');click('[data-mode=oefenen]');};
 const controls=h=>[...h.querySelectorAll('[data-fields] input,[data-fields] select,[data-fields] textarea')];
 const fill=(h,values)=>controls(h).forEach((e,i)=>{e.value=values[i]??'';e.dispatchEvent(new Event('input'));});
 const check=h=>h.querySelector('button[type=submit]').click();
 const good=h=>assert(h.querySelector('[data-feedback]').textContent.startsWith('✓ Goed.'),h.querySelector('[data-title]').textContent+': '+h.querySelector('[data-feedback]').textContent);
 const snapshot=h=>JSON.stringify([controls(h).map(e=>e.value),h.querySelector('[data-feedback]').textContent,h.querySelector('[data-help]').textContent,h.querySelector('[data-position]').textContent]);
 const original=KwadratischeToepassen;let capturedContext,capturedMethod,contexts=0,methods=0,rounding=0,inefficient=false;
 window.KwadratischeToepassen={...original,context(...args){capturedContext=original.context(...args);return capturedContext;},method(...args){capturedMethod=original.method(...args);return capturedMethod;}};
 try{
  for(const level of ['basis','gevorderd','uitdaging']){
   open('methode');choose('niveau',level);click('[data-method-route=toepassen]');
   const h=document.querySelector('#methode-toepassen > div:not([hidden])');
   for(let n=0;n<12;n++){
    h.querySelector('[data-next]').click();const task=capturedMethod,before=[methodeProgress.total,methodeProgress.independent,methodeProgress.helped];
    const valid=KwadratischeMethodekeuze.METHODS.filter(m=>KwadratischeMethodekeuze.assess(task,m).valid),chosen=valid[n%valid.length];
    const selected=[chosen,original.validReasons(chosen,task)[0],'Ik heb de vorm en de tekens bekeken.'];let assisted=false;
    if(n%4===0){h.querySelector('[data-hint]').click();assisted=true;}
    if(n===0){fill(h,[chosen,chosen==='abc-formule'?'afsplitsen':'algemeen','']);check(h);assert(h.querySelector('[data-feedback]').textContent.startsWith('✗'),'onderbouwing wordt gecontroleerd');assisted=true;}
    for(let i=0;i<3;i++){
     fill(h,i===0?selected:task.stages[i].answers);check(h);good(h);
     if(i===0){const feedback=h.querySelector('[data-feedback]').textContent;assert(feedback.includes('Andere correcte mogelijkheden'),'alternatieven worden uitgelegd');if(!KwadratischeMethodekeuze.assess(task,chosen).efficient){assert(feedback.includes('omslachtig'),'omslachtig blijft geldig');inefficient=true;}}
     if(i===1){const saved=snapshot(h);click('[data-mode=uitleg]');click('[data-mode=vrij]');click('[data-mode=oefenen]');click('[data-method-route=keuze]');click('[data-method-route=toepassen]');assert(snapshot(h)===saved,'methode-invoer en feedback behouden');}
     assert(document.documentElement.scrollWidth<=innerWidth,'methodetoepassing past');if(i<2)h.querySelector('[data-advance]').click();
    }
    assert(JSON.stringify([methodeProgress.total,methodeProgress.independent,methodeProgress.helped])===JSON.stringify([before[0]+1,before[1]+Number(!assisted),before[2]+Number(assisted)]),'methode pas na oplossen eenmaal scoren');
    check(h);assert(methodeProgress.total===before[0]+1,'methode niet dubbel');methods++;
   }
  }
  for(const level of ['basis','gevorderd','uitdaging'])for(const type of ['oppervlakte','beweging','opbrengst']){
   open('context');choose('niveau',level);choose('context-type',type);
   const h=document.querySelector('#context-hosts > div:not([hidden])');
   for(let n=0;n<8;n++){
    h.querySelector('[data-next]').click();const task=capturedContext,before=[progress.total,progress.independent,progress.helped];let assisted=false;
    assert(h.querySelector('[data-story]').textContent===task.story,'context leesbaar');
    assert(!h.querySelector('[data-question]').textContent,'geen modelantwoord vóór het opstellen');
    for(let i=0;i<4;i++){
     if(n===0&&i===0){fill(h,['x=1']);check(h);assert(h.querySelector('[data-feedback]').textContent.startsWith('✗'),'fout model afgekeurd');assisted=true;}
     if(n===1&&i===3){const wrong=[...task.stages[i].answers];wrong[2]='m²';fill(h,wrong);check(h);assert(h.querySelector('[data-feedback]').textContent.startsWith('✗'),'foute eenheid afgekeurd');assisted=true;}
     if(n===3&&i===2&&task.validRoots.length<task.roots.length){fill(h,[task.roots[0],task.roots[1]||'','alle']);check(h);assert(h.querySelector('[data-feedback]').textContent.startsWith('✗'),'ongeldige contextoplossing afgekeurd');assisted=true;}
     if(n===4&&i===3&&task.mode==='afgerond'&&task.validRoots.length){const wrong=[...task.stages[i].answers];wrong[0]=String(original.rounded(task.validRoots[0],task.decimals)+10**(-task.decimals));fill(h,wrong);check(h);assert(h.querySelector('[data-feedback]').textContent.startsWith('✗'),'onjuiste afronding afgekeurd');assisted=true;}
     if(n===2&&i===0){h.querySelector('[data-hint]').click();assisted=true;}
     fill(h,task.stages[i].answers);
     if(i===2){const saved=snapshot(h);click('[data-mode=uitleg]');click('[data-mode=vrij]');open('factoren');open('context');assert(snapshot(h)===saved,'contextinvoer bij onderwerp-/tabwissel behouden');}
     check(h);good(h);assert(document.documentElement.scrollWidth<=innerWidth,'context past');if(i<3)h.querySelector('[data-advance]').click();
    }
    assert(JSON.stringify([progress.total,progress.independent,progress.helped])===JSON.stringify([before[0]+1,before[1]+Number(!assisted),before[2]+Number(assisted)]),'context score per hele opgave');
    const conclusion=h.querySelector('[data-conclusion]').textContent;assert(task.validRoots.length?conclusion.includes(task.unit):conclusion.includes('niet bereikt'),'antwoordzin met eenheid of onbereikbaarheid');contexts++;
   }
  }
  open('context');choose('niveau','uitdaging');choose('context-type','oppervlakte');
  const retained=document.querySelector('#context-hosts > div:not([hidden])');retained.querySelector('[data-next]').click();fill(retained,['x(x+1)=2']);retained.querySelector('[data-hint]').click();const saved=snapshot(retained);
  choose('context-type','beweging');choose('niveau','basis');choose('niveau','uitdaging');choose('context-type','oppervlakte');assert(snapshot(retained)===saved,'contexttype en niveau behouden toestand');
  for(const level of ['basis','gevorderd','uitdaging']){
   open('gemengd');choose('niveau',level);
   for(const mode of ['1','2','exact']){
    choose('antwoordvorm',mode);for(let n=0;n<14;n++){
     click('#volgende');const before=progress.total,expected=problem.exactRoots;
     assert(!/abc-formule|afsplitsen|ontbinden|worteltrekken/i.test($('instructie').textContent),'geen methode vooraf');
     if(mode!=='exact')assert($('instructie').textContent.includes(mode+' decimalen'),'nauwkeurigheid expliciet');
     const answers=mode==='exact'?expected:expected.map(r=>original.rounded(r,Number(mode)).toFixed(Number(mode)).replace('.',n%2?',':'.'));
     $('antwoord1').value=answers[0]||'';$('antwoord2').value=answers[1]||'';$('geen-oplossingen').checked=!answers.length;click('#controleer');
     assert($('feedback').textContent.startsWith('✓ Goed!'),'afgeronde/exacte gemengde invoer '+$('feedback').textContent);assert(progress.total===before+1,'gemengd scoort eenmaal');rounding++;
    }
   }
  }
  const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);assert(new Set(ids).size===ids.length,'unieke labels en statusvelden');
  assert(inefficient,'langere maar geldige aanpak getest');
 }finally{window.KwadratischeToepassen=original;}
 return {contexts,methods,mixedAnswers:rounding,inefficientAccepted:inefficient,retention:true};
}
