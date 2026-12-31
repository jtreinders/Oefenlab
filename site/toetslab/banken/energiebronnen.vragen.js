/* Vragenbank: Energiebronnen en opslag (natuurkunde, vmbo en havo/vwo)
   Eigen vragen bij het lab Energiebronnen en opslag (natuurkunde/energiebronnen/).
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=['../natuurkunde/energiebronnen/index.html?tab=uitleg','Oefen dit bij Energiebronnen en opslag'], H=['havo'];
TOETSLAB.add({
 id:'energiebronnen', vak:'natuurkunde', titel:'Energiebronnen en opslag', jaren:[3,4], niveaus:['vmbo-kgt','vmbo-gt','havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Van energiebron naar stroom, verbrandingswarmte, capaciteit van een accu, energiedichtheid, opslag met waterstof en bronnen vergelijken. Voor havo/vwo ook rekenen aan een stuwmeer.',
 leerdoelen:[
  {id:'soort',t:'Je kunt uitleggen welke energiebronnen fossiel of hernieuwbaar zijn en of ze opraken.',lab:L},
  {id:'keten',t:'Je kunt de energie-omzettingen in een centrale, windturbine en zonnecel beschrijven.',lab:L},
  {id:'brandstof',t:'Je kunt rekenen met de verbrandingswarmte van een brandstof.',lab:L},
  {id:'capaciteit',t:'Je kunt met de capaciteit uitrekenen hoelang een accu het doet.',lab:L},
  {id:'wattuur',t:'Je kunt de energie in een accu uitrekenen met spanning en capaciteit.',lab:L},
  {id:'dichtheid',t:'Je kunt uitleggen wat energiedichtheid is en ermee rekenen.',lab:L},
  {id:'opslag',t:'Je kunt manieren van opslag vergelijken en het verlies berekenen.',lab:L},
  {id:'kiezen',t:'Je kunt voordelen en nadelen van energiebronnen tegen elkaar afwegen.',lab:L},
  {id:'milieu',t:'Je kunt uitleggen wat koelwater van een centrale met een rivier doet.',lab:L},
  {id:'meer',t:'Je kunt berekenen hoeveel energie je opslaat in een stuwmeer.',lab:L},
 ],
 vragen:[
 {id:'eb01',rtti:'R',ld:'soort',type:'mc',q:'Welke energiebron is fossiel?',opts:['aardgas','wind','uraan','waterkracht'],a:0,uitleg:'Aardgas is ontstaan uit resten van planten en dieren.'},
 {id:'eb02',rtti:'T1',ld:'soort',type:'jo',q:'Juist of onjuist?',rij:[['Uraan raakt op.',true],['Zonlicht is een hernieuwbare bron.',true],['Steenkool wordt elk jaar aangevuld.',false],['Waterstof vind je los in de grond, net als aardgas. Je hoeft het dus nooit te maken.',false]],uitleg:'Bijna alle waterstof die we gebruiken, moet je eerst maken. Dat kost energie.'},
 {id:'eb03',rtti:'T2',ld:'soort',type:'mc',q:'Een land stookt hout in een centrale. Wanneer is dat hernieuwbaar?',opts:['als er net zoveel bomen bij groeien als er worden gekapt','als het hout droog is','altijd, want hout komt van bomen','nooit, want hout is een fossiele brandstof'],a:0,uitleg:'Alleen dan blijft de voorraad gelijk.'},
 {id:'eb04',rtti:'R',ld:'keten',type:'volgorde',q:'Een kolencentrale maakt stroom. Zet de onderdelen in de goede volgorde.',items:['vuur','ketel met water','turbine','generator'],uitleg:'Vuur maakt stoom. De stoom draait de turbine. De turbine draait de generator.'},
 {id:'eb05',rtti:'T1',ld:'keten',type:'mc',q:'Welke omzetting gebeurt er in een generator?',opts:['bewegingsenergie → elektrische energie','warmte → bewegingsenergie','chemische energie → warmte','elektrische energie → licht'],a:0,uitleg:'In een generator draait een magneet bij een spoel.'},
 {id:'eb06',rtti:'T2',ld:'keten',type:'mc',q:'Welke manier om stroom te maken heeft géén generator nodig?',opts:['een zonnecel','een windturbine','een kerncentrale','een waterkrachtcentrale'],a:0,uitleg:'Een zonnecel zet licht meteen om in elektrische energie.'},
 {id:'eb07',rtti:'R',ld:'brandstof',type:'getal',q:'De verbrandingswarmte van aardgas is 32 MJ per m³. Hoeveel warmte geeft 4 m³ aardgas?',a:128,tol:1,eenheid:'MJ',uitleg:'32 · 4 = 128 MJ.'},
 {id:'eb08',rtti:'T1',ld:'brandstof',type:'getal',q:'Voor het verwarmen van een huis is 640 MJ nodig. Aardgas geeft 32 MJ per m³. Hoeveel m³ gas is er nodig als alle warmte nuttig is?',a:20,tol:0.2,eenheid:'m³',uitleg:'640/32 = 20 m³.'},
 {id:'eb09',rtti:'T2',ld:'brandstof',type:'getal',q:'Een aggregaat verbrandt 3 liter benzine. De verbrandingswarmte is 33 MJ per liter. Het rendement is 20 %. Hoeveel elektrische energie levert het aggregaat?',a:19.8,tol:0.3,eenheid:'MJ',uitleg:'33 · 3 = 99 MJ. Daarvan is 20 % stroom: 0,20 · 99 = 19,8 MJ.'},
 {id:'eb10',rtti:'R',ld:'capaciteit',type:'getal',q:'Een accu heeft een capaciteit van 18 Ah. Er loopt een stroom van 3 A. Na hoeveel uur is hij leeg?',a:6,tol:0.05,eenheid:'uur',uitleg:'t = C/I = 18/3 = 6 uur.'},
 {id:'eb11',rtti:'T1',ld:'capaciteit',type:'getal',q:'Een telefoonaccu heeft een capaciteit van 4000 mAh. De telefoon gebruikt gemiddeld 0,20 A. Hoeveel uur doet hij het?',a:20,tol:0.2,eenheid:'uur',uitleg:'4000 mAh = 4 Ah. 4/0,20 = 20 uur.'},
 {id:'eb12',rtti:'T2',ld:'capaciteit',type:'mc',q:'Een zaklamp brandt 8 uur op een volle accu. Je zet hem op de felle stand. De stroom wordt vier keer zo groot. Hoelang brandt hij nu op een volle accu?',opts:['2 uur','4 uur','8 uur','32 uur'],a:0,uitleg:'Vier keer zoveel stroom betekent een vierde van de tijd: 8/4 = 2 uur.'},
 {id:'eb13',rtti:'R',ld:'wattuur',type:'getal',q:'Een accu heeft een spanning van 12 V en een capaciteit van 50 Ah. Hoeveel energie zit erin?',a:600,tol:3,eenheid:'Wh',uitleg:'E = U · C = 12 · 50 = 600 Wh.'},
 {id:'eb14',rtti:'T1',ld:'wattuur',type:'getal',q:'Een fietsaccu van 36 V heeft een capaciteit van 10 Ah. De motor gebruikt 90 W. Hoeveel uur kun je fietsen op een volle accu?',a:4,tol:0.05,eenheid:'uur',uitleg:'E = 36 · 10 = 360 Wh. t = 360/90 = 4 uur.'},
 {id:'eb15',rtti:'T2',ld:'wattuur',type:'mc',q:'Accu A: 12 V en 20 Ah. Accu B: 48 V en 10 Ah. Welke accu bevat de meeste energie?',opts:['accu B','accu A','ze bevatten evenveel','dat kun je niet weten'],a:0,uitleg:'A: 12 · 20 = 240 Wh. B: 48 · 10 = 480 Wh.'},
 {id:'eb16',rtti:'R',ld:'dichtheid',type:'mc',q:'Wat zegt de energiedichtheid in MJ/kg?',opts:['hoeveel energie er in 1 kg zit','hoe snel de energie vrijkomt','hoeveel kilogram er in 1 liter zit','hoe groot het rendement is'],a:0,uitleg:'MJ/kg betekent megajoule per kilogram.'},
 {id:'eb17',rtti:'T1',ld:'dichtheid',type:'getal',q:'Een accu heeft een energiedichtheid van 0,60 MJ/kg. In een auto is 240 MJ nodig. Hoeveel kilogram accu is dat?',a:400,tol:4,eenheid:'kg',uitleg:'240/0,60 = 400 kg.'},
 {id:'eb18',rtti:'T2',ld:'dichtheid',type:'jo',q:'Per kilogram: benzine 44 MJ, waterstof 120 MJ. Per liter: benzine 33 MJ, waterstof onder hoge druk 4,8 MJ. Juist of onjuist?',rij:[['Bij evenveel energie is waterstof lichter dan benzine.',true],['Bij evenveel energie neemt waterstof minder ruimte in dan benzine.',false],['Een tank voor waterstof moet groter zijn dan een benzinetank met evenveel energie.',true]],uitleg:'Per kilogram wint waterstof, per liter wint benzine.'},
 {id:'eb19',rtti:'R',ld:'opslag',type:'mc',q:'Wat gebeurt er bij elektrolyse van water?',opts:['Met stroom wordt water gesplitst in waterstof en zuurstof.','Waterstof en zuurstof worden samen water.','Water wordt stoom.','Water wordt omhoog gepompt.'],a:0,uitleg:'In een brandstofcel gebeurt precies het omgekeerde.'},
 {id:'eb20',rtti:'T1',ld:'opslag',type:'getal',q:'Je slaat 30 kWh op in een accu. Het rendement van opslaan en terughalen is 90 %. Hoeveel kWh krijg je terug?',a:27,tol:0.2,eenheid:'kWh',uitleg:'0,90 · 30 = 27 kWh.'},
 {id:'eb21',rtti:'T2',ld:'opslag',type:'getal',q:'Van 50 kWh stroom maak je waterstof (rendement 70 %). Een brandstofcel maakt er weer stroom van (rendement 60 %). Hoeveel kWh krijg je terug?',a:21,tol:0.3,eenheid:'kWh',uitleg:'50 · 0,70 = 35 kWh. 35 · 0,60 = 21 kWh.'},
 {id:'eb22',rtti:'R',ld:'kiezen',type:'mc',q:'Welk nadeel hoort bij een kerncentrale?',opts:['Er ontstaat radioactief afval.','Er komt veel CO₂ vrij bij het splijten.','Hij werkt alleen als het waait.','Hij heeft elke dag heel veel brandstof nodig.'],a:0,uitleg:'Een kerncentrale geeft weinig CO₂ en gebruikt weinig brandstof.'},
 {id:'eb23',rtti:'T1',ld:'kiezen',type:'getal',q:'Een kolencentrale geeft 820 g CO₂ per kWh, een windturbine 11 g per kWh. Een gezin gebruikt 3000 kWh per jaar. Hoeveel kilogram CO₂ scheelt het als alle stroom van wind komt?',a:2427,tol:25,eenheid:'kg',uitleg:'820 − 11 = 809 g per kWh. 809 · 3000 = 2 427 000 g = 2427 kg.'},
 {id:'eb24',rtti:'T2',ld:'kiezen',type:'mc',q:'Een eiland wil alle stroom uit zon en wind halen. Wat heeft het eiland daarnaast in elk geval nodig?',opts:['opslag, voor donkere en windstille uren','een ketel om stoom te maken','een kolenmijn','een extra generator in elk zonnepaneel'],a:0,uitleg:'Zon en wind leveren niet op elk moment. Met opslag overbrug je die uren.'},
 {id:'eb28',rtti:'R',ld:'milieu',type:'mc',q:'Een centrale loost warm koelwater in een rivier. Hoe heet dat?',opts:['thermische verontreiniging','chemische verontreiniging','luchtverontreiniging','geluidsoverlast'],a:0,uitleg:'Het water is niet vies, maar wel warmer. Dat heet thermische verontreiniging.'},
 {id:'eb29',rtti:'T1',ld:'milieu',type:'mc',q:'Waarom is warm rivierwater slecht voor vissen?',opts:['Er kan minder zuurstof in oplossen.','Er zit meer zuurstof in.','Het water wordt zout.','Het water stroomt niet meer.'],a:0,uitleg:'In warm water lost minder zuurstof op. Vissen krijgen het dan benauwd.'},
 {id:'eb30',rtti:'T2',ld:'milieu',type:'mc',q:'In een droge, warme zomer moet een centrale aan de rivier minder stroom maken. Wat is de reden?',opts:['Er stroomt weinig water, dus het koelwater maakt de rivier te warm.','De brandstof brandt slechter als het warm is.','De generator werkt alleen in de winter.','Er is geen water nodig om te koelen.'],a:0,uitleg:'Met weinig water stijgt de temperatuur sneller. De rivier mag niet te warm worden.'},
 {id:'eb25',rtti:'R',niv:H,ld:'meer',type:'mc',q:'Je pompt twee keer zoveel water naar een twee keer zo hoog meer. Hoeveel keer zo groot wordt de opgeslagen energie?',opts:['4 keer','2 keer','8 keer','Die blijft gelijk.'],a:0,uitleg:'E = m · g · h. Twee keer m en twee keer h geeft 2 · 2 = 4 keer.'},
 {id:'eb26',rtti:'T1',niv:H,ld:'meer',type:'getal',q:'In een stuwmeer ligt 1000 ton water op 200 m hoogte. Neem g = 9,81 m/s². Bereken de zwaarte-energie in kWh.',a:545,tol:8,eenheid:'kWh',uitleg:'E = 1,000·10⁶ · 9,81 · 200 = 1,96·10⁹ J. Delen door 3,6·10⁶ geeft 545 kWh.'},
 {id:'eb27',rtti:'T2',niv:H,ld:'meer',type:'getal',q:'Een huis heeft ’s nachts 5,0 kWh nodig. Hoeveel ton water moet daarvoor 100 m omlaag? Reken zonder verlies, met g = 9,81 m/s².',a:18.35,tol:0.4,eenheid:'ton',uitleg:'E = 5,0 · 3,6·10⁶ = 1,8·10⁷ J. m = E/(g · h) = 1,8·10⁷/981 = 1,83·10⁴ kg. Dat is 18 ton.'}
 ]
});
})();
