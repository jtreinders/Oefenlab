/* Controleer het niet-gepubliceerde hartconcept: node test-hartconcept.cjs */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const svg=fs.readFileSync(path.join(__dirname,'concept-hartdoorsnede.svg'),'utf8');
const html=fs.readFileSync(path.join(__dirname,'hart-preview.html'),'utf8');
const {toestand,PERIOD}=require('./hart-cyclus.js');
const {edges,uitgangen,ingangen}=require('./hart-anatomie.js');
const cycleSource=fs.readFileSync(path.join(__dirname,'hart-cyclus.js'),'utf8');
const groups=['bloedvaten','hartwand','holtes','instroombanen','vaatopeningen','uitstroombanen','slagaderopeningen','kleppen','peesdraden','papillairspieren','stromingspijlen','labels'];
const vessels=['bovenste-holle-ader','onderste-holle-ader','aorta','longslagader','longaders'];
const cavities=['rechterboezem','rechterkamer','linkerboezem','linkerkamer'];
const valves=['tricuspidalis','mitralis','pulmonalisklep','aortaklep'];
const outflows=['rechterkamer-uitstroom','linkerkamer-uitstroom'];
const inflows=['bovenste-holle-ader-instroom','onderste-holle-ader-instroom','longaders-instroom'];
const openings=['opening-bovenste-holle-ader','opening-onderste-holle-ader','opening-longaders-boven','opening-longaders-onder','opening-longslagader','opening-aorta'];
for(const id of [...groups,...vessels,...cavities,...valves,...outflows,...inflows,...openings]){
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
assert.equal(edges.length,7);
const expected=[
 ['bovenste-holle-ader','rechterboezem',null,'zuurstofarm'],
 ['onderste-holle-ader','rechterboezem',null,'zuurstofarm'],
 ['rechterboezem','rechterkamer','tricuspidalis','zuurstofarm'],
 ['rechterkamer','longslagader','pulmonalisklep','zuurstofarm'],
 ['longaders','linkerboezem',null,'zuurstofrijk'],
 ['linkerboezem','linkerkamer','mitralis','zuurstofrijk'],
 ['linkerkamer','aorta','aortaklep','zuurstofrijk']
];
for(const [van,naar,via,bloed] of expected){
 assert.ok(edges.some(e=>e.van===van&&e.naar===naar&&e.via===via&&e.bloed===bloed),'Onjuiste anatomische route '+van+' → '+naar);
}
for(const e of edges){
 for(const id of [e.van,e.naar,e.via,e.kanaal,e.pijl].filter(Boolean))assert.ok(svg.includes('id="'+id+'"'),'Anatomisch knooppunt ontbreekt in SVG: '+id);
}
const channelMap={
 'bovenste-holle-ader':'bovenste-holle-ader-instroom',
 'onderste-holle-ader':'onderste-holle-ader-instroom',
 'rechterkamer':'rechterkamer-uitstroom',
 'longaders':'longaders-instroom',
 'linkerkamer':'linkerkamer-uitstroom'
};
for(const edge of edges){
 if(channelMap[edge.van])assert.equal(edge.kanaal,channelMap[edge.van],'Verkeerd verbindingskanaal voor '+edge.van);
 else assert.equal(edge.kanaal,null,'Onverwacht verbindingskanaal voor '+edge.van);
}
assert.ok(html.includes('edge.kanaal'),'Preview moet verbindingskanaal markeren');
assert.ok(html.includes('edge.pijl'),'Preview moet stromingspijl markeren');
assert.equal(new Set(edges.map(e=>e.pijl)).size,7,'Elke route moet een unieke stromingspijl hebben');

/* Geometrische richtingscontrole van de huidige, eenvoudige pijltrajecten.
 * SVG gebruikt een naar beneden toenemende y-coördinaat.
 * Controleert richting, niet de anatomische juistheid van de ligging.
 */
const arrowDirections={
 'stroom-bovenste-holle-ader':'omlaag',
 'stroom-onderste-holle-ader':'omhoog',
 'stroom-tricuspidalis':'omlaag',
 'stroom-pulmonalis':'omhoog',
 'stroom-longaders':'links',
 'stroom-mitralis':'omlaag',
 'stroom-aorta':'omhoog'
};
function pijlDelta(id){
 const escaped=id; // Route-ID's bevatten uitsluitend vaste letters en koppeltekens.
 const match=svg.match(new RegExp('<path id="'+escaped+'" d="([^"]+)"'));
 assert.ok(match,'Geen pijlpad: '+id);
 const d=match[1];
 // Alleen M/L/H/V met absolute coördinaten; complexe paden vereisen aparte geometrie.
 const tokens=d.match(/[MLHV]|-?\d+(?:\.\d+)?/g)||[];
 let i=0,x=0,y=0,start=null;
 while(i<tokens.length){
  const cmd=tokens[i++];
  if(cmd==='M'||cmd==='L'){x=Number(tokens[i++]);y=Number(tokens[i++])}
  else if(cmd==='H')x=Number(tokens[i++]);
  else if(cmd==='V')y=Number(tokens[i++]);
  else assert.fail('Niet ondersteund pijlcommando '+cmd+' bij '+id);
  if(!start)start={x,y};
 }
 return {dx:x-start.x,dy:y-start.y};
}
for(const [id,richting] of Object.entries(arrowDirections)){
 const {dx,dy}=pijlDelta(id);
 const valid=richting==='omhoog'?dy<0:richting==='omlaag'?dy>0:richting==='links'?dx<0:dx>0;
 assert.ok(valid,'Verkeerde stromingsrichting '+id+' (dx='+dx+', dy='+dy+')');
}

for(const edge of edges){
 const pathTag=svg.match(new RegExp('<path id="'+edge.pijl+'"[^>]*>'));
 assert.ok(pathTag,'Pijlpad ontbreekt: '+edge.pijl);
 assert.ok(/marker-end="url\(#arrow-(?:blue|red)\)"/.test(pathTag[0]),'Pijl moet een zichtbare pijlpunt hebben: '+edge.pijl);
}
assert.equal(ingangen('rechterboezem').length,2);
assert.equal(uitgangen('linkerkamer').length,1);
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
