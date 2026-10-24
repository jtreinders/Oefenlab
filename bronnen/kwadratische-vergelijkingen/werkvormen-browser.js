() => {
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const G=KwadratischeGrafieken;
 let cases=0;
 for(const a of [-1,1])for(const level of [-1,0,1]){
  const host=document.createElement('div');document.body.append(host);let results=[];
  const info=G.analyze(a,0,0,level);
  const api={...G,generate:()=>({coefficients:{a,b:0,c:0},level,info,answer:info.count,question:'Test'})};
  KwadratischeGrafiekOefening.mount(host,api,r=>results.push(r));
  const [check,hint,next]=host.querySelectorAll('button'),select=host.querySelector('select'),slider=host.querySelector('input');
  const boundsBefore=host.querySelector('.parabool').getAttribute('d');
  select.value=String((info.count+1)%3);check.click();hint.click();select.value=String(info.count);check.click();check.click();
  assert(results.length===1&&!results[0].independent,'hulp en niet dubbel tellen');
  slider.value='10';slider.dispatchEvent(new Event('input'));select.value=String(G.analyze(a,0,0,10).count);check.click();
  assert(results.length===1,'slider mag afgeronde opgave niet opnieuw tellen');
  assert(host.querySelector('.parabool').getAttribute('d')===boundsBefore,'vaste grafiekassen');
  next.click();select.value=String(info.count);check.click();assert(results.length===2&&results[1].independent,'volgende zelfstandig');
  host.remove();cases++;
 }
 for(const [coefficients,method,valid] of [[{a:1,b:2,c:-1},'ontbinden',true],[{a:1,b:2,c:2},'worteltrekken',false],[{a:1,b:0,c:1},'abc-formule',true]]){
  methodeNieuw();methodeOpgave={...methodeOpgave,coefficients};const before=methodeProgress.total;
  $('methode-keuze').value=method;$('methode-controleer').click();
  assert(methodeProgress.total===before+Number(valid),'methode-score');
  if(valid){$('methode-controleer').click();assert(methodeProgress.total===before+1,'methode niet dubbel');}
  else{$('methode-keuze').value='kwadraat-afsplitsen';const helped=methodeProgress.helped;$('methode-controleer').click();assert(methodeProgress.helped===helped+1,'methode herkansing met hulp');}
 }
 return {graphCases:cases,methodCases:3};
}
