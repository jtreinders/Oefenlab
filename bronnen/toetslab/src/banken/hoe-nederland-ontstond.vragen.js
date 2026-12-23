/* Vragenbank: Hoe Nederland ontstond (aardrijkskunde, onderbouw)
   Eigen vragen bij het lab Hoe Nederland ontstond. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const LAB=['../aardrijkskunde/hoe-nederland-ontstond/index.html',"Oefen dit in Hoe Nederland ontstond"];

TOETSLAB.add({
 id:'hoe-nederland-ontstond', vak:'aardrijkskunde', titel:"Hoe Nederland ontstond", jaren:[1,2], niveaus:['vmbo-gt','havo'],
 omschrijving:"Landijs, wind, zee, veen en mensen: hoe Hoog- en Laag-Nederland zijn ontstaan.",
 leerdoelen:[
  {id:'krachten',t:"Je kunt uitleggen wat landijs, wind, zee en rivieren in Nederland hebben gevormd.",lab:LAB},
  {id:'grond',t:"Je kunt grondsoorten herkennen en vertellen waar en hoe ze ontstonden.",lab:LAB},
  {id:'tijd',t:"Je kunt de ontwikkeling van het landschap na de ijstijd in de goede volgorde zetten.",lab:LAB},
  {id:'mens',t:"Je kunt uitleggen hoe mensen Nederland hebben veranderd en welke problemen dat geeft.",lab:LAB},
 ],
 vragen:[
 /* ---------- krachten ---------- */
 {id:'hn01',rtti:'R',ld:'krachten',type:'koppel',q:"Koppel het landschap aan wat het heeft gemaakt.",paren:[["stuwwal", "landijs"], ["duin", "wind"], ["oeverwal", "rivier"], ["terp", "mensen"]],p:4,ftag:'verwisseling',uitleg:"Een stuwwal is opgeduwd, een duin is aangeblazen, een oeverwal is neergelegd en een terp is opgehoogd."},
 {id:'hn02',rtti:'T1',ld:'krachten',type:'mc',q:"In Drenthe liggen grote ronde stenen die uit Scandinavië komen. Hoe kwamen ze in Drenthe?",opts:["Landijs nam ze mee en liet ze achter bij het smelten.", "Een rivier rolde ze naar Drenthe.", "De wind blies ze over de Noordzee.", "Mensen brachten ze met schepen."],a:0,ftag:'redenering',uitleg:"Alleen landijs kon zulke zware stenen zo ver meenemen."},
 {id:'hn03',rtti:'T1',ld:'krachten',type:'jo',q:"Juist of onjuist?",rij:[["Een stuwwal is opgeduwd door landijs.", true], ["In de laatste ijstijd lag er een dikke laag landijs op heel Nederland.", false], ["In de laatste ijstijd blies de wind dekzand over het land.", true], ["Strandwallen zijn door rivieren gemaakt.", false]],p:2,ftag:'begrip',uitleg:"Het landijs kwam in de voorlaatste ijstijd tot midden-Nederland. In de laatste ijstijd niet. Strandwallen ontstonden langs de zee."},
 {id:'hn04',rtti:'T2',ld:'krachten',type:'mc',q:"Je fietst van Utrecht naar het oosten. Het land is vlak, maar plotseling moet je flink omhoog. Boven is de grond zandig en groeit er bos. Waar ben je waarschijnlijk?",opts:["op een stuwwal", "op een terp", "in een droogmakerij", "op een oeverwal"],a:0,ftag:'verwisseling',uitleg:"De Utrechtse Heuvelrug is een stuwwal: een lange, hoge rug van opgeduwd zand."},
 /* ---------- grond ---------- */
 {id:'hn05',rtti:'R',ld:'grond',type:'koppel',q:"Koppel de grondsoort aan de beschrijving.",paren:[["veen", "resten van planten in een nat gebied"], ["klei", "heel fijne deeltjes uit stilstaand water"], ["löss", "heel fijn stof dat de wind bracht"], ["dekzand", "zand dat de wind bracht"]],p:4,ftag:'verwisseling',uitleg:"Veen is van planten. Klei zakt uit water. Löss en dekzand zijn door de wind gebracht."},
 {id:'hn06',rtti:'T1',ld:'grond',type:'mc',q:"In welk deel van Nederland vind je löss?",opts:["Zuid-Limburg", "Friesland", "Flevoland", "Zeeland"],a:0,ftag:'begrip',uitleg:"Het fijnste stof waaide het verst en viel tegen de heuvels van Zuid-Limburg neer."},
 {id:'hn07',rtti:'T1',ld:'grond',type:'mc',q:"Waarom verteren plantenresten in een moeras bijna niet?",opts:["Er komt onder water bijna geen zuurstof bij.", "Het water is te schoon.", "De planten zijn te jong.", "Er zit te veel zand in het water."],a:0,ftag:'redenering',uitleg:"Zonder zuurstof kunnen de meeste kleine opruimers hun werk niet doen. De resten stapelen zich op tot veen."},
 {id:'hn08',rtti:'T2',ld:'grond',type:'mc',q:"Een rivier overstroomt. Vlak langs de rivier blijft zand liggen, verder weg klei. Waar bouwden mensen vroeger het liefst hun huis?",opts:["op het zand vlak langs de rivier, want dat ligt hoger", "op de klei verder weg, want dat ligt hoger", "midden in de rivier", "dat maakte niet uit"],a:0,ftag:'redenering',uitleg:"De oeverwal van zand ligt hoger en blijft droger dan de kom met klei."},
 /* ---------- tijd ---------- */
 {id:'hn09',rtti:'T1',ld:'tijd',type:'volgorde',q:"Zet in de goede volgorde: van vroeger naar nu.",items:["Landijs duwt stuwwallen op.", "De zeespiegel stijgt na de laatste ijstijd.", "Achter de strandwallen groeit veel veen.", "Mensen leggen dijken aan.", "Een deel van de Zuiderzee wordt drooggelegd."],ftag:'redenering',uitleg:"Eerst het landijs, dan de zee en het veen, en als laatste de mensen met dijken en polders."},
 {id:'hn10',rtti:'T1',ld:'tijd',type:'mc',q:"Rond 9000 v.Chr. kon je lopend naar Engeland. Hoe kan dat?",opts:["Veel water zat nog in het landijs, dus de zee stond laag.", "Er lag toen een brug van steen.", "Nederland en Engeland lagen toen op een andere plek.", "De Noordzee was drooggemalen."],a:0,ftag:'redenering',uitleg:"Toen het ijs smolt, steeg de zee en liep de Noordzee vol."},
 {id:'hn11',rtti:'R',ld:'tijd',type:'mc',q:"Waardoor steeg de zee na de laatste ijstijd?",opts:["Het landijs smolt.", "Het regende alleen boven zee.", "De maan kwam dichterbij.", "Mensen pompten water in zee."],a:0,ftag:'begrip',uitleg:"Smeltwater van landijs stroomt naar zee. Daardoor stijgt de zeespiegel."},
 /* ---------- mens ---------- */
 {id:'hn12',rtti:'R',ld:'mens',type:'mc',q:"Waarom woonden mensen in het noorden op terpen?",opts:["Bij hoog water liep het land onder en er waren nog geen dijken.", "Op een terp was de grond vruchtbaarder.", "De terpen waren er al door het landijs.", "Zo konden ze de rivier zien."],a:0,ftag:'begrip',uitleg:"Een terp is een zelfgemaakte heuvel. Huizen en vee bleven er droog."},
 {id:'hn13',rtti:'T1',ld:'mens',type:'volgorde',q:"Zet in de goede volgorde: waarom veengebieden zakken.",items:["Mensen graven sloten in het veen.", "Het water zakt en er komt lucht bij het veen.", "Het veen verteert en klinkt in.", "Het land ligt lager en is weer te nat.", "Het waterpeil wordt opnieuw verlaagd."],ftag:'redenering',uitleg:"Zo begint het steeds opnieuw. Daarom zakt het land nog steeds."},
 {id:'hn14',rtti:'T1',ld:'mens',type:'mc',q:"Wat is een droogmakerij?",opts:["een meer of stuk zee dat is leeggepompt", "een heuvel die mensen hebben gemaakt", "een gebied waar het bijna nooit regent", "een fabriek voor turf"],a:0,ftag:'verwisseling',uitleg:"Voorbeelden zijn de Beemster en Flevoland."},
 {id:'hn15',rtti:'I',ld:'mens',type:'open',q:"Een boer in een veengebied wil het waterpeil lager. De eigenaar van een oud huis wil het peil juist hoger. Leg van allebei uit waarom.",model:"De boer wil een lager peil, want op natte grond zakken koeien en trekkers weg. De huiseigenaar wil een hoger peil, want bij een laag peil zakt de veengrond en kan het huis verzakken of kunnen houten palen gaan rotten.",punten:[["De boer wil drogere grond voor vee of machines.", 1], ["Bij een laag peil zakt de bodem of raakt de fundering beschadigd.", 1]],p:2,uitleg:"In veengebieden botsen belangen. Het waterschap moet kiezen."},
 ]
});
})();
