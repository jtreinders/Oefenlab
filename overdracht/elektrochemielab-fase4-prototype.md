# Elektrochemielab – fase 4 (prototype)

## Status
Eerste zelfstandig HTML-prototype in `bronnen/elektrochemielab/daniellcel-prototype.html`. Het importeert `./redoxkern.mjs` uit de fase-3-branch, die als basis is gebruikt. Deze nieuwe branch mag **niet** onafhankelijk van PR #194 worden gemerged. Ontwerp-PR #193 staat eveneens nog open.

## Voorlopige functionaliteit
- Schematische SVG-Daniellcel met Zn/Cu-halfcellen, zoutbrug, uitwendige draad, voltmeter en tekstueel alternatief.
- Draad en zoutbrug apart schakelen; alleen bij beide aangesloten wordt een gesloten stroomkring getoond.
- Standaardbronspanning uit de inhoudelijke kern: 1,10 V.
- Negen uitlegstappen; zeven meerkeuze-oefenvragen met hints en correctieve feedback; tab Vrij proberen.
- Basisbediening voor animatie, pauze en herstellen; responsieve lay-out.

## Kritieke beperkingen vóór leerlingvrijgave
1. Dit is **geen publicatieklaar lab**. Geen `site/`-bestanden, startpagina of referentielabs gewijzigd.
2. De illustratie en animatie dienen chemisch en visueel afzonderlijk gecontroleerd te worden, specifiek de baan van de elektronen over het getekende draadsegment en de richting van ionentransport. Een schuivend bolletje mag niet buiten de echte draad worden getekend. De huidige prototypeanimatie is illustratief en nog onvoldoende nauwkeurig.
3. Testen zijn nog niet daadwerkelijk uitgevoerd: voer `node --test bronnen/elektrochemielab/redoxkern.test.mjs` uit; test prototype via een lokale HTTP-server, omdat ES-modules onder file:// kunnen blokkeren. Test ook Safari op iPhone, toetsenbord en reduced motion.
4. De zeven oefeningen zijn diagnostische voorbeelden, geen volledige adaptieve vwo6-vragenbank. Beheersingsgrens en behoud van voortgang tussen sessies zijn nog niet vastgesteld.
5. Behoud de formuleweergave en vaknotatie bij definitieve versie; bronspanningen gelden alleen bij standaardomstandigheden, niet als gemeten echte spanning.
6. Dit prototype heeft ingebedde CSS. Het is nog niet aangesloten op de gedeelde site-CSS/lettertypen en gebruikt nog geen site-teruglink; dit moet pas gebeuren bij verplaatsing naar `site/`.

## Volgorde
Eerst tests fase 3 uitvoeren en bronreview → ontwerp-PR #193 afhandelen → fase 3 toetsen en accepteren → prototype visueel en didactisch inspecteren → verbeteren → eventueel integreren in nieuw sitepad via aparte PR en testcyclus.
