# Fase 4 — interactieve grafieken

Datum: 24 oktober 2026. Branch: `feat/kwadratische-fase4-grafieken`.
Basis: `feat/kwadratische-fase3-toepassen`, commit `4f443bd`, Draft-PR #159.
De nieuwe Draft-PR richt zich op die fase-3-branch. Eerdere PR's blijven
ongewijzigd. Geen merge, deployment of publicatie.

## Paraboolverkenner

Vrij proberen ondersteunt één formuleveld én afzonderlijke a-, b- en c-velden.
Voorbeelden: `y = 2x² - 4x - 6`, `f(x) = (x-2)^2 + 3`, `y = x²/3 - 1`.
Komma/punt, breuken en uitgewerkte/factorvormen worden lokaal verwerkt; geen eval,
externe bibliotheken of netwerkdiensten. Ongeldige formules geven een melding en
overschrijven de laatste geldige grafiek niet. Ongeldige coëfficiënten verbergen
het plaatje totdat de invoer weer geldig is.

Maximaal zes functies zijn tegelijk zichtbaar, met eigen naam, kleur én
lijnpatroon. Elke legenda heeft Bewerk, Pas in en Verwijder. De horizontale lijn
y = k is met tekstinvoer en een toetsenbordbedienbare schuif instelbaar.
Invoer, voorspellingen en het venster blijven bij onderwerp-/tabwissels behouden.
Vrij proberen verandert geen scores.

Het SVG toont numerieke schaalverdelingen, rooster, aslabels, top, symmetrieas,
nulpunten en snijpunten met y = k. Nulpunten zijn open cirkels, snijpunten gevuld;
bij k = 0 vallen die samen. Top en symmetrieas zijn uitschakelbaar.
Automatisch inpassen houdt de berekende bijzondere punten binnen beeld, ook bij
zeer vlakke of steile parabolen. In-/uitzoomen vergrendelt de schaal. Een melding
waarschuwt voor bijzondere punten buiten het handmatig gekozen venster. Alles
inpassen herstelt het overzicht; afzonderlijk inpassen helpt sterk verschillende
functies bekijken. Bij extreme vergroting gebruikt de as een uitgelegde verschoven
schaal. Asschalen kunnen verschillen: vergelijk de invloed van a bij een vaste
schaal, zoals de interface ook vermeldt.

De leerling voorspelt eerst het aantal snijpunten. Daarna verschijnen de
puntmarkeringen, coördinaten en discriminanten. Vrij onderzoek laat ook een foute
voorspelling onthullen, met de berekende uitkomst ernaast. De uitleg onderscheidt
D₀ = b² − 4ac voor nulpunten van Dₖ = b² − 4a(c − k) voor snijpunten met y = k.
Openingsrichting, top en symmetrie worden gekoppeld aan a en de vergelijking.
Bij a = 0 blijft de bestaande rechte-lijnfunctionaliteit werken, inclusief
samenvallende horizontale lijnen met oneindig veel snijpunten.

## Grafisch oefenen

Het onderwerp Grafisch oplossen opent standaard de nieuwe oefenroute met drie
vormen op Basis/Gevorderd/Uitdaging:

- Snijpunten voorspellen: 0, 1 of 2 snijpunten, pas markeringen na goedkeuring.
- Top bepalen: beide exacte coördinaten, daarna symmetrieas en openingsrichting.
- Grafiek en vergelijking: voorspellen, een equivalente vergelijking opstellen,
  alle oplossingen exact bepalen en vergelijken met de grafische benadering.

Iedere stap heeft vier oplopende hints. De bestaande stapmotor controleert invoer,
equivalenten, fouten en hulp. Eén afgeronde opgave telt eenmaal. Alleen alles bij
de eerste poging zonder hulp is zelfstandig goed; een fout, hint of Opnieuw maakt
het goed met hulp. Alle tusseninvoer, feedback, goedgekeurde stappen en hulphistorie
blijven bij niveau-, oefenvorm-, onderwerp- en tabwissels behouden. De bestaande
route Alleen snijpunten oefenen blijft bereikbaar en wordt nog steeds getest.
De overige generators, contexten, methodekeuze en exacte antwoordcontrole zijn
behouden. Ook de bestaande grafiekoefening krijgt nu leesbare SVG-assen.

## Rekenwerk en tekenwerk

`grafiek-rekenen.js` verwerkt breuken met BigInt en berekent D exact voor de
ingevoerde rationale coëfficiënten; de grafische coördinaten blijven benaderingen.
De wortelberekening vermijdt onnodige verliesaftrekking. `grafiek-beeld.js` tekent
uitsluitend vanuit die gegevens. Parabooldelen zijn analytische kwadratische
Béziersegmenten, begrensd op het zichtbare venster; geen grof bemonsterde lijn die
een steile top kan overslaan. DOM-bediening zit apart in `grafiek-verkenner.js`;
`grafiek-taken.js` maakt de nieuwe oefenreeksen.

## Testbewijs

Reproductie staat in [TESTPLAN](../bronnen/kwadratische-vergelijkingen/TESTPLAN.md).
Ruwe uitvoer: [testresultaten](kwadratische-fase4-testresultaten.txt).
Screenshots: [mobiel en desktop](screenshots/kwadratische-fase4/LEESMIJ.md).

De nieuwe Node-suite heeft 15 tests. Daarin worden 12.000 grafieken onafhankelijk
in topvorm opgebouwd, met beide openingsrichtingen, D < 0/D = 0/D > 0 en zeer
kleine/grote coëfficiënten. Afzonderlijke BigInt-breukberekeningen toetsen D en de
wortels; alle bijzondere punten worden tegen de viewport gecontroleerd. SVG-
Béziercoördinaten worden afzonderlijk terugvertaald en aan ax² + bx + c getoetst.
Daarnaast doorloopt de suite 9.000 nieuwe opgaven (3 vormen × 3 niveaus × 1.000),
inclusief exacte equivalenten, foutieve invoer, hints, scores en dubbele controles.
Alle bestaande Node-suites en de losse bronregressies zijn opnieuw uitgevoerd.
Resultaat: 75/75 Node-tests (7 + 3 + 2 + 8 + 22 + 18 + 15), plus de drie losse
exact-/methode-/grafiekbronregressies, allemaal geslaagd.

Chromium doorloopt per breedte 90 nieuwe grafiekopgaven plus de bestaande
navigatie-, score-, exact-, tussenstap-, niveau-, methode- en contextregressies.
Breedtes: 390, 768, 1280 en 1920 px. De controles omvatten behoud, verwijderen,
maximum aantal functies, alle snijpuntaantallen, lineaire/constante gevallen,
invaliditeit, extreem vlak/steil, zoom, automatisch inpassen en voorspellen vóór
onthullen. De nieuwe grafiekreeksen draaien ook met geblokkeerde localStorage.
De bestaande DOM-massatest blijft 7.000 opgaven daadwerkelijk controleren.

Werkelijke toetsenbordacties toetsen Tab tussen coëfficiënten, Enter voor formule
of volgende stap, spatie voor knoppen en pijltjes voor k. Zichtbare focus is 3 px.
SVG title/desc, tekstalternatieven, tabellen en leesbare schaalteksten worden in
de browser gecontroleerd. Palet, tekst en assen worden numeriek op contrast
tegen wit getoetst; de functionele kleuren halen 4,5:1. Geen horizontale overloop,
consolefouten, externe verzoeken of ontbrekende bestanden binnen dit lab.

Repositorycontrole: 97 HTML-bestanden, alles in orde. Volledige ongewijzigde
site-browsertest: 81 pagina's in orde. Alleen de twee bekende waarschuwingen
buiten dit lab: practicum 567 px en Schakelingenlab 615 px bij 390 px. Deze
bestanden zijn niet gewijzigd. Alle gerichte Chromiumcontroles zijn geslaagd.
De desktopverkenner en mobiele vergelijkingsstap zijn visueel bekeken.

## Grenzen en nog te beoordelen

- Coëfficiënten maximaal |1.000.000|; niet-nul |a| minimaal 0,000001. Maximaal zes
  functies tegelijk. Decimale invoer tot zes decimalen; breuken zijn mogelijk.
  Geen algemene CAS of willekeurige functies. Grafiekcoördinaten zijn expliciet
  benaderingen; de exacte algebraïsche oefeningen houden hun exacte controle.
- Bij sterk uiteenlopende schalen kunnen functies dicht op elkaar liggen en
  puntlabels overlappen. Gebruik afzonderlijk inpassen en de tekstalternatieven.
  Handmatig zoomen mag bewust punten buiten beeld plaatsen, met waarschuwing.
- Nieuwe grafiekreeksen gebruiken een overzichtelijke topvormbank. De hogere
  niveaus voegen halve topcoördinaten, andere kromming en irrationale wortels toe;
  geen nieuwe brede bank met onbegrensde breukcoëfficiënten of grafische contexten.
- Geen slepen met punten, raaklijnenonderzoek, export, adaptieve beheersing per
  vaardigheid of opslag van onafgemaakte opgaven na herladen. Bestaande scoreopslag
  blijft werken; wisselen zonder herladen bewaart de invoer wel.
- Echte schermlezer, Safari/iPhone, volledige WCAG-audit, boekvergelijking en lesproef
  blijven menselijke acceptatiestappen. Semantische DOM- en toetsenbordcontroles
  zijn geen volledige toegankelijkheidsverklaring. De PR blijft Draft.
