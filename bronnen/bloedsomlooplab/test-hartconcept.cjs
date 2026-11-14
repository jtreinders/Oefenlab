/* Controleer het niet-gepubliceerde hartconcept: node test-hartconcept.cjs */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const svg=fs.readFileSync(path.join(__dirname,'concept-hartdoorsnede.svg'),'utf8');
const html=fs.readFileSync(path.join(__dirname,'hart-preview.html'),'utf8');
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
for(const label of ['P-top','QRS','T-top','Boezemsystole','Isovolumetrische kamercontractie','Kameruitdrijving','Isovolumetrische kamerrelaxatie'])assert.ok(html.includes(label),'Tijdlijn mist '+label);
assert.ok(html.includes('blade.setAttribute'),'Klepbladen moeten afzonderlijk kunnen bewegen');
assert.ok(html.includes('ms<300||ms>=685'),'AV-kleppen moeten dicht blijven tijdens isovolumetrische ontspanning');
assert.ok(!html.includes('innerHTML'),'Geen ongecontroleerde HTML-injectie');
console.log('Hartconcept: SVG-structuur, pijlen, lagen en tijdlijn: OK');
