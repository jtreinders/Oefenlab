() => {
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)},click=s=>document.querySelector(s).click();
 const input=(id,value)=>{const e=document.getElementById(id);e.value=String(value);e.dispatchEvent(new Event('input'));};
 const select=(id,value)=>{const e=document.getElementById(id);e.value=value;e.dispatchEvent(new Event('change'));};
 const open=t=>{click('[data-topic='+t+']');click('[data-mode=oefenen]');};
 const formula=text=>{$('functie').value=text;$('functie-form').requestSubmit();};
 const reveal=n=>{select('verkenner-voorspelling',String(n));click('#grafiek-onthul');};
 const total=graphProgress.total,score=()=>JSON.stringify([progress.total,progress.independent,progress.helped,graphProgress,methodeProgress]);
 click('[data-mode=vrij]');formula('y=2x²-4x-6');
 assert(['2','-4','-6'].every((v,i)=>$(['a','b','c'][i]).value===v),'formule synchroniseert a b c');
 assert(!$('grafiek').querySelector('.snijpunt')&&!$('grafiek').querySelector('.nulpunt'),'geen onthulde punten voor voorspelling');
 click('#grafiek-onthul');assert($('verkenner-status').textContent.includes('Kies eerst'),'voorspelling vereist');
 reveal(2);assert($('grafiek').querySelectorAll('.nulpunt').length===2&&$('grafiek').querySelectorAll('.snijpunt').length===2,'nulpunten en snijpunten');
 assert($('grafiek-info').textContent.includes('D₀ = 64'),'discriminant nulpunten');
 input('k',-8);assert(!$('grafiek').querySelector('.snijpunt'),'parameterwijziging verbergt punten opnieuw');reveal(1);
 assert($('grafiek').querySelectorAll('.snijpunt').length===1&&$('grafiek-info').textContent.includes('Dₖ = b² − 4a(c − k) = 0'),'raaklijn en eigen discriminant');
 input('k',-9);reveal(0);assert(!$('grafiek').querySelector('.snijpunt'),'geen snijpunten onder minimum');
 for(const a of [-1,1])for(const n of [-1,0,1]){
  formula('y='+a+'(x-2)²+3');input('k',3+a*n);reveal(n<0?0:n===0?1:2);
  assert($('grafiek').querySelectorAll('.snijpunt').length===(n<0?0:n===0?1:2),'beide richtingen en alle snijpuntaantallen');
 }
 formula('y=0.1x²+0.6x+0.9');input('k',0);reveal(1);assert($('grafiek-info').textContent.includes('Eén nulpunt'),'exact decimaal raakpunt');
 formula('y=0.000001x²-1');
 let state=verkenner.getState();assert(state.view.xmin<-1000&&state.view.xmax>1000,'zeer vlakke grafiek automatisch zichtbaar');
 const width=state.view.xmax-state.view.xmin;click('#grafiek-in');state=verkenner.getState();assert(state.view.xmax-state.view.xmin<width&&!$('grafiek-auto').checked,'zoomen vergrendelt schaal');
 assert($('grafiek-venster').textContent.includes('buiten beeld'),'geen stilzwijgend verdwenen punten');click('#grafiek-pas');
 formula('y=1000000x²-1');state=verkenner.getState();assert(state.view.xmin<-.001&&state.view.xmax>.001,'zeer steil inpassen');
 const saved=JSON.stringify(state);for(const invalid of ['y=x^3','y=alert(1)','y=1/x']){formula(invalid);assert($('verkenner-status').textContent.startsWith('!'),'fout formule geeft feedback');assert(JSON.stringify(verkenner.getState())===saved,'ongeldige formule wijzigt geen geldige functie');}
 input('a','1000001');assert($('grafiek').hidden&&$('grafiek-info').textContent.includes('Vul geldige getallen'),'ongeldige coëfficiënt');input('a','1');
 formula('y=x²-1');reveal(2);
 const p1=verkenner.getState().curves[0],originalName=p1.name;click('#grafiek-toevoegen');input('a',-1);
 assert(verkenner.getState().curves.length===2&&verkenner.getState().curves[0].a[0]===1,'extra parabool bewaart bestaande functie');
 while(verkenner.getState().curves.length<6)click('#grafiek-toevoegen');click('#grafiek-toevoegen');assert(verkenner.getState().curves.length===6&&$('verkenner-status').textContent.includes('maximaal zes'),'begrensde vergelijkingsruimte');
 assert(new Set(verkenner.getState().curves.map(c=>c.dash)).size===6,'ook lijnpatronen in legenda');
 const remove=[...$('grafiek-legenda').querySelectorAll('button')].find(b=>b.textContent==='Verwijder P2');remove.click();assert(verkenner.getState().curves.length===5,'afzonderlijke grafiek verwijderen');
 const focus=[...$('grafiek-legenda').querySelectorAll('button')].find(b=>b.textContent==='Pas '+originalName+' in');focus.click();assert(!$('grafiek-auto').checked,'gekozen functie inpassen');
 const preserve=JSON.stringify(verkenner.getState()),preserveScore=score();click('[data-mode=uitleg]');open('context');click('[data-mode=vrij]');
 assert(JSON.stringify(verkenner.getState())===preserve&&score()===preserveScore,'vrije invoer, venster en grafieken bij wisselen behouden');
 while(verkenner.getState().curves.length){const c=verkenner.getState().curves[0];[...$('grafiek-legenda').querySelectorAll('button')].find(b=>b.textContent==='Verwijder '+c.name).click();}
 assert($('grafiek-info').textContent.includes('geen functies'),'ook laatste grafiek verwijderen');click('#grafiek-toevoegen');
 formula('y=0x²+2x+1');input('k',0);reveal(1);assert($('grafiek-info').textContent.includes('rechte lijn'),'lineair randgeval behouden');
 formula('y=0');reveal('alle');assert($('grafiek-info').textContent.includes('oneindig'),'samenvallende lijnen');assert($('grafiek-tabel').textContent.includes('alle punten van de x-as'),'nulfunctie heeft oneindig veel nulpunten');
 assert(graphProgress.total===total,'vrij proberen telt geen punten');
 const original=KwadratischeGrafiekTaken;let captured,exercises=0;
 window.KwadratischeGrafiekTaken={...original,create(...args){captured=original.create(...args);return captured;}};
 try{
  for(const level of ['basis','gevorderd','uitdaging'])for(const type of ['snijpunten','top','verband']){
   open('grafiek');click('[data-graph-route=oefenen]');select('niveau',level);select('grafiek-type',type);
   const host=document.querySelector('#grafiek-taak-hosts > div:not([hidden])'),get=s=>host.querySelector(s),controls=()=>[...host.querySelectorAll('[data-fields] input,[data-fields] select')];
   const fill=values=>controls().forEach((e,i)=>{e.value=values[i]||'';e.dispatchEvent(new Event('input'));});
   for(let n=0;n<10;n++){
    get('[data-next]').click();const task=captured,before=[graphProgress.total,graphProgress.independent,graphProgress.helped];let assisted=false;
    assert(!get('[data-graph] .snijpunt')&&!get('[data-graph] .nulpunt'),'opgave verraadt geen gemarkeerde snijpunten');
    assert(!get('[data-graph-description]').textContent.includes('Aantal snijpunten met'),'tekstalternatief verraadt antwoord niet');
    if(n===0){fill(type==='top'?['999','999']:[String((Number(task.stages[0].answers[0])+1)%3)]);get('button[type=submit]').click();assert(get('[data-feedback]').textContent.startsWith('✗'),'foute voorspelling/top');assert(!get('[data-graph] .snijpunt'),'fout onthult geen punten');assisted=true;}
    if(n%4===1){get('[data-hint]').click();assisted=true;}
    for(let i=0;i<task.stages.length;i++){
     fill(task.stages[i].answers);get('button[type=submit]').click();assert(get('[data-feedback]').textContent.startsWith('✓ Goed.'),'grafische stap correct');
     assert(document.documentElement.scrollWidth<=innerWidth,'grafische oefening past');
     if(i===0){const saved=get('[data-position]').textContent,hint=get('[data-help]').textContent,beforeTrip=score();click('[data-mode=uitleg]');click('[data-mode=vrij]');click('[data-mode=oefenen]');click('[data-graph-route=basis]');click('[data-graph-route=oefenen]');assert(get('[data-position]').textContent===saved&&get('[data-help]').textContent===hint&&score()===beforeTrip,'grafiekopgave en historie bij wissels behouden');}
     if(i<task.stages.length-1)get('[data-advance]').click();
    }
    assert(JSON.stringify([graphProgress.total,graphProgress.independent,graphProgress.helped])===JSON.stringify([before[0]+1,before[1]+Number(!assisted),before[2]+Number(assisted)]),'grafiekscore eenmaal, zelfstandig/met hulp');
    get('button[type=submit]').click();assert(graphProgress.total===before[0]+1,'geen dubbele grafiekscore');exercises++;
   }
  }
 }finally{window.KwadratischeGrafiekTaken=original;}
 return {freeCases:6,extremeScales:true,formulaAndCoefficients:true,multipleCurves:true,predictionBeforeReveal:true,exercises,retention:true};
}
