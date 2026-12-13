# Kwaliteitsronde K0 · ontwikkeling 11–12 december 2026

**Hoofdoorzaak.** Chromium en WebKit weigeren op jtreinders.nl gepubliceerde ES-modules met extensie .mjs. De server levert de bestanden met HTTP 200 en het type `application/octet-stream` of `text/plain`. Vanaf de juiste bronbytes komen de browsers daardoor niet toe aan de code die menu’s, werkbladen, oefeningen, grafieken en simulaties aanmaakt. De gedeelde oorzaak is aangetoond voor 22 routes uit de integratie. Het herstel omvat die routes en drie tijdens K0 gemergde ingangen met dezelfde browserafhankelijkheid. [Technische diagnose](technische-fouten.md) · [Screenshots](screenshots/README.md)

**Afbakening.** Neem de 24 catalogusingangen van #1343 samen met de biologie- en scheikundeverdiepingen, aansluitende ontwikkel- en herstel-PR’s, gelijktijdige uitbreidingen aan gepubliceerde apps en de verborgen Speelhal mee. De 11–12-decemberselectie gebruikt de GitHub-tijdstempels in UTC zoals opgenomen in de PR-inventaris. Vlak ervoor gemaakte maar op 11 december geleverde natuurkunde-ingangen zijn meegenomen als randgevallen. De scope bevat ook beoogde routes die pas tijdens K0 gemerged zijn of nog op een ontwikkelbranch staan. [Plan #1290](https://github.com/jtreinders/Oefenlab/issues/1290) · [Integratie #1343](https://github.com/jtreinders/Oefenlab/pull/1343) · [PR-inventaris](pr-inventaris.csv)

| Bestand | Gebruik |
| --- | --- |
| [applicaties.csv](applicaties.csv) | Leerlingroutes, oorspronkelijke opdracht, bron, publicatiebestanden, PR’s, acht beoordelingsvelden en advies per route. |
| [modules.csv](modules.csv) | Afzonderlijke gevonden onderdelen, selectieproeven, werkvormen, regeling, animatie, meetbeeld en voorlopige status. |
| [keuzemenujs.csv](keuzemenujs.csv) | Aangetroffen opties, DOM-aantallen in beide browsers en bronplaatsen voor het vullen. |
| [browserbevindingen.csv](browserbevindingen.csv) | Werkelijke navigaties, console, HTTP-fouten, netwerk, werkvormen, opslag en teruglinks. |
| [publicatievergelijking.csv](publicatievergelijking.csv) | HTTP-status, MIME, caching en opgehaalde bodyhash per URL en profiel. |
| [bronvergelijking.csv](bronvergelijking.csv) · [instapmodules-ontwikkelkop.csv](instapmodules-ontwikkelkop.csv) | Herleidbaarheid tot de ontwikkelmerges en rechtstreekse hashvergelijking met 25 oorspronkelijke PR-koppen. |
| [inhoudsvergelijking.md](inhoudsvergelijking.md) | Klassen A–F voor bereikbaarheid en ontbreken van inhoud, met concrete gevallen. |
| [beeldinventaris.csv](beeldinventaris.csv) · [stijl-afwijkingen.md](stijl-afwijkingen.md) | Eerste visuele inventaris en stand van de Oefenlab-afspraken, inclusief de zichtbare toevoeging ‘lab’. |
| [werkplan.md](werkplan.md) | Vervolgwerk en controles per kwaliteitsronde, met verwijzingen naar de bestaande PR’s en issues. |

## Testmethode en scores

De fileserver voor oorspronkelijke main gebruikt een geschikt JavaScript-MIME-type. De reparatieserver gebruikt het gemeten productieprofiel om de afhankelijkheid van de bestandsextensie te testen. De browsermetingen gebruiken Chromium 156.0.8078.79 en WebKit 27.2 op 1280 en 390 px. Profielen bevatten schone bezoeken en herladen in dezelfde context na handelingen. Waar dit een opslagsleutel aanmaakt, staat de sleutel in de browserstaat. Een lege kolom of ‘niet beoordeeld’ markeert ontbrekend bewijs. De suite gebruikt echte browsers en combineert browserbediening met DOM-gestuurde interacties voor grote optielijsten.

Technische score 0 betekent een aangetoonde blokkade van de live leerlingroute. Technische score 3 betekent dat de route in ten minste één profiel opent met zichtbare leerlinginhoud en zonder vastgelegde fouten bij die proef. Interactiescore 3 betekent dat minstens een proefregeling aantoonbaar reageert. Scores 4 en 5 vragen bredere integrale verificatie en zijn hier niet toegekend. Andere criteria staan op ‘niet beoordeeld’ als de operationele steekproef onvoldoende is voor een cijfer. De visuele inventaris en het concrete advies staan ook bij die routes. Volledige docentvalidatie, uitputtende opgavencontroles en de mobiele schermlezertest blijven open.

## Advies over tijdelijke zichtbaarheid

Als de live nameting na het herstel nog dezelfde blokkade laat zien, verberg dan tijdelijk alleen de B-routes met bevestigde uitval. Het gaat om Autotechniek, Bouwtechniek, Duurzame energie, Elektrische voertuigen, Elektriciteitsnet, Fietstechniek, Gebouwinstallaties, Hijstechniek, Procesindustrie, Spoorwegtechniek, Platentektoniek, Waterbouw, Tijdreis, Handel, Industriële Revolutie, Osmose, Fotosynthese, Training, Bewegingsanalyse en Tactiek. Schakel voor Ademhaling vwo en Temperatuurregeling zo nodig alleen de links naar de falende verdieping uit. Houd de functionerende basisroute van Ademhaling toegankelijk. Laat de opdrachtgever beslissen over deze zichtbaarheid.
