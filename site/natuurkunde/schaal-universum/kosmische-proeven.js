import { berekenBanen, namen } from './banen.js';
import { H0, C, kosmologie } from './kosmologie.js';
import { tekenBanen, grafiek, spectrum } from './kosmische-beelden.js';
import { maakUitdijing } from './uitdijing.js';
import { maakKosmischeWerkvormen } from './kosmische-werkvormen.js';

const $ = id => document.getElementById('kos-'+id);
const section = $('tab-vrij').closest('.kosmos');
const decimal = (n, digits=2) => n.toLocaleString('nl-NL',{maximumFractionDigits:digits}).replace(/\./g,'\u00a0');
const ageText = n => n>1 ? decimal(n)+' miljard jaar' :
  n>.001 ? decimal(n*1000,1)+' miljoen jaar' : decimal(n*1e9,0)+' jaar';
const MILY = .00326156378; // miljard lichtjaar per Mpc
const motions = matchMedia('(prefers-reduced-motion: reduce)');
let selectedWork='vrij', catalog, opening, trajectory, comparison, encounter, encounterLoading;
let playing=false, animation=0, t=0, previous=0, scheduled=0, inView=false;

const tRange=$('tijd'), zRange=$('rood'), look=$('proef');
const getijden=()=>look.value==='getij';
const lokaal=()=>look.value==='groep'||getijden();
const widthScenario=()=>$('scenario').value==='eigen' ? Number($('snelheid').value) : Number($('scenario').value);

function descriptor() {
 const which=look.value;
 return which==='groep'?'Banen van de sterrenstelsels in de Lokale Groep':
   'Teststerren volgen de zwaartekracht van twee sterrenstelsels tijdens een ontmoeting';
}

function prepareCatalog() {
 if (!opening) {
   opening=fetch('data/lokalegroep.json').then(response=>{
     if (!response.ok) throw new Error('Kaartgegevens zijn niet beschikbaar');
     return response.json();
   }).then(data=>{
     catalog=data;
     if (look.value==='groep') updateOrbits();
   }).catch(()=>{
     opening=null;
     if (look.value==='groep') $('banen-caption').textContent='De kaartgegevens konden niet laden. Kies dit onderzoek opnieuw om te proberen.';
   });
 }
 return opening;
}
const tidalCaption='Buitenste sterren bewegen anders dan de kern. Bekijk de uitgerekte stromen.';
function prepareEncounter() {
 if (encounter || encounterLoading) return;
 $('banen-caption').textContent='De banen van de teststerren worden berekend…';
 encounterLoading=new Worker(new URL('./getijden-worker.js',import.meta.url),{type:'module'});
 encounterLoading.onmessage=event=>{
   encounter=event.data;
   encounterLoading.terminate();
   encounterLoading=null;
   if (getijden()) {
     $('banen-caption').textContent=tidalCaption;
     draw();
   }
 };
 encounterLoading.onerror=()=>{
   encounterLoading.terminate();
   encounterLoading=null;
   $('banen-caption').textContent='Het getijdenmodel kon niet laden. Kies dit onderzoek opnieuw om te proberen.';
 };
}
function updateOrbits() {
 if (!catalog) { prepareCatalog(); return; }
 const value=widthScenario(), withSatellites=$('satellieten').checked;
 trajectory=berekenBanen(catalog,value,withSatellites);
 comparison=$('vergelijk').checked ? berekenBanen(catalog,value<68 ? 115 : 20,withSatellites) : null;
 draw();
}

function readout(main,reference,frame,tidal) {
 const when = decimal(t,2)+' miljard jaar';
 $('tijd-getal').textContent=when;
 if (tidal) {
   const [a,b]=main.frames[frame].positions;
   const d=Math.hypot(...a.map((v,i)=>v-b[i]));
   $('metingen').textContent='Kernen op '+decimal(d,0)+' kpc van elkaar. Eén punt staat voor een groep sterren.';
   return;
 }
 const current=main.frames[frame];
 const extra=current.positions.length===4? ' · M31–M33 '+decimal(current.distances[1],0)+' kpc.':'.';
 $('metingen').textContent='Afstand Melkweg–M31 '+decimal(current.distances[0],0)+' kpc'+extra;
 const near = 'Kleinste afstand in dit scenario: '+decimal(main.nearest.distance,0)+' kpc na '+decimal(main.nearest.time,2)+' miljard jaar.';
 const ref = reference ? ' Gestreept: '+decimal(reference.nearest.distance,0)+' kpc na '+decimal(reference.nearest.time,2)+' miljard jaar in het vergelijkingsscenario.' : '';
 if ($('grafiek-caption').textContent!==near+ref) $('grafiek-caption').textContent=near+ref;
}

function drawLocal() {
 const tidal=getijden(), main=tidal ? encounter : trajectory;
 if (!main) return;
 const frame=Math.min(main.frames.length-1,Math.round(t/main.interval));
 const reference=tidal ? null : comparison;
 tekenBanen($('banen'),{
   primary:main,comparison:reference,frame,angle:Number($('hoek').value),
   view:$('perspectief').value,getijden:tidal,names:namen,
 });
 readout(main,reference,frame,tidal);
 if (!tidal) {
   const samples=run=>run.frames.map((f,i)=>[i*run.interval,f.distances[0]]);
   const base=samples(main), ref=reference?samples(reference):null;
   const ymax=Math.ceil(Math.max(...base.concat(ref||[]).map(p=>p[1]))/400)*400;
   grafiek($('grafiek'),{
     series:[{points:base,color:'#2657a7'},...(ref?[{points:ref,color:'#764b61',dash:[4,4]}]:[])],
     marker:[t,main.frames[frame].distances[0]],xMax:10,yMax:ymax,xLabel:'Tijd (miljard jaar)',yLabel:'Afstand (kpc)',
     xTick:n=>decimal(n,1),yTick:n=>decimal(n,0),
   });
 }
}
const timelineAge=kosmologie(0).ageThen;
const timelinePoints=Array.from({length:161},(_,i)=>{
 const snapshot=kosmologie(Math.expm1(7*i/160));
 return [snapshot.ageThen,snapshot.a];
});

const uitdijing=maakUitdijing({canvas:$('uitdijing'),knop:$('uitdijing-speel'),schuif:$('uitdijing-reis'),uitleg:$('uitdijing-tekst'),getal:decimal});
function drawDistant() {
 const timeline=look.value==='tijdlijn', epoch=$('epoch').value;
 const z=timeline && epoch!=='eigen' ? Number(epoch) : Math.expm1(Number(zRange.value));
 const model=kosmologie(z);
 $('rood-getal').textContent=decimal(z,z<1?3:2);
 zRange.setAttribute('aria-valuetext','Roodverschuiving '+$('rood-getal').textContent);
 const pairs=[
   ['Schaalfactor bij uitzending',decimal(model.a,5)],
   ['Leeftijd van het heelal bij uitzending',ageText(model.ageThen)],
   ['Terugkijktijd / lichtreistijd',ageText(model.lookback)],
   ['Afstand bij uitzending',decimal(model.emissionDistance,2)+' Mpc'],
   ['Afstand nu',decimal(model.currentDistance,2)+' Mpc · '+decimal(model.currentDistance*MILY)+' miljard lichtjaar'],
   ['Lichtreistijd × c',decimal(model.lookback)+' miljard lichtjaar'],
 ];
 if (z <= .1) pairs.push(['Wet van Hubble-Lemaître (nabije benadering)','v ≈ H₀ × d = '+decimal(model.hubbleApprox,0)+' km/s · cz ≈ '+decimal(C*z,0)+' km/s']);
 else pairs.push(['Wet van Hubble-Lemaître','Bij deze roodverschuiving is v ≈ cz geen bruikbare benadering.']);
 $('uitvoer').replaceChildren(...pairs.flatMap(([label,value])=>{
   const term=document.createElement('dt'), data=document.createElement('dd');
   term.textContent=label; data.textContent=value;
   return [term,data];
 }));
 $('rood-uitleg').textContent=timeline ?
   'Verplaats de schuif om te zien hoe de leeftijd en de schaalfactor samen veranderen.' :
   'Ver weg liggen spectraallijnen op langere golflengtes. Verander z en vergelijk de tijden en afstanden.';
 $('spectrum-tekst').textContent='Blauw: uitgezonden golf van 500 nm. Rood: ontvangen golf van '+decimal(500*(1+z),1)+' nm.';
 spectrum($('spectrum'),model.a);
 uitdijing.zet(z);
 const graph=$('ver-grafiek');
 if (timeline) {
   graph.setAttribute('aria-label','Schaalfactor tegen leeftijd van het heelal');
   grafiek(graph,{series:[{points:timelinePoints,color:'#2657a7'}],
     marker:[model.ageThen,model.a],xMax:timelineAge,yMax:1,xLabel:'Leeftijd heelal (miljard jaar)',yLabel:'Schaalfactor a',
     xTick:n=>decimal(n,1),yTick:n=>decimal(n,2)});
   $('ver-caption').textContent='De grafiek volgt de schaalfactor vanaf het vroege heelal tot nu. Bij a = 0,5 was een meebewegende afstand half zo groot.';
 } else {
   const zMax=z<=.1?.1:z<=1?1:z<=10?10:z<=100?100:1100;
   const xMax=Math.log1p(zMax), distances=kosmologie(zMax);
   const upper=Math.ceil(distances.currentDistance*MILY/4)*4;
   const rows=Array.from({length:101},(_,i)=>{
     const x=xMax*i/100;
     return [x,kosmologie(Math.expm1(x))];
   });
   graph.setAttribute('aria-label','Afstand nu en lichtreistijd maal lichtsnelheid tegen roodverschuiving');
   grafiek(graph,{series:[
      {points:rows.map(([x,cos])=>[x,cos.currentDistance*MILY]),color:'#2657a7'},
      {points:rows.map(([x,cos])=>[x,cos.lookback]),color:'#9b3414',dash:[5,4]},
     ],marker:[Math.log1p(z),model.currentDistance*MILY],xMax,yMax:upper,xLabel:'Roodverschuiving z · log(1 + z)',yLabel:'Afstand (miljard lichtjaar)',
     xTick:n=>decimal(Math.expm1(n),zMax===.1?3:1),yTick:n=>decimal(n,1)});
   $('ver-caption').textContent='Blauw: afstand nu. Gestreept: lichtreistijd × c. Bij kleine z liggen ze bijna op elkaar.';
 }
}

function draw() {
 if (selectedWork!=='vrij' || !inView) return;
 if (lokaal()) drawLocal();
 else drawDistant();
}
function pause() {
 uitdijing.pauze();
 playing=false;
 cancelAnimationFrame(animation);
 $('speel').textContent='Start tijd';
 $('speel').setAttribute('aria-pressed','false');
}
function advance(now) {
 if (!playing) return;
 t=Math.min(Number(tRange.max),t+Math.max(0,Math.min(.06,(now-previous)/1000))*Number($('tempo').value));
 previous=now;
 tRange.value=t;
 drawLocal();
 if (t===Number(tRange.max)) pause();
 else animation=requestAnimationFrame(advance);
}
function experiment() {
 pause();
 const scene=look.value;
 const tidal=getijden();
 $('lokaal').hidden=!lokaal();
 $('ver').hidden=lokaal();
 $('groep-opties').hidden=tidal;
 $('afstandgrafiek').hidden=tidal;
 $('antennestelsels').hidden=!tidal;
 $('epoch-wrap').hidden=scene!=='tijdlijn';
 $('banen').setAttribute('aria-label',descriptor());
 $('banen-caption').textContent=tidal ?
   tidalCaption :
   'Volle lijnen: gekozen banen. Streepjes: vergelijkingsbanen. Pijlen: snelheidsrichting. 1 kpc ≈ 3262 lichtjaar.';
 $('lokale-titel').textContent=tidal?'Getijdenstaarten':'Toekomst van de Lokale Groep';
 $('lokale-tip').textContent=tidal ?
   'Vergelijk de schijven vóór en na de passage. Welke sterren vormen de lange staarten?' :
   'Meet de kleinste afstand met en zonder de begeleiders. Wat verandert er als Andromeda sneller zijwaarts beweegt?';
 $('modelgrens').textContent=tidal ?
   'Twee schijven met samen 1700 testpunten. De sterren bewegen door de zwaartekracht van beide halo’s. De testpunten trekken elkaar niet aan. De tijd en massa’s horen bij dit aparte voorbeeld.' :
   'Stippen markeren de stelselcentra en zijn voor de leesbaarheid even groot gemaakt per type. Afstanden hebben één schaal. De kaartposities zijn het startpunt. Snelheden van de begeleiders zijn vereenvoudigd. Dit model berekent passages en geen samensmeltingen.';
 $('ver-titel').textContent=scene==='tijdlijn'?'Kosmische tijdlijn':'Roodverschuiving en uitdijing';
 $('metingen').textContent='';
 t=0;
 tRange.max=tidal?'2':'10';
 tRange.value=0;
 $('tijd-getal').textContent='0 miljard jaar';
 if (scene==='tijdlijn' && $('epoch').value!=='eigen') zRange.value=Math.log1p(Number($('epoch').value));
 if (scene==='groep' && inView) updateOrbits();
 else if (tidal && inView) prepareEncounter();
 draw();
}

look.onchange=experiment;
for (const id of ['hoek','perspectief']) $(id).oninput=draw;
for (const id of ['scenario','satellieten','vergelijk']) $(id).onchange=()=>{
 $('eigen').hidden=$('scenario').value!=='eigen';
 updateOrbits();
};
$('snelheid').oninput=()=>{
 $('snelheid-getal').textContent=$('snelheid').value+' km/s';
 cancelAnimationFrame(scheduled);
 scheduled=requestAnimationFrame(updateOrbits);
};
tRange.oninput=()=>{ pause(); t=Number(tRange.value); draw(); };
$('reset').onclick=()=>{ pause(); t=0; tRange.value=0; draw(); };
$('speel').onclick=()=>{
 if (playing) { pause(); return; }
 if (!(getijden()?encounter:trajectory)) return;
 if (t>=Number(tRange.max)) t=0;
 playing=true;
 previous=performance.now();
 animation=requestAnimationFrame(advance);
 $('speel').setAttribute('aria-pressed','true');
 $('speel').textContent='Pauzeren';
};
$('epoch').onchange=()=>{
 if ($('epoch').value!=='eigen') zRange.value=Math.log1p(Number($('epoch').value));
 draw();
};
zRange.oninput=()=>{ if (look.value==='tijdlijn') $('epoch').value='eigen'; draw(); };
$('web').onclick=()=>{
 const selector=document.querySelector('[data-s3=heelal]');
 document.querySelector('[data-tab=vrij]').click();
 document.querySelector('[data-mode="3d"]').click();
 selector.click();
 document.querySelector('#stage').scrollIntoView({block:'start'});
 selector.focus({preventScroll:true});
};
const sky=$('banen');
let drag=null;
sky.addEventListener('pointerdown',event=>{
 if (event.button!==0) return;
 drag={id:event.pointerId,x:event.clientX,angle:Number($('hoek').value)};
 sky.setPointerCapture(event.pointerId);
});
sky.addEventListener('pointermove',event=>{
 if (drag?.id!==event.pointerId) return;
 $('hoek').value=((drag.angle+(event.clientX-drag.x)*.6+540)%360)-180;
 draw();
});
for (const event of ['pointerup','pointercancel','lostpointercapture']) sky.addEventListener(event,()=>{drag=null;});
document.addEventListener('visibilitychange',()=>{ if (document.hidden) pause(); });
motions.addEventListener('change',()=>{ if (motions.matches) pause(); });

const tabs=[...section.querySelectorAll('[role=tab]')];
function openWork(mode,focus=false) {
 selectedWork=mode;
 if (mode!=='vrij') pause();
 for (const button of tabs) {
   const panel=document.getElementById(button.getAttribute('aria-controls'));
   const active=panel===$(mode);
   button.setAttribute('aria-selected',String(active)); button.tabIndex=active?0:-1;
   panel.hidden=!active;
   if (active && focus) button.focus();
 }
 draw();
}
tabs.forEach((button,i)=>{
 button.onclick=()=>openWork(button.id.replace('kos-tab-',''));
 button.onkeydown=event=>{
   if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
   event.preventDefault();
   const index=event.key==='Home'?0:event.key==='End'?2:(i+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
   openWork(tabs[index].id.replace('kos-tab-',''),true);
 };
});
maakKosmischeWerkvormen((proef,waarde)=>{
 openWork('vrij');
 look.value=proef;
 experiment();
 if (lokaal()) { t=waarde; tRange.value=waarde; }
 else {
   zRange.value=Math.log1p(waarde);
   if (proef==='tijdlijn') $('epoch').value=String(waarde);
 }
 draw();
 look.focus();
});
new IntersectionObserver(([entry])=>{
 inView=entry.isIntersecting;
 if (!inView) { pause(); return; }
 if (look.value==='groep' && !trajectory) updateOrbits();
 if (getijden()) prepareEncounter();
 draw();
},{rootMargin:'150px'}).observe(section);
new ResizeObserver(draw).observe(sky);
new ResizeObserver(draw).observe($('ver-grafiek'));
experiment();
