import {koppelGrafiek} from './watergrafiek.mjs';
import {WATERPROFIELEN,waterProfiel} from './regionale-profielen.mjs';
import {herstelOnderzoek,berekenOnderzoek,variabelenVoor,VARIABELEN,standaardWaarde} from './regionaal-onderzoek.mjs';
const getal=v=>Math.round(v).toLocaleString('nl-NL');
const waarde=v=>v.toLocaleString('nl-NL',{maximumFractionDigits:1});
export function vergelijkWater(links,linksInstelling,rechts,rechtsInstelling){
 const maak=(id,raw)=>{const s=herstelOnderzoek(id,raw),r=berekenOnderzoek(id,s).gewijzigd;return {id,toestand:s,reeks:r,profiel:waterProfiel(id,s.seizoen)};};
 return {links:maak(links,linksInstelling),rechts:maak(rechts,rechtsInstelling)};
}
export function koppelWaterVergelijking(host,linksId,rechtsId,{leesLinks,leesRechts,opslaan,seizoen}){
 let s=herstelOnderzoek(rechtsId,leesRechts());const $=q=>host.querySelector(q);
 host.innerHTML=`<h3>Vergelijk twee onderwijsmodellen</h3><p>Links volgt je onderzoek hierboven. Pas rechts één variabele aan. Beide regio’s rekenen over 30 dagen, elk met hun eigen expliciete beginvoorraad. De getallen zijn onderwijsuitkomsten, geen gemeten regionale verschillen.</p>
 <div class="water-bediening"><label>Seizoen rechts <select id="water-rechts-seizoen">${Object.entries(WATERPROFIELEN[rechtsId].seizoenen).map(([k,p])=>`<option value="${k}">${p.naam}</option>`).join('')}</select></label>
 <label>Variabele rechts <select id="water-rechts-variabele">${Object.entries(variabelenVoor(rechtsId)).map(([k,v])=>`<option value="${k}">${v.naam}</option>`).join('')}</select></label>
 <label for="water-rechts-schuif">Nieuwe waarde rechts <output id="water-rechts-waarde" for="water-rechts-schuif"></output><input type="range" id="water-rechts-schuif"></label><button type="button" id="water-rechts-herstel">Herstel rechts</button></div>
 <p id="water-vergelijk-keuzes"></p><table class="atlas-processen" id="water-vergelijk-tabel"></table>
 <section id="water-vergelijk-grafiek"></section><p>Verschillende beginvoorraden en aannames beïnvloeden de uitkomst. Houd daarmee rekening bij je verklaring. De klimaatvergelijking hieronder gebruikt andere bronnen en een andere tijdschaal.</p>`;
 let grafiek=null;
 function invoer(){
  const v=VARIABELEN[s.variabele],slider=$('#water-rechts-schuif');
  $('#water-rechts-seizoen').value=s.seizoen;$('#water-rechts-variabele').value=s.variabele;
  for(const [k,a] of Object.entries({min:v.min,max:v.max,step:v.stap}))slider.setAttribute(k,a);slider.value=s.waarde;
  slider.setAttribute('aria-label',v.naam+' rechts in '+v.eenheid);slider.setAttribute('aria-valuetext',waarde(s.waarde)+' '+v.eenheid);
  $('#water-rechts-waarde').textContent=waarde(s.waarde)+' '+v.eenheid;
 }
 function ververs(){
  const {links:a,rechts:b}=vergelijkWater(linksId,leesLinks(),rechtsId,s);
  grafiek?.ververs();
  const omschrijf=x=>`${WATERPROFIELEN[x.id].naam}: ${x.profiel.naam}; ${VARIABELEN[x.toestand.variabele].naam.toLowerCase()} ${waarde(x.toestand.waarde)} ${VARIABELEN[x.toestand.variabele].eenheid}`;
  $('#water-vergelijk-keuzes').textContent=omschrijf(a)+'. '+omschrijf(b)+'.';
  const regels=[['Neerslag (30 d)',x=>x.reeks.totaal.neerslag,'mm'],['Verdamping (30 d)',x=>x.reeks.totaal.verdamping,'mm'],['Vegetatie',x=>x.reeks.dagen[0].parameters.vegetatie*100,'%'],['Bodemwater, begin',x=>x.reeks.begin.bodem,'mm'],['Bodemwater, einde',x=>x.reeks.eind.bodem,'mm'],['Afvoer boven (30 d)',x=>x.reeks.totaal.afstroming,'mm'],['Afvoer via grond (30 d)',x=>x.reeks.totaal.grondwaterstroming,'mm'],['Sneeuw, einde',x=>x.reeks.eind.sneeuw,'mm water'],['Smelt (30 d)',x=>x.reeks.totaal.smelt,'mm water'],['Verschil in opslag (30 d)',x=>x.reeks.balans.opslag,'mm']];
  $('#water-vergelijk-tabel').innerHTML=`<caption>Berekend onderwijsmodel · afgerond op hele mm, geen lokale meting</caption><thead><tr><th scope="col">Kenmerk</th><th scope="col">${linksId==='groenland'?'Groenland':WATERPROFIELEN[linksId].naam}</th><th scope="col">${rechtsId==='groenland'?'Groenland':WATERPROFIELEN[rechtsId].naam}</th></tr></thead><tbody>${regels.map(([n,f,u])=>`<tr><th scope="row">${n}</th><td>${getal(f(a))} ${u}</td><td>${getal(f(b))} ${u}</td></tr>`).join('')}</tbody>`;
 }
 function verander(){invoer();opslaan({...s});ververs();}
 $('#water-rechts-variabele').onchange=e=>{s.variabele=e.target.value;s.waarde=standaardWaarde(rechtsId,s.seizoen,s.variabele);verander();};
 $('#water-rechts-seizoen').onchange=e=>{s.seizoen=e.target.value;s.waarde=standaardWaarde(rechtsId,s.seizoen,s.variabele);verander();seizoen(s.seizoen);};
 $('#water-rechts-schuif').oninput=e=>{s.waarde=+e.target.value;verander();};
 $('#water-rechts-herstel').onclick=()=>{s.waarde=standaardWaarde(rechtsId,s.seizoen,s.variabele);verander();};
 invoer();ververs();grafiek=koppelGrafiek($('#water-vergelijk-grafiek'),()=>{const r=vergelijkWater(linksId,leesLinks(),rechtsId,s);return [r.links.reeks,r.rechts.reeks];},[WATERPROFIELEN[linksId].naam,WATERPROFIELEN[rechtsId].naam]);return {ververs};
}
