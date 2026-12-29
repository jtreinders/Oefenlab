# Dekkingsaudit techniek · C5

**Van de 276 onderwerpen zijn er 222 volledig af, 49 gedeeltelijk, 1 in ontwikkeling en 4 niet gestart.** Dit is de bijgewerkte versie van 29 december 2026, na de samenvoeging in sessie 31 ([#2744](https://github.com/jtreinders/Oefenlab/pull/2744)).

- Gecontroleerd op main: `b53a2018654880c82a9483c6c872ce98924dbee5`
- [Dekkingsmatrix](dekkingsmatrix.md): alle 276 onderwerpen met vindplaats, niveau, werking, oefeningen en tekortkoming ([csv](dekkingsmatrix.csv) voor Excel)
- [Vergelijking met curricula en nieuwe ideeën](curriculum.md)

Er is geen app, register of centrale dekkingsaudit gewijzigd.

## Telling

| | Volledig | Gedeeltelijk | In ontwikkeling | Niet gestart | Totaal |
|---|---:|---:|---:|---:|---:|
| Sessie 22, eindstand | 153 | 52 | 16 | 55 | 276 |
| Sessie 25, vorige telling | 161 | 53 | 15 | 47 | 276 |
| C5, eerste versie (28 december) | 199 | 39 | 13 | 25 | 276 |
| Sessie 31, voorlopige matrix | 218 | 53 | – | 5 | 276 |
| **C5, bijgewerkt (29 december)** | **222** | **49** | **1** | **4** | **276** |
| C5, alleen main | 222 | 49 | 0 | 5 | 276 |

De tellingen per domein en per niveau staan boven in de [matrix](dekkingsmatrix.md#per-domein). Van de oude lijst (T-001 t/m T-161) zijn er 151 van de 161 af. In de mbo- en hbo-lijst (T-162 t/m T-276) zijn dat er 71 van de 115.

De gaten zitten nu vooral in:

- **Ontwerpen en vervaardigen:** 2 van de 12 af, 10 gedeeltelijk.
- **Bouw en infrastructuur:** 3 van de 12 af, 7 gedeeltelijk.
- **Proces en bedrijfsvoering:** 5 van de 14 af, 9 gedeeltelijk.
- **Mechanica en sterkteleer:** 5 van de 12 af, 7 gedeeltelijk.

Bijna elk onderwerp heeft nu dus een werkende proef. Wat rest is vooral afmaken, niet beginnen.

## Verschil met de matrix van sessie 31

De [matrix van sessie 31](../sessie-31-techniek/README.md) noemt zichzelf voorlopig. Deze audit gebruikt voor elk onderwerp dezelfde meetlat, die van de tabel hieronder. Dat geeft zeven verschillen:

| Onderwerp | Sessie 31 | C5 | Waarom |
|---|---|---|---|
| T-164 Torsie van assen | Gedeeltelijk | Volledig | Schuifspanning, draaihoek, uitleg en oefenen werken. Een holle as is verdieping. |
| T-169 Contactspanning in lagers | Gedeeltelijk | Volledig | Contactbreedte en druk volgens Hertz werken. |
| T-170 Thermische spanning | Gedeeltelijk | Volledig | Vrije en verhinderde uitzetting werken met spanning. |
| T-220 Verspaningskracht | Gedeeltelijk | Volledig | Snijkracht en vermogen volgen nu de instellingen. |
| T-240 Kanban | Gedeeltelijk | Volledig | Kaarten, trekprincipe en begrensde voorraad werken. |
| T-207 Laplace blokdiagram bouwer | Volledig | Gedeeltelijk | De twee blokken staan vast. Zelf bouwen kan niet. |
| T-012 Raketmotor | Ontbreekt | In ontwikkeling | Open PR #2679 heeft een raketproef. |

## Wat de statussen betekenen

| Status | Betekenis |
|---|---|
| Volledig gerealiseerd | Op main werkt een leerlingroute die de kern van het onderwerp dekt: zelf instellen, een reagerend beeld van de werking, uitleg en oefenen. Verdieping kan nog open staan. |
| Gedeeltelijk gerealiseerd | Er is een werkend deel, maar een stap die bij de kern hoort ontbreekt. |
| In ontwikkeling | Op main nog niet volledig. Een open pull request bouwt eraan. |
| Niet gestart | Geen werkende proef. Alleen een tekst, plaatje of genoemd begrip telt niet mee. |

“Volledig” is dus geen oordeel dat een onderwerp nooit meer beter kan. Het zegt ook niet dat een docent of leerling de proef al heeft gebruikt.

## Nog niet samengevoegd werk

Dit werk telt niet mee als gerealiseerd.

| Werk | Stand op 29 december | Onderwerpen |
|---|---|---|
| [#2679](https://github.com/jtreinders/Oefenlab/pull/2679), C1 (`058e5fc7`) | Open. Sessie 31 nam het grootste deel over, maar niet de wijzigingen in Turbines. | T-012 raketmotor. Verdieping bij T-008 t/m T-011: schoepen van dichtbij en de gasstroom door de verbrandingskamer. |

De raketproef is niet door deze audit getest. Klopt hij na controle, dan komt main op 223 volledig en 4 niet gestart.

Nog niet gestart zijn T-059 hydraulische graafarm, T-061 hydraulische motor, T-251 verkeerslichtregeling en T-252 filegolven.

## Wijzigingen ten opzichte van de centrale audit

De centrale audit (`overdracht/sessie-22-techniek/dekking.md`) loopt achter op main. Sinds de eerste versie van deze audit zijn deze onderwerpen erbij gekomen:

- **Volledig:** T-004, 007, 020, 022, 025, 026, 092, 093, 164, 169, 170, 196, 210, 220, 240, 256 en 259 t/m 265.
- **Van niet gestart naar gedeeltelijk:** T-166, 167, 173, 207, 217, 218, 226, 227, 228, 232, 241, 242, 244 en 250.
- **Uitgebreid, nog gedeeltelijk:** onder andere T-048, 155, 158, 162, 165, 171, 172, 212, 219, 225, 230, 231, 234, 236, 237, 243, 245, 246, 253 en 254.

Eerder gevonden verschillen met de centrale audit:

- T-016, 024, 029 t/m 032, 083, 084, 131, 134, 135, 168, 177, 186, 190, 191, 194, 195, 197, 214, 247, 248 en 266 zijn volledig.
- **[#2142](https://github.com/jtreinders/Oefenlab/issues/2142)** noemt mantel-buis, kruisstroom, het p-h-diagram, het vrije leidingnet, wandvocht en demping bij waterslag als open. Die staan op main. Alleen kolomscheiding bij waterslag staat er nog niet als proef.

## Gevonden fouten en zwakke plekken

| Plek | Wat is er mis | Gemeld in |
|---|---|---|
| Zes labs met een keuzemenu | Boven het menu staat “0 onderdelen”, terwijl er wel onderdelen zijn. Het gaat om Beton, balken en bruggen, Elektrische voertuigen, Fiets, Industriële meettechniek, Procesindustrie en Spoor. **Hersteld op 29 december.** | #2758 |
| Drie nieuwe uitklapproeven: procesveiligheid, rook en regenwater, warmte hergebruiken | Oefenen toont alleen het antwoord. Het controleert niet wat de leerling denkt. Ze hebben ook geen eigen link. **Hersteld op 29 december:** elke proef heeft een eigen pagina met Oefenen dat nakijkt. | #2759 |
| `productietechniek.test.mjs` | De test verwacht 10 onderdelen in Productielab, het zijn er 13. Het lab is goed, de test is verouderd. | #2650 |
| Technieklabs in Zo leer je dit | De koppeling met leerdoelen en de 30 oefentoetsen van C6 is nog niet nagelopen in deze audit. | #2089, #1545 |

**Hersteld sinds de eerste versie:** alle proeven in Pompen, Turbines, Pneumatiek, Verspanen, Fabricage en Productie hebben nu minstens twaalf vragen uit het model. De hint bij de oven verklapt het antwoord niet meer. Daarmee is #2668 opgelost. #2145 lijkt ook klaar.

## Dubbele onderwerpen

**Zelfde kern op twee plekken. Hier is een keuze nodig (#1406, ligt bij JT):**

- Energiesysteem in Duurzame energie en Netbalancering in Elektriciteitsnet (T-091).
- Airco in Installatietechniek en in Warmtepomp (T-074).
- Transformator in Elektriciteitsnet en in Magnetisme (T-088).

**Zelfde ID-inhoud in de registers. Voorstel: de rijen laten staan en naar elkaar verwijzen:**

- T-033 en T-064 (schijfrem en hydraulische rem), T-058 en T-065 (pers en lift).
- T-101, T-161 en T-203 (PID en afstellen), T-157 en T-229 (procesregeling).
- T-133, T-238 en T-239 (OEE en knelpunt), T-134 en T-214 (machineveiligheid).
- T-120 en T-245 (dijk), T-116 en T-249 (ventilatie), T-112 en T-243 (fundering).
- T-150 en T-178, T-151 en T-180 (pomp en cavitatie), T-175 en T-176 (stromingsregime).
- T-031, T-135, T-272, T-274 en T-275 (lager, trilling en onderhoud).
- T-186, T-247 en T-248 (vocht en dauwpunt), T-160 en T-230 (P&ID).

**Zelfde begrip in een andere context. Dat is bruikbaar en hoeft niet samen:** straalmotor en turboprop in Turbinelab en Luchtvaart, cavitatie in Pompen en Scheepvaart, vakwerk in Bouwtechniek en Constructielab, de diode in Vermogenselektronica en Elektronica.

## Resterende ontwikkelpunten en prioriteit

Sessie 31 is uitgevoerd. Dit is het advies voor wat daarna komt.

**Eerst: afronden**

1. De raketproef en de turbinebeelden uit #2679 nakijken en samenvoegen, of de PR sluiten.
2. “0 onderdelen” herstellen in de zes labs.
3. De drie uitklapproeven een eigen onderdeel geven, met oefenvragen die het antwoord controleren.

**Daarna: grootste winst voor vmbo en mbo**

1. T-218 en T-217: ISO-passingen en een maatketen met verschillende maten.
2. T-227 en T-226: zelf een product uit elkaar halen, monteren en vereenvoudigen.
3. T-059, T-061 en T-067: graafarm, hydromotor en pneumatische logica met EN- en OF-ventiel.
4. T-267, T-276 en T-242: storingsboom, grondoorzaak en FMEA als één leerlijn in Storingsdiagnose.
5. T-225: zelf criteria en gewichten kiezen met echte materiaalwaarden.

**Daarna: mbo 4 en hbo**

1. T-162: zelf krachten plaatsen in een vrijlichaamsdiagram. Dit is de basis voor de rest van de mechanica.
2. T-167, T-166 en T-165: Mohr met alle spanningen, grootte van het gat en andere inklemmingen.
3. T-236, T-237 en T-241: kans op een verkeerd besluit, procesgeschiktheid en veiligheidsvoorraad.
4. T-231 en T-232: openingsdruk kiezen en zelf een HAZOP invullen.
5. T-207 en T-212: zelf blokken en stappen plaatsen (#2699).

**Later:** T-173, 228, 243 t/m 246, 250 t/m 254 en 274 en 275.

## Integratievoorstel

Deze opdracht mag centrale bestanden niet wijzigen. Voor wie dat wel mag:

- **`overdracht/sessie-22-techniek/dekking.md`:** bovenaan een verwijzing naar deze matrix als actuele stand. De oude telling laten staan als geschiedenis.
- **Beide ideeënregisters:** status en vindplaats overnemen uit de [matrix](dekkingsmatrix.md).
- **Nieuwe ideeën:** pas een T-nummer geven als JT ze kiest. Ze staan nu met een eigen C5-nummer in [curriculum.md](curriculum.md).
- **#2142, #2145, #2181 en #2650:** bijwerken met de bevindingen hierboven.

## Hoe is dit gecontroleerd

**Eerste versie (28 december):** beide registers, de centrale audit en de overdrachten van sessies 22 t/m 27B gelezen. 295 proeven geopend in Chromium op 1280 px, schuiven en keuzes veranderd en bij twijfel de code gelezen.

**Bijwerking (29 december):**

- De overdrachten van sessies 28, 29, 30A, 30B en 31 en van C1 t/m C4 gelezen of gericht doorzocht, naast de vorige matrix.
- 56 nieuwe of gewijzigde proeven geopend in Chromium op 1280 px, met Vrij proberen en Uitleg. Geen laadfouten, scriptfouten of ontbrekende bestanden. In alle proeven met schuiven veranderen de meetwaarden mee.
- Oefenen is steekproefsgewijs geopend bij elk type lab, niet bij alle 56 proeven. Er is geen volledige oefenronde gemaakt.
- De drie uitklapproeven apart bediend.
- 462 modeltests van techniek gedraaid. 461 slagen. De ene fout is het verouderde aantal bij Productielab.
- Onderwerpen zonder wijziging op main houden het oordeel van de eerste versie.

## Grenzen van deze audit

- **De formules zijn niet opnieuw nagerekend.** De kolom Borging zegt of er een automatische modeltest is. Dat is iets anders dan een vakinhoudelijk oordeel per onderwerp.
- **“Beeld verandert mee; eigen beweging niet bevestigd”** betekent dat de automatische controle geen doorlopende animatie zag. Dat kan bewust zo zijn. Het is geen fout.
- Niet getest: telefoonbreedte, toetsenbord, schermlezer en gebruik in de klas.
- Het niveau per onderwerp is een inschatting op basis van de registers en de niveaukeuze in de labs. Het is geen officiële koppeling met examens.
- Controle van de tabel: `python3 overdracht/claude-c5-techniek/controleer.py --check`.
