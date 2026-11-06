export const NIVEAUS=Object.freeze({basis:'Niveau 1 · herkennen en beschrijven',verklaren:'Niveau 2 · verklaren en vergelijken',modelleren:'Niveau 3 · onderzoeken en modelleren'});
export const OPDRACHTEN=Object.freeze([
 {id:'regenwater',niveau:'basis',titel:'Waar gaat regenwater heen?',variabele:'neerslag',waarde:20,meet:'afvoer',vraag:'Zet neerslag op 20 mm per dag. Wat gebeurt er met de totale afvoer in 30 dagen?',opties:['Water kan de bodem in, worden opgeslagen en later wegstromen.','Alle regen verdampt meteen.','Regen kan alleen in de rivier blijven.'],goed:0,hint:'Vergelijk de twee afvoerstromen en de voorraadtabel.',uitleg:'Regenwater kan infiltreren, verdampen, worden opgeslagen of het gebied verlaten.'},
 {id:'planten',niveau:'basis',titel:'Hoe geven planten water af?',variabele:'vegetatie',waarde:100,meet:'transpiratie',vraag:'Zet vegetatiebedekking op 100%. Wat gebeurt er met transpiratie in 30 dagen?',opties:['Planten maken nieuw water aan.','Planten geven opgenomen water af als waterdamp.','Planten veranderen regen direct in ijs.'],goed:1,hint:'Transpiratie is waterverlies via planten. Waar komt dat water vandaan?',uitleg:'Transpiratie gebruikt bodemwater. Dit model laat de totale verdampingsvraag gelijk.'},
 {id:'infiltratie',niveau:'verklaren',titel:'Infiltratie of afstroming?',variabele:'doorlatendheid',waarde:0,meet:'afvoer',vraag:'Zet doorlatendheid op 0 mm per dag. Wat gebeurt er met de totale afvoer? Let op het wateraanbod in deze regio.',opties:['Minder doorlatendheid maakt altijd meer water.','Alleen grondwater bepaalt de oppervlakkige afvoer.','Zonder infiltratie kan beschikbaar regenwater eerder bovengronds afstromen. Zonder wateraanbod verandert er weinig.'],goed:2,hint:'In de droge Sahara begint dit experiment zonder regen. Kan daar iets afstromen?',uitleg:'Doorlatendheid beïnvloedt de verdeling alleen als er water beschikbaar is. Er wordt geen water gemaakt.'},
 {id:'verdamping',niveau:'verklaren',titel:'Bodem of planten?',variabele:'vegetatie',waarde:0,meet:'verdamping',vraag:'Zet vegetatiebedekking op 0%. Wat gebeurt er met de totale verdamping in dit model?',opties:['De som blijft gelijk: het model verschuift transpiratie naar bodemverdamping.','Zonder planten is er nergens verdamping.','Zonder planten verdampt er oneindig veel water.'],goed:0,hint:'Tel waterverdamping, bodemverdamping en transpiratie bij elkaar op.',uitleg:'Dit vereenvoudigde model houdt de vraag vast. In werkelijkheid kunnen wortels, schaduw en luchtvochtigheid de som wel veranderen.'},
 {id:'balans',niveau:'modelleren',titel:'Een sluitende waterbalans',variabele:'neerslag',waarde:40,meet:'opslag',vraag:'Zet neerslag op 40 mm per dag. Wat gebeurt er met de totale opslagverandering over 30 dagen? Controleer P = E + Q + ΔS.',opties:['Infiltratie is extra externe watertoevoer.','Infiltratie verplaatst water binnen het gebied; alleen externe toevoer en verliezen veranderen de totale balans.','Grondwater telt nooit mee in opslag.'],goed:1,hint:'Tel oppervlaktewater, bodemwater, grondwater en sneeuw mee. Trek begin af van eind.',uitleg:'Infiltratie en percolatie vallen weg uit de gebiedssom: ze verplaatsen hetzelfde water tussen twee voorraden.'},
 {id:'modelgrens',niveau:'modelleren',titel:'Wat bewijst dit model?',variabele:'vegetatie',waarde:0,meet:'neerslag',vraag:'Zet vegetatiebedekking op 0%. Wat gebeurt er met de opgelegde neerslag over 30 dagen?',opties:['Dit bewijst dat ontbossing nooit regen beïnvloedt.','Een zichtbare wolk bewijst dat regen is berekend.','Neerslag blijft hier opgelegd. Dit model kan een terugkoppeling tussen bos en regen niet onderzoeken.'],goed:2,hint:'Lees welke processen ontbreken. Is de atmosfeer een berekende voorraad?',uitleg:'Een ontbrekende relatie is geen bewijs dat die relatie in de echte wereld niet bestaat.'}
]);
export const SNEEUWOPDRACHTEN=Object.freeze([
 {id:'dooi',niveau:'basis',titel:'Wat gebeurt er bij dooi?',variabele:'temperatuur',waarde:5,meet:'smelt',vraag:'Zet temperatuur op 5 °C. Wat gebeurt er met smeltwater in 30 dagen? Is er sneeuw beschikbaar?',opties:['Warmte maakt nieuw water.','Sneeuw smelt tot water; zonder sneeuw kan niets smelten.','Sneeuw verdwijnt zonder dat water vrijkomt.'],goed:1,hint:'Kijk naar de beginvoorraad sneeuw en de rij smeltwater.',uitleg:'Hetzelfde water verlaat de sneeuwvoorraad en komt bij het oppervlaktewater.'},
 {id:'sneeuwopslag',niveau:'basis',titel:'Neerslag opslaan als sneeuw',variabele:'neerslag',waarde:20,meet:'sneeuwval',vraag:'Zet neerslag op 20 mm per dag. Wat gebeurt er met sneeuwval bij de temperatuur van dit seizoensvoorbeeld?',opties:['Alle neerslag is altijd sneeuw.','Neerslag heeft geen invloed op opslag.','De temperatuur bepaalt of de opgelegde neerslag als regen of sneeuw valt.'],goed:2,hint:'Lees de temperatuur. Onder −2 °C valt in dit model alle neerslag als sneeuw; boven 4 °C als regen.',uitleg:'Temperatuur bepaalt de verdeling; sneeuw bewaart water tot het kan smelten.'},
 {id:'koude',niveau:'verklaren',titel:'Koude en wateropslag',variabele:'temperatuur',waarde:-10,meet:'opslag',vraag:'Zet temperatuur op −10 °C. Wat gebeurt er met de totale opslagverandering in 30 dagen?',opties:['Sneeuw telt mee als opgeslagen water, ook zonder zichtbare vloeibare stroom.','Bij vorst verdwijnt al het water.','Alleen water in een rivier telt mee.'],goed:0,hint:'Vergelijk alle vier voorraden tussen begin en eind.',uitleg:'Sneeuw wordt in mm waterequivalent gemeten: hoeveel water na smelten beschikbaar zou zijn.'},
 {id:'smeltgrens',niveau:'verklaren',titel:'Is warmer altijd meer smelt?',variabele:'temperatuur',waarde:10,meet:'smelt',vraag:'Zet temperatuur op 10 °C. Wat gebeurt er met de totale smelt in 30 dagen?',opties:['Iedere graad maakt onbeperkt smeltwater.','Smelt wordt begrensd door de beschikbare sneeuw; een lege sneeuwvoorraad kan niet smelten.','De modelbodem maakt sneeuw aan.'],goed:1,hint:'Temperatuur bepaalt mogelijke smelt; de voorraad bepaalt hoeveel echt kan smelten.',uitleg:'Een hogere smeltsnelheid hoeft over 30 dagen niet méér smeltwater te geven als dezelfde voorraad al volledig smolt.'},
 {id:'sneeuwbalans',niveau:'modelleren',titel:'Waterbalans met sneeuw',variabele:'neerslag',waarde:40,meet:'opslag',vraag:'Zet neerslag op 40 mm per dag. Wat gebeurt er met de opslagverandering? Controleer ook de volledige waterbalans.',opties:['Sneeuwval is een externe uitvoer.','Smelt moet als extra neerslag worden geteld.','Sneeuwval is toevoer; smelt is een interne overdracht en mag niet nogmaals als toevoer tellen.'],goed:2,hint:'Smelt verlaat de sneeuwvoorraad en komt in oppervlaktewater; tel niet dubbel.',uitleg:'De balans omvat sneeuw, oppervlaktewater, bodemwater en grondwater. Op de ijskap zijn bodem- en grondwatervoorraden nul.'},
 {id:'sneeuwmodelgrens',niveau:'modelleren',titel:'Wat is geen klimaatvoorspelling?',variabele:'temperatuur',waarde:5,meet:'neerslag',vraag:'Zet temperatuur op 5 °C. Wat gebeurt er met de opgelegde neerslag over 30 dagen?',opties:['Neerslag blijft opgelegd; smelt van oud landijs, energiebalans en klimaatterugkoppelingen ontbreken.','Een warme schuif voorspelt de toekomst van de hele ijskap.','Wolken geven een gemeten hoeveelheid neerslag.'],goed:0,hint:'Het experiment wijzigt een onderwijsparameter, geen complete klimaatberekening.',uitleg:'De sneeuwvoorraad is een voorbeeld. Het model voorspelt geen verlies van oud landijs of toekomstig klimaat.'}
]);
export const opdrachtenVoor=id=>['canada','groenland'].includes(id)?SNEEUWOPDRACHTEN:OPDRACHTEN;
const opties=['hoger','lager','gelijk'];
export function herstelOpdrachten(raw){
 const s={niveau:Object.hasOwn(NIVEAUS,raw?.niveau)?raw.niveau:'basis',nummer:Number.isInteger(raw?.nummer)&&raw.nummer>=0&&raw.nummer<2?raw.nummer:0,antwoorden:{}};
 for(const v of [...OPDRACHTEN,...SNEEUWOPDRACHTEN]){const a=raw?.antwoorden?.[v.id];if(!a||typeof a!=='object')continue;s.antwoorden[v.id]={voorspelling:opties.includes(a.voorspelling)?a.voorspelling:'',verklaring:Number.isInteger(a.verklaring)&&a.verklaring>=0&&a.verklaring<3?a.verklaring:null,feedback:typeof a.feedback==='string'&&a.feedback.length<=2000&&!/[<>]/.test(a.feedback)?a.feedback:'',modelKey:typeof a.modelKey==='string'&&a.modelKey.length<=100?a.modelKey:''};}
 return s;
}
export function uitkomstOpdracht(r,v){
 const lees=x=>v.meet==='opslag'?x.balans.opslag:x.totaal[v.meet];
 const a=lees(r.standaard),b=lees(r.gewijzigd);return {standaard:a,gewijzigd:b,richting:Math.abs(b-a)<.5?'gelijk':b>a?'hoger':'lager'};
}
export function koppelOpdrachten(host,id,raw,{lees,kies,reken,bewaar}){
 const s=herstelOpdrachten(raw),$=q=>host.querySelector(q);
 const slaOp=()=>bewaar(s);
 const modelKey=()=>JSON.stringify([lees().seizoen,lees().variabele,lees().waarde]);
 function render(){
  const lijst=opdrachtenVoor(id).filter(v=>v.niveau===s.niveau),v=lijst[s.nummer],a=s.antwoorden[v.id]||={voorspelling:'',verklaring:null,feedback:'',modelKey:''};
  if(a.modelKey&&a.modelKey!==modelKey()){a.feedback='Instellingen gewijzigd. Controleer je verklaring opnieuw.';a.modelKey=modelKey();}
  host.innerHTML=`<h3>Onderzoeksopdrachten</h3><label>Niveau <select id="water-niveau">${Object.entries(NIVEAUS).map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select></label>
  <p><strong>${s.nummer+1}/2 · ${v.titel}</strong></p><p>${v.vraag}</p>
  <label>1. Voorspel het verschil <select id="water-voorspel"><option value="">Kies je voorspelling</option>${opties.map(o=>`<option value="${o}">${o}</option>`).join('')}</select></label>
  <p><button type="button" id="water-klaarzetten">2. Zet deze proef klaar</button></p>
  <p>3. Verander alleen de genoemde schuifregelaar. Vergelijk de twee kolommen in de tabel. Bekijk ook de beginsituatie en de voorraden.</p>
  <fieldset id="water-verklaar"><legend>4. Welke verklaring past?</legend>${v.opties.map((o,i)=>`<label><input type="radio" name="water-verklaring" value="${i}"> ${o}</label>`).join('')}</fieldset>
  <p><button type="button" class="atlas-actie" id="water-controleer">Controleer</button> <button type="button" id="water-hint">Hint</button> <button type="button" id="water-volgende">Volgende</button></p>
  <p id="water-opdrachtfeedback" class="atlas-feedback" role="status">Voorspel, verander, vergelijk en verklaar. Je eerste voorspelling mag onjuist zijn.</p>`;
  const meld=tekst=>{a.feedback=tekst;a.modelKey=modelKey();$('#water-opdrachtfeedback').textContent=tekst;slaOp();};
  if(a.feedback)$('#water-opdrachtfeedback').textContent=a.feedback;
  $('#water-niveau').value=s.niveau;$('#water-voorspel').value=a.voorspelling;for(const e of host.querySelectorAll('[name=water-verklaring]'))e.checked=+e.value===a.verklaring;
  $('#water-niveau').onchange=e=>{s.niveau=e.target.value;s.nummer=0;render();slaOp();};
  $('#water-voorspel').onchange=e=>{a.voorspelling=e.target.value;meld('Voorspelling gekozen. Voer je onderzoek uit en verklaar de uitkomst.');};
  for(const e of host.querySelectorAll('[name=water-verklaring]'))e.onchange=()=>{a.verklaring=+e.value;meld('Verklaring gekozen. Controleer je antwoord.');};
  $('#water-klaarzetten').onclick=()=>{if(!a.voorspelling){meld('! Kies eerst je voorspelling.');return;}kies(v.variabele);meld('Proef klaar. Verander nu de genoemde schuifregelaar en vergelijk de tabellen.');};
  $('#water-controleer').onclick=()=>{
   const stand=lees();
   if(!a.voorspelling){meld('! Kies eerst een voorspelling.');return;}
   if(stand.variabele!==v.variabele||Math.abs(stand.waarde-v.waarde)>1e-6){meld('! Voer eerst de genoemde verandering uit. '+v.vraag);return;}
   if(a.verklaring===null){meld('! Kies ook een verklaring bij de getallen.');return;}
   const r=uitkomstOpdracht(reken(v),v),meting=`De uitkomst is ${r.richting}: standaard ${Math.round(r.standaard)} en gewijzigd ${Math.round(r.gewijzigd)} mm over 30 dagen.`;
   meld(a.verklaring===v.goed?`✓ Goed verklaard. ${meting} ${a.voorspelling===r.richting?'Je voorspelling past bij de uitkomst.':'Je voorspelling week af. Gebruik dit verschil om je idee bij te stellen.'} ${v.uitleg}`:`✗ Kijk nog eens. ${meting} ${v.hint}`);
  };
  $('#water-hint').onclick=()=>{meld('! '+v.hint);};
  $('#water-volgende').onclick=()=>{s.nummer=(s.nummer+1)%lijst.length;render();slaOp();$('#water-voorspel').focus();};
 }
 render();slaOp();return {ververs(){const e=$('#water-opdrachtfeedback');if(e){const v=opdrachtenVoor(id).filter(v=>v.niveau===s.niveau)[s.nummer],a=s.antwoorden[v.id];a.modelKey=modelKey();a.feedback='Instellingen gewijzigd. Vergelijk de tabellen en controleer je verklaring opnieuw.';e.textContent=a.feedback;slaOp();}}};
}
