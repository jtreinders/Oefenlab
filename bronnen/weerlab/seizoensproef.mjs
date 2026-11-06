import {waterTraject,waterReeks} from './kern/regionaal-water.mjs';
import {waterProfiel} from './regionale-profielen.mjs';
import {koppelGrafiek} from './watergrafiek.mjs';
export function berekenDooi(id,dooidag=16){
 if(!['canada','groenland'].includes(id))throw new RangeError('Geen sneeuwproef voor deze regio');
 if(!Number.isInteger(dooidag)||dooidag<1||dooidag>30)throw new RangeError('Dooidag: 1–30');
 const p=waterProfiel(id,'winter');
 return {standaard:waterReeks(p.voorraad,p.parameters),gewijzigd:waterTraject(p.voorraad,Array.from({length:30},(_,i)=>({...p.parameters,temperatuur:i+1<dooidag?p.parameters.temperatuur:5})))};
}
export function koppelSeizoensproef(host,id,raw,opslaan){
 let dag=Number.isInteger(raw)&&raw>=1&&raw<=30?raw:16,r=berekenDooi(id,dag);
 host.innerHTML=`<details><summary>Doorlopend onderzoek: winter naar dooi</summary>
 <p>Voorspel: valt de grootste afvoer vóór of na het begin van de dooi? Verander de dooidag en vergelijk sneeuwvoorraad, smeltwater en afvoer.</p>
 <label>Begin dooi op dag <output data-dooidag></output><input data-dooischuif type="range" min="1" max="30" step="1" aria-label="Eerste dag met dooi"></label>
 <p>Beide reeksen starten met dezelfde wintervoorraad. Bij Winter blijft de wintertemperatuur gelden. Bij Dooi wordt het vanaf de gekozen dag 5 °C. Voorraden lopen zonder reset door; neerslag en verdampingsvraag blijven gelijk. Dit is een opgelegde overgang, geen berekend voorjaar of klimaatvoorspelling. Dit afzonderlijke onderzoek verandert de proef en het landschap hierboven niet.</p>
 <div data-dooigrafiek></div><p data-dooibalans role="status"></p>
 ${id==='groenland'?'<p><strong>Bestaand landijs blijft buiten de berekening.</strong> Alleen seizoenssneeuw smelt. Smeltwater komt tijdelijk in de oppervlaktevoorraad en voert richting zee af. De ijskap kan in deze proef niet verdwijnen; er is geen berekende ijsmassa, ijsstroming of oud-ijsverlies.</p>':'<p>Het model berekent geen bevroren bodem. In werkelijkheid kan vorst infiltratie beperken; trek daaruit geen conclusie met deze proef.</p>'}
 </details>`;
 const slider=host.querySelector('input'),uit=host.querySelector('output');slider.value=dag;
 const grafiek=koppelGrafiek(host.querySelector('[data-dooigrafiek]'),()=>[r.standaard,r.gewijzigd],['Winter','Dooi']);
 const select=host.querySelector('[data-grafiekkeuze]');select.value='sneeuw';select.dispatchEvent(new Event('change'));
 function meld(){uit.textContent=dag;slider.setAttribute('aria-valuetext','Dag '+dag+', daarna 5 graden Celsius');host.querySelector('[data-dooibalans]').textContent=`Dooi, 30 dagen: ${r.gewijzigd.totaal.smelt.toLocaleString('nl-NL',{maximumFractionDigits:1})} mm smeltwater; ${r.gewijzigd.totaal.afvoer.toLocaleString('nl-NL',{maximumFractionDigits:1})} mm afvoer. De onafgeronde balans sluit. Smelt is een interne overdracht, geen extra neerslag.`;}
 slider.oninput=()=>{dag=+slider.value;r=berekenDooi(id,dag);grafiek.ververs();meld();opslaan(dag);};meld();
}
