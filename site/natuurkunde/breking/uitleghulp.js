/* Hulpteksten bij Uitleg van Breking (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    { naar: '../lenzenlab/index.html', tekst: 'Lenzen', waarom: 'Daar gebruik je breking om een beeld te maken.' },
    { naar: '../kleur-en-spectrum/index.html', tekst: 'Kleur en spectrum', waarom: 'Daar ga je verder met de kleuren uit het prisma.' }
  ],
  'breken': { voorkennis: [{ naar: '../licht-en-schaduw/index.html', tekst: 'Licht en schaduw', waarom: 'Daar zie je dat licht rechtdoor gaat zolang er niets in de weg staat.' }], snap: `<p>Zet een potlood schuin in een glas water. Het lijkt geknikt. Het potlood is nog recht. Het licht dat ervan af komt, is geknikt. Kijk naar het punt waar het licht van water naar lucht gaat. Daar verandert de richting.</p>${beeld('br-karretje')}`,
    meer: '<p>Hoe schuiner het licht invalt, hoe meer er terugkaatst. Daarom zie je bij een lage zon een felle streep op het water. Kijk je recht naar beneden, dan zie je de bodem beter.</p>' },
  'normaal': { voorkennis: [{ naar: '../../wiskunde/geodriehoek.html', tekst: 'Geodriehoek', waarom: 'Daar oefen je hoeken meten.' }], snap: '<p>Leg in gedachten je geodriehoek met de nul op de normaal. Tel dan naar de straal toe.</p><p>Staat er in een opgave een hoek met het oppervlak? Trek die van 90° af. Is de hoek met het oppervlak 30°, dan is i = 60°.</p>',
    meer: '<p>Is het oppervlak krom, zoals bij een lens? Dan teken je de normaal loodrecht op het stukje waar de straal aankomt. Bij een cirkel gaat de normaal door het middelpunt.</p>' },
  'langzamer': { snap: `<p>Denk aan een karretje dat schuin van een glad pad het gras in rijdt. Het wiel dat eerst in het gras komt, gaat langzamer. Het andere wiel rijdt nog snel door. Het karretje draait.</p>${beeld('br-karretje')}`,
    meer: '<p>De kleur van het licht verandert niet in glas. De frequentie blijft gelijk. De snelheid en de golflengte worden wel kleiner. In dezelfde tijd passeren evenveel golftoppen, maar in glas liggen ze dichter bij elkaar.</p>' },
  'eruit': { snap: `<p>Draai de film om: het karretje komt uit het gras op het gladde pad. Het wiel dat er het eerst uit is, gaat sneller. Het karretje draait de andere kant op.</p>${beeld('br-terug')}`,
    meer: '<p>Licht volgt heen en terug dezelfde weg. Keer je de straal om, dan zijn i en r verwisseld. Handig bij het tekenen: je kunt een constructie altijd achteraf controleren.</p>' },
  'plaat': { snap: `<p>Het karretje rijdt nu door een strook gras. Bij het ingaan draait het de ene kant op, bij het uitgaan net zo ver terug. Daarna rijdt het in de oude richting verder.</p>${beeld('br-strook')}`,
    meer: '<p>Zijn de twee kanten niet evenwijdig, dan komt de straal er wel in een andere richting uit. Dat gebeurt in een prisma en in een lens.</p>' },
  'water': { snap: `<p>Je hersenen denken dat licht altijd rechtdoor gaat. Ze kijken langs de laatste rechte lijn terug. Daar zetten ze de vis neer. Daarom lijkt de vis dichter bij het wateroppervlak te zwemmen dan hij echt doet.</p>${beeld('br-reiger')}`,
    meer: '<p>Kijk je recht van boven, dan lijkt water ongeveer driekwart zo diep als het is. Een zwembad van 2 meter lijkt dan 1,5 meter diep. Kijk je schuiner, dan lijkt het nog ondieper.</p>' },
  'index': { snap: '<p>Zie n als een rem. Lucht remt niet: n = 1. Water remt een beetje: n = 1,33. Diamant remt sterk: n = 2,42. Hoe harder de rem, hoe meer de straal knikt.</p>',
    meer: '<p>De snelheid in een stof is v = c/n. In water is dat 3,00·10⁸/1,33 = 2,26·10⁸ m/s. Voor twee stoffen samen geldt n₁·sin i = n₂·sin r.</p>' },
  'rekenen': { voorkennis: [{ naar: '../../wiskunde/goniometrielab.html', tekst: 'Sinus, cosinus, tangens', waarom: 'Daar oefen je rekenen met de sinus.' }], snap: '<p>Werk in drie stappen. Schrijf op: van welke stof naar welke stof? Voorspel: wordt de hoek kleiner of groter? Reken dan pas.</p><p>Komt er iets anders uit dan je voorspelling? Dan heb je n aan de verkeerde kant gezet.</p>',
    meer: '<p>Je kunt n ook meten. Zet sin i uit tegen sin r. De punten liggen op een rechte lijn door de oorsprong. De steilheid is n.</p>' },
  'grens': { snap: `<p>Het karretje komt nu heel schuin uit het gras. Het wiel dat eruit is, gaat zo snel dat het karretje helemaal terugdraait. Het komt het gras niet uit.</p>${beeld('br-grens')}`,
    meer: '<p>Totale terugkaatsing kan alleen van een langzame naar een snelle stof. Van lucht naar glas komt er altijd licht in het glas. De invalshoek moet bovendien groter zijn dan de grenshoek. Meet beide hoeken vanaf de loodlijn op het grensvlak.</p>' },
  'grensreken': { snap: '<p>De grootste hoek die een straal in de lucht kan hebben, is 90°. Dan ligt hij plat. Vul dat in bij sin r = n · sin i. Er staat dan 1 = n · sin g.</p>',
    meer: '<p>Krijg je bij sin r = n · sin i een getal groter dan 1? Dan geeft je rekenmachine een fout. Dat is geen vergissing: er is geen gebroken straal. Alles kaatst terug.</p>' },
  'vezel': { snap: `<p>Rol een bal schuin door een smalle gang. Hij stuitert van muur naar muur en komt vanzelf aan het eind. Licht in een glasvezel doet dat ook.</p>${beeld('br-gang')}`,
    meer: '<p>Een echte glasvezel heeft een kern en een mantel van twee soorten glas. De mantel heeft een iets kleinere n. Vuil of een andere vezel tegen de buitenkant stoort het licht dan niet.</p>' },
  'prisma': { snap: `<p>Denk aan lopers van zes teams op een glad pad. In het gras remt elk team een beetje anders af. Rood remt het minst, violet het meest. Dus draait elk team een andere kant op.</p>${beeld('br-kleur')}`,
    meer: '<p>Een regenboog ontstaat zo in regendruppels. Het licht breekt als het de druppel in gaat, kaatst achterin terug en breekt weer als het eruit komt. Je ziet rood onder een hoek van ongeveer 42° en violet onder ongeveer 40°.</p>' }
};
