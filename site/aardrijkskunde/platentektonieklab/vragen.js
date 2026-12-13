const grenzen = [
  ['Welke richting hoort bij een divergente grens?', 'Uit elkaar', 'Naar elkaar toe', 'Langs elkaar', 'De grens wordt breder doordat de platen uit elkaar gaan.', 'Denk aan de Mid-Atlantische Rug.'],
  ['Welke beweging past bij San Andreas?', 'Langs elkaar', 'Uit elkaar', 'Naar elkaar toe', 'San Andreas is een transforme grens.', 'Volg daar een lijn die de breuk dwars kruist.'],
  ['Welke korst is gemiddeld dunner?', 'Oceanische korst', 'Continentale korst', 'Beide zijn even dik', 'Oceanische korst is vaak ongeveer 7 km dik, continentale gemiddeld rond 35 km.', 'Vergelijk een oceaanbodem met het midden van een continent.'],
  ['Wat gebeurt er met nieuwe korst bij een mid-oceanische rug?', 'Ze schuift naar twee kanten weg', 'Ze verdwijnt meteen in een trog', 'Ze blijft altijd op de rug', 'Nieuwe korst ontstaat op de rug en beweegt daarna met de platen mee.', 'De rug ligt midden op een divergente grens.'],
  ['Welke grens past bij de Himalaya?', 'Convergent', 'Transform', 'Divergent', 'De Indiase plaat beweegt naar Eurazië toe.', 'De korst wordt daar samengedrukt.'],
  ['Waar ligt in dit model de jongste oceaankorst?', 'Bij de rug', 'In de diepzeetrog', 'Het verst van de rug', 'Platen voeren de oudere korst weg van de plek waar nieuwe korst ontstaat.', 'Volg de platen vanaf de plek waar magma stolt.'],
];
const processen = [
  ['Welke plaat duikt in het Andesmodel onder?', 'De oceanische Nazcaplaat', 'De continentale Zuid-Amerikaanse plaat', 'Geen van beide', 'De oceanische plaat zakt de mantel in onder de continentale plaat.', 'Zoek de korst links van de trog.'],
  ['Wat helpt magma vormen boven een dalende plaat?', 'Water dat uit de plaat vrijkomt', 'Een hogere waterstand in de oceaan', 'Het afkoelen van de mantel erboven', 'Water uit de dalende plaat maakt smelten in de mantel erboven gemakkelijker.', 'Bekijk welke stof in het gesteente vrijkomt.'],
  ['Wat ontstaat bij een botsing van twee continentale platen?', 'Een dikkere, geplooide korst', 'Een mid-oceanische rug', 'Een oceaan tussen de platen', 'Samendrukken en overschuiven verdikken de continentale korst.', 'Denk aan India en Eurazië.'],
  ['Waarom kunnen bevingen dieper liggen verder van een trog?', 'De dalende plaat ligt daar dieper', 'De zee boven de trog loopt leeg', 'Seismische golven draaien daar om', 'De bron kan op grotere diepte langs de dalende plaat ontstaan.', 'Volg de duikrichting vanaf de trog.'],
  ['Welke vorm op de zeebodem hoort bij een duikende oceaanplaat?', 'Een diepzeetrog', 'Een rug midden op de oceaan', 'Een keten van meanders', 'De zeebodem buigt omlaag bij de subductiezone.', 'Kijk hoe de zeebodem verandert waar de plaat naar beneden buigt.'],
  ['Waarom kan San Andreas aardbevingen geven?', 'Stukken breuk kunnen vastzitten en plots loskomen', 'De platen vormen daar steeds nieuwe korst', 'Water uit de breuk stolt tot basalt', 'De aanhoudende plaatbeweging bouwt spanning op in vastzittend gesteente.', 'Een beweging van centimeters per jaar kan spanning langzaam opbouwen.'],
];
const golven = [
  ['Waar begint de beving in het gesteente?', 'Het hypocentrum', 'Het epicentrum', 'Het meetstation', 'Het hypocentrum is de bron in de aarde.', 'Zoek het punt diep in de doorsnede.'],
  ['Waar ligt het epicentrum?', 'Aan het oppervlak recht boven de bron', 'Op de plek waar de P- en S-golf even snel gaan', 'Op de diepste plek van de breuk', 'Het epicentrum is de verticale projectie van het hypocentrum op het oppervlak.', 'Volg de verticale stippellijn.'],
  ['Welke golf bereikt een station het eerst?', 'De P-golf', 'De S-golf', 'Ze komen tegelijk aan', 'De P-golf heeft de grootste snelheid in dit gesteente.', 'Vergelijk 6 km/s en 3,5 km/s.'],
  ['Welke beweging wekt in het tsunamimodel een golf op?', 'Een snelle verticale verplaatsing van de bodem', 'Een zuiver horizontale verplaatsing van de bodem', 'Alleen een P-golf op diepte', 'Een verticale bodemverplaatsing tilt de waterkolom op.', 'Welke beweging verandert de hoogte van de waterkolom?'],
  ['Wat doet een tsunami boven het ondiepe plat in dit model?', 'De golf vertraagt en wordt hoger', 'De golf versnelt en wordt hoger', 'De snelheid en hoogte blijven gelijk', 'De ondiepwatergolf loopt langzamer en de golfhoogte neemt toe in de vereenvoudigde hoogtewet.', 'Vergelijk snelheid en golfhoogte in de twee zones.'],
  ['Wat gebeurt met het verschil tussen P- en S-aankomst verder van de bron?', 'Het verschil groeit', 'Het verschil krimpt', 'Het verschil blijft gelijk', 'De snellere P-golf loopt verder uit op de S-golf.', 'Beide golven leggen meer kilometers af door hetzelfde gesteente.'],
];

function rekenen() {
  const v = 2 + Math.floor(Math.random()*4);
  const t = 2 + Math.floor(Math.random()*3);
  const d = 30 + 6 * v;
  const total = 10 * (v + 1) * t;
  const format = (n, unit) => n.toLocaleString('nl-NL',{maximumFractionDigits:2}) + ' ' + unit;
  return [
    [`Twee platen naderen met ${v} en 1 cm/jaar. Hoeveel nadering is er na ${t} miljoen jaar?`,format(total,'km'),format(total/10,'km'),format(10*v*t,'km'),'Tel de twee snelheden op. Elke cm/jaar is 10 km per miljoen jaar.','Zet jaren en centimeters om naar miljoenen jaren en kilometers.'],
    [`Een P-golf legt ${d} km af met 6 km/s. Wanneer komt de golf aan?`,format(d/6,'s'),format(d,'s'),format(d*6,'s'),'De reistijd is afstand gedeeld door snelheid.','Reken met afstand in km en snelheid in km per seconde.'],
    ['De platen bewegen net zo snel als eerst, maar schuiner. Wat gebeurt met de nadering?', 'Die neemt af', 'Die neemt toe', 'Die blijft gelijk', 'Een groter deel van de beweging loopt langs de grens.', 'Splits de snelheid in een deel langs de grens en een deel loodrecht erop.'],
    ['In zee is de waterdiepte vier keer zo groot. Hoe verandert de snelheid van een lange golf?', 'Twee keer zo groot', 'Vier keer zo groot', 'De helft', 'De snelheid is evenredig met de wortel uit de diepte.', 'Gebruik c = √(g × diepte).'],
    ['Welke uitkomst kun je met het tsunamimodel vergelijken?', 'De reistijd tot het meetpunt bij twee verschillende dieptes', 'Hoeveel straten in Japan overstromen', 'Op welke datum een aardbeving optreedt', 'Het model berekent reistijd in water met twee vaste dieptes. Over land rekent het niet.', 'De horizontale schaal stopt bij het meetpunt.'],
    ['Wat kan één station uit het P–S-tijdsverschil afleiden in gelijk gesteente?', 'Een afstand tot de bron', 'Een unieke bronrichting', 'De exacte diepte en plek van de bron', 'Een afstand zegt nog niet in welke richting de bron ligt.', 'Denk aan alle punten op gelijke afstand van het station.'],
  ];
}
export const levels = [
  { title:'Basis · Grens en korst',desc:'Herken de beweging en het type korst.',questions:()=>grenzen },
  { title:'Toepassen · Trog, rug en gebergte',desc:'Verklaar de vormen op en onder het aardoppervlak.',questions:()=>processen },
  { title:'Toepassen · Van bron tot golf',desc:'Volg aardbevingsgolven en een tsunami.',questions:()=>golven },
  { title:'Verdieping · Rekenen en beoordelen',desc:'Reken aan verplaatsing en reistijd. Beoordeel wat het model voorspelt.',questions:rekenen },
];
