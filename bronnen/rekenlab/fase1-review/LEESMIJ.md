# Fase 1 — onafhankelijke review en herstel, 6 november 2026

**Fase 1 is niet vrijgegeven. Geen bestaande PR gemergd. Fase 2 naar 61 kan nog niet veilig starten.**
Productie blijft 60 vaardigheden / generator 2.8.0. De bronproef is geen actieve vaardigheid.

Basis: actuele GitHub-main `7554cfc750b6012c180f74caa01724ca1ca87ec7`.
Beoordeelde oorspronkelijke heads: #348 `278d3fd`, #349 `f805121`, #350 `6eece4d`.
Eigen branch `codex/rekenlab-fase1-review`, vanaf deze main. De drie oorspronkelijke
branches zijn niet gewijzigd. Deze reviewbranch combineert hun bronwijzigingen en
het hieronder beschreven herstel; hij is een **geblokkeerde reviewkandidaat**, geen
advies om de drie concept-PR's ongecontroleerd te vervangen door één merge.

Gelezen: AGENTS.md, LABSTIJL.md, ontwerpstandaard, actuele Rekenlab-LEESMIJ,
4G-OVERDRACHT, reviewrapport/tiermatrix/tegenvoorbeelden uit #292, de drie
PR-beschrijvingen en gewijzigde bronnen/tests/overdrachten, G2/G3-overdrachten,
actuele adaptive/session/generator-versieroutering en resultaat.schema.json 1.0.
Alle tien 4H-vormen zijn inhoudelijk en in Chromium onderzocht. Dit is een nieuwe
review van het werk van de oorspronkelijke maker; het eigen aanvullende herstel
is geen review door een tweede persoon en geen leerling- of docentacceptatie.

De sessie-agentinventaris bevatte alleen deze reviewagent. Open GitHub-PR's:
#348–#350 en Weerlab #308–#310. Geen andere open Rekenlab-wijziging aangetroffen.
GitHub maakt niet zichtbaar of elders een agent zonder gepushte PR bezig is;
daarover is geen afwezigheid geclaimd. Werk van Claude en andere agents op main is behouden.

| PR (oorspronkelijke head) | Didactische review | Technische controles | Merge | Resterende blokkade |
|---|---|---|---|---|
| #348 | **NO-GO** als volledige vijf-tierbron; T2–T4 GO, T5 begrensd GO met voorwaarden | 4H-orakel, onafhankelijke handankers, 12.000 oude aanvalstuples, nieuwe blinde strategieën; Chromium alle vormen | Nee | T1 mist betekenisvolle niet-visuele afleesroute; concept en CI skipped; T5-claim begrenzen |
| #349 | **NO-GO** oorspronkelijke oplevering; T4 GO, T5 GO met voorwaarden na herstel | 6.000 aanvalstuples; bereik/resolutie/tijd, planversies/rubric, expliciet primair bewijs; hersteltests groen | Nee | Hulpinhoud niet gelogd in oorspronkelijke head; herstel zit uitsluitend in deze PR; concept/geen groene GitHub-CI |
| #350 | **NO-GO** oorspronkelijke oplevering; lokale docentroute bruikbaar na herstel | Eenheden, schemas, taakversies, hulpstatus, feedbackkoppeling, vervalste claims, schattings- en planimport; hersteltests groen | Nee | Eerst hersteld #349; nieuwe dossiercontrole nog niet overgenomen; concept/geen groene GitHub-CI |

## .010 — oordeel per tier en vorm

| Tier | Vormen | Oordeel en onderbouwing |
|---|---|---|
| 1 | wijzer / verschoven verticale schaal | **NO-GO.** Visueel moet de leerling de stap uit drie labels en tussenstreepjes bepalen en de pijl lezen. Mobiel/desktop zijn streepjes en pijl onderscheidbaar. De toegankelijkheidsboom bevat alleen een globale SVG-naam, geen labels/streepjes of bruikbare pijlrelatie. Een toetsenbordbedienbaar invulveld maakt de schaal zelf niet toegankelijk. Zie browserresultaat.json. |
| 2 | afronden / corrigeren vóór afronden | **GO voor het genoemde rekendoel.** Veelvouden van de opgegeven stap; positieve halve stappen naar boven; correctie eerst. Instructies spreken elkaar niet meer tegen. Extra nul en exacte breuken worden geaccepteerd. Geen bewijs van significante-cijfernotatie. Handanker 1,25 op stap 0,1 → 1,3; 1,2 afgewezen. |
| 3 | gesloten interval / toetswaarde | **GO.** Totale fout bevat afronden al. Grenzen tellen mee, geen dubbeltelling. Grenzen en breedte of lidmaatschap worden apart gevraagd. Seed 17: 94±0,15 → [93,85;94,15], breedte 0,30; ondergrens is mogelijk. Alleen ja/nee is nooit genoeg. |
| 4 | combineren / inverse resolutiebudget | **GO binnen het expliciete deterministische model.** Halfopen afrondband plus aparte gesloten instrumentfout, alle combinaties mogelijk. Bovengrens blijft open. Maximale resolutiestap is tweemaal het resterende budget. Handanker [1,15;1,25)+[-0,05;0,05] → [1,10;1,30); gesloten bovenkant afgewezen. Geen statistische onzekerheidsclaim. |
| 5 | verschil / drie instrumentbudgetten | **GO met voorwaarden.** Verschilextremen en afzonderlijk besluit; alleen strikt positieve ondergrens bewijst groter. Rakende intervallen leveren geen bewijs van verschil of gelijkheid. Instrumentgrens s+2e bevat twee halve stappen plus twee instrumentgrenzen; bereik en budget worden afzonderlijk beoordeeld. Alle combinaties mogen optreden; gedeelde offset is expliciet uitgesloten. Dit beoordeelt begrensde numerieke argumentatie, geen vrij betoog of algemene meetkundepraktijk. |

De tiers veranderen daadwerkelijk van denkhandeling: aflezen → correctie/rapportage
→ totale band interpreteren → aparte bijdragen en inverse eis → verschilbewijs en
meerdere gekoppelde instrumentvoorwaarden. Niet iedere losse T5-taak is moeilijker
dan iedere T4-taak; de cumulatieve complexiteit neemt wel toe. Vrijgave van een
bredere T5-claim dan deze berekeningen vereist een aparte inhoudelijke beslissing.

De zes oude #292-routes zijn opnieuw betrokken: minderheids-ja/nee, breedste
halfopen optie, teken uit aangeboden verschilinterval, vaste resolutierang,
en de twee instrumentoptie-/redenzinlekken. De aangeboden lekopties bestaan
niet meer. De herhaalde 18.000 tuples bewijzen die structurele reparatie,
**geen** 18.000 zelfstandige leerlingenoplossingen. 4H gebruikt daarnaast een
apart trainings-/testdeel met volledige antwoordvectoren; sporadisch raden
scoort soms, geen geteste strategie scoort gegarandeerd. 4I's oude blinde
strategieën vullen getalvelden niet in en scoren daarom nul: dit bewijs op
zichzelf zegt weinig over alle denkbare numerieke heuristieken. De aparte
bereik-/resolutiehandankers en veldmutaties toetsen de inhoudelijke voorwaarden.

## .001 — instrumenten, meetplan en bewijsvoorstel

T1–T3 van 4G blijven behouden; eerdere GO's uit #292 worden niet opgewaardeerd
tot nieuwe leerlingvalidatie. T4 vraagt bereik én resolutie, nul tot drie passende
instrumenten en bij de expliciete tijdvoorwaarde alle gelijke winnaars.
De instrumentpositie is geen vaste sleutel. Een positieve bovenmarge bewijst
geen volledig bereik: seed 17, doel 13–26, instrument A 14–31 blijft ongeschikt.
Een fijnere resolutie met te klein bereik wordt eveneens afgewezen.
Dit zijn abstracte specificaties A/B/C, geen herkennings- of bedieningsproef
van echte instrumenten. De numerieke marges en afzonderlijke beslissingen zijn
een beperkte onderbouwing; vrije argumentatie vraagt docentbeoordeling.

T5 bewaart de eerste indiening en verbeteringen als aparte versies. De docent
leest de gekozen versie en beoordeelt zeven rubriccriteria. Na herstel zijn
ook de ratings naast de vrije feedback zichtbaar. De controleberekening geeft
nooit planbewijs, primaire credit of beheersing. Hints en het tonen van de
controleberekening maken volgende indieningen geholpen; de eerste eigen versie
blijft onveranderd. Bewaren is hier tabbladgeheugen plus lokale JSON-download,
geen automatische opslag bij herladen. Open-antwoorden levert het teruglezen.

Het bewijsvoorstel bewaart primaire signalen los van recente doel-tierprestatie;
de modelproef is bereikbaar met twee onafhankelijke inhoudsgevallen per signaal.
Verval, fouten, hulp, verbeteringen, andere skills, onbeoordeelde docenttaken en
na-startbewijs voor G3 worden onderscheiden. **Gevonden en hersteld:** de proef
controleerde niet expliciet `primaryEvidenceEligible`; een rij met die vlag false
kon toch meetellen. Nu is expliciet true vereist. Er wordt nooit promotie
teruggegeven. Dit blijft een voorstel: plannerbereikbaarheid, wachttijd en
historisch behoud zijn niet in productie geïntegreerd. De bestaande
G2-tierfilterklem uit #292 bestaat dus nog voor een toekomstige uitbreiding.

## Werkelijk hersteld

1. Hulptekst, getoonde controleberekening en automatische feedback worden als
   gebeurtenissen met een antwoordgrens bewaard. Voorheen bleef alleen een
   hulpboolean over. De inhoud van de eerste indiening wordt niet herschreven.
2. Eigen meetplanconcepten in 4I blijven bij taakwissels bewaard.
3. Rubricratings zijn in beide docentpreviews zichtbaar bij de juiste versie.
4. Dossiers controleren een expliciete taakinhoudsversie naast de logboekversie,
   en het exacte antwoordschema voor schatting of plan. Een verwisseld schema,
   teruggedraaide hulpstatus of losgeraakte notitie wordt geweigerd.
5. Ingelezen notities heten per notitie **ongeverifieerd**. Correctheids- en
   beheersingsclaims worden verwijderd, deelcontroles opnieuw berekend.
   Notities krijgen nooit `evidenceEligible:true`.
6. De gedeelde schattingscorrector kon via een import met referentie-eenheid
   `constructor`/`__proto__` een geërfde objecteigenschap als eenheid gebruiken
   en crashen. Alleen eigen sleutels in de eenhedentabel worden nu gebruikt.
7. Ook de controleberekening van het vloeistofplan spreekt nu consequent over
   porties; de oude voorwerpenformulering keerde daar nog terug.
8. Het afzonderlijke bewijsvoorstel weigert nu expliciet niet-primaire rijen.
9. Het testimportconflict tussen A en B/C is opgelost met behoud van alle imports.

Het lokale prototypecontract is daarom `local-review-2`. Oude `local-review-1`
proefdossiers missen de controleerbare taakversie en het hulplog en worden
expliciet geweigerd; zij worden niet stilzwijgend als geverifieerde nieuwe
historie opgevoerd. Bestanden worden niet aangepast. Dit raakt geen historische
productiesessies en verandert resultaatcontract 1.0 niet. Een lokale docentnotitie
blijft ook na herstel formatief en zonder geverifieerde docentidentiteit.

## Werkelijk uitgevoerde controles

| Controle | Resultaat |
|---|---|
| Snelle modelingang op geïntegreerde herstelbasis | **199/199**, 40,80 s; nul mislukt/overgeslagen |
| Gerichte herstel- en onafhankelijke handankertests, ook na laatste kleine log-/importaanpassing | **10/10**, 0,37 s |
| 4H-gerichte orakelmatrix, inclusief afzonderlijke gemarkeerde grensseedproef | **4/4**; alle drie dimensies; 120 voorbeelden `--check` actueel |
| #292-aanvalsbasis | **12.000 .010 + 6.000 .001 tuples**; resultaten in aanvallen-4h.json en aanvallen-4i.json |
| Beide bouwcontroles | **57 bronbestanden / 75 browsermodules** in orde |
| Repositorycontrole | **Geen fouten**; bestaand Meetlab-leerhulplink-aandachtspunt |
| Beperkte Chromium-browserproef | **30 scenario's**, 390/1280; tien 4H-vormen, twee T4-vormen, planversies/docentroute, schattings- én planimport; nul pagina-/HTTP-fouten, externe requests of horizontale overloop |
| Werkelijke beeldinspectie | Bestaande mobiele/desktopschaal, interval en instrumenten bekeken; vier nieuwe beelden alleen voor gewijzigde docent-/dossierweergaven; [één overzicht](beelden/overzicht.jpg) |

De eerste browserpoging brak af op een test die hetzelfde uploadbestand opnieuw
selecteerde zonder het veld te legen en zonder op de asynchrone lezing te wachten.
De test is hersteld; de complete beperkte proef slaagde daarna. Geen rode poging
als groen opgevoerd. De eerste dossiermodeltest faalde na de contractwijziging
omdat zijn fixture geen taakversie had; de fixture en strengere afwijzingsgevallen
zijn aangepast en daarna groen. De laatste kleine log-/importaanpassing is
modelmatig gericht nagecontroleerd; de 30 browsergevallen zijn daarvoor niet
nogmaals herhaald. Er is geen voortdurende zware regressieketen gedraaid.

WebKit 26.5 is gedownload maar start niet: GTK4, Graphene, HarfBuzz-ICU, Manette,
Hyphen en GLES ontbreken op de host. Dit telt **niet als geslaagde WebKit-test**.
Geen echte schermlezer, fysieke apparaten of onafhankelijke leerlingproef.
De toegankelijkheidsboom bewijst de ontbrekende T1-route, geen schermlezeracceptatie.
Geen volledige historische modellen, historische browsermatrix, Rekenhuis-suite
of volledige GitHub-workflow gestart: er is nog geen vrij te geven eindkandidaat.
Geen publicatieworkflow gestart. Oorspronkelijke GitHub-checks zijn alle skipped,
geen groen CI-bewijs. De eigen herstel-PR blijft daarom concept.

## Behoud en veilige vervolgstappen

De volledige diff tegen actuele main bevat geen wijzigingen in `site/`,
Rekenhuis, historische fixtures, resultaat.schema.json, productieplanner,
versieregistratie, tools, hosting, secrets of workflows. De snelle set doorloopt
alle 60 vaardigheden; productie blijft 2.8.0. Historische sessiecompatibiliteit
is behouden door bytegelijke productiecode, niet door een nieuw geclaimde
volledige historische run. Bestaande websitebestanden blijven bytegelijk.
Er is niets geactiveerd, gemergd of via deze opdracht gepubliceerd.

#348 kan niet worden vrijgegeven voordat een betekenisvolle niet-visuele
schaalroute bestaat en is beoordeeld. Een tekst die de gezochte waarde weggeeft
of een generieke SVG-naam lost dat niet op. Daarna zijn toegankelijkheidsproef,
begrensde T5-claim en werkelijke verplichte CI nog nodig.

#349 heeft eerst het eigen log-/bewijsherstel nodig. #350 volgt pas op die
herstelde basis en moet na een eventuele #349-merge opnieuw tegen main worden
vergeleken. Bij afzonderlijke overname: behoud alle modelimports en neem de
4I-logboekwijziging vóór de nieuwe dossierlezer over. De gecombineerde
reviewbranch mag deze afhankelijkheid niet verhullen. Voor onafhankelijke
merges moeten de herstelwijzigingen per afhankelijkheid worden overgenomen
of moet eerst een afzonderlijk positief beoordeelde herstelkandidaat volgen.
De bestaande PR-branches zijn daarvoor niet overschreven.

Geen mergevrijgave en nog geen fase-2-integratie. De concrete eerstvolgende
stap is sluiting van T1-toegankelijkheid en herreview van het herstel, daarna
niet-conceptkandidaten met echte groene GitHub-CI. Pas dan is een afzonderlijk
plan voor centrale samengestelde invoer, bereikbaar G2/G3-bewijsbehoud en
bevriezing van 2.8.0 zinvol. Een latere bronmerge activeert nooit automatisch
vaardigheid 61.
