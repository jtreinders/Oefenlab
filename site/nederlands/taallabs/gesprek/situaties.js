import * as extra from './extra.js';
import { langAudioLijst } from './lang.js';

const situaties = [
  ['kennismaken','A1','Kennismaken','Stel jezelf voor.','Vertel waar je woont of hoe je heet.'],
  ['school','A1','Op school','Vraag hulp met een opdracht.','Maak duidelijk welke hulp je nodig hebt.'],
  ['winkel','A1','Winkelen','Zoek een passend kledingstuk.','Zeg welke maat of kleur je wilt.'],
  ['restaurant','A1','In een restaurant','Bestel iets aan tafel.','Reageer op de vervolgvraag van de bediening.'],
  ['reizen','A2','Op reis','Vraag informatie bij de receptie.','Vraag naar ontbijt of uitchecken.'],
  ['ov','A2','Openbaar vervoer','Regel je reis aan het loket.','Vraag naar een kaartje of een overstap.'],
  ['dokter','A2','Bij de dokter','Beschrijf je klacht.','Vertel wanneer de klacht begon of wanneer je die voelt.'],
  ['afspraak','A2','Een afspraak maken','Maak een afspraak bij de tandarts.','Kies een dagdeel of vraag naar een andere dag.'],
  ['weg','A2','De weg vragen','Zoek je weg in de stad.','Vraag naar de route en controleer een detail.'],
  ['retour','B1','Iets terugbrengen','Leg een probleem met je aankoop uit.','Vraag om geld terug of om een vervangend product.'],
  ['bibliotheek','B1','In de bibliotheek','Regel iets aan de balie.','Vraag om een langere uitleentermijn of om een reservering.'],
  ['sollicitatie','B1','Solliciteren','Voer een sollicitatiegesprek.','Maak je ervaring of motivatie concreet.']
];

// Per situatie: openingsvraag, twee mogelijke reacties met eigen vervolg,
// een vormfout die leerlingen tegenkomen en feedback bij die vorm.
const teksten = {
  nl: [
    ['Hoi! Ik ben Alex. En jij?','Ik heet Noor.','Leuk je te ontmoeten! Waar woon je?','Ik woon in Leiden.','Ik woon hier in de buurt.','Wat is je achternaam?','Mijn achternaam is De Vries.','Ik Noor heet.','In een gewone hoofdzin staat de persoonsvorm hier vlak na het onderwerp: ik heet.'],
    ['Waarmee kan ik je helpen?','Ik begrijp vraag twee niet.','Wat vind je moeilijk?','Ik begrijp het laatste woord niet.','Kunt u een voorbeeld geven?','Bij welke opdracht?','Bij opdracht drie, alstublieft.','Ik niet vraag twee begrijp.','Zet de persoonsvorm begrijp op de tweede plaats. Niet staat hier achter vraag twee.'],
    ['Goedemiddag. Kan ik u helpen?','Heeft u deze trui in maat M?','Wilt u hem passen?','Ja, graag. Waar is de paskamer?','Heeft u deze trui ook in het blauw?','Ja. Welke maat draagt u?','Ik draag maat M.','Heeft u deze trui in blauw het?','De vaste combinatie is in het blauw. Met een zelfstandig naamwoord kan ook: een blauwe trui.'],
    ['Wat wilt u bestellen?','Ik wil graag de soep.','Wilt u er brood bij?','Ja, graag.','Voor mij een glas water, alstublieft.','Met of zonder prik?','Zonder prik, graag.','Ik wil graag een water glas.','Zeg een glas water. Het woord glas noemt de hoeveelheid of verpakking.'],
    ['Waar kan ik u mee helpen?','Hoe laat begint het ontbijt?','Om zeven uur. Wilt u een tafel reserveren?','Ja, graag voor twee personen.','Tot hoe laat kan ik uitchecken?','Tot elf uur. Wilt u uw bagage hier laten?','Ja, ik haal mijn tas vanmiddag op.','Hoe laat het ontbijt begint?','In deze vraag staat begint direct achter hoe laat.'],
    ['Goedemorgen. Wat wilt u weten?','Ik wil graag een kaartje naar Zwolle.','Enkele reis of retour?','Een retour, alstublieft.','Waar moet ik overstappen?','In Amersfoort. Wilt u weten van welk spoor?','Ja, van welk spoor vertrekt de volgende trein?','Waar ik moet overstappen?','Na het vraagwoord waar komt de persoonsvorm moet.'],
    ['Goedemiddag. Wat is uw klacht?','Ik heb pijn in mijn keel.','Sinds wanneer heeft u daar last van?','Sinds gisteravond.','Ik heb last van mijn knie.','Wanneer voelt u de pijn?','Vooral als ik de trap oploop.','Ik ben pijn in mijn keel.','Je hebt pijn. Ik ben past wel bij een toestand zoals ziek of moe.'],
    ['Goedemorgen, tandartspraktijk. Wat kan ik voor u doen?','Kan ik deze week in de ochtend komen?','Past donderdag om negen uur?','Ja, donderdag om negen uur past.','Kan ik mijn afspraak van dinsdag verzetten?','Kan het ook op vrijdag?','Ja, heeft u na drie uur plek?','Kan ik verzetten mijn afspraak?','In deze vraag staat verzetten achter mijn afspraak.'],
    ['Zoekt u iets?','Weet u waar het museum is?','Bij het stadhuis linksaf. Wilt u de straatnaam weten?','Ja, hoe heet die straat?','Hoe loop ik naar het station?','Rechtdoor tot de brug. Wilt u weten hoever het is?','Ja, is het ongeveer tien minuten lopen?','Weet u waar is het museum?','In de indirecte vraag waar het museum is komt is achteraan.'],
    ['Goedemiddag. Wat is er aan de hand?','De rits is kapot. Kan ik mijn geld terugkrijgen?','Heeft u de bon nog?','Ja, hier is de bon.','De rits is kapot. Kan ik de jas omruilen?','Wilt u dezelfde maat?','Ja, dezelfde maat is goed.','De rits zijn kapot.','De rits is enkelvoud. Daar hoort is bij.'],
    ['Waarmee kan ik u helpen?','Kan ik dit boek langer lenen?','Tot welke datum wilt u het houden?','Als het kan, tot volgende vrijdag.','Kan ik een boek reserveren dat nu uitgeleend is?','Ja. Weet u wie de schrijver is?','Ja, ik heb de naam hier opgeschreven.','Kan ik langer dit boek lenen het?','Dit boek is het lijdend voorwerp. Je hebt hier geen tweede voorwerp het nodig.'],
    ['Fijn dat u er bent. Kunt u iets over uzelf vertellen?','Ik heb vorig jaar in een winkel gewerkt.','Wat waren uw taken daar?','Ik hielp klanten en vulde de schappen.','Ik solliciteer omdat ik graag met klanten werk.','Kunt u daar een voorbeeld van geven?','Bij mijn stage hielp ik klanten om een product te vinden.','Ik solliciteer omdat ik werk graag met klanten.','In de bijzin na omdat staat werk hier aan het einde.']
  ],
  en: [
    ['Hi! I’m Alex. What’s your name?','My name is Noor.','Nice to meet you! Where do you live?','I live in Leeds.','Hi, I’m Noor. I live nearby.','Which part of town?','I live near the station.','I name is Noor.','My drukt bezit uit. I is het onderwerp, bijvoorbeeld in I live here.'],
    ['How can I help you?','I don’t understand question two.','Which part is difficult?','I don’t understand the last word.','Could you give me an example, please?','Of which exercise?','Exercise three, please.','I not understand question two.','Gebruik don’t vóór het hele werkwoord understand.'],
    ['Good afternoon. Can I help you?','Do you have this jumper in a medium?','Would you like to try it on?','Yes, please. Where are the fitting rooms?','Do you have this jumper in blue?','Yes. What size do you need?','A medium, please.','Do you has this jumper in blue?','Na do you komt de infinitief have. Has gebruik je bijvoorbeeld in she has.'],
    ['Are you ready to order?','I’d like the soup, please.','Would you like bread with it?','Yes, please.','A glass of water, please.','Still or sparkling?','Still, please.','I’d like a glass water.','Met of verbind je de hoeveelheid aan water: a glass of water.'],
    ['How can I help you?','What time does breakfast start?','At seven. Would you like to book a table?','Yes, for two, please.','What time do I have to check out?','By eleven. Would you like to leave your bags here?','Yes, I’ll collect them this afternoon.','What time does breakfast starts?','Does draagt de uitgang voor de derde persoon. Daarna gebruik je start.'],
    ['Good morning. What can I do for you?','I’d like a ticket to York, please.','Single or return?','A return, please.','Where do I change trains?','At Leeds. Do you need the platform number?','Yes, which platform is it?','Where I change trains?','Bij deze vraag staat do tussen het vraagwoord where en het onderwerp I.'],
    ['Good afternoon. What brings you in today?','I have a sore throat.','When did it start?','It started last night.','My knee hurts.','When do you feel the pain?','Mostly when I walk upstairs.','My knee hurted yesterday.','Hurt heeft als verleden tijd hurt. Je voegt geen -ed toe.'],
    ['Good morning, dental practice. How can I help?','Can I come in one morning this week?','Would Thursday at nine work for you?','Yes, Thursday at nine is fine.','Could I move my Tuesday appointment?','Would Friday work for you?','Yes, do you have anything after three?','Can I to come on Thursday?','Na can volgt het werkwoord zonder to: can I come?'],
    ['Are you looking for somewhere?','Do you know where the museum is?','Turn left at the town hall. Do you need the street name?','Yes, what’s it called?','How do I get to the station?','Go straight on to the bridge. Do you want to know how far it is?','Yes, is it about a ten-minute walk?','Do you know where is the museum?','Gebruik in de indirecte vraag de volgorde onderwerp + persoonsvorm: where the museum is.'],
    ['Good afternoon. Is there a problem?','The zip is broken. Could I get a refund?','Do you still have the receipt?','Yes, here it is.','The zip is broken. Could I exchange the jacket?','Would you like the same size?','Yes, the same size, please.','The zip are broken.','The zip is één ding. Daar hoort is bij.'],
    ['What can I do for you?','Could I renew this book, please?','How long would you like to keep it?','Until next Friday, if possible.','Could I reserve a book that’s currently on loan?','Certainly. Do you know the author’s name?','Yes, I’ve written it down here.','Could I renewed this book?','Na could gebruik je het hele werkwoord zonder to: renew.'],
    ['Thanks for coming in. Could you tell me a little about yourself?','I worked in a shop last year.','What did you do there?','I helped customers and stocked the shelves.','I’m applying because I enjoy working with customers.','Could you give me an example?','During my placement, I helped customers find products.','I have worked in a shop last year.','Bij een afgesloten tijdstip als last year past de past simple: I worked.']
  ],
  de: [
    ['Hallo! Ich bin Alex. Und du?','Ich heiße Noor.','Freut mich! Wo wohnst du?','Ich wohne in Köln.','Hallo, ich bin Noor. Ich wohne hier in der Nähe.','In welcher Straße?','Ich wohne in der Bahnhofstraße.','Ich heißen Noor.','Bij ich hoort heiße, zonder -n.'],
    ['Wobei kann ich dir helfen?','Ich verstehe Aufgabe zwei nicht.','Welchen Teil verstehst du nicht?','Ich verstehe das letzte Wort nicht.','Können Sie mir ein Beispiel geben?','Zu welcher Aufgabe?','Zu Aufgabe drei, bitte.','Ich nicht verstehe Aufgabe zwei.','In de hoofdzin komt verstehe na ich. Niet staat hier achter Aufgabe zwei: nicht.'],
    ['Guten Tag. Kann ich Ihnen helfen?','Haben Sie diesen Pullover in Größe M?','Möchten Sie ihn anprobieren?','Ja, gerne. Wo ist die Umkleidekabine?','Haben Sie diesen Pullover auch in Blau?','Ja. Welche Größe brauchen Sie?','Größe M, bitte.','Haben Sie dieser Pullover in Blau?','Na haben is Pullover hier lijdend voorwerp. In de mannelijke accusatief gebruik je diesen.'],
    ['Was möchten Sie bestellen?','Ich hätte gern die Suppe.','Möchten Sie Brot dazu?','Ja, gerne.','Ein Glas Wasser, bitte.','Mit oder ohne Kohlensäure?','Ohne, bitte.','Eine Glas Wasser, bitte.','Glas is onzijdig: das Glas, ein Glas.'],
    ['Wie kann ich Ihnen helfen?','Um wie viel Uhr beginnt das Frühstück?','Um sieben Uhr. Möchten Sie einen Tisch reservieren?','Ja, bitte für zwei Personen.','Bis wann muss ich auschecken?','Bis elf Uhr. Möchten Sie Ihr Gepäck hier lassen?','Ja, ich hole es heute Nachmittag ab.','Um wie viel Uhr das Frühstück beginnt?','In deze directe vraag volgt beginnt meteen op um wie viel Uhr.'],
    ['Guten Morgen. Was möchten Sie wissen?','Ich hätte gern eine Fahrkarte nach Bonn.','Einfach oder hin und zurück?','Hin und zurück, bitte.','Wo muss ich umsteigen?','In Köln. Möchten Sie wissen, von welchem Gleis der Zug fährt?','Ja, von welchem Gleis fährt er?','Wo ich muss umsteigen?','Na wo staat het vervoegde werkwoord muss.'],
    ['Guten Tag. Was fehlt Ihnen?','Ich habe Halsschmerzen.','Seit wann haben Sie die Schmerzen?','Seit gestern Abend.','Mein Knie tut weh.','Wann tut es weh?','Vor allem, wenn ich die Treppe hinaufgehe.','Mein Knie tun weh.','Mein Knie is enkelvoud. Daar hoort tut bij.'],
    ['Guten Morgen, Zahnarztpraxis. Was kann ich für Sie tun?','Kann ich diese Woche vormittags kommen?','Passt es Ihnen am Donnerstag um neun Uhr?','Ja, Donnerstag um neun passt.','Kann ich meinen Termin am Dienstag verschieben?','Passt Ihnen Freitag?','Ja, haben Sie nach drei Uhr noch einen Termin frei?','Kann ich am Donnerstag um neun Uhr komme?','Na kann volgt de infinitief kommen. Die staat hier aan het einde.'],
    ['Suchen Sie etwas?','Wissen Sie, wo das Museum ist?','Am Rathaus links. Möchten Sie den Straßennamen wissen?','Ja, wie heißt die Straße?','Wie komme ich zum Bahnhof?','Geradeaus bis zur Brücke. Möchten Sie wissen, wie weit es ist?','Ja, sind es ungefähr zehn Minuten zu Fuß?','Wissen Sie, wo ist das Museum?','In de indirecte vraag staat ist achteraan: wo das Museum ist.'],
    ['Guten Tag. Was kann ich für Sie tun?','Der Reißverschluss ist kaputt. Kann ich mein Geld zurückbekommen?','Haben Sie den Kassenbon noch?','Ja, hier ist er.','Der Reißverschluss ist kaputt. Kann ich die Jacke umtauschen?','Möchten Sie dieselbe Größe?','Ja, dieselbe Größe, bitte.','Der Reißverschluss sind kaputt.','Der Reißverschluss is enkelvoud. Gebruik ist.'],
    ['Wie kann ich Ihnen helfen?','Kann ich die Leihfrist für dieses Buch verlängern?','Bis wann brauchen Sie es?','Wenn möglich, bis nächsten Freitag.','Kann ich ein Buch vormerken, das gerade ausgeliehen ist?','Natürlich. Wissen Sie, wer es geschrieben hat?','Ja, hier steht der Name.','Kann ich die Leihfrist für dieses Buch verlängert?','Na kann hoort de infinitief verlängern.'],
    ['Schön, dass Sie da sind. Erzählen Sie uns etwas über sich.','Ich habe letztes Jahr in einem Geschäft gearbeitet.','Welche Aufgaben hatten Sie dort?','Ich habe Kunden beraten und Regale eingeräumt.','Ich bewerbe mich, weil ich gern mit Kunden arbeite.','Können Sie ein Beispiel nennen?','Im Praktikum habe ich Kunden bei der Produktsuche geholfen.','Ich bewerbe mich, weil ich arbeite gern mit Kunden.','In de bijzin met weil staat de persoonsvorm arbeite hier aan het einde.']
  ],
  fr: [
    ['Salut ! Moi, c’est Alex. Et toi ?','Je m’appelle Noor.','Enchanté ! Tu habites où ?','J’habite à Lille.','Salut, moi, c’est Noor. J’habite tout près.','Dans quel quartier ?','J’habite près de la gare.','Je appelle Noor.','S’appeler is wederkerend. Bij je hoort me, hier verkort tot m’.'],
    ['Comment puis-je t’aider ?','Je ne comprends pas la question deux.','Quelle partie ne comprends-tu pas ?','Je ne comprends pas le dernier mot.','Vous pouvez me donner un exemple, s’il vous plaît ?','Pour quel exercice ?','Pour l’exercice trois, s’il vous plaît.','Je pas comprends la question deux.','In de standaardvorm staan ne en pas om comprends heen. In informele spraak valt ne vaak weg.'],
    ['Bonjour. Je peux vous aider ?','Vous avez ce pull en taille M ?','Vous voulez l’essayer ?','Oui, merci. Où est la cabine ?','Vous avez ce pull en bleu ?','Oui. Quelle taille vous faut-il ?','Du M, s’il vous plaît.','Vous avez cette pull en bleu ?','Pull is mannelijk: le pull, ce pull.'],
    ['Vous avez choisi ?','Je voudrais la soupe, s’il vous plaît.','Vous voulez du pain avec ?','Oui, merci.','Un verre d’eau, s’il vous plaît.','Plate ou gazeuse ?','Plate, s’il vous plaît.','Un verre de eau, s’il vous plaît.','Voor de klinker van eau schrijf je d’eau.'],
    ['Bonjour. Que puis-je faire pour vous ?','À quelle heure commence le petit-déjeuner ?','À sept heures. Voulez-vous réserver une table ?','Oui, pour deux personnes, s’il vous plaît.','À quelle heure faut-il libérer la chambre ?','Avant onze heures. Vous voulez laisser vos bagages ici ?','Oui, je les reprendrai cet après-midi.','À quel heure commence le petit-déjeuner ?','Heure is vrouwelijk. Daarom schrijf je quelle heure.'],
    ['Bonjour. Je peux vous renseigner ?','Je voudrais un billet pour Lyon.','Un aller simple ou un aller-retour ?','Un aller-retour, s’il vous plaît.','Où est-ce que je dois changer de train ?','À Dijon. Vous voulez connaître le numéro de la voie ?','Oui, le train part de quelle voie ?','Où est-ce que je doit changer ?','Bij je hoort dois. Doit hoort bij il of elle.'],
    ['Bonjour. Qu’est-ce qui vous amène ?','J’ai mal à la gorge.','Depuis quand avez-vous mal ?','Depuis hier soir.','J’ai mal au genou.','Quand est-ce que vous avez mal ?','Surtout quand je monte les escaliers.','J’ai mal à le genou.','À en le trekken samen tot au: au genou.'],
    ['Bonjour, cabinet dentaire. Que puis-je faire pour vous ?','Est-ce que je peux venir un matin cette semaine ?','Jeudi à neuf heures, ça vous convient ?','Oui, jeudi à neuf heures, c’est parfait.','Est-ce que je peux déplacer mon rendez-vous de mardi ?','Vendredi, ça vous convient ?','Oui, vous avez un créneau après quinze heures ?','Je peux viens jeudi ?','Na peux volgt de infinitief venir.'],
    ['Vous cherchez quelque chose ?','Vous savez où se trouve le musée ?','Tournez à gauche à la mairie. Vous voulez le nom de la rue ?','Oui, comment s’appelle cette rue ?','Comment est-ce que je peux aller à la gare ?','Allez tout droit jusqu’au pont. Vous voulez savoir si c’est loin ?','Oui, c’est à dix minutes à pied environ ?','Comment je peux vais à la gare ?','Na peux staat de infinitief aller.'],
    ['Bonjour. Quel est le problème ?','La fermeture est cassée. Est-ce que je peux être remboursé ?','Vous avez encore le ticket de caisse ?','Oui, le voici.','La fermeture est cassée. Est-ce que je peux échanger la veste ?','Vous voulez la même taille ?','Oui, la même taille, s’il vous plaît.','La fermeture est cassé.','Cassé komt hier overeen met het vrouwelijke fermeture: cassée.'],
    ['Bonjour. Que puis-je faire pour vous ?','Est-ce que je peux prolonger le prêt de ce livre ?','Jusqu’à quelle date ?','Jusqu’à vendredi prochain, si possible.','Est-ce que je peux réserver un livre qui est déjà emprunté ?','Bien sûr. Vous connaissez le nom de l’auteur ?','Oui, je l’ai noté ici.','Est-ce que je peux prolonge le prêt ?','Na peux gebruik je de infinitief prolonger.'],
    ['Merci d’être là. Pouvez-vous nous parler de vous ?','J’ai travaillé dans un magasin l’année dernière.','Qu’est-ce que vous y faisiez ?','Je conseillais les clients et je rangeais les rayons.','Je postule parce que j’aime le contact avec les clients.','Pourriez-vous nous donner un exemple ?','Pendant mon stage, j’ai aidé des clients à trouver des produits.','Je postule parce que je aime le contact.','Voor de klinker van aime wordt je verkort tot j’.']
  ]
};
const slotReplieken = {
  nl: [
    ['Leiden ken ik goed. Leuk je te spreken!','Dank je, Noor De Vries. Leuk je te ontmoeten!'],
    ['Ik zal het woord uitleggen.','Natuurlijk, ik pak opdracht drie erbij.'],
    ['De paskamer is achter in de winkel.','Dan haal ik het blauwe model in maat M.'],
    ['Ik breng u de soep met brood.','Ik breng u een glas plat water.'],
    ['Ik reserveer een tafel voor twee.','Prima, ik zet uw tas in de bagageruimte.'],
    ['Hier is uw retourkaartje.','De volgende trein staat op spoor zes.'],
    ['Dank u. Dan weet ik wanneer het is begonnen.','Dank u. Dan kijken we samen naar uw knie.'],
    ['Ik zet u op donderdag om negen uur in de agenda.','Vrijdag om half vier kan nog.'],
    ['Dat is de Marktstraat.','Ja, vanaf de brug is het nog tien minuten.'],
    ['Dank u. Ik maak de terugbetaling in orde.','Ik haal dezelfde jas in uw maat.'],
    ['Ik heb het boek verlengd tot volgende vrijdag.','Dank u. Dan zoek ik de schrijver op.'],
    ['Dank u. Dat geeft een goed beeld van uw ervaring.','Dank u voor dat concrete voorbeeld.']
  ],
  en: [
    ['I know Leeds well. Nice to meet you!','I know where that is. Nice to meet you!'],
    ['Let me explain that word.','Of course. Let’s look at exercise three.'],
    ['The fitting rooms are at the back.','I’ll get you a blue one in a medium.'],
    ['I’ll bring your soup with bread.','I’ll bring you a glass of still water.'],
    ['I’ll book a table for two.','Of course. We’ll keep your bags here.'],
    ['Here’s your return ticket.','Your next train leaves from platform six.'],
    ['Thank you. That helps me understand when it started.','Thank you. Let’s take a look at your knee.'],
    ['I’ll book you in for nine on Thursday.','We have an opening at half past three.'],
    ['It’s Market Street.','Yes, it’s about ten minutes from the bridge.'],
    ['Thank you. I’ll arrange a refund.','I’ll get you the same jacket in your size.'],
    ['I’ve renewed it until next Friday.','Thank you. I’ll look up the author.'],
    ['Thanks. That gives us an idea of your experience.','Thank you for that example.']
  ],
  de: [
    ['Köln kenne ich gut. Schön, dich kennenzulernen!','Die Straße kenne ich. Freut mich!'],
    ['Dann erkläre ich dir das Wort.','Natürlich. Sehen wir uns Aufgabe drei an.'],
    ['Die Umkleidekabine ist hinten.','Ich hole Ihnen den blauen Pullover in Größe M.'],
    ['Ich bringe Ihnen die Suppe mit Brot.','Ich bringe Ihnen ein Glas stilles Wasser.'],
    ['Ich reserviere einen Tisch für zwei Personen.','Gerne, wir bewahren Ihr Gepäck hier auf.'],
    ['Hier ist Ihre Fahrkarte für die Hin- und Rückfahrt.','Ihr Anschlusszug fährt von Gleis sechs.'],
    ['Danke, dann weiß ich, wann es begonnen hat.','Danke. Dann schauen wir uns Ihr Knie an.'],
    ['Ich trage Sie für Donnerstag um neun ein.','Am Freitag um halb vier ist noch etwas frei.'],
    ['Das ist die Marktstraße.','Ja, von der Brücke aus sind es etwa zehn Minuten.'],
    ['Danke. Ich erstatte Ihnen den Kaufpreis.','Ich hole Ihnen die gleiche Jacke in Ihrer Größe.'],
    ['Das Buch ist jetzt bis nächsten Freitag verlängert.','Danke. Dann suche ich nach dem Namen.'],
    ['Vielen Dank. Das gibt uns einen Eindruck von Ihrer Erfahrung.','Vielen Dank für das konkrete Beispiel.']
  ],
  fr: [
    ['Je connais bien Lille. Ravi de te rencontrer !','Je vois où c’est. Enchanté !'],
    ['Je vais t’expliquer ce mot.','Bien sûr. Regardons l’exercice trois.'],
    ['La cabine est au fond du magasin.','Je vous apporte le pull bleu en taille M.'],
    ['Je vous apporte la soupe avec du pain.','Je vous apporte un verre d’eau plate.'],
    ['Je vous réserve une table pour deux.','Bien sûr, nous allons garder vos bagages ici.'],
    ['Voici votre aller-retour.','Votre prochain train part de la voie six.'],
    ['Merci. Je sais maintenant quand la douleur a commencé.','Merci. Nous allons examiner votre genou.'],
    ['Je vous inscris pour jeudi à neuf heures.','Nous avons un créneau à quinze heures trente.'],
    ['C’est la rue du Marché.','Oui, à dix minutes environ à partir du pont.'],
    ['Merci. Je vais vous rembourser.','Je vais chercher la même veste dans votre taille.'],
    ['Le prêt est prolongé jusqu’à vendredi prochain.','Merci. Je vais chercher le livre avec le nom de l’auteur.'],
    ['Merci. Cela nous donne une idée de votre expérience.','Merci pour cet exemple concret.']
  ]
};
const formeel = (id, tak) => !extra.informeel.has(id) && id !== 'kennismaken' && (id !== 'school' || tak === 1);
const NIVEAUS = ['A1', 'A2', 'B1'];
const maak = (taal, [open, a, vraagA, slotA, b, vraagB, slotB, fout, uitleg], [id, niveau, titel, doel, tip], afsluiting) => ({
  id, niveau, titel, doel, tip, open, fout, uitleg, takken: [[a,vraagA,slotA],[b,vraagB,slotB]].map(([antwoord,vraag,slot], tak) => ({
    antwoord, vraag, slot, afsluiting: afsluiting[tak], register: formeel(id,tak)
      ? 'Dit past bij een beleefd of zakelijk gesprek. Houd dezelfde aanspreekvorm aan in je volgende reactie.'
      : 'Dit past bij een informeel gesprek op school of met een leeftijdgenoot. Sluit aan bij de toon van je gesprekspartner.'
  }))
});
// De oorspronkelijke twaalf situaties en de extra situaties (extra.js), per taal gesorteerd op niveau.
export const gesprekken = Object.fromEntries(Object.keys(teksten).map(taal => [taal, [
  ...teksten[taal].map((rij, i) => maak(taal, rij, situaties[i], slotReplieken[taal][i])),
  ...extra.teksten[taal].map((rij, i) => maak(taal, rij.slice(0, 9), extra.situaties[i], rij.slice(9)))
].sort((x, y) => NIVEAUS.indexOf(x.niveau) - NIVEAUS.indexOf(y.niveau))]));

export function vergelijk(tekst, modellen, normaliseer) {
  return modellen.findIndex(model => normaliseer(model) === normaliseer(tekst));
}

export function audioLijst() {
  return [...kortAudio(), ...langAudioLijst()];
}
function kortAudio() {
  return Object.entries(gesprekken).flatMap(([taal, rijen]) => rijen.flatMap(g => [
    [`${taal}-${g.id}-open`, taal, g.open],
    ...g.takken.flatMap((t, i) => [['antwoord',t.antwoord],['vraag',t.vraag],['slot',t.slot],['afsluiting',t.afsluiting]].map(([soort,tekst]) => [`${taal}-${g.id}-${i}-${soort}`,taal,tekst]))
  ]));
}
