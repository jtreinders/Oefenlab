/* Vragenbank: Ademhaling en verbranding (biologie)
   Eigen vragen voor de onderbouw: ademhalen, gaswisseling, gezonde longen, verbranding en energie, en ademhaling bij dieren.
   Lichaamstemperatuur zit hier nog niet in. Geen methodenamen of hoofdstuknummers in de teksten. */
(function(){
function lab(id) { return ['../biologie/ademhaling/ademhalingslab.html?tab=uitleg&onderwerp=' + id, 'Bekijk dit bij Ademhaling']; }
const GT=['vmbo-gt','havo'];
TOETSLAB.add({
 id:'ademhaling-en-verbranding', vak:'biologie', titel:'Ademhaling en verbranding', jaren:[2], niveaus:['vmbo-bk','vmbo-kgt','vmbo-gt','havo'],
 omschrijving:'Ademhalen, gaswisseling, gezonde longen, verbranding en energie, en ademhaling bij dieren.',
 foutsoorten:{
  inuit:{t:'Inademen en uitademen omgedraaid',tip:'Inademen: de borstholte wordt groter. De tussenribspieren trekken samen en de ribben gaan omhoog, of het middenrif trekt samen en wordt plat. Bekijk het bij Ademhaling.'},
  gassen:{t:'Zuurstof en koolstofdioxide verwisseld',tip:'Zuurstof gaat het bloed in (in de longen) en de cellen in (in de organen). Koolstofdioxide gaat precies de andere kant op.'}
 },
 leerdoelen:[
  {id:'waarom',t:'Je kunt uitleggen waarom je ademhaalt en hoe ademhaling, vertering en bloedsomloop samenwerken.',lab:lab('waarom')},
  {id:'route',t:'Je kunt de delen van het ademhalingsstelsel en hun functie benoemen, en uitleggen waarom je beter door je neus ademt.',lab:lab('ademhalen')},
  {id:'spieren',t:'Je kunt uitleggen hoe in- en uitademen gaan, en het verschil tussen borst- en buikademhaling benoemen.',lab:lab('ademhalen')},
  {id:'regeling',t:'Je kunt benoemen hoe je lichaam regelt hoe snel je ademhaalt.',lab:lab('ademhalen')},
  {id:'longblaasjes',t:'Je kunt de bouw en functie van de longblaasjes benoemen en de gaswisseling in de longblaasjes beschrijven.',lab:lab('gaswisseling')},
  {id:'weefsel',t:'Je kunt de gaswisseling tussen het bloed en de lichaamscellen beschrijven.',lab:lab('gaswisseling')},
  {id:'lucht',t:'Je kunt benoemen waarin ingeademde en uitgeademde lucht verschillen.',lab:lab('gaswisseling')},
  {id:'fijnstof',t:'Je kunt benoemen waardoor fijnstof je ademhaling belemmert.',lab:lab('gezond')},
  {id:'roken',t:'Je kunt benoemen waardoor roken en vapen ongezond zijn.',lab:lab('gezond')},
  {id:'ziekten',t:'Je kunt benoemen wat er aan de hand is bij astma, bronchitis en COPD.',lab:lab('gezond')},
  {id:'energie',t:'Je kunt uitleggen dat je cellen bij verbranding energie vrijmaken en dat daarbij zuurstof nodig is en koolstofdioxide vrijkomt.',lab:lab('verbranding')},
  {id:'schema',t:'Je kunt de verbranding in je cellen in een schema weergeven.',lab:lab('verbranding')},
  {id:'kringloop',t:'Je kunt uitleggen dat verbranding en fotosynthese samen een kringloop vormen.',lab:lab('verbranding')},
  {id:'dieren',t:'Je kunt uitleggen hoe vissen, insecten, vogels en amfibieën ademhalen.',lab:lab('dieren')},
 ],
 vragen:[
 /* ---------- waarom adem je? ---------- */
 {id:'w1',rtti:'R',ld:'waarom',type:'mc',q:'Waarom haal je adem?',opts:['om zuurstof op te nemen en koolstofdioxide af te geven','om koolstofdioxide op te nemen en zuurstof af te geven','om je longen schoon te houden','om water op te nemen'],a:0,ftag:{1:'gassen'}},
 {id:'w2',rtti:'R',ld:'waarom',type:'koppel',q:'Wat doet elk stelsel?',paren:[['ademhalingsstelsel','zuurstof in het bloed'],['verteringsstelsel','glucose in het bloed'],['bloedvatenstelsel','stoffen naar alle cellen']],extra:['koolstofdioxide maken'],p:2,ftag:'verwisseling'},
 {id:'w3',rtti:'R',ld:'waarom',type:'mc',q:'Waar komt de zuurstof in de lucht vandaan?',opts:['van groene planten, door fotosynthese','van dieren, door verbranding','uit de grond','uit het water van de zee'],a:0},
 {id:'w4',rtti:'T2',ld:'waarom',type:'open',ctx:'Bij mensen met zieke longen werkt het ademhalingsstelsel niet goed.',q:'Leg uit waarom zij snel moe zijn. Gebruik de woorden zuurstof en verbranding.',p:2,model:'Er komt minder zuurstof in hun bloed. Hun cellen krijgen minder zuurstof voor de verbranding. Er komt dan minder energie vrij.',punten:[['minder zuurstof in het bloed / bij de cellen',1],['minder verbranding, dus minder energie',1]]},

 /* ---------- ademhalen: onderdelen ---------- */
 {id:'r1',rtti:'R',ld:'route',type:'volgorde',q:'Zet de weg van de lucht bij het inademen in de goede volgorde.',items:['neusholte','keelholte','luchtpijp','bronchiën','longblaasjes'],p:2},
 {id:'r2',rtti:'R',ld:'route',type:'mc',q:'Hoe heten de twee takken waarin de luchtpijp zich splitst?',opts:['bronchiën','longblaasjes','tracheeën','haarvaten'],a:0,ftag:'verwisseling'},
 {id:'r3',rtti:'R',ld:'route',type:'mc',q:'Waarvoor dienen de kraakbeenringen in de wand van de luchtpijp?',opts:['Ze houden de luchtpijp open.','Ze maken de lucht warm.','Ze vangen stof op.','Ze nemen zuurstof op.'],a:0},
 {id:'r4',rtti:'R',ld:'route',type:'mm',q:'Welke voordelen heeft ademen door je neus?',opts:['De lucht wordt schoner.','De lucht wordt warmer en vochtiger.','Je ruikt gevaar, zoals brand.','Er komt meer koolstofdioxide in je longen.'],a:[0,1,2],p:2},
 {id:'r5',rtti:'R',ld:'route',type:'koppel',q:'Wat doet het?',paren:[['neushaartjes','grote stofdeeltjes tegenhouden'],['slijm','stof en ziekteverwekkers vasthouden'],['trilharen','slijm naar de keelholte bewegen']],extra:['zuurstof opnemen'],p:2,ftag:'verwisseling'},
 {id:'r6',rtti:'T2',ld:'route',type:'mc',q:'Het slijm uit je luchtwegen gaat naar je keelholte. Wat gebeurt er dan meestal mee?',opts:['Je slikt het door. Het maagzuur maakt de ziekteverwekkers onschadelijk.','Het gaat terug naar de longen.','Het wordt opgenomen in het bloed.','Het verdampt.'],a:0},
 {id:'r7',rtti:'T2',ld:'route',type:'mc',niv:GT,q:'De kraakbeenringen van de luchtpijp hebben de vorm van een hoefijzer. De open kant ligt tegen de slokdarm. Wat is het voordeel?',opts:['Een hap eten kan door de slokdarm, want die kan dan uitzetten.','De luchtpijp kan zo dichtklappen tijdens het slapen.','De lucht kan zo de slokdarm in.','Er komt zo meer zuurstof in de luchtpijp.'],a:0},
 {id:'r8',rtti:'R',ld:'route',type:'woord',q:'Hoe heten de kleinste vertakkingen van de longen, waar de lucht in terechtkomt?',a:['longblaasjes','longblaasje'],ftag:'verwisseling'},

 /* ---------- ademhalen: spieren ---------- */
 {id:'s1',rtti:'R',ld:'spieren',type:'mc',q:'Welke spieren helpen bij de borstademhaling?',opts:['de tussenribspieren','het middenrif','de buikspieren','de hartspier'],a:0,ftag:'verwisseling'},
 {id:'s2',rtti:'R',ld:'spieren',type:'mc',q:'Wat helpt bij de buikademhaling?',opts:['het middenrif','de tussenribspieren','de luchtpijp','de bronchiën'],a:0,ftag:'verwisseling'},
 {id:'s3',rtti:'T1',ld:'spieren',type:'volgorde',q:'Zet de stappen van inademen met borstademhaling in de goede volgorde.',items:['De tussenribspieren trekken samen.','De ribben gaan omhoog en naar buiten.','De borstholte wordt groter.','Er stroomt lucht de longen in.'],p:2,ftag:'inuit'},
 {id:'s4',rtti:'T1',ld:'spieren',type:'jo',q:'Juist of onjuist? Het gaat over inademen.',rij:[['De borstholte wordt groter.',true],['Het middenrif wordt platter.',true],['De longen worden kleiner.',false],['De tussenribspieren ontspannen.',false]],p:2,ftag:'inuit'},
 {id:'s5',rtti:'T1',ld:'spieren',type:'mc',q:'Wat gebeurt er bij het uitademen met buikademhaling?',opts:['Het middenrif ontspant en wordt weer bol. De borstholte wordt kleiner.','Het middenrif trekt samen en wordt plat. De borstholte wordt groter.','De ribben gaan omhoog.','De luchtpijp trekt samen.'],a:0,ftag:{1:'inuit'}},
 {id:'s6',rtti:'T2',ld:'spieren',type:'mc',q:'Je kijkt naar een klasgenoot. Bij elke ademhaling gaat vooral de buik naar voren. Welke ademhaling is dit?',opts:['buikademhaling','borstademhaling'],a:0,vast:1},
 {id:'s7',rtti:'T2',ld:'spieren',type:'koppel',ctx:'In een klokmodel stelt een glazen stolp met twee ballonnen en een rubber vlies de ademhaling na.',q:'Wat stelt elk deel voor?',paren:[['glazen stolp','borstkas'],['ballonnen','longen'],['rubber vlies','middenrif'],['buisje','luchtpijp']],p:2,ftag:'verwisseling'},
 {id:'s8',rtti:'T2',ld:'spieren',type:'mc',ctx:'Je trekt het rubber vlies onder de stolp van het klokmodel omlaag.',q:'Wat gebeurt er met de ballonnen?',opts:['Ze worden groter: er stroomt lucht in.','Ze worden kleiner: er stroomt lucht uit.','Er gebeurt niets.'],a:0,vast:1,ftag:'inuit'},
 {id:'s9',rtti:'I',ld:'spieren',type:'open',q:'Leg uit waardoor er lucht in je longen stroomt als je middenrif samentrekt.',p:2,model:'Het middenrif wordt platter. Daardoor wordt de borstholte groter en worden de longen groter. Dan stroomt er lucht naar binnen.',punten:[['middenrif plat → borstholte groter',1],['longen worden groter, dus lucht stroomt in',1]],ftag:'inuit'},

 /* ---------- ademhalen: regeling ---------- */
 {id:'g1',rtti:'R',ld:'regeling',type:'mc',q:'Wat meten de zintuigen in je halsslagaders?',opts:['hoeveel koolstofdioxide er in het bloed zit','hoeveel water er in het bloed zit','hoe snel je hart klopt','hoe warm de lucht is'],a:0,ftag:'gassen'},
 {id:'g2',rtti:'R',ld:'regeling',type:'mc',niv:GT,q:'Waar ligt het ademcentrum?',opts:['in de hersenstam','in de longen','in het middenrif','in de halsslagader'],a:0},
 {id:'g3',rtti:'T1',ld:'regeling',type:'volgorde',q:'Je gaat rennen. Zet in de goede volgorde.',items:['Je spiercellen maken meer koolstofdioxide.','Zintuigen in de halsslagaders meten meer koolstofdioxide.','Je hersenen sturen meer signalen naar je ademhalingsspieren.','Je ademt sneller en dieper.'],p:2},
 {id:'g4',rtti:'T2',ld:'regeling',type:'mc',q:'Waarom is het goed dat je ademhaling vanzelf gaat?',opts:['Je ademt dan ook als je slaapt of aan iets anders denkt.','Je ademt dan nooit sneller.','Je hebt dan minder zuurstof nodig.','Je longen worden dan groter.'],a:0},

 /* ---------- gaswisseling: longblaasjes ---------- */
 {id:'l1',rtti:'R',ld:'longblaasjes',type:'mc',q:'Waar vindt de gaswisseling in de longen plaats?',opts:['in de longblaasjes','in de luchtpijp','in de bronchiën','in de neusholte'],a:0,ftag:'verwisseling'},
 {id:'l2',rtti:'R',ld:'longblaasjes',type:'mc',q:'Wat ligt er rond elk longblaasje?',opts:['een netje van haarvaten','een kraakbeenring','een laagje slijm met trilharen','een spiertje'],a:0},
 {id:'l3',rtti:'T1',ld:'longblaasjes',type:'koppel',q:'Welke kant op gaat het gas in een longblaasje?',paren:[['zuurstof','van het longblaasje naar het bloed'],['koolstofdioxide','van het bloed naar het longblaasje']],p:1,ftag:'gassen'},
 {id:'l4',rtti:'R',ld:'longblaasjes',type:'mc',niv:GT,q:'Elke long heeft ongeveer 150 miljoen longblaasjes. Wat is het voordeel?',opts:['Het oppervlak voor de gaswisseling is heel groot.','De longen worden zwaarder.','De lucht blijft langer warm.','Er kan meer slijm in.'],a:0},
 {id:'l5',rtti:'I',ld:'longblaasjes',type:'open',niv:GT,q:'De gaswisseling in een longblaasje gaat razendsnel. Leg uit waardoor. Noem twee redenen.',p:2,model:'Zuurstof hoeft maar door twee dunne lagen cellen: de wand van het longblaasje en de wand van het haarvat. En het oppervlak is heel groot, doordat er zoveel longblaasjes en haarvaten zijn.',punten:[['maar twee dunne cellagen (wand longblaasje en wand haarvat)',1],['groot oppervlak door veel longblaasjes',1]]},
 {id:'l6',rtti:'T2',ld:'longblaasjes',type:'mc',ctx:'Je ziet een longblaasje met een haarvat. Het bloed stroomt van bloedvat 1 langs het longblaasje naar bloedvat 2.',q:'Welk bloed bevat meer zuurstof?',opts:['het bloed in bloedvat 2','het bloed in bloedvat 1','ze bevatten evenveel'],a:0,vast:1,ftag:{1:'gassen'}},
 {id:'l7',rtti:'R',ld:'longblaasjes',type:'woord',q:'Hoe heet de uitwisseling van zuurstof en koolstofdioxide?',a:['gaswisseling']},

 /* ---------- gaswisseling: weefsel ---------- */
 {id:'e1',rtti:'R',ld:'weefsel',type:'mc',q:'Waaraan zit zuurstof vast in je bloed?',opts:['aan hemoglobine in de rode bloedcellen','aan de witte bloedcellen','aan de bloedplaatjes','aan het bloedplasma'],a:0},
 {id:'e2',rtti:'T1',ld:'weefsel',type:'koppel',q:'Welke kant op gaat het gas bij een spiercel?',paren:[['zuurstof','van het haarvat naar de spiercel'],['koolstofdioxide','van de spiercel naar het haarvat']],p:1,ftag:'gassen'},
 {id:'e3',rtti:'T1',ld:'weefsel',type:'volgorde',q:'Een spiercel maakt koolstofdioxide. Zet de weg naar buiten in de goede volgorde.',items:['spiercel','haarvat in de spier','bloed naar het hart en de longen','longblaasje','luchtpijp','neus of mond'],p:2},
 {id:'e4',rtti:'I',ld:'weefsel',type:'mc',q:'Waarom gaat zuurstof in een spier vanuit het bloed naar de cellen, en in de longen vanuit de lucht naar het bloed?',opts:['Zuurstof gaat steeds van waar veel zuurstof is naar waar weinig is.','Het hart duwt de zuurstof die kant op.','De cellen zuigen de zuurstof aan.','Zuurstof gaat altijd naar het bloed.'],a:0},

 /* ---------- gaswisseling: lucht ---------- */
 {id:'u1',rtti:'R',ld:'lucht',type:'mc',q:'Welk gas zit het meest in lucht?',opts:['stikstof','zuurstof','koolstofdioxide','waterdamp'],a:0},
 {id:'u2',rtti:'T1',ld:'lucht',type:'jo',q:'Juist of onjuist? Vergelijk uitgeademde lucht met ingeademde lucht.',rij:[['Uitgeademde lucht bevat minder zuurstof.',true],['Uitgeademde lucht bevat meer koolstofdioxide.',true],['Uitgeademde lucht is kouder.',false],['Uitgeademde lucht bevat minder stikstof.',false]],p:2,ftag:'gassen'},
 {id:'u3',rtti:'T1',ld:'lucht',type:'getal',q:'Ingeademde lucht bevat 21% zuurstof. Uitgeademde lucht bevat 16% zuurstof. Hoeveel procent zuurstof heeft je lichaam opgenomen? Geef het verschil.',a:5,tol:.01,eenheid:'%',uitleg:'21 − 16 = 5 procentpunt.'},
 {id:'u4',rtti:'T2',ld:'lucht',type:'mc',ctx:'Bij mond-op-mondbeademing blaas je je eigen uitgeademde lucht in de longen van een slachtoffer.',q:'Waarom helpt dat?',opts:['Uitgeademde lucht bevat nog 16% zuurstof.','Uitgeademde lucht bevat geen koolstofdioxide.','Uitgeademde lucht is kouder.','Uitgeademde lucht bevat meer zuurstof dan ingeademde lucht.'],a:0,ftag:{3:'gassen'}},
 {id:'u5',rtti:'R',ld:'lucht',type:'mc',q:'Ingeademde lucht bevat 0,04% koolstofdioxide. Hoeveel is het ongeveer in uitgeademde lucht?',opts:['4%','0,04%','16%','78%'],a:0},

 /* ---------- gezonde longen ---------- */
 {id:'f1',rtti:'R',ld:'fijnstof',type:'mc',q:'Wat is fijnstof?',opts:['vaste stofdeeltjes in de lucht die kleiner zijn dan 10 micrometer','een gas in uitgeademde lucht','stof dat in je neus blijft hangen','slijm in je luchtwegen'],a:0},
 {id:'f2',rtti:'T1',ld:'fijnstof',type:'mc',q:'Waarom is fijnstof slecht voor je ademhaling?',opts:['Het komt in de longblaasjes en blijft daar plakken. Er blijft minder oppervlak over voor de gaswisseling.','Het maakt de luchtpijp wijder.','Het neemt zuurstof op uit de lucht.','Het maakt de neushaartjes langer.'],a:0},
 {id:'f3',rtti:'R',ld:'fijnstof',type:'mm',q:'Welke bronnen van luchtvervuiling komen door mensen? Kies alle goede antwoorden.',opts:['verkeer','huishoudens','industrie','landbouw','bomen'],a:[0,1,2,3],p:2},
 {id:'k1',rtti:'R',ld:'roken',type:'koppel',q:'Koppel de stof in tabaksrook aan het gevolg.',paren:[['koolmonoxide','hecht aan hemoglobine, minder zuurstofvervoer'],['nicotine','werkt verslavend'],['teer','laagje op de longblaasjes, trilhaartjes kapot']],p:2,ftag:'verwisseling'},
 {id:'k2',rtti:'T2',ld:'roken',type:'mc',q:'Waarom hoesten rokers vaak?',opts:['Teer beschadigt de trilhaartjes. Slijm hoopt zich op en moet eruit gehoest worden.','Nicotine prikkelt de keel.','Koolmonoxide maakt de longen kleiner.','Rook maakt de luchtpijp wijder.'],a:0},
 {id:'k3',rtti:'R',ld:'roken',type:'mc',q:'Waarom is een vape (e-sigaret) ook verslavend?',opts:['Er zit nicotine in.','Er zit tabak in.','Er zit teer in.','Er zit koolmonoxide in.'],a:0},
 {id:'k4',rtti:'R',ld:'roken',type:'mc',q:'Wat is een meeroker?',opts:['iemand die zelf niet rookt, maar wel de rook van anderen inademt','iemand die meer dan tien sigaretten per dag rookt','iemand die stopt met roken','iemand die vapet'],a:0},
 {id:'k5',rtti:'I',ld:'roken',type:'open',q:'Leg uit waardoor een roker minder goed presteert bij sporten. Gebruik het woord hemoglobine.',p:2,model:'Koolmonoxide uit de rook hecht zich aan hemoglobine. Daar kan dan geen zuurstof meer aan. De rode bloedcellen vervoeren minder zuurstof naar de spieren.',punten:[['koolmonoxide hecht aan hemoglobine',1],['minder zuurstofvervoer naar de spieren',1]]},
 {id:'z1',rtti:'R',ld:'ziekten',type:'koppel',q:'Koppel de aandoening aan de omschrijving.',paren:[['astma','spiertjes in de luchtwegen trekken samen, slijmvlies zwelt op'],['bronchitis','ontsteking van de bronchiën, extra slijm'],['longemfyseem','longblaasjes gaan kapot']],p:2,ftag:'verwisseling'},
 {id:'z2',rtti:'R',ld:'ziekten',type:'mc',q:'Wat doet een puffer bij astma?',opts:['De medicijnen komen direct in de longen en laten de spiertjes ontspannen.','Hij geeft extra zuurstof.','Hij maakt het slijm dikker.','Hij doodt virussen.'],a:0},
 {id:'z3',rtti:'T2',ld:'ziekten',type:'mc',q:'Waardoor heeft iemand met longemfyseem het snel benauwd?',opts:['Een trosje longblaasjes wordt één groot blaasje. Het oppervlak is kleiner, dus er is minder gaswisseling.','De luchtpijp is dicht.','Het middenrif werkt niet meer.','De neus houdt geen stof meer tegen.'],a:0},
 {id:'z4',rtti:'R',ld:'ziekten',type:'mc',q:'Waarom krijgen sommige mensen met ernstige COPD extra zuurstof via een neusbril?',opts:['Hun beschadigde longen nemen te weinig zuurstof op.','Ze ademen te veel koolstofdioxide in.','Hun bloed heeft geen hemoglobine.','Hun neus houdt geen stof tegen.'],a:0},
 {id:'z5',rtti:'R',ld:'ziekten',type:'mc',niv:GT,q:'Welke twee longziekten vallen onder COPD?',opts:['chronische bronchitis en longemfyseem','astma en longemfyseem','astma en bronchitis','griep en astma'],a:0},

 /* ---------- verbranding en energie ---------- */
 {id:'v1',rtti:'R',ld:'energie',type:'mc',q:'Waar vindt verbranding plaats in je lichaam?',opts:['in alle cellen','alleen in de longen','alleen in de spieren','alleen in het hart'],a:0},
 {id:'v2',rtti:'R',ld:'energie',type:'mm',q:'Waarvoor gebruik je de energie uit verbranding?',opts:['bewegen','warm blijven','nieuwe cellen bouwen','zuurstof maken'],a:[0,1,2],p:2},
 {id:'v3',rtti:'T2',ld:'energie',type:'mc',q:'Waarom adem je sneller en dieper als je sport?',opts:['Je spieren verbranden meer glucose en hebben meer zuurstof nodig.','Je longen worden warm.','Je spieren maken zuurstof.','Je hart heeft minder bloed.'],a:0},
 {id:'v4',rtti:'R',ld:'energie',type:'mc',niv:GT,q:'In welk deel van de cel vindt de verbranding plaats?',opts:['in de mitochondriën','in de kern','in de bladgroenkorrels','in het celmembraan'],a:0,ftag:{2:'verwisseling'}},
 {id:'v5',rtti:'R',ld:'schema',type:'koppel',q:'Maak het schema van de verbranding af: glucose + … → … + … + energie.',paren:[['nodig naast glucose','zuurstof'],['ontstaat (gas)','koolstofdioxide'],['ontstaat (vloeistof)','water']],extra:['stikstof'],p:2,ftag:'gassen'},
 {id:'v6',rtti:'R',ld:'schema',type:'mc',q:'Wat is de brandstof voor je cellen?',opts:['glucose','zuurstof','koolstofdioxide','water'],a:0,ftag:{1:'gassen'}},
 {id:'v7',rtti:'T1',ld:'schema',type:'mc',q:'Welke stoffen zijn de verbrandingsproducten?',opts:['koolstofdioxide en water','glucose en zuurstof','zuurstof en water','glucose en koolstofdioxide'],a:0,ftag:'gassen'},
 {id:'v8',rtti:'R',ld:'kringloop',type:'koppel',q:'Koppel het proces aan wat het doet.',paren:[['fotosynthese','neemt koolstofdioxide op en geeft zuurstof af'],['verbranding','neemt zuurstof op en geeft koolstofdioxide af']],p:1,ftag:'gassen'},
 {id:'v9',rtti:'I',ld:'kringloop',type:'open',q:'Leg uit waarom planten wel zonder mensen en dieren kunnen, maar mensen en dieren niet zonder planten.',p:2,model:'Planten maken zelf zuurstof en hun eigen bouwstoffen (glucose) bij de fotosynthese. Mensen en dieren hebben de zuurstof en het voedsel van planten nodig.',punten:[['planten maken zelf zuurstof en voedsel',1],['mensen en dieren hebben zuurstof en voedsel van planten nodig',1]]},
 {id:'v10',rtti:'T2',ld:'kringloop',type:'mc',ctx:'Fatima zet een plant in een afgesloten glazen pot. Ze laat een kaars branden tot hij uitgaat: dan is er te weinig zuurstof om te branden. Na 24 uur in het licht steekt ze de kaars opnieuw aan.',q:'Wat gebeurt er?',opts:['De kaars brandt weer even: de plant heeft zuurstof gemaakt.','De kaars brandt niet: er is nog steeds te weinig zuurstof.','De kaars brandt niet: de plant heeft de zuurstof opgebruikt.'],a:0,vast:1},

 /* ---------- ademhaling bij dieren ---------- */
 {id:'d1',rtti:'R',ld:'dieren',type:'koppel',q:'Hoe ademt het dier?',paren:[['vis','kieuwen'],['insect','tracheeën'],['kikkervisje','uitwendige kieuwen en de huid'],['volwassen kikker','longen en de huid']],p:2,ftag:'verwisseling'},
 {id:'d2',rtti:'R',ld:'dieren',type:'volgorde',q:'Zet de weg van het water bij de ademhaling van een vis in de goede volgorde.',items:['De vis hapt water.','Het water gaat langs de kieuwplaatjes.','Het bloed in de haarvaten neemt zuurstof op.','Het water gaat bij de kieuwdeksels weer naar buiten.'],p:2},
 {id:'d3',rtti:'T2',ld:'dieren',type:'mc',q:'Met kieuwen komt er minder zuurstof in het lichaam dan met longen. Waarom is dat voor een vis geen probleem?',opts:['Een vis is koudbloedig en verbrandt minder om warm te blijven.','Een vis beweegt nooit.','Water bevat meer zuurstof dan lucht.','Een vis heeft geen bloed.'],a:0},
 {id:'d4',rtti:'R',ld:'dieren',type:'mc',q:'Hoe komt zuurstof bij de cellen van een insect?',opts:['door de tracheeën, buisjes die tot vlak bij de cellen komen','met het bloed','via de longen','via de kieuwen'],a:0},
 {id:'d5',rtti:'T2',ld:'dieren',type:'mc',q:'Een bij beweegt haar achterlijf op en neer terwijl ze stilzit. Waarom?',opts:['Zo pompt ze lucht in en uit de tracheeën.','Zo maakt ze honing.','Zo houdt ze haar bloed warm.','Zo maakt ze geluid.'],a:0},
 {id:'d6',rtti:'R',ld:'dieren',type:'mc',niv:GT,q:'Wat hebben vogels naast hun longen?',opts:['luchtzakken','kieuwen','tracheeën','een tweede luchtpijp'],a:0},
 {id:'d7',rtti:'I',ld:'dieren',type:'mc',niv:GT,q:'Wat is het voordeel van de luchtzakken van een vogel?',opts:['Bij inademen én uitademen stroomt er verse lucht door de longen.','De vogel hoeft minder vaak te eten.','De longen worden er groter van.','De vogel heeft geen middenrif nodig.'],a:0},
 {id:'d8',rtti:'T2',ld:'dieren',type:'mc',q:'Een regenworm heeft geen longen, kieuwen of tracheeën. Hoe ademt hij?',opts:['door zijn vochtige huid','door zijn mond','door zijn staart','hij ademt niet'],a:0},
 {id:'bij1',rtti:"T1",ld:"waarom",type:"mc",q:"Welk stelsel brengt zuurstof van je longen naar je spieren?",opts:["het bloedvatenstelsel", "het verteringsstelsel", "het zenuwstelsel", "het beenderstelsel"],a:0,uitleg:"Je longen nemen zuurstof op en het bloed vervoert die naar alle cellen."},
 {id:'bij2',rtti:"T1",ld:"regeling",type:"mc",q:"Je houdt je adem in. Waardoor moet je na een tijd toch ademhalen?",opts:["Er komt te veel koolstofdioxide in je bloed.", "Er komt te veel zuurstof in je bloed.", "Je longen worden te zwaar.", "Je hart stopt met kloppen."],a:0,uitleg:"Je hersenen merken dat en laten je ademhalingsspieren samentrekken."},
 {id:'bij3',rtti:"T1",ld:"regeling",type:"mc",q:"Wat verandert er aan je ademhaling als je de trap op rent?",opts:["Je ademt sneller en dieper.", "Je ademt langzamer.", "Je ademt alleen nog door je neus.", "Er verandert niets."],a:0,uitleg:"Je spieren verbranden meer en maken dus meer koolstofdioxide."},
 {id:'bij4',rtti:"T1",ld:"weefsel",type:"mc",q:"Waar gaat zuurstof vanuit het bloed naar de cellen?",opts:["in de haarvaten", "in de slagaders", "in de aders", "in het hart"],a:0,uitleg:"De wand van een haarvat is heel dun. Daar kunnen gassen doorheen."},
 {id:'bij5',rtti:"T1",ld:"fijnstof",type:"mc",q:"Waarom is heel fijn stof gevaarlijker dan grof stof?",opts:["Het komt tot diep in je longen.", "Je kunt het beter zien.", "Het blijft in je neus hangen.", "Het lost op in de lucht."],a:0,uitleg:"Grof stof wordt tegengehouden door neusharen en slijm."},
 {id:'bij6',rtti:"T1",ld:"fijnstof",type:"mc",q:"Waar adem je waarschijnlijk het meeste fijnstof in?",opts:["langs een drukke weg met vrachtauto’s", "op het strand met wind van zee", "in een bos na een regenbui", "op een weiland zonder verkeer"],a:0,uitleg:"Fijnstof komt onder andere van verkeer, houtkachels en fabrieken."},
 {id:'bij7',rtti:"T1",ld:"ziekten",type:"mc",q:"Wat gebeurt er in de luchtwegen bij een astma-aanval?",opts:["De spiertjes trekken samen en de luchtwegen worden nauwer.", "De longblaasjes vullen zich met bloed.", "De luchtpijp wordt langer.", "De longen groeien."],a:0,uitleg:"Vooral het uitademen gaat dan moeilijk."},
 {id:'bij8',rtti:"T1",ld:"energie",type:"mc",q:"Welke stof komt vrij als je cellen glucose verbranden?",opts:["koolstofdioxide", "zuurstof", "zetmeel", "stikstof"],a:0,uitleg:"Er komt ook water vrij. De zuurstof wordt juist gebruikt."},
 {id:'bij9',rtti:"T1",ld:"energie",type:"mc",q:"Waarom krijg je het warm als je hard sport?",opts:["Bij de verbranding in je spieren komt ook warmte vrij.", "Je longen maken warmte uit lucht.", "Zuurstof is warm.", "Je zweet maakt warmte."],a:0,uitleg:"Een deel van de energie wordt beweging en een deel wordt warmte."},
 {id:'bij10',rtti:"T1",ld:"schema",type:"mc",q:"Welk schema van de verbranding is goed?",opts:["glucose + zuurstof → koolstofdioxide + water + energie", "koolstofdioxide + water → glucose + zuurstof + energie", "glucose + koolstofdioxide → zuurstof + water", "zuurstof + water → glucose + energie"],a:0,uitleg:"Voor de pijl staat wat je cellen gebruiken. Na de pijl staat wat er ontstaat."},
 {id:'bij11',rtti:"T1",ld:"schema",type:"mc",q:"Je ademt tegen een koude spiegel. Die beslaat. Welk verbrandingsproduct zie je?",opts:["water", "zuurstof", "glucose", "stikstof"],a:0,uitleg:"De waterdamp uit je adem condenseert tegen het koude glas."},
 {id:'bij12',rtti:"T1",ld:"kringloop",type:"mc",q:"Welke twee stoffen maakt een plant bij fotosynthese die jij bij verbranding gebruikt?",opts:["glucose en zuurstof", "koolstofdioxide en water", "stikstof en water", "zout en zuurstof"],a:0,uitleg:"Jij maakt koolstofdioxide en water. Die gebruikt de plant weer."},
 {id:'bij13',rtti:"T2",ld:"kringloop",type:"mc",q:"Een grote dichte glazen bak staat in het licht. Er zitten planten en slakken in. Waarom kunnen de slakken lang in leven blijven?",opts:["De planten maken steeds nieuwe zuurstof en voedsel.", "De slakken maken zelf zuurstof.", "Slakken hebben geen zuurstof nodig.", "Het glas laat zuurstof door."],a:0,uitleg:"De slakken geven koolstofdioxide af en de planten gebruiken dat weer."}
 ],
});
})();
