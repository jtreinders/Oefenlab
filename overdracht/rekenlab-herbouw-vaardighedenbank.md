# Rekenlab — herbouw van de centrale ontwerpinventarisatie

Werkkaart: **Voorstel klaar, ter beoordeling**. Basis: main `88f3d64ef0b7cceb44b3b86cab79ce92df077fd6`, inclusief PR’s #50, #54, #57 en #61. Branch: `docs/rekenlab-herbouw-inventarisatie`. Deze opdracht volgt op de herkomstverklaring en de expliciete toestemming van de opdrachtgever om een nieuwe inhoudelijke inventarisatie te ontwerpen. Het eerdere [fase-37-verslag](rekenlab-fase37-centrale-vaardighedenbank.md) blijft als onderzoeksverslag bewaard; het ontbreken van de oude records blokkeert dit nieuwe ontwerp niet meer.

Er ligt nu een **nieuwe samenhangende ontwerpinventarisatie van 162 vaardigheden in vier domeinen**, met 44 kandidaatgeneratorfamilies. Alle definities, leerjaarplaatsingen, voorkennisrelaties en centrale koppelingen zijn eigen voorstellen voor inhoudelijke beoordeling. Zij zijn niet als officiële onderwijsnormen of als reconstructie van de verdwenen dataset gepresenteerd. Niets uit deze inventaris wordt door de site geladen.

## Leesroute

- [Volledige matrix](rekenlab-vaardighedenbank-ontwerp/matrix.md): alle 162 voorgestelde IDs, omschrijvingen, opgavensoorten, plaatsingsprofielen, voorkennis, families, huidige lokale koppelingen en bronankers.
- [Canonieke ontwerpdata](rekenlab-vaardighedenbank-ontwerp/vaardigheden.json) en [CSV-leesweergave](rekenlab-vaardighedenbank-ontwerp/vaardigheden.csv): ook voorbeelden en bewijsbeperkingen per vaardigheid.
- [Bronregister](rekenlab-vaardighedenbank-ontwerp/bronnen.md) en [kaderdekking](rekenlab-vaardighedenbank-ontwerp/dekking.md): onderscheid tussen normen, SLO-uitwerkingen en eigen ontwerp, inclusief doelen die proces- of schoolbewijs vragen.
- [Familiecatalogus](rekenlab-vaardighedenbank-ontwerp/families.md): 44 kandidaatfamilies, zonder nieuwe generatorcode.
- [Alle twintig bestaande koppelingen](rekenlab-vaardighedenbank-ontwerp/bestaande-koppelingen.json): huidige IDs en codefeiten bevestigd, centrale relaties voorlopig en gedeeltelijk.
- [Verschillenrapport](rekenlab-vaardighedenbank-ontwerp/verschillen.md), [datastructuur en onderhoud](rekenlab-vaardighedenbank-ontwerp/README.md), [testverslag](rekenlab-vaardighedenbank-ontwerp/controles.md).

## 1. Wat de actuele repository daadwerkelijk bevat

De 1.245 getraceerde bestanden van deze basis bevatten twintig geïmplementeerde Rekenlab-vaardigheden, 43 variantnamen, vijf vaardigheidsspecifieke tiers, drie technische modulefabrieken (`prototype.A/B/C`) en generatorversies 1.0.0/2.0.0. De gedeelde invoer ondersteunt `number`, `fraction`, `remainder`, `choice`, `sequence`, `table`, `coordinates` en `graph`. G1-routering, G2-inhoudsdekking en G3-herhaling/opslag/resultaatregistratie zijn aanwezig. Het [bron-LEESMIJ](../bronnen/rekenlab/LEESMIJ.md), [G2-document](../bronnen/rekenlab/g2-kalibratie.md), [G3-document](../bronnen/rekenlab/g3-herhaling-resultaten.md), actuele code en tests zijn opnieuw als uitgangspunt gebruikt.

De fase-37-documentatie bevat twintig geaudite lokale records met lege centrale verwijzingen; zij is geen lijst van 157 centrale vaardigheden. Andere wiskundelessen en Toetslab-banken hebben lokale doelen, maar geen bewezen centrale ID-relatie. Er is op deze main geen oorspronkelijke recordlijst met 152/157 vaardigheden, 348 doelen of 35 benoemde families. De broninventaris uit PR #61 is opnieuw tegen de nieuwe basis vergeleken; de aanvullende wijzigingen betroffen Rekenhuis-documentatie en de fase-37-analyse, geen nieuwe centrale dataset.

De twintig productie-IDs blijven exact:

`a.mul`, `a.divide`, `a.missing`, `a.remainder`, `a.context`, `a.order`, `b.recognize`, `b.equivalent`, `b.simplify`, `b.compare`, `b.order`, `b.add`, `b.subtract`, `b.quantity`, `c.read`, `c.fill`, `c.point`, `c.formula`, `c.graph`, `c.interpret`.

## 2. Officiële kaders, bronuitwerkingen en eigen ontwerp

De juridische basis voor de geactualiseerde kerndoelen is [Staatsblad 2026, 198](https://zoek.officielebekendmakingen.nl/stb-2026-198.pdf): artikel XI regelt de inwerkingtreding op 1 augustus 2026; het besluit kent overgangsrecht tot 1 augustus 2031. De PO-doelen staan in bijlage 1, de onderbouw-VO-doelen in de via artikel II F ingevoegde bijlage. De [SLO-publicatie uit 2025](https://www.slo.nl/publish/pages/22237/definitieve-conceptkerndoelen-rekenen-wiskunde-toelichtingsdocument.pdf) helpt bij de inhoudelijke toelichting. Haar historische titel bevat nog “concept”; daarom wordt de huidige wettelijke status niet uit die titel afgeleid.

Voor vmbo-bovenbouw zijn het [examenprogramma wiskunde](https://www.examenblad.nl/2027/vmbo-kb/documenten/examenprogramma-wiskunde-vmbo) en de [CvTE-syllabus voor examenjaar 2027](https://www.examenblad.nl/2027/vmbo-kb/documenten/syllabus-wiskunde-vmbo-2027) gebruikt. BB, KB en GL/TL zijn afzonderlijke routes. De syllabus beschrijft het CE-deel; het programma bevat ook SE-eenheden. Zo staat graafgebruik in WI/K/7, terwijl dat niet als volledig gespecificeerde CE-eenheid wordt behandeld. Formeler omgaan met verbanden en meetkunde mag niet stilzwijgend voor alle leerwegen dezelfde eis worden.

De [SLO-tussendoelen uit 2017](https://www.slo.nl/publish/pages/3176/tussendoelen-rekenen-wiskunde-po-2017_1.pdf) en [2F-concretisering uit 2011](https://www.slo.nl/publish/pages/2830/concretisering-referentieniveau-2f-rekenen.pdf) zijn professionele inhoudelijke uitwerkingen; hun voorbeelden en jaarverdeling zijn geen nieuwe wettelijke doelen. De eigen 162 records gebruiken een eigen meetbare afbakening. Alle record-bronrelaties heten daarom `partial_elaboration` en `provisional`. Een bevestigd bronanker bevestigt de vindplaats, niet de volledige of exacte dekking door een kleine vaardigheid.

De vier projectdomeinen blijven Getallen, Verhoudingen, Meten en meetkunde en Verbanden. De nieuwe kerndoelen zelf gebruiken daarnaast een andere groepering met concepten, denk-werkwijzen en wiskunde/wereld. [Domeinoverstijgende facetten](rekenlab-vaardighedenbank-ontwerp/dekking.md) voorkomen dat bijvoorbeeld modelleren, instrumentgebruik, redeneren of attitude door de vierdeling verdwijnen. Attitude, samenwerken, loopbaanoriëntatie en schoolbrede afstemming worden niet als automatisch beheerste of beloonbare sommen gemodelleerd.

## 3. Keuzes voor een samenhangende bank

Een vaardigheid heeft één afgebakende hoofdhandeling en een eigen ontwerp-ID. Een ander getal, leerjaar, verhaal of plaatje maakt geen extra vaardigheid. Daarentegen is “een breuk als getal begrijpen” inhoudelijk anders dan “een breuk van een gegeven hoeveelheid bepalen”; formule invullen is anders dan een formule opstellen. Het verschil tussen bewerkingskeuze, uitvoeren en contextinterpretatie wordt zichtbaar gehouden. De matrix benoemt grensgevallen, zoals oppervlakte versus omtrek, deel-deel versus deel-geheel, grafiek versus netwerk en tijd versus decimale notatie.

Voor sommige bestaande samengestelde taken worden meerdere kandidaten voorgesteld. `a.remainder` raakt rekenen met rest én restinterpretatie; `a.context` raakt modelkeuze én meerstapsrekenen. `c.graph` combineert tabel/schaal/punten/lijn. De bestaande lokale beheersing wordt niet naar alle voorgestelde onderdelen gekopieerd. Omgekeerd dekken `b.add` en `b.subtract` ieder maar een deel van twee nieuwe records voor gelijknamige/ongelijknamige bewerkingen. Dit is een expliciete veel-op-veel-crosswalk, geen alias- of migratietabel.

De 342 voorkennisrelaties zijn getypeerd en voorlopig: noodzakelijk voor een beschreven taakvariant, ondersteunend voor een mogelijke strategie, of diagnostisch als te toetsen hypothese. Hun voorwaarden blijven leesbare tekst; er is geen nieuwe uitvoerbare conditietaal. Het noodzakelijke deel bevat geen cyclus. Ondersteunende/diagnostische terugwijzingen zijn toegestaan, maar zijn geen automatische G1-routes. Een positieve thermometer kan bijvoorbeeld eerder worden gelezen dan een volledig negatief-getallenprogramma; de negatieve voorkennisvoorwaarde geldt alleen voor de negatieve variant.

De acht plaatsingsprofielen beschrijven eerste aanbod, consolidatie en latere herhaling. `po5` tot `po8` betekenen groep 5 tot 8; `vo1` tot `vo4` vmbo-leerjaar 1 tot 4. Alle plaatsingen zijn eigen planning, geen letterlijke SLO-jaardoelen of hard leerlingniveau. `basis` reserveert herstel van voorkennis van vóór groep 5 zonder jonge vormgeving of leeftijdsblokkade. Nieuwe complexe varianten worden niet automatisch toegelaten doordat een leerling een jaarlabel kiest.

De huidige vijf tiers en het features-contract blijven uitgangspunt voor een latere implementatie. Het ontwerp noemt moeilijkheidsdimensies, maar publiceert geen tweede niveauscore en geen 162 × vijf ongeteste tiernormen. Per toekomstige bouwronde moeten variant-tier-toelating, inhoudelijke bewijsstructuren, diagnostiek en antwoordcontrole eerst concreet worden gekalibreerd. De reeds in fase 37 gevonden verschillen bij b.equivalent/b.simplify blijven daarvoor open; deze documentatie wijzigt die code niet.

## 4. Prioriteiten en afzonderlijke beslissingen

| Bouwronde na inhoudelijke beoordeling | Begrensde inhoud | Hergebruik en te controleren risico |
|---|---|---|
| 0 | Beoordeel scope/IDs, plaatsingsprofielen, voorkennis en de twintig kandidaatcrosswalks; leg besluiten vast | Alleen catalogusonderhoud. Geen import in `skills.mjs`, geen historische beheersing overzetten |
| 1 | Getalbegrip, plaatswaarde, optellen/aftrekken en rekenbetekenissen in Getallen | Bestaande numerieke corrector, rational-helpers, choice/sequence; nog niet gemeten voorvaardigheden gaan vóór nieuwe samengestelde contexten |
| 2 | Breuk-/decimaalrelaties, breukoperator/inverse, basisverhoudingen en procenten | Bestaande breukmodellen, number/fraction/table; behoud gevraagde vorm en exacte antwoorden. Huidige B eerst kalibreren bij bekende descriptorverschillen |
| 3 | Eenheden, meetinstrumenten, tijd/geld en rechthoekige maten; parallel eenvoudige data/diagrammen | Eerst antwoorden met voorgeschreven eenheid. Klok-, meet- en diagramweergave/accessibiliteit apart ontwerpen; geen fysieke centimeters uit pixels |
| 4 | Breder meten/meetkunde, samengestelde grootheden en gegevenskritiek | Geometrische modellen vragen nieuwe validatie. Grafiektolerantie 0,12 niet hergebruiken als algemene meetkundige marge |
| 5 | Beoordeelde vmbo-verdieping: vergelijkingen, niet-lineaire verbanden, driehoeken, statistiek/kans en grafen | Verschillen BB/KB/GT, nieuwe presentaties en procesbewijs eerst begrenzen. De huidige lineaire grafiekcorrector is geen niet-lineaire teken- of graafcorrector |

Dit is een afhankelijkheidsvolgorde, geen automatische implementatieopdracht. Nieuwe antwoordtypen met eenheden, constructie-invoer, toelichting of symbolische algebra vragen een afzonderlijk voorstel. De kandidaatfamilies noemen waar bestaande antwoordtypen zouden kunnen volstaan; voor een volledige meting van redeneren/instrumentgebruik zijn vaak docentobservatie of aanvullende invoer nodig.

## 5. Beperkingen en beoordeling

“Volledige inventarisatie” betekent hier dat alle voorgestelde records in dit ontwerp benoemd en opgeslagen zijn, de vier domeinen samenhangend zijn uitgewerkt en brede doelen ook als proces-/schooltaak zichtbaar blijven. Het betekent geen onafhankelijke didactische certificering, volledige examenvoorbereiding, officiële jaarlijkse leerlijn of bewezen 1F/1S/2F-beheersing. De grove bronankers moeten vóór opname van een vaardigheid in productie op subonderdelen, leerweg en voorbeelden/niet-voorbeelden worden beoordeeld.

Bijzondere reviewpunten zijn: paraat tafelbewijs versus berekenen; gecombineerd optellen/aftrekken versus twee aparte centrale handelingen; negatieve/deelbare/niet-deelbare varianten; wetenschappelijke notatie en gewogen gemiddelden als te beoordelen eigen verdieping; KB/GT-afbakening van Pythagoras/goniometrie en niet-lineaire taken; tijd-/eenheidsinvoer; fysieke metingen en constructies; kansverwachting en datarepresentaties; een eigen valide bewijsprofiel per toekomstige vaardigheid. Er worden geen experimentele enginepercentages of aantallen goede antwoorden als onderwijsnorm voorgesteld.

Graag beoordeling van de inhoud, overlapbesluiten, bronrelaties, jaarprofielen, familiegrenzen en bouwvolgorde. De ontwerpdata staan nu in versiebeheer en kunnen gericht per ID worden besproken. Productie-import, splitsing/migratie, nieuwe generatorcode en publicatie blijven aparte vervolgbesluiten. Resultaatcontract 1.0, Rekenhuis en de twintig huidige skillIds blijven ongewijzigd.
