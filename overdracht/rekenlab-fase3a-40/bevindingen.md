# Risico's, bevindingen en GO/NO-GO — 40 vaardigheden

25 oktober 2026. Geteste basis: main `3e9ecbb2e16bd54dfbadf45624a9c1568e8dc739`, generator 2.4.0, 40 actieve doelen en Rekenhuis 5G-2 (schema 6, permanente muntbonus). Dit is een nieuw, versiegebonden acceptatiepakket. Het verslag van PR #174 blijft als historie behouden; zijn 36-doelenuitspraak wordt niet stilzwijgend uitgebreid.

## Voorlopig besluit en productie

**NO-GO voor een publieke 40-doelenproef zolang productie niet gelijk is aan de geteste versie.** De read-only controle in `productiecontrole.json` vergelijkt 97 uitvoerbare bestanden: 70 gelijk, 15 met andere inhoud en 12 ontbrekende nieuwe bestanden. De publieke app past bij de eerdere 36-doelenversie; de verschillen passen bij de nog niet gepubliceerde main-uitbreidingen. Dit is geen bewijs dat een nieuwe generator stuk is. De app is in deze ronde niet gepubliceerd.

Een kleine begeleide proef op een expliciet vastgelegde lokale 40-doelenversie kan pas beperkt GO krijgen wanneer de relevante technische controles slagen, de docent de inhoudelijke aandachtspunten kent en de versie/apparaten zijn vastgelegd. Geen algemeen didactisch GO, plaatsingsadvies of normering. Echte leerlingobservaties en fysieke apparaten ontbreken nog.

## Technisch bewijs

- De registry bevat exact de bevroren 36-doelen-cohort plus rk.v.001, .002, .003 en .004. De acceptatiescript stopt bij een andere versie dan 2.4.0 of een afwijkende cohort.
- 200 profielroutes / 4.400 eerste antwoorden slagen: basis beheerst, rekenachterstand, veel hints, eerst fouten en snelle vmbo-doorstroom voor ieder doel. Alle 40 komen ook voor in 120 gemengde antwoorden over twaalf reeksen, met herstel, fouten en hints. De snelle route is synthetisch; geen schooltypekeuze toegevoegd.
- Hints blijven na herstel als hulp bewaard. Twintig geholpen goede antwoorden vanaf tier 3 geven geen promotie of zelfstandig beheersingsfeit. Verbeteringen herschrijven het eerste antwoord niet. Dubbele indiening levert dezelfde rij. Een misvatting bij verhoudingen geeft geen verzonnen externe voorkennisroute; b.add→b.equivalent en terugkeer worden apart gecontroleerd.
- 2.475 generatorgevallen zijn met onafhankelijke orakels berekend; 495 controlevoorbeelden bestrijken alle varianten en vijf tiers. Rekenen, invoerinstructie, hints, goede feedback en feedback bij ongeldige invoer zijn vastgelegd. Bij eenheidswaarde is alleen het eindantwoord terecht onvoldoende: beide velden zijn nodig.
- Alle 455 oude voorbeelden zijn per skill/tier/variant/seed vergeleken op prompt, invoerinstructie, eerste hint, verwacht antwoord, feedback en figuurdata: **nul veldverschillen**. Zie `vergelijking-36.json`. Dit ondersteunt hergebruik van de eerdere inhoudelijke beoordeling; het is geen nieuwe leerlingvalidatie.
- Modeltests: Rekenlab 248/248, Rekenhuis 82/82. De historische suites beschermen 492.500 oude vragen en de extra 227.500 versie-2.3-vragen / 36 actieve saves. Oude voortgang, eerste-beheersingsfeiten, G1/G2/G3 en contract 1.0 blijven onderdeel van de regressies.
- Verhouding- en decimalenmatrices zijn in Chromium en WebKit uitgevoerd op 375/390/430/1280 px. Het volledige testverslag vermeldt de definitieve uitslagen, waaronder de aanvullende XP-/zelfstandigheidscontrole. Touch is geëmuleerd; schermtoetsenborden en vingers op echte apparaten zijn nog niet onderzocht.
- Rekenhuis 5B controleert echte UI-overdracht, munten, aankoop/plaatsing, hervatten, blocked/silent/readback-opslag en één ontvangstbon na retry/herladen. De 5G-proef controleert schema-5-migratie, album, setclaims, export/import, tabbladen en herladen op 390/768/1280 px. De leerlingen daarvoor zijn volledig synthetisch.
- De gewijzigde bestanden staan buiten `site/`: testharnas, productiecontrole, aanvullende browserverwachtingen en documentatie. Geen generators, productcode, schema's, drempels of beloningsregels gewijzigd. De bron-/distributiechecks slagen voor 28 bronspiegels, 46 Rekenlab- en 39 Rekenhuis-browsermodules.

De eerste volledige ronde liep op `cf158da` met Rekenhuis 5G-1 (72 modeltests). Tijdens de uitvoering kwamen bestaande main-wijzigingen binnen: Rekenhuis 5G-2 en een uitgebreidere beloningstekst in Rekenlab. De branch is zonder conflict bijgewerkt naar `3e9ecbb`; de 40-doelenregistry, generators, sessieplanner en adaptieve kern zijn tussen deze bases identiek. Daarna zijn de acceptatie opnieuw, de Rekenhuis-modellen (82), permanente-bonus-/oude-savesproef, 5B-keten, schema-6-albumproef en verhoudingsketen met XP in beide engines opnieuw uitgevoerd. Het testverslag houdt beide bases apart. De 407 brede browsergevallen, 704 decimalengevallen en algemene 88-paginacontrole horen bij de eerste basis; de relevante geraakte belonings-/opslagroutes zijn op de definitieve basis hertest. De niet-actieve bouwronde-4B-bronnen op main zijn geen extra geactiveerde vaardigheden in dit pakket.

## Inhoudelijke beoordeling van de vier nieuwe vaardigheden

Alle veertig verhoudingsvoorbeelden (vier doelen × vijf tiers × twee varianten) zijn inhoudelijk gelezen, inclusief de drie hintlagen, antwoordvormen en getoonde data. De huidige 455 oudere voorbeelden zijn ongewijzigd ten opzichte van de eerdere vijf-tiersteekproef. Dat geeft technische/inhoudelijke controledekking voor alle 40 doelen; het bewijst geen begrip door leerlingen.

| Doel | Tier 1–5 | Oordeel / observatie voor proef |
|---|---|---|
| rk.v.001 verhoudingstaal/referentie | Twee delen → deel-geheel → omgekeerde volgorde → derde kleur → selectief geheel | Rekenverhouding en juiste referentiegroep kloppen. Keuze uit antwoorden bewijst herkenning, geen vrije formulering. Bij deel-geheel is de derde hint mogelijk meerduidig (D06). Laat leerling het geheel aanwijzen. |
| rk.v.002 gelijkwaardige verhoudingen | Maal → delen → beide richtingen → tussenfactor → decimale notatie | Gelijkwaardigheid klopt; eenzijdig schalen en optellen zijn bruikbare afleiders. “Niet gelijkwaardig” draait de keuzevraag om. “Kruisproducten” is zwaar voor sommige basisschoolleerlingen, ondanks de beschrijvende vervolgzinsnede. Observeer begrip, niet alleen de gekozen letter. |
| rk.v.003 verhoudingstabellen | Direct → delen → tussenstap → twee lege waarden → rationale factor | Waarden en exacte factoren kloppen. Tier 4 vraagt twee waarden in rijvolgorde. Bij schaalstap staan factorvragen in een tabelpositie die ook als hoeveelheidsvak gelezen kan worden: uitleg en veldlabel zijn essentieel. Algemene rijlabels “Aantal/Maat” geven weinig context; dit is een observatiepunt, geen bewezen rekenfout. |
| rk.v.004 eenheidswaarde | Direct → decimale waarde → rationale uitkomst → halve gevraagde hoeveelheid → omgekeerde eenheden | Beide velden en eenheden zijn expliciet; alleen het eindantwoord telt niet als juist. Exacte breuk is nodig bij periodieke uitkomsten; niet afronden zonder opdracht. In hogere tiers kan de gevraagde richting per euro in plaats van per kilogram zijn. De variantnaam is geen leerlinginstructie: lees de werkelijke eenheid. |

Voorbeelden bij seed 17: rk.v.001 tier 2 vraagt bij 3 rood / 5 blauw het rode deel van alle kleuren: 3 van 8. rk.v.003 tier 4 vooruit vraagt in rijvolgorde 24 en 36 bij de getoonde 6/18-tabel. rk.v.004 tier 3 direct vraagt 9/4 euro per kilogram en 45/4 euro voor vijf kilogram; omgekeerd 4/9 kilogram per euro en 20/9 kilogram voor vijf euro. De orakels lezen zichtbare gegevens, niet de opgeslagen productantwoorden.

## Bevindingen per soort

| ID | Soort / ernst | Waarneming | Vervolg |
|---|---|---|---|
| P40 | Versie-/startblokkade | Productie wijkt aantoonbaar af van de 40-doelencheckout; modulebestanden ontbreken nog op hosting. | NO-GO voor de publieke 40-doelenproef tot de read-only vergelijking volledig gelijk is. Geen handmatige publicatie binnen deze opdracht. |
| T01 | Historische testonzekerheid, gericht testherstel behouden | PR #174 bewees een race na de derde hint: `hintLevel` was na de tweede al maximaal. De tests wachten nu op de zichtbare derde hint; dit herstel is ook in de verhoudingstest aanwezig. | Geen time-outverhoging. De allereerste oude gebeurtenis zonder diagnose blijft niet met zekerheid reconstrueerbaar. Nieuwe time-out met skill/tier/variant/seed/feedback onderzoeken en betrokken route stoppen. |
| D01–D05 | Eerdere didactische problemen / meetgrenzen | Algemene tabel-/grafiekhints; waardeacceptatie bij breuk→decimaal; woord “schat” bij productafronden; samengestelde grafiekbelasting; overlap tussen tiers. De 455 voorbeelden zijn in de beoordeelde velden ongewijzigd. | Eerdere voorstellen blijven open; geen stilzwijgende inhoudelijke correctie of brede beheersingsclaim. Zie [oorspronkelijke bevindingen](../rekenlab-fase3a/bevindingen.md). |
| D06 | Didactische meerduidigheid / middel | rk.v.001 tier 2 en 4, beide varianten, seed 17: de derde hint zegt “De tweede groep is de referentie”, terwijl de vraag om het rode deel van het geheel gaat. Dit kan als de blauwe groep worden gelezen; de bedoelde referentie is alle genoemde kleuren samen. | Voorstel: laat de derde hint het bedoelde geheel expliciet benoemen. Eerst inhoudelijk beoordelen. In de proef laten aanwijzen welke groep het geheel is; geen generator/hint wijzigen in deze ronde. |
| D07 | Taal-/invoerrisico / middel | rk.v.003 vraagt soms factoren in lege tabelposities; rk.v.004 vraagt twee getallen en in hogere tiers een omgekeerde eenheid. | Observeer waarde versus factor, volgorde en eenheid afzonderlijk. Een goede eindwaarde zonder begrepen eenheidswaarde is geen bewijs van de volledige handeling. |
| R01 | Fysieke proef ontbreekt | Browser-touch en WebKit werken technisch, maar geen echte iOS/Android-, schermlezer-, zoom- of leerlingproef uitgevoerd. | Voor verbreding echte apparaten en leerlingbegrip aftekenen. WebKit is geen volledige Safari-validatie. |
| R02 | Betekenis van beloning | Goed na hulp kan wel munten en XP opleveren; zelfstandig voortgangsbewijs sluit hulp/foute eerste antwoorden uit. Album, verzamellevel en bouwlevel zijn afzonderlijke begrippen. De permanente muntbonus is actief vanaf erkende sets; sommige artikelen zijn nog previews. De factor is bij een leeg profiel ×1. | Vraag leerling ieder begrip te verklaren. Geen punten, munten of XP gelijkstellen aan rekenbeheersing. |

Geen bewezen nieuwe rekenkundige productfout gevonden in deze steekproef. Een gedocumenteerd risico is geen geslaagde leerlingvalidatie. Een didactisch voorstel wordt hier niet als technische reparatie uitgevoerd.

## Concrete start- en verbredingscriteria

Voor een **kleine begeleide proef met 40 vaardigheden**:

1. De exacte proefversie en revisie zijn vastgelegd, alle 40 vaardigheden beschikbaar en de relevante technische controles groen. Bij de publieke app moet de productiecontrole volledig gelijk zijn; anders alleen een afzonderlijk afgesproken lokale proef op de vastgelegde checkout. Geen ongemerkte versieovergang.
2. Nul open blokkerende reken-, invoer-, historie-, herstel- of beloningsfouten op de gebruikte routes. Docent kent D01–D07 en stopregels. Herhaling van T01 betekent stoppen en onderzoeken, geen automatische retry tot het toevallig lukt.
3. Tijdelijk profiel, geen bestaande voortgang wissen, geen accounts of nieuwe telemetrie. Echte observaties blijven buiten GitHub. Het pakket bevat alleen synthetische gegevens.

Voor **GO naar een bredere proef** moeten daarnaast alle punten zijn afgetekend:

- Vijf bruikbare anonieme observaties, minstens twee basisschool- en twee vmbo-plaatsen, één snelle route en minstens twee echte touchproeven. Alle vier verhoudingsdoelen zijn bij ten minste één passende proefplaats bekeken; niet-voorgekomen taken blijven OPEN.
- Minstens 4/5 begrijpen opgave en invoer zelfstandig (score 2); hints geven bij minstens 4/5 een bruikbare vervolgstap (score 1 of 2). Een terugkerend taal-/invoerprobleem bij twee leerlingen vergt beoordeling en hertest vóór die route wordt verbreed.
- Bij de onderzochte verhoudingtaken zijn referentiegroep, “niet gelijkwaardig”, factor/waarde, twee velden en eenheden zonder blijvende bedieningsblokkade begrepen. D06/D07 zijn inhoudelijk beoordeeld. Geen mondeling geholpen antwoord als zelfstandig meetellen.
- Minstens 4/5 ervaren passende moeilijkheid; snelle leerling kan doorstromen en ondersteuningsleerling krijgt een haalbare vervolgstap. Tiers of korte succesreeksen worden geen officiële niveauclaim.
- Minstens 4/5 kunnen resultaat en beloning uitleggen; afzonderlijk noteren of munten, XP en album duidelijk zijn. Alle onderzochte ketens houden saldo/XP na herladen gelijk en belonen dezelfde reeks eenmaal.
- Duur per reeks is gemeten. Streefwaarde tien opgaven binnen acht minuten; twee overschrijdingen door taal/bediening vereisen hertest. Langzaam rekenen alleen is geen technische afkeur. Hogere tiers die niet zijn bereikt blijven ongetest in de leerlingproef.
- Actuele controles horen bij de definitieve te gebruiken versie. Geen rode check, onbekende regressie, ontbrekend herstelbewijs of productieverschil verbergen.

**Beperkt GO** noemt concreet doelen, apparaten, docentmaatregelen en versie. **NO-GO** bij een blokkerende fout of versieverschil, of bij niet-gehaalde criteria zonder begrensde hertest. Leg besluit, datum, verantwoordelijke en vervolgactie vast. Deze opdracht start geen publicatie en verleent geen brede didactische acceptatie.
