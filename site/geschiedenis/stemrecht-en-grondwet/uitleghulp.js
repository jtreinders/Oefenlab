/* Hulpteksten bij Uitleg van Stemrecht en grondwet (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const {tekst} = globalThis.SceneBeeld;
const beeld = 'Het beeld en de tekst laten dit al direct zien.';
export const HULP = {
  vervolg: [
    {naar: '../../maatschappijleer/wetgeving/index.html', tekst: 'Hoe een wet ontstaat', waarom: 'Daar volg je een wet van plan tot regel.'},
    {naar: '../../maatschappijleer/zetels-verdelen/index.html', tekst: 'Zetels verdelen', waarom: 'Daar reken je stemmen om naar zetels.'},
    {naar: '../../maatschappijleer/verkiezingen/index.html', tekst: 'Verkiezingen', waarom: 'Daar zie je hoe verkiezingen nu gaan.'}
  ],
  voor: {snap: tekst('sg-baan', 'Lees elke pijl als een zin. Begin bij de koning: de koning <b>benoemt</b> de ministers. Benoemen betekent: iemand een baan geven. Wie jou je baan geeft, kan die ook weer afpakken. Daarom deden de ministers wat de koning wilde.'),
    meer: tekst('', 'Was de koning dan de baas over alles? Nee. Er was wel een parlement en er was een grondwet. De Tweede Kamer stemde over wetten. Maar de leden werden niet rechtstreeks gekozen en de ministers luisterden vooral naar de koning.')},
  onrust: {meer: tekst('', 'De koning koos niet alleen uit overtuiging. Hij wilde voorkomen dat hij zijn troon zou verliezen. In Frankrijk moest de koning in februari 1848 vluchten. In Nederland verliep de verandering vreedzaam.')},
  thorbecke: {geen: beeld},
  verantwoordelijk: {snap: tekst('sg-elftal', 'Denk aan een club. Eerst beslist de voorzitter alles. Dan komt er een nieuwe regel: de trainer moet de leden uitleggen wat hij doet. De leden kunnen hem nu tegenhouden. De voorzitter is de koning, de trainer is een minister en de leden zijn het parlement.')},
  onschendbaar: {snap: tekst('sg-rede', 'De koning leest op Prinsjesdag de troonrede voor. Ben je het niet eens met de inhoud, dan spreekt de Kamer de ministers aan. Zij hebben de tekst gemaakt en zijn er verantwoordelijk voor.')},
  kamer: {snap: tekst('sg-amendement', '<b>Amendement</b>: een minister stelt voor dat scholen om 8 uur beginnen. De Kamer verandert dat in 9 uur. <b>Enquête</b>: er is iets ernstig misgegaan. De Kamer verhoort mensen om uit te zoeken hoe dat kwam. Het eerste gaat over een wet, het tweede over een onderzoek.')},
  eerste: {snap: tekst('sg-klassenraad', 'Leerlingen kiezen een leerlingenraad. Die raad kiest daarna wie er in het schoolbestuur komt. De leerlingen kiezen het bestuur dus niet zelf. Er zit een stap tussen.')},
  vrijheden: {meer: tekst('', 'Sommige vrijheden waren er al vóór 1848, zoals vrijheid van drukpers en godsdienst. In 1848 zijn die vrijheden uitgebreid. Vrijheid van vereniging en vergadering was nieuw.')},
  census: {snap: tekst('sg-uitje', 'Een klas kiest een uitje. Alleen wie 10 euro betaalt, mag stemmen. Eén leerling kan dat betalen. Die kiest dus voor de hele klas. Zo werkte het ook met de census: alleen wie genoeg betaalde, telde mee.'),
    meer: tekst('', 'De makers van de regel dachten dat mensen met bezit beter konden beslissen. In een dorp was de census lager dan in een grote stad. Daar woonden minder rijke mensen.'),
    voorkennis: [{naar: '../industriele-revolutie/index.html', tekst: 'Industriële revolutie', waarom: 'Daar zie je hoe arbeiders toen leefden.'}]},
  elf: {snap: tekst('sg-elf', 'Pas op: 11 van de 100 <b>mannen</b> is iets anders dan 11 van de 100 <b>volwassenen</b>. Ongeveer de helft van de volwassenen is vrouw. Neem 100 volwassenen: 50 mannen en 50 vrouwen. Van de 50 mannen mogen er ongeveer 5 stemmen. Van de 50 vrouwen niemand. Samen is dat 5 van de 100.')},
  bureau: {geen: beeld},
  rubber: {snap: tekst('sg-rubber', 'Stel dat een club alleen ‘geschikte’ leden toelaat. Wat is geschikt? Dat kan iedereen anders uitleggen. Je kunt de regel oprekken, zodat er meer mensen bij mogen. Caoutchouc is een oud woord voor rubber.')},
  strijd: {meer: tekst('', 'Rode Dinsdag was op Prinsjesdag, in 1911 en in 1912. Dan kwamen de politici in Den Haag bij elkaar. Rood is de kleur van de socialisten. De partij van de arbeiders heette SDAP. Troelstra was de leider.')},
  groepen: {meer: tekst('', 'De groepen werkten niet altijd samen. Veel protestanten en katholieken waren tegen vrouwenkiesrecht. Sommige socialisten vonden stemrecht voor arbeiders eerst belangrijker. Later kreeg elke groep eigen scholen, kranten en verenigingen.')},
  vrouwen: {meer: tekst('', 'In de wet stond in 1883 niet dat alleen mannen mochten stemmen. Iedereen vond dat vanzelfsprekend. Aletta Jacobs voldeed aan de eisen over leeftijd en belasting. Zij ging naar de hoogste rechter en verloor. In 1887 kwam het woord ‘mannelijke’ erbij in de grondwet.')},
  y1917: {snap: tekst('sg-groeneweg', 'Het verschil tussen kiezen en gekozen worden zie je bij Suze Groeneweg. In 1918 wordt zij het eerste vrouwelijke Kamerlid. Zelf mag zij bij die verkiezing niet stemmen.')},
  evenredig: {snap: tekst('sg-taart', 'Tien kinderen kiezen een taart. Zes willen appel en vier willen kers. Krijgt de winnaar alles, dan tellen vier stemmen niet mee. Verdeel je naar het aantal stemmen, dan zijn er zes stukken appel en vier stukken kers.')},
  stelsels: {snap: tekst('sg-wijken', 'Neem een klein land met vijf districten. A heeft tien stemmen. Zijn die gelijk verdeeld, dan heeft A overal 2 van de 5 stemmen. Dat is te weinig: 0 zetels. Wonen de kiezers bij elkaar, dan wint A twee districten. Het aantal stemmen is gelijk, de uitslag niet.')},
  y1919: {snap: tekst('sg-actief', '<b>Actief</b> kiesrecht: jij dóét iets, je stemt. <b>Passief</b> kiesrecht: jij wórdt gekozen, anderen stemmen op jou. Vrouwen kregen eerst passief kiesrecht (1917) en daarna actief kiesrecht (1919).')},
  nu: {geen: beeld},
  klassiek: {snap: tekst('sg-dagboek', 'Van je dagboek moeten je ouders afblijven. Voor je eten moeten zij juist zorgen. Bij een klassiek grondrecht blijft de overheid op afstand. Bij een sociaal grondrecht moet de overheid iets doen.')},
  sociaal: {meer: tekst('', 'Vrijheid van onderwijs en recht op onderwijs lijken op elkaar. Bij de <b>vrijheid</b> mag je zelf een school stichten: de overheid houdt afstand. Bij het <b>recht</b> moet de overheid zorgen dat er genoeg goede scholen zijn.')},
  artikel1: {snap: tekst('sg-gelijk', 'Let op de woorden ‘in gelijke gevallen’. Een kind van 10 mag geen auto rijden en een volwassene met rijbewijs wel. Dat is geen gelijk geval, dus dat mag. Wordt iemand niet aangenomen vanwege een geloof of huidskleur? Dat is discriminatie.')},
  botsen: {meer: tekst('', 'Geen enkel klassiek grondrecht staat altijd bovenaan. De grondwet zegt ook dat een wet grenzen kan stellen aan een recht. Zo mag je demonstreren, maar kan een burgemeester regels geven over tijd en plaats.')},
  drie: {snap: tekst('sg-fiets', 'Neem de regel over bellen op de fiets. De regering en de Kamers <b>maken</b> de regel. Een agent <b>voert hem uit</b> en geeft een boete. Vind je de boete onterecht, dan <b>oordeelt</b> de rechter.'),
    meer: tekst('', 'De scheiding is niet helemaal strak. De regering hoort bij twee machten: zij maakt wetten samen met het parlement en zij voert wetten uit. Alleen de rechters staan helemaal apart. De Franse denker Montesquieu schreef in 1748 over dit idee.')},
  waarom: {snap: tekst('sg-scheids', 'Een voetbalwedstrijd heeft een scheidsrechter die bij geen van beide teams hoort. Stel dat een speler zelf fluit en ook de regels mag veranderen. Dan is de wedstrijd niet eerlijk meer.')},
  rechtsstaat: {geen: 'Het beeld laat een heel voorbeeld in drie stappen zien.'},
  samen: {geen: beeld}
};
