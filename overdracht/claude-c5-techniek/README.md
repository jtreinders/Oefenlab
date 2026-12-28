# Dekkingsaudit techniek · C5

**Van de 276 onderwerpen zijn er 199 volledig af, 39 gedeeltelijk, 13 in ontwikkeling en 25 niet gestart.** Dit is de eerste versie, van 28 december 2026. Ze wordt bijgewerkt als de parallelle sessies zijn samengevoegd.

- Gecontroleerd op main: `b88005e8c542ccd5e5b9c95be4aaa9b0c88217f7`
- [Dekkingsmatrix](dekkingsmatrix.md): alle 276 onderwerpen met vindplaats, niveau, werking, oefeningen en tekortkoming ([csv](dekkingsmatrix.csv) voor Excel)
- [Vergelijking met curricula en nieuwe ideeën](curriculum.md)

Er is geen app, register of centrale dekkingsaudit gewijzigd.

## Telling

| | Volledig | Gedeeltelijk | In ontwikkeling | Niet gestart | Totaal |
|---|---:|---:|---:|---:|---:|
| Sessie 22, eindstand | 153 | 52 | 16 | 55 | 276 |
| Sessie 25, vorige telling | 161 | 53 | 15 | 47 | 276 |
| **C5, met open PR’s** | **199** | **39** | **13** | **25** | **276** |
| C5, alleen main | 199 | 44 | 0 | 33 | 276 |

De tellingen per domein en per niveau staan boven in de [matrix](dekkingsmatrix.md#per-domein). De kern van de oude lijst (T-001 t/m T-161) is bijna rond: 143 van de 161. In de mbo- en hbo-lijst (T-162 t/m T-276) zijn 56 van de 115 af.

De gaten zitten vooral in:

- **Mechanica en sterkteleer:** 2 van de 12 af.
- **Ontwerpen en vervaardigen:** 1 van de 12 af.
- **Bouw en infrastructuur:** 3 van de 12 af.
- **Proces en bedrijfsvoering:** 4 van de 14 af.

## Wat de statussen betekenen

| Status | Betekenis |
|---|---|
| Volledig gerealiseerd | Op main werkt een leerlingroute die de kern van het onderwerp dekt: zelf instellen, een reagerend beeld van de werking, uitleg en oefenen. Verdieping kan nog open staan. |
| Gedeeltelijk gerealiseerd | Er is een werkend deel, maar een stap die bij de kern hoort ontbreekt. |
| In ontwikkeling | Op main nog niet volledig. Een open pull request bouwt eraan. |
| Niet gestart | Geen werkende proef. Alleen een tekst, plaatje of genoemd begrip telt niet mee. |

“Volledig” is dus geen oordeel dat een onderwerp nooit meer beter kan. Het zegt ook niet dat een docent of leerling de proef al heeft gebruikt.

## Nog niet samengevoegd werk

Stand bij het schrijven. Dit werk telt niet mee als gerealiseerd.

| Werk | Stand | Onderwerpen |
|---|---|---|
| [#2604](https://github.com/jtreinders/Oefenlab/pull/2604), sessie 27C (`f66401fb`) | Open | T-092, T-093 en T-196 worden aangevuld. Verdieping bij T-015, T-017, T-018, T-094, T-095, T-098 en T-139. |
| [#2666](https://github.com/jtreinders/Oefenlab/pull/2666), sessie 28 (`461360c5`) | Concept | T-207, T-210 en T-260 t/m T-265 zijn nieuw. T-256 en T-259 worden aangevuld. Verdieping bij onder andere T-099, T-102, T-103, T-106 en T-212. |
| C1 t/m C4, C6 en Codex 29, 30A en 30B | Nog geen branch gevonden | Tellen mee zodra er een PR is. |

De beweringen in deze PR’s zijn gelezen, niet zelf getest. Als beide PR’s ongewijzigd worden samengevoegd en na controle kloppen, komt main uit op 212 volledig, 39 gedeeltelijk en 25 niet gestart.

## Wijzigingen ten opzichte van de centrale audit

De centrale audit loopt op deze punten achter op main:

- **Sessie 22 is samengevoegd en werkt.** T-016, 024, 029 t/m 032, 084, 131, 134, 135, 168, 214 en 266 zijn volledig.
- **Stroming en gebouwklimaat.** T-083, 177, 186, 247 en 248 zijn volledig door de nieuwe proeven Rankine, Leidingnet vrij monteren en Wandvocht.
- **Elektronica (27B).** T-190, 191, 194, 195 en 197 zijn volledig.
- **T-165 Knik** stond op niet gestart. De vakwerkproef rekent met de Euler-kniklast en laat de staaf uitbuigen. Het is nu gedeeltelijk, want een losse kolom met verschillende inklemmingen ontbreekt.
- **[#2142](https://github.com/jtreinders/Oefenlab/issues/2142)** noemt mantel-buis, kruisstroom, het p-h-diagram, het vrije leidingnet, wandvocht en demping bij waterslag als open. Die staan op main. Alleen kolomscheiding bij waterslag staat er nog niet als proef.

## Gevonden fouten en zwakke plekken

Een deel is al gemeld. De aantallen vragen zijn nieuw gemeten.

| Plek | Wat is er mis | Gemeld in |
|---|---|---|
| Leidingnet vrij monteren (T-177) | 3 vaste vragen, geen vragen uit het model | Nog niet apart gemeld |
| Waterslag met demping (T-179) | 7 vaste vragen, geen vragen uit het model | #2650 |
| Warmtebehandeling (T-057) | 7 modelvragen en de hint bij de oven verklapt het antwoord | #2145, #2650 |
| Plasmasnijden (T-047) | 10 modelvragen, de eigen test vraagt 12 | #2145 |
| Vacuümtechniek (T-070) | 11 modelvragen, de eigen test vraagt 12 | Nog niet apart gemeld |
| Vermogenselektronicalab | 3 opdrachten per proef en nog geen hulpknoppen | #2604 |
| Technieklabs in Zo leer je dit | 10 van de labs in `site/techniek/` hebben een koppeling met leerdoelen | #2089, #1545, opdracht C6 |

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

## Voorstel voor sessie 31

**Eerst: samenvoegen en herstellen**

1. #2604 en #2666 samenvoegen, daarna C1 t/m C6 en de rest van Codex.
2. De vragen en hints uit de foutentabel herstellen.
3. #2142 nalopen en sluiten of beperken tot kolomscheiding.
4. Deze audit bijwerken op de nieuwe main.

**Daarna: grootste winst voor vmbo en mbo**

1. T-020 planetair stelsel, dan T-022 automaat. Beide kunnen hetzelfde rekenmodel gebruiken.
2. T-026 riemen en T-025 CVT.
3. T-217 en T-218 maatketen en passingen, T-227 explosietekening.
4. T-059 graafarm en T-067 pneumatische logica met EN- en OF-ventiel.
5. T-267, T-276 en T-242: storingsboom, grondoorzaak en FMEA als één leerlijn in Storingsdiagnose.

**Daarna: mbo 4 en hbo**

1. T-164, 165, 166, 167 en 170: wringing, knik, spanningsconcentratie, Mohr en uitzetting. Dit domein is het dunst.
2. T-162 vrijlichaamsdiagram. Dit is de basis voor de rest van de mechanica.
3. T-232 HAZOP en T-231 veiligheidsklep in de procesinstallatie.
4. T-240, 241, 236 en 237: kanban, voorraad, steekproef en regelkaart.
5. T-244, 253 en 254: talud, piekbui en infiltratie.

**Later:** T-004, 007, 012, 173, 228, 250, 251 en 252. Ze zijn leerzaam, maar groot of minder breed inzetbaar.

Dit is een advies. De volgorde C1 t/m C4 kan onderwerpen hieruit al oplossen.

## Integratievoorstel

Voor sessie 31, omdat deze opdracht centrale bestanden niet mag wijzigen:

- **`overdracht/sessie-22-techniek/dekking.md`:** bovenaan een verwijzing naar deze matrix als actuele stand. De oude telling laten staan als geschiedenis.
- **Beide ideeënregisters:** status en vindplaats overnemen bij de onderwerpen uit *Wijzigingen ten opzichte van de centrale audit*.
- **Nieuwe ideeën:** pas een T-nummer geven als JT ze kiest. Ze staan nu met een eigen C5-nummer in [curriculum.md](curriculum.md).
- **`docs/OVERDRACHT-INDEX.md`:** deze map toevoegen.
- **#2142, #2145, #2181 en #2650:** bijwerken met de bevindingen hierboven.

## Hoe is dit gecontroleerd

- Beide registers, de centrale audit met actualisaties en de overdrachten van sessies 22, 25, 26, 27 en 27B gelezen.
- 295 proeven geopend in Chromium op 1280 px, met Vrij proberen, Uitleg en Oefenen. Geen laadfouten, geen scriptfouten en geen ontbrekende bestanden. Dit gebeurde op `fa5d5222`. Daarna is alleen #2665 samengevoegd. De 13 elektronicaproeven die daarin veranderden, zijn opnieuw geopend en laden zonder fouten.
- Schuiven en keuzes automatisch veranderd en gekeken of beeld of meetwaarden meebewegen.
- Bij twijfel de code gelezen en gezocht op vaktermen. Zo zijn ook de niet-gestarte onderwerpen gecontroleerd.
- Ruim 500 modeltests van de techniek- en netwerklabs gedraaid. Zes tests mislukken. Dat zijn precies de zes uit #2650.

## Grenzen van deze audit

- **De formules zijn niet allemaal opnieuw nagerekend.** De kolom Borging zegt of er een automatische modeltest is. Dat is iets anders dan een vakinhoudelijk oordeel per onderwerp.
- **“Beeld verandert mee; eigen beweging niet bevestigd”** betekent dat de automatische controle geen doorlopende animatie zag. Dat kan bewust zo zijn. Het is geen fout.
- Niet getest: telefoonbreedte, toetsenbord, schermlezer en gebruik in de klas.
- Het niveau per onderwerp is een inschatting op basis van de registers en de niveaukeuze in de labs. Het is geen officiële koppeling met examens.
- Controle van de tabel: `python3 overdracht/claude-c5-techniek/controleer.py --check`.
