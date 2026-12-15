const paar = (id, titel, a, b, tip) => ({
  id, soort: 'Klanken en minimale paren', titel, tip,
  kanten: [a,b].map(([tekst, ipa, stand, uitleg]) => ({ tekst, ipa, stand, uitleg }))
});
const ritme = (id, soort, titel, a, b, tip) => ({
  id, soort, titel, tip,
  kanten: [a,b].map(([tekst, delen, uitleg]) => ({ tekst, delen, uitleg }))
});
export const voorbeelden = {
  nl: [
    paar('a','Korte a en lange aa',['man','/ɑ/','achter','Open je mond. Houd de tong laag en wat naar achteren.'],['maan','/aː/','open','Open je mond. Houd de tong laag, met een opener klank.'],'Vergelijk klinkerkwaliteit én lengte: een korte a wordt geen aa door alleen langer aan te houden.'),
    paar('oe','Oe en uu',['boer','/u/','achter-rond','Rond je lippen. Breng je tong hoog en naar achteren.'],['buur','/y/','voor-rond','Houd je lippen rond en breng de tong hoog naar voren.'],'De lippen blijven rond terwijl de tong van plaats verandert. Luister bij boer en buur naar de klinker.'),
    paar('p','P en b',['pak','/p/','lip','Sluit je lippen en laat kort lucht ontsnappen.'],['bak','/b/','lip-stem','Sluit je lippen en gebruik je stem bij de b.'],'Kijk naar de lippen. De sluiting is ongeveer gelijk. Voel met je hand op je keel of de stemplooien trillen.'),
    ritme('klem','Klemtoon','Klemtoon in een woord',['voorkomen',['VOOR','ko','men'],'VOORkomen betekent hier: gebeuren.'],['voorkómen',['voor','KO','men'],'voorKÓmen betekent: zorgen dat iets niet gebeurt.'],'Beide spellingen zijn normaal gelijk. Het accent helpt hier om het verschil zichtbaar en hoorbaar te maken.'),
    ritme('toon','Intonatie','Een zin of een controlevraag',['Je komt morgen.',['je','komt','MOR','gen','↘'],'Laat je toon aan het einde dalen.'],['Je komt morgen?',['je','komt','MOR','gen','↗'],'Laat je toon aan het einde stijgen om bevestiging te vragen.'],'Pijlen tonen één mogelijke melodie. In echte gesprekken hangt de melodie af van de bedoeling.'),
    ritme('ritme','Zinsritme','Geef één woord extra nadruk',['Ik wil morgen fietsen.',['ik','wil','MORgen','fietsen'],'Benadruk morgen als antwoord op Wanneer?'],['Ik wil morgen fietsen.',['ik','wil','morgen','FIETsen'],'Benadruk fietsen als antwoord op Wat wil je doen?'],'Gebruik de gemarkeerde woorden voor je eigen opname. De voorbeeldzin blijft gelijk.')
  ],
  en: [
    paar('i','Korte i en lange ie',['ship','/ɪ/','voor-midden','Houd je tong hoog voorin, iets lager dan bij sheep.'],['sheep','/iː/','voor','Breng je tong hoog voorin. De klinker duurt vaak langer.'],'Luister naar de klinkerkwaliteit en de duur.'),
    paar('th','Lucht tussen tong en tanden',['thin','/θ/','tand','Houd de tongpunt tegen of licht tussen de tanden en laat lucht doorgaan.'],['tin','/t/','rand','Sluit de lucht met je tongpunt bij de tandrand. Laat daarna los.'],'Bij thin hoor je aan het begin een doorlopende luchtstroom. Tin begint met een korte loslating.'),
    paar('v','V en w',['vest','/v/','lip-tand','Breng je onderlip dicht bij je boventanden. Laat de lucht door de nauwe opening gaan.'],['west','/w/','achter-rond','Rond je lippen. Til de achterkant van de tong tegelijk op.'],'W start kort met ronde lippen en gaat meteen over naar de volgende klinker.'),
    ritme('klem','Klemtoon','Record als naam en als werkwoord',['This is a record.',['RE','cord'],'Bij het zelfstandig naamwoord ligt de klemtoon op de eerste lettergreep.'],['I will record it.',['re','CORD'],'Bij het werkwoord ligt de klemtoon op de tweede lettergreep.'],'Een beklemtoonde lettergreep duurt vaak langer en krijgt meer toonbeweging.'),
    ritme('toon','Intonatie','Een mededeling of een vraag',['You’re ready.',['you’re','REA','dy','↘'],'Een daling kan een mededeling afronden.'],['You’re ready?',['you’re','REA','dy','↗'],'Een stijging kan om bevestiging vragen.'],'Probeer beide melodieën. De precieze toonhoogte verschilt per spreker.'),
    ritme('ritme','Zinsritme','Twee kernen in een zin',['I can take the train.',['I can','TAKE','the','TRAIN'],'Can en the zijn gewoonlijk korter en minder sterk.'],['Did you catch the last train?',['did you','CATCH','the','LAST TRAIN'],'Houd de kleine functiewoorden licht.'],'Tik met je vinger op de sterke delen terwijl je spreekt.')
  ],
  de: [
    paar('u','U en ü',['Bruder','/uː/','achter-rond','Rond je lippen. De tong ligt hoog en achterin.'],['Brüder','/yː/','voor-rond','Rond je lippen en zet de tong hoog voorin.'],'Houd de lippen rond bij beide klanken. Het verschil verandert hier enkelvoud in meervoud.'),
    paar('o','O en ö',['Ofen','/oː/','achter-midden','Rond je lippen en breng de tong naar achteren.'],['Öfen','/øː/','voor-rond-laag','Rond je lippen en breng de tong naar voren, minder hoog dan bij ü.'],'De klinkerverandering onderscheidt enkelvoud en meervoud.'),
    paar('i','Korte en lange i',['Mitte','/ɪ/','voor-midden','Houd de tong iets lager dan bij Miete.'],['Miete','/iː/','voor','Til de tong hoog op voorin en houd de klinker langer aan.'],'Beide woorden eindigen op -te. Vergelijk alleen de eerste klinker.'),
    ritme('klem','Klemtoon','Scheiding in de betekenis',['Ich umfahre die Baustelle.',['um','FAH','re'],'De klemtoon valt op FAH: ik rijd om de bouwplaats heen.'],['Er fährt das Schild um.',['FÄHRT','das Schild','UM'],'Um is hier het beklemtoonde, afgescheiden deel: hij rijdt het bord omver.'],'Bij een scheidbaar werkwoord kan de klemtoon op het eerste deel van de infinitief liggen: UMfahren.'),
    ritme('toon','Intonatie','Om bevestiging vragen',['Du bleibst hier.',['du','bleibst','HIER','↘'],'De dalende beweging kan het einde markeren.'],['Du bleibst hier?',['du','bleibst','HIER','↗'],'Met een stijging kun je om bevestiging vragen.'],'Zeg beide in je eigen toonhoogtebereik.'),
    ritme('ritme','Zinsritme','Leg nadruk op de informatie',['Wir fahren morgen nach Bonn.',['wir','FAHren','MORgen','nach','BONN'],'Leg nadruk op de plaats als antwoord op Waarheen?'],['Wir fahren morgen nach Bonn.',['wir fahren','MORgen','nach Bonn'],'Leg vooral nadruk op morgen als antwoord op Wanneer?'],'De gemarkeerde woorden zijn een oefenpatroon. Je kunt nadruk verschuiven naar het nieuwe of contrasterende deel.')
  ],
  fr: [
    paar('u','Ou en u',['roue','/u/','achter-rond','Houd de lippen rond en til de tong achterin op.'],['rue','/y/','voor-rond','Houd de lippen rond en verplaats de tong naar voren.'],'Let op de tong. De lippen zijn in beide gevallen rond.'),
    paar('e','É en è',['fée','/e/','voor-midden','De tong ligt voorin. Houd de mond minder ver open.'],['fait','/ɛ/','voor-laag','De tong ligt voorin en gaat lager. Open de mond meer.'],'Sprekers gebruiken dit onderscheid verschillend. Dit model toont de gebruikelijke standaardklanken.'),
    paar('n','Mondklinker en neusklinker',['bas','/a/','open','Laat de lucht bij de klinker door de mond gaan.'],['banc','/ɑ̃/','neus','Laat bij de klinker ook lucht door je neus gaan.'],'Bij banc spreek je de geschreven n en c niet als aparte medeklinkers uit.'),
    ritme('klem','Klemtoon','Het einde van de woordgroep',['un petit café',['un','petit','ca-FÉ'],'Maak de laatste lettergreep van de groep langer.'],['un café noir',['un','café','NOIR'],'Nu eindigt de groep met noir.'],'In het Frans ligt het ritmische accent vaak op de laatste uitgesproken lettergreep van de groep.'),
    ritme('toon','Intonatie','Mededeling of ja-neevraag',['Tu viens demain.',['tu','viens','de-MAIN','↘'],'Laat de toon aan het einde dalen.'],['Tu viens demain ?',['tu','viens','de-MAIN','↗'],'Een stijging maakt deze vraag herkenbaar.'],'De woorden staan in dezelfde volgorde. Laat het verschil vooral in je stem horen.'),
    ritme('ritme','Zinsritme','Spreek in groepen',['Demain, je prends le train.',['de-MAIN','|','je prends le TRAIN'],'Laat een korte grens horen na demain.'],['Je prends le train demain.',['je prends le train de-MAIN'],'Zeg de zin hier als één groep.'],'De streep markeert een groepsgrens. Spreek zacht door binnen de groep.')
  ]
};
export const audioLijst = () => Object.entries(voorbeelden).flatMap(([taal, items]) =>
  items.flatMap(item => item.kanten.map((v, i) => [`${taal}-${item.id}-${i}`,taal,v.tekst])));
