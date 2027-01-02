/* Vragenbank: Nederlands, grammatica leerjaar 2 (vervolg)
   Eigen vragen bij de labs Aanwijzend en vragend voornaamwoord, Bijvoeglijke bepaling, Zinsdeelzinnen
   en Bijvoeglijke bijzin in nederlands/spelling/. Eén leerdoel per lab, zodat Zo leer je dit per leerdoel
   naar het juiste lab kan linken. Begrippen volgen de uitleg in die labs.
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=(bestand,naam)=>['../nederlands/spelling/'+bestand+'.html?tab=uitleg','Oefen dit in het lab '+naam];
const W=(id,rtti,ld,q,a,uitleg)=>({id,rtti,ld,type:'woord',q,a:Array.isArray(a)?a:[a],exact:'taal',taal:'nl',uitleg});

TOETSLAB.add({
 id:'nederlands-grammatica-2', soorten:true, vak:'nederlands', titel:'Nederlands: grammatica leerjaar 2 (vervolg)', jaren:[2], niveaus:['vmbo-gt','havo'],
 omschrijving:'Aanwijzend en vragend voornaamwoord, bijvoeglijke bepaling, zinsdeelzinnen en bijvoeglijke bijzin.',
 foutsoorten:{
  datdie:{t:'Je denkt dat dat en die altijd aanwijzend zijn',tip:'Alleen als je ze kunt vervangen door dit of deze. Na weten of zeggen is dat een voegwoord; achter een zelfstandig naamwoord vaak een betrekkelijk voornaamwoord.'},
  pv:{t:'Je let niet op de persoonsvorm',tip:'Heeft het stuk een persoonsvorm? Dan is het een bijzin. Zonder persoonsvorm is het een bijvoeglijke bepaling.'},
 },
 leerdoelen:[
  {id:'aanwvr',t:'Je kunt aanwijzende en vragende voornaamwoorden herkennen.',lab:L('aanwijzend-vragend','Aanwijzend en vragend voornaamwoord')},
  {id:'bijvbep',t:'Je kunt bijvoeglijke bepalingen en hun kern herkennen.',lab:L('bijvoeglijke-bepaling','Bijvoeglijke bepaling')},
  {id:'zdzin',t:'Je kunt in een samengestelde zin de zinsdeelzin benoemen: ow-zin, lv-zin, mv-zin of bwb-zin.',lab:L('zinsdeelzinnen','Zinsdeelzinnen')},
  {id:'bijvbijzin',t:'Je kunt een bijvoeglijke bijzin en de kern ervan herkennen.',lab:L('bijvoeglijke-bijzin','Bijvoeglijke bijzin')},
 ],
 vragen:[
 /* ---------- aanwijzend en vragend voornaamwoord ---------- */
 {id:'gt1',rtti:'T1',ld:'aanwvr',type:'mm',q:'Welke woorden zijn aanwijzende voornaamwoorden in: “Deze fiets is sneller dan die scooter.”?',opts:['Deze','fiets','die','scooter'],a:[0,2],uitleg:'Deze en die wijzen iets aan.'},
 {id:'gt2',rtti:'T1',ld:'aanwvr',type:'mc',q:'Welk woord is een vragend voornaamwoord in: “Weet jij welke bus naar het station gaat?”?',opts:['welke','jij','bus','naar'],a:0,uitleg:'Welke begint de (ingebedde) vraag.'},
 {id:'gt3',rtti:'T1',ld:'aanwvr',type:'mc',q:'In welke zin is <b>dat</b> een aanwijzend voornaamwoord?',opts:['Ik vind dat boek mooi.','Ik weet dat je komt.','Het boek dat ik lees, is dik.'],a:0,vast:1,ftag:{1:'datdie',2:'datdie'},uitleg:'Alleen in de eerste zin kun je dat vervangen door dit.'},
 {id:'gt4',rtti:'T2',ld:'aanwvr',type:'mc',q:'Wat is <b>wie</b> in: “Het meisje op wie hij verliefd is, woont hier.”?',opts:['een betrekkelijk voornaamwoord','een vragend voornaamwoord','een aanwijzend voornaamwoord'],a:0,uitleg:'Wie wijst terug naar het meisje en begint geen vraag: betrekkelijk voornaamwoord.'},
 /* ---------- bijvoeglijke bepaling ---------- */
 {id:'gt5',rtti:'T1',ld:'bijvbep',type:'mm',q:'Welke woorden zijn bijvoeglijke bepalingen in: “De oude dirigent kreeg een daverend applaus.”?',opts:['De','oude','daverend','applaus'],a:[1,2],uitleg:'Oude zegt iets over dirigent, daverend over applaus. De is een lidwoord.'},
 {id:'gt6',rtti:'T1',ld:'bijvbep',type:'mc',q:'Bij welk woord hoort de bijvoeglijke bepaling <b>naar Utrecht</b>: “De trein naar Utrecht heeft vertraging.”?',opts:['trein','heeft','vertraging'],a:0,uitleg:'Naar Utrecht zegt iets over de kern trein.'},
 {id:'gt7',rtti:'T2',ld:'bijvbep',type:'mc',q:'In welke zin is <b>op tafel</b> een bijvoeglijke bepaling?',opts:['Het boek op tafel is van mij.','Het boek ligt op tafel.','Ik leg het boek op tafel.'],a:0,vast:1,uitleg:'In de eerste zin zegt op tafel iets over het boek. In de andere zinnen is het een eigen zinsdeel (bijwoordelijke bepaling).'},
 W('gt8','T1','bijvbep','Typ de bijvoeglijke bepaling in: “Ik zag een enorme spin.”','enorme','Enorme zegt iets over de kern spin.'),
 /* ---------- zinsdeelzinnen ---------- */
 {id:'gt9',rtti:'T1',ld:'zdzin',type:'mc',q:'Welk zinsdeel is de bijzin in: “Mijn vriend vertelde dat hij gaat verhuizen.”?',opts:['lv-zin','ow-zin','bwb-zin','mv-zin'],a:0,uitleg:'Mijn vriend vertelde het nieuws: de bijzin is het lijdend voorwerp.'},
 {id:'gt10',rtti:'T1',ld:'zdzin',type:'mc',q:'Welk zinsdeel is de bijzin in: “Als het vriest, drinken we chocolademelk.”?',opts:['bwb-zin','ow-zin','lv-zin','mv-zin'],a:0,uitleg:'Bij vorst drinken we chocolademelk: bijwoordelijke bijzin.'},
 {id:'gt11',rtti:'T2',ld:'zdzin',type:'mc',q:'Welk zinsdeel is de bijzin in: “Wie het eerst komt, mag kiezen.”?',opts:['ow-zin','lv-zin','mv-zin','bwb-zin'],a:0,uitleg:'De eerste mag kiezen: de bijzin is het onderwerp.'},
 {id:'gt12',rtti:'T2',ld:'zdzin',type:'mc',q:'Welk zinsdeel is de bijzin in: “Wie nieuw is, geven we een rondleiding.”?',opts:['mv-zin','ow-zin','lv-zin','bwb-zin'],a:0,uitleg:'Het onderwerp is we. Nieuwe leerlingen geven we een rondleiding: meewerkend voorwerp.'},
 /* ---------- bijvoeglijke bijzin ---------- */
 {id:'gt13',rtti:'T1',ld:'bijvbijzin',type:'mc',q:'Wat is de bijvoeglijke bijzin in: “De taart die oma bakte, was heerlijk.”?',opts:['die oma bakte','De taart','was heerlijk'],a:0,uitleg:'Die oma bakte zegt iets over de taart en heeft een persoonsvorm (bakte).'},
 {id:'gt14',rtti:'T1',ld:'bijvbijzin',type:'mc',q:'Bij welk woord hoort de bijvoeglijke bijzin in: “Ik zoen degene die jarig is.”?',opts:['degene','ik','zoen'],a:0,uitleg:'Die jarig is zegt iets over degene: een voornaamwoord als kern.'},
 {id:'gt15',rtti:'T2',ld:'bijvbijzin',type:'mc',q:'Welk onderdeel is een <b>bijvoeglijke bijzin</b>?',opts:['het huis dat op de hoek staat','het huis op de hoek','het oude huis'],a:0,ftag:{1:'pv',2:'pv'},uitleg:'Alleen dat op de hoek staat heeft een persoonsvorm (staat).'},
 {id:'gt16',rtti:'I',ld:'bijvbijzin',type:'mc',q:'Lisa zegt: “In <i>Ik weet dat hij komt</i> is <i>dat hij komt</i> een bijvoeglijke bijzin.” Klopt dat?',opts:['Nee, het is een lv-zin: de bijzin hoort niet bij een zelfstandig naamwoord.','Ja, want er staat dat.','Ja, want er staat een persoonsvorm in.'],a:0,uitleg:'Een bijvoeglijke bijzin hoort bij een zelfstandig naamwoord of voornaamwoord. Hier is de bijzin het lijdend voorwerp.'},
 {id:'bij1',rtti:"T2",ld:"aanwvr",type:"mc",q:"Welk woord is een aanwijzend voornaamwoord in: “Zulke schoenen wil ik ook, maar wat kosten ze?”?",opts:["zulke", "wat", "ik", "ze"],a:0,uitleg:"Zulke wijst schoenen aan. Wat is een vragend voornaamwoord."},
 {id:'bij2',rtti:"T2",ld:"bijvbep",type:"mc",q:"Wat is de kern waar met de rode sjaal bij hoort in: “De vrouw met de rode sjaal wacht op de bus.”?",opts:["vrouw", "sjaal", "wacht", "bus"],a:0,uitleg:"Met de rode sjaal zegt welke vrouw het is. Het is een bijvoeglijke bepaling bij vrouw."},
 {id:'bij3',rtti:"T2",ld:"zdzin",type:"mc",q:"Welk zinsdeel is de bijzin in: “Omdat de trein te laat was, miste ik mijn les.”?",opts:["bijwoordelijke bepaling", "onderwerp", "lijdend voorwerp", "meewerkend voorwerp"],a:0,uitleg:"De bijzin zegt waarom. Je kunt hem vervangen door daardoor: een bijwoordelijke bijzin."},
 {id:'bij4',rtti:"T2",ld:"bijvbijzin",type:"mc",q:"In welke zin staat een bijvoeglijke bijzin?",opts:["De film die we zagen, duurde drie uur.", "Ik hoop dat de film begint.", "We gaan weg als de film klaar is.", "Wie te laat is, mist de film."],a:0,uitleg:"Die we zagen zegt iets over het zelfstandig naamwoord film."},
 {id:'bij5',rtti:"I",ld:"bijvbep",type:"mc",q:"“Ik zag de man met de verrekijker.” Deze zin kan twee dingen betekenen. Hoe komt dat?",opts:["Met de verrekijker kan bij de man horen, maar ook bij zien.", "Met de verrekijker is altijd het onderwerp.", "Man kan een werkwoord of een zelfstandig naamwoord zijn."],a:0,uitleg:"Heeft de man een verrekijker? Dan is het een bijvoeglijke bepaling. Of keek ik door een verrekijker? Dan is het een bijwoordelijke bepaling."},
 {id:'bij6',rtti:"I",ld:"bijvbep",type:"mc",q:"In “De fietsen voor de school zijn nieuw” is voor de school een bijvoeglijke bepaling. In “De fietsen staan voor de school” niet. Waarom niet?",opts:["In de tweede zin zegt het waar de fietsen staan, niet welke fietsen het zijn.", "In de tweede zin is voor geen voorzetsel meer.", "In de tweede zin hoort het bij het woord de."],a:0,uitleg:"Dezelfde woorden kunnen in een andere zin een andere taak hebben."},
 {id:'bij7',rtti:"I",ld:"zdzin",type:"mc",q:"Vergelijk: “Wat jij zegt, klopt.” en “Ik geloof wat jij zegt.” Wat kun je hieruit afleiden?",opts:["Dezelfde bijzin kan een ander zinsdeel zijn. Dat hangt af van de hoofdzin.", "Een bijzin die met wat begint, is altijd de ow-zin.", "Een bijzin die vooraan staat, is altijd de lv-zin."],a:0,uitleg:"In de eerste zin is het de onderwerpszin. In de tweede zin is het de lijdendvoorwerpszin."},
 {id:'bij8',rtti:"I",ld:"aanwvr",type:"mc",q:"Bo zegt: “Die is altijd een aanwijzend voornaamwoord.” Welke zin laat zien dat dat niet klopt?",opts:["De man die belt, is mijn oom.", "Die man is mijn oom.", "Ik wil die jas graag passen."],a:0,uitleg:"In “de man die belt” verwijst die terug naar de man. Daar is het een betrekkelijk voornaamwoord."},
 {id:'bij9',rtti:"I",ld:"bijvbijzin",type:"mc",q:"Vergelijk: “De leerlingen die klaar waren, mochten weg.” en “De leerlingen, die klaar waren, mochten weg.” Wat betekent de tweede zin?",opts:["Alle leerlingen waren klaar en mochten weg.", "Alleen de leerlingen die klaar waren, mochten weg.", "Geen enkele leerling mocht weg."],a:0,uitleg:"Zonder komma vóór die gaat het om een deel van de groep. Met een komma geef je extra informatie over de hele groep."}
 ]
});
})();
