# Rekenlab fase 37 — analyse van de centrale vaardighedenbank

**Werkkaart: voorstel klaar, ter beoordeling.** Onderzocht op main `7ff1b987f22f8ba124ca2c36c1a59f6c46c39795`, inclusief de gemergde PR’s #50, #54 en #57. Vóór oplevering bijgewerkt naar main `f8d111c15843ba7191785379f3766c50f4be6035`, inclusief PR #58 (robuustere niveaulabeltest) en #59 (Rekenhuis fase 4). De Rekenlab-code, bronbestanden en bestaande Rekenlab-overdracht zijn daarbij ongewijzigd gebleven. Eigen branch: `docs/rekenlab-fase37-vaardighedenbank`. Deze oplevering bevat alleen nieuwe documentatie onder `overdracht/`. Zij implementeert geen bank, migratie, nieuwe opgaven of onderwijsnormen.

De twintig lokale proefvaardigheden zijn controleerbaar beschreven. De uitgewerkte lijsten achter **157 centrale vaardigheden, 348 leerjaardoelen en 35 geplande generatorfamilies zijn niet aangetroffen** in de onderzochte bronnen. Hun aantallen zijn wel aantoonbaar eerdere ontwerpuitgangspunten. Daardoor kunnen nu geen centrale ID’s worden bevestigd, geen 157 afzonderlijke centrale definities worden gevalideerd en geen volledige ontbrekende-familielijst worden gerangschikt. Het onderstaande ontwerp maakt expliciet wat daarvoor nog nodig is, zonder de ontbrekende inhoud te verzinnen.

Bijlagen:

- [Controleerbare matrix van alle twintig huidige skillIds](rekenlab-fase37-vaardighedenmatrix.csv): definities, grenzen, overlap, huidige routes, drie soorten voorgestelde voorkennis, generatoren, antwoordtypen, tiers, splitsingsvragen en bronlocaties.
- [Voorgestelde datastructuur en toelatingscriteria](rekenlab-fase37-datastructuur.md): uitsluitend ontwerp, geen ingeladen of uitvoerbare bank.

## 1. Brononderzoek en zekerheid

De referentie voor bronpaden en regelnummers is bovengenoemde commit. Bij runtimefeiten is de code leidend; beschrijvingen in eerdere overdrachten blijven gedateerde ontwikkelgeschiedenis. “G3 nog niet uitgevoerd” in een oude G2-paragraaf is dus geen uitspraak over de actuele main.

| Bron | Wat is daadwerkelijk aanwezig? | Wat bewijst dit niet? |
|---|---|---|
| [skills.mjs](https://github.com/jtreinders/Oefenlab/blob/7ff1b987f22f8ba124ca2c36c1a59f6c46c39795/site/wiskunde/rekenlab/skills.mjs) | Twintig unieke lokale IDs, labels, ongetypeerde voorvaardigheidslijsten, 43 huidige variantnamen en voorlopige bewijsinstellingen | Geen centrale bank van 157 gevalideerde vaardigheden of leerjaarmapping |
| [Generatorfacade](https://github.com/jtreinders/Oefenlab/blob/7ff1b987f22f8ba124ca2c36c1a59f6c46c39795/site/wiskunde/rekenlab/generators.mjs) en [versie 2](https://github.com/jtreinders/Oefenlab/blob/7ff1b987f22f8ba124ca2c36c1a59f6c46c39795/site/wiskunde/rekenlab/generators-v2.mjs) | Drie technische modulefabrieken A/B/C, geëxporteerd als `prototype.A/B/C`; twintig vaardigheidsroutes; versie 2.0.0 en bewaarde 1.0.0 | Niet de namen, definities of onderlinge grenzen van de 35 geplande inhoudelijke families |
| [G2-kalibratie](../bronnen/rekenlab/g2-kalibratie.md) | Honderd voorlopige tierbeschrijvingen en kenmerken/bewijsbeleid voor de twintig vaardigheden | Geen leerjaren, 1F/1S/2F-normen of centrale doelcodes |
| [G1/G2/G3-overdracht](rekenlab-prototype.md), [G3-beschrijving](../bronnen/rekenlab/g3-herhaling-resultaten.md), bron-LEESMIJ en actuele engine | Begrensde routering, gescheiden voortgang, inhoudsdekking, herhaling, historisch eerste feit, opslag en resultaatcontract 1.0 | Geen inhoudelijk gevalideerd curriculum of aantoonbare praktijkvalidatie van de drempels |
| Oorspronkelijke, in deze chat aangeleverde prototypeopdracht, §1 | Letterlijk: “35 opgavengeneratorfamilies, verdeeld over Getallen (10), Verhoudingen (7), Meten en meetkunde (10) en Verbanden (8).” Daarnaast de voorlopige 157 en oorspronkelijke 348 | Geen uitgewerkte recordlijsten, familie-ID’s, doelteksten of volledige relaties. Het stuk noemt de aantallen zelf nog niet volledig gevalideerd/geïmplementeerd |
| Huidige fase-37-opdracht | Dezelfde vier domeinnamen en de vereiste broncontrole | Geen bevestiging dat iedere ontbrekende definitie inmiddels in de repository staat |
| Toetslab `vlakke-figuren.vragen.js` en `vergelijkingen.vragen.js`, bestaande wiskundelessen | Andere lokale doelen en inhoud over onder meer omtrek/oppervlakte/schaal en formules/tabellen/grafieken | Geen bewijs dat deze lokale doelen deel uitmaken van de beoogde 157 of 348. Hun vmbo-gt/jaarlabels zijn bankspecifiek, geen algemene rekennorm |
| NaSk Startlab-leerdoelenmatrix en rekenmachine-overdracht | Andere vakspecifieke doelen respectievelijk bedienings-/rekenfunctionaliteit | Geen ontbrekende centrale rekenbank; geen automatische inhouds- of codeovername |

De SHA-256 van de oorspronkelijke aangeleverde prototypeopdracht is `F8B8EEDCA6DBE3B8F98F3AB70CCDE7C475CC2D0ECC3D8341F1AB96B61E7C5965`. Alleen de relevante ontwerpuitgangspunten zijn hierboven vastgelegd; geen persoonlijke lokale bestandspaden opgenomen. De eerdere fase-2-audit uit de chat stelde eveneens bronvalidatie vóór migratie voor. Dat is historische analyse, geen nieuwe bron voor centrale definities.

### Afbakening van de zoekactie

De volledige Git-checkout telt 1.079 getraceerde bestanden vóór deze documentatie. Bestandsnamen en tekstbestanden zijn doorzocht op onder meer `157`, `348`, `leerjaardoel`, `vaardighedenbank`, `centrale vaardigheden` en `generatorfamilies`. Numerieke treffers in tekeningen, afhankelijkheden en andere vakinhoud zijn niet als curriculumbron behandeld. Er staan geen getraceerde xlsx/xls/ods/csv/docx/pdf/zip-bronbestanden in deze basis; de drie aanwezige TSV’s zijn overdrachts-/bestandsmanifesten. Ook `overdracht/`, `bronnen/rekenlab/`, de actuele Rekenlab-code en verwante wiskundebanken zijn bekeken.

De 26 zichtbare GitHub-branchnamen en open PR’s zijn gecontroleerd; er waren geen open PR’s of herkenbare centrale-bankbranches. Dit is geen inhoudsaudit van alle historische branches. Gerichte PR-/issuezoekvragen leverden geen uitgewerkte bronlijsten op; een issuezoekvraag naar 157 gaf een verbindingsfout. De conclusie over ontbrekende gegevens geldt daarom voor de daadwerkelijk beschikbare main, aangeleverde stukken en gelezen resultaten, niet voor ongelezen ChatGPT-chats of externe archieven. Er is om de vindplaats van de oorspronkelijke inventarisatie gevraagd; de analyse is bij uitblijven van die bron met lege centrale verwijzingen uitgewerkt.

## 2. Inventaris: aantallen zijn geen records

| Onderdeel | Aangetroffen invulling | Status |
|---|---|---|
| 157 centrale vaardigheden | Geen oorspronkelijke recordlijst met centrale IDs/definities | Ontwerpgetal aanwezig; afzonderlijke definities ontbreken |
| 348 leerjaardoelen | Geen oorspronkelijke doelrecords met leerjaar/route/bron en koppelingen | Ontwerpgetal aanwezig; recordlijst en crosswalk ontbreken |
| 35 generatorfamilies | Alleen de geplande domeinverdeling 10/7/10/8 uit de aangeleverde opdracht | Catalogus met namen, IDs en scope ontbreekt |
| Twintig proefvaardigheden | A: zes, B: acht, C: zes; labels, code en tests aanwezig | Lokale implementatie bevestigd |
| Vier rekendomeinen | Getallen; Verhoudingen; Meten en meetkunde; Verbanden | Projectindeling bevestigd; centrale koppelingen ontbreken |

**Niet rekenen alsof 137 vaardigheden of 32 families aantoonbaar ontbreken.** De twintig prototypevaardigheden hoeven niet één-op-één bij de 157 te passen. Drie technische modulefabrieken zijn evenmin noodzakelijk drie van de 35 inhoudelijke families. Eerst moet de bron dezelfde eenheid van tellen vastleggen. Laat een gevalideerde inventarisatie eventueel een ander aantal opleveren in plaats van duplicaten te creëren om een ontwerpgetal te halen.

Er zijn nul beschikbare records die aantoonbaar tot de centrale 157 behoren. De gevraagde controle per centrale vaardigheid kan daarom nog niet inhoudelijk worden uitgevoerd. De CSV doet die controle wel volledig voor de twintig beschikbare **lokale** records en houdt de centrale IDs/leerjaardoelen leeg.

## 3. Matrix en koppelvoorstel voor de twintig skillIds

De CSV gebruikt drie afzonderlijke zekerheden: lokale implementatie, voorlopig concept-/domeinvoorstel en exacte centrale koppeling. Zo betekent een bevestigd lokaal label niet ongemerkt een bevestigde centrale link.

- **Bevestigd op basis van bronmateriaal:** alle twintig lokale IDs/labels, hun gedeclareerde dependencies, huidige variantnamen en technische generator-ID. Voor een centrale koppeling vergt deze status de echte centrale bron én een beoordeelde crosswalk.
- **Voorlopig, nog te valideren:** het te zoeken inhoudelijke concept, domeinvoorstel, getypeerde voorkennis en eventuele splitsingsrichting.
- **Ontbrekend of niet te bepalen:** alle twintig exacte centrale koppelingen en alle twintig leerjaardoelkoppelingen. De CSV bevat hiervoor lege arrays, geen verzonnen codes of plaatsvervangende 157-recordbank.

De huidige lokale IDs blijven altijd de bron van bestaande leerlinghistorie. Onderstaande conceptteksten zijn zoekrichtingen voor de ontbrekende centrale bron, geen nieuwe definitieve vaardigheidsdefinities.

| Bestaande ID | Te vergelijken inhoud uit de huidige implementatie | Relatie/overlap die de centrale bron moet uitwijzen | Splitsing later onderzoeken? |
|---|---|---|---|
| a.mul | Tafelverbanden en grotere producten | Parate tafelkennis versus berekenen met strategie; overlap met inverse taken | Ja, bewijswijze eerst; een eindantwoord bewijst geen automatisering |
| a.divide | Exacte deling, inverse/splits-/schaalverbanden | Overlap met a.missing; onderscheid naar centrale taakdefinitie | Mogelijk, geen automatische samenvoeging |
| a.missing | Ontbrekende factor links/rechts | Zelfde inverse rekenen als delen, andere representatie | Alleen als bron een ander construct onderscheidt |
| a.remainder | Quotiënt/rest, losse rest, extra voertuig | Rekenen versus betekenis van een rest | Hoge prioriteit |
| a.context | Totaal, verdelen, gegevenselectie, twee bewerkingen | Bewerkingskeuze versus uitvoering/meerstapsprobleem | Hoge prioriteit |
| a.order | Rekenen met bewerkingsvolgorde en haakjes | Gebruikte rekenkennis versus volgorderegel | Vooralsnog één construct met taakvoorwaarden |
| b.recognize | Deel-geheel en getallenlijn, ook boven 1 | Breuk als hoeveelheid versus breuk als getal/representatie | Bronvergelijking nodig |
| b.equivalent | Waardebehoud bij uitbreiden/herleiden en ontbrekende component | Overlap met vereenvoudigen en gelijknamig maken | Niet alleen op vraagtekenpositie splitsen |
| b.simplify | Volledig vereenvoudigen, waarde versus notatie | Gemeenschappelijke factoren versus uitvoeren | Mogelijke afzonderlijke voorkennis, geen huidige splitsing |
| b.compare | Twee breuken vergelijken | Verschillende geldige strategieën geven geen afzonderlijk bewijs | Alleen bronmatig onderscheid volgen |
| b.order | Drie breukwaarden ordenen | Vergelijken als onderliggende kennis | Geen automatische credit voor b.compare |
| b.add | Gelijknamig/ongelijknamig optellen | Gelijknamig maken versus optellen van delen | Mogelijk apart in centrale bron |
| b.subtract | Niet-negatief aftrekken met verschillende noemerstructuren | Dezelfde noemerprocedure als optellen | Mogelijk apart; geen dekking van negatieve uitkomsten claimen |
| b.quantity | Deel van hoeveelheid en soms factor boven 1 | Breukrekenen versus schalen/verhoudingsdenken | Hoge prioriteit |
| c.read | Waarde, verschil, minimum/maximum uit tabel | Aflezen versus rekenen/conclusie | Hoge prioriteit |
| c.fill | Lineaire tabel aanvullen en regel afleiden | Gegeven regel toepassen versus regel vinden | Mogelijk apart |
| c.point | Gegeven coördinaten plaatsen | Verbanden versus meetkundige positionering | Domeinafbakening controleren |
| c.formula | Substitueren in gegeven lineaire formule | Niet hetzelfde als formule afleiden of algebraïsch omvormen | Niet zonder bron verbreden |
| c.graph | Tabel, schaal, punten en lijn construeren | Samengestelde taak met vier componentoordelen | Hoge prioriteit; componenten zijn nog geen aparte mastery |
| c.interpret | Waarde, richting, intervalverandering in lineaire grafiek | Aflezen versus beschrijven/berekenen van verandering | Hoge prioriteit |

Als voorlopige **primaire** domeinindeling stelt de CSV 13 Getallen, één Verhoudingen en zes Verbanden voor. Er is geen aparte huidige primaire Meten-en-meetkunde-route. Dat bewijst geen domeinvolledigheid: b.quantity raakt ook Getallen, c.point ook meetkundige positionering en contexten kunnen domeinen kruisen. Een verhaaltje over massa is nog geen meting van eenhedenkennis. De bron moet primaire/ondersteunende domeinen bepalen; A/B/C zijn modulelabels, geen officiële domeincodes.

## 4. Voorkennis: drie betekenissen uit elkaar houden

**Noodzakelijk** betekent dat een begrensde taak die kennis echt nodig heeft. De voorwaarde moet op variant/tier/features kunnen slaan; een hogere variant hoeft geen algemene blokkade voor een eenvoudigere variant te worden. Dit is een inhoudelijke relatie, niet automatisch een runtime-slot op oefenen.

**Ondersteunend** betekent dat de kennis een strategie of uitvoering helpt, terwijl er een andere geldige route kan bestaan. Tafels ondersteunen breukrekenen, maar een goed breukantwoord bewijst geen afzonderlijke tafelbeheersing. Een alternatieve geldige vergelijkingsstrategie blijft geldig.

**Diagnostisch** betekent een gerichte vervolgvraag bij een herhaald foutvermoeden. De edge beschrijft aanleiding en te toetsen hypothese. Een enkele fout is geen diagnose, en “eerste voorvaardigheid in een lijst” is geen volledige verklaring van het hiaat.

De huidige `prerequisites`-arrays onderscheiden dit niet. Versie 2 gebruikt via `prerequisiteFor()` meestal de eerste edge, met uitzonderingen. Daarom bevat de CSV zowel de **letterlijke lijst**, de **effectieve standaardroute** als drie **voorlopige inhoudelijke classificaties**. Voorbeelden:

- a.order noemt a.mul in de lijst, maar de huidige versie-2-routering kiest bewust geen automatische voorvaardigheid bij een volgordefout. Die edge mag niet als harde noodzakelijke tafelpoort in de centrale bank belanden.
- b.quantity noemt a.divide en b.recognize; standaard wordt alleen a.divide gekozen. Het specifieke vermoeden `quantity-divide-only` verwijst naar b.recognize. Beide lijsten gelijk behandelen zou het huidige gedrag verkeerd beschrijven.
- c.formula noemt c.fill/a.mul, maar een gegeven formule invullen vereist inhoudelijk niet altijd dat een leerling eerst een onbekende tabelregel kan afleiden. Maak van de bestaande fallback dus niet zonder beoordeling een harde noodzakelijke relatie.
- c.graph heeft c.formula/c.point; ook `scale-reading` valt nu terug op de eerste edge c.formula. De twintig-set heeft geen afzonderlijke schaalvaardigheid. Dit is een diagnostisch ontwerpgat, geen reden nu een centrale schaal-ID te verzinnen of Rekenlab te wijzigen.

Controleer later alleen het noodzakelijke deel op blokkerende cycli. Ondersteunende en diagnostische relaties kunnen terugwijzen, maar mogen de begrensde G1-hulp/terugkeer en wachttijd niet vervangen door een onbeperkte keten.

## 5. Moeilijkheid en bewijs vóór opname in een bank

Behoud de vijf vaardigheidsspecifieke tiers en het bestaande features-contract. De G2-descriptoren geven een eerste inhoudelijk vertrekpunt; zij zijn geen leeftijd, leerjaar of referentieniveau. Vergelijk nieuwe taken op getalgebied, bewerkingen, stappen, strategieaanbod, conceptuele structuur, representatie, context en benodigde voorkennis. Grotere getallen alleen zijn geen nieuwe denkstap. Strategieaanbod is geen waarneming van de gebruikte leerlingstrategie.

Vóór centrale opname is ook een variant-tier-toelatingstabel nodig. De huidige variantlijst wordt niet volledig door tier begrensd. Zo kan `b.equivalent` met variant `denominator` al op tier 1 worden gegenereerd, terwijl de G2-descriptor ontbrekende noemers vanaf tier 3 noemt. `b.simplify` kan met `improper` vanaf tier 3 onechte breuken tonen; de tabel benadrukt die bij tier 4. Dit zijn concrete punten voor kalibratie/bronafstemming, geen in deze documentatie stilzwijgend doorgevoerde correcties.

Nieuwe bankdekking moet G2’s onderscheid tussen een nieuw getal, een nieuwe presentatie en een essentiële structuur behouden. Houd G3’s actuele beheersing, historisch eerste feit en herhalingscontrole apart. Een bron kan doelen hiërarchisch groeperen, maar een ouderdoel of een goed samengestelde grafiek mag geen onbewezen kindvaardigheden beheerst verklaren.

## 6. Ontbrekende brongegevens en toelating

| Nodig | Minimale aanlevering | Zonder dit niet doen |
|---|---|---|
| Centrale inventaris | Oorspronkelijke IDs en doelteksten, bronlocatie/versie, eigenaar, status en grenzen/voorbeelden | Geen 157 IDs aanmaken of definitieve mapping publiceren |
| Leerjaardoelen | Alle oorspronkelijke doelrecords met doelgroep/leerjaar/leerroute zoals de bron die vermeldt; onderscheid herhaling, aanbod en beoogde beheersing | Geen 348 jaarlabels of 1F/1S/2F-koppeling afleiden uit tiers |
| Familiecatalogus | De 35 namen/IDs, per familie het wiskundige model, scope, varianten, domein en toegestane antwoordvormen | Niet 35 nieuwe namen verzinnen of drie modulefabrieken één-op-één aftrekken |
| Crosswalk | Bronrelaties tussen de drie inventarissen; zo nodig kandidaatmatches met reviewbesluit | Geen aantallen als bewijs van één-op-éénrelaties gebruiken |
| Didactische beoordeling | Voorbeelden/niet-voorbeelden, getypeerde voorkennis, moeilijkheidsdescriptoren en te meten bewijs | Geen onderwerpstitel gelijkstellen aan gevalideerde vaardigheid |
| Hergebruiksbesluit | Voor andere lokale banken exacte bron, inhoudelijke geschiktheid, auteurs-/licentiecontrole en noodzakelijke UI/corrector-aanpassing | Geen andere app importeren of banklabels ongemerkt universaliseren |

## 7. Geprioriteerde ontwikkelplanning — voorwaardelijke bouwrondes

De onderstaande termen zijn **bouwonderwerpen/zoekrichtingen**, geen ingevulde definities van de ontbrekende centrale bank. Iedere ronde krijgt pas centrale IDs en definitieve familie-ID’s nadat de bron die bevestigt. Dit is dus geen volledige ranglijst van 35 onbekende families. De volgorde is gemotiveerd door voorkennis, hergebruik en het kunnen aansluiten bij verschillende startpunten binnen groep 5–8 en vmbo 1–4; zij legt geen schooljaarprogramma vast.

| Ronde / afhankelijkheid | Te bevestigen bronvaardigheden en familieclusters | Waarom hier? | Hergebruik en mogelijke nieuwe invoer |
|---|---|---|---|
| 0 — eerst | Broninventaris, deduplicatie, scopes, crosswalk en een beoordeelde selectie | Alle volgende inhoud hangt af van echte definities | Bestaande code alleen als referentie; nog geen runtimebank |
| 1 — na 0 | Getalbegrip/plaatswaarde, vergelijken/ordenen/afronden en basisbewerkingen met gehele getallen; clusters getalrelaties en basisrekenen | Onderliggende plus/min-/getalkennis wordt in A/B/C gebruikt maar nu niet apart gemeten; sluit lacunes vóór meer samengestelde taken | Exacte rational-helpers, number/choice/sequence, bestaande corrector en sessies; geen nieuw antwoordtype nodig voor numerieke start |
| 2 — na 1 | Bronmatig bevestigde decimale/getekende getalrelaties en eenvoudige overgangen tussen breuk en decimaal | Nodig voor negatieve/halve waarden in C en latere verhoudingen/meten | Exacte getalinvoer en vergelijking; tekst/gegeven getallen eerst. Niet-afbrekende decimalen vereisen vooraf een expliciete afrondingsopdracht, geen impliciete gelijkwaardigheid |
| 3 — na 1/2 en relevante breukbasis | Verhoudingen, verhoudingstabel, deel/geheel, percentages en schalen zoals de bron die begrenst | Verbindt bestaande b.quantity met bredere toepassingen zonder die nu als volledige dekking te tellen | number/fraction/table/choice; gegeven verhoudingstabellen kunnen de tabelcomponent gebruiken. Een tabelcomponent alleen is nog geen geldige nieuwe generator |
| 4 — na 1/2; kan parallel aan 3 | Grootheden/eenheden en passende omzettingen; tijd/geld waar de bron die onderscheidt | Maakt contexten betekenisvol en opent het nu niet apart gemeten domein Meten en meetkunde | number bij gegeven eenheid of gevraagde minuten. Waarde-plus-eenheid of kloknotatie vraagt eerst een gedeeld antwoord-/UI-ontwerp; niet al stilzwijgend aanwezig |
| 5 — na 4 en noodzakelijke bewerkingen | Bronmatig begrensde omtrek/oppervlakte, daarna inhoud en samengestelde figuren/schaal | Onderscheid lengte, oppervlakte en inhoud moet vóór complexere toepassing aantoonbaar zijn | Numerieke antwoorden met gegeven maten; Toetslab Vlakke figuren als te beoordelen inhoudelijke bron. Geen fysieke schermmeting; interactieve constructies krijgen apart ontwerp |
| 6 — op bestaande C, na benodigde getal-/meetkennis | Andere in de familiecatalogus bevestigde tabellen/diagrammen en interpretatietaken | Laat hogere interpretatie steunen op lezen en getal-/eenheidsbegrip; bestaande lineaire taken eerst behouden | number/choice/table vaak herbruikbaar. Staaf-/meervoudige diagrammen vragen passende nieuwe weergave; de huidige lineaire tekenbeoordeling is geen algemene diagramcorrector |
| Vervolg — alleen na complete catalogus | Overige bevestigde families, gerangschikt met dezelfde criteria | De onbekende rest kan nu niet verantwoord worden benoemd of geteld | Nieuwe symbolische invoer, complexe constructies of andere antwoordtypen eerst als afzonderlijk voorstel |

Ronde 4 hoeft niet op percentages te wachten en ronde 6 kan voor eenvoudige bevestigde afleestaken eerder parallel lopen. Binnen een ronde krijgt noodzakelijke voorkennis voor meerdere andere doelen voorrang, daarna taken die bestaande invoer/corrector gebruiken, daarna toepassingsvariatie; een grote nieuwe invoercomponent komt later. Eén terugkerend boek-/jaardoel is geen reden om dezelfde vaardigheid als nieuw ID te dupliceren.

| Ronde | Vereiste regressies vóór een latere bouw-PR |
|---|---|
| Iedere ronde | Onafhankelijke rekenorakels; dezelfde seed + generatorversie geeft dezelfde opgave; juiste/foute invoer en notatie; inhoudsdekking; G1-hulp/terugkeer/spreiding; G2-profielen D/H waar geraakt; G3-herhaling/IDs/herstel; geen tweede historisch eerste feit; Rekenhuis-contract 1.0; toetsenbord/touch/mobiel |
| 1 | Nul, plaatswisselingen, grensoverschrijdingen, bewerkingsrichting, passend afronden; ontbreken van voorvaardigheid mag andere doelen niet blokkeren |
| 2 | Minteken/komma/punt, equivalente exacte breuken, negatieve volgorde, afrondingsgrenzen en notatie versus waarde |
| 3 | Direct/invers waar toegestaan, verkeerde basis bij percentage, factor versus verschil, realistische gehele aantallen en exactheid van tabellen |
| 4 | Dimensie/eenheid, machten van omzetfactoren, tijd niet behandelen als honderdste delen, betekenis van geldafronding en eventueel nieuw antwoordtype |
| 5 | Omtrek versus oppervlakte/inhoud, ontbrekende/overbodige maten, figuurgrenzen en schaalfactor versus oppervlaktefactor; geen pixels als echte centimeters |
| 6 | As-/schaal-/eenheidslezing, gegevens buiten bereik, geen ongeoorloofde extrapolatie; behoud van de vier bestaande lineaire grafiekoordelen en geldige alternatieve schalen |

De huidige grafiektolerantie 0,12 coördinaateenheid is geen algemene meetkundige meetmarge. Nieuwe eenheden-, tijd-, meet- of constructieantwoorden vereisen een expliciete toetsregel en toegankelijkheidskeuze. Er wordt in fase 37 niets toegevoegd.

## 8. Behoud van voortgang en besluitpunten

De voorgestelde datastructuur is een beoordeelde catalogus naast de bestaande runtime-identiteit, geen automatische hernoeming. Houd alle huidige skillIds, vragen, generatorversies, gebeurtenissen, historie en G3-referentietiers ongewijzigd. Een bevestigde relatie kan later metadata tonen; zij verplaatst nog geen beheersingsstatus of beloning. Bij één-naar-meer of gedeeltelijke overlap kan oud samengesteld bewijs geen zelfstandige nieuwe beheersing van alle subvaardigheden opleveren.

Bij een latere technische opdracht moeten onder meer `skills.mjs`, de generator-dispatch en de whitelist in `recovery.mjs` samen worden beoordeeld. Anders kan een nieuwe onbekende ID bij herstel worden geweigerd. Dit is een toekomstige compatibiliteitseis, geen wijziging aan die bestanden in deze PR. Rekenhuis en resultaatcontract 1.0 blijven ongewijzigd; een echte contractwijziging zou een aparte beslissing vragen.

**Gevraagde beoordeling:** broninventaris en open vragen; de twintig voorlopige concept-/domeinrelaties; het onderscheid in voorkennis; de datastructuur en voorwaardelijke bouwvolgorde. Voor een complete inhoudelijke bank ontbreken eerst de oorspronkelijke recordlijsten. Akkoord op dit verslag betekent nog geen akkoord op technische bankimplementatie, vaardigheidssplitsing, migratie, nieuwe generatorfamilies of publicatie.

## 9. Daadwerkelijke controles in deze analyse

- Runtime-inventaris van twintig unieke IDs en 43 variantnamen; voor antwoordtypen zijn **4.300 generatoraanroepen** bekeken: 43 varianten × vijf tiers × twintig seeds. Dat is metadataonderzoek, geen nieuwe onafhankelijke wiskundige validatie.
- De CSV is vergeleken met de actuele runtime-definities: exact twintig IDs/labels, letterlijke prerequisites, varianten, generator-ID’s en geobserveerde antwoordtypen; geen centrale IDs of leerjaardoelen ingevuld. Alle honderd bronverwijzingen en de relatieve documentlinks zijn gecontroleerd; de JSON-voorbeelden zijn parseerbaar. De twintig gedeclareerde voorkennisrelaties verwijzen naar bestaande IDs en bevatten geen cyclus. Dat valideert nog niet hun didactische noodzakelijkheid.
- Bestaande model-/G1/G2/G3-tests opnieuw uitgevoerd: **70/70 groepen geslaagd**. De bestaande matrices controleren 20.000 oude en 43.000 nieuwe parametersets met onafhankelijke antwoorden; dat is een aparte bestaande test, niet boven op de 4.300 als unieke inhoudsdekking geteld.
- `tools/controleer.py`: 76 HTML-bestanden en 36 onderdelen in acht vakken, alles in orde. De bestaande algemene browsercontrole op de oorspronkelijke onderzoeksbasis: **61 pagina’s in orde**, met de twee bekende horizontale-scrollwaarschuwingen voor Schakelingenlab en het practicum. De model- en browserresultaten dateren van vóór de aanvullende Rekenhuis-merge; de onderzochte Rekenlab-code is bytegelijk. De statische repositorycontrole is ook na bijwerken van main herhaald. Definitieve CI-status wordt bij de PR vermeld. Er is geen aangepaste productpagina om opnieuw vorm te geven.
- Geen nieuwe producttests of productiecode geschreven. De diff wordt uitsluitend toegestaan onder `overdracht/`; bestaande bestanden, resultaatcontract, Rekenhuis en leerlingopslag blijven bytegelijk aan de gekozen basis. Deze controles valideren de documentatie en bestaande software, niet de ontbrekende 157/348/35 of onderwijsnormen.

Na deze ene documentatie-PR stopt de uitvoering. Eerst beoordeling en bronaanvulling, daarna eventueel een afzonderlijk goedgekeurde implementatieopdracht. Geen automatische merge of publicatie.
