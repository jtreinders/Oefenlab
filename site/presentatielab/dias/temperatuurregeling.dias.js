/* Presentatie Temperatuurregeling (biologie). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, deel) { return { lab: '../biologie/ademhaling/temperatuurregeling.html', stap: stap, alt: alt, hulp: hulp, deel: deel || (hulp ? undefined : '#proef-stadium>svg') }; };
var o = function (stap, alt, hulp, deel) { return { lab: '../biologie/ordening/index.html', stap: stap, alt: alt, hulp: hulp, deel: deel, niveau: 'vmbo' }; };
var s = function (stap, alt, hulp, deel) { return { lab: '../biologie/zintuigen/vmbo.html', stap: stap, alt: alt, hulp: hulp, deel: deel, niveau: 'vmbo' }; };
PRESENTATIELAB.add({
  id: 'temperatuurregeling', vak: 'biologie', titel: 'Temperatuurregeling', jaren: [2, 3], bank: 'temperatuurregeling', toets: 'temperatuurregeling',
  lab: ['../biologie/ademhaling/temperatuurregeling.html?tab=oefen', 'Oefen bij Temperatuurregeling'],
  omschrijving: 'Zweten en rillen, de regelkring in je hersenen, en warmbloedige en koudbloedige dieren. Met foto’s en de bewegende beelden uit het lab.',
  niveaus: [['bb','vmbo basis','vmbo-bk'],['kb','vmbo kader/gl/tl','vmbo-kgt'],['h','havo','havo']],
  leerdoelen: [{ id: 'warm' }, { id: 'koud' }, { id: 'kring' }, { id: 'dieren' }],
  dias: [
    { ld: 'warm', titel: 'Je lichaam is 37 °C', stap: true, punten: ['De <b>kern</b> blijft ongeveer 37 °C.', 'De <b>hypothalamus</b> in je hersenen regelt dat.', 'Je huid en handen mogen wel <b>kouder</b> worden.'],
      foto: { src: '../biologie/ademhaling/temperatuurregeling-beeld/thermografie-hand.webp', w: 960, h: 410, alt: 'Een hand gewoon gefotografeerd en twee warmtebeelden van een hand.', bron: 'Foto: Amfeli, Wikimedia Commons (CC BY 4.0), verkleind' } },
    { ld: 'warm', titel: 'Te warm', stap: true, punten: ['Je huidvaten worden <b>wijder</b>.', 'Meer warm bloed naar je huid: een rood hoofd', 'Je gaat <b>zweten</b>.'],
      foto: { src: '../biologie/ademhaling/temperatuurregeling-beeld/zweetdruppels.webp', w: 720, h: 526, alt: 'Zweetdruppels op de huid van een arm.', bron: 'Foto: Minghong, Wikimedia Commons (CC BY-SA 3.0), verkleind' } },
    { ld: 'warm', titel: 'Waarom koelt zweet?', stap: true, punten: ['Zweet <b>verdampt</b>.', 'Daarvoor is warmte nodig.', 'Die komt uit je <b>huid</b>.'],
      beeld: b('tr-zweten', 'Vier druppels verdampen van de huid en nemen elk een stukje warmte mee.', 'temp-nat') },
    { ld: 'warm', titel: 'Benauwd weer', stap: true, punten: ['In <b>vochtige lucht</b> verdampt zweet slecht.', 'Je koelt dan minder af.'],
      beeld: b('tr-vocht', 'Natte was droogt in droge lucht en blijft nat in vochtige lucht.', 'temp-was') },
    { ld: 'warm', bankvraag: 'tr02' },
    { ld: 'koud', titel: 'In de kou', stap: true, punten: ['Je huidvaten worden <b>nauwer</b>.', 'Er gaat minder warmte naar buiten.', '<b>Rillen</b>: je spieren maken warmte.'],
      foto: { src: '../biologie/ademhaling/temperatuurregeling-beeld/kippenvel.webp', w: 720, h: 658, alt: 'Een onderarm met kippenvel: kleine bultjes en rechtopstaande haartjes.', bron: 'Foto: Ildar Sagdejev, Wikimedia Commons (CC BY-SA 3.0), verkleind' } },
    { ld: 'koud', titel: 'Bloedvaten in de huid', stap: true, punten: ['Wijd: warmte <b>kwijt</b>', 'Nauw: warmte <b>vasthouden</b>'],
      beeld: s('hu-koud', 'Een wijd en een nauw bloedvat in de huid.', 'zi-vaten') },
    { ld: 'koud', titel: 'Kippenvel', stap: true, punten: ['Je haren gaan rechtop staan.', 'Bij een kat werkt dat: een dikke laag <b>lucht</b>', 'Bij jou helpt het bijna niet.'],
      beeld: b('tr-kou', 'De haren van een kat en van een mens gaan rechtop staan. Alleen bij de kat ontstaat een dikke laag lucht.', 'temp-vacht') },
    { ld: 'koud', titel: 'Vet en kleding', stap: true, punten: ['Vet <b>isoleert</b>.', 'Kleding houdt lucht vast.', 'Ze <b>maken</b> geen warmte.'],
      beeld: b('tr-vet-kleding', 'Thee koelt in een kop snel af en in een thermoskan langzaam.', 'temp-thermos') },
    { ld: 'koud', bankvraag: 'tr09' },
    { ld: 'kring', titel: 'De regelkring', stap: true, punten: ['1. <b>Zintuigen</b> meten de temperatuur.', '2. De <b>hypothalamus</b> vergelijkt met 37 °C.', '3. Je lichaam <b>reageert</b>.'],
      foto: { src: '../biologie/zenuwstelsel/foto/doorsnede.webp', w: 400, h: 364, alt: 'Hersenen doormidden. De hypothalamus ligt diep onder in de hersenen.', bron: 'Beeld: TogoTV © DBCLS (CC BY 4.0)' } },
    { ld: 'kring', titel: 'Net als een thermostaat', stap: true, punten: ['Te koud: de verwarming gaat <b>aan</b>.', 'Op temperatuur: de verwarming gaat <b>uit</b>.'],
      beeld: b('tr-hypothalamus', 'Een kamer koelt af. De thermostaat zet de verwarming aan tot het weer 20 graden is.', 'temp-thermostaat') },
    { ld: 'kring', titel: 'Steeds bijsturen', stap: true, punten: ['De reactie werkt de verandering <b>tegen</b>.', 'Weer 37 °C? Dan stopt de reactie.', 'Dit heet <b>terugkoppeling</b>.'],
      beeld: b('tr-terugkoppeling', 'Een fietser wordt van de streep geduwd en stuurt terug.', 'temp-fiets') },
    { ld: 'kring', titel: 'Koorts', stap: true, punten: ['De hypothalamus kiest een <b>hogere</b> waarde.', 'Je hebt het eerst koud en gaat rillen.', 'De kern wordt daarna warmer.'],
      beeld: b('tr-terugkoppeling', 'Bij koorts gaat de streefwaarde omhoog naar 39 graden. De kern volgt later.', 'temp-koorts') },
    { ld: 'kring', bankvraag: 'bij1' },
    { ld: 'dieren', titel: 'Warmbloedig of koudbloedig?', stap: true, tabel: { kop: ['', 'warmbloedig', 'koudbloedig'], rijen: [['welke dieren', 'zoogdieren en vogels', 'reptielen, amfibieën, vissen'], ['temperatuur', 'blijft gelijk', 'volgt de omgeving'], ['voedsel', 'veel nodig', 'weinig nodig']] } },
    { ld: 'dieren', titel: 'Een kat en een hagedis', stap: true, punten: ['Kat: altijd ongeveer <b>even warm</b>', 'Hagedis: warmt op in de <b>zon</b>'],
      beeld: o('gw-temp', 'Een kat en een hagedis op een koude en een warme dag.', 'or-warm') },
    { ld: 'dieren', titel: 'Slimme lijven', stap: true, punten: ['Dikke <b>wintervacht</b>: houdt lucht vast', 'Grote, dunne oren: <b>raken warmte kwijt</b>', 'Een hond <b>hijgt</b>: water verdampt van zijn tong.'],
      beeld: b('tr-kou', 'De haren van een kat gaan rechtop staan. Zo ontstaat een dikke laag lucht.', 'temp-vacht') },
    { ld: 'dieren', bankvraag: 'tr17' },
  ]
});
})();
