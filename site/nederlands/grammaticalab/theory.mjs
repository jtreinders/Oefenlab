import {lessonAdditions} from './theory-modules.mjs';
// Vakinhoud los van generatie en bediening, uitbreidbaar per onderwerp.
export const theory = {
  wg: {
    definition:
      "Het werkwoordelijk gezegde bestaat uit alle werkwoorden die samen de handeling of gebeurtenis in een deelzin uitdrukken. De persoonsvorm hoort erbij.",
    strategy: [
      "Zoek de persoonsvorm met de tijdproef.",
      "Zoek de andere werkwoorden in dezelfde deelzin.",
      "Selecteer alle werkwoordelijke delen, ook als er woorden tussen staan.",
    ],
    examples: [
      "De leerling leest een boek. → leest",
      "De leerling heeft een boek gelezen. → heeft gelezen",
      "Morgen wil de leerling een boek lezen. → wil lezen",
    ],
    mistakes:
      "Alleen de persoonsvorm kiezen is bij meerdere werkwoorden niet genoeg. Neem het lijdend voorwerp niet mee.",
    exceptions:
      "Bij een naamwoordelijk gezegde benoemt een naamwoordelijk deel een eigenschap of toestand: zij is docent. Dat is een andere soort gezegde. Scheidbare werkwoorden en vaste werkwoordelijke uitdrukkingen vragen extra aandacht en komen hier nog niet voor.",
    hint: "Zoek eerst de persoonsvorm en daarna de overige werkwoorden in de gevraagde deelzin.",
    steps: ["pv", "wg"],
  },
  zn: {
    definition:
      "Een zelfstandig naamwoord noemt een mens, dier, ding, plaats, gevoel of begrip. Ook een eigennaam is een zelfstandig naamwoord.",
    strategy: [
      "Zoek woorden die iemand of iets noemen.",
      "Controleer of een lidwoord, meervoud of verkleinwoord mogelijk is. Niet elke proef past bij elk woord.",
      "Selecteer alleen de zelfstandige naamwoorden, zonder de woorden die erbij horen.",
    ],
    examples: [
      "De leerling leest een boek. → leerling, boek",
      "Mijn zus voelt vreugde. → zus, vreugde",
      "Amsterdam heeft grachten. → Amsterdam, grachten",
    ],
    mistakes:
      "Het lidwoord en het bijvoeglijk naamwoord horen bij de woordgroep, maar zijn zelf geen zelfstandig naamwoord.",
    exceptions:
      "Niet elk zelfstandig naamwoord heeft een meervoud of lidwoord: denk aan melk en Amsterdam. Een werkwoord kan zelfstandig gebruikt worden: het zwemmen.",
    hint: "Welke woorden noemen personen, dingen of begrippen? Kies de woorden zelf.",
    steps: ["zn"],
  },
  lw: {
    definition:
      "De, het en een zijn lidwoorden als ze bij een zelfstandig naamwoord horen. De en het zijn bepaald; een is onbepaald.",
    strategy: [
      "Zoek de zelfstandige naamwoorden.",
      "Kijk of de, het of een erbij hoort. Er kan een bijvoeglijk naamwoord tussen staan.",
      "Selecteer alleen de lidwoorden.",
    ],
    examples: [
      "De leerling leest een boek. → De, een",
      "Het dikke boek ligt klaar. → Het",
      "Mijn zus leest de brief. → de",
    ],
    mistakes:
      "Mijn is een bezittelijk voornaamwoord, geen lidwoord. Selecteer niet de hele naamwoordgroep.",
    exceptions:
      "Het is niet altijd een lidwoord: in “Het regent” is het een voornaamwoord. Eén kan een telwoord zijn. De functie in de zin bepaalt de woordsoort.",
    hint: "Zoek de, het en een die bij een zelfstandig naamwoord horen.",
    steps: ["zn", "lw"],
  },
  bn: {
    definition:
      "Een bijvoeglijk naamwoord noemt een eigenschap of kenmerk van iets of iemand dat met een zelfstandig naamwoord wordt aangeduid.",
    strategy: [
      "Zoek de zelfstandige naamwoorden.",
      "Zoek het woord dat een eigenschap daarvan noemt.",
      "Controleer: gaat het om een eigenschap van het genoemde ding of de persoon?",
    ],
    examples: [
      "De aardige leerling leest. → aardige",
      "Zij bekijkt het dikke boek. → dikke",
      "De fiets is nieuw. → nieuw",
    ],
    mistakes:
      "Een zelfstandig naamwoord noemt het ding; een bijvoeglijk naamwoord beschrijft het. In “zij loopt snel” zegt snel iets over lopen en is het een bijwoord.",
    exceptions:
      "Een bijvoeglijk naamwoord staat niet altijd vóór een zelfstandig naamwoord: de fiets is nieuw. Stoffelijke bijvoeglijke naamwoorden, zoals houten, verbuigen anders. In dit lab staan bijvoeglijke naamwoorden vóór het zelfstandig naamwoord.",
    hint: "Zoek kenmerken van de genoemde personen of dingen.",
    steps: ["zn", "bn"],
  },
  vn: {
    definition:
      "Voornaamwoorden verwijzen naar personen of zaken, geven bezit aan of hebben bijvoorbeeld een aanwijzende of vragende functie. Bepaal het type in de zin.",
    strategy: [
      "Zoek verwijzingen naar personen of zaken: hij, zij, hem.",
      "Zoek bezit bij een zelfstandig naamwoord: mijn, jouw, zijn.",
      "Selecteer de voornaamwoorden zelf; neem het zelfstandig naamwoord niet mee.",
    ],
    examples: [
      "Hij leest een boek. → Hij (persoonlijk)",
      "Mijn zus leest. → Mijn (bezittelijk)",
      "Zij geeft hem een boek. → Zij, hem (persoonlijk)",
    ],
    mistakes:
      "Zijn is in “zijn boek” bezittelijk voornaamwoord, maar in “wij zijn thuis” een werkwoord. Het zelfstandig naamwoord na mijn hoort niet bij het antwoord.",
    exceptions:
      "Er zijn ook aanwijzende (dit), vragende (wie), betrekkelijke (die), wederkerende (zich), wederkerige (elkaar) en onbepaalde (iemand) voornaamwoorden. De generator oefent persoonlijke en bezittelijke vormen, en die/dat als zelfstandig aanwijzend voornaamwoord met één duidelijk eerder genoemd voorwerp.",
    hint: "Kijk of een woord naar een persoon verwijst of bezit aangeeft.",
    steps: ["vn"],
  },
  og: {
    definition:
      "Het onderwerp is het zinsdeel waarmee de persoonsvorm in persoon en getal overeenkomt. Het gezegde zegt wat het onderwerp doet, is of overkomt. Hier oefen je onderwerp en werkwoordelijk gezegde apart.",
    strategy: [
      "Zoek de persoonsvorm door de tijd te veranderen.",
      "Verander enkelvoud in meervoud: welke woordgroep verandert met de persoonsvorm mee?",
      "Selecteer het volledige onderwerp.",
      "Selecteer apart alle delen van het werkwoordelijk gezegde.",
    ],
    examples: [
      "De leerling leest een boek. → onderwerp: De leerling; gezegde: leest",
      "Vandaag hebben de leerlingen gewerkt. → onderwerp: de leerlingen; gezegde: hebben gewerkt",
      "Hij wil een brief schrijven. → onderwerp: Hij; gezegde: wil schrijven",
    ],
    mistakes:
      "Het onderwerp staat niet altijd vooraan. In “De leerling krijgt een boek” is de ontvanger het onderwerp. Gebruik betekenis dus niet als enige proef.",
    exceptions:
      "Een zin kan een naamwoordelijk gezegde hebben; die zinnen oefent dit lab nog niet. Een gebiedende wijs heeft vaak geen uitgedrukt onderwerp. Ontleed iedere deelzin apart.",
    hint: "Zoek wat met de persoonsvorm overeenkomt. Kies daarna de werkwoorden in het tweede selectievak.",
    steps: ["pv", "og"],
  },
  pv: {
    definition:
      "De persoonsvorm is de werkwoordsvorm die bij het onderwerp past en de tijd van de deelzin aangeeft. Elke volledige gewone deelzin heeft een eigen persoonsvorm.",
    strategy: [
      "Zet de deelzin in een andere tijd.",
      "Het werkwoord dat verandert, is de persoonsvorm.",
      "Controleer met enkelvoud en meervoud van het onderwerp.",
    ],
    examples: [
      "De leerling leest. → leest (verleden tijd: las)",
      "Zij heeft een boek gelezen. → heeft (verleden tijd: had)",
      "Omdat de bel klinkt, vertrekt hij. → bijzin: klinkt; hoofdzin: vertrekt",
    ],
    mistakes:
      "Niet ieder werkwoord is een persoonsvorm. In “heeft gelezen” is gelezen een voltooid deelwoord. Neem slechts de persoonsvorm van de gevraagde deelzin.",
    exceptions:
      "De vraagproef is vooral bruikbaar bij een gewone hoofdzin. Bij bijzinnen staat de persoonsvorm vaak achteraan. De tijdproef kan bij onregelmatige werkwoorden een andere stam opleveren.",
    hint: "Welk werkwoord verandert als je deze deelzin in een andere tijd zet?",
    steps: ["pv"],
  },
  lv: {
    definition:
      "Het lijdend voorwerp is een aanvulling bij een overgankelijk werkwoord. Het is vaak degene of datgene waarop de handeling gericht is. Niet elke zin heeft een lijdend voorwerp.",
    strategy: [
      "Zoek de persoonsvorm.",
      "Zoek het onderwerp.",
      "Zoek het werkwoordelijk gezegde.",
      "Vraag: wie of wat + gezegde + onderwerp? Controleer of het antwoord de aanvulling bij het werkwoord is.",
      "Selecteer de volledige woordgroep. Is er geen lijdend voorwerp, laat de selectie leeg.",
    ],
    examples: [
      "De leerling leest het dikke boek. → het dikke boek",
      "Mijn zus heeft een brief geschreven. → een brief",
      "De leerling lacht. → geen lijdend voorwerp",
    ],
    mistakes:
      "Verwar het lijdend voorwerp niet met het onderwerp. In “De brief verrast de leerling” is De brief het onderwerp. Een losse wie/wat-vraag zonder ontleding kan misleiden.",
    exceptions:
      "Een tijdsduur zoals “een uur” is niet automatisch een lijdend voorwerp. Bij een naamwoordelijk gezegde is er geen lijdend voorwerp. Een lijdend voorwerp begint normaal niet met een voorzetsel.",
    hint: "Zoek eerst onderwerp en gezegde. Wat wordt bekeken, gemaakt, bewaard, gezocht, gegeven, getoond of gestuurd?",
    steps: ["pv", "subject", "wg", "lv"],
  },
  mv: {
    definition:
      "Het meewerkend voorwerp noemt bij werkwoorden zoals geven, tonen en sturen de ontvanger of degene tot wie iets gericht is. Vaak kan er aan bij staan. Niet elke persoon in een zin is een meewerkend voorwerp.",
    strategy: [
      "Zoek persoonsvorm, onderwerp en werkwoordelijk gezegde.",
      "Zoek het lijdend voorwerp.",
      "Vraag: aan wie + gezegde + onderwerp + lijdend voorwerp?",
      "Controleer of het om de ontvanger gaat. Selecteer de volledige woordgroep of laat de selectie leeg.",
    ],
    examples: [
      "De leerling geeft de docent een brief. → de docent",
      "Mijn zus stuurt oma een kaart. → oma",
      "De leerling bekijkt een foto. → geen meewerkend voorwerp",
    ],
    mistakes:
      "In “De leerling krijgt een boek” is De leerling onderwerp, geen meewerkend voorwerp. Een plaatsbepaling met aan is geen meewerkend voorwerp.",
    exceptions:
      "Een aan- of voor-groep is niet vanzelf een meewerkend voorwerp. Vooral voor-constructies verschillen per betekenis en schoolmethode. Dit lab gebruikt duidelijke ontvangers zonder voorzetsel bij geven, tonen, sturen, lenen, schenken en brengen. Een plaatsgroep met in is een bepaling, geen ontvanger.",
    hint: "Wie ontvangt wat gegeven, getoond of gestuurd wordt? Er hoeft geen ontvanger in de zin te staan.",
    steps: ["pv", "subject", "wg", "lv", "mv"],
  },
};

for (const [id, addition] of Object.entries(lessonAdditions)) Object.assign(theory[id], addition);
