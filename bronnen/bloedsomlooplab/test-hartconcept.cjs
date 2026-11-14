/* Controleer het niet-gepubliceerde hartconcept: node test-hartconcept.cjs */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const svg=fs.readFileSync(path.join(__dirname,'concept-hartdoorsnede.svg'),'utf8');
const html=fs.readFileSync(path.join(__dirname,'hart-preview.html'),'utf8');
const {toestand,PERIOD}=require('./hart-cyclus.js');
const cycleSource=fs.readFileSync(path.join(__dirname,'hart-cyclus.js'),'utf8');
const groups=['bloedvaten','hartwand','holtes','kleppen','peesdraden','papillairspieren','stromingspijlen','labels'];
const vessels=['bovenste-holle-ader','onderste-holle-ader','aorta','longslagader','longaders'];
const cavities=['rechterboezem','rechterkamer','linkerboezem','linkerkamer'];
const valves=['tricuspidalis','mitralis','pulmonalisklep','aortaklep'];
for(const id of [...groups,...vessels,...cavities,...valves]){
 const count=(svg.match(new RegExp('id="'+id+'"','g'))||[]).length;
 assert.equal(count,1,'SVG moet exact één element met id '+id+' bevatten');
}
for(const id of ['tricuspidalis-links','tricuspidalis-rechts','mitralis-links','mitralis-rechts','pulmonalis-links','pulmonalis-rechts','aorta-links','aorta-rechts'])assert.equal((svg.match(new RegExp('id="'+id+'"','g'))||[]).length,1,'Klepblad ontbreekt: '+id);
for(const marker of ['arrow-blue','arrow-red'])assert.match(svg,new RegExp('id="'+marker+'"'));
assert.equal((svg.match(/marker-end="url\(#arrow-(?:blue|red)\)"/g)||[]).length,7,'Elke stroompijl moet een pijlpunt hebben');
for(const id of [...groups,...cavities,...valves])assert.ok(html.includes(id),'Preview mist '+id);
for(const label of ['P-top','QRS','T-top','Boezemsystole','Isovolumetrische kamercontractie','Kameruitdrijving','Isovolumetrische kamerrelaxatie'])assert.ok((html+cycleSource).includes(label),'Tijdlijn mist '+label);
assert.ok(html.includes('blade.setAttribute'),'Klepbladen moeten afzonderlijk kunnen bewegen');
assert.ok(html.includes('HartCyclus.toestand(ms)'),'Preview moet gedeelde fysiologische tijdlijn gebruiken');
assert.equal(PERIOD,800);
for(let t=0;t<PERIOD;t++){
 const x=toestand(t);
 assert.equal(x.avOpen&&x.slagaderOpen,false,'AV- en slagaderkleppen mogen nooit tegelijk openstaan: '+t);
 if(x.isovolumetrischContractie||x.isovolumetrischRelaxatie){
  assert.equal(x.avOpen,false,'AV-kleppen dicht in isovolumetrische fase: '+t);
  assert.equal(x.slagaderOpen,false,'Slagaderkleppen dicht in isovolumetrische fase: '+t);
 }
 assert.equal(x.slagaderOpen,x.uitdrijving,'Uitdrijving vereist open slagaderkleppen: '+t);
}
const boundaries=[
 [0,'Algemene diastole',true,false],
 [129,'Algemene diastole',true,false],
 [130,'Boezemsystole',true,false],
 [299,'Boezemsystole',true,false],
 [300,'Isovolumetrische kamercontractie',false,false],
 [384,'Isovolumetrische kamercontractie',false,false],
 [385,'Kameruitdrijving',false,true],
 [584,'Kameruitdrijving',false,true],
 [585,'Isovolumetrische kamerrelaxatie',false,false],
 [684,'Isovolumetrische kamerrelaxatie',false,false],
 [685,'Algemene diastole',true,false],
 [799,'Algemene diastole',true,false]
];
for(const [t,fase,av,arterial] of boundaries){
 const x=toestand(t);
 assert.equal(x.fase,fase,'Fasegrens '+t);
 assert.equal(x.avOpen,av,'AV-klepgrens '+t);
 assert.equal(x.slagaderOpen,arterial,'Slagaderklepgrens '+t);
}
assert.equal(toestand(-1).t,799);
assert.equal(toestand(1600).t,0);
assert.equal(toestand(800).fase,toestand(0).fase);
assert.throws(()=>toestand(NaN),TypeError);
assert.ok(html.includes('prefers-reduced-motion'),'Preview moet verminderde beweging respecteren');
assert.ok(html.includes("slider.addEventListener('input'"),'Handmatige bediening moet beschikbaar blijven');
assert.ok(!html.includes('innerHTML'),'Geen ongecontroleerde HTML-injectie');
console.log('Hartconcept: SVG-structuur, pijlen, lagen en tijdlijn: OK');
