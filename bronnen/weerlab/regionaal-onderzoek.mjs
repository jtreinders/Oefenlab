import {koppelSeizoensproef} from './seizoensproef.mjs';
import {koppelGrafiek,GRAFIEKEN} from './watergrafiek.mjs';
import {herstelOpdrachten,koppelOpdrachten} from './didactiek/regionaal-onderzoek.mjs';
// Onderzoeksbediening los van atlas en landschap; alleen in expliciete proefmodus.
import {waterReeks} from './kern/regionaal-water.mjs';
import {WATERPROFIELEN,waterProfiel} from './regionale-profielen.mjs';
export const VARIABELEN=Object.freeze({
 neerslag:{naam:'Neerslag',eenheid:'mm per dag',min:0,max:100,stap:.5,factor:1},
 vegetatie:{naam:'Vegetatiebedekking',eenheid:'%',min:0,max:100,stap:1,factor:100},
 temperatuur:{naam:'Temperatuur (sneeuw en dooi)',eenheid:'°C',min:-40,max:15,stap:1,factor:1},
 beginbodem:{naam:'Beginvoorraad bodemwater',eenheid:'mm',min:0,max:150,stap:1,factor:1},
 doorlatendheid:{naam:'Bodemdoorlatendheid',eenheid:'mm per dag',min:0,max:100,stap:1,factor:1}
});
export function variabelenVoor(id){
 const ids=id==='groenland'?['neerslag','temperatuur']:id==='canada'?Object.keys(VARIABELEN):['neerslag','vegetatie','doorlatendheid','beginbodem'];
 return Object.fromEntries(ids.map(k=>[k,VARIABELEN[k]]));
}
export function standaardWaarde(id,seizoen,variabele){
 const p=waterProfiel(id,seizoen);
 return variabele==='beginbodem'?p.voorraad.bodem:p.parameters[variabele]*VARIABELEN[variabele].factor;
}
export const GROEPEN=Object.freeze({atmosfeer:'Atmosfeer',oppervlak:'Oppervlak',bodem:'Bodem en grondwater',vegetatie:'Vegetatie',sneeuw:'Sneeuw en ijs'});
export const PROCESSEN=Object.freeze([
 {id:'waterverdamping',naam:'Verdamping van water',groep:'oppervlak',pad:'M 610 660 Q 540 520 570 375'},
 {id:'bodemverdamping',naam:'Verdamping uit bodem',groep:'bodem',pad:'M 1460 795 Q 1510 650 1460 540'},
 {id:'transpiratie',naam:'Transpiratie door planten',groep:'vegetatie',pad:'M 1200 565 Q 1120 440 1180 320'},
 {id:'condensatie',naam:'Condensatie en wolken',groep:'atmosfeer',pad:'M 720 315 Q 800 220 900 295',schematisch:true},
 {id:'regen',naam:'Regen',groep:'atmosfeer',pad:'M 400 315 L 420 555'},
 {id:'infiltratie',naam:'Infiltratie in bodem',groep:'bodem',pad:'M 1080 770 L 1080 850'},
 {id:'afstroming',naam:'Oppervlakkige afstroming',groep:'oppervlak',pad:'M 330 750 Q 520 720 700 710'},
 {id:'grondwaterstroming',naam:'Afvoer grond',groep:'bodem',pad:'M 480 875 L 850 875'},
 {id:'sneeuwval',naam:'Sneeuwval',groep:'sneeuw',pad:'M 950 310 L 970 550'},
 {id:'smelt',naam:'Smeltwater',groep:'sneeuw',pad:'M 1000 650 Q 1050 710 1200 740'}
]);
// Elke pijl begint en eindigt bij het juiste deel van het getekende landschap (beeldvlak 1600 × 900).
export const EIGEN_ROUTES=Object.freeze({
 // Rivier van links naar rechts, bos eromheen; water uit het bos loopt naar de rivier.
 amazone:{waterverdamping:'M 560 600 Q 500 490 530 390',bodemverdamping:'M 1460 825 Q 1510 690 1460 560',transpiratie:'M 760 720 Q 690 580 730 440',condensatie:'M 690 340 Q 760 230 870 225',regen:'M 230 290 L 250 500',infiltratie:'M 1080 800 L 1080 872',afstroming:'M 250 770 Q 330 710 370 635',grondwaterstroming:'M 480 880 L 850 880'},
 // Het droge rivierdal (wadi) loopt van het plateau naar voren; alleen daar groeien struiken en stroomt water na een bui.
 sahara:{waterverdamping:'M 470 660 Q 400 530 430 400',bodemverdamping:'M 1250 720 Q 1300 590 1250 460',transpiratie:'M 690 720 Q 760 580 720 440',condensatie:'M 860 330 Q 940 220 1050 270',regen:'M 200 250 L 220 480',infiltratie:'M 1080 805 L 1080 875',afstroming:'M 462 520 Q 480 570 465 620 T 520 725 L 660 795',grondwaterstroming:'M 300 880 L 700 880'},
 // De helling ligt rechts en de zee links. Water volgt de getekende beek en het grondwater naar zee.
 griekenland:{waterverdamping:'M 380 640 Q 310 510 350 375',transpiratie:'M 1180 710 Q 1120 560 1160 400',condensatie:'M 470 330 Q 560 210 690 260',regen:'M 780 280 L 795 500',afstroming:'M 936 480 Q 925 575 862 650 T 735 785 L 640 800',grondwaterstroming:'M 850 875 L 370 875'},
 // Meren tussen naaldbos: verdamping boven het meer, transpiratie boven het bos.
 canada:{waterverdamping:'M 1130 590 Q 1060 450 1100 320',bodemverdamping:'M 1490 820 Q 1540 690 1500 560',transpiratie:'M 890 680 Q 830 530 870 400',condensatie:'M 580 350 Q 640 250 740 250',regen:'M 280 270 L 295 480',infiltratie:'M 1080 790 L 1080 868',afstroming:'M 180 700 Q 280 700 400 735',grondwaterstroming:'M 480 880 L 850 880',sneeuwval:'M 1370 260 L 1385 480',smelt:'M 1420 660 Q 1320 625 1210 635'}});
// Kleur per soort stroom; het nummer en de naam staan in de legenda, dus kleur is nooit de enige aanwijzing.
export const SOORTEN=Object.freeze({damp:{naam:'waterdamp in de lucht',kleur:'#6a3d9a'},neerslag:{naam:'neerslag',kleur:'#165e8c'},stroming:{naam:'water over de grond',kleur:'#0b6b5d'},bodem:{naam:'water in de bodem',kleur:'#8a3b12'}});
const SOORT={waterverdamping:'damp',bodemverdamping:'damp',transpiratie:'damp',condensatie:'damp',regen:'neerslag',sneeuwval:'neerslag',afstroming:'stroming',smelt:'stroming',infiltratie:'bodem',grondwaterstroming:'bodem'};
export const soortVan=id=>SOORT[id];
/** Dikte van de pijl: loopt op met de hoeveelheid water op die dag, met een grens. */
export const pijlDikte=mm=>Math.round((5+Math.min(12,2.6*Math.sqrt(Math.max(0,mm))))*10)/10;
export const procesPad=(id,p)=>EIGEN_ROUTES[id]?.[p.id]??p.pad;
const getal=v=>Math.round(v).toLocaleString('nl-NL');
const waardeTekst=v=>v.toLocaleString('nl-NL',{maximumFractionDigits:1});
export function herstelOnderzoek(id,bewaard={}){
 const profiel=WATERPROFIELEN[id];if(!profiel)throw new RangeError('Geen onderzoeksprofiel');
 const seizoen=Object.hasOwn(profiel.seizoenen,bewaard?.seizoen)?bewaard.seizoen:Object.keys(profiel.seizoenen)[0];
 const p=waterProfiel(id,seizoen),variabele=Object.hasOwn(variabelenVoor(id),bewaard?.variabele)?bewaard.variabele:'neerslag',v=VARIABELEN[variabele];
 const waarde=typeof bewaard?.waarde==='number'&&Number.isFinite(bewaard.waarde)&&bewaard.waarde>=v.min&&bewaard.waarde<=v.max?bewaard.waarde:standaardWaarde(id,seizoen,variabele);
 const lagen={},processen={};
 for(const k of Object.keys(GROEPEN))lagen[k]=bewaard?.lagen?.[k]!==false;
 for(const p of PROCESSEN)processen[p.id]=bewaard?.processen?.[p.id]!==false;
 return {onderzoeksvraag:typeof bewaard?.onderzoeksvraag==='string'?bewaard.onderzoeksvraag.slice(0,2000):'',vrijeConclusie:typeof bewaard?.vrijeConclusie==='string'?bewaard.vrijeConclusie.slice(0,2000):'',grafiek:Object.hasOwn(GRAFIEKEN,bewaard?.grafiek)?bewaard.grafiek:'bodem',dooidag:Number.isInteger(bewaard?.dooidag)&&bewaard.dooidag>=1&&bewaard.dooidag<=30?bewaard.dooidag:16,seizoen,variabele,waarde,lagen,processen,opdrachten:herstelOpdrachten(bewaard?.opdrachten),pauze:bewaard?.pauze===true,dag:Number.isInteger(bewaard?.dag)&&bewaard.dag>=1&&bewaard.dag<=30?bewaard.dag:1};
}
// Begrensde gedeelde cache: dag, pijlen en pauze veranderen geen dagreeks.
const reeksen=new Map(),standaardreeksen=new Map();
const vries=o=>{if(o&&typeof o==='object'&&!Object.isFrozen(o)){Object.values(o).forEach(vries);Object.freeze(o);}return o;};
export function berekenOnderzoek(id,toestand){
 const s=herstelOnderzoek(id,toestand),p=waterProfiel(id,s.seizoen),v=VARIABELEN[s.variabele];
 const key=JSON.stringify([id,s.seizoen,s.variabele,s.waarde]);
 if(reeksen.has(key)){const r=reeksen.get(key);reeksen.delete(key);reeksen.set(key,r);return r;}
 const voorraad=s.variabele==='beginbodem'?{...p.voorraad,bodem:s.waarde}:p.voorraad;
 const parameters=s.variabele==='beginbodem'?p.parameters:{...p.parameters,[s.variabele]:s.waarde/v.factor};
 const profielKey=id+'|'+s.seizoen;
 if(!standaardreeksen.has(profielKey))standaardreeksen.set(profielKey,vries(waterReeks(p.voorraad,p.parameters)));
 const standaard=standaardreeksen.get(profielKey);
 const gewijzigd=s.waarde===standaardWaarde(id,s.seizoen,s.variabele)?standaard:vries(waterReeks(voorraad,parameters));
 const r=vries({standaard,gewijzigd});
 reeksen.set(key,r);if(reeksen.size>16)reeksen.delete(reeksen.keys().next().value);
 return r;
}
const REGIO_UITLEG=Object.freeze({amazone:'In deze natte proef gaat veel regen de bodem in. Planten nemen bodemwater op en geven het als waterdamp af: transpiratie. Minder bedekking kan de verdeling tussen verdamping, opslag en afvoer veranderen. Neerslag blijft opgelegd; de invloed van bos op echte regen is complex.',sahara:'Potentiële evapotranspiratie is de mogelijke verdamping bij voldoende water. Werkelijke evapotranspiratie is het berekende waterverlies. In deze droge proef beperkt vooral het wateraanbod de werkelijke verdamping. Ook droge grond kan afstroming geven als regen sneller aankomt dan water infiltreert.',griekenland:'Een mediterrane zomer heeft hier weinig regen en een hoge verdampingsvraag. De bodemvoorraad kan daardoor afnemen. In het wintervoorbeeld valt meer regen en is de vraag lager. Deze seizoensvoorbeelden hebben eigen beginvoorraden: wisselen start een nieuwe proef, geen doorlopend jaar.',canada:'Bij kou valt neerslag als sneeuw. Die voorraad bewaart water tot dooi. Smeltwater kan infiltreren, tijdelijk opgeslagen blijven of afvoeren. De afzonderlijke winter-dooiproef geeft voorraden zonder reset door. Bevroren bodem ontbreekt in dit model.',groenland:'Seizoenssneeuw ligt boven bestaand landijs. De proef rekent alleen aan deze sneeuw en tijdelijk vloeibaar water. Smeltwater kan richting zee afvoeren. De massa en het smelten van oud landijs worden niet berekend; deze proef voorspelt geen verdwijnen van de ijskap.'});
export function koppelOnderzoek(host,scenevak,id,bewaard,opslaan,kiesSeizoen=()=>{},kiesVergelijking=()=>{},leesVergelijking=()=>({actief:true,toestand:{}})){
 const s=herstelOnderzoek(id,bewaard),$=q=>host.querySelector(q),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const overlay=document.createElementNS('http://www.w3.org/2000/svg','svg');overlay.setAttribute('viewBox','0 0 1600 900');overlay.classList.add('water-overlay');overlay.setAttribute('role','img');overlay.setAttribute('aria-label','Schematische procespijlen bij de berekende dag. Richting en plaats zijn getekend; geen stroomsnelheid.');scenevak.append(overlay);
 const legenda=document.createElement('div');legenda.className='water-legenda';scenevak.after(legenda);const smal=matchMedia('(max-width: 600px)');
 host.innerHTML=`<h3>Onderzoek de waterbalans · proef</h3>
 <p>Voorspel eerst wat verandert. Vergelijk steeds dezelfde <strong>30 dagen</strong> met één aangepaste variabele. De getallen zijn berekend met een <strong>vereenvoudigd onderwijsmodel</strong>; geen metingen of weersvoorspelling. Het landschap blijft een getekend decor; de zichtbare bomen veranderen niet mee.</p><p class="atlas-tip">Dit zijn gekozen natte, droge, warme of koude perioden, geen gemiddelde maand op de kaartlocatie. Ook het beginwater is gekozen. Wisselen van seizoen start een nieuwe beginsituatie.</p>
 ${Object.keys(WATERPROFIELEN[id].seizoenen).length>1?`<label>Seizoensvoorbeeld <select id="water-seizoen">${Object.entries(WATERPROFIELEN[id].seizoenen).map(([k,p])=>`<option value="${k}">${p.naam}</option>`).join('')}</select></label>`:''}
 <section id="water-uitleg"><h3>De processen in deze regio</h3><p>${REGIO_UITLEG[id]}</p><p>Infiltratie betekent dat water vanaf het oppervlak de bodem in gaat. Percolatie is doorsijpelen van bodemwater naar grondwater. Deze stromen verplaatsen water binnen het gebied; ze maken geen water aan.</p></section><section id="water-vrij"><p><strong>Vrij proberen: geen opgaven en geen score.</strong> Formuleer je vraag, voorspel een gevolg en verander één variabele. Vergelijk Basis en Nieuw. Gebruik twee berekende waarden in je conclusie.</p><details><summary>Hulp bij mijn onderzoek</summary><p>Kies één variabele onder dit vak. Basis blijft het standaardvoorbeeld; Nieuw rekent met jouw keuze. Kies bij de tijdgrafiek een passende uitkomst. Schrijf: “Bij … verandert … van … naar … mm, doordat … . Het model laat … weg.”</p></details><label>Mijn onderzoeksvraag <textarea id="water-eigenvraag" rows="2" maxlength="2000"></textarea></label><label>Mijn conclusie en modelgrens <textarea id="water-vrijeconclusie" rows="3" maxlength="2000"></textarea></label></section><div class="water-bediening"><label>Onderzoek één variabele <select id="water-variabele">${Object.entries(variabelenVoor(id)).map(([k,v])=>`<option value="${k}">${v.naam}</option>`).join('')}</select></label>
 <label id="water-label" for="water-schuif">Nieuwe waarde <output id="water-waarde" for="water-schuif"></output><input id="water-schuif" type="range"></label>
 <button type="button" id="water-herstel">Herstel standaardwaarden</button></div>
 <p id="water-uitgangspunt"></p>${id==='groenland'?'<p><strong>Ijskapgrens:</strong> alleen een voorbeeldvoorraad seizoenssneeuw en tijdelijk smeltwater. Geen bodemwater, grondwater of smelten van oud landijs. Een positieve temperatuur is een opgelegde warme situatie buiten het normale ijsklimaat.</p>':''}<p id="water-feedback" role="status"></p>
 <div class="water-bediening"><label for="water-dag">Bekijk dag <output id="water-daguit" for="water-dag"></output><input type="range" id="water-dag" min="1" max="30" step="1"></label><button type="button" id="water-pauze" aria-pressed="false">Pauzeren</button></div>
 <p class="atlas-bron" id="water-beweging"></p>
 <details><summary>Toon of verberg processen</summary><fieldset class="water-keuzes"><legend>Onderdelen</legend>${Object.entries(GROEPEN).map(([k,n])=>`<label><input type="checkbox" data-watergroep="${k}"> ${n}</label>`).join('')}</fieldset>
 <fieldset class="water-keuzes"><legend>Afzonderlijke processen</legend>${PROCESSEN.map(p=>`<label><input type="checkbox" data-waterproces="${p.id}"> ${p.naam}</label>`).join('')}</fieldset></details>
 <div class="atlas-tabelvak"><table class="atlas-processen" id="water-tabel"></table></div>
 <div class="atlas-tabelvak"><table class="atlas-processen" id="water-voorraad"></table></div>
 <p id="water-balans"></p><section id="water-grafiek"></section><section id="water-seizoensproef"></section><section id="water-opdrachten"></section>
 <details><summary>Voor de docent · aannames en grenzen</summary><p>Alle hoeveelheden zijn millimeters water over het hele modelgebied; 1 mm = 1 liter per m². Dagstappen, vier voorraden: oppervlaktewater, bodemwater, grondwater en sneeuw. De tabel toont afgeronde 30-daagse sommen; de massabalans gebruikt onafgeronde waarden. Afronding kan een klein verschil in de getoonde optelling geven.</p>
 <p>De regio begint met expliciet gekozen onderwijswaarden. Neerslag is opgelegd, niet afgeleid van de jaarlijkse klimaatkaart. Potentiële verdamping is een vaste vraag, geen berekening uit temperatuur. Openwateraandeel verdeelt die vraag; bodemwater begrenst bodemverdamping en transpiratie. Vegetatie verdeelt de vraag over bodemverdamping en transpiratie. Kale bodem heeft hier vraagfactor 0,35 en planten factor 1. Onder 40% van de bodemcapaciteit neemt de werkelijke bodem-ET lineair af. Dit zijn onderwijskeuzes, geen gemeten regiocoëfficiënten. Geen berekende terugkoppeling tussen bos en regen.</p>
 <p>Infiltratie is begrensd door aanbod, doorlatendheid en bodemruimte (capaciteit 150 mm). Dagelijks stroomt 20% van bodemwater boven 60% capaciteit naar grondwater; 80% van resterend oppervlaktewater en 3% van grondwater stroomt uit het gebied. Dit zijn onderwijsparameters, geen lokale bodemmetingen.</p>
 <p>Condensatie en wolken blijven schematisch: het model heeft geen atmosfeervoorraad, convectie of vochttransport. Sneeuw/regenverdeling gebruikt −2/4 °C als onderwijsdrempels; graaddagensmelt maximaal 3 mm water per graad boven nul per dag, begrensd door sneeuwvoorraad (Hock 2003, Journal of Hydrology 282, 104–115). Het model berekent geen bevroren bodem, interceptie, capillaire opstijging, sublimatie, irrigatie, rivieraanvoer van buiten het gebied, diepe aquifers, landijsstroming of energiebalans. Het bestaande rivierbeeld is decoratief, geen berekende waterstand. Pijlen tonen richting, geen schaal of snelheid; hun locatie is schematisch.</p></details>`;
 let opdrachten=null,grafiek=null,laatsteModelKey=null;
 const bewaar=()=>opslaan({...s,lagen:{...s.lagen},processen:{...s.processen}});
 function invoer(){
  const v=VARIABELEN[s.variabele],p=waterProfiel(id,s.seizoen);
  $('#water-variabele').value=s.variabele;
  if($('#water-seizoen'))$('#water-seizoen').value=s.seizoen;
  const slider=$('#water-schuif');for(const [k,a] of Object.entries({min:v.min,max:v.max,step:v.stap,value:s.waarde}))slider.setAttribute(k,a);slider.value=s.waarde;
  slider.setAttribute('aria-label',v.naam+' in '+v.eenheid);slider.setAttribute('aria-valuetext',waardeTekst(s.waarde)+' '+v.eenheid);
  $('#water-waarde').textContent=waardeTekst(s.waarde)+' '+v.eenheid;
  $('#water-uitgangspunt').textContent=`${p.naam}. Standaard ${v.naam.toLowerCase()}: ${waardeTekst(standaardWaarde(id,s.seizoen,s.variabele))} ${v.eenheid}. Verdampingsvraag: ${p.parameters.potentieel} mm per dag (opgelegd). Een andere variabele kiezen herstelt de vorige wijziging.`;
  for(const e of host.querySelectorAll('[data-watergroep]'))e.checked=s.lagen[e.dataset.watergroep];
  for(const e of host.querySelectorAll('[data-waterproces]'))e.checked=s.processen[e.dataset.waterproces];
 }
 function teken(){
  const {standaard:a,gewijzigd:b}=berekenOnderzoek(id,s),d=b.dagen[s.dag-1];
  const regels=[['neerslag','Neerslag'],['potentieel','Potentiële ET (bovengrens)'],['verdampingsvraag','Vraag bij deze bedekking'],['verdamping','Werkelijke evapotranspiratie'],['waterverdamping','Verdamping van water'],['bodemverdamping','Verdamping uit bodem'],['transpiratie','Transpiratie'],['infiltratie','Infiltratie (interne stroom)'],['afstroming','Oppervlakkige afstroming'],['grondwaterstroming','Grondwaterafvoer'],['sneeuwval','Sneeuwval'],['smelt','Smeltwater']];
  $('#water-tabel').innerHTML=`<caption>Berekend onderwijsmodel · 30 dagen, mm water. Basis = standaard; Nieuw = gewijzigde keuze.</caption><thead><tr><th scope="col">Proces</th><th scope="col">Basis</th><th scope="col">Nieuw</th></tr></thead><tbody>${regels.map(([k,n])=>`<tr><th scope="row">${n}</th><td>${getal(a.totaal[k])}</td><td>${getal(b.totaal[k])}</td></tr>`).join('')}</tbody>`;
  const namen={oppervlak:'Oppervlak',bodem:'Bodemwater',grondwater:'Grondwater',sneeuw:'Sneeuw (mm water)'};
  $('#water-voorraad').innerHTML=`<caption>Opslag in mm water · Begin → na 30 dagen. Basis = standaard; Nieuw = gewijzigde keuze.</caption><thead><tr><th scope="col">Voorraad</th><th scope="col">Basis</th><th scope="col">Nieuw</th></tr></thead><tbody>${Object.entries(namen).map(([k,n])=>`<tr><th scope="row">${n}</th><td>${getal(a.begin[k])} → ${getal(a.eind[k])}</td><td>${getal(b.begin[k])} → ${getal(b.eind[k])}</td></tr>`).join('')}</tbody>`;
  const bal=b.balans;
  $('#water-balans').textContent=`Waterbalans gewijzigd, 30 dagen: neerslag ${getal(bal.neerslag)} = verdamping ${getal(bal.verdamping)} + afvoer ${getal(bal.afvoer)} + opslagverandering ${getal(bal.opslag)} mm. De onafgeronde balans sluit.`;
  const verschil=b.balans.afvoer-a.balans.afvoer;
  $('#water-feedback').textContent=s.variabele==='temperatuur'?`Temperatuur verandert hier de verdeling regen/sneeuw en graaddagensmelt. De verdampingsvraag blijft opgelegd. Smelt over 30 dagen: ${getal(b.totaal.smelt)} mm water. Dit model berekent geen bevroren bodem, smeltenergie of landijsverlies.`:s.variabele==='vegetatie'?'Minder vegetatie verlaagt hier de plantvraag en vergroot het onbedekte bodemdeel. De berekende totale verdamping kan veranderen; waterbeschikbaarheid begrenst elk verlies. Bekijk ook bodemvocht en afvoer. Neerslag blijft opgelegd; effecten van worteldiepte ontbreken. De bedekking is een gedachte-experiment: een bos groeit niet in 30 dagen.':`Na 30 dagen is de afvoer ${Math.abs(verschil)<.5?'ongeveer gelijk aan':verschil>0?'hoger dan':'lager dan'} de standaard. Kijk ook naar bodemwater en opslag: water kan infiltreren en tijdelijk worden opgeslagen.`;
  $('#water-dag').value=s.dag;$('#water-daguit').textContent=s.dag;
  $('#water-pauze').setAttribute('aria-pressed',s.pauze?'true':'false');$('#water-pauze').textContent=s.pauze?'Hervatten':'Pauzeren';
  $('#water-beweging').textContent=`Pijlen bij dag ${s.dag}: berekende processen staan alleen aan bij een waterstroom. Condensatie blijft schematisch; wolken zijn geen berekende regenbron.${reduced.matches?' Minder beweging: pijlen staan stil.':''}`;
  // Een unieke marker per soort voorkomt conflicten met kaart-/landschaps-SVG's.
  const zien=PROCESSEN.map((p,i)=>{const mm=d.flux[p.id]||0,actief=p.schematisch?d.flux.neerslag>0:mm>1e-9;return {...p,nr:i+1,mm,aan:actief&&s.lagen[p.groep]&&s.processen[p.id]};});
  const straal=smal.matches?50:24,hoeveel=p=>p.schematisch?'schematisch':`${p.mm<1?'minder dan 1':getal(p.mm)} mm`;
  overlay.innerHTML=`<defs>${Object.entries(SOORTEN).map(([k,v])=>`<marker id="water-pijlpunt-${k}" markerUnits="userSpaceOnUse" markerWidth="46" markerHeight="46" refX="14" refY="22" orient="auto"><path d="M2 3 L40 22 L2 41 Z" fill="${v.kleur}" stroke="#fff" stroke-width="3"/></marker>`).join('')}</defs>${zien.map(p=>{
   const soort=soortVan(p.id),kleur=SOORTEN[soort].kleur,pad=procesPad(id,p),dik=p.schematisch?6:pijlDikte(p.mm),[x,y0]=pad.match(/-?[\d.]+/g).map(Number),y=Math.min(y0,896-straal),v=p.aan?'visible':'hidden';
   return `<path d="${pad}" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="${dik+6}" visibility="${v}"/><path data-waterpijl="${p.id}" d="${pad}" fill="none" stroke="${kleur}" stroke-width="${dik}" stroke-dasharray="14 9" marker-end="url(#water-pijlpunt-${soort})" visibility="${v}" class="${p.schematisch?'water-schematisch':'water-stroom'}"><title>${p.naam}: ${p.schematisch?'schematisch':hoeveel(p)+' op deze dag, afgerond (berekend onderwijsmodel)'}</title></path><g visibility="${v}"><circle cx="${x}" cy="${y}" r="${straal}" fill="${kleur}" stroke="#fff" stroke-width="4"/><text x="${x}" y="${y+straal*.42}" text-anchor="middle" font-size="${straal*1.2}" font-weight="700" fill="#fff">${p.nr}</text></g>`;
  }).join('')}`;
  const rij=zien.filter(p=>p.aan);
  legenda.innerHTML=rij.length?`<p><strong>Pijlen op dag ${s.dag}</strong> · hoe dikker de pijl, hoe meer water</p><ul>${rij.map(p=>`<li><span class="water-nr" style="background:${SOORTEN[soortVan(p.id)].kleur}">${p.nr}</span><span>${p.naam}: ${hoeveel(p)}</span></li>`).join('')}</ul><p class="water-soorten">${Object.entries(SOORTEN).filter(([k])=>rij.some(p=>soortVan(p.id)===k)).map(([,v])=>`<span><i style="background:${v.kleur}"></i>${v.naam}</span>`).join('')}</p>`:`<p><strong>Pijlen op dag ${s.dag}</strong> · er stroomt nu geen water in dit model.</p>`;
  overlay.classList.toggle('water-pauze',s.pauze||reduced.matches);
  const modelKey=JSON.stringify([s.seizoen,s.variabele,s.waarde]);
  if(modelKey!==laatsteModelKey){laatsteModelKey=modelKey;opdrachten?.ververs();grafiek?.ververs();}
  bewaar();
 }
 if($('#water-seizoen'))$('#water-seizoen').onchange=e=>{s.seizoen=e.target.value;s.waarde=standaardWaarde(id,s.seizoen,s.variabele);s.dag=1;invoer();teken();kiesSeizoen(s.seizoen);};
 $('#water-variabele').onchange=e=>{s.variabele=e.target.value;const v=VARIABELEN[s.variabele];s.waarde=standaardWaarde(id,s.seizoen,s.variabele);invoer();teken();};
 $('#water-schuif').oninput=e=>{s.waarde=+e.target.value;invoer();teken();};
 $('#water-herstel').onclick=()=>{s.waarde=standaardWaarde(id,s.seizoen,s.variabele);invoer();teken();};
 $('#water-dag').oninput=e=>{s.dag=+e.target.value;teken();};
 $('#water-pauze').onclick=()=>{s.pauze=!s.pauze;teken();};
 for(const e of host.querySelectorAll('[data-watergroep]'))e.onchange=()=>{s.lagen[e.dataset.watergroep]=e.checked;teken();};
 for(const e of host.querySelectorAll('[data-waterproces]'))e.onchange=()=>{s.processen[e.dataset.waterproces]=e.checked;teken();};
 reduced.addEventListener('change',teken);smal.addEventListener('change',teken);kiesSeizoen(s.seizoen);invoer();teken();
 if(['canada','groenland'].includes(id))koppelSeizoensproef($('#water-seizoensproef'),id,s.dooidag,dag=>{s.dooidag=dag;bewaar();});
 grafiek=koppelGrafiek($('#water-grafiek'),()=>{const r=berekenOnderzoek(id,s);return [r.standaard,r.gewijzigd];},undefined,s.grafiek,keuze=>{s.grafiek=keuze;bewaar();});
 for(const [selector,key] of [['#water-eigenvraag','onderzoeksvraag'],['#water-vrijeconclusie','vrijeConclusie']]){const veld=$(selector);veld.value=s[key];veld.oninput=()=>{s[key]=veld.value;bewaar();};}
 opdrachten=koppelOpdrachten($('#water-opdrachten'),id,s.opdrachten,{lees:()=>s,kies:(variabele,seizoen,vergelijk)=>{if(seizoen){s.seizoen=seizoen;kiesSeizoen(seizoen);}s.variabele=variabele;s.waarde=standaardWaarde(id,s.seizoen,variabele);invoer();teken();if(vergelijk)kiesVergelijking(vergelijk);$('#water-schuif').focus();},reken:v=>{const r=berekenOnderzoek(id,{...s,seizoen:v.seizoen||s.seizoen,variabele:v.variabele,waarde:v.waarde});if(!v.vergelijk)return r;const ref=leesVergelijking(v.vergelijk),rr=berekenOnderzoek(v.vergelijk,ref.toestand);return {referentieGeldig:ref.actief&&JSON.stringify(rr.gewijzigd.begin)===JSON.stringify(rr.standaard.begin)&&JSON.stringify(rr.gewijzigd.dagen[0].parameters)===JSON.stringify(rr.standaard.dagen[0].parameters),standaard:rr.gewijzigd,gewijzigd:r.gewijzigd};},bewaar:o=>{s.opdrachten=o;bewaar();}});
 return ()=>{reduced.removeEventListener('change',teken);overlay.remove();legenda.remove();smal.removeEventListener('change',teken);};
}
