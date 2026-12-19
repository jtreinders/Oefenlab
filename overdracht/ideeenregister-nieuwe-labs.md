# Ideeënregister nieuwe en uit te breiden Oefenlabs

De [beoordeling van sessie 5](KWALITEITSRAPPORT-SESSIE-5.md) werkt voor #1290 de overlap uit bij schaal en sterrenkunde (I-006), historische routes (I-015–I-017) en NT2 (I-025). Bij I-025 bevatten de bestaande profielroutes drie woordkoppeloefeningen en een dicteestand voor vakzinnen in [#1817](https://github.com/jtreinders/Oefenlab/pull/1817). Steuntalen wachten op moedertaalcontrole volgens [#1655](https://github.com/jtreinders/Oefenlab/issues/1655). De uitbreiding naar meer profielen blijft een voorstel in [#1678](https://github.com/jtreinders/Oefenlab/issues/1678).

Laatst bijgewerkt: 2026-11-03. Status: **ideeën, geen bouwopdrachten**.

## Doel en werkwijze

Centrale ideeënlijst voor ChatGPT, Claude en Codex. Voorkeur voor interactieve visualisaties, animaties, variabelen, directe feedback en onderzoekend leren. Raadpleeg vóór uitwerking altijd de actuele `site/onderdelen.js`, applicatiecode en relevante `overdracht/`-documenten; controleer ook open PR's. **Bestaand** betekent hier geregistreerd in de site, niet functioneel gevalideerd of volledig gepubliceerd. **Uitbreiding/gedeeltelijke overlap** is een eerste inventarisatie, geen definitieve scope.

Voorgestelde leerstructuur: *Kijken → Vrij proberen → Onderzoeken → Begrijpen*, waar passend binnen bestaande tabs **Oefenen · Vrij proberen · Uitleg**. Houd vakinhoudelijke modellen en hun beperkingen zichtbaar.

Bijgewerkt voor [werkplan #1290](https://github.com/jtreinders/Oefenlab/issues/1290).
**Gerealiseerd** betekent dat de leerlingroute is gebouwd en gemerged. Catalogusregistratie en livecontrole staan in het werkplan. De nieuwe tegels dragen **In ontwikkeling** tot JT ze inhoudelijk goedkeurt.

## Ideeën per vak

### Natuurkunde

| ID | Idee | Inventarisatiestatus | Overlap | Visualisatie / variabelen |
|---|---|---|---|---|
| I-001 | Lichtlab (optica) | uitbreiding | Reflections / Reflections Kleur | Spiegels, lenzen, breking; invalshoek, brekingsindex en brandpuntsafstand. |
| I-002 | Stroomkringlab | bestaand | Schakelingenlab / Practicum elektriciteit | Bouw schakelingen; spanning, weerstand, serie en parallel. |
| I-003 | Bewegingslab | Deels gedekt | [Kracht, beweging en energie](../site/natuurkunde/kracht-en-beweging/index.html) · Bewegingsdiagrammen · Sportbewegingen | Kracht, massa, wrijving, beginsnelheid en lanceerhoek; beweging plus grafieken. |
| I-004 | Gaslab | Bestaand · [Gassen en druk](../site/natuurkunde/gaslab.html) | Stoffen · [#1635](https://github.com/jtreinders/Oefenlab/issues/1635) | Deeltjesmodel, gasdruk en gaswetten; temperatuur, volume en hoeveelheid gas. |
| I-005 | Quantummechanicalab | Gerealiseerd · [Quantummechanica](../site/natuurkunde/quantummechanicalab.html), uitgebreid in [#1711](https://github.com/jtreinders/Oefenlab/pull/1711) | Spectrum van waterstof | Golf-deeltje-dualiteit, interferentie, tunneling, waarschijnlijkheidsdichtheid; parameters en meetopstelling. Modellen zorgvuldig afbakenen. |
| I-006 | Sterrenkundelab | Gerealiseerd · [Sterrenkunde en schaal](../site/natuurkunde/schaallab/index.html) · [#1314](https://github.com/jtreinders/Oefenlab/pull/1314) · [Schaal van het universum](../site/natuurkunde/schaal-universum/index.html), bediening [#1345](https://github.com/jtreinders/Oefenlab/pull/1345) | [Van atoom tot heelal](../site/natuurkunde/van-atoom-tot-heelal/index.html) · beslissing over schaalnavigatie bij JT | Planetenbanen, zwaartekracht, seizoenen, maanfasen, sterren en licht; massa, afstand, baanhelling en tijd. |

### Scheikunde

| ID | Idee | Inventarisatiestatus | Overlap | Visualisatie / variabelen |
|---|---|---|---|---|
| I-007 | Evenwichtslab | Gerealiseerd · [Chemisch evenwicht](../site/scheikunde/evenwicht/) met [neerslag](../site/scheikunde/verdieping/?proef=oplosbaarheid) en [Gibbsenergie](../site/scheikunde/verdieping/?proef=thermodynamica) · [#1315](https://github.com/jtreinders/Oefenlab/pull/1315) (verdieping) | Buffers / Amfolyten | Dynamisch chemisch evenwicht; concentratie, temperatuur en bij gasreacties druk. |
| I-008 | Reactiesnelheidslab | Gerealiseerd · [Reactiesnelheid](../site/scheikunde/reactiesnelheid/) met [enzymatische verdieping](../site/scheikunde/verdieping/?proef=enzymen) · [#1315](https://github.com/jtreinders/Oefenlab/pull/1315) (verdieping) | Enzymen / Reactielab | Botsingsmodel; concentratie, temperatuur, contactoppervlak, katalysator. |

### Biologie

| ID | Idee | Inventarisatiestatus | Overlap | Visualisatie / variabelen |
|---|---|---|---|---|
| I-009 | Osmoselab | Gerealiseerd · [Osmoselab](../site/biologie/osmose/osmoselab.html) · [#1296](https://github.com/jtreinders/Oefenlab/pull/1296) | — | Watertransport, turgor en plasmolyse; concentraties en membraaneigenschappen. |
| I-010 | Bloedsomlooplab | bestaand | Bloedsomlooplab | Bloedstromen, hartkleppen; hartfrequentie, slagvolume, vaatweerstand als mogelijke verdieping. |
| I-011 | Fotosyntheselab | Gerealiseerd · [Fotosyntheselab](../site/biologie/fotosynthese/fotosyntheselab.html) · [#1296](https://github.com/jtreinders/Oefenlab/pull/1296) | Ecosysteemlab | Fotosynthesesnelheid; lichtintensiteit, CO₂ en temperatuur, beperkende factor. |

### Aardrijkskunde en wiskunde

| ID | Idee | Inventarisatiestatus | Overlap | Visualisatie / variabelen |
|---|---|---|---|---|
| I-012 | Platentektonieklab | Gerealiseerd · [Platentektonieklab](../site/aardrijkskunde/platentektonieklab/index.html) · [#1300](https://github.com/jtreinders/Oefenlab/pull/1300) | — | Plaatgrenzen, subductie, vulkanisme en aardbevingen; plaatbeweging en dichtheid. |
| I-013 | Functielab | gedeeltelijke overlap | Vergelijkingen oplossen / Kwadratische vergelijkingen | Grafiekparameters, nulpunten, toppen, hellingen en goniometrie. |
| I-014 | Kanslab | Deels gedekt · [Kans (Wiskunde)](../site/wiskunde/kanslab/index.html) en [Kans (Rekenen)](../site/rekenen/kans.html) | Controleer ontbrekende onderzoeksproeven vóór een uitbreiding | Galtonbord, dobbelstenen, steekproeven, kansverdeling en aantal herhalingen. |
| I-031 | Gemeten bevolking · CBS | In ontwikkeling · [route](../site/aardrijkskunde/bevolkingslab/gemeten.html) · [#1361](https://github.com/jtreinders/Oefenlab/pull/1361) | Bevolkingslab | Piramides, peildata en jaarstromen voor Nederland. |
| I-032 | Demografische transitie | In ontwikkeling · [route](../site/aardrijkskunde/verdieping/index.html?proef=transitie) · [#1361](https://github.com/jtreinders/Oefenlab/pull/1361) | Bevolkingslab | Geboorte, sterfte, cohortveroudering en bevolkingsgroei. |
| I-033 | Migratie en verstedelijking | In ontwikkeling · [route](../site/aardrijkskunde/verdieping/index.html?proef=migratie) · [#1361](https://github.com/jtreinders/Oefenlab/pull/1361) | Bevolkingslab / Wereld in cijfers | Push, pull, woningruimte, stadsrand en pendel. |
| I-034 | Waterkringloop · procesbeeld | In ontwikkeling · [route](../site/aardrijkskunde/weerlab/index.html?proef=landschap) · [#1361](https://github.com/jtreinders/Oefenlab/pull/1361) | Weerlab | Procesfocus in het bestaande landschap. |
| I-035 | Weersystemen | In ontwikkeling · [route](../site/aardrijkskunde/verdieping/index.html?proef=weer) · [#1361](https://github.com/jtreinders/Oefenlab/pull/1361) | Weerlab | Koufront, warmtefront, hoge druk en wolkenvorming. |
| I-036 | Klimaatzones en klimaatdiagrammen | In ontwikkeling · [route](../site/aardrijkskunde/weerlab/wereld.html#regio=amazone) · [#1361](https://github.com/jtreinders/Oefenlab/pull/1361) | Weerlab | Maandgemiddelden, seizoenen, breedteligging en modelhoogte. |
| I-037 | Klimaatverandering | In ontwikkeling · [route](../site/aardrijkskunde/verdieping/index.html?proef=klimaat) · [#1361](https://github.com/jtreinders/Oefenlab/pull/1361) | Weerlab / Duurzame-energielab | Stralingsbalans, terugkoppeling en zeeniveau. |
| I-038 | Rivierenlandschappen | In ontwikkeling · [route](../site/aardrijkskunde/verdieping/index.html?proef=rivier) · [#1361](https://github.com/jtreinders/Oefenlab/pull/1361) | Waterbouwlab | Sedimentbalans, meander en delta. |
| I-039 | Kustvorming | In ontwikkeling · [route](../site/aardrijkskunde/verdieping/index.html?proef=kust) · [#1361](https://github.com/jtreinders/Oefenlab/pull/1361) | Waterbouwlab | Golven, langstransport, duinen en maatregelen. |
| I-040 | Gletsjers en ijstijden | In ontwikkeling · [route](../site/aardrijkskunde/verdieping/index.html?proef=gletsjer) · [#1361](https://github.com/jtreinders/Oefenlab/pull/1361) | Platentektonieklab / Weerlab | Massabalans, ijsstroming, tonglengte en morene. |
| I-041 | Bodem en landbouw | In ontwikkeling · [route](../site/aardrijkskunde/verdieping/index.html?proef=bodem) · [#1361](https://github.com/jtreinders/Oefenlab/pull/1361) | Boerenlab / Waterbouwlab | Bodemlagen, infiltratie, waterberging en bodembedekking. |
| I-042 | Grondstoffen en wereldhandel | In ontwikkeling · [route](../site/aardrijkskunde/verdieping/index.html?proef=handel) · [#1361](https://github.com/jtreinders/Oefenlab/pull/1361) | Handelslab / Duurzame-energielab | Voorbeeldketens, afhankelijkheid, routes en hergebruik. |

### Geschiedenis

| ID | Idee | Inventarisatiestatus | Overlap | Visualisatie / variabelen |
|---|---|---|---|---|
| I-015 | Tijdreislab | Gerealiseerd · [Tijdreislab](../site/geschiedenis/tijdreislab/index.html) · [#1295](https://github.com/jtreinders/Oefenlab/pull/1295) | — | Historische kaartlagen, veranderende grenzen, handelsroutes en tijdlijn; tijd, regio en thema. |
| I-016 | Industriële Revolutielab | Gerealiseerd · [Industriële Revolutie](../site/geschiedenis/industriele-revolutie/index.html) · [#1295](https://github.com/jtreinders/Oefenlab/pull/1295) | — | Simuleer groei van industriestad; fabrieken, lonen, huisvesting, arbeidswetgeving. Historisch model expliciet maken. |
| I-017 | Handelslab | Gerealiseerd · [Handelslab](../site/geschiedenis/handelslab/index.html) · [#1295](https://github.com/jtreinders/Oefenlab/pull/1295) | — | Historische handelsroutes, kolonisatie, slavernij en economische gevolgen; tijd, transport en politieke macht. |

### Maatschappijleer

| ID | Idee | Inventarisatiestatus | Overlap | Visualisatie / variabelen |
|---|---|---|---|---|
| I-018 | DemocratieLab | nieuw | — | Stemmen, zetelverdeling en coalitievorming; partijpercentages, standpunten, hypothetische kiesregels. |
| I-019 | Samenlevingslab | nieuw | — | Gemeentebestuur en begroting; belastingen, woningbouw, onderwijs, veiligheid, sport. |
| I-020 | Medialab | nieuw | — | Verspreiding van berichten/desinformatie in netwerken; deelkans, broncontrole, aanbevelingsregels. |

### Talen

| ID | Idee | Inventarisatiestatus | Overlap | Visualisatie / variabelen |
|---|---|---|---|---|
| I-021 | Nederlandse grammatica / Zinsbouwlab NL | Gerealiseerd · [Grammatica Nederlands](../site/nederlands/grammaticalab/index.html) · [#1341](https://github.com/jtreinders/Oefenlab/pull/1341) | — | Woordvolgorde, zinsdelen, werkwoordsvormen, hoofd- en bijzinnen; slepen en direct feedback. |
| I-022 | Engelse grammatica / Zinsbouwlab EN | Gerealiseerd · [Gemengde grammatica Engels](../site/engels/grammatica/index.html?onderdeel=alles-door-elkaar) · [#1341](https://github.com/jtreinders/Oefenlab/pull/1341) | Engelse literatuur (ander onderwerp) | Tijden, zinsbouw, vraagzinnen, ontkenning; grammaticale transformaties. |
| I-023 | Duitse grammatica / Zinsbouwlab DE | Gerealiseerd · [Gemengde grammatica Duits](../site/duits/grammatica/index.html?onderdeel=alles-door-elkaar) · [#1341](https://github.com/jtreinders/Oefenlab/pull/1341) | — | Naamvallen, lidwoorden, werkwoordplaatsing, bijzinnen; zichtbare zinsstructuur. |
| I-024 | Franse grammatica / Zinsbouwlab FR | Gerealiseerd · [Gemengde grammatica Frans](../site/frans/grammatica/index.html?onderdeel=alles-door-elkaar) · [#1341](https://github.com/jtreinders/Oefenlab/pull/1341) | — | Werkwoordstijden, ontkenning, vraagzinnen, voornaamwoorden en congruentie. |
| I-025 | Nederlandse grammatica uitgelegd in het Arabisch | Gerealiseerd · [Nederlands leren (NT2)](../site/nederlands/taallabs/nt2/index.html) · [#1341](https://github.com/jtreinders/Oefenlab/pull/1341) | — | Nederlandse grammatica met Arabischtalige instructie, contrastieve voorbeelden en optionele steuntalen van pre-A1 tot B1. Vakwoorden voor vmbo 3–4 in #1675, menselijke controle in #1655. |
| I-026 | Gesprekslab (meertalig) | Gerealiseerd · [Gesprekken voeren](../site/nederlands/taallabs/gesprek/index.html) · [#1341](https://github.com/jtreinders/Oefenlab/pull/1341) | — | Vertakkende gesprekken; situatie, taalniveau, formaliteit en woordkeuze. |
| I-027 | Uitspraaklab (meertalig) | Gerealiseerd · [Uitspraak](../site/nederlands/taallabs/uitspraak/index.html) · [#1341](https://github.com/jtreinders/Oefenlab/pull/1341) | — | Klankduur, klemtoon, toonhoogte en spectrogram; microfoon/spraakanalyse vraagt privacy- en kwaliteitscontrole. |

### Lichamelijke opvoeding

| ID | Idee | Inventarisatiestatus | Overlap | Visualisatie / variabelen |
|---|---|---|---|---|
| I-028 | Bewegingsanalyselab | Gerealiseerd · [Bewegingsanalyselab](../site/natuurkunde/bewegingsanalyselab/index.html) · [#1313](https://github.com/jtreinders/Oefenlab/pull/1313) | — | 2D/3D beweging en gewrichtshoeken; houding, snelheid, afzet en balans. |
| I-029 | Tactieklab | Gerealiseerd · [Tactieklab](../site/natuurkunde/tactieklab/index.html) · [#1313](https://github.com/jtreinders/Oefenlab/pull/1313) | — | Spelers en looplijnen bij teamsport; opstelling, balbeweging en verdediging. |
| I-030 | Trainingslab | Gerealiseerd · [Trainingslab](../site/biologie/trainingslab/index.html) · [#1313](https://github.com/jtreinders/Oefenlab/pull/1313) | — | Trainingsbelasting, intensiteit, duur en herstel; model is geen individueel medisch advies. |

## Prioritering (voorlopig)

- Nieuwe richtingen met veel visuele/experimentele potentie: **DemocratieLab, Medialab, Tijdreislab, Osmoselab, Platentektonieklab, Kanslab**.
- Aanvullende expliciete wensen van de eigenaar: **Nederlandse, Engelse, Duitse en Franse grammatica; Nederlandse grammatica in het Arabisch; quantummechanica; sterrenkunde**. Nog geen prioriteitsvolgorde of afbakening vastgesteld.
- Overweeg één gedeelde grammatica-engine met afzonderlijke talen en leerdoelen; voorkom dat taalspecifieke regels te sterk worden vereenvoudigd.
- Voor historische/maatschappelijke simulaties: onderscheid feiten, aannames, scenario's en normatieve keuzes; voorkom schijnprecisie.

## Intake bij verdere uitwerking

Noteer per idee: doelgroep/schoolniveau, leerdoelen, wat de leerling ziet, welke variabelen instelbaar zijn, welke feedback en grafieken verschijnen, aansluiting op bestaande labs, wetenschappelijke/didactische modelgrenzen, toegankelijkheid en technische complexiteit. Wijzig de website pas na een apart ontwikkelbesluit. Werk bij voorkeur via eigen branch en PR.


## Onderwijsondersteuning · #1290, werkpakket T

De bestaande I-ID's blijven van toepassing op de oorspronkelijke ideeën.
Dit werkpakket gebruikt de deelletters uit de opdracht voor sessie 21
en verwijst naar de [implementatie-PR #1381](https://github.com/jtreinders/Oefenlab/pull/1381)
en de [overdracht](onderwijsondersteuning-sessie-21.md).

| Werkpakket | Status | Pad |
| --- | --- | --- |
| A · Leerstrategieën (#545, #987) | In ontwikkeling. Zeven leerproeven, oefenrondes en tekenchecks. | `leren/strategie/index.html` |
| B · Tekstenbank | Gerealiseerd in de bestaande Tekstenbank. 150 geschreven fragmenten met opdrachten. | `nederlands/tekstenbank/index.html?selectie=met-opdracht` |
| C · Toetslab (#647, #841, #843) | In ontwikkeling. Toetsmatrijs en 28 leerstrategievragen. OBIT is deels gerealiseerd als pilot. | `toetslab/matrijs/index.html` |
| D · Studieplanner | In ontwikkeling. Lokale planning, import en export. | `leren/planner/index.html` |
| E · Presentatielab | Gerealiseerd in het bestaande Presentatielab. Klasvragen, bediening en statische export. | `presentatielab/index.html#leerstrategieen` |
