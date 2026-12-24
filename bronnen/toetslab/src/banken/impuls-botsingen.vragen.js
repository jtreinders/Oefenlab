/* Vragenbank: Impuls en botsingen (natuurkunde, havo/vwo bovenbouw)
   Eigen vragen bij het lab Impuls en botsingen (natuurkunde/impuls-botsingen/), één leerdoel per onderdeel van Oefenen.
   Velden: zie banken/LEESMIJ.txt. Naar rechts is positief. */
(function(){
const L=['../natuurkunde/impuls-botsingen/index.html?tab=uitleg','Oefen dit bij Impuls en botsingen'];
TOETSLAB.add({
 id:'impuls-botsingen', vak:'natuurkunde', titel:'Impuls en botsingen', jaren:[4,5,6], niveaus:['havo','vwo'],
 omschrijving:'Impuls, botsingen waarbij voorwerpen samen verder gaan of uit elkaar gaan, stoot, elastische botsingen en impuls en energie combineren.',
 leerdoelen:[
  {id:'impuls',t:'Je kunt de impuls p = m·v berekenen, met een teken voor de richting, en impulsen optellen.',lab:L},
  {id:'samen',t:'Je kunt met behoud van impuls rekenen aan botsingen waarbij de voorwerpen samen verder gaan.',lab:L},
  {id:'uiteen',t:'Je kunt met behoud van impuls rekenen aan afduwen en terugslag.',lab:L},
  {id:'stoot',t:'Je kunt rekenen met de stoot F·Δt = Δp en uitleggen waarom een airbag de kracht verkleint.',lab:L},
  {id:'elastisch',t:'Je kunt elastische en niet-elastische botsingen onderscheiden met de bewegingsenergie.',lab:L},
  {id:'combineren',t:'Je kunt impuls- en energiebehoud na elkaar gebruiken, en impuls als vector behandelen.',lab:L},
 ],
 vragen:[
 {id:'ib01',rtti:'R',ld:'impuls',type:'getal',q:'Een auto van 1200 kg rijdt met 15 m/s. Bereken de impuls.',a:18000,tol:0.01,eenheid:'kg m/s',uitleg:'p = m·v = 1200 × 15 = 1,8 × 10⁴ kg m/s.'},
 {id:'ib02',rtti:'T1',ld:'impuls',type:'getal',q:'Een bal van 0,40 kg rolt met 5,0 m/s naar rechts tegen een muur en kaatst terug met 5,0 m/s. Bereken de verandering van de impuls (naar rechts is positief).',a:-4,tol:0.01,eenheid:'kg m/s',uitleg:'Δp = m·v<sub>na</sub> − m·v<sub>voor</sub> = 0,40 × (−5,0) − 0,40 × 5,0 = −4,0 kg m/s.'},
 {id:'ib03',rtti:'T1',ld:'impuls',type:'getal',q:'Karretje A (2,0 kg) rijdt met 3,0 m/s naar rechts, karretje B (1,0 kg) met 4,0 m/s naar links. Bereken de totale impuls (naar rechts is positief).',a:2,tol:0.01,eenheid:'kg m/s',uitleg:'2,0 × 3,0 + 1,0 × (−4,0) = 6,0 − 4,0 = 2,0 kg m/s.'},
 {id:'ib04',rtti:'T1',ld:'samen',type:'getal',q:'Een auto van 1500 kg rijdt met 20 m/s achterop een stilstaande auto van 1000 kg. Ze haken in elkaar. Bereken hun snelheid direct na de botsing.',a:12,tol:0.01,eenheid:'m/s',uitleg:'1500 × 20 = (1500 + 1000)·u, dus u = 30 000/2500 = 12 m/s.'},
 {id:'ib05',rtti:'T2',ld:'samen',type:'getal',q:'Karretje A (2,0 kg, 3,0 m/s naar rechts) botst op karretje B (1,0 kg, 3,0 m/s naar links). Ze blijven aan elkaar zitten. Bereken hun snelheid (naar rechts is positief).',a:1,tol:0.01,eenheid:'m/s',uitleg:'(2,0 × 3,0 − 1,0 × 3,0)/3,0 = 1,0 m/s naar rechts.'},
 {id:'ib06',rtti:'T2',ld:'samen',type:'getal',q:'Bij de botsing van een auto van 1500 kg (20 m/s) op een stilstaande auto van 1000 kg gaan ze samen verder met 12 m/s. Hoeveel bewegingsenergie gaat er verloren?',a:120,tol:0.01,eenheid:'kJ',uitleg:'Voor: ½ × 1500 × 20² = 300 kJ. Na: ½ × 2500 × 12² = 180 kJ. Verlies: 120 kJ.'},
 {id:'ib07',rtti:'T1',ld:'uiteen',type:'getal',q:'Twee schaatsers staan stil en duwen zich van elkaar af. De schaatser van 60 kg krijgt 2,0 m/s. Hoe snel gaat de schaatser van 40 kg?',a:3,tol:0.01,eenheid:'m/s',uitleg:'0 = 60 × 2,0 + 40·v, dus v = −3,0 m/s: 3,0 m/s de andere kant op.'},
 {id:'ib08',rtti:'T1',ld:'uiteen',type:'getal',q:'Een geweer van 4,0 kg schiet een kogel van 10 g af met 400 m/s. Hoe groot is de terugslagsnelheid van het geweer?',a:1,tol:0.01,eenheid:'m/s',uitleg:'0,010 × 400 = 4,0 × v, dus v = 1,0 m/s naar achteren.'},
 {id:'ib09',rtti:'R',ld:'uiteen',type:'mc',q:'Twee voorwerpen staan eerst stil en duwen zich van elkaar af. Hoe groot is de totale impuls daarna?',opts:['nul','gelijk aan de impuls van het zwaarste voorwerp','de som van beide impulsen zonder tekens','groter dan nul, want ze bewegen'],a:0,uitleg:'De totale impuls was nul en blijft nul: de impulsen zijn even groot en tegengesteld.'},
 {id:'ib10',rtti:'T1',ld:'stoot',type:'getal',q:'Een voetbal van 0,45 kg krijgt bij een trap in 0,010 s een snelheid van 20 m/s. Bereken de gemiddelde kracht op de bal.',a:900,tol:0.01,eenheid:'N',uitleg:'F = Δp/Δt = 0,45 × 20 / 0,010 = 900 N.'},
 {id:'ib11',rtti:'T2',ld:'stoot',type:'mc',q:'Waarom verkleint een airbag de kracht op je hoofd bij een botsing?',opts:['De impulsverandering duurt langer, dus F = Δp/Δt wordt kleiner.','De impulsverandering wordt kleiner.','Je snelheid na de botsing wordt groter.','De airbag maakt je massa kleiner.'],a:0,uitleg:'Je hoofd moet toch tot stilstand komen (zelfde Δp), maar over een langere tijd.'},
 {id:'ib12',rtti:'T2',ld:'stoot',type:'getal',q:'In een (F,t)-diagram is de kracht een driehoek: van 0 naar 600 N en terug naar 0, in totaal 0,020 s. Bereken de stoot.',a:6,tol:0.01,eenheid:'N s',uitleg:'De stoot is de oppervlakte: ½ × 0,020 × 600 = 6,0 N s.'},
 {id:'ib13',rtti:'R',ld:'elastisch',type:'mc',q:'Wanneer heet een botsing elastisch?',opts:['Als de totale bewegingsenergie gelijk blijft','Als de totale impuls gelijk blijft','Als de voorwerpen aan elkaar blijven zitten','Als één voorwerp stil blijft staan'],a:0,uitleg:'Impuls is bij elke botsing behouden. Bij een elastische botsing ook de bewegingsenergie.'},
 {id:'ib14',rtti:'T1',ld:'elastisch',type:'mc',q:'Bij een wieg van Newton laat je twee ballen tegelijk los. Wat gebeurt er aan de andere kant?',opts:['Er schieten twee ballen weg.','Er schiet één bal weg, twee keer zo snel.','Alle ballen gaan samen bewegen.','Er gebeurt niets.'],a:0,uitleg:'Alleen met twee ballen met dezelfde snelheid zijn impuls én energie allebei behouden.'},
 {id:'ib15',rtti:'T2',ld:'elastisch',type:'getal',q:'Een biljartbal botst recht en elastisch met 3,0 m/s op een stilliggende, even zware bal. Hoe snel gaat de geraakte bal daarna?',a:3,tol:0.01,eenheid:'m/s',uitleg:'Bij gelijke massa’s ruilen ze van snelheid: de eerste bal staat stil, de tweede gaat met 3,0 m/s.'},
 {id:'ib16',rtti:'I',ld:'combineren',type:'getal',q:'Een kogel van 20 g (300 m/s) schiet in een blok van 1,98 kg dat aan touwen hangt (ballistische slinger). Hoe hoog zwaait het blok met de kogel omhoog? Geef het antwoord in cm (g = 9,81 m/s²).',a:45.9,tol:0.15,eenheid:'cm',uitleg:'Impuls: u = 0,020 × 300 / 2,00 = 3,0 m/s. Energie: h = u²/(2g) = 9,0/19,6 = 0,46 m = 46 cm.'},
 {id:'ib17',rtti:'T2',ld:'combineren',type:'mc',q:'Bij een ballistische slinger gebruik je eerst impulsbehoud en daarna energiebehoud. Waarom niet energiebehoud voor de hele beweging?',opts:['Tijdens het inslaan gaat bewegingsenergie verloren aan warmte en vervorming.','Tijdens het inslaan is impuls niet behouden.','Energiebehoud geldt niet bij een slinger.','Dat mag wel; het geeft hetzelfde antwoord.'],a:0,uitleg:'De inslag is niet-elastisch. Daarna, tijdens het omhoog zwaaien, geldt wel energiebehoud.'},
 {id:'ib18',rtti:'T2',ld:'combineren',type:'getal',q:'Bij een schuine botsing is de totale impuls in de y-richting vóór de botsing nul. Na de botsing heeft bal A in de y-richting +0,15 kg m/s. Hoeveel heeft bal B in de y-richting?',a:-0.15,tol:0.01,eenheid:'kg m/s',uitleg:'Impuls is een vector: ook in de y-richting blijft het totaal nul. Dus −0,15 kg m/s.'},
 ]
});
})();
