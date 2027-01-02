/* Presentatie Medische beeldvorming (natuurkunde, havo/vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/medische-beeldvorming/index.html', stap: stap, alt: alt, hulp: hulp }; };
var f = function (naam, w, h, alt, bron) { return { src: '../natuurkunde/medische-beeldvorming/foto/' + naam + '.webp', w: w, h: h, alt: alt, bron: bron }; };
var V = ['vwo'];
PRESENTATIELAB.add({
  id: 'medische-beeldvorming', vak: 'natuurkunde', titel: 'Medische beeldvorming', jaren: [4, 5, 6], bank: 'medische-beeldvorming', toets: 'medische-beeldvorming',
  lab: ['../natuurkunde/medische-beeldvorming/index.html?tab=oefen', 'Oefen bij Medische beeldvorming'],
  omschrijving: 'Röntgenfoto, CT-scan, echografie, MRI, botscan en PET-scan. Met halveringsdikte, activiteit en dosis, echte scans en de bewegende beelden uit het lab.',
  niveaus: [['havo', 'havo', 'havo'], ['vwo', 'vwo', 'vwo']],
  leerdoelen: [{ id: 'techniek' }, { id: 'rontgen' }, { id: 'halvering' }, { id: 'echo' }, { id: 'mri' }, { id: 'tracer' }, { id: 'dosis' }],
  dias: [
    { ld: 'techniek', titel: 'In het lichaam kijken', stap: true, punten: ['<b>Ioniserende straling</b>: röntgenfoto, CT-scan, botscan en PET-scan.', '<b>Geluid</b>: echografie.', '<b>Magneet en radiogolven</b>: MRI.'],
      beeld: b('zes', 'Zes technieken naast elkaar: röntgenfoto, CT, echografie, MRI, botscan en PET.') },
    { ld: 'techniek', titel: 'Welke kies je?', stap: true, tabel: { kop: ['Vraag van de arts', 'Techniek'], rijen: [['Is het bot gebroken?', 'röntgenfoto'], ['Hoe gaat het met de baby?', 'echografie'], ['Hoe zien de hersenen eruit?', 'MRI'], ['Waar is het bot extra actief?', 'botscan'], ['Waar wordt veel suiker verbruikt?', 'PET-scan']] } },
    { ld: 'techniek', bankvraag: 'mb03' },

    { ld: 'rontgen', titel: 'Een röntgenfoto is een schaduw', stap: true, punten: ['Röntgenstraling gaat door het lichaam.', 'Bot houdt <b>meer tegen</b> dan spier.', 'Achter het bot komt weinig aan: daar blijft de foto <b>wit</b>.'],
      beeld: b('rontgen', 'Een buis zendt röntgenstraling uit. Achter het bot komt minder straling op de detector.') },
    { ld: 'rontgen', titel: 'Kijk goed: wat is wit?', stap: true, punten: ['Ribben en ruggengraat: <b>wit</b>.', 'Longen: <b>donker</b>, want daar zit lucht in.', 'Het hart ligt ertussen.'],
      foto: f('rontgen', 559, 640, 'Een röntgenfoto van de borstkas. De ribben zijn licht en de longen donker.', 'Foto: Mikael Häggström, CC0') },
    { ld: 'rontgen', titel: 'De CT-scan maakt plakjes', stap: true, punten: ['De buis draait <b>om de patiënt</b>.', 'Een computer rekent een <b>doorsnede</b> uit.', 'Je ziet ook wat achter een bot zit.', 'Nadeel: een veel hogere dosis.'],
      beeld: b('ct', 'Een buis en een detector draaien om een patiënt. Zo ontstaat een doorsnede.') },
    { ld: 'rontgen', titel: 'Een plakje van de borstkas', stap: true, punten: ['Je kijkt alsof de borst is doorgesneden.', 'Bot is <b>wit</b>, lucht in de longen is <b>zwart</b>.', 'In het midden zit het hart.', 'Niets ligt over elkaar heen.'],
      foto: f('ct', 440, 300, 'Een CT-beeld: een doorsnede van de borstkas met het hart, de longen en een ruggenwervel.', 'Foto: Mikael Häggström, CC0') },
    { ld: 'rontgen', bankvraag: 'bij15' },

    { ld: 'halvering', titel: 'Halveringsdikte', stap: true, punten: ['De dikte die de <b>helft</b> doorlaat: d<sub>½</sub>.', '2 × d<sub>½</sub>: een kwart. 3 × d<sub>½</sub>: een achtste.', '<b>I = I₀ · (½)ⁿ</b> met n = d/d<sub>½</sub>'],
      beeld: b('halvering', 'Straling gaat door een rij lagen. Elke laag laat de helft door.') },
    { ld: 'halvering', titel: 'Aflezen uit de kromme', stap: true, punten: ['Zoek <b>50 %</b> op de verticale as.', 'Ga opzij naar de kromme.', 'Ga omlaag: daar staat de halveringsdikte.'],
      beeld: b('kromme', 'Een dalende kromme. Bij 50 procent lees je de halveringsdikte af.') },
    { ld: 'halvering', titel: 'Welke energie?', stap: true, punten: ['Meer energie: gaat er <b>makkelijker</b> doorheen.', 'De halveringsdikte wordt groter.', 'Maar het <b>contrast</b> wordt kleiner.'],
      beeld: b('energie', 'Bij fotonen met meer energie gaan bot en spier op elkaar lijken.') },
    { ld: 'halvering', titel: 'Zo reken je', lv: V, stap: true, tekst: 'Een laag lood van 0,40 mm laat 20 % door. Bereken de halveringsdikte.', som: [['0,20 = (½)ⁿ', '', 'I/I₀ = 0,20'], ['n = log 0,20/log 0,5 = 2,32', '', 'Of los op met je rekenmachine.'], ['d<sub>½</sub> = 0,40/2,32 = 0,17 mm', '', 'd<sub>½</sub> = d/n']] },
    { ld: 'halvering', bankvraag: 'bij6' },

    { ld: 'echo', titel: 'Echografie', stap: true, punten: ['De echokop zendt <b>ultrageluid</b> uit.', 'Op elke grens kaatst een deel terug.', 'Het geluid gaat <b>heen en terug</b>: deel door 2.', 'Gel voorkomt lucht onder de echokop.'],
      beeld: b('echo', 'Een echokop zendt pulsen uit. Op grenzen tussen weefsels kaatst een deel terug.') },
    { ld: 'echo', titel: 'Een baby van 12 weken', stap: true, punten: ['Geen <b>ioniserende straling</b>.', 'Vloeistof is <b>zwart</b>: daar kaatst niets terug.', 'Je ziet de bewegingen meteen.'],
      foto: f('echo', 640, 577, 'Een echo van een ongeboren kind van ongeveer twaalf weken.', 'Foto: Wolfgang Moroder, CC BY-SA 3.0') },
    { ld: 'echo', titel: 'Zo reken je', stap: true, tekst: 'De echo komt na 78 µs terug. Het geluid gaat 1540 m/s.', som: [['s = v · t = 1540 · 78 · 10⁻⁶ = 0,120 m', '', 'Heen én terug.'], ['diepte = 0,120/2 = 0,060 m', '', '6,0 cm']] },
    { ld: 'echo', bankvraag: 'bij7' },

    { ld: 'mri', titel: 'MRI: kernen als magneetjes', stap: true, punten: ['In je lichaam zitten veel <b>waterstofkernen</b>.', 'Een sterke magneet richt ze.', 'Een puls radiogolven <b>kantelt</b> ze.', 'Ze draaien terug en zenden een signaal uit.'],
      beeld: b('mri', 'Waterstofkernen richten zich in een magneetveld, kantelen door een puls en draaien terug.') },
    { ld: 'mri', titel: 'De hersenen', stap: true, punten: ['MRI laat <b>zacht weefsel</b> goed zien.', 'Geen ioniserende straling.', 'Geen ijzer mee: de magneet trekt heel hard.'],
      foto: f('mri', 598, 640, 'Een MRI-beeld: een doorsnede van het hoofd, van bovenaf gezien. De hersenen zijn duidelijk te zien.', 'Foto: Asnaebsa, CC BY-SA 4.0') },
    { ld: 'mri', titel: 'De goede frequentie', lv: V, stap: true, punten: ['Waterstof: <b>42,58 MHz per tesla</b>.', 'Bij 1,5 T: 42,58 · 1,5 = 63,9 MHz.', 'Het veld is niet overal even sterk.', 'Zo hoort bij elke plek een eigen frequentie.'],
      beeld: b('larmor', 'Hoe sterker het magneetveld, hoe hoger de frequentie waarop de kernen reageren.') },
    { ld: 'mri', bankvraag: 'mb16' },

    { ld: 'tracer', titel: 'Een stof die straalt', stap: true, punten: ['De patiënt krijgt een <b>tracer</b>: een beetje radioactieve stof.', 'Voor een botscan hoopt die zich op in bot.', 'Een camera vangt de <b>gammastraling</b> op.'],
      beeld: b('scinti', 'Een stof in het lichaam zendt gammastraling uit. Een camera vangt die op.') },
    { ld: 'tracer', titel: 'De botscan', stap: true, punten: ['Donker: hier is het bot <b>extra actief</b>.', 'Dat kan een breuk zijn die geneest, of een ziekte.', 'Je ziet de <b>werking</b>, niet alleen de vorm.'],
      foto: f('scinti', 295, 640, 'Een botscan van hoofd en romp. Plekken met veel activiteit zijn donker.', 'Foto: Kieran Maher, publiek domein') },
    { ld: 'tracer', titel: 'Hoe lang blijft het stralen?', stap: true, punten: ['<b>A = A₀ · (½)ⁿ</b> met n = t/t<sub>½</sub>', 'Technetium-99m: t<sub>½</sub> = 6 uur.', 'Na 24 uur: 4 halveringen.', '(½)⁴ = 6,25 % over.'],
      beeld: b('activiteit', 'Een dalende vervalkromme. Na elke 6 uur is de helft over.') },
    { ld: 'tracer', titel: 'PET: twee fotonen tegelijk', stap: true, punten: ['De tracer zendt een <b>positron</b> uit.', 'Positron en elektron verdwijnen: <b>annihilatie</b>.', 'Twee gammafotonen vliegen tegengesteld weg.', 'De bron ligt op de lijn ertussen.'],
      beeld: b('pet', 'Twee fotonen vliegen in tegengestelde richting weg en raken tegelijk de ring.') },
    { ld: 'tracer', bankvraag: 'bij11' },

    { ld: 'dosis', titel: 'Hoeveel straling is dat?', stap: true, punten: ['Dosis <b>D = E/m</b>, in gray (Gy).', 'Equivalente dosis <b>H = w · D</b>, in sievert (Sv).', 'Röntgen en gamma: w = 1. Alfa: w = 20.'],
      beeld: b('dosis', 'Staven vergelijken de dosis van verschillende onderzoeken.') },
    { ld: 'dosis', titel: 'Eén gieter water', stap: true, punten: ['Over één plant: <b>kletsnat</b>.', 'Over vier planten: elk een beetje.', 'Dezelfde energie in een <b>kleine massa</b> geeft een grote dosis.'],
      beeld: b('dosis', 'Water uit een gieter over één plant en daarna over vier planten.', 'mb-gieter') },
    { ld: 'dosis', bankvraag: 'bij14' },
  ]
});
})();
