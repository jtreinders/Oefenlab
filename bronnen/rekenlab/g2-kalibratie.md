# G2 — tierdescriptoren en inhoudelijk bewijs

Status: **ter controle — G2**. De descriptoren en dekkingsregels zijn vóór implementatie vastgelegd en vervolgens met de tests gecontroleerd. Basis: main `3865f9b`, inclusief PR #50. De fase-2-audit stelde de fouten vast; de opdracht van 21 oktober 2026 breidt de eerdere A-scope expliciet uit naar alle twintig bestaande vaardigheden. Dat is een goedgekeurde uitbreiding, geen inhoudelijke tegenspraak. Geen dubbele implementatie aangetroffen. De gewijzigde bestanden van Rekenhuis #51/#52 en Presentatielab #53 zijn op overlap gecontroleerd. Tijdens oplevering zijn #52/#53 samengevoegd; main `6b44bdf` is zonder conflicten opgenomen. De Rekenlab-bronnen bleven daarbij gelijk. Doelgroepcontext: groep 5–8 en vmbo 1–4 met ontbrekende basiskennis; de tiers zijn geen leeftijdslabels.

Deze tiers beschrijven opgaven binnen één vaardigheid. Zij zijn geen leerjaren, algemene leerlingniveaus of 1F/1S/2F-koppeling. Strategie betekent hier een aangeboden rekenverband; een eindantwoord bewijst niet welke strategie de leerling werkelijk gebruikte en ook geen automatiseringssnelheid.

## Vijf tiers per vaardigheid

| skillId | Tier 1 | Tier 2 | Tier 3 | Tier 4 | Tier 5 |
|---|---|---|---|---|---|
| a.mul | Tafels 1/2/5/10 | Cumulatief +3/4 | Cumulatief +6/8 | +7/9, gemengd | Bekende tafels toepassen met grotere factoren en splitsverbanden |
| a.divide | Omgekeerde ankerfeiten | Uitgebreide tafels | Gemengde inverse verbanden | Groter quotiënt via splitsen | Grotere deeltallen en schaalverbanden, exact deelbaar |
| a.missing | Ontbrekende factor links/rechts, ankers | Nieuwe tafels | Gemengde inverse verbanden | Grotere producten ontleden | Tafel- en schaalverbanden toepassen; positie alleen is geen inhoudsdekking |
| a.remainder | Volle groepjes plus rest | Gevarieerde delers en rest | Rest versus extra verpakking | Overgebleven aantal versus benodigde containers | Contextinterpretatie met grotere aantallen |
| a.context | Rechtstreeks totaal/per groep | Bewerking kiezen | Relevante/overbodige gegevens | Twee bewerkingen | Twee bewerkingen met selectie van gegevens |
| a.order | Twee bewerkingen, plus en maal/haakjes | Aftrekken en maal/haakjes | Delen met gehele uitkomsten | Drie bewerkingen | Haakjes, plus, min, maal en delen combineren |
| b.recognize | Helften/derden/kwarten, strook/lijn | Vijfden/zesden | Minder gangbare noemers en eenheidsbreuk versus niet-eenheidsbreuk | Geheel plus deel | Breuken boven 1 met meerdere eenheden |
| b.equivalent | Uitbreiden/ontbrekende teller | Grotere uitbreidingsfactor | Ook ontbrekende noemer | Herleiden en uitbreiden | Verschillende gelijkwaardige notaties en ontbrekende componenten |
| b.simplify | Gemeenschappelijke factor 2 | Factor 2/3/5 | Enkelvoudige versus samengestelde factor | Ook onechte breuken | Gevarieerde samengestelde factoren, volledig reduceren |
| b.compare | Gelijke noemer/teller | Eenvoudige verschillende noemers | Ook vergelijken met 1/2 of 1 | Breuken boven 1 | Verschillende vergelijkingsstructuren met onechte breuken |
| b.order | Unieke waarden, gelijke noemer | Gelijke teller of noemer | Ordenen rond 1/2 en 1 | Verschillende noemers en onechte breuken | Gemengde vergelijkingsstructuren, geen dubbele waarden |
| b.add | Gelijknamig of eenvoudige verwante noemers | Veelvoud als gemeenschappelijke noemer | Verwante versus onderling ondeelbare noemers | Uitkomst boven 1 mogelijk | Meerdere gelijknamig-maakstructuren, operanden wisselen |
| b.subtract | Gelijknamig, niet-negatief | Verwante noemers | Verschillende gelijknamig-maakstructuren | Ook onechte breuken | Herleiden en aftrekken, niet-negatieve uitkomst |
| b.quantity | Eenheidsbreuk van deelbare hoeveelheid | Niet-eenheidsbreuk | Eerst delen, dan vermenigvuldigen | Selecteren in verschillende contexten | Ook schaalfactor boven 1 voor passende hoeveelheden, geen gebroken personen |
| c.read | Waarde in tabel | Twee waarden vergelijken | Grootste/kleinste vinden | Ongelijke x-stappen | Niet-lineaire meetgegevens aflezen en vergelijken; geen extrapolatie |
| c.fill | Regelmatig positief verband | Ontbrekende tussenwaarde | Ook dalend verband | Ongelijke x-stappen | Lineaire regel afleiden met negatieve startwaarde |
| c.point | Eén/twee gehele positieve punten | Grotere positieve coördinaten | Ook negatieve gehele waarden | Negatieve waarden en andere schaal | Halve coördinaten en verschillende kwadranten |
| c.formula | Recht evenredig | Positieve startwaarde | Ook negatieve startwaarde | Ook dalende lijn en ongelijk verdeelde x | Eenvoudige halve coëfficiënten en negatieve x |
| c.graph | Recht evenredig, vier punten | Positieve startwaarde | Ook negatieve startwaarde | Dalende lijn, andere x-waarden | Halve coëfficiënten en gemengde x; dezelfde vier beoordelingsonderdelen |
| c.interpret | Waarde/groei per stap | Waarden vergelijken | Stijgen/dalen en getekende waarden | Verandering over interval | Getekende waarden en verandering over ongelijk/decimaal interval |

Eerdere tafelkennis blijft in hogere tiers beschikbaar. Een gerichte basisherhaling van een ontbrekende tafel krijgt maximaal haar eigen basistier en kan daardoor geen hoger-tier-bewijs opleveren. De bestaande technische invoervormen blijven behouden. Alleen bestaande strook/getallenlijn worden naar meerdere eenheden uitgebreid; tekstalternatieven blijven aanwezig.

## Features en bewijs per skillId

Alle nieuwe opgaven registreren binnen het bestaande `features`-object: getalgebied, bewerkingen, denkstappen, aanbevolen strategie, conceptuele structuur, presentatie/representatie, contextcomplexiteit en voorkennis. `contentKey` identificeert de wiskundige gegevens zonder verhaal of presentatie; `coverageKey` identificeert de essentiële structuur. Een andere naam, contextzin, onbekend-positie of volgorde van invoer telt op zichzelf niet als nieuwe inhoud.

Voor nieuwe beheersingsclaims gelden naast de bestaande G1-drempels de onderstaande voorlopige minima binnen het relevante recente bewijsvenster. Alleen juiste eerste antwoorden zonder hint tellen voor inhoudsdekking. De minima zijn per skillId configureerbaar via `coveragePolicies`; dit zijn geen officieel gevalideerde onderwijsnormen.

| skillId | Minimaal verschillende inhoudssleutels | Minimaal essentiële structuren | Wat telt als structuur |
|---|---:|---:|---|
| a.mul | 6 | 2 | Tafelgroepen; openstaande vermoede tafelhiaten blokkeren nieuwe beheersing |
| a.divide | 4 | 2 | Tafel-/schaalinverse versus deelbaar splitsverband |
| a.missing | 4 | 2 | Tafel-/schaalinverse versus groter splitsverband, niet vraagtekenpositie |
| a.remainder | 4 | 2 | Quotiënt/rest, alleen rest, naar boven afronden |
| a.context | 4 | 2 | Totaal, per groep, overgebleven totaal, meerstapsverdeling |
| a.order | 4 | 2 | Verschillende bewerkingsstructuren; haakjes veranderen werkelijk het antwoord |
| b.recognize | 4 | 2 | Eenheidsbreuk, niet-eenheidsbreuk, onechte breuk; modelkeuze is afzonderlijke presentatie |
| b.equivalent | 4 | 2 | Uitbreiden, ontbrekende teller, ontbrekende noemer |
| b.simplify | 4 | 2 | Enkelvoudige versus samengestelde gemeenschappelijke factor |
| b.compare | 4 | 2 | Gelijke noemer, gelijke teller, ijkpunt, ongelijknamig |
| b.order | 4 | 2 | Gelijke noemer/teller versus ijkpunt/ongelijknamig; richting alleen telt niet |
| b.add | 4 | 2 | Gelijknamig, veelvoudnoemer, gedeelde factor, onderling ondeelbare noemers |
| b.subtract | 4 | 2 | Gelijknamig, veelvoudnoemer, gedeelde factor, onderling ondeelbare noemers |
| b.quantity | 4 | 2 | Twee van: eenheidsbreuk, niet-eenheidsbreuk, schaalfactor boven 1 |
| c.read | 4 | 2 | Aflezen, verschil, uiterste waarde |
| c.fill | 4 | 2 | Stijgend/dalend of gelijke/ongelijke x-stappen |
| c.point | 4 | 2 | Verschillende teken-/kwadrantstructuren; schaal en aantal punten apart geregistreerd |
| c.formula | 4 | 2 | Evenredig, positieve/negatieve startwaarde, dalend, halve coëfficiënt |
| c.graph | 4 | 2 | Dezelfde lineaire structuren, met tabel/schaal/punten/lijn apart beoordeeld |
| c.interpret | 4 | 2 | Waarde, vergelijken, richting, verandering over interval |

Vier verschillende wiskundige gevallen plus twee structuren is een kleine, uitlegbare bescherming tegen herhaling van één feit binnen het bestaande venster van maximaal twintig antwoorden. Bij a.mul zijn zes feiten gekozen vanwege de breedte van tafelkennis. Dit bewijst geen volledige dekking van een vaardigheid of werkelijke gebruikte strategie. De voorlopige status houdt die beperking.

## Profiel D: begrensde tafelherhaling

Per daadwerkelijk bevraagde tafel houdt a.mul maximaal acht recente uitkomsten bij. Twee fouten vormen een vermoeden van een hiaat, geen zekere diagnose. Het vermoeden blijft actief totdat drie zelfstandige juiste antwoorden met minstens twee verschillende andere factoren zijn gegeven. Drempels zijn configureerbaar. Tijdens eigen a.mul-beurten wisselt gerichte herhaling af met gewone oefening; meerdere hiaten komen om beurten aan bod. Herhaling wordt alleen aangeboden wanneer de basistier van die tafel binnen de actuele opgavetier past. Lagere ondersteuning en de G1-planner blijven bestaan. Een G1-voorvaardigheidshercheck wordt niet door een lagere tafelvraag vervangen. Een nieuwe beheersingsclaim blijft geblokkeerd zolang een gesignaleerd tafelhiaat openstaat.

## Compatibiliteit

Generator 1.0.0 blijft reproduceerbaar als bevroren compatibiliteitsmodule; de oorspronkelijke twintigduizend onafhankelijke orakelgevallen blijven als versie-1-controle bestaan. Bestaande actieve sessies worden op hun generatorversie afgerond. Nieuwe sessies gebruiken 2.0.0. SkillIds, resultaatcontract 1.0 en G1-routegegevens blijven bestaan. Oud bewijs zonder inhoudskenmerken krijgt geen verzonnen inhoudsdekking. Bestaande geldige beheersing blijft tijdens een overgang van maximaal twaalf relevante nieuwe antwoorden zichtbaar, mits de bestaande numerieke criteria blijven kloppen; daarna geldt de nieuwe inhoudscontrole. Historische eerste-beheersingsfeiten worden behouden.

G3 (duurzame herhaling, oude herhalingsstreak en actieve exportidentiteit) blijft buiten deze uitvoering. Er komen geen nieuwe generatorfamilies, vaardighedenbank, accounts of nieuwe complexe invoercomponenten.

## Inhoudelijke veranderingen per vaardigheid

| skillId | Concrete verandering en varianten |
|---|---|
| a.mul | Cumulatieve tafels, grotere factoren als toepassing van bekende verbanden, verschillende realistische groepssituaties, metadata per feit/tafelgroep en begrensde gerichte herhaling. Direct/context zijn presentaties, geen twee onafhankelijke feiten. |
| a.divide | Exacte inverse feiten plus deelbare splits- en schaalverbanden; kale vraag en gelijke verdeling. Het quotiënt blijft geheel. |
| a.missing | Beide onbekend-posities blijven; inhoud varieert tussen tafel-inverse, splitsen en schalen. Foutpatronen gebruiken alleen zichtbare bekende factor/product, niet de verborgen factor. |
| a.remainder | Rest nul is geldig. Onderscheid quotiënt/rest, losse overblijvers en minimaal benodigde voertuigen. De context bepaalt of een extra voertuig nodig is; geen tweede corrector. |
| a.context | Rechtstreeks totaal/per groep, bewerking kiezen, relevante versus overbodige gegevens en twee bewerkingen. Ongebruikte gegevens veranderen de inhoudssleutel niet. |
| a.order | Discriminerende opgaven met echte gevolgen van haakjes; plus, min, maal en exact delen bouwen op. Volgordefouten sturen niet automatisch naar tafeltraining. |
| b.recognize | Strook en getallenlijn, meerdere noemers en boven 1. Iedere strookeenheid is als geheel herkenbaar; totale lijnlengte en inkleuring schalen mee. Tekstalternatieven blijven bestaan. |
| b.equivalent | Voorgeschreven noemer, ontbrekende teller én ontbrekende noemer. Hogere tiers vragen ook herleiden vóór uitbreiden. De gevraagde noemer blijft onderdeel van de beoordeling. |
| b.simplify | Gemeenschappelijke priem-/samengestelde factoren, echte/onechte breuken; exacte waarde en volledig gereduceerde breuknotatie blijven apart. Andere notatie alleen is geen diagnose van een gemeenschappelijke factor. |
| b.compare | Gelijke noemer, gelijke teller, verschillende noemers en ijkpunten 1/2/1; later ook boven 1. Alleen de relatie wordt beoordeeld, geen verplichte leerlingstrategie. |
| b.order | Gelijke noemers/tellers, ijkpunten en verschillende noemers, met unieke waarden en beide richtingen. Dezelfde waarden in omgekeerde volgorde zijn geen nieuwe inhoudsdekking. |
| b.add | Gelijknamig, veelvoudnoemers, gedeelde factoren en onderling ondeelbare noemers; operanden worden afgewisseld in plaats van standaard grootste eerst. Bekende gelijknamig-maakfouten apart getoetst. |
| b.subtract | Niet-negatieve uitkomsten, meerdere noemerstructuren en later onechte breuken. Geen foutpatroon dat per ongeluk optellen veronderstelt. |
| b.quantity | Eenheidsbreuk, niet-eenheidsbreuk en toepasselijke schaalfactor; porties, appels/leerlingen en massa. Mensen blijven gehele aantallen en een deel van de gegeven groep. Alleen delen door de noemer is een mogelijk foutpatroon. |
| c.read | Verschillende x-waarden, tabellen, aflezen, verschil en uiterste waarde; op tier 5 ook niet-lineaire meetgegevens zonder extrapolatievraag. |
| c.fill | Lineaire regel expliciet, ontbrekende eind-/tussenwaarde, dalen en ongelijke x-stappen. Geen regel voorspellen uit willekeurige metingen. |
| c.point | Eén/twee punten en verschillende tekenstructuren; negatieve waarden vanaf tier 3, halve coördinaten op tier 5. Muis, touch en toetsenbord behouden. |
| c.formula | Evenredig, positieve/negatieve startwaarde, dalend en halve coëfficiënt; verschillende reguliere, ongelijke en halve x-waarden. |
| c.graph | Dezelfde inhoudelijke opbouw; steeds vier tabelpunten binnen de bestaande bediening. Tabel, schaal, punten en lijn blijven vier afzonderlijke oordelen. De lijn wordt over het werkelijke x-interval getoetst met ongewijzigde tolerantie 0,12. |
| c.interpret | Waarde, vergelijken via verschil, stijgen/dalen en verandering over een interval. Alleen lineaire getekende verbanden in deze familie; geen nieuwe diagramfamilie. |

De oorspronkelijke twee varianten per vaardigheid zijn niet stilzwijgend hernoemd in oude opgaven. Versie 2 telt 43 variantnamen in totaal: b.equivalent heeft er drie, b.compare vier en de overige achttien vaardigheden twee. De C-formule/grafieklabels zijn voor nieuwe opgaven `regel`/`verband`; de werkelijke structuur staat in features. Voor versie 1 blijven de oude namen reproduceerbaar.

De getoonde tellers en noemers blijven bij gelijknamige en gelijketellervragen behouden; het vooraf reduceren mag de bedoelde structuur niet wegnemen. De breukrelatie in features wordt uit de zichtbare noemers bepaald, inclusief het verschil tussen gedeelde factoren en onderling ondeelbare noemers. Foutpatronen gebruiken de zichtbare operanden en worden alleen opgenomen wanneer de kandidaatwaarde werkelijk onjuist is.

## Automatische controle en resultaten

- Vooraf: alle 24 bestaande modelgroepen groen op main, inclusief G1. Voor G2 zijn de actuele instructies, overdrachten, tien appbronnen, schema, tests, PR #50 en het fase-2-beoordelingsrapport gelezen. Er was nog geen inhoudelijke G2-implementatie.
- De hoofdmatrices omvatten **63.000 parametersets met onafhankelijke verwachte antwoorden**: 20.000 oude (20 × 5 × 2 × 100) en 43.000 nieuwe (43 varianten × 5 tiers × 200 seeds). De nieuwe matrix gebruikt zowel opeenvolgende als gespreide seeds en genereert iedere set opnieuw voor reproduceerbaarheid en replay via features. Die herhalingen worden niet als extra unieke gevallen meegeteld.
- Dezelfde 20.000 oude opgaven worden daarnaast volledig vergeleken met de vóór G2 vastgelegde SHA-256 in `fixtures/v1-compat.json`, inclusief alle opdrachtgegevens en antwoorden. Dit is een aanvullende compatibiliteitscontrole van dezelfde parametersets, geen extra unieke twintigduizend.
- Aanvullend 5.000 volgordegevallen, 1.000 rest/contextgevallen, operandwisseling, echte foutinvoer, onvolledig vereenvoudigen versus andere notatie, negatieve/halve coördinaten, verschillende geldige schalen en een lijn die alleen buiten het oude interval fout blijkt. Deze gerichte checks overlappen deels met de matrices en worden niet tot één verzonnen totaal opgeteld.
- De zestien G1-verwachtingen blijven als live regressies op versie 2 draaien. De prioriteitsfixture krijgt een geldig historisch eerste feit en controleert iedere beurt dat de herhalingsstatus actief blijft; de verwachtingen zijn niet verzwakt. De oorspronkelijke twintigduizend rekenorakels en oude grafiekgrenzen blijven versie 1 controleren. De oorspronkelijke toestand-/sessiegroepen gebruiken de actuele generator; bij herleren worden ook de werkelijk gevonden tafelhiaten geoefend in plaats van na een willekeurig vast aantal antwoorden beheersing te veronderstellen. Nieuwe testrekenkunde heeft eigen breukbewerkingen en expressieparser; geen verwachte waarden uit het productantwoordmodel.
- Profiel D: in 160 gemengde antwoorden blijven tafel-7-hiaten en gerichte vragen aantoonbaar bereikbaar; b.add blijft aan bod komen. Na hervatten en 160 zelfstandige successen sluit het vermoeden en kan beheersing terugkeren zonder dubbel eerste feit. Een aparte regressie beschermt G1-voorvaardigheidsherchecks tegen vervanging door een eenvoudigere tafelvraag.
- Profiel H: veertig herhalingen van één tafelfeit in twee presentaties leveren geen beheersing. Voor alle twintig skillIds wordt de inhoudsinvariant getoetst; daarnaast kan ieder beleid met daadwerkelijk gevarieerde opgaven gehaald worden. De minima zijn configureerbaar. Een oude beheersingsstatus heeft geen permanente vrijstelling voor identiek nieuw bewijs.
- Oude actieve sessies A/B/C herstellen in model én echte UI/worker en behouden versie 1. Een nieuwe sessie gebruikt versie 2. Historische eerste feiten, oude historie en G1-routes blijven behouden. Werkelijke nieuwe uitvoer wordt door de ongewijzigde bestaande Rekenhuis-validator geaccepteerd; contractversie blijft 1.0.
- Oude rekenantwoorden blijven gelijk, maar nieuwe beheersingsclaims vereisen G2-dekking: ook tien identieke successen aan het einde van een oude sessie creëren geen nieuw eerste feit wanneer die dekking ontbreekt. Alleen een reeds bestaande geldige status krijgt de begrensde overgang.

Zie de overdracht voor de definitieve testgroep-/browseruitslagen en platformgrenzen. Model- en browserproeven controleren reproduceerbare technische verwachtingen; zij vervangen geen onderwijspraktijkvalidatie.

## Didactische grenzen en later voorstel

De eindantwoordarchitectuur meet geen gebruikte strategie, zekerheid, uitlegbaarheid of daadwerkelijke automatisering. Tafelgroepen en inhoudsstructuren blijven grove voorlopige constructen. Vier/zes inhoudsgevallen en twee structuren zijn geen volledige vaardigheidsdekking en geen officiële norm. De huidige database bewaart hoogstens honderd antwoorden per vaardigheid; dit blijft een lokaal prototype met de bestaande opslag-/identiteitsbeperkingen.

De tiers bevatten cumulatieve revisie; niet iedere vraag op tier 5 is strikt moeilijker dan iedere vraag op tier 4. Sommige vaardigheden hebben van nature één kernbewerking. Het document maakt daarvan geen kunstmatige meerstappenvaardigheid. Contexten en half-/negatieve waarden zijn technisch gecontroleerd, nog niet met de doelgroep gevalideerd. Tekstalternatieven voor breukmodellen zijn behouden; er is geen afzonderlijke volledige schermlezerproef uitgevoerd.

Niet ieder vermoeden heeft binnen deze twintig vaardigheden een passende aparte voorvaardigheid. Volgorde- en restbetekenisproblemen krijgen daarom taakgerichte feedback zonder een ongefundeerde tafel-/deeldiagnose. Er wordt geen nieuwe definitieve vaardigheidssplitsing geïntroduceerd.

Voor later: kleine docent-/leerlingproef voor tierdescriptoren, contextbegrip en de dekkingsminima; expliciete strategie-/redeneerinvoer alleen na apart ontwerp; uitgebreidere breuk- of grafiekrepresentaties alleen na passende invoer/toegankelijkheidskeuze. G3 blijft een afzonderlijke opdracht voor duurzame herhaling en resultaatsemantiek. Geen merge of publicatie vanuit G2; eerst beoordeling van de eigenaar.

## Eindintegratie

Na opname van main `6b44bdf` slagen opnieuw alle 47 Rekenlab-groepen, de 19 actuele Rekenhuis-modelgroepen, de repositorycontrole en de audit van de controleregels. Rekenhuis is alleen als compatibiliteitscontrole uitgevoerd; de wijzigingen van andere ontwikkelaars worden ongewijzigd meegenomen. De 295 gerichte browsercombinaties waren al groen op exact dezelfde Rekenlab-bronnen. De algemene browsercontrole wordt ook op de bijgewerkte volledige checkout herhaald; de definitieve GitHub-uitslagen staan bij PR #54.
