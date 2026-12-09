// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {tasks} from './tasks.js';
import {assess,estimateInputIssues} from './contract.js';
import {rubric as planRubric} from './rubric.js';
export const estimateRubric={eenheid:'Past de eenheid bij de grootheid?',referentie:'Is de referentiemaat passend en onderbouwd?',aannamen:'Zijn de eigen aannamen verdedigbaar? Ook buiten het taakmodel.',samenhang:'Past de referentierekening bij de eigen schatting?',conclusie:'Volgt de conclusie uit de vergelijking, met een passende beperking?'};
const openSchattingen = [
 ['deur','Deurhoogte','lengte','Kies een deur die je kunt zien. Schat de hoogte van die deur.'],
 ['tafel','Tafellengte','lengte','Kies een tafel die je kunt zien. Schat de lengte van het tafelblad.'],
 ['water','Massa van water','massa','Kies een fles waar water in zit. Schat de massa van het water. Laat de massa van de fles buiten je schatting.'],
 ['kan','Inhoud van een kan','inhoud','Kies een kan of karaf die je kent. Schat hoeveel water erin past als die vol is.'],
 ['gang','Lengte van een gang','lengte','Kies een gang die je kent. Schat de lengte van die gang.'],
].map(([id,title,dimension,prompt])=>({
 id:'eigen-schatting-'+id,title,dimension,kind:'open-estimate',prompt,
 hint:'Kies iets waarvan je de maat ongeveer kent. Hoeveel keer past die maat in wat je schat?',
 rubric:estimateRubric,
}));
export const openSchattingIds = openSchattingen.map(task=>task.id);
export const taskIds=[...tasks.map(t=>'schatting-'+t.id),'meetplan','eigen-meetplan',...openSchattingIds];
const meetplan = {
 id:'eigen-meetplan',
 kind:'plan',
 prompt:'Kies iets in de klas of thuis dat je wilt meten. Beschrijf hoe je de meting zou doen.',
 hint:'Wat wil je weten? Bedenk waarmee je dat kunt meten en welke maatverdeling je nodig hebt.',
 fields:{
  voorstel:'Wat wil je meten en welke grootheid bepaal je?',
  instrument:'Welk instrument kies je?',
  eenheid:'In welke eenheid noteer je de meting?',
  aanpak:'Hoe voer je de meting uit?',
  toelichting:'Waarom passen instrument en eenheid? Welke invloed kan een afwijking hebben op je conclusie?',
 },
 rubric:{
  voorstel:'Is het meetvoorstel concreet en benoemt het een passende grootheid?',
  instrument:'Past het instrument bij de grootheid, het bereik en de nodige precisie?',
  eenheid:'Past de eenheid bij de grootheid en de verwachte afmeting of hoeveelheid?',
  aanpak:planRubric.uitvoerbaarheid,
  toelichting:'Onderbouwt de leerling de keuzes en legt die uit wat een meetafwijking voor de conclusie kan betekenen?',
 },
};
const legacyPrompt = 'Je wilt de lengte per identiek voorwerp bepalen. De voorwerpen zijn zonder tussenruimte samen te meten, vervormen niet en hebben dezelfde lengte.  Je hebt 8 voorwerpen. De maat per voorwerp ligt tussen 1,6 en 2,4 mm. De foutgrens per voorwerp mag hoogstens 0,0125 mm zijn. Instrument A: bereik 0–25,6 mm; resolutie 0,1 mm; totale foutgrens per aflezing 0,1 mm (afronding inbegrepen). Instrument B: bereik 0–0,8 mm; resolutie 0,01 mm; totale foutgrens 0,2 mm. Maak eerst zelf een meetplan: kies instrument en handelingen. Onderbouw bereik, resolutie, foutgrens en aannamen in eigen woorden. Deze onderbouwing wordt door een docent beoordeeld.';
export function task(id){
 const schatting=openSchattingen.find(task=>task.id===id);
 if(schatting)return schatting;
 if(id===meetplan.id)return meetplan;if(id==='meetplan'){return {id,prompt:legacyPrompt,kind:'plan',rubric:planRubric,hint:'Beschrijf methode en aannamen. Behandel bereik, resolutie en totale foutgrenzen apart.'};}const t=tasks.find(t=>'schatting-'+t.id===id);if(!t)throw Error('Onbekende taak');return {id,prompt:t.prompt,kind:'estimate',rubric:estimateRubric,hint:t.hint,model:t};}
export function assessResponse(id,response){const t=task(id);if(t.kind==='open-estimate'){
  const problems=estimateInputIssues(t.dimension,response);
  return {decision:problems.length?'revise':'review',problems,evidenceEligible:false};
 }return t.kind==='estimate'?assess(t.model,response):{decision:'review',reasoning:'manual-review',evidenceEligible:false};}

// Verhoog bij wijzigingen aan prompt, rubric, taakband of antwoordbetekenis.
export const taskVersions=Object.fromEntries(taskIds.map(id=>[id,id==='eigen-meetplan'?'meetplan-1':id==='meetplan'?'4i-plan-1':openSchattingIds.includes(id)?'eigen-schatting-1':'estimate-prototype-1:tasks-1']));
