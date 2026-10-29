import {PROCESSEN,OEFENINGEN,NIVEAUS,feedback} from './didactiek/waterkringloop.mjs';
import {tekenKringloop} from './beeld/waterkringloop.mjs';
export const extraInvoer={temperatuur:15,rv:10,rvLand:50,efficientie:1};
const keuzes=Object.fromEntries(PROCESSEN.map(p=>[p.id,{pijl:p.id==='verdamping',label:false}]));
const $=s=>document.querySelector(s);
const openDetails=new Map();
let vorigeTab=null;
let niveau='basis',vraag=0,antwoord=null,bericht=null,geprobeerd=false,wijzig,herteken;
const fmt=n=>n.toLocaleString('nl-NL',{maximumFractionDigits:2});
export function startWaterkringloop(kies,render) {
  wijzig=kies;herteken=render;
  $('#scene-titel').textContent='Waterkringloop van zee, lucht, land en ondergrond';
  $('#proef h2').textContent='Waterkringloop · proef';
  $('#proef > p').textContent='Kies een startsituatie. Onderzoek daarna zelf wat er verandert.';
  const tab=document.createElement('button');tab.type='button';tab.className='ol-tab';tab.id='tab-oefenen';tab.dataset.tab='oefenen';tab.role='tab';tab.tabIndex=-1;tab.setAttribute('aria-selected','false');tab.setAttribute('aria-controls','paneel');tab.textContent='Oefenen';
  $('#tab-vrij').before(tab);tab.onclick=()=>wijzig({tab:'oefenen'});
  const hulp=document.createElement('details');hulp.className='wl-hulp';hulp.innerHTML='<summary>Hoe leer ik dit?</summary><p>1. Voorspel wat er verandert. 2. Stel één variabele in. 3. Neem de wolken en waarden waar. 4. Verklaar het verschil. 5. Controleer je verklaring met een tweede instelling.</p>';$('.ol-tabs').after(hulp);
  const controls=document.createElement('div');controls.id='kringloop-invoer';controls.className='wl-schuiven';
  controls.innerHTML=[['temperatuur','Begintemperatuur lucht',-10,35,1,'°C'],['rv','Relatieve luchtvochtigheid boven zee',1,100,1,'%'],['rvLand','Relatieve luchtvochtigheid boven land',1,100,1,'%'],['efficientie','Neerslagefficiëntie (modelkeuze)',0,1,.05,'']].map(([id,naam,min,max,step,eenheid])=>`<div class="wl-schuif"><label for="kring-${id}">${naam} <output id="uit-${id}" for="kring-${id}"></output></label><input id="kring-${id}" type="range" min="${min}" max="${max}" step="${step}" value="${extraInvoer[id]}" data-invoer="${id}" data-eenheid="${eenheid}"></div>`).join('');
  controls.addEventListener('input',e=>{const id=e.target.dataset.invoer;if(id){extraInvoer[id]=+e.target.value;render();}});
  $('#schuiven').append(controls);
  const info=document.createElement('details');info.innerHTML='<summary>Invoer en berekening</summary><p>Windrichting bepaalt waar de lucht begint: boven zee of boven land. Alleen de bijbehorende luchtvochtigheid wordt gebruikt. De begintemperatuur geldt op die plek. Wolken, pakkettemperatuur en neerslag zijn uitkomsten.</p><p>Neerslagefficiëntie is het gekozen deel van het nieuwe condensaat dat uitregent (0–1). Het is geen verdampingsknop. Zonder windsnelheid en tijdstappen geeft dit model geen neerslag in mm per uur.</p><p>Windsnelheid, verdamping, vegetatie en bodem zijn geen instelbare modelvariabelen: daarvoor ontbreekt een betrouwbaar rekenmodel.</p>';controls.after(info);
  const proces=document.createElement('details');proces.id='waterprocessen';
  proces.innerHTML=`<summary>Procespijlen en labels</summary><p>Blauwe pijlen: water. Groene pijlen: planten. De pijl toont de richting, geen hoeveelheid. Waterdamp is onzichtbaar.</p><div class="wl-procestabel"><span>Proces</span><span>Pijl</span><span>Label</span>${PROCESSEN.map(p=>`<span>${p.naam}<small>${p.soort}</small></span><label><input type="checkbox" data-pijl="${p.id}" aria-label="Pijl ${p.naam}" ${keuzes[p.id].pijl?'checked':''}></label><label><input type="checkbox" data-label="${p.id}" aria-label="Label ${p.naam}"></label>`).join('')}</div><p>Condensatie en neerslag verschijnen alleen waar de berekening ze ondersteunt. Pijlen en labels werken los van elkaar.</p>`;
  proces.addEventListener('change',e=>{const id=e.target.dataset.pijl||e.target.dataset.label;if(id){keuzes[id][e.target.dataset.pijl?'pijl':'label']=e.target.checked;render();}});
  $('#beeldkeuzes').prepend(proces);
  // De oude gecombineerde illustratiegroep blijft beschikbaar voor A2-regressie,
  // maar de nieuwe procesbediening werkt onafhankelijk daarvan.
  const pauze=document.createElement('button');pauze.type='button';pauze.className='ol-btn-ghost';pauze.id='kring-pauze';pauze.textContent='Pijlanimatie pauzeren';pauze.setAttribute('aria-pressed','false');
  pauze.onclick=()=>{const stil=document.body.classList.toggle('wl-kringloop-stil');pauze.setAttribute('aria-pressed',String(stil));pauze.textContent=stil?'Pijlanimatie afspelen':'Pijlanimatie pauzeren';};
  $('#beeldkeuzes').prepend(pauze);
  const legenda=document.createElement('p');legenda.className='wl-legenda';legenda.textContent='Berekend: wolkpositie en neerslag. Schematisch: waterstromen, plantprocessen en wolkomvang.';$('#scene').after(legenda);
}
export function updateWaterkringloop(res) {
  const pijlen=PROCESSEN.filter(p=>keuzes[p.id].pijl).map(p=>p.naam).join(', ')||'geen';
  $('#scene-beschrijving').textContent=`Wolken en neerslag volgen de berekening. Verdamping, afstroming, infiltratie, grondwater en transpiratie zijn schematisch. Geselecteerde procespijlen: ${pijlen}. Pijlen tonen een richting, geen hoeveelheid. Waterdamp is onzichtbaar.`;
  for(const input of document.querySelectorAll('[data-invoer]')) {
    const id=input.dataset.invoer;input.value=extraInvoer[id];$('#uit-'+id).textContent=fmt(extraInvoer[id])+' '+input.dataset.eenheid;
    input.disabled=id==='rv'?res.invoer.wind==='aflandig':id==='rvLand'?res.invoer.wind==='aanlandig':false;
  }
  const past=[500,3000].includes(res.invoer.berghoogte);
  if(past)tekenKringloop($('#scene'),res,keuzes);
  // Ook tussenhoogtes behouden een expliciet schematisch procesbeeld, naast
  // de bestaande exact berekende doorsnede. Geen onjuiste illustratievariant.
  let schema=$('#kringloop-schema');
  if(!schema){schema=document.createElementNS('http://www.w3.org/2000/svg','svg');schema.id='kringloop-schema';schema.setAttribute('viewBox','0 0 1600 900');schema.setAttribute('role','img');schema.setAttribute('aria-label','Schematische waterkringloop: zee links, land rechts, ondergrond onderaan. Procesrichtingen zonder hoeveelheden.');$('#modelweergave').after(schema);}
  schema.style.display=past?'none':'block';
  if(!past){schema.innerHTML='<path d="M 0 650 H 1600 V 900 H 0Z" fill="#e9dfcb"/><path d="M 0 650 H 380 V 830 H 0Z" fill="#b9dfeb"/><text x="80" y="705" font-size="38">Zee</text><text x="1150" y="705" font-size="38">Land</text><text x="1150" y="870" font-size="38">Ondergrond</text>';tekenKringloop(schema,res,keuzes);}
}
export function waterPaneel(res,tab,onderdeel='') {
  const p=$('#paneel');
  if(vorigeTab)for(const d of p.querySelectorAll('details[id]'))openDetails.set(vorigeTab+':'+d.id,d.open);
  vorigeTab=tab;
  const o=OEFENINGEN[vraag];
  const keuzeNiveau=`<label for="informatieniveau">Hoeveel uitleg?</label><select id="informatieniveau">${[['eenvoudig','Kort en eenvoudig'],['basis','Basis'],['verbanden','Verbanden'],['verdieping','Verdieping']].map(([id,naam])=>`<option value="${id}" ${id===niveau?'selected':''}>${naam}</option>`).join('')}</select>`;
  let inhoud;
  if(tab==='uitleg') inhoud=`<h2>Water blijft onderweg</h2><p>${NIVEAUS[niveau]}</p><div class="ol-row"><button type="button" class="ol-btn" id="voorbeeld-vochtig">Vochtige lucht bij een berg</button><button type="button" class="ol-btn-ghost" id="voorbeeld-droog">Vergelijk met droge lucht</button></div><p>Voorspel eerst. Bekijk daarna de wolken en berekende neerslag bij beide voorbeelden. De voorbeeldknop verandert de instellingen bewust; een tabwissel doet dat niet.</p><details id="procesinformatie"><summary>Informatie over de processen</summary>${PROCESSEN.map(pr=>`<h3>${pr.naam} · ${pr.soort}</h3><p>${pr.tekst}</p>`).join('')}</details>`;
  else if(tab==='oefenen') inhoud=`<h2>Voorspel en onderzoek</h2><p>Opdracht ${vraag+1} van ${OEFENINGEN.length}</p><fieldset><legend>${o.vraag}</legend>${o.antwoorden.map((a,i)=>`<label class="wl-antwoord"><input type="radio" name="voorspelling" value="${i}" ${antwoord===i?'checked':''}>${a}</label>`).join('')}</fieldset><div class="ol-row"><button type="button" class="ol-btn" id="controleer">Controleer</button><button type="button" class="ol-btn-ghost" id="hint">Hint</button><button type="button" class="ol-btn-ghost" id="opnieuw">Opnieuw</button><button type="button" class="ol-btn-ghost" id="volgende-opdracht">Volgende</button></div><div role="status" id="oefenfeedback">${bericht?`<p><strong>${bericht.oordeel}</strong> ${bericht.tekst}</p>`:''}</div><button type="button" class="ol-btn-ghost" id="onderzoek">Stel de situatie in</button><p>${geprobeerd?'De opdrachtsituatie is ingesteld. Verander één instelling en controleer je verklaring.':'Voorspel voordat je de opdrachtsituatie instelt. Je eigen instellingen blijven staan tot je op de knop klikt.'}</p>`;
  else inhoud=`<h2>Onderzoek zelf</h2><p>Verander één instelling. Wat verwacht je bij de volgende stap? Vergelijk je voorspelling met de wolken en waarden.</p><p>${NIVEAUS[niveau]}</p><details id="onderzoekideeen"><summary>Ideeën voor een onderzoek</summary><p>Vergelijk 10% en 95% luchtvochtigheid. Draai de wind om. Verhoog de begintemperatuur bij dezelfde luchtvochtigheid. Welke uitkomst verandert?</p></details>`;
  p.innerHTML=`${onderdeel}${keuzeNiveau}${inhoud}<details id="berekende-waarden"><summary>Berekende modelwaarden</summary><dl class="wl-uitkomst"><dt>Temperatuur top</dt><dd>${fmt(res.samenvatting.tempTop)} °C</dd><dt>Neerslag totaal</dt><dd>${fmt(res.samenvatting.regenTotaal)} g/kg lucht</dd><dt>Temperatuur einde</dt><dd>${fmt(res.samenvatting.tempEind)} °C</dd></dl><p>Geen tijdmodel, geen regenhoeveelheid in millimeters. Sneeuw is een temperatuurindicatie zonder berekende ijsfase.</p></details>`;
  for(const d of p.querySelectorAll('details[id]'))d.open=openDetails.get(tab+':'+d.id)||false;
  $('#informatieniveau').onchange=e=>{niveau=e.target.value;herteken();$('#informatieniveau').focus();};
  if(tab==='uitleg') {
    $('#voorbeeld-vochtig').onclick=()=>{Object.assign(extraInvoer,{temperatuur:15,rv:95,efficientie:1});wijzig({berg:3000,wind:'aanlandig'});};
    $('#voorbeeld-droog').onclick=()=>{extraInvoer.rv=10;wijzig({berg:3000,wind:'aanlandig'});};
  }
  if(tab==='oefenen') {
    p.querySelectorAll('[name=voorspelling]').forEach(r=>r.onchange=()=>{antwoord=+r.value;bericht=null;$('#oefenfeedback').textContent='';});
    const vernieuw=()=>{herteken();$('#controleer').focus();};
    const toonFeedback=()=>{$('#oefenfeedback').innerHTML=`<p><strong>${bericht.oordeel}</strong> ${bericht.tekst}</p>`;};
    $('#controleer').onclick=()=>{bericht=feedback(vraag,antwoord);toonFeedback();};
    $('#hint').onclick=()=>{bericht={oordeel:'! Hint.',tekst:o.hint};toonFeedback();};
    $('#opnieuw').onclick=()=>{antwoord=null;bericht=null;geprobeerd=false;vernieuw();};
    $('#volgende-opdracht').onclick=()=>{vraag=(vraag+1)%OEFENINGEN.length;antwoord=null;bericht=null;geprobeerd=false;vernieuw();};
    $('#onderzoek').onclick=()=>{geprobeerd=true;Object.assign(extraInvoer,o.invoer);delete extraInvoer.berghoogte;delete extraInvoer.wind;wijzig({berg:o.invoer.berghoogte,wind:o.invoer.wind});};
  }
}
