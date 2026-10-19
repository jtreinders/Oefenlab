import { MATERIALS, EMERGENCY } from './data.js';
import { MATERIAL13, USE13, PARTS13, SAFETY13, EMERGENCY13 } from './practicum-data.js';
export function addPracticumQuestions(add,mc) {
 for(const m of MATERIALS)mc('1.3.1','Hoe heet het voorwerp in het naamloze model?',m.id,MATERIALS.map(x=>x.id),`${m.name}: ${MATERIAL13[m.id][0]} ${m.use}`,{labels:MATERIALS.map(x=>[x.id,x.name]),kind13:'shape-to-name',visual:{kind:'material',material:m.id,hideName:true,practicum13:true,imageId13:MATERIAL13[m.id][1]},hint:'Vergelijk de vorm, de voet, de hals en de onderdelen. De naam staat nog niet op het model.'});
 for(const [prompt,answers,why] of USE13.slice(0,12))mc('1.3.2',prompt,answers[0],MATERIALS.map(m=>m.id),why,{labels:MATERIALS.map(x=>[x.id,x.name]),kind13:'task-choice',hint:'Welke functie en nauwkeurigheid vraagt deze handeling?'});
 add('1.3.2','match','Koppel de handeling aan het juiste materiaal.',['maatcilinder','rek','klem'],['maatcilinder','rek','klem'],'Een maatcilinder meet volume; een rek zet buizen rechtop; een klem bevestigt een onderdeel.',{rows:['50 mL nauwkeurig afmeten','Buizen rechtop neerzetten','Onderdeel aan een staaf vastzetten'],labels:[],kind13:'function-match',hint:'Maak onderscheid tussen meten, neerzetten en vastzetten.'});
 for(const [p,a,opts,w] of [
  ['Waarom kies je geen bekerglas voor een nauwkeurige volumemeting?','De schaal is te grof',['De schaal is te grof','Glas kan geen water bevatten','Een schaal is altijd even nauwkeurig'],'Een maatcilinder is hier geschikter: de vorm en schaal geven een nauwkeuriger aflezing.'],
  ['Wat is het verschil tussen een knijper en een rek?','Vasthouden tegenover rechtop neerzetten',['Vasthouden tegenover rechtop neerzetten','Ze zijn voor elke handeling gelijk','Een rek meet de temperatuur'],'Een reageerbuisknijper houdt één buis vast. Een rek houdt buizen rechtop op de werktafel.'],
  ['De voet en staaf staan al. Wat heb je nodig om glaswerk eraan vast te zetten?','Statiefklem',['Statiefklem','Nog een losse voet','Reageerbuisborstel'],'De voet ondersteunt de staaf. De klem houdt een onderdeel vast.'],
 ])mc('1.3.2',p,a,opts,w,{kind13:'explain-choice',hint:'Leg de functie van de onderdelen naast elkaar.'});
 for(const s of SAFETY13.slice(8))mc('1.3.3',`Wat doe je bij deze situatie? ${s.name}`,s.actions[0],s.actions,s.why,{kind13:'safe-action',hint:'Zoek de handeling die blootstelling voorkomt en hulp van de docent regelt.'});
 for(const [prompt,answer,why] of EMERGENCY13)mc('1.3.3',prompt,answer,EMERGENCY.map(e=>e.id),why,{labels:EMERGENCY.map(e=>[e.id,e.name]),kind13:'incident-provision',hint:'Welke voorziening heeft deze functie? Dit is herkennen, geen zelfstandige noodprocedure.'});
 add('1.3.3','match','Koppel het risico aan de preventieve handeling.',['Haar vastmaken','Looproute vrijhouden','Voorgeschreven veiligheidsbril dragen'],['Haar vastmaken','Looproute vrijhouden','Voorgeschreven veiligheidsbril dragen'],'Voorkom vuur bij haar, struikelen in de looproute en spatten in de ogen. Volg de docent.',{rows:['Lang haar naast de brander','Tas midden in het pad','Stoffen kunnen in de ogen spatten'],kind13:'risk-prevention',hint:'Welke handeling voorkomt welk soort incident?'});
 for(const p of PARTS13) add('1.3.4','identify','Wijs het gevraagde onderdeel aan: '+p[1],p[0],PARTS13.map(x=>x[0]),p[1]+': '+p[3],{labels:PARTS13.map((x,i)=>[x[0],`${i+1}. ${x[2]}`]),kind13:'part-location',visual:{kind:'burner',gas:0,air:0,practicum13:true,hideName:true,parts13:true},hint:'Vergelijk de neutrale vormbeschrijvingen met de onderdelen van het model.'});
 for(const [p,a,opts,w,kind13] of [
  ['De gasstand blijft 50%. De lucht gaat van 0% naar 80%. Wat verandert in dit model?','Van gele pauzevlam naar ruisende blauwe vlam',['Van gele pauzevlam naar ruisende blauwe vlam','Gas gaat automatisch dicht','Alleen de glasvorm verandert'],'De luchtschijf regelt lucht met zuurstof. Veel lucht geeft hier de ruisende blauwe onderwijsstand.','predict-change'],
  ['Bij gelijke luchtstand gaat het gas van 30% naar 70%. Wat verwacht je vooral?','Een grotere vlam van dezelfde soort',['Een grotere vlam van dezelfde soort','Altijd een gele vlam','Geen vlam meer'],'Meer gas maakt de vlam in dit model groter. De luchtstand bepaalt de onderwijsstand.','predict-change'],
  ['Een afbeelding toont vier branders, één zonder vlam. Hoe verhoudt dat zich tot het model?','Het model gebruikt drie vlamstanden; gas dicht geeft geen vlam',['Het model heeft vier verwarmingsvlammen','Het model gebruikt drie vlamstanden; gas dicht geeft geen vlam','Een foto bewijst dat het model geluid maakt'],'Een foto kan meerdere zichtbare varianten tonen. Dit model gebruikt drie onderwijsstanden en maakt geen geluid.','model-limit'],
  ['Waarom gebruik je de gele pauzevlam niet om rustig te verwarmen?','De gele stand is een zichtbare pauzestand',['De gele stand is een zichtbare pauzestand','Geel is altijd heter dan blauw','Elke zichtbare vlam is geschikt'],'Voor rustig verwarmen gebruik je de stille blauwe onderwijsstand, volgens het voorschrift.','explain-use'],
 ])mc('1.3.4',p,a,opts,w,{kind13,hint:'Maak onderscheid tussen gastoevoer, luchttoevoer, onderwijsstand en de grens van een model.'});
}
export function preparePracticumQuestions(questions) {
 for(const q of questions.filter(q=>q.module==='C')) {
  q.kind13 ||= q.goals[0]==='1.3.1'?'name-to-shape':q.goals[0]==='1.3.2'?'given-function':q.goals[0]==='1.3.3'?'recognition':'control-function';
  if(q.visual) {
   q.visual={...q.visual,practicum13:true};
   if(q.visual.kind==='material')q.visual.hideName=true;
   if(['safety','emergency'].includes(q.visual.kind)||q.visual.kind==='burner'&&q.type!=='identify')q.defer13=true;
   if(q.visual.kind==='burner')q.visual.hideName=true;
  }
 }
}
