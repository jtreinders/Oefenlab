/* Vragenbank: Zeestromen (aardrijkskunde, onderbouw)
   Eigen vragen bij het lab Zeestromen. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const LAB=['../aardrijkskunde/zeestromen/index.html',"Oefen dit in Zeestromen"];

TOETSLAB.add({
 id:'zeestromen', vak:'aardrijkskunde', titel:"Zeestromen", jaren:[1,2], niveaus:['vmbo-gt','havo'],
 omschrijving:"Warme en koude zeestromen, hun invloed op het klimaat en de kringloop in de diepte.",
 leerdoelen:[
  {id:'soorten',t:"Je kunt warme en koude zeestromen herkennen en vertellen hoe ze ontstaan.",lab:LAB},
  {id:'klimaat',t:"Je kunt uitleggen welke invloed een zeestroom en de wind op het klimaat van een kust hebben.",lab:LAB},
  {id:'diepte',t:"Je kunt uitleggen waarom zeewater zinkt en hoe de grote kringloop werkt.",lab:LAB},
 ],
 vragen:[
 /* ---------- soorten ---------- */
 {id:'zs01',rtti:'R',ld:'soorten',type:'koppel',q:"Koppel de zeestroom aan de kust.",paren:[["Golfstroom", "oostkust van de Verenigde Staten, warm"], ["Humboldtstroom", "westkust van Zuid-Amerika, koud"], ["Benguelastroom", "kust van Namibië, koud"]],p:3,ftag:'verwisseling',uitleg:"De Golfstroom komt uit een warm gebied. De Humboldtstroom en de Benguelastroom brengen koud water."},
 {id:'zs02',rtti:'T1',ld:'soorten',type:'mc',q:"Een zeestroom van 9 °C stroomt door een zee van 4 °C. Wat voor zeestroom is dit?",opts:["een warme zeestroom", "een koude zeestroom", "geen zeestroom", "een zoete zeestroom"],a:0,ftag:'verwisseling',uitleg:"Warm of koud gaat over het verschil met het water eromheen."},
 {id:'zs03',rtti:'T1',ld:'soorten',type:'jo',q:"Juist of onjuist?",rij:[["De wind zet het bovenste water van de zee in beweging.", true], ["Een koude zeestroom komt vaak uit de richting van een pool.", true], ["Eb en vloed komen door de Golfstroom.", false], ["Een zeestroom gaat altijd recht vooruit.", false]],p:2,ftag:'begrip',uitleg:"Eb en vloed komen vooral door de maan. Kusten en de draaiing van de aarde buigen zeestromen af."},
 {id:'zs04',rtti:'T2',ld:'soorten',type:'mc',q:"Een schipper vaart van New York naar Engeland. Hij kiest een route met de Golfstroom mee. Waarom?",opts:["Het water duwt het schip in de goede richting.", "Het water is daar minder diep.", "Er zijn daar nooit golven.", "Het water is daar zoet."],a:0,ftag:'redenering',uitleg:"De stroom gaat naar het noordoosten. Dat scheelt tijd en brandstof."},
 /* ---------- klimaat ---------- */
 {id:'zs05',rtti:'T1',ld:'klimaat',type:'mc',q:"Bergen in Noorwegen heeft in januari gemiddeld ongeveer 2 °C. Goose Bay in Canada ligt zuidelijker en heeft ongeveer −18 °C. Wat verklaart dit het best?",opts:["Bij Bergen waait de wind over vrij warm zeewater naar het land.", "Bergen ligt dichter bij de evenaar.", "In Canada is het in januari altijd nacht.", "Bergen ligt veel hoger."],a:0,ftag:'redenering',uitleg:"Bij Goose Bay komt de lucht vaak van koud land en stroomt er koud water langs de kust."},
 {id:'zs06',rtti:'T1',ld:'klimaat',type:'volgorde',q:"Zet in de goede volgorde: hoe een koude zeestroom een kust droog maakt.",items:["Koud water stroomt langs de kust.", "De lucht boven het water koelt af.", "De koele lucht bevat weinig waterdamp en stijgt weinig op.", "Er valt aan de kust weinig regen."],ftag:'redenering',uitleg:"Voor regen moet vochtige lucht opstijgen en afkoelen. Dat gebeurt hier weinig."},
 {id:'zs07',rtti:'T2',ld:'klimaat',type:'mc',q:"Plaats X en Y liggen aan dezelfde warme zee. Bij X waait het meestal van zee naar land. Bij Y waait het van land naar zee. Waar merk je het meest van het warme water?",opts:["bij X", "bij Y", "bij allebei evenveel", "bij geen van beide"],a:0,ftag:'redenering',uitleg:"De wind moet de zeelucht naar het land brengen."},
 {id:'zs08',rtti:'I',ld:'klimaat',type:'open',q:"Een leerling zegt: ‘Noorwegen heeft zachte winters door de Golfstroom, en verder nergens door.’ Leg uit waarom dit niet helemaal klopt.",model:"Er stroomt warm water langs Noorwegen, dus dat deel klopt. Maar de westenwind moet de warmte naar het land brengen. Ook houdt de zee zelf warmte van de zomer vast.",punten:[["Het warme water speelt wel een rol.", 1], ["Ook de wind vanaf zee is nodig (of: de zee houdt warmte vast).", 1]],p:2,uitleg:"Het klimaat heeft bijna altijd meer dan één oorzaak."},
 /* ---------- diepte ---------- */
 {id:'zs09',rtti:'R',ld:'diepte',type:'koppel',q:"Zwaar of licht? Koppel het water aan wat er gebeurt.",paren:[["koud, zout water", "zinkt"], ["warm, zoet water", "blijft bovenop drijven"]],p:2,ftag:'verwisseling',uitleg:"Koud water en zout water zijn zwaarder dan warm water en zoet water."},
 {id:'zs10',rtti:'T1',ld:'diepte',type:'volgorde',q:"Zet de grote kringloop in de goede volgorde.",items:["Warm water stroomt aan het oppervlak naar het noorden.", "Bij Groenland koelt het water sterk af.", "Het zware water zakt naar de diepte.", "Diep in zee stroomt het water naar het zuiden."],ftag:'redenering',uitleg:"Afkoelen maakt het water zwaarder. Daarom zakt het juist in het koude noorden."},
 {id:'zs11',rtti:'T2',ld:'diepte',type:'mc',q:"Er smelt veel ijs op Groenland. Waarom kan de stroming daardoor zwakker worden?",opts:["Het zoete smeltwater maakt zeewater lichter, dus het zinkt minder goed.", "Smeltwater maakt het zeewater zouter.", "Smeltwater verwarmt de zee.", "IJs houdt de wind tegen."],a:0,ftag:'redenering',uitleg:"Zinkend water houdt de kringloop op gang. Lichter water zinkt minder."},
 {id:'bij1',rtti:"T2",ld:"soorten",type:"mc",q:"Een stroom loopt van de evenaar richting de pool. Wat voor stroom is dat meestal?",opts:["een warme zeestroom", "een koude zeestroom", "een rivier", "een getijdenstroom"],a:0,uitleg:"Het water komt uit een warm gebied en is dus warmer dan de zee waar het naartoe gaat."},
 {id:'bij2',rtti:"T2",ld:"klimaat",type:"mc",q:"Waarom is het in januari in Londen zachter dan in het midden van Canada op dezelfde breedte?",opts:["Londen krijgt westenwind van een relatief warme zee.", "Londen ligt dichter bij de evenaar.", "In Canada schijnt de zon in januari nooit.", "Londen ligt veel hoger."],a:0,uitleg:"Water koelt langzaam af. Het binnenland van Canada mist die invloed."},
 {id:'bij3',rtti:"T1",ld:"diepte",type:"mc",q:"Welk zeewater zinkt het makkelijkst?",opts:["koud en zout water", "warm en zoet water", "warm en zout water", "water vol ijs"],a:0,uitleg:"Koud en zout water heeft de grootste dichtheid."},
 {id:'bij4',rtti:"T2",ld:"diepte",type:"mc",q:"Als zeewater bevriest, blijft het meeste zout in het water achter. Wat is het gevolg?",opts:["Het water onder het ijs wordt zouter en zinkt.", "Het water onder het ijs wordt zoet en blijft drijven.", "Het ijs zinkt naar de bodem.", "De zee wordt warmer."],a:0,uitleg:"Zo helpt zee-ijs bij de polen de grote kringloop op gang te houden."}
 ]
});
})();
