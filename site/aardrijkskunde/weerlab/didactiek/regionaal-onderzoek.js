export const NIVEAUS=Object.freeze({basis:'Niveau 1 · herkennen en beschrijven',verklaren:'Niveau 2 · verklaren en vergelijken',modelleren:'Niveau 3 · onderzoeken en modelleren'});
export const OPDRACHTEN=Object.freeze([
 {id:'regenwater',niveau:'basis',titel:'Waar gaat regenwater heen?',variabele:'neerslag',waarde:20,meet:'afvoer',vraag:'Zet neerslag op 20 mm per dag. Wat gebeurt er met de totale afvoer in 30 dagen?',opties:['Water kan de bodem in, worden opgeslagen en later wegstromen.','Alle regen verdampt meteen.','Regen kan alleen in de rivier blijven.'],goed:0,hint:'Vergelijk de twee afvoerstromen en de voorraadtabel.',uitleg:'Regenwater kan infiltreren, verdampen, worden opgeslagen of het gebied verlaten.'},
 {id:'planten',niveau:'basis',titel:'Hoe geven planten water af?',variabele:'vegetatie',waarde:100,meet:'transpiratie',vraag:'Zet vegetatiebedekking op 100%. Wat gebeurt er met transpiratie in 30 dagen?',opties:['Planten maken nieuw water aan.','Planten geven opgenomen water af als waterdamp.','Planten veranderen regen direct in ijs.'],goed:1,hint:'Transpiratie is waterverlies via planten. Waar komt dat water vandaan?',uitleg:'Transpiratie gebruikt bodemwater. Dit model laat de totale verdampingsvraag gelijk.'},
 {id:'infiltratie',niveau:'verklaren',titel:'Infiltratie of afstroming?',variabele:'doorlatendheid',waarde:0,meet:'afvoer',vraag:'Zet doorlatendheid op 0 mm per dag. Wat gebeurt er met de totale afvoer? Let op het wateraanbod in deze regio.',opties:['Minder doorlatendheid maakt altijd meer water.','Alleen grondwater bepaalt de oppervlakkige afvoer.','Zonder infiltratie kan beschikbaar regenwater eerder bovengronds afstromen. Zonder wateraanbod verandert er weinig.'],goed:2,hint:'In de droge Sahara begint dit experiment zonder regen. Kan daar iets afstromen?',uitleg:'Doorlatendheid beïnvloedt de verdeling alleen als er water beschikbaar is. Er wordt geen water gemaakt.'},
 {id:'verdamping',niveau:'verklaren',titel:'Bodem of planten?',variabele:'vegetatie',waarde:0,meet:'verdamping',vraag:'Zet vegetatiebedekking op 0%. Wat gebeurt er met de totale verdamping in dit model?',opties:['De som blijft gelijk: het model verschuift transpiratie naar bodemverdamping.','Zonder planten is er nergens verdamping.','Zonder planten verdampt er oneindig veel water.'],goed:0,hint:'Tel waterverdamping, bodemverdamping en transpiratie bij elkaar op.',uitleg:'Dit vereenvoudigde model houdt de vraag vast. In werkelijkheid kunnen wortels, schaduw en luchtvochtigheid de som wel veranderen.'},
 {id:'balans',niveau:'modelleren',titel:'Een sluitende waterbalans',variabele:'neerslag',waarde:40,meet:'opslag',vraag:'Zet neerslag op 40 mm per dag. Wat gebeurt er met de totale opslagverandering over 30 dagen? Controleer P = E + Q + ΔS.',opties:['Infiltratie is extra externe watertoevoer.','Infiltratie verplaatst water binnen het gebied; alleen externe toevoer en verliezen veranderen de totale balans.','Grondwater telt nooit mee in opslag.'],goed:1,hint:'Tel oppervlaktewater, bodemwater, grondwater en sneeuw mee. Trek begin af van eind.',uitleg:'Infiltratie en percolatie vallen weg uit de gebiedssom: ze verplaatsen hetzelfde water tussen twee voorraden.'},
 {id:'modelgrens',niveau:'modelleren',titel:'Wat bewijst dit model?',variabele:'vegetatie',waarde:0,meet:'neerslag',vraag:'Zet vegetatiebedekking op 0%. Wat gebeurt er met de opgelegde neerslag over 30 dagen?',opties:['Dit bewijst dat ontbossing nooit regen beïnvloedt.','Een zichtbare wolk bewijst dat regen is berekend.','Neerslag blijft hier opgelegd. Dit model kan een terugkoppeling tussen bos en regen niet onderzoeken.'],goed:2,hint:'Lees welke processen ontbreken. Is de atmosfeer een berekende voorraad?',uitleg:'Een ontbrekende relatie is geen bewijs dat die relatie in de echte wereld niet bestaat.'}
]);
const opties=['hoger','lager','gelijk'];
export function herstelOpdrachten(raw){
 const s={niveau:Object.hasOwn(NIVEAUS,raw?.niveau)?raw.niveau:'basis',nummer:Number.isInteger(raw?.nummer)&&raw.nummer>=0&&raw.nummer<2?raw.nummer:0,antwoorden:{}};
 for(const v of OPDRACHTEN){const a=raw?.antwoorden?.[v.id];if(!a||typeof a!=='object')continue;s.antwoorden[v.id]={voorspelling:opties.includes(a.voorspelling)?a.voorspelling:'',verklaring:Number.isInteger(a.verklaring)&&a.verklaring>=0&&a.verklaring<3?a.verklaring:null};}
 return s;
}
export function uitkomstOpdracht(r,v){
 const lees=x=>v.meet==='opslag'?x.balans.opslag:x.totaal[v.meet];
 const a=lees(r.standaard),b=lees(r.gewijzigd);return {standaard:a,gewijzigd:b,richting:Math.abs(b-a)<.5?'gelijk':b>a?'hoger':'lager'};
}
export function koppelOpdrachten(host,id,raw,{lees,kies,reken,bewaar}){
 const s=herstelOpdrachten(raw),$=q=>host.querySelector(q);
 const slaOp=()=>bewaar(s);
 function render(){
  const lijst=OPDRACHTEN.filter(v=>v.niveau===s.niveau),v=lijst[s.nummer],a=s.antwoorden[v.id]||={voorspelling:'',verklaring:null};
  host.innerHTML=`<h3>Onderzoeksopdrachten</h3><label>Niveau <select id="water-niveau">${Object.entries(NIVEAUS).map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select></label>
  <p><strong>${s.nummer+1}/2 · ${v.titel}</strong></p><p>${v.vraag}</p>
  <label>1. Voorspel het verschil <select id="water-voorspel"><option value="">Kies je voorspelling</option>${opties.map(o=>`<option value="${o}">${o}</option>`).join('')}</select></label>
  <p><button type="button" id="water-klaarzetten">2. Zet deze proef klaar</button></p>
  <p>3. Verander alleen de genoemde schuifregelaar. Vergelijk de twee kolommen in de tabel. Bekijk ook de beginsituatie en de voorraden.</p>
  <fieldset id="water-verklaar"><legend>4. Welke verklaring past?</legend>${v.opties.map((o,i)=>`<label><input type="radio" name="water-verklaring" value="${i}"> ${o}</label>`).join('')}</fieldset>
  <p><button type="button" class="atlas-actie" id="water-controleer">Controleer</button> <button type="button" id="water-hint">Hint</button> <button type="button" id="water-volgende">Volgende</button></p>
  <p id="water-opdrachtfeedback" class="atlas-feedback" role="status">Voorspel, verander, vergelijk en verklaar. Je eerste voorspelling mag onjuist zijn.</p>`;
  $('#water-niveau').value=s.niveau;$('#water-voorspel').value=a.voorspelling;for(const e of host.querySelectorAll('[name=water-verklaring]'))e.checked=+e.value===a.verklaring;
  $('#water-niveau').onchange=e=>{s.niveau=e.target.value;s.nummer=0;render();slaOp();};
  $('#water-voorspel').onchange=e=>{a.voorspelling=e.target.value;slaOp();};
  for(const e of host.querySelectorAll('[name=water-verklaring]'))e.onchange=()=>{a.verklaring=+e.value;slaOp();};
  $('#water-klaarzetten').onclick=()=>{if(!a.voorspelling){$('#water-opdrachtfeedback').textContent='! Kies eerst je voorspelling.';return;}kies(v.variabele);$('#water-opdrachtfeedback').textContent='Proef klaar. Verander nu de genoemde schuifregelaar en vergelijk de tabellen.';};
  $('#water-controleer').onclick=()=>{
   const stand=lees();
   if(!a.voorspelling){$('#water-opdrachtfeedback').textContent='! Kies eerst een voorspelling.';return;}
   if(stand.variabele!==v.variabele||Math.abs(stand.waarde-v.waarde)>1e-6){$('#water-opdrachtfeedback').textContent='! Voer eerst de genoemde verandering uit. '+v.vraag;return;}
   if(a.verklaring===null){$('#water-opdrachtfeedback').textContent='! Kies ook een verklaring bij de getallen.';return;}
   const r=uitkomstOpdracht(reken(v),v),meting=`De uitkomst is ${r.richting}: standaard ${Math.round(r.standaard)} en gewijzigd ${Math.round(r.gewijzigd)} mm over 30 dagen.`;
   $('#water-opdrachtfeedback').textContent=a.verklaring===v.goed?`✓ Goed verklaard. ${meting} ${a.voorspelling===r.richting?'Je voorspelling past bij de uitkomst.':'Je voorspelling week af. Gebruik dit verschil om je idee bij te stellen.'} ${v.uitleg}`:`✗ Kijk nog eens. ${meting} ${v.hint}`;
  };
  $('#water-hint').onclick=()=>{$('#water-opdrachtfeedback').textContent='! '+v.hint;};
  $('#water-volgende').onclick=()=>{s.nummer=(s.nummer+1)%lijst.length;render();slaOp();$('#water-voorspel').focus();};
 }
 render();slaOp();return {ververs(){const e=$('#water-opdrachtfeedback');if(e)e.textContent='Instellingen gewijzigd. Vergelijk de tabellen en controleer je verklaring opnieuw.';}};
}
