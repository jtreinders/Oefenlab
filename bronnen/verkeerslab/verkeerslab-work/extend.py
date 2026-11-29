from pathlib import Path
p=Path(__file__).parent
s=(p/'shell.html').read_text()
s=s.replace('met een bewegende auto.','met een auto, trein, fietser of hardloper.').replace('<span class="tag">Auto in de stad</span>','<span id="vehicleTag" class="tag">Auto in de stad</span>')
s=s.replace('<fieldset id="settings"><label for="mode">','<fieldset id="settings"><label for="vehicle">Situatie</label><select id="vehicle"><option value="car">Auto in de stad</option><option value="train">Trein op het spoor</option><option value="bike">Fietser op het fietspad</option><option value="runner">Hardloper in het park</option></select><p id="vehicleNote" class="small"></p><label for="mode">')
s=s.replace('Stop vóór de oversteekplaats','Stop vóór de stopgrens').replace('Wacht daarna op STOP.</p>','Wacht daarna op STOP.</p>')
s=s.replace('<g id="car" transform="translate(170 204)">','<g id="car" transform="translate(170 204)">')
pos=s.index('<g id="ruler"')
s=s[:pos]+'''<g id="train" visibility="hidden" transform="translate(170 204)"><path d="M-150-49H-83V18H-150Z" fill="#c2410c" stroke="#16233b" stroke-width="3"/><path d="M-77-49H-22L-3-24 0 18H-77Z" fill="#c2410c" stroke="#16233b" stroke-width="3"/><path d="M-143-39h22v24h-22zm32 0h21v24h-21zm42 0h25v24h-25zm34 0h10l15 24h-25z" fill="#edf3f7" stroke="#16233b" stroke-width="2"/><path d="M-83 9H-77M-63-49l-15-18 15-17 15 17-15 18M-80-84h35" fill="none" stroke="#16233b" stroke-width="3"/><path d="M-147 3H-5" stroke="#fff" stroke-width="5"/><circle cx="-133" cy="20" r="9" fill="#16233b"/><circle cx="-97" cy="20" r="9" fill="#16233b"/><circle cx="-62" cy="20" r="9" fill="#16233b"/><circle cx="-20" cy="20" r="9" fill="#16233b"/><path d="M-7-5h5" stroke="#fff3b0" stroke-width="6"/></g>
<g id="bike" visibility="hidden" transform="translate(170 204)"><g transform="translate(-80 19)"><circle r="20" fill="none" stroke="#16233b" stroke-width="4"/><path class="bikeSpoke" d="M-19 0H19M0-19V19" stroke="#55647e" stroke-width="2"/></g><g transform="translate(-21 19)"><circle r="20" fill="none" stroke="#16233b" stroke-width="4"/><path class="bikeSpoke" d="M-19 0H19M0-19V19" stroke="#55647e" stroke-width="2"/></g><path d="M-80 19l20-33 16 33H-80l46-34 13 34M-34-15l-4-12h14M-60-14l-3-10M-72-24h17" fill="none" stroke="#c2410c" stroke-width="4" stroke-linejoin="round"/><circle cx="-39" cy="-62" r="10" fill="#16233b"/><path d="M-49-64q5-16 19-4" fill="none" stroke="#c2410c" stroke-width="5"/><path d="M-43-49l-20 25M-45-46l15 12 6 7" fill="none" stroke="#16233b" stroke-width="7" stroke-linecap="round"/><path id="pedalLeg" d="M-63-24l17 17-3 26" fill="none" stroke="#16233b" stroke-width="6" stroke-linecap="round"/></g>
<g id="runner" visibility="hidden" transform="translate(170 204)"><circle cx="-28" cy="-64" r="11" fill="#16233b"/><path d="M-29-49l-8 31" fill="none" stroke="#c2410c" stroke-width="14" stroke-linecap="round"/><path id="runArms" d="M-31-40l-19 14-12-9M-31-40l17 12 10-13" fill="none" stroke="#16233b" stroke-width="6" stroke-linecap="round"/><path id="runLegA" d="M-37-18l19 18 8 25" fill="none" stroke="#16233b" stroke-width="7" stroke-linecap="round"/><path id="runLegB" d="M-37-18l-19 24-17 5" fill="none" stroke="#16233b" stroke-width="7" stroke-linecap="round"/></g>
''' +s[pos:]
s=s.replace('<text x="120" y="291">10 m</text>','<text id="scaleLabel" x="120" y="291">10 m</text>')
s=s.replace('De voorkant van de auto bepaalt de afgelegde afstand. De auto is voor de leesbaarheid vergroot.','De rechterkant van het figuur is het meetpunt. Het figuur is voor de leesbaarheid vergroot.')
s=s.replace('Remweg en veiligheid · Vereenvoudigd natuurkundig model · Versie 1','Remweg en veiligheid · Vereenvoudigd natuurkundig model · Versie 2')
s=s.replace('<h3>Een eerlijke proef</h3>','<h3>Vier situaties</h3><p>Kies een auto, trein, fietser of hardloper. Elke situatie heeft een eigen bewegend figuur, omgeving en startinstellingen. De trein gebruikt een ruimere afstandsschaal; lees daarom steeds het schaalbalkje.</p><p>De startwaarden zijn gekozen voor onderwijsproeven. Ze zijn geen meetgegevens of gegarandeerde remprestaties van echte voertuigen of personen. Bij fiets en hardloper is de massa inclusief de persoon; bij een trein is het de totale treinmassa.</p><p>Bij de hardloper betekent remmen: de loopsnelheid verminderen tot stilstand. Ook daar rekenen we vereenvoudigd met een constante vertraging. De stopgrens op het spoor is een seinlocatie. Een voetganger staat alleen bij de oversteekplaats voor de auto.</p><h3>Een eerlijke proef</h3>')
(p/'shell.html').write_text(s)
s=(p/'app.js').read_text()
pos=s.index('let run=')
s=s[:pos]+'''const vehicles={
 car:{name:'Auto in de stad',short:'Auto',speed:36,decel:5,mass:1000,force:5000,distance:30,speedRange:[5,100],massRange:[500,3000],forceRange:[100,30000],decelRange:[.1,10],distanceRange:[5,1000],note:'Stadsrit. De massa is de totale massa van de auto met inzittenden.'},
 train:{name:'Trein op het spoor',short:'Trein',speed:90,decel:1,mass:100000,force:100000,distance:500,speedRange:[5,200],massRange:[10000,1000000],forceRange:[1000,2000000],decelRange:[.1,3],distanceRange:[10,5000],note:'Spoorrit. Een lage vertraging geeft een lange remweg. De schaal past zich aan de proef aan.'},
 bike:{name:'Fietser op het fietspad',short:'Fietser',speed:18,decel:2.5,mass:85,force:212.5,distance:15,speedRange:[3,60],massRange:[30,250],forceRange:[1,3000],decelRange:[.1,10],distanceRange:[1,500],note:'De massa is van de fietser én de fiets samen.'},
 runner:{name:'Hardloper in het park',short:'Hardloper',speed:12,decel:2,mass:70,force:140,distance:10,speedRange:[1,40],massRange:[20,200],forceRange:[1,2000],decelRange:[.1,10],distanceRange:[1,200],note:'Afremmen betekent hier de loopsnelheid verminderen. De massa is die van de hardloper.'}
};
function applyVehicle(id){const v=vehicles[id];$('vehicle').value=id;$('vehicleTag').textContent=v.name;$('vehicleNote').textContent=v.note+' De startwaarden zijn voorbeelden voor het model.';for(const key of ['speed','mass','force','decel','distance']){const el=$(key);el.min=v[key+'Range'][0];el.max=v[key+'Range'][1];el.step='any';el.value=v[key];}for(const key of Object.keys(vehicles))$(key).setAttribute('visibility',key===id?'visible':'hidden');$('town').setAttribute('fill',id==='car'?'url(#buildings)':'url(#landscape)');$('roadRect').setAttribute('fill',id==='train'?'url(#rail)':id==='car'?'url(#road)':'url(#pathway)');}
''' +s[pos:]
s=s.replace("return {v:Number($('speed').value)/3.6", "return {vehicle:$('vehicle').value,v:Number($('speed').value)/3.6")
start=s.index('function draw(x,')
end=s.index('\nfunction reset()',start)
s=s[:start]+'''function draw(x,v,signalX=null,c=null){const id=c?.vehicle||$('vehicle').value,quiet=$('quiet').checked;
const speed=c?.v||Number($('speed').value)/3.6,acc=c?.a||($('model').value==='force'?Number($('force').value)/Number($('mass').value):Number($('decel').value));
const assumedR=c?(c.human?1:c.r):1,space=Math.max(20,speed*assumedR+speed*speed/(2*Math.max(.01,acc)),c?.obstacle?c.distance:0),px=Math.min(8,600/space),origin=quiet?0:x*px;
$('scene').classList.toggle('quiet',quiet);$('scene').setAttribute('aria-label',vehicles[id].name+'. '+(quiet?'Stil beeld. ':'')+'Snelheid '+fmt(v*3.6)+' kilometer per uur.');
for(const key of Object.keys(vehicles))$(key).setAttribute('visibility',key===id?'visible':'hidden');
$('buildings').setAttribute('patternTransform','translate('+(-origin*.45%380)+' 0)');$('landscape').setAttribute('patternTransform','translate('+(-origin*.45%380)+' 0)');for(const key of ['road','rail','pathway'])$(key).setAttribute('patternTransform','translate('+(-origin%120)+' 0)');
document.querySelectorAll('.spoke,.bikeSpoke').forEach(n=>n.setAttribute('transform','rotate('+(quiet?0:x*45)+')'));
const cycle=quiet||v<.01?0:Math.sin(x*3),stride=cycle*20;
$('pedalLeg').setAttribute('d','M-63-24l'+(17+cycle*7)+' '+(17-cycle*6)+'L'+(-49+cycle*10)+' '+(19-cycle*5));
$('runArms').setAttribute('d','M-31-40l'+(-15+stride)+' 15 10-7M-31-40l'+(15-stride)+' 15 10-7');
$('runLegA').setAttribute('d','M-37-18l'+(10+stride)+' 22 '+(5-stride*.4)+' 22');$('runLegB').setAttribute('d','M-37-18l'+(-10-stride)+' 22 '+(-5+stride*.4)+' 22');
$('liveSpeed').textContent=fmt(v*3.6,0);$('crossing').setAttribute('visibility',c?.obstacle&&signalX!==null?'visible':'hidden');
$('crossingPerson').setAttribute('visibility',id==='car'?'inherit':'hidden');$('crossingStripes').setAttribute('visibility',id==='car'?'inherit':'hidden');
if(c?.obstacle&&signalX!==null){const target=170+(signalX+c.distance-x)*px;$('crossing').setAttribute('transform','translate('+(quiet?710:target)+' 0)');}
const scaleMeters=px>=6?10:px>=1.5?50:px>=.5?100:px>=.15?500:1000;const len=scaleMeters*px;
$('scaleLine').setAttribute('d','M30 285H'+(30+len)+'m-'+len+'-5v10m'+len+'-10v10');$('scaleLabel').setAttribute('x',40+len);$('scaleLabel').textContent=fmt(scaleMeters,0)+' m';
$('sceneNote').textContent=quiet?'Rustig beeld: de omgeving staat stil. Bekijk afstanden in het overzicht na de proef.':'Het figuur is vergroot. De rechterkant (positie 170 in de tekening) is het vaste meetpunt; afstanden volgen het model. Schaal: '+fmt(scaleMeters,0)+' m per schaalbalk.';
}
''' +s[end:]
s=s.replace("'De auto reageert straks automatisch na '","'Het afremmen begint straks automatisch na '").replace('De auto remt nu.','Je remt nu af.').replace('De auto staat stil','Stilstand').replace('Daar rijdt de auto nog','De snelheid is daar nog')
s=s.replace("const base={mode:'fixed'", "applyVehicle(values.vehicle||'car');const base={vehicle:'car',mode:'fixed'")
s=s.replace("+(s.c.human?'zelf':'vast')", "+vehicles[s.c.vehicle].short+' · '+(s.c.human?'zelf':'vast')")
s=s.replace("$('settings').onchange=()=>{syncSettings();", "$('settings').onchange=e=>{if(e.target.id==='vehicle'){reset();applyVehicle($('vehicle').value);lastResult=null;$('results').hidden=true;}syncSettings();")
s=s.replace('syncSettings();renderAttempts();showTask();draw(0,10);',"applyVehicle('car');syncSettings();renderAttempts();showTask();draw(0,10);")
(p/'app.js').write_text(s)
s=(p/'shell.html').read_text().replace('<g transform="translate(30 166)">','<g id="crossingPerson" transform="translate(30 166)">').replace('<path d="M25 218H62','<path id="crossingStripes" d="M25 218H62').replace('<path d="M30 285H110','<path id="scaleLine" d="M30 285H110')
s=s.replace('</pattern></defs>','''</pattern><pattern id="landscape" width="380" height="190" patternUnits="userSpaceOnUse"><rect width="380" height="190" fill="#edf3f7"/><path d="M0 190V155Q80 105 150 155T380 150V190Z" fill="#d1e3d5"/><path d="M70 190V100M285 190V115" stroke="#677d69" stroke-width="7"/><path d="M70 65l-38 85h76zM285 80l-36 80h72z" fill="#81a389"/></pattern><pattern id="rail" width="120" height="60" patternUnits="userSpaceOnUse"><rect width="120" height="60" fill="#d5dce2"/><path d="M20 0V60M80 0V60" stroke="#6d655f" stroke-width="12"/><path d="M0 15H120M0 45H120" stroke="#55647e" stroke-width="6"/></pattern><pattern id="pathway" width="120" height="60" patternUnits="userSpaceOnUse"><rect width="120" height="60" fill="#b77357"/><path d="M10 44H70" stroke="#fff" stroke-width="3"/></pattern></defs>''')
(p/'shell.html').write_text(s)
