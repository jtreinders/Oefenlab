# Technische vervolgplanning — acht 4J-vaardigheden

Voorbereiding, geen activering. Bronnen: #416, #417 en de onafhankelijke review
#419 (`bouwronde4j-review/review.json`). Alle 40 broncellen hebben bron-GO;
productieacceptatie blijft afzonderlijk. Gebruik de definitief vrijgegeven 4K-
architectuur als basis; bij een 4K-NO-GO eerst die blokkade sluiten.

## Gemeenschappelijke aansluiting

Distribueer de canonieke 4J-maker deterministisch via de bestaande bronbouw.
Voeg één façade-adapter toe die de bestaande RNG en rationale kern blijft gebruiken.
Registreer concrete IDs/varianten/tiers/voorkennis; geen aliases van oude IDs of
migratie van b.*, a.* of rk.v.*-beheersing. Bevries vóór uitbreiding het 2.9.0-
cohort en zijn vraagmodellen/sessies; een volgende minorversie pas na acceptatie.

G1 houdt de bestaande promotiestreak en gerichte voorvaardigheidroute. Splits
per vaardigheid recente prestatie op de huidige tier van cumulatieve bewijseisen.
Definieer expliciete signalen voor werkelijk bevraagde tierstructuren en vormen,
minimumtier, twee verschillende inhouden en verval. Die minima zijn een voorstel,
geen automatisch didactisch besluit. De lagere uitgiftetier blijft lager bewijs;
T5-uitkomsten bewijzen ontbrekende T1–T4-handelingen niet vanzelf. G3 vraagt verse
signalen plus de bestaande zelfstandige referentietiercontrole. Geen onbeperkte
voorrang, verlies van afgebroken sessies of tweede eerste-beheersingsfeit.

Behoud veldspecifieke feedback, eerste antwoord, hulpstatus, drie hints,
verbeterlog, conceptinvoer en het bestaande resultaatcontract. Alle vereiste
antwoorddelen zijn een EN-voorwaarde. Neem het volledige 4J-antwoordcontract
mee; vlak `fraction`-voorwaarden niet af tot waarde-equivalentie.

| ID | Generator en antwoorden | G1 en G2/G3-bewijs | Interface en voornaamste risico | Vereiste gerichte tests |
|---|---|---|---|---|
| rk.g.012 | `product` en `deelproducten`; totaal plus variabel aantal numerieke deelproducten | Voorkennis a.mul en rk.g.003; signalen voor schaal, overdracht, twee factoren, interne nul, drie delen. Kale productroute en gegeven splitsing onderscheiden | Bestaande meerledige velden; labels wisselen met nulposities. Gegeven splitsing bewijst geen zelfgekozen algoritme | Alle tien tier/vormcellen; gegarandeerde overdrachten onafhankelijk tellen; nulposities; elk deel verplicht; wisselende veldlengte bij herstel |
| rk.g.014 | `quotiënt` en `controle`; T5 eerst tussenwaarde, daarna quotiënt en eventueel terugproduct | Voorkennis a.divide; nulquotiëntpositie, interne deelrest, tweecijferige deler en samengestelde start apart. Terugproduct alleen geeft geen credit | Bestaande sequencevelden. Controle staat deels al in prompt; die mag zelfstandig quotiëntbewijs niet vervangen | Exact deelbaar; nul in quotiënt; beide T5-bewerkingen; tussenwaarde niet publiek weggeven; fout quotiënt met juist teruggetal afwijzen |
| rk.g.022 | `deelbaar` met rest én 1/0-besluit per deler; `volgend-veelvoud` met inclusieve grens | Voorkennis a.remainder; signalen voor delergroepen 2/5/10, 3/9, 4/8, 6/12 en dubbele deler. Geen claim over gekozen deelbaarheidsregel | Nummer-/besluitvelden met deler in label. Twee delers moeten apart worden beoordeeld | Rest nul en d−1; grens zelf al veelvoud; dubbele delers met verschillende besluiten; ja/nee zonder rest faalt; blindepatroonproeven |
| rk.g.023 | `grootste-deler` en `kleinste-veelvoud`; numeriek uiterste | Voorkennis rk.g.022 na diens activering. Ggd en kgv per tier; gedeelde factor, coprime, drie waarden en context aantoonbaar | Bestaand getalveld. T1-min/max is legitiem, maar geen algemeen procedurebewijs; T2-ratiolek mag niet terugkeren | Eigen brute-force oracle; vijf gerepareerde basisparen; alle drie waarden nodig; niet-minimaal/grootst antwoord fout; context eenheid; teken/nulvoorwaarden |
| rk.g.026 | `naar-breuk` met voorgeschreven noemer; `naar-gemengd` met teken, gehelen en vereenvoudigde echte rest | Voorkennis b.recognize/b.simplify; beide omzettingen, rest nul, verkleinbare rest en negatief geheel teken afzonderlijk | Uitbreiding van **centrale** samengestelde antwoorddelen nodig: getal, breuk met vaste noemer, breuk met vereenvoudiging. Eén waardesequence is onvoldoende | Gelijkwaardige maar verkeerde noemer fout; 0/1-rest; irreducibiliteit; teken geldt voor geheel+rest; negatieve gemengde invoer; drie velden bij herladen |
| rk.g.033 | `product` en `herhaling`; exacte breukwaarde, bij T5 aantal apart | Voorkennis a.mul/b.recognize; eenheids-/onechte/gemengde waarde, nul herhalingen en gecombineerd aantal. Geen credit voor v.006/v.008 | Sequence met rationale getallen; vaste liter in contextlabel. Niet als algemene schaalfactor registreren | Nul herhalingen; uitkomst boven één; beide T5-aantallen nodig; equivalentie; dubbele credit uitgesloten; negatieve invoer waar niet toegestaan |
| rk.g.034 | `product` en `ontleden`; fractioneel product, teller-/noemerproduct apart | Voorkennis b.equivalent en na aansluiting rk.g.012/rk.g.026. Signalen voor verkortbaar, onecht/gemengd, teken/nul. Ontleden is gegeven structuur | Bestaande rationele velden; negatieve breuken volwaardig invoerbaar. Product alleen bewijst geen zelfgekozen kruislings verkorten | Geen vaste uitkomst 1 in verkorttier; nulproduct; twee negatieve factoren; verwisselde teller/noemer; alle drie delen verplicht; gelijkwaardige breuken |
| rk.g.035 | `quotiënt` en `omkeerfactor`; omgekeerde deler plus quotiënt | Voorkennis b.equivalent/rk.g.026/rk.g.034. Signalen voor niet-geheel quotiënt, onecht/gemengd en teken/nul. Geen algemene hoe-vaakclaim | Bestaande rationele sequencevelden. Hint 2 geeft omkeerstap al: altijd geholpen. Geen niet-nulnoemer via UI veronderstellen | Nul deeltal; deler nooit nul; alleen tweede breuk omkeren; negatief delen; factor alleen onvoldoende; volledige laatste hint; equivalente uitkomsten |

## Acceptatievolgorde

1. Neem bronhashes en veertig #419-tieroordelen over in een integratiematrix;
   laat de nieuwe signalen en claimgrenzen onafhankelijk beoordelen. Geen bron-GO
   omzetten in een onbeperkte procedureclaim.
2. Bouw en toets het centrale samengestelde contract voor g.026 geïsoleerd;
   bewijs dat oude numerieke sequences en historische antwoorden identiek blijven.
3. Sluit per afhankelijkheidsvolgorde .012/.014/.022/.026 aan; daarna .023/.033/
   .034/.035. Eén technische architectuur, geen activering van gedeeltelijk
   geaccepteerde cohortleden.
4. Hergebruik de onafhankelijke zichtbare-promptorakels van #419 en herhaal de
   oorspronkelijke #370-herstelankers, ratioaanval, overdrachtsgarantie en alle
   verplichte veldmutaties. Voeg echte plannertrajecten toe voor bevordering,
   terugval, verval, G3, gemengde selectie, onderbreken, export en ontvanger.
5. Gerichte Chromium/WebKit 390/1280: elk wisselend veldtype, toetsenbord, hints,
   eerste antwoord, fouten verbeteren, concept-/opslagherstel, labels en geen
   overloop. Test de samengestelde fractievoorwaarden ook via de worker.
6. Snelle set en beide bouwcontroles; één volledige bestaande historische
   workflow op de stabiele kandidaat, binnen bestaande limieten. Bestaande 61
   IDs en 2.9.0-sessies bevroren behouden; Rekenhuis/economie niet veranderen.

Open integratierisico's: een voorgeschreven tussenstap is geen zelfstandige
strategiekeuze; een equivalent totaal is onvoldoende voor een expliciete notatie-
opdracht; G3 mag oude signalen niet hergebruiken; een oude generatorversie mag
geen nieuwe IDs toelaten; vaste-ratio- en nulpatronen moeten opnieuw worden
getoetst na adapterbouw. De acht bronkandidaten kunnen technisch worden voorbereid,
maar mogen pas starten vanaf een daadwerkelijk vrijgegeven 4K-basis.
