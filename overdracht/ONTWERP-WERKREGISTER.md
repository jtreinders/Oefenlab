# Oefenlab — ontwerpwerkregister
Bijgewerkt: 23 oktober 2026. **Bron voor afspraken, uitvoering en resterend werk.** De eerdere ontwerpstudie is via PR #85 naar main gemerged. De implementatievoorbereiding loopt afzonderlijk op `design/homepage-b-implementatie-20261023`; geen automatische merge of wijziging van bestaande labs.

Statuscodes: **Afgesproken** = ontwerpkeuze van eigenaar; **Proef** = alleen in `site/ontwerp/`; **Open** = nog uit te werken; **Te toetsen** = code aanwezig, werking niet gevalideerd; **Later onderzoeken** = geen besluit.

## A. Website en homepage — versie B als gekozen ontwerprichting

| Onderdeel | Afspraak | Stand | Volgende actie |
|---|---|---|---|
| Richting | Werk verder met homepage **B**, niet A als eindrichting | **Afgesproken; proef** | B verder uitwerken; A alleen vergelijkingsmateriaal |
| Rekenen | Eigen vak naast Wiskunde en andere vakken | **Afgesproken; proef** | Definitieve catalogusindeling ontwerpen en compatibele migratie van `site/onderdelen.js`; bestaande URL's bewaren |
| Nederlands | Op termijn eigen vak wanneer aanbod bestaat | **Open** | Geen lege tegel of fictieve modules tonen |
| Afbeeldingen | Behoud vertrouwde afbeelding per app, liggende 2:1-kaarten | **Afgesproken; proef** | Afbeeldingspaden en ontbrekende plaatjes in browser controleren |
| Lettertypen | Bricolage Grotesque voor koppen; Atkinson Hyperlegible voor tekst, bediening en instructies | **Afgesproken; proef, te toetsen** | Controleer CSS-volgorde, daadwerkelijke rendering en mobiele leesbaarheid |
| Visuele identiteit | Licht ruitjespapier, bestaande vakkleuren, herkenbare kaarten | **Afgesproken; gedeeltelijk proef** | Versie B duidelijker vormgeven zonder beeldkaarten kwijt te raken |
| Navigatie | Duidelijke vakkeuze, directe toegang tot Rekenen, Oefentoetsen, Presentaties | **Afgesproken; proef verder uitgewerkt** | Vaktegels, actieve selectie en mobiel raster browser-testen |
| Zoeken | Zoeken in de volledige actuele catalogus | **Proef; te toetsen** | Test alle 36 onderdelen, lege resultaten, toetsenbord, schermlezers |
| Filters | Filter op vak, niveau en type; filters kunnen worden gewist | **Proef; reset toegevoegd; te toetsen** | Normaliseer niveau-metadata; huidige labels zijn vrije tekst |
| Linkcompatibiliteit | Bestaande links, hashlinks en terugnavigatie behouden | **Afgesproken; open** | Test oude deep links, hashfilters en browser-terug |
| Publicatie | Eerst testen, dan gerichte goedkeuring voor productie | **Open** | CI en echte browsercontrole; geen ongecontroleerde merge |

## B. Gedeelde ontwerpstandaard voor individuele labs

| Onderdeel | Afspraak | Stand | Volgende actie |
|---|---|---|---|
| Werkvormen | **Uitleg → Oefenen → Vrij proberen** in vaste volgorde, vrij te kiezen | **Afgesproken; proefdemo** | Per lab bestaande structuur en werkvormen analyseren |
| Werkvormkleuren | Uitleg blauw, Oefenen groen, Vrij proberen amber; kleur niet als enige signaal | **Afgesproken; proefdemo** | Integreren met `site/gedeeld/oefenlab.css` zonder dubbeling |
| Kop | Labtitel, teruglink, korte zichtbare doelzin | **Afgesproken; proefdemo** | Op mobiel maximaal circa twee regels voor doelzin |
| Hulp | Uitklapbare, duidelijk benoemde knop **Hulp** | **Afgesproken; proefdemo** | Toets touchdoel, toetsenbord en schermlezer |
| Uitleg | Duidelijke blauwe uitlegkaart, begrijpelijke voorbeelden | **Afgesproken; proefdemo** | Inhoudelijke uitwerking per lab |
| Oefening | Neutrale opdrachtkaart, instructie direct bij de opdracht | **Afgesproken; proefdemo** | Voortgang, Controleer, Hint, Opnieuw, Volgende per lab |
| Feedback | Onder invoer, goed/fout/hint visueel onderscheiden met tekst en volgende stap | **Afgesproken; proefdemo** | Controleer ook bij foutieve antwoorden en lege invoer |
| Voortgang | Geen onbedoeld verlies bij wisselen tussen werkvormen | **Afgesproken; deels proef** | Demo bewaart antwoord; echte labs per stuk testen |
| Mobiel/toegankelijk | Min. 44x44px, WCAG AA, zichtbare focus, reduced motion | **Afgesproken; te toetsen** | iPhone, desktop, toetsenbord, schermlezer |
| Inhoud | Uitleg en oefeningen voldoende diepgaand voor doelgroep; vrije simulatie behouden | **Afgesproken; open per lab** | Geen algemene inhoudelijke herschrijving zonder analyse |

## C. Uitrol per lab
- **Eerste kandidaat: NaSk Startlab.** Eerst actuele GitHub-code, bronbestanden, overdracht en ontwikkelafspraken lezen; daarna concreet voorstel met afzonderlijk scope-akkoord.
- **Referenties behouden:** Straling, Stoffenlab, Formulelab, Reactielab niet automatisch aanpassen. Reflections buiten scope; Toetslab-afbeeldingen geen prioriteit.
- Per lab: analyse → voorstel → expliciet akkoord → branch/PR → tests → expliciete vrijgave. Bestaande functionaliteit behouden.

## D. Bewust nog geen besluiten
- Naam **Oefenlab** en het gebruik van het achtervoegsel **-lab** versus oefenmodule/leerpad/simulatie: **later onderzoeken**, niets hernoemen.
- Atkinson Hyperlegible **Next**: pas testen met echte fontbestanden; niet stilzwijgend vervangen.
- Eventuele nieuwe vakken of leerroutes zonder inhoud: pas toevoegen na inhoudelijke keuze.

## E. Werkvolgorde
1. Versie B afronden: volwaardige vaknavigatie, echte afbeeldingen, echte catalogus, duidelijke visuele hiërarchie.
2. Browser- en CI-controle op iPhone/desktop; fouten corrigeren; preview beschikbaar maken.
3. Ontwerpkeuze B visueel goedkeuren; dan pas productiehomepage aanpassen via afzonderlijke gecontroleerde wijziging.
4. Labnavigatie-demo toetsen; daarna één pilotlab met expliciet akkoord.
5. Register bij iedere ontwerp-PR bijwerken: **afgesproken / proef / getest / gepubliceerd / open**.

## F. Verificatiegrens
De eerdere proefcode koppelt catalogus en kaartafbeeldingen en maakt Rekenen als apart vak zichtbaar **zonder** de productiecatalogus te wijzigen. Dat is nog geen bewezen productieklare implementatie. In dit register betekent 'proef' nooit 'getest' of 'gepubliceerd'.

## G. Laatste uitvoering — homepage B
- Vaktegels dynamisch uit `VAKKEN`, met Rekenen als zelfstandige proefcategorie; geen wijziging aan de productiecatalogus.
- Afbeeldingen van apps uit `plaatje` blijven op de kaarten; ontbrekende afbeeldingen worden in de preview verborgen.
- Actieve vaktegel herkenbaar gemaakt; filter-reset toegevoegd; niveau heet voorlopig 'Niveaulabel'.
- CSS-volgorde voor versie B gecorrigeerd zodat proefopmaak voorrang heeft.
- Compact raster voor mobiele vakkeuze toegevoegd.
- **Nog niet getest:** daadwerkelijke iPhone/desktopweergave, gebroken plaatjes, alle 36 links, CI en live publicatie. Volgende stap: deze verificatie en vervolgens gecontroleerde preview.

## H. Implementatieronde — 23 oktober 2026
- Nieuwe branch vanaf actuele `main`: `design/homepage-b-implementatie-20261023`.
- Gecontroleerd: `overdracht/ONTWIKKELAFSPRAKEN.md`; geen labwijzigingen zonder afzonderlijk scope- en releaseakkoord.
- Proefpagina B: vaklinks gebruiken nu `#vak-<id>`; hashselectie werkt bij laden en bij browser-terug/vooruit. Geen productie-URL's gewijzigd.
- **Nog nodig:** browser- en toegankelijkheidstests, afbeeldingen en alle links controleren, metadata-niveaus structureren, vergelijking met bestaande homepage, releasebesluit.
- **Releasepoort:** pas na afzonderlijke expliciete goedkeuring `site/index.html` en eventuele catalogus aanpassen; geen automatische deploy.
