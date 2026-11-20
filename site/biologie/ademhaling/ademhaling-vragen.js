/* Ademhalingslab – vragen voor Oefenen. Eigen vragen, naar de leerdoelen van Vivo 2 kgt H9 en Vivo 2 vmbo-t/havo H10.
   o: onderwerp (id uit UITLEG). Soorten: mc (opts, a = index), volgorde (items in de goede volgorde),
   wijs (klik op de plaat; a = id van het onderdeel). De app maakt zelf nog aanwijsvragen bij de plaat. */
window.VRAGEN = [
/* ---------- waarom adem je? ---------- */
{o: 'waarom', type: 'mc', q: 'Welk gas neem je op als je ademhaalt?', opts: ['zuurstof', 'koolstofdioxide', 'stikstof', 'waterdamp'], a: 0, uitleg: 'Je cellen hebben zuurstof nodig voor de verbranding.'},
{o: 'waarom', type: 'mc', q: 'Welk gas adem je uit als afvalstof?', opts: ['koolstofdioxide', 'zuurstof', 'stikstof', 'glucose'], a: 0, uitleg: 'Koolstofdioxide ontstaat bij de verbranding in je cellen.'},
{o: 'waarom', type: 'mc', q: 'Welk stelsel brengt zuurstof en glucose naar al je cellen?', opts: ['het bloedvatenstelsel', 'het ademhalingsstelsel', 'het verteringsstelsel', 'het skelet'], a: 0, uitleg: 'Het bloed vervoert zuurstof uit de longen en glucose uit de darmen naar alle cellen.'},
{o: 'waarom', type: 'mc', q: 'Wie maakt de zuurstof in de lucht?', opts: ['groene planten, bij de fotosynthese', 'dieren, bij de verbranding', 'de zon', 'de zee'], a: 0, uitleg: 'Bij de fotosynthese maken planten glucose en zuurstof.'},
{o: 'waarom', type: 'volgorde', q: 'Zet in de goede volgorde: hoe komt zuurstof bij een spiercel?', items: ['Je ademt lucht in.', 'Zuurstof gaat in de longblaasjes het bloed in.', 'Het hart pompt het bloed rond.', 'Zuurstof gaat in de spier het bloed uit, de spiercel in.']},
{o: 'waarom', type: 'mc', q: 'Wat gebeurt er met de zuurstof in je bloed als je longen niet goed werken?', opts: ['Er komt minder zuurstof in je bloed.', 'Er komt meer zuurstof in je bloed.', 'Er verandert niets.'], a: 0, vast: 1, uitleg: 'Zieke longen nemen minder zuurstof op. Je bent dan sneller moe.'},

/* ---------- ademhalen ---------- */
{o: 'ademhalen', type: 'volgorde', q: 'Zet de weg van de lucht bij het inademen door je neus in de goede volgorde.', items: ['neusholte', 'keelholte', 'luchtpijp', 'bronchiën', 'longblaasjes']},
{o: 'ademhalen', type: 'mc', q: 'Waarom is ademen door je neus beter dan door je mond?', opts: ['De lucht wordt schoner, warmer en vochtiger.', 'Er komt meer koolstofdioxide in.', 'De lucht gaat sneller naar de longen.', 'De lucht wordt kouder.'], a: 0, uitleg: 'Neushaartjes en slijm houden stof tegen. De langere weg maakt de lucht warmer en vochtiger.'},
{o: 'ademhalen', type: 'mc', q: 'Wat doen de trilharen in je neusslijmvlies?', opts: ['Ze bewegen het slijm met vuil naar de keelholte.', 'Ze nemen zuurstof op.', 'Ze maken de lucht warm.', 'Ze ruiken.'], a: 0, uitleg: 'Je slikt het slijm door. Het maagzuur maakt de ziekteverwekkers onschadelijk.'},
{o: 'ademhalen', type: 'mc', q: 'Waarvoor dienen de kraakbeenringen in de luchtpijp?', opts: ['Ze houden de luchtpijp open.', 'Ze vangen stof op.', 'Ze maken slijm.', 'Ze trekken samen bij het inademen.'], a: 0, uitleg: 'Net als bij een stofzuigerslang: de buis klapt niet dicht.'},
{o: 'ademhalen', type: 'mc', q: 'Wat ligt er achter de luchtpijp?', opts: ['de slokdarm', 'het middenrif', 'de longblaasjes', 'het hart'], a: 0, uitleg: 'De open kant van de kraakbeenringen ligt tegen de slokdarm.'},
{o: 'ademhalen', type: 'mc', q: 'Welke spieren werken bij de borstademhaling?', opts: ['de tussenribspieren', 'het middenrif', 'de buikspieren', 'de hartspier'], a: 0, uitleg: 'Ze trekken de ribben omhoog en naar buiten.'},
{o: 'ademhalen', type: 'mc', q: 'Wat gebeurt er met het middenrif als je inademt met buikademhaling?', opts: ['Het trekt samen en wordt platter.', 'Het ontspant en wordt boller.', 'Het gaat omhoog.', 'Er gebeurt niets.'], a: 0, uitleg: 'De borstholte wordt groter en er stroomt lucht in.'},
{o: 'ademhalen', type: 'mc', q: 'De tussenribspieren ontspannen. Wat gebeurt er?', opts: ['De ribben zakken, de borstholte wordt kleiner en je ademt uit.', 'De ribben gaan omhoog en je ademt in.', 'Het middenrif wordt plat.', 'De luchtpijp gaat dicht.'], a: 0},
{o: 'ademhalen', type: 'volgorde', q: 'Zet de stappen van het inademen met borstademhaling in de goede volgorde.', items: ['De tussenribspieren trekken samen.', 'De ribben gaan omhoog en naar buiten.', 'De borstholte wordt groter.', 'Er stroomt lucht in de longen.']},
{o: 'ademhalen', type: 'mc', q: 'In een klokmodel trek je het rubber vlies omlaag. Wat stelt het vlies voor?', opts: ['het middenrif', 'de longen', 'de borstkas', 'de luchtpijp'], a: 0, uitleg: 'De ballonnen zijn de longen, de stolp is de borstkas.'},
{o: 'ademhalen', type: 'mc', q: 'Je trekt het vlies van het klokmodel omlaag. Wat doen de ballonnen?', opts: ['Ze worden groter: er stroomt lucht in.', 'Ze worden kleiner: er stroomt lucht uit.', 'Ze blijven even groot.'], a: 0, vast: 1},
{o: 'ademhalen', type: 'mc', q: 'Wat meten de zintuigen in je halsslagaders?', opts: ['hoeveel koolstofdioxide er in je bloed zit', 'hoeveel zuurstof er in de lucht zit', 'hoe snel je hart klopt', 'hoe warm je bent'], a: 0, uitleg: 'Meer koolstofdioxide in je bloed betekent: sneller ademen.'},
{o: 'ademhalen', type: 'mc', q: 'Waar ligt het ademcentrum?', opts: ['in de hersenstam', 'in het middenrif', 'in de longen', 'in de halsslagader'], a: 0, uitleg: 'Het ademcentrum stuurt signalen naar je ademhalingsspieren.'},
{o: 'ademhalen', type: 'wijs', q: 'Klik in de tekening op het middenrif.', a: 'middenrif'},
{o: 'ademhalen', type: 'wijs', q: 'Klik in de tekening op de tussenribspieren.', a: 'tussenribspieren'},
{o: 'ademhalen', type: 'wijs', q: 'Waar komen lucht en voedsel samen? Klik erop.', a: 'keelholte'},
{o: 'ademhalen', type: 'wijs', q: 'Klik op het deel van de hersenen dat je ademhaling regelt.', a: 'ademcentrum'},

/* ---------- gaswisseling ---------- */
{o: 'gaswisseling', type: 'mc', q: 'Waar vindt de gaswisseling in de longen plaats?', opts: ['in de longblaasjes', 'in de bronchiën', 'in de luchtpijp', 'in de keelholte'], a: 0, uitleg: 'Alleen in de longblaasjes liggen haarvaten vlak tegen de lucht aan.'},
{o: 'gaswisseling', type: 'mc', q: 'Welke kant op gaat zuurstof in een longblaasje?', opts: ['van het longblaasje naar het bloed', 'van het bloed naar het longblaasje', 'van het longblaasje naar de luchtpijp'], a: 0, vast: 1},
{o: 'gaswisseling', type: 'mc', q: 'Welke kant op gaat koolstofdioxide bij een spiercel?', opts: ['van de spiercel naar het bloed', 'van het bloed naar de spiercel'], a: 0, vast: 1, uitleg: 'De spiercel maakt koolstofdioxide bij de verbranding.'},
{o: 'gaswisseling', type: 'mc', q: 'Waardoor gaat de gaswisseling in een longblaasje zo snel?', opts: ['De wanden zijn heel dun en het oppervlak is heel groot.', 'Het hart duwt de gassen erdoor.', 'De longblaasjes hebben kraakbeen.', 'Er zit slijm in.'], a: 0, uitleg: 'Zuurstof gaat door maar twee lagen cellen. En er zijn ongeveer 150 miljoen longblaasjes per long.'},
{o: 'gaswisseling', type: 'mc', q: 'Waaraan zit zuurstof vast in je bloed?', opts: ['aan hemoglobine in de rode bloedcellen', 'aan witte bloedcellen', 'aan bloedplaatjes', 'aan glucose'], a: 0},
{o: 'gaswisseling', type: 'mc', q: 'Hoeveel procent zuurstof zit er in uitgeademde lucht?', opts: ['16%', '21%', '4%', '0%'], a: 0, uitleg: 'Ingeademde lucht: 21%. Je neemt dus niet alle zuurstof op.'},
{o: 'gaswisseling', type: 'mc', q: 'Hoeveel procent koolstofdioxide zit er ongeveer in uitgeademde lucht?', opts: ['4%', '0,03%', '16%', '78%'], a: 0, uitleg: 'In ingeademde lucht is dat maar 0,03%.'},
{o: 'gaswisseling', type: 'mc', q: 'Welk gas zit in ingeademde en uitgeademde lucht in dezelfde hoeveelheid?', opts: ['stikstof', 'zuurstof', 'koolstofdioxide', 'waterdamp'], a: 0, uitleg: 'Stikstof: 78% in en 78% uit. Je lichaam doet er niets mee.'},
{o: 'gaswisseling', type: 'mc', q: 'Waarom kun je met je eigen uitgeademde lucht iemand beademen?', opts: ['Er zit nog 16% zuurstof in.', 'Er zit geen koolstofdioxide in.', 'Er zit meer zuurstof in dan in gewone lucht.'], a: 0},
{o: 'gaswisseling', type: 'mc', q: 'Wat is waar over uitgeademde lucht?', opts: ['Ze is warmer en bevat meer waterdamp.', 'Ze is kouder en droger.', 'Ze bevat meer zuurstof.', 'Ze bevat geen stikstof.'], a: 0},
{o: 'gaswisseling', type: 'wijs', q: 'Waar vindt de gaswisseling plaats? Klik erop.', a: 'longblaasjes'},

/* ---------- gezonde longen ---------- */
{o: 'gezond', type: 'mc', q: 'Wat is fijnstof?', opts: ['vaste stofdeeltjes kleiner dan 10 micrometer', 'een gas uit auto\'s', 'stof dat je ziet liggen', 'slijm uit je neus'], a: 0},
{o: 'gezond', type: 'mc', q: 'Welke fijnstofdeeltjes kunnen tot in je bloed komen?', opts: ['de allerkleinste, kleiner dan 0,1 micrometer', 'deeltjes van 10 micrometer', 'deeltjes zo dik als een haar', 'geen enkel deeltje'], a: 0, uitleg: 'Zoals deeltjes uit sigarettenrook.'},
{o: 'gezond', type: 'mc', q: 'Waarom krijg je het benauwd van fijnstof in je longblaasjes?', opts: ['Er blijft minder oppervlak over voor de gaswisseling.', 'Je luchtpijp gaat dicht.', 'Je middenrif werkt niet meer.', 'Je ademt meer zuurstof in.'], a: 0},
{o: 'gezond', type: 'mc', q: 'Welke stof in tabaksrook werkt verslavend?', opts: ['nicotine', 'teer', 'koolmonoxide', 'zuurstof'], a: 0},
{o: 'gezond', type: 'mc', q: 'Welke stof in tabaksrook hecht zich aan hemoglobine?', opts: ['koolmonoxide', 'nicotine', 'teer', 'stikstof'], a: 0, uitleg: 'Daar kan dan geen zuurstof meer aan.'},
{o: 'gezond', type: 'mc', q: 'Welke stof legt een laagje op je longblaasjes?', opts: ['teer', 'nicotine', 'koolmonoxide', 'waterdamp'], a: 0, uitleg: 'Teer beschadigt ook de trilhaartjes.'},
{o: 'gezond', type: 'mc', q: 'Waarom is een vape ook verslavend?', opts: ['Er zit nicotine in.', 'Er zit tabak in.', 'Er zit teer in.', 'Hij is niet verslavend.'], a: 0},
{o: 'gezond', type: 'mc', q: 'Wat gebeurt er bij een astma-aanval?', opts: ['De spiertjes in de wand van de luchtwegen trekken samen en het slijmvlies zwelt op.', 'De longblaasjes gaan kapot.', 'Het middenrif wordt plat.', 'De luchtpijp breekt.'], a: 0},
{o: 'gezond', type: 'mc', q: 'Wat is bronchitis?', opts: ['een ontsteking van de kleinste luchtwegen', 'kapotte longblaasjes', 'een allergie voor stuifmeel', 'een te klein middenrif'], a: 0, uitleg: 'Vaak door een virus, een bacterie of rookdeeltjes.'},
{o: 'gezond', type: 'mc', q: 'Wat gebeurt er bij longemfyseem?', opts: ['Longblaasjes gaan kapot en worden één groot, slap blaasje.', 'De luchtwegen zijn tijdelijk ontstoken.', 'De spiertjes in de luchtwegen trekken samen.', 'Er komt fijnstof in het bloed.'], a: 0},
{o: 'gezond', type: 'mc', q: 'Wat is COPD?', opts: ['een verzamelnaam voor longziekten waarbij de longen beschadigd zijn', 'een medicijn tegen astma', 'een soort fijnstof', 'een apparaat dat zuurstof geeft'], a: 0, uitleg: 'Chronische bronchitis en longemfyseem vallen eronder. COPD gaat niet over.'},
{o: 'gezond', type: 'mc', q: 'Wat is een meeroker?', opts: ['iemand die de rook van anderen inademt', 'iemand die veel rookt', 'iemand die stopt met roken'], a: 0},

/* ---------- verbranding ---------- */
{o: 'verbranding', type: 'mc', q: 'Waar vindt verbranding plaats in je lichaam?', opts: ['in alle cellen', 'alleen in de longen', 'alleen in de spieren', 'alleen in de maag'], a: 0},
{o: 'verbranding', type: 'mc', q: 'Wat is de brandstof voor je cellen?', opts: ['glucose', 'zuurstof', 'koolstofdioxide', 'water'], a: 0},
{o: 'verbranding', type: 'mc', q: 'Welk schema is goed?', opts: ['glucose + zuurstof → koolstofdioxide + water + energie', 'koolstofdioxide + water → glucose + zuurstof', 'glucose + koolstofdioxide → zuurstof + energie', 'zuurstof + water → glucose + energie'], a: 0, uitleg: 'Het tweede schema is de fotosynthese, zonder de energie uit zonlicht.'},
{o: 'verbranding', type: 'mc', q: 'Waarvoor gebruik je de energie uit de verbranding niet?', opts: ['om zuurstof te maken', 'om te bewegen', 'om warm te blijven', 'om nieuwe cellen te bouwen'], a: 0},
{o: 'verbranding', type: 'mc', q: 'Waarom adem je sneller en dieper als je sport?', opts: ['Je spieren verbranden meer en hebben meer zuurstof nodig.', 'Je longen worden te warm.', 'Je hebt minder koolstofdioxide.', 'Je hart klopt langzamer.'], a: 0},
{o: 'verbranding', type: 'mc', q: 'In welk deel van de cel vindt de verbranding plaats?', opts: ['in de mitochondriën', 'in de celkern', 'in de bladgroenkorrels', 'in het celmembraan'], a: 0, uitleg: 'Mitochondriën zijn de energiecentrales van de cel.'},
{o: 'verbranding', type: 'mc', q: 'Wat doen planten met de koolstofdioxide die jij uitademt?', opts: ['Ze gebruiken het bij de fotosynthese.', 'Ze ademen het weer uit.', 'Ze slaan het op in hun wortels.', 'Niets.'], a: 0},
{o: 'verbranding', type: 'mc', q: 'Wat is waar?', opts: ['Planten kunnen zonder mensen en dieren, maar mensen en dieren niet zonder planten.', 'Mensen en dieren kunnen zonder planten.', 'Planten kunnen niet zonder mensen.'], a: 0},
{o: 'verbranding', type: 'volgorde', q: 'Je gaat rennen. Zet in de goede volgorde.', items: ['Je spiercellen verbranden meer glucose.', 'Er komt meer koolstofdioxide in je bloed.', 'Zintuigen in je halsslagaders meten dat.', 'Je hersenen sturen meer signalen naar je ademhalingsspieren.', 'Je ademt sneller en dieper.']},

/* ---------- dieren ---------- */
{o: 'dieren', type: 'mc', q: 'Waarmee ademt een vis?', opts: ['met kieuwen', 'met longen', 'met tracheeën', 'met luchtzakken'], a: 0},
{o: 'dieren', type: 'mc', q: 'Waar gaat het water bij een vis weer naar buiten?', opts: ['bij de kieuwdeksels', 'door de bek', 'door de huid', 'door de staart'], a: 0},
{o: 'dieren', type: 'mc', q: 'Waarom heeft een vis genoeg aan kieuwen?', opts: ['Een vis is koudbloedig en heeft minder zuurstof nodig.', 'Water bevat meer zuurstof dan lucht.', 'Een vis beweegt nooit.'], a: 0},
{o: 'dieren', type: 'mc', q: 'Hoe heten de buisjes waarmee een insect ademt?', opts: ['tracheeën', 'bronchiën', 'kieuwen', 'luchtzakken'], a: 0},
{o: 'dieren', type: 'mc', q: 'Een bij beweegt haar achterlijf op en neer. Waarom?', opts: ['Zo pompt ze lucht in en uit de tracheeën.', 'Zo maakt ze honing.', 'Zo blijft ze warm.'], a: 0},
{o: 'dieren', type: 'mc', q: 'Wat hebben vogels naast hun longen?', opts: ['luchtzakken', 'kieuwen', 'tracheeën', 'een tweede hart'], a: 0, uitleg: 'Daardoor stroomt er bij in- én uitademen verse lucht door de longen.'},
{o: 'dieren', type: 'mc', q: 'Hoe ademt een kikkervisje?', opts: ['met uitwendige kieuwen en door de huid', 'met longen', 'met tracheeën', 'alleen door de bek'], a: 0},
{o: 'dieren', type: 'mc', q: 'Hoe ademt een volwassen kikker?', opts: ['met longen en door de huid', 'alleen met kieuwen', 'met tracheeën', 'met luchtzakken'], a: 0},
{o: 'dieren', type: 'mc', q: 'Hoe ademt een regenworm?', opts: ['door zijn vochtige huid', 'met longen', 'met kieuwen', 'met tracheeën'], a: 0}
];
