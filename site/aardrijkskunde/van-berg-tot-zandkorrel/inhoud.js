// Teksten, stappen en vragen. foto = sleutel uit foto.js. Het juiste antwoord staat hier altijd als eerste; lab.js husselt.

export const REIS = [
  { km: 0, naam: 'Bergtop', korrel: 'vaste rots', maat: 'zo groot als de berg', foto: 'top', wat: 'Verwering', t: 'De steen zit nog vast in de rots. Water dringt in scheurtjes en bevriest. De rots brokkelt af. Dat heet <b>verwering</b>.' },
  { km: 2, naam: 'Voet van de rotswand', korrel: 'blok', maat: 'ongeveer 1 meter', foto: 'puin', wat: 'Massabeweging', t: 'Het losse blok valt naar beneden door de zwaartekracht. Dat heet <b>massabeweging</b>. Onder aan de wand ontstaat een puinhelling.' },
  { km: 20, naam: 'Bovenloop', korrel: 'kei', maat: 'ongeveer 20 centimeter', foto: 'bovenloop', wat: 'Erosie en vervoer', t: 'Een snelle beek rolt de stenen mee. Ze botsen tegen elkaar en tegen de bodem. De randen slijten af.' },
  { km: 150, naam: 'Middenloop', korrel: 'grind', maat: 'ongeveer 3 centimeter', foto: 'grind', wat: 'Vervoer en afzetting', t: 'De steen is nu klein en rond. Het water stroomt rustiger. De zwaarste stenen blijven hier liggen.' },
  { km: 450, naam: 'Benedenloop', korrel: 'zand', maat: 'ongeveer een halve millimeter', foto: 'zand', wat: 'Vervoer en afzetting', t: 'Van de steen zijn zandkorrels over. In de binnenbocht stroomt het water langzaam. Daar blijft zand liggen.' },
  { km: 780, naam: 'Delta', korrel: 'zand en klei', maat: 'klei: kleiner dan 0,002 millimeter', foto: 'delta', wat: 'Afzetting', t: 'De rivier komt bij de zee. Het water staat bijna stil. Zand zakt snel, klei heel langzaam. Zo groeit er nieuw land: een <b>delta</b>.' },
  { km: 800, naam: 'Kust', korrel: 'zand', maat: 'ongeveer een kwart millimeter', foto: 'schoorwal', wat: 'Vervoer door zee en wind', t: 'Golven en stroming voeren zand langs de kust. Zo ontstaan stranden en zandbanken. De wind blaast droog zand op tot duinen.' },
  { km: 800, naam: 'Zeebodem, miljoenen jaren later', korrel: 'gesteente', maat: 'weer vaste rots', foto: 'lagen', wat: 'Nieuw gesteente', t: 'Er komen steeds nieuwe lagen bovenop. De korrels worden samengedrukt en kitten aan elkaar. Er is <b>sedimentgesteente</b> ontstaan. Wordt dat later omhoog geduwd, dan begint de reis opnieuw.' }
];

export const VERWEERKAART = {
  vorst: { naam: 'Vorst', foto: 'vorst', t: 'Water kruipt in een scheur en bevriest. IJs neemt meer ruimte in dan water. De scheur wordt steeds groter. Dit is <b>mechanische verwering</b>.' },
  zon: { naam: 'Hitte en kou', foto: 'schillen', t: 'Overdag wordt de rots heet en zet hij uit. ’s Nachts koelt hij af en krimpt hij. Zo komen er platen los. Dit is <b>mechanische verwering</b>.' },
  wortels: { naam: 'Wortels', foto: 'wortels', t: 'Wortels groeien in scheuren en duwen de rots uit elkaar. Dit is <b>mechanische verwering</b>.' },
  chemisch: { naam: 'Oplossen en omzetten', foto: 'karst', t: 'Regenwater is een beetje zuur. Het lost stoffen uit het gesteente op of zet ze om in andere stoffen. Dit is <b>chemische verwering</b>.' }
};
export const PLEKKEN = {
  berg: { naam: 'Hooggebergte', temp: -1, neerslag: 1500, planten: false },
  woestijn: { naam: 'Woestijn', temp: 28, neerslag: 50, planten: false },
  regenwoud: { naam: 'Tropisch regenwoud', temp: 26, neerslag: 2500, planten: true },
  nederland: { naam: 'Nederland', temp: 11, neerslag: 850, planten: true },
  pool: { naam: 'Poolwoestijn', temp: -25, neerslag: 150, planten: false }
};

export const UITLEG = [
  { t: 'Een berg blijft niet even hoog', p: 'Aardplaten duwen gebergten omhoog. Tegelijk breken weer, water en ijs de rots af. Dat afbreken gaat door zolang er een berg is.', foto: 'top', clip: 'alpen' },
  { t: 'Vorst breekt rots', p: 'Overdag loopt water in een scheur. ’s Nachts bevriest het. IJs neemt ongeveer 9% meer ruimte in. Na heel veel nachten splijt de rots. De samenstelling van het gesteente blijft gelijk: dat is mechanische verwering.', foto: 'vorst', clip: 'vorst' },
  { t: 'Wortels en temperatuur', p: 'Ook wortels duwen scheuren open. In droge gebieden helpt het verschil tussen hete dagen en koude nachten mee. Ook dit is mechanische verwering.', foto: 'wortels' },
  { t: 'Water lost kalksteen op', p: 'Regenwater met koolzuur lost kalksteen langzaam op. Het gesteente verandert dan van samenstelling. Dat is chemische verwering. In een warm en nat klimaat gaat de meeste chemische verwering snel.', foto: 'karst' },
  { t: 'Zo ontstaat een grot', p: 'Water zakt door scheuren in kalksteen en maakt ze wijder. Na heel lange tijd is er een grot. Druppelt er water uit het plafond, dan blijft er een beetje kalk achter: een druipsteen. In graniet ontstaat zo geen grot, want graniet lost bijna niet op.', foto: 'grotsnede', foto2: 'grot', foto2naam: 'een echte grot' },
  { t: 'Massabeweging: de zwaartekracht trekt', p: 'Losse stenen en grond gaan vanzelf de helling af. Er is geen rivier, ijs of wind voor nodig. Een blok valt snel, natte grond kan ook langzaam kruipen.', foto: 'instorting' },
  { t: 'Erosie door een rivier', p: 'Bij erosie schuurt stromend water, ijs of wind het land af en neemt het materiaal mee. Een snelle bergrivier schuurt vooral naar beneden. Zo ontstaat een smal V-dal.', foto: 'vdal' },
  { t: 'Een rivier gaat slingeren', p: 'In vlak land schuurt een rivier vooral opzij. In de buitenbocht stroomt het water snel: daar verdwijnt land. In de binnenbocht stroomt het langzaam: daar blijft zand liggen. Zo’n bocht heet een meander.', foto: 'meander', clip: 'meander' },
  { t: 'Erosie door een gletsjer', p: 'Een gletsjer is een langzaam stromende ijsmassa. Het ijs schuurt over de bodem én langs de wanden. Een V-dal wordt zo een breed U-dal.', foto: 'gletsjer', foto2: 'udal', foto2naam: 'een U-dal' },
  { t: 'Afzetting: van grof naar fijn', p: 'Stroomt het water langzamer, dan zakt materiaal naar de bodem. Eerst blijft grind liggen, dan zand en als laatste klei. IJs sorteert niet: als het smelt, blijft alles door elkaar liggen.', foto: 'grind' },
  { t: 'Een delta en een kust', p: 'Bij zee zet de rivier zand en klei af. Is dat meer dan de zee weghaalt, dan groeit er een delta. Golven en stroming verplaatsen het zand langs de kust.', foto: 'delta' },
  { t: 'Van korrel tot steen', p: 'Nieuwe lagen drukken op de oude. Het water wordt eruit geperst en de korrels kitten aan elkaar. Grind wordt conglomeraat, zand wordt zandsteen, klei wordt schalie en schelpen worden kalksteen.', foto: 'conglomeraat' },
  { t: 'Jong of oud gebergte?', p: 'Een jong gebergte is hoog, met spitse toppen. Een oud gebergte is lager en ronder. Het is al honderden miljoenen jaren afgesleten.', foto: 'oud' }
];

const q = (foto, vraag, goed, fout, hint, uitleg) => ({ foto, vraag, opties: [goed, ...fout], hint, uitleg });
export const ONDERDELEN = [
  { id: 'verwering', titel: 'Verwering', wat: 'Hoe breekt deze rots af?', vragen: [
    q('vorst', 'Deze steen lag jarenlang in IJsland. Wat heeft hem gespleten?', 'Water dat in scheurtjes bevroor', ['Een rivier die de steen meenam', 'Kalk die oploste'], 'In IJsland vriest en dooit het vaak.', 'IJs neemt meer ruimte in dan water. Het duwt de scheurtjes open.'),
    q('vorst2', 'Hoe heet verwering waarbij de steen breekt, maar de stof hetzelfde blijft?', 'Mechanische verwering', ['Chemische verwering', 'Afzetting'], 'Verandert de samenstelling van de steen?', 'De steen valt uit elkaar in kleinere stukken van dezelfde stof.'),
    q('wortels', 'Wat doen de wortels met deze rots?', 'Ze duwen scheuren verder open', ['Ze houden de rots voorgoed heel', 'Ze maken er graniet van'], 'Een wortel wordt elk jaar dikker.', 'Groeiende wortels werken als een wig. Dat is mechanische verwering.'),
    q('karst', 'Deze kalksteen zit vol geulen. Hoe zijn die ontstaan?', 'Regenwater heeft de kalk opgelost', ['Wortels hebben ze uitgegraven', 'Een gletsjer heeft ze opgevuld'], 'Regenwater is een beetje zuur.', 'Koolzuur in regenwater lost kalksteen langzaam op. Dat is chemische verwering.'),
    q('schillen', 'Van dit graniet komen platen los. Verandert de stof van het graniet daarbij veel?', 'Nee, het is vooral mechanische verwering', ['Ja, het is vooral chemische verwering', 'Ja, het graniet wordt kalksteen'], 'Kijk naar de losse platen: het is nog steeds graniet.', 'De rots breekt in platen, maar blijft graniet.'),
    q('grot', 'In welk gesteente ontstaat zo’n grot met druipstenen?', 'Kalksteen', ['Graniet', 'Klei'], 'Het gesteente moet kunnen oplossen in water.', 'Kalksteen lost langzaam op in water met koolzuur. Graniet bijna niet.'),
    q(null, 'Waar gaat de meeste chemische verwering snel?', 'In een warm en nat klimaat', ['In een koud en droog klimaat', 'In een heet en droog klimaat'], 'Er is water nodig. Reacties gaan sneller als het warm is.', 'Warmte versnelt de reacties en water is nodig om stoffen op te lossen.'),
    q(null, 'Waarom verweert rots op de Zuidpool heel langzaam door vorst?', 'Er is bijna nooit vloeibaar water dat in scheuren loopt', ['Het vriest er te weinig', 'Er liggen geen rotsen'], 'Voor vorstverwering moet het vriezen én dooien.', 'Als het altijd vriest, loopt er geen water in de scheuren.') ] },
  { id: 'krachten', titel: 'Wat gebeurt hier?', wat: 'Verwering, massabeweging, erosie of afzetting?', vragen: [
    q('instorting', 'Er zijn blokken op de weg gevallen. Wat is dit?', 'Massabeweging', ['Afzetting door wind', 'Chemische verwering'], 'Welke kracht trok de blokken omlaag?', 'De blokken vielen door de zwaartekracht.'),
    q('puin', 'Onder de rotswand ligt een helling van losse stenen. Hoe komt dat puin daar?', 'Het is van de wand gevallen', ['Een rivier heeft het hier gebracht', 'De zee heeft het hier gebracht'], 'Zie je ergens stromend water?', 'Verwering maakt stenen los. De zwaartekracht trekt ze omlaag. Zo ontstaat een puinhelling.'),
    q('gletsjer', 'Dit ijs stroomt langzaam door het dal en schuurt de rots af. Hoe heet dat afschuren en meenemen?', 'Erosie', ['Verwering', 'Afzetting'], 'Het materiaal wordt weggehaald én verplaatst.', 'Bij erosie schuurt ijs, water of wind materiaal af en neemt het mee.'),
    q('delta', 'Bij deze riviermonding groeit nieuw land. Welk proces zorgt daarvoor?', 'Afzetting', ['Verwering', 'Massabeweging'], 'Het water stroomt hier heel langzaam.', 'Zand en klei zakken naar de bodem als het water langzamer stroomt.'),
    q('vorst2', 'Deze steen is op zijn plaats gespleten. Hij is niet meegenomen. Wat is dit?', 'Verwering', ['Erosie', 'Afzetting'], 'Is het materiaal vervoerd?', 'Verwering gebeurt op de plek zelf. Pas bij erosie wordt het materiaal weggevoerd.'),
    q('meander', 'In de binnenbocht van een rivier ligt vaak zand. Waarom daar?', 'Het water stroomt daar het langzaamst', ['Het water stroomt daar het snelst', 'Daar staat altijd wind'], 'Vergelijk de binnenbocht met de buitenbocht.', 'In de binnenbocht is de stroming zwak: afzetting. In de buitenbocht is de stroming sterk: erosie.'),
    q(null, 'Wat is het verschil tussen erosie en massabeweging?', 'Bij erosie neemt water, ijs of wind het materiaal mee', ['Bij erosie valt het materiaal alleen door de zwaartekracht', 'Er is geen verschil'], 'Bij massabeweging is geen vervoermiddel nodig.', 'Massabeweging gaat alleen door de zwaartekracht. Bij erosie is er stromend water, ijs of wind.'),
    q(null, 'Zet in de goede volgorde: wat gebeurt er met een steen uit de bergen?', 'Verwering → erosie en vervoer → afzetting', ['Afzetting → verwering → erosie en vervoer', 'Erosie en vervoer → afzetting → verwering'], 'De steen moet eerst loskomen.', 'Eerst komt de steen los, dan wordt hij meegenomen, dan blijft hij liggen.') ] },
  { id: 'reis', titel: 'De reis van een steen', wat: 'Van blok naar klei', vragen: [
    q('bovenloop', 'Je staat bij deze beek in de bergen. Welk materiaal ligt er vooral?', 'Grote stenen', ['Fijn zand', 'Klei'], 'Fijn materiaal spoelt hier meteen weg.', 'Het water stroomt snel. Alleen grote stenen blijven liggen.'),
    q('grind', 'Waarom zijn deze stenen zo rond?', 'Ze zijn tijdens het vervoer tegen elkaar gebotst', ['Ze zijn door vorst gespleten', 'Ze zijn zo uit de rots gekomen'], 'Ze lagen lang in stromend water.', 'Tijdens het rollen breken de scherpe randen eraf.'),
    q('puin', 'Zijn stenen op een puinhelling rond of hoekig?', 'Hoekig, want ze zijn niet ver vervoerd', ['Rond, want ze zijn ver vervoerd', 'Rond, want ze zijn nat geweest'], 'Hoe ver hebben ze gerold?', 'Ze braken net van de wand af. De randen zijn nog scherp.'),
    q(null, 'De rivier gaat langzamer stromen. Wat blijft als eerste liggen?', 'Grind', ['Zand', 'Klei'], 'Voor het zwaarste materiaal is de sterkste stroming nodig.', 'Grof materiaal zakt het eerst, fijn materiaal het laatst.'),
    q(null, 'Welke volgorde vind je van de bergen naar de zee?', 'Keien → grind → zand → klei', ['Klei → zand → grind → keien', 'Zand → klei → keien → grind'], 'Wat kan een langzame rivier nog meenemen?', 'Hoe verder van de bergen, hoe fijner het materiaal.'),
    q(null, 'Stenen van heel verschillende grootte liggen kriskras door elkaar. Waardoor zijn ze waarschijnlijk vervoerd?', 'IJs', ['Een rustige rivier', 'Wind'], 'Welk vervoermiddel sorteert niet?', 'IJs neemt alles mee. Als het smelt, valt alles op één plek neer.'),
    q('zand', 'Deze korrels zijn sterk vergroot. Kan de wind ze meenemen?', 'Ja, droge zandkorrels springen met de wind mee', ['Nee, alleen water kan zand vervoeren', 'Nee, zand is zwaarder dan grind'], 'Denk aan een droog strand bij harde wind.', 'Wind kan zand en nog fijner materiaal vervoeren. Grind blijft liggen.'),
    q('klei', 'Waar verwacht je dat klei bezinkt?', 'In bijna stilstaand water', ['In een snelle bergbeek', 'Op een rotswand'], 'Kleideeltjes zijn heel klein en licht.', 'Klei zakt zo langzaam dat het water bijna stil moet staan.') ] },
  { id: 'landschap', titel: 'Dalen en kusten', wat: 'Herken het landschap op de foto', vragen: [
    q('udal', 'Kijk naar de brede bodem en de steile wanden. Wat heeft dit dal gevormd?', 'Een gletsjer', ['Alleen een rivier', 'De wind'], 'Heeft het dal de vorm van een U of een V?', 'IJs schuurt ook de wanden af. Zo ontstaat een U-dal.'),
    q('vdal', 'Wat voor dal zie je hier?', 'Een V-dal, gemaakt door een rivier', ['Een U-dal, gemaakt door een gletsjer', 'Een delta, gemaakt door de zee'], 'Is de bodem breed of smal?', 'Een rivier snijdt vooral naar beneden. De hellingen storten in. Zo ontstaat de vorm van een V.'),
    q('fjord', 'Dit dal is door een gletsjer gemaakt. Nu staat er zeewater in. Hoe heet dat?', 'Een fjord', ['Een delta', 'Een meander'], 'Denk aan de kust van Noorwegen.', 'Een fjord is een U-dal dat onder water is gelopen.'),
    q('delta', 'Deze foto is uit de ruimte gemaakt. Waar kijk je naar?', 'Een delta', ['Een gletsjer', 'Een puinhelling'], 'Het groene gebied ligt aan het eind van een rivier.', 'De Nijl zet hier al duizenden jaren zand en klei af.'),
    q('schoorwal', 'Deze smalle zandstrook zit aan één kant vast aan het land. Hoe is hij gegroeid?', 'Stroming en golven voerden zand langs de kust', ['Een gletsjer duwde het zand op', 'Een rots loste op'], 'Volg de kust naar de punt.', 'Zand beweegt langs de kust en blijft liggen waar het water rustiger wordt.'),
    q('meander', 'Hoe heet zo’n bocht in een rivier?', 'Een meander', ['Een morene', 'Een fjord'], 'De rivier stroomt door vlak land.', 'In vlak land slingert een rivier. Zo’n bocht heet een meander.'),
    q(null, 'Wanneer kan een delta groeien?', 'Als de rivier meer zand en klei brengt dan de zee weghaalt', ['Als de zee meer zand en klei weghaalt dan de rivier brengt', 'Als de rivier geen zand en klei meer brengt'], 'Vergelijk wat erbij komt met wat weggaat.', 'De aanvoer moet groter zijn dan de afvoer.'),
    q(null, 'In de rivier wordt een grote stuwdam gebouwd. Wat kan er met de delta gebeuren?', 'Hij krijgt minder zand en klei en kan kleiner worden', ['Hij groeit sneller, want er komt meer zand', 'Er verandert niets, want de dam ligt ver weg'], 'Waar blijft het zand achter?', 'Zand en klei bezinken in het stuwmeer. De zee haalt bij de delta wel materiaal weg.') ] },
  { id: 'gesteente', titel: 'Van korrel tot steen', wat: 'Welk gesteente is dit?', vragen: [
    q('conglomeraat', 'Je ziet ronde stenen die aan elkaar gekit zijn. Welk gesteente is dit?', 'Conglomeraat', ['Schalie', 'Graniet'], 'Uit welk los materiaal is het gemaakt?', 'Conglomeraat is samengekit grind.'),
    q('schalie', 'Dit gesteente bestaat uit dunne laagjes heel fijn materiaal. Waaruit is het ontstaan?', 'Klei', ['Grind', 'Schelpen'], 'De korrels zijn te klein om te zien.', 'Klei wordt onder druk schalie.'),
    q('fossielen', 'In dit gesteente zitten resten van zeedieren. Welk gesteente is het?', 'Kalksteen', ['Graniet', 'Conglomeraat'], 'Skeletjes van zeedieren bevatten kalk.', 'Kalksteen ontstaat vaak uit kalkskeletjes en schelpen.'),
    q('graniet', 'Hier zie je kristallen die in elkaar gegroeid zijn. Hoe is dit gesteente ontstaan?', 'Uit magma dat langzaam afkoelde', ['Uit klei op de zeebodem', 'Uit schelpen op het strand'], 'Zie je losse korrels of kristallen?', 'Graniet is een stollingsgesteente. Magma koelde diep in de aarde langzaam af.'),
    q('lagen', 'Deze lagen lagen ooit vlak op de zeebodem. Waarom zijn ze nu gebogen?', 'Botsende aardplaten hebben ze geplooid', ['De wind heeft ze gebogen', 'Een rivier heeft ze gebogen'], 'Deze foto is in de Himalaya gemaakt.', 'India botst tegen Azië. Daardoor worden de lagen geplooid en omhoog geduwd.'),
    q(null, 'Wat is er nodig om van zand zandsteen te maken?', 'Druk van lagen erboven en stof die de korrels aan elkaar kit', ['Vorst en dooi', 'Wind en golven'], 'Het zand moet diep onder andere lagen komen.', 'Water wordt uit het zand geperst en opgeloste stoffen kitten de korrels vast.'),
    q(null, 'Hoe heet gesteente dat uit afgezet materiaal ontstaat?', 'Sedimentgesteente', ['Stollingsgesteente', 'Metamorf gesteente'], 'Een ander woord voor afgezet materiaal is sediment.', 'Sediment is los materiaal dat is neergelegd door water, ijs of wind.'),
    q(null, 'Je vindt fossielen van zeedieren boven op een berg. Wat betekent dat?', 'Dit gesteente is in zee ontstaan en later omhoog geduwd', ['Zeedieren leefden vroeger op bergtoppen', 'Een rivier heeft ze omhoog gebracht'], 'Wat doen botsende platen met een zeebodem?', 'De zeebodem is door plaatbewegingen een gebergte geworden.') ] },
  { id: 'mix', titel: 'Alles door elkaar', wat: 'Zelf kiezen wat je nodig hebt', vragen: [
    q('oud', 'Dit gebergte heeft ronde toppen. Is het jong of oud?', 'Oud', ['Jong', 'Dat hangt alleen van het weer af'], 'Wat doet erosie in honderden miljoenen jaren?', 'Verwering en erosie maken een gebergte lager en ronder.'),
    q('top', 'De Himalaya heeft spitse, hoge toppen. Wat zegt dat?', 'Het gebergte is jong en wordt nog omhoog geduwd', ['Het gebergte is heel oud', 'Er is hier geen verwering'], 'India duwt nog steeds tegen Azië.', 'De platen botsen nog. Daarom blijft het gebergte hoog, ook al slijt het af.') ] }
];
// De mix trekt ook vragen uit de andere onderdelen.
