# Weerlab A4c — ontwikkelronde 6 november 2026

Basis: actuele GitHub-main `31f3ae3`, inclusief publicatiecontrole #346.
Open concepten #308–#310 bekeken: archief/beeldcontrole/implementatiekader, geen
noodzakelijke voorgangers. Andere open PR's betreffen andere labs.
Geen hostingwijziging of handmatige publicatie.

## A — prestaties

De Amazone tekent dezelfde 54 basisplanten vooraf in een lokale verliesvrije PNG
van circa 824 KiB. `tests/maak-sprite-atlas.py` kan deze opnieuw genereren uit de
bestaande Canvas-tekenaars. Alle 32 kronen, 12 reuzen, 6 palmen en 4 bloeiende
kronen behouden hun vorm, kleur, bladmozaïek en nevelniveaus. Bij een ontbrekende
of onleesbare atlas gebruikt de generator de oorspronkelijke tekenfuncties.

De compositiecache bewaart maximaal vier resultaten en deelt ook lopende
verzoeken; een mislukte opbouw wordt verwijderd zodat opnieuw proberen kan.
Cachegebruik vernieuwt de positie (LRU). Zeven tijdelijke 1600×900-canvassen zijn
vervangen door één telkens volledig gereset canvas; na export wordt dit geleegd.
Het hoogteveld blijft gedeeld. Weerlagen blijven buiten deze generator.

Dezelfde Chromium-instantie, 390×1000, schaal 1, reduced motion, afwisselend oude
en nieuwe modules, zonder gelijktijdige browserproeven:

| Meting | Voor | Na |
| --- | --- | --- |
| Koude generator, twee runs | 1588 / 1440 ms | 972 / 1032 ms |
| Gemiddelde | 1514 ms | 1002 ms (34% korter) |
| Vegetatie | 729 / 695 ms | 250 / 288 ms |
| PNG-export | 168 / 159 ms | 153 / 161 ms |
| Beelddecodering | 73 / 65 ms | 73 / 61 ms |
| Cacheherhaling | 0–0,1 ms | 0 ms |
| JS-heap (momentopname) | 19,4–19,6 MiB | 34,9–35,1 MiB |
| Chromium-RSS, incl. hulpprocessen | 609–611 MiB | 578–582 MiB |

Heap is geen geforceerde-GC-meting en bevat tijdelijke strings en objecten;
RSS is geen afzonderlijke GPU-meting. Geen bewijs van stabiel heapverbruik of
lekvrijheid, geen fysieke telefoonbenchmark. De atlas kost extra download en
decodeergeheugen. Alle zeven PNG-hashes zijn voor/na identiek: geen verlies van
beeldkwaliteit. Ruwe metingen staan naast dit document. Een eerste ongewijzigde
run zonder instrumentatie gaf 1389 / 1428 / 1448 ms; absolute tijden blijven
belastingsafhankelijk. Gefaseerde terreinweergave is onderzocht maar niet
ingevoerd: de grootste winst komt zonder tijdelijk incompleet bosbeeld.

Wetenschappelijke kern, landschapskeuzes, fallback en animatiebeleid blijven
behouden. Node-suites, structuur en sitecontrole zijn uitgevoerd; de sitecontrole
meldt alleen de bestaande Meetlab-leerhulpwaarschuwing. Browserresultaten en PR's
worden hieronder na afronding bijgewerkt.

Definitieve A-controle: alle negen Node-suites slagen (kern 1241 controles;
8/8/4/8/11/5/4/5 aanvullende tests). Regionale browsermatrix 18 geslaagd,
0 mislukt; Firefox/WebKit ontbreken (2 overgeslagen). `panorama-browser.py`
vergelijkt 70 lagen, inclusief gematigd op 0/1500/3000 m en alle regioseizoenen:
alle hashes gelijk. De zeven fallbacklagen zijn eveneens gelijk; gelijktijdige
aanvragen retourneren dezelfde compositie. PR: #353.

## B — architectuur en eerste waterbalans

Technisch ontwerp vooraf vastgelegd in `ONTWERP.md`, daarna afzonderlijke pure
kern en onderwijsprofielen voor Amazone/Sahara. Zeven Node-testgroepen slagen,
inclusief 48 grenscombinaties × 60 dagen, massabalans per dag en over de reeks,
uitdroging, overstroming, sneeuw/dooi, ongeldige invoer en determinisme.
De kern behoudt de vier voorraden; somfouten blijven onder 10⁻⁸ mm.
Begroeiing verdeelt in deze eerste kern bodemverdamping en transpiratie; zij
verhoogt de opgelegde verdampingsvraag niet. Geen vocht-klimaatterugkoppeling.
De oorspronkelijke 1241 kerncontroles, structuur- en sitecontrole slagen.
Deze stap is nog niet aan de interface gekoppeld.

PR #353 gemergd als `63bca73`; mergecommit en beide tekenmodules op main
gecontroleerd. Lichte GitHub-CI groen; browser/zip bewust overgeslagen in CI.

PR #354 gemergd als `538ad7f`, na groene CI en opnieuw gecontroleerde main;
modelbestand op main gelijk aan de geteste branch.

## C/D — proceslaag en onderzoek voor Amazone/Sahara

Werkende proef via `wereld.html?proef=waterbalans#regio=amazone` of `sahara`.
De normale regiopagina heeft een expliciete proeflink. Neerslag, vegetatie en
doorlatendheid zijn afzonderlijk instelbaar; kiezen van een andere variabele
herstelt de vorige afwijking. Beide 30-daagse reeksen beginnen gelijk. Dagkiezer,
voorraadtabel, sluitende balans, proces- en categorieschakelaars, pauze/hervatten,
reduced motion en opslag in het bestaande `weerlab_v1.atlas` werken.

De afzonderlijke SVG-proceslaag verandert het landschap niet. Regen en de
waterstromen volgen dagfluxen; nulfluxen zijn verborgen. Condensatie is een
schematische pijl bij opgelegde neerslag, geen berekende wolkenvorming. Een
veranderde bosbedekking is een gedachte-experiment; zichtbare bomen zijn decor.

Drie nieuwe Node-testgroepen en de zeven modeltestgroepen slagen. Browsertest
op 390/768/1280: zes regio/breedtecombinaties geslaagd, plus corrupte/geblokkeerde
opslag. Echte toetsenbordpijlen, werkvormwissels, herladen, onafhankelijke
procesfilters, pauze/herladen/hervatten en wisselende reduced-motionvoorkeur
getest. DOM-identiteit van het landschap blijft behouden bij modelwijzigingen.
Screenshots van modelbediening en proceslaag gemaakt en mobiel visueel bekeken;
na beoordeling tabellen vast ingedeeld zodat alle kolommen op de telefoon passen.

PR #355 gemergd als `6f13aa5`; bronmodule en atlaskoppeling op main gecontroleerd.

## E — onderzoeksopdrachten

Zes opdrachten, twee per niveau: herkennen/beschrijven, verklaren/vergelijken,
onderzoeken/modelleren. Voorspelling vastleggen, proef klaarzetten, zelf één
schuif wijzigen, tabellen vergelijken en een inhoudelijke verklaring kiezen.
Een verkeerde voorspelling wordt gebruikt voor reflectie; de verklaring bepaalt
de inhoudelijke feedback. Hints, volgende en behoud van keuzes werken zonder
score of beheersingsclaim. Vochtterugkoppeling wordt expliciet als ontbrekend
onderzocht, niet uit een ongewijzigd regencijfer ontkend.

Drie nieuwe Node-testgroepen slagen. Browser: alle zes opdrachten in beide
regio's op drie breedtes, verkeerde en juiste verklaringen, hints, proef
klaarzetten, herladen en antwoordbehoud geslaagd (36 opdrachtuitvoeringen).
Geen scriptfouten; screenshots per regio/breedte gemaakt. De verklaringopties
zijn radioknoppen met volledige tekst, zodat mobiel geen lange keuzelijsttekst
wordt afgekapt. Structuur- en algemene controle slagen.

PR #356 gemergd als `e7fb5d3`; didactiekmodule op main gecontroleerd.

## Uitbreiding — Griekenland, Canada en Groenland

Na de werkende Amazone/Saharaproef zijn zes zomer-/winteronderwijsprofielen
gebouwd. De seizoenen zijn onafhankelijke 30-daagse scenario's, geen doorlopend
gekalibreerd jaar. Griekenland toont droge zomer/natte winter. Canada heeft
sneeuwopslag en dooi; temperatuur is daar een extra schuif voor sneeuw/regen en
smelt, niet voor verdamping. Het Canadese proefbeeld leest de dagsneeuwvoorraad;
de gewone maandweergave blijft ongewijzigd beschikbaar zonder proefparameter.

Groenland: binnenland ijskap; standaard ook zomers onder nul. Alleen neerslag en
temperatuur instelbaar. Geen bodem, begroeiing of grondwater onder de ijskap
verzonnen. Voorraad = voorbeeldseizoenssneeuw; een warm experiment kan die
smelten, maar rekent niet aan oud landijs, sublimatie, smeltenergie of ijsstroming.
Zes extra sneeuwopdrachten vervangen daar en in Canada de bodem-/bosopdrachten.
Bevrorenbodemprocessen ontbreken expliciet, ook in Canada.

Alle twaalf Node-suites slagen; oorspronkelijke kern 1241 controles. De regionale
suite heeft nu acht groepen, opdrachten vier. Seizoensbrowsertest: 18 scenario/
breedtecombinaties geslaagd, plus positieve-temperatuurdooi, nulflux na uitputting,
Canadese beeldkoppeling, koude-regio-opdracht, opslagbehoud en gewone jaarroute.
Geen script- of assetfouten. Screenshots van alle 18 scenario's gemaakt;
Canadese winter op mobiel bekeken. Structuur en algemene controle slagen.

PR #357 gemergd als `c61b138`; profielen en atlas op main gecontroleerd.

## F — vergelijken en eindregressie

De proefvergelijking toont beide landschappen naast elkaar (op een telefoon
onder elkaar) en twee onafhankelijke 30-daagse onderwijsmodellen. De linker
instellingen volgen het hoofdonderzoek; rechts zijn seizoen en één variabele
apart bedienbaar. Neerslag, verdamping, vegetatie, bodemvocht, afvoer, sneeuw en
opslag worden vergeleken. Beginvoorraden en modelaannames staan expliciet bij
de vergelijking. De bestaande klimaatgemiddelden blijven apart beschikbaar.
Instellingen rechts blijven behouden als die regio later hoofdonderzoek wordt.

De eindcontrole bewaart ook inhoudelijke feedback bij pauze, herladen en
werkvormwissels. Veranderde modelinstellingen maken een oud oordeel ongeldig,
ook wanneer de wijziging vanuit de rechterkant van een vergelijking komt.
Feedback wordt uitsluitend als tekst hersteld, nooit als HTML uit opslag.
Definitieve testresultaten, screenshots en PR-overzicht volgen hieronder.

Definitieve resultaten en screenshots: [EINDRAPPORT.md](EINDRAPPORT.md).
PR #358 rondt vergelijking en eindregressie af; alle lokale matrices slagen.
De definitieve drierunsmeting is 1580 → 1115 ms (29,4% korter); heap na GC vrijwel
gelijk, RSS circa 2% hoger. Deze meting gaat vóór de eerste tweerunsvergelijking.
