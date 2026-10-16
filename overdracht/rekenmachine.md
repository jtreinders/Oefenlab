# Rekenmachinehelpdesk — fx-82NL+

## App, doelgroep en versie
Wiskunde en ondersteunend gebruik bij NaSk, voortgezet onderwijs, vooral vmbo-TL; bruikbaar in onder- en bovenbouw zodra leerlingen deze rekenmachine gebruiken. Geen afzonderlijk leerjaar vastgelegd. Versie 2, 14 oktober 2026. Sitebestand: `site/wiskunde/rekenmachine.html`.

## Vastgelegde keuzes
De gebruiker vroeg een helpdesk waarin leerlingen vragen stellen over de bediening, met afspeelbare antwoorden zoals elders op de site. Veelgevraagde vragen waren decimaal↔breuk en de kwadraattoets. Eerst toetsen aan de handleiding, daarna uitbreiden; ruimte voor vijftien extra onderwerpen. Expliciete modelkeuze: alles passend maken bij **82NL+**, niet terugzetten naar de oudere fx-82NL-handleiding. Gebouwd: dertig lokaal doorzoekbare onderwerpen met geanimeerde toetsstappen, voorbeelden en oefeningen; geen generatieve AI-chat. Tabs Oefenen/Vrij proberen/Uitleg, bestaande sitevormgeving behouden. Afspelen betekent knopdemonstraties, geen ingesproken audio.

## Af, tests, beperkingen en openstaand
De volledige lijst van dertig onderwerpen, Chromium-controles, regressiegevallen en beperkingen staat integraal hieronder. Dit is een onafhankelijke simulatie, geen exacte firmware-emulatie. Geen controle op fysiek toestel, Safari/iOS of echt digibord; geen volledige toegankelijkheidsaudit. Kleine klikvlakken op de foto blijven bestaan naast Grote toetsen. Menuweergave en filtering, GIDS, QR-identificatie en Engelse menu's wijken af; overige statistiek/regressie-/invoerfuncties zijn niet volledig gevalideerd.

Open bleef de eventuele startpaginakaart aanpassen en gebruik op echte apparaten controleren. Er is geen concrete extra lijst voorbij de dertig onderwerpen overeengekomen. Het aparte Windows/.exe-project uit een andere chat is niet deze website-app en wordt hier niet als nieuw werk toegevoegd.

## Bronnen en rechten
Vertrekpunt is het aangeleverde `Rekenmachine-bord(2).html`; dat volledige bestand is als build-input bewaard. De rekenmachinefoto zit daarin ingebed en blijft ongewijzigd. Fotograaf, oorspronkelijke fotobron en gebruikslicentie zijn in deze chat niet vastgesteld; niet als rechtenvrij bestempelen. Casio-naam en toestelvorm zijn geen eigen merk. Officiële plus-handleiding en specifieke pagina's staan hieronder met URL. De eerder bijgevoegde handleiding zonder plus is niet leidend. Nieuwe uitleg/knopreeksen zijn projectwerk; geen expliciete algemene open-sourcelicentie toegekend. Gedeelde lettertypen behouden hun bestaande licenties.

## Tegel
- Vak: Wiskunde.
- Onderwerp: Rekenmachinevaardigheden.
- Titel: Rekenmachinehelpdesk — fx-82NL+.
- Soort: Hulpmiddel.
- Pad: wiskunde/rekenmachine.html.
- Leerlingtekst: Vind uitleg over je Casio fx-82NL+. Bekijk de knopstappen en oefen met dertig veelgebruikte handelingen.

## Overdracht en behoud
Deze overdracht is samengesteld op 16 oktober 2026 voor repository `jtreinders/Oefenlab`. De hieronder genoemde sitebestanden zijn de complete laatste chatlevering, ongewijzigd gekopieerd. De live site en repository zijn niet als bron voor deze export gebruikt. Geen nieuwe appfuncties of reparaties zijn uitgevoerd. Alle gedeelde stijlen, lettertypen en terugknoppen moeten uit de bestaande repository blijven komen. De eigen appbronnen en oorspronkelijke overdracht zijn meegeleverd. SHA256SUMS.txt maakt controle op ongewijzigde bestanden mogelijk.

De volledige oorspronkelijke wijzigingenlijst volgt hieronder integraal en is onderdeel van deze overdracht. Oudere secties beschrijven eerdere uitbreidingen; de nieuwste sectie is leidend. De daarin beschreven tests zijn historische uitgevoerde controles, geen nieuw uitgevoerde browsercontrole tijdens het verpakken.

---

## Integrale oorspronkelijke overdracht

# Rekenmachinehelpdesk — fx-82NL+ — versie 2

## Integratie voor Claude

Vervang uitsluitend `wiskunde/rekenmachine.html` door de meegeleverde `rekenmachine.html`. Behoud dit bestaande pad. De vorige helpdeskversie wordt hiermee vervangen. Er zijn geen wijzigingen nodig aan de gedeelde bestanden.

De HTML gebruikt `../gedeeld/oefenlab.css`, de bestaande lokale lettertypen en `../terug.js`. De rekenmachinefoto, simulatie en helpdeskcode zitten in de HTML. Er is geen bouwstap of aanvullende download nodig. Los openen zonder de bestaande sitebestanden levert niet de volledige sitevormgeving op.

- **Gewijzigd:** `wiskunde/rekenmachine.html`.
- **Gewijzigd:** `WIJZIGINGEN.md`, de overdracht voor Claude.

## Modelkeuze: uitsluitend fx-82NL+

De fx-82NL+ is nu leidend voor afbeelding, titels, menuteksten, uitleg en bediening. De waarschuwing dat foto en handleiding verschillende modellen betreffen is verwijderd. Bronverwijzingen op de pagina noemen de hoofdstukken van de officiële plus-handleiding; de paginanummers uit de oude fx-82NL-PDF worden niet meer gebruikt.

De versie is een onafhankelijke simulatie, geen officiële Casio-emulator en geen volledige firmwarekopie. De onderstaande dertig helpdeskonderwerpen en extra regressiegevallen zijn gecontroleerd; daarmee is niet iedere oorspronkelijke functie of ieder grensgeval gecertificeerd.

## Aanpassingen voor de plusversie

- FORMAT gebruikt **Wiskundig**, **Decimaal**, **Enkelvoud breuk** en **Gemengde breuk**. ‘Standaard’ als menu-opschrift en ‘Onechte breuk’ uit de oudere PDF zijn voor de plusversie teruggedraaid.
- **SHIFT → FORMAT** wisselt bij de standaardinstelling tussen de wiskundige en decimale antwoordvorm. Ook wisselen vanuit een gemengde breuk werkt nu correct.
- Bij de instelling **Wiskundig ↔ Decimaal** zijn de rollen omgekeerd: FORMAT wisselt direct, SHIFT → FORMAT opent het menu. Beide routes zijn getest.
- De bestaande instellingen **Wetensch.** en **Macht** voor ×10ⁿ blijven beschikbaar. De plus-stand Wetensch. heeft bij natuurlijke invoer nu een afzonderlijk mantisse-/exponentveld. Met → verlaat je de exponent. Daardoor blijft bijvoorbeeld (4 × 10⁷) ÷ (3 × 10⁸) juist gegroepeerd.
- Wetenschappelijke getallen worden na berekening zichtbaar tussen haakjes gezet wanneer zij onderdeel van een grotere expressie zijn. De interne representatie `scin` wordt bij natuurlijke invoer als ×10 met exponent weergegeven.
- Inverse goniometrische functies worden als sin⁻¹, cos⁻¹ en tan⁻¹ weergegeven in plaats van de interne functienamen.
- Menutitels zijn zichtbaar; interne antwoordvormnamen zoals FRACTION/MIXED staan niet meer op het scherm.
- De cijfergroepering is vereenvoudigd tot het gehele deel. Decimalen worden niet meer vanaf de verkeerde kant in groepjes gesplitst.
- Verouderde release-aantekeningen zijn vervangen door actuele informatie over de simulatie. Bestaande extra rekenfuncties blijven bereikbaar.

## Dertig onderwerpen

De vijftien bestaande onderwerpen zijn aangepast aan de plusversie:

1. Decimaal → breuk, nu met SHIFT → FORMAT.
2. Breuk → decimaal, met dezelfde snelle omzetting en uitleg over FORMAT-instellingen.
3. Kwadraattoets.
4. Breuk invoeren.
5. Enkelvoud/gemengde breuk.
6. Machten.
7. Vierkantswortel.
8. Negatieve getallen en kwadrateren met haakjes.
9. Haakjes.
10. Wetenschappelijke notatie invoeren.
11. Ans.
12. DEL en verbeteren.
13. Graden instellen.
14. Decimale uitvoer instellen.
15. Instell & Gegev herstellen.

Vijftien nieuwe onderwerpen:

16. Percentage van een hoeveelheid.
17. Procentuele korting of stijging; demonstratie met korting.
18. Afronden op twee decimalen.
19. Terug naar Norm 2 bij ongewenste wetenschappelijke weergave.
20. Negatieve exponent invoeren.
21. Twee getallen in wetenschappelijke notatie delen.
22. Een berekening in teller en noemer invoeren.
23. Een wortel, breuk of macht verlaten met de cursor.
24. π invoeren.
25. Een hoek berekenen met inverse goniometrie; demonstratie met sin⁻¹.
26. Syntax FOUT/Wiskunde FOUT begrijpen; demonstratie met delen door nul en herstel.
27. Een eerdere berekening terughalen en aanpassen.
28. Derdemachtswortel.
29. Gemiddelde via Statistiek.
30. Een tabel bij f(x) = 2x + 3 maken.

Elk onderwerp heeft uitleg, een concreet voorbeeld, afspeelbare toetsbediening en een oefenopdracht. Sommige instellingenvoorbeelden beginnen met een afwijkende instelling, bijvoorbeeld radialen of Wetensch.; die beginsituatie wordt expliciet bij de start vermeld.

## Helpdesk en bediening

- Zoeken gebeurt lokaal. Er is geen AI-chat, server, account, cookie of analytics.
- Zoekwoorden ondersteunen varianten en de spelfout ‘kwardaat’. De richting ‘decimaal naar breuk’ en ‘breuk naar decimaal’ wordt apart herkend.
- Knop ‘Toon alle onderwerpen’ herstelt de volledige lijst na een zoekactie.
- De actuele stap geeft waar mogelijk ook de gekozen menufunctie aan, bijvoorbeeld ‘Bevestig Hoekeenheid’.
- De volledige knopreeks staat onder ‘Stappen op papier’.
- Afspelen, pauze, hervatten, opnieuw en volgende stap blijven aanwezig. Zelf een toets bedienen onderbreekt de demonstratie; hervatten begint dan opnieuw vanuit de bekende beginsituatie.
- Op een telefoon verschijnt tijdens het afspelen een onderbalk met staptekst, pauze/verder en volgende stap. De rekenmachine wordt in beeld gebracht.
- ‘Grote toetsen’ biedt dezelfde bediening met gelabelde touchknoppen van minstens 48 px hoog. De klikvlakken op de foto zijn nog steeds kleiner.
- Enter en spatie activeren nu correct de gefocuste rekenmachinetoets in plaats van onbedoeld EXE uit te voeren.
- Oefeningen controleren zowel resultaat als relevante handelingen, antwoordvorm of instellingen. Statistiek en tabel hebben eigen controles op de ingevoerde data en resultaten.
- Laatst gekozen onderwerp en afgeronde onderwerpen worden lokaal opgeslagen (`rekenhelp_plus_topic`, `rekenhelp_plus_done`), altijd in try/catch. Oude onderwerpkeuze wordt waar mogelijk overgenomen. Er worden geen namen of ingetypte vragen opgeslagen.

## Controle en tests

Gecontroleerd in Chromium via een lokale HTTP-server:

- Alle 30 demonstraties doorlopen: juiste numerieke uitkomsten, antwoordvormen, statistiekresultaat of tabel.
- Alle 30 oefeningen met de verwachte handeling afgerond; een lege oefening wordt voor geen van de onderwerpen goedgekeurd.
- Negatieve exponent: 3,2 × 10⁻⁴ = 0,00032.
- Deling: (4 × 10⁷) ÷ (3 × 10⁸) = 0,1333333333… met zichtbare groepering.
- FORMAT: gemengde breuk → decimaal → gemengde breuk, plus de omgekeerde toetsinstelling.
- Afronding: 1/6 wordt bij twee decimalen getoond als 0,17 terwijl de interne waarde 1/6 blijft.
- Foutherstel: 8 ÷ 0 geeft een fout; aanpassen naar 8 ÷ 2 geeft 4.
- Statistiek: gemiddelde van 6, 8 en 10 is 8.
- Tabel: x = 0, 1, 2, 3 geeft f(x) = 3, 5, 7, 9.
- Zoeken met spelfout, pauzeren/hervatten, bewaren van onderwerp en voortgang na herladen.
- Functioneren met geblokkeerde localStorage.
- Focusbediening via Enter/spatie op de rekenmachinetoetsen.
- Teruglink naar `index.html#wiskunde`.
- Weergave op 1280 en 390 px: geen horizontale overflow; visueel bekeken. Mobiele afspeelbalk en pauzeren apart getest.
- Geen JavaScript-fouten, HTTP-fouten of verzoeken naar externe domeinen tijdens de tests.

## Praktische grenzen

Niet getest op een fysiek toestel, Safari/iOS of een echt digibord. Geen volledige toegankelijkheidsaudit. De grotere alternatieve toetsen maken de kleine fotografische klikvlakken beter bruikbaar, maar vervangen geen complete audit.

Schermindeling en menu’s zijn vereenvoudigd. Het START-scherm gebruikt bijvoorbeeld een lijst in plaats van de exacte pictogramweergave. Het FORMAT-menu wordt nog niet volledig op alle mogelijke uitkomsten gefilterd. De volledige GIDS-lijst, QR-toestelidentificatie en Engelse menu’s zijn niet gelijk aan de firmware. Bestaande statistiek-, regressie-, regelinvoer- en tabelfuncties buiten de geteste voorbeelden zijn geen onderdeel van een volledige modelvalidatie.

## Bronnen voor Claude

Officiële Nederlandse plus-handleiding, geraadpleegd 14 oktober 2026:

- [Hoofdhandleiding fx-82NL+](https://support.casio.com/global/nl/calc/manual/fx-82NL%2B_nl/index.html)
- [FORMAT en snel wisselen](https://support.casio.com/global/nl/calc/manual/fx-82NL%2B_nl/changing_calculation_result_format/toggling_calc_results_standard.html)
- [Instellingen](https://support.casio.com/global/nl/calc/manual/fx-82NL%2B_nl/calculator_apps_and_menus/using_the_settings_menu.html)
- [Machten, wortels en ×10ⁿ](https://support.casio.com/global/nl/calc/manual/fx-82NL%2B_nl/basic_calculations/powers_power_roots_and_reciprocals.html)
- [Statistiek](https://support.casio.com/global/nl/calc/manual/fx-82NL%2B_nl/using_calculator_apps/statistical_calculations.html)
- [Tabellen](https://support.casio.com/global/nl/calc/manual/fx-82NL%2B_nl/using_calculator_apps/creating_a_number_table.html)
- [Foutmeldingen](https://support.casio.com/global/nl/calc/manual/fx-82NL%2B_nl/technical_information/errors.html)
- [Geschiedenis en herhalen](https://support.casio.com/global/nl/calc/manual/fx-82NL%2B_nl/basic_calculations/calculation_history.html)

## Voorstel voor de rest van de site — niet uitgevoerd

Pas eventueel alleen de kaarttekst aan naar **Rekenmachinehelpdesk — fx-82NL+**, type **Hulpmiddel**, met omschrijving: ‘Vind uitleg over je Casio fx-82NL+. Bekijk de knopstappen en oefen met dertig veelgebruikte handelingen.’ Behoud het pad `wiskunde/rekenmachine.html`. De sitebrede bestanden zijn niet gewijzigd.
