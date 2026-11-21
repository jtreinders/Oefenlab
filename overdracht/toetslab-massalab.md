# Toetslab · Massalab voor vmbo-TL 3–4

Fase 1 van [#646](https://github.com/jtreinders/Oefenlab/issues/646).
De bank staat onder Scheikunde als **Massa en chemisch rekenen**. Via de
resultaatweergave linkt elk leerdoel naar het Massalab. De link opent de
algemene ingang van het lab. In **Oefenen** staan de bijbehorende stappen.

## Dekking

De bank bevat 105 vaste, afzonderlijk geschreven vragen, elk met een eigen
familiesleutel. Met de leerjaarkeuze **3** zijn 77 vragen beschikbaar. De 28
extra vragen voor klas 4 vragen vaker een combinatie van rekenstappen, het
beoordelen van metingen of het vergelijken van mogelijke zouten.

| Leerdoel | TL 3 | TL 4 | R | T1 | T2 | I |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Deeltjes- en formulemassa in u | 12 | 15 | 4 | 5 | 3 | 3 |
| Massapercentage | 12 | 15 | 2 | 4 | 5 | 4 |
| Massabehoud en weging | 12 | 15 | 3 | 2 | 6 | 4 |
| Reactievergelijking als rekenbasis | 12 | 15 | 1 | 7 | 2 | 5 |
| Massaverhouding en verhoudingstabel | 12 | 15 | 3 | 4 | 5 | 3 |
| Overmaat | 11 | 15 | 1 | 4 | 7 | 3 |
| Zouten vergelijken met theorie en metingen | 6 | 15 | 1 | 4 | 5 | 5 |
| **Totaal** | **77** | **105** | **15** | **30** | **33** | **27** |

De RTTI-aantallen beschrijven de volledige TL 4-bank.

| Leerdoel | Meerkeuze | Meervoudig | Juist/onjuist | Koppel | Volgorde | Woord | Getal | Bereken | Open |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Deeltjes- en formulemassa | 5 | 1 | 0 | 1 | 1 | 0 | 5 | 0 | 2 |
| Massapercentage | 5 | 1 | 1 | 0 | 0 | 0 | 5 | 2 | 1 |
| Massabehoud | 4 | 1 | 1 | 0 | 0 | 0 | 6 | 1 | 2 |
| Reactievergelijking | 5 | 0 | 1 | 1 | 0 | 0 | 6 | 0 | 2 |
| Massaverhouding | 4 | 0 | 1 | 0 | 0 | 0 | 8 | 0 | 2 |
| Overmaat | 4 | 1 | 0 | 0 | 0 | 0 | 8 | 0 | 2 |
| Zouten vergelijken | 6 | 0 | 0 | 0 | 1 | 1 | 3 | 0 | 4 |
| **Totaal** | **33** | **4** | **4** | **2** | **2** | **1** | **41** | **3** | **15** |

## Aansluiting en overlap

- **Massalab** levert de volgorde van de leerstof, de atoommassa’s op één
  decimaal en de voorbeeldverbindingen. De actuele HTML bevat ook stappen
  voor massaverhouding, verhoudingstabel en overmaat. De oefenvraag over
  magnetiet volgt de labnaam ijzer(II,III)oxide.
- **Stoffen en deeltjes** bevat al standaardvragen over CO₂ en H₂O
  (ma2–ma3), massa en massapercentage in dezelfde bron (ma5–ma8 en ma11–ma13)
  en de basistermen bij reactievergelijkingen (kl12–kl13). De nieuwe bank
  vraagt onder meer haakjes verwerken, een atoommassa terugrekenen,
  etiketten vergelijken en een ontbrekende coëfficiënt uit een massabalans
  halen. De deel-geheelformule volgt de bestaande drie-stapsvragen.
- **Stoffen en mengsels** gebruikt massapercentage onder meer bij Popcorn
  (pc25). De nieuwe contexten gebruiken andere gegevens en redeneringen,
  zoals twee meststoffen vergelijken bij een gelijke gewenste hoeveelheid N.
- **Verbrandingen** bevat al standaardvragen over houtskool, propaan en
  knalgas (mv4–mv7 en om3–om4). De massaverhouding van magnesium en zuurstof
  uit mv3 komt terug als voorkennis bij een nieuwe grensvraag over overmaat.
  De contexten geven daarnaast omrekenen, terugrekenen, vergelijken van
  productmassa’s en redeneren over afwijkende meetwaarden.
- De overige banken zijn doorzocht op massa, massapercentage, massabehoud
  en reactieverhoudingen. Exacte vraagteksten uit bestaande banken zijn
  niet overgenomen.

## Controle

```sh
node --test bronnen/toetslab/tests/massalab.cjs bronnen/toetslab/tests/selectie.cjs
python3 bronnen/toetslab/build.py --check
python3 bronnen/toetslab/tests/build-check.py
python3 tools/controleer.py
```

- Alle 41 getalvragen en 3 stapberekeningen zijn met onafhankelijke
  rekenuitwerkingen gecontroleerd. De test controleert ook rekenkeuzes,
  kwantitatieve onderdelen van open antwoordmodellen, afleiders, deelpunten,
  komma en punt, massa-eenheden en het procentteken. Getalvragen accepteren
  invoer met de aangewezen eenheid. Bij g, kg en mg mag ook een omrekening.
  Bij gevraagde afronding geldt de bestaande absolute marge van een halve
  eenheid van de laatste decimaal, inclusief de preciezere rekenuitkomst.
- De toetsmotor is getest met 540 selecties over 10, 15 en 25 vragen, drie
  leerjaarkeuzes en de drie vraagfilters. Iedere selectie uit de hele
  bank bestrijkt de zeven leerdoelen en haalt de ingestelde rekenreserve
  van respectievelijk 2, 3 of 5 vragen. Ook de grenzen van niveau en
  leerjaar en de keuze voor één leerdoel zijn gecontroleerd.
- De oefentoets toont directe foutfeedback en een gerichte vervolgtoets
  bij meerdere vergelijkbare fouten. De toetsmodus telt deelpunten,
  zelfbeoordeling, percentage, cijfer, resultaatlinks en geschiedenis
  correct. Met alle 105 vragen goed geeft de motor 100% en een 10.
- Bron en site-uitvoer zijn bytegelijk. De sitecontrole heeft geen
  fouten gevonden en meldt het bestaande aandachtspunt rond de
  pauzeknop van Stereolab.

De bank richt zich op de oefenstappen van het Massalab. Atoomeconomie en
het afleiden van een empirische formule uit een willekeurige meetreeks
vallen buiten de bank. De controles gebruiken de Toetslab-motor in Node.
Bediening in de browser en praktijkgebruik door leerlingen zijn voor
deze bank nog niet afzonderlijk beoordeeld.
