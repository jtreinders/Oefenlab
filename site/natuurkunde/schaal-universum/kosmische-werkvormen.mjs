const $ = id => document.getElementById('kos-'+id);
const lessen = [
 ['Onze nabije stelsels','Melkweg en Andromeda naderen elkaar. M33 en de Grote Magelhaense Wolk oefenen ook zwaartekracht uit. De buitenste sterrenstelsels van de groep zijn in de bestaande 3D-kaart te vinden.','groep',0],
 ['Een onzekere toekomst','De kijkrichting vertelt maar een deel van de snelheid. Meet de zijwaartse beweging om te bepalen of Andromeda de Melkweg dicht passeert. Vergelijk twee modelbanen op hetzelfde tijdstip.','groep',4.1],
 ['Getijden trekken schijven uit','De kant van het stelsel die het dichtst bij de buur ligt, voelt meer aantrekking dan de verre kant. Samen met de baan en schijfrotatie kan dit lange getijdenstaarten vormen.','getij',1.45],
 ['Roodverschuiving bij uitdijing','Bij kleine z geldt ongeveer v = cz. Hubble-Lemaître geeft v ≈ H₀ × d voor de gemiddelde uitdijing. De beweging van een plaatselijke buur, zoals Andromeda, vereist een zwaartekrachtmodel.','expansie',.05],
 ['Afstand en terugkijktijd','Licht van z = 3 begon te reizen toen de schaalfactor 0,25 was. Een meebewegende afstand was toen vier keer kleiner. Vermenigvuldig de terugkijktijd met de lichtsnelheid om die maat te vergelijken met de afstand nu.','expansie',3],
 ['De kosmische tijdlijn','De achtergrondstraling komt uit een tijd waarin het heelal ongeveer 370 000 jaar oud was. Het kosmische web groeide daarna: zwaartekracht versterkte kleine verschillen in dichtheid tot filamenten, clusters en leegtes.','tijdlijn',1100],
];
const opgaven = {
 basis:[
  ['Welk stelsel ligt het dichtst bij de Melkweg?',['Andromeda','Grote Magelhaense Wolk','Driehoekstelsel'],1,'Zoek naar een kleine begeleider van de Melkweg.','De Grote Magelhaense Wolk is een begeleider op ongeveer 160 000 lichtjaar.'],
  ['Wat bepaalt mede of de Melkweg en Andromeda dicht langs elkaar gaan?',['De kleuren van hun sterren','De zijwaartse snelheid','Onze kijkrichting alleen'],1,'Denk aan de richting waarin twee bewegende voorwerpen elkaar kunnen missen.','Een grotere dwarsbeweging kan in het model een ruimere passage geven.'],
  ['Hoe ontstaat een getijdenstaart?',['Door verschil in zwaartekracht over de schijf','Door de uitdijing van het hele heelal','Door botsingen tussen losse sterren'],0,'Vergelijk de aantrekking aan beide kanten van de schijf.','De dichtbije en verre kant vallen verschillend naar het andere stelsel.'],
  ['Wanneer zien we een ver sterrenstelsel zoals het nu is?',['Altijd','Bij z groter dan 1','We zien het op het moment van lichtuitzending'],2,'Licht heeft tijd nodig om ons te bereiken.','De ontvangen informatie komt uit het verleden.'],
  ['Welke schaalfactor hoort bij een halve meebewegende afstand ten opzichte van vandaag?',['0,5','1','2'],0,'Vandaag gebruikt het model a = 1.','Als de schaalfactor halveert, halveren deze afstanden.'],
  ['Wat zijn kosmische filamenten?',['Losse sterren in de Melkweg','Lange draden van materie met groepen sterrenstelsels','Dichte ringen om planeten'],1,'Kijk naar de draden tussen clusters in het kosmische web.','Filamenten verbinden dichte delen van het kosmische web.'],
 ],
 plus:[
  ['H₀ = 67,4 km/s/Mpc. Welke snelheid verwacht Hubble-Lemaître op 30 Mpc?',['225 km/s','2022 km/s','20 220 km/s'],1,'Vermenigvuldig H₀ met de afstand in Mpc.','67,4 × 30 = 2022 km/s. Dit beschrijft de gemiddelde grootschalige stroming.'],
  ['Bij een roodverschuiving z = 3 is de schaalfactor bij uitzending…',['3','0,33','0,25'],2,'Gebruik a = 1/(1 + z).','De schaalfactor is 1/4.'],
  ['Waarom kan de afstand nu groter zijn dan de lichtreistijd maal c?',['De lichtsnelheid groeide','De ruimte dijde uit terwijl het licht onderweg was','De terugkijktijd staat in kilometers'],1,'Tijdens de reis van het licht veranderen meebewegende afstanden.','Tijd maal c geeft een rekenmaat. Bereken de afstand nu uit de geschiedenis van de uitdijing.'],
  ['Waarom geven Sawala (2025) en Wu (2026) verschillende kansen?',['Wu gebruikt andere schattingen voor de eigenbeweging','De lichtsnelheid is veranderd','Hun uitkomsten zijn precies hetzelfde'],0,'Een klein verschil in de gemeten beweging kan de berekende baan veranderen.','De kans volgt uit invoermetingen, onzekerheden en de gekozen modelaannames.'],
  ['Waarom toont het baanexperiment alleen passages?',['De tijd loopt te snel','Zonder dissipatie zoals dynamische wrijving blijven energie en impulsmoment anders verdeeld','De sterren hebben geen zwaartekracht'],1,'Denk aan manieren waarop de kernen hun baanenergie kwijt kunnen raken.','In echte stelsels kan baanenergie overgaan op sterren en donkere materie.'],
  ['Welke uitspraak past bij de Lokale Groep?',['Elk paar beweegt weg met v = H₀ × d','De beweging binnen de groep wordt vooral bepaald door lokale zwaartekracht','Donkere energie trekt de twee stelsels naar elkaar'],1,'Andromeda nadert de Melkweg.','Lokale aantrekking en de aanvankelijke snelheden bepalen vooral de beweging van nabije stelsels.'],
 ],
};

export function maakKosmischeWerkvormen(openProef) {
 let stap=0, nummer=0, klaar=false, beoordeeld=false, eerstePoging=true, score=0, hulp=2;
 function les() {
   const [titel,tekst]=lessen[stap];
   $('les-titel').textContent=titel; $('les-tekst').textContent=tekst;
   $('les-stap').textContent='Stap '+(stap+1)+' van '+lessen.length;
   $('les-vorige').disabled=stap===0; $('les-volgende').disabled=stap===lessen.length-1;
 }
 $('les-vorige').onclick=()=>{ stap--;les(); };
 $('les-volgende').onclick=()=>{ stap++;les(); };
 $('les-open').onclick=()=>openProef(...lessen[stap].slice(2));
 les();

 const feedback=$('feedback'), keuzes=$('keuzes');
 const vragen=()=>opgaven[$('niveau').value];
 function antwoord(kind,title,description='') {
   const strong=document.createElement('strong');
   strong.textContent=title;
   feedback.className='fb '+kind;
   feedback.replaceChildren(strong,document.createTextNode(' '+description));
 }
 function toon() {
   klaar=nummer>=vragen().length; beoordeeld=false; eerstePoging=true;
   keuzes.replaceChildren();
   feedback.replaceChildren();
   $('volgende').disabled=true;
   $('controleer').disabled=klaar;
   $('hint').disabled=klaar;
   if (klaar) {
     $('vraag-nr').textContent='Ronde afgerond';
     $('vraag').textContent=score+' van '+vragen().length+' in één keer goed.';
     antwoord(score>=5?'good':'info',score>=5?'Beheerst.':'Oefen verder.','Gebruik het onderzoek om je antwoorden na te gaan.');
     return;
   }
   const [vraag,opties]=vragen()[nummer];
   $('vraag-nr').textContent='Vraag '+(nummer+1)+' van '+vragen().length+' · '+['Zelfstandig','Minder hulp','Met hulp'][hulp];
   $('vraag').textContent=vraag;
   opties.forEach((text,i)=>{
     const label=document.createElement('label');
     const radio=document.createElement('input');
     radio.type='radio'; radio.name='astro-antwoord'; radio.value=i;
     label.append(radio,document.createTextNode(text));
     keuzes.append(label);
   });
   if (hulp===2) antwoord('info','Aanpak.',vragen()[nummer][3]);
 }
 $('form').onsubmit=event=>{
   event.preventDefault();
   if (klaar || beoordeeld) return;
   const radio=keuzes.querySelector(':checked');
   if (!radio) { antwoord('info','Kies een antwoord.'); return; }
   const [, , correct,hint,uitleg]=vragen()[nummer];
   if (Number(radio.value)!==correct) {
     eerstePoging=false; hulp=Math.min(2,hulp+1);
     antwoord('bad','Probeer opnieuw.',hint);
     return;
   }
   beoordeeld=true;
   if (eerstePoging) score++;
   hulp=Math.max(0,hulp-1);
   $('controleer').disabled=true; $('volgende').disabled=false;
   keuzes.querySelectorAll('input').forEach(input=>{input.disabled=true;});
   antwoord('good','Goed!',uitleg);
 };
 $('hint').onclick=()=>antwoord('hint','Hint.',vragen()[nummer][3]);
 $('volgende').onclick=()=>{ nummer++;toon(); };
 function reset() { nummer=0;score=0;hulp=2;toon(); }
 $('niveau').onchange=reset;
 $('nieuwe-ronde').onclick=reset;
 toon();
}
