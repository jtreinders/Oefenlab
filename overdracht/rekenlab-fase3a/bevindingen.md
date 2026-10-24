# Risico- en bevindingenrapport — fase 3A

24 oktober 2026. Actuele main: `afdab62ad38952c2e5b7464efe6a610e73f26eae`. PR #121 is gemergd; 36 actieve doelen en generator 2.3.0 zijn aanwezig. De remote is opgehaald en de eigen branch is daarop bijgewerkt. De veranderingen sinds de aanvankelijke lokale checkout betroffen de homepage, niet Rekenlab/Rekenhuis. Geen productiecode of historische voortgang aangepast.

## Besluit

**Beperkt GO voor de kleine, begeleide Chromium-proef; NO-GO voor onvoorwaardelijke verbreding.** De geautomatiseerde modellen en Chromium-keten slagen; de leerlingobservaties, fysieke mobiele proef en specifieke decimalencontrole op WebKit/Safari moeten nog plaatsvinden. De kleine proef met ongeveer vijf leerlingen is voorbereid, niet uitgevoerd. Bij de afronding is een reproduceerbare synchronisatiefout in de test vastgesteld en uitsluitend daar gecorrigeerd; zie [afronding en resterende onzekerheden](afronding.md). Open punten zijn geen geslaagde controles.

## Technische bewijsbasis

- Alle 36 registrydoelen zijn op vijf tiers gegenereerd en met onafhankelijke bestaande rekenorakels gecontroleerd: 2.275 gevallen, vijf seeds per variant/tier; 455 controlevoorbeelden bewaard.
- Vijf profielen per doel: basis beheerst, rekenachterstand, veel hints, aanvankelijk fouten en snelle vmbo-route. Alle 180 routes / 3.960 antwoorden slagen op de standaardregels. Promotie volgt drie zelfstandige successen op doelniveau; drie fouten geven ondersteuning/niveauverlaging. Tier 5 is het plafond. Dit valideert de implementatie van de regels, niet hun onderwijskundige normering.
- Expliciete b.add→b.equivalent-proef: drie fouten op tier 4 geven hulp; voorvaardigheid wordt op haar eigen tier 2 aangeboden; na twee zelfstandige successen keert de route terug naar het oorspronkelijke doel op tier 3. De 36 achterstandprofielen blijven binnen doel en toegestane voorvaardigheid.
- Twintig goede antwoorden met hints per doel geven geen tierpromotie of eerste beheersingsfeit; hintstatus blijft na herstel bestaan. Een fout die daarna verbeterd wordt, blijft fout in het eerste resultaat. Mondelinge docenthulp kan de app niet automatisch herkennen: protocol registreert dit apart.
- Rekenlab-model: 200/200; Rekenhuis-model: 60/60. Historische generatorfixtures, hervatten en eerste-beheersingsledger slagen. Geen fixture, versie, opslagveld of beloningsregel gewijzigd.
- Productiecontrole: 85/85 geleverde HTML/CSS/JS-bestanden van beide apps zijn bytegelijk aan main op het tijdstip in `productiecontrole.json`. Inclusief bootstrap, workers en browserdistributies. Geen uitspraak over ongecontroleerde afbeeldingen, gedeelde bestanden of latere hostingwijzigingen. De bron-/distributiechecks koppelen de uitgevoerde JS aan de mjs-bronnen.
- Rekenhuis 5B: drie routes op 390/768/1280 px met elk twintig zichtbare sommen, aankoop/plaatsing en hervatten slagen. Bij blocked/silent/readback volgt geen onbevestigd succes; retry en reload leveren exact één bon / 30 verdiende munten. Bestaande spelregels blijven: 25 startmunten, een volledig zelfstandig juiste reeks +30, aankoop plant −4, tweede reeks +30 → saldo 81.

## Bevindingen naar soort

| ID | Soort / ernst | Waarneming en reproduceerbaar voorbeeld | Consequentie / vervolg |
|---|---|---|---|
| T01 | Technische testfout, gericht hersteld; oorspronkelijke fout beperkt reconstrueerbaar | De eerste time-out bevatte geen skill/seed/feedback. Bij afronding opnieuw gereproduceerd: rk.g.037, tier 1, vergelijken, seed 1013905113; de derde hint was nog in behandeling terwijl de test al Controleer indrukte. `hintLevel` was sinds de tweede hint al 2. Met 250 ms hintvertraging faalt de oude test op dezelfde plek; na wachten op de zichtbare derde hint slaagt dezelfde vertraagde route. | Alleen testsynchronisatie gewijzigd; geen productreparatie, time-outverhoging of versoepelde verwachting. De allereerste ongediagnosticeerde gebeurtenis kan niet retrospectief met zekerheid aan deze oorzaak worden gekoppeld. Bij een nieuwe fout diagnose bewaren en betrokken route stoppen. Zie afrondingsverslag voor bewijs en grenzen. |
| D01 | Didactisch probleem / middel | c.fill tier 1–5 noemt in de eerste hint “aswaarden” en “bij een formule”, terwijl de taak een tabel met een ontbrekende waarde toont. c.interpret gebruikt dezelfde algemene hint. Seed 17, c.fill tier 3: lege waarde 17. | Kan zwakke lezers naar een niet-getoonde formule sturen. Voorstel: taakgerichte opeenvolgende hints voor tabelstap en gelijke verschillen; eerst inhoudelijk laten beoordelen. In kleine proef observeren of de leerling verder kan. |
| D02 | Didactische meetgrens / hoog voor beheersingsclaims | rk.g.043 to-decimal, tier 1 seed 17 vraagt 3/10 naar een kommagetal. De gedeelde number-corrector accepteert ook `3/10`; de invoerinstructie staat een gelijkwaardige exacte breuk toe. De waarde is juist, maar dat bewijst geen decimale schrijfhandeling. | Bestaande bewuste waardeacceptatie uit 2a blijft behouden. Voorstel: beslis of de claim alleen waarde-inzicht meet of dat notatiegerichte feedback/eis nodig is. Tot besluit geen volledige zelfstandige omzetvaardigheid claimen; observeer de werkelijk gekozen schrijfwijze. Geen stille correctorwijziging. |
| D03 | Didactisch probleem / middel | rk.g.040 estimate tier 3 seed 17: “Schat 1,85 × 2,3. Rond het product af … Rond de factoren niet tussentijds af.” Dit is nauwkeurig productafronden; schatten kan juist afronden van factoren betekenen. | Voorstel: label/instructie “Bereken en rond af” of een afzonderlijk inhoudelijk besluit over schatten. Geen nieuwe generator in deze ronde. Laat de leerling de opdracht in eigen woorden uitleggen. |
| D04 | Didactische belasting / middel | c.graph vraagt achtereenvolgens tabel, schaal, vier punten en twee lijnpunten; tier 5 bevat kwartuitkomsten. Touchrooster en exacte toetsenbordinvoer hebben verschillende mogelijkheden. | Geschikt als begeleide vmbo-taak, geen kale basisschoolinstap. Onderzoek of het probleem rekenen of bediening betreft; geen tolerantie wijzigen. Fysieke tabletproef blijft noodzakelijk. |
| D05 | Meetgrens / middel | Dezelfde eenvoudige tafeluitkomst kan bij dezelfde seed in meerdere tiers terugkomen (a.mul seed 17, tiers 1–4: 10 × 3). Tiers verschillen in mogelijke inhoud, niet iedere volgende vraag is numeriek moeilijker. | Leg geen stijgende moeilijkheid per losse opgave of leerjaarclaim op. Snelle leerling bereikt vanuit tier 1 na twaalf zelfstandige successen tier 5; de synthetische vmbo-proef vanaf tier 3 test de vervolgroute, geen automatische plaatsing. Meet ervaren tempo. |
| V01 | Verbetervoorstel | Algemene hints bij breuken en grafieken geven niet altijd een concrete volgende stap. | Na leerlingobservaties de meest voorkomende blokkades prioriteren; eerst voorstel en inhoudelijke beoordeling. |
| R01 | Open proefrisico / hoog | Browseremulatie bewijst geen fysieke komma-toets, vingerprecisie, zoom of schermlezerervaring. WebKit mist lokale systeembibliotheken. | Fysiek iOS/Android + toetsenbord en zo mogelijk WebKit/Safari vóór verbreding aftekenen. Een ontbrekende engine is geen productfout of PASS. |
| R02 | Interpretatierisico / middel | Spelmunten kunnen ook volgen op een goed antwoord met hulp. `correct` en `helped` blijven afzonderlijke feiten. | Geen munten of “10 goed” interpreteren als tien zelfstandig juiste antwoorden. Vraag leerling wat beloning en beheersing betekenen. |

## Inhoudelijke steekproef per vaardigheid

Eerste variant van iedere vaardigheid inhoudelijk gelezen op alle vijf tiers (180 combinaties), plus aanvullende varianten op tier 3. Het volledige corpus bevat alle 455 varianten/tier-combinaties met antwoord, hint, feedback en figuurdata. Rekenkundige correctheid is onafhankelijk geautomatiseerd gecontroleerd; daadwerkelijke begrijpelijkheid is nog niet met leerlingen vastgesteld. “Bruikbaar” hieronder betekent geschikt om begeleid te beproeven, geen bewezen B1-validatie.

| ID | Inhoud / antwoordvorm | Oordeel over tiers 1–5 en aandachtspunt |
|---|---|---|
| a.mul | Tafels, getal | Bruikbaar; overlap tussen tiers en algemene strategiehint, D05 |
| a.divide | Exact delen, getal | Bruikbaar; inverse relatie; bespreek “deeltal” zo nodig |
| a.missing | Ontbrekende factor, getal | Bruikbaar; controle via delen sluit aan |
| a.remainder | Volle groepjes en rest, twee velden | Bruikbaar; rest nul expliciet toegestaan; context kan alleen rest of extra groep vragen |
| a.context | Bewerking kiezen, getal | Bruikbaar; hogere tiers meerstaps en overbodige gegevens bewust observeren |
| a.order | Bewerkingsvolgorde, getal | Bruikbaar; haakjes en links-rechtsregel correct |
| b.recognize | Strook/getallenlijn, breuk | Bruikbaar; geheel en gelijke delen essentieel; visuele afleesbaarheid toetsen |
| b.equivalent | Breuk met noemereis / ontbrekend getal | Bruikbaar; specifieke antwoordvorm vereist, niet automatisch vereenvoudigen |
| b.simplify | Vereenvoudigde breuk | Bruikbaar; “zo ver mogelijk” en feedback passen |
| b.compare | Vergelijkteken | Bruikbaar; meerdere strategieën; mobiele tekeninvoer observeren |
| b.order | Reeks met puntkomma | Bruikbaar; decimale komma niet als separator gebruiken |
| b.add | Breuk optellen | Bruikbaar; hint algemeen, onderscheid gelijke/ongelijke noemers observeren |
| b.subtract | Breuk aftrekken | Bruikbaar; verschil en vereenvoudiging correct, idem hint |
| b.quantity | Breuk van hoeveelheid | Bruikbaar; eerst delen door noemer; ook meer dan één geheel |
| c.read | Tabel aflezen, getal | Bruikbaar; verschil met teken en eerste x bij gelijke extremen expliciet |
| c.fill | Tabel aanvullen | Voorwaardelijk bruikbaar; hint sluit niet rechtstreeks aan, D01 |
| c.point | Punten in assenstelsel | Bruikbaar; coördinaten en tekens expliciet; touch/halve waarden testen |
| c.formula | Formule→tabel | Bruikbaar vmbo; negatieve en halve waarden, meerdere velden |
| c.graph | Tabel/schaal/punten/lijn | Voorwaardelijk bruikbaar; samengestelde taak en invoerbelasting, D04 |
| c.interpret | Grafiek aflezen/verandering | Bruikbaar; verschil met teken duidelijk, algemene hint D01 |
| rk.g.002 | Getalnaam↔cijfers, keuze/getal | Bruikbaar; samengestelde getalnamen en nulposities observeren |
| rk.g.003 | Gehele plaatswaarde | Bruikbaar; hergroeperen is zwaarder dan cijfer herkennen |
| rk.g.004 | Gehele getallen vergelijken/ordenen | Bruikbaar; gelijkheid en puntkomma expliciet |
| rk.g.005 | Gehele getallenlijn | Bruikbaar; labels, intervallen en tekstalternatief; telhulp telt als hulp |
| rk.g.006 | Geheel afronden | Bruikbaar; halve grens correct; eenheid expliciet |
| rk.g.007 | Plus/min-feiten en inverse | Bruikbaar; variatie bevat nul en ontbrekend getal; geen tijdnorm |
| rk.g.008 | Optellen | Bruikbaar; over tiental en compensatie; tiers mogen eenvoudige ankers bevatten |
| rk.g.009 | Aftrekken | Bruikbaar; aanvullen en controle met optellen sluiten aan |
| rk.g.036 | Decimale plaatswaarde | Bruikbaar; onderscheid cijfer en waarde, lege posities en eindnullen |
| rk.g.037 | Decimaal vergelijken/getallenlijn | Bruikbaar; aflezen/stap/plaatsing onderscheiden; plaatscursor is antwoord, geen hulp |
| rk.g.038 | Decimaal afronden | Bruikbaar; directe afronding, halve grenzen, doorschuiven en omgekeerde grensvraag |
| rk.g.039 | Decimaal plus/min | Bruikbaar; ongelijke schaal, lenen en ontbrekend getal; komma onder komma |
| rk.g.040 | Decimaal vermenigvuldigen | Voorwaardelijk bruikbaar; exacte producten goed, woord “schat” D03 |
| rk.g.041 | Decimaal delen | Bruikbaar; exact versus expliciete afronding duidelijk; deel van portie toegestaan |
| rk.g.042 | Machten van tien | Bruikbaar; plaatswaarde-effect in plaats van alleen “komma schuiven” |
| rk.g.043 | Breuk↔decimaal | Voorwaardelijk bruikbaar; vereenvoudiging/benadering onderscheiden; notatieclaim D02 |

## Concrete besliscriteria

Voor een **kleine begeleide proef**: alle betrokken rekenroutes en belonings-/herstelroutes werken; productiecontrole actueel; geen aangetoonde open productfout die correcte invoer afwijst of voortgang/beloning beschadigt. Docent kent T01 en D01–D05, gebruikt tijdelijk profiel en stopt bij een blokkade. Het beperkte GO geldt voor de geteste Chromium-route; een herhaling van T01 blokkeert de betrokken route onmiddellijk.

Voor **GO naar een bredere proef** moeten alle volgende punten afgetekend zijn:

1. Nul open blokkerende technische fouten: geen fout rekenantwoord, onbereikbare vaardigheid, verloren historie, verdwenen hintstatus of dubbele/onbevestigde beloning. Alle relevante geautomatiseerde controles slagen op de definitieve branch; productie komt overeen met de daadwerkelijk te beproeven versie.
2. Vijf bruikbare anonieme observaties, met ten minste twee basisschool- en twee vmbo-proefplaatsen en twee echte touchproeven. Geen deelnemer strandt door een technische fout. Een ontbrekende meting moet opnieuw worden uitgevoerd.
3. Minstens 4/5 begrijpen opdracht en invoer zonder docentuitleg (score 2). Hetzelfde terugkerende taal-/invoerprobleem bij twee deelnemers vereist een beoordeeld herstelvoorstel en hertest vóór die route wordt verbreed.
4. De hint is bij minstens 4/5 bruikbaar (score 1 of 2); opgelegde hintproeven tellen voor bruikbaarheid, niet als spontane hulpbehoefte. Elk hintprobleem dat verder werken onmogelijk maakt is opgelost of de route wordt expliciet uitgesloten en opnieuw getest.
5. Minstens 4/5 ervaren passende moeilijkheid, met afzonderlijk bewijs dat de snelle vmbo-leerling kan doorstromen en de ondersteuningsleerling een haalbare vervolgstap krijgt. Geen onterechte beheersingsclaim uit hulp of docenthulp.
6. Minstens 4/5 begrijpen resultaat en Rekenhuis-beloning na eigen verkenning; bij alle uitgevoerde beloningsroutes blijft saldo na herladen gelijk. D02 is inhoudelijk besloten voordat omzetnotatie als zelfstandig beheerst wordt gerapporteerd.
7. Duur per reeks vastgelegd. Streefwaarde maximaal acht minuten voor tien opgaven; twee overschrijdingen door bediening/taalonduidelijkheid vereisen herziening en hertest. Langzaam rekenen op zichzelf is geen technische afkeur. Schoolniveau, doelen en hulp worden bij tijdsinterpretatie betrokken.

**Beperkt GO** kan alleen voor concreet genoemde doelen/apparaten met geslaagde controles en een benoemde docentmaatregel. **NO-GO** bij een open blokkerende fout, ontbrekend herstelbewijs, niet-overeenkomende productieversie of niet-gehaalde criteria zonder begrensd en hertestbaar vervolg. Leg besluit, scope, datum, verantwoordelijke docent en vervolgactie vast; geen automatische publicatie of merge.
