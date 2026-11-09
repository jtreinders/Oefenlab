# Grammaticlab fase 8 — kwaliteitsaudit

Datum: 9 november 2026. **Advies: nog niet publiceren als zelfstandige leerroute.** De app kan oefeningen selecteren en exact nakijken, maar biedt na een fout geen verbeterpoging en geen oplopende hints. De uitleg toont vooral uitkomsten; de denkstappen worden niet aan de voorbeeldzin gekoppeld. Groene modeltests zijn daarom onvoldoende voor vrijgave voor zelfstandig leren.

## A. Managementoverzicht

| Onderdeel | Oordeel | Onderbouwing |
| --- | --- | --- |
| Uitlegpagina’s | voldoende | De negen basisdefinities en 54 niveauexemplaren zijn in de beschreven schoolgrammaticale context bruikbaar. Vaktermen, voorkennis en niveauopbouw vragen aanscherping; PV wordt ten onrechte als zelfstandig zinsdeel gepresenteerd. |
| Interactieve voorbeelden | onvoldoende | Openklappen onthult markeringen en een algemene reden. De stapnavigator verandert geen ontleding. Bij onderwerp/gezegde zijn verschillende functies gelijk gemarkeerd. |
| Begeleid oefenen | onvoldoende | Werkelijke tussenstappen en adaptieve hulp zijn aanwezig. Na één fout vergrendelt de selectie en verschijnt het volledige antwoord; herstel op dezelfde zin ontbreekt. Hint is niet opgebouwd. |
| Zelfstandig oefenen | onvoldoende | Vrij proberen en hulpstand ‘Zelfstandig oplossen’ werken technisch. Verdiepende uitleg wordt niet systematisch geoefend; herhaald oefenen kan de beperkte bank uitputten. |
| Didactische samenhang | onvoldoende | Geen overdracht van uitlegonderwerp/niveau naar oefenen; geen zichtbare voorkennisroute of onderbouwde overgang naar nieuwe denkhandelingen. |
| Vormgeving | voldoende | Rustig, leesbare 17px-tekst, ruime tokens en geen overloop in de onderzochte schermmaten. Op mobiel staat de oefening ver onder instellingen/strategie en raakt de feedback deels buiten beeld. |
| Toegankelijkheid | onvoldoende | Tabs en tokens werken met toetsenbord en zichtbare focus. Focus na Volgende gaat naar de instellingen; de uitlegstap verliest focus. Axe vindt geen bevestigde AA-overtredingen in zes scans, maar dat bewijst geen bruikbare schermlezerroute. |
| Technische betrouwbaarheid | onvoldoende | 190 reguliere tests slagen; behoud bij normale tabwisseling/herladen werkt. Bankuitputting zonder herstel, stil opslagverlies bij blokkering en een rendercrash bij ongeldige sessie blijven open. De uitgebreide volumetest faalt. |

Dit is een deskundige inspectie en simulatie, **geen leerlingonderzoek en geen bewijs van leereffect**. Geen leerlingfunctionaliteit, corpusimport, bank, gedeelde stijl of workflow gewijzigd. Niets gemergd of gepubliceerd.

## Onderzoeksbasis, afbakening en samenloop

- Onderzochte PR: [#420](https://github.com/jtreinders/Oefenlab/pull/420), concept, branch `feat/nederlands-grammaticalab`, commit **`717086946842fedbbd868703aac5762acf603819`**. De remote-head is tijdens de audit opnieuw gecontroleerd en was gelijk.
- Auditbranch: `audit/grammaticalab-fase8-20261109`, afgetakt van die commit. De audit-PR richt zich op de featurebranch, zodat de diff uitsluitend auditdocumentatie en testhulpmiddelen bevat. Een PR naar main zou ook de volledige nog ongepubliceerde app omvatten.
- Parallel werk gecontroleerd: [#421](https://github.com/jtreinders/Oefenlab/pull/421) bevat het corpus; [#422](https://github.com/jtreinders/Oefenlab/pull/422) koppelt corpuszinnen aan de app en richt zich eveneens op de featurebranch. Geen van beide is overgenomen, aangepast of als getest resultaat gepresenteerd. Na integratie is herhaling van de bank- en browseraudit nodig.
- Gelezen: actuele `AGENTS.md`, `LABSTIJL.md`, `overdracht/ONTWERPSTANDAARD.md`, ontwikkelplan met historische fases 1/2, fase 3/4/5/6, annotatie- en semantiekoverdracht, bronbriefing, runtimecode en relevante tests. Oudere tellingen en nul-productieclaims zijn historisch; actuele tellingen hieronder komen uit de werkelijke export.
- De expliciete browseropdracht van JT valt binnen de uitzondering in AGENTS.md §3/§9. Geen nachtworkflow of publicatie gestart of verondersteld.
- De negen basisdoelen × drie niveaus zijn afzonderlijk beoordeeld. De acht extra uitlegmogelijkheden zijn geïnventariseerd, maar vormen geen extra 24 beoordeelde oefencellen.

## Architectuur: wat bestaat werkelijk?

Alle runtimebestanden hieronder staan in `site/nederlands/grammaticalab/`.

| Laag | Bestanden | Werkelijk gedrag en grens |
| --- | --- | --- |
| Ingang | `index.html`, `app.mjs` | Statische ES-modules. Start standaard Vrij proberen; deeplink `?tab=` en opgeslagen tab gaan vóór. Geen installatie of serveranalyse. |
| Basisuitleg | `theory.mjs`, `theory-modules.mjs`, `lesson-levels.mjs`, `lesson-view.mjs` | Negen doelen, 27 uitlegcellen, twee openklapvoorbeelden per cel, één meerkeuzecontrolevraag. Definitie, strategie en uitzonderingen zijn per onderwerp grotendeels identiek over niveaus. |
| Voorbeeldinspectie | `theory-example.mjs`, `lesson-view.mjs` | Eén vaste zin op elk niveau: ‘De leerling heeft de docent mijn nieuwe boek gegeven.’ Markering aan/uit; geen eigen antwoordselectie. |
| Stapnavigator | `lesson-view.mjs` | Vorige/Volgende toont steeds een andere strategieregel. Verandert geen woordmarkering of uitgewerkte tussenstap. |
| Begeleid oefenen | `app.mjs`: `route`, `initQuestion`, `action`; `session.mjs` | Tien opgaven. WG: PV→WG; OG: PV→OG; LV: PV→onderwerp→WG→LV; MV: idem plus MV; LW/BN: ZN→doel; PV/ZN/VN: direct doel. Alleen toegelaten tussenstappen. |
| Zelfstandig | `app.mjs`, `session.mjs` | Vrij proberen: 5/10/15/20/30 opgaven, feedback zonder beheersingslabel. Begeleid: na twee schone opgaven hulp 0→1, na drie verdere schone opgaven 1→2. Een fout of hint verlaagt hulp bij de volgende opgave. |
| Nakijken | `answers.mjs`, `app.mjs` | Exacte token-ID-sets, apart ontbrekende/extra woorden, aparte OG-vakken. Volgorde van aanklikken is irrelevant. Geen acceptatie van alternatieve grammaticale analyses. |
| Feedback en hints | `app.mjs`, `theory.mjs` | Eén inhoudelijke, vaste hint per doel. Controle toont ontbrekend/te veel aantal, volledige oplossing, algemene verklaring en hint; daarna zijn tokens geblokkeerd. |
| Bank en kwaliteitskeuze | `production.mjs`, `bank-runtime.mjs`, `quality.mjs`, `safety.mjs` | Werkelijke export: 2.112 zinnen; 312 AI/docent-toegelaten, **0 formeel docentgoedgekeurd**. Standaard AI/docent. Experimenteel apart. Selectie spreidt constructies en weigert recente ID’s/fingerprints; geen livegeneratorfallback. |
| Niveau | `catalog.mjs`, `lesson-levels.mjs`, `app.mjs` | Praktische labels 1F/2F/3F, geen officiële grammaticale referentieniveaus en geen leerjaren. Uitleg vermeldt dit deels; docentblok licht status verder toe. Instellingen verschillen per werkvorm. |
| Voortgang | `session.mjs`, `app.mjs` | `grammaticalab-sessie-v1`: instellingen, reeksen, selecties, hints, stap, resultaten, hulp, uitleghistorie en gehaalde onderdelen. Acht van tien schoon = ronde-indicatie. Stoppen bewaart één hervatbare reeks per werkvorm. |
| Meldingen | `bank-runtime.mjs`, `app.mjs` | Lokaal meldpunt, andere zin, vrijwillige export; geen automatische verzending. |

**Aanwezig buiten de negen oefendoelen:** acht uitbreidingsuitlegmodules zijn al in de keuzelijst bereikbaar (hoofd-/bijzin, neven-/onderschikking, betrekkelijke/beknopte bijzin, actief/passief, naamwoordelijk gezegde, voorzetselvoorwerp/bepalingen). Zij hebben geen overeenkomstige leerlingoefenroute. Generatoruitbreidingen en de fase-6-bronbatch blijven kandidaat-/reviewmateriaal buiten de leerlingbank. Woordvorming en modaliteit zijn uitsluitend voorstellen in `bronnen/grammaticalab/uitbreidingen/voorstellen.mjs`. Geen ervan telt als bewezen oefenfunctionaliteit.

## Methode en bewijs

Bewijsmateriaal: [auditmap](../bronnen/grammaticalab/audit-fase8/LEESMIJ.md). De JSON-bestanden bevatten echte uitvoer, geen gesimuleerde browserbeelden.

1. Alle 27 uitlegcellen gelezen: definitie, strategie, uitzonderingen, beide voorbeelden en alle drie feedbackkeuzes. 54 gemarkeerde voorbeelden gecontroleerd op tekst en afbakening. De browser opende beide voorbeelden en koos fout, fout, goed. In 27 van 27 cellen bleef de uitlegtoestand bij herladen behouden.
2. Per cel drie huidige AI-toegelaten oefenmodellen bekeken: **81 onderwerpmodelinspecties op 80 unieke zinnen**, met volledige tokens, deelzinnen en antwoordsets in [inhoud.json](../bronnen/grammaticalab/audit-fase8/inhoud.json). Bij LV/MV vanaf 2F zijn aanwezigheid en afwezigheid opgenomen. Deze gerichte steekproef is geen foutpercentage van de hele bank.
3. In echte Chromium per cel twee complete begeleide rondes van tien (**540 opgaven, 972 gecontroleerde stappen**): foutloos en fout-/hintscenario’s. De foutreeks wisselt lege, verkeerde en onvolledige selecties af; een leeg verwacht antwoord kan daarbij terecht goed zijn. Alle werkelijk bereikte tussenstappen zijn doorlopen. Vergrendeling betekent dat een tweede antwoordpoging op dezelfde stap niet mogelijk is.
4. Per cel ook Vrij proberen gestart en eerste antwoord gecontroleerd. Beide werkvormen en uitleg op 390/768/1280 px bekeken via layoutmetingen; begeleide stappen aanvullend vóór en na controle op alle drie breedtes. Voorbeelden, actieve selecties, hints en stappen gecontroleerd na tabwisseling en herladen.
5. Extra scenario’s: gemengd leerlingprofiel, stoppen/herladen/hervatten, wijzigen onderwerp/niveau tijdens actieve reeks, dubbele controle/volgende, hint→aanpassing, echte geweigerde opslag, beschadigde sessie, docentkeuze zonder dekking, bankuitputting, langste toegelaten 3F-zin, toetsenbord, zes axe-scans.

De browsercontrole gebruikt de opgeslagen antwoorden om bediening te verifiëren. **Dat is geen onafhankelijke grammaticale juistheidscontrole.** De inhoudelijke inspectie hierboven is een afzonderlijke lezing door deze auditor; er was geen tweede menselijke of blinde modelbeoordelaar voor deze audit. Bestaande referentie-implementaties en eerdere onafhankelijke reviews zijn opnieuw als regressiebewijs gebruikt. De fase-6-tekstparser is technisch afzonderlijk van de generator, maar volgens de overdracht van dezelfde auteur. Onafhankelijke docentvrijgave wordt hier niet geclaimd.

## B. Matrix van alle 27 combinaties

G = goed, V = voldoende, O = onvoldoende. ‘Correctheid’ betreft de onderzochte inhoud binnen de beschreven schoolgrammaticale scope, niet een garantie voor de gehele bank. ‘Voorbeelden’ betreft de twee uitlegvoorbeelden samen met de drie oefenmodelinspecties. ‘Feedback’ en ‘zelfstandig’ omvatten de werkelijke oefenroute. Gemeenschappelijk voor alle rijen: F8-01/02/03/06/07. Daarom betekent een V bij uitleg niet dat de volledige route gereed is.

| Onderwerp | Niveau | Correctheid | Begrijpelijkheid | Voorbeelden | Feedback | Zelfstandig leren | Specifieke bevinding |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Persoonsvorm | 1F | V | V | G | O | O | Blaft/loopt juist gemarkeerd; tijdproef concreet. Label ‘zinsdeel’ onjuist, vaste inspectiezin al perfectum; F8-10/16. |
| Persoonsvorm | 2F | V | V | G | O | O | Heeft/willen correct tegenover gebakken/vertrekken; deelwoord en infinitief niet ter plaatse uitgelegd. Controlekopie geeft weinig transfer; F8-12/16. |
| Persoonsvorm | 3F | V | V | G | O | O | Zocht/gingen correct voor hoofdzin; bijzinnen hebben eigen PV. Geen uitgewerkt voorbeeld van tijdverandering per deelzin; F8-03/04. |
| Werkwoordelijk gezegde | 1F | V | V | G | O | O | Helpt/stopt correct; controlevraag springt naar heeft geblaft, vaste inspectie ook meerwerkwoordig; F8-16. |
| Werkwoordelijk gezegde | 2F | G | V | G | O | O | Heeft gebouwd / zullen verkennen correct en gescheiden gemarkeerd. Hulp-/hoofdwerkwoord en tijdproef niet voorgedaan; F8-03/16. |
| Werkwoordelijk gezegde | 3F | G | V | V | O | O | Alleen hoofdzinwerkwoorden correct. Oefenvoorbeeld ‘paarse werktuig’ na actrices mist natuurlijke samenhang; F8-13. |
| Onderwerp en gezegde | 1F | G | V | V | O | O | Bakker/kneedt en vogel/zingt correct; reden noemt eerste/tweede markering. Deze koppeling ontbreekt visueel als aparte labels; F8-05. |
| Onderwerp en gezegde | 2F | G | V | O | O | O | Hebben–de vrijwilligers–geveegd zijn drie gelijkvormige markeringen; geen leesbare scheiding van twee antwoordfuncties. Vraag combineert ze zonder functielabel; F8-05. |
| Onderwerp en gezegde | 3F | G | V | O | O | O | Hoofdzinselecties correct, ook bij inversie. De gids/veerboot en losse werkwoorden hebben dezelfde markering; hoofdzin/bijzin niet stapsgewijs getoond; F8-03/05. |
| Lijdend voorwerp | 1F | G | O | G | O | O | De bal/het raam en volledige oefengroepen correct. ‘Overgankelijk werkwoord’ blijft onverklaard en vraagt drie voorkennisdoelen; F8-16. |
| Lijdend voorwerp | 2F | G | V | G | O | O | Maaltijd/museum correct, tijd voorop terecht geen LV. Ook afwezig LV wordt geoefend; lege-selectieregel zit achter selectiehulp; F8-16. |
| Lijdend voorwerp | 3F | G | V | V | O | O | Een portret/de deur behoren correct bij hoofdzin. Volledige grens en nulantwoord kloppen in steekproef; ‘vriendelijke enthousiaste agent’ is omslachtig; F8-13. |
| Meewerkend voorwerp | 1F | G | V | G | O | O | De buurman/de gasten zijn duidelijke ontvangers. In hulpstap ‘Onderwerp’ verwijst de hint naar een niet aanwezig tweede vak; F8-11. |
| Meewerkend voorwerp | 2F | G | V | G | O | O | Haar neef/zijn vriend correct; onderscheid ontvanger/ontvangen object uitgelegd. Ontbrekend MV en object ‘mij’ bij waarschuwen correct onderscheiden; F8-11. |
| Meewerkend voorwerp | 3F | G | V | V | O | O | De leerling/de bewoner correct; passieve bijzin ‘waren gesorteerd’ introduceert extra constructie zonder toelichting. Losse bijzinverwijzingen in oefeningen vragen context; F8-13/16. |
| Zelfstandig naamwoord | 1F | G | V | G | O | O | Hond/bal, schip/haven correct; alleen woorden, geen lidwoorden. Uitleg verwijst al naar nominalisatie zonder brug; F8-16. |
| Zelfstandig naamwoord | 2F | G | V | V | O | O | Lotte/opluchting en zwemmen/energie correct in gangbare schoolanalyse. De huidige bank biedt die nominalisatie/eigennaamverdieping niet; F8-04. |
| Zelfstandig naamwoord | 3F | G | V | V | O | O | Lezen, brief, Noor, hoop correct; controle vraagt contextfunctie. Zelfstandig oefenen blijft concrete bekende woordselectie in langere zinnen; F8-04. |
| Lidwoord | 1F | G | G | G | O | O | De/het/een correct; grens met zelfstandig naamwoord duidelijk. Hulpstap eerst ZN is passend; F8-01/02 blijven gelden. |
| Lidwoord | 2F | G | G | G | O | O | Adjectief tussen lidwoord en ZN en contrast met mijn zijn bruikbaar; deze denkhandeling blijft beperkt tot kiezen; F8-03/12. |
| Lidwoord | 3F | G | V | V | O | O | Het waait en één correct uitgesloten; bank oefent deze contextcontrasten niet. Voornaamwoordgebruik van het vergt expliciete brug; F8-04/16. |
| Bijvoeglijk naamwoord | 1F | G | G | G | O | O | Lege/smalle correct; kenmerken helder, ZN als hulpstap bruikbaar. Herstel ontbreekt; F8-01. |
| Bijvoeglijk naamwoord | 2F | G | V | G | O | O | Warme/houten, ronde/open correct; stoffelijk adjectief krijgt een voorbeeld maar verbuiging wordt niet voorgedaan; F8-03/16. |
| Bijvoeglijk naamwoord | 3F | V | V | V | O | O | Stevig als BN en snel bij rijdt als BW correct. ‘In dit lab ... vóór het ZN’ botst met zichtbaar predicatief voorbeeld; bank oefent contrast niet; F8-04. |
| Voornaamwoord | 1F | G | G | G | O | O | Persoonlijk versus bezittelijk correct gemarkeerd; woord in context is duidelijk. Hint kan alleen personen/bezit toelichten; F8-02. |
| Voornaamwoord | 2F | G | V | G | O | O | Zijn broer versus werkwoord zijn inhoudelijk correct, maar contrasterende werkwoordzin wordt niet uitgewerkt; F8-03/16. |
| Voornaamwoord | 3F | V | V | V | O | O | Die/dat correct zelfstandig aanwijzend met helder antecedent. Strategie/hint beperkt tot persoon/bezit en actuele bank bevat deze verdieping niet; F8-04. |

### Betekenisvolle niveauopbouw en grammaticale conclusies

Voor PV/WG/OG/LV/MV is de opbouw inhoudelijk herkenbaar: één werkwoord → hulpwerkwoord/inversie → hoofdzin tegenover bijzin. Dit is méér dan zinslengte. Toch is ‘beredeneren’ in de oefening steeds exact dezelfde selectietaak. De 3F-controlevraag laat een reden kiezen, maar laat de leerling geen nieuwe analyse verantwoorden. Alle juiste controleopties staan op positie 0.

Bij ZN/LW/BN/VN introduceert de uitleg echte contextverschillen (nominalisatie, niet-lidwoord het, predicatief adjectief, aanwijzend voornaamwoord). De huidige export en feedback sluiten daar niet op aan. De nieuwe generatorbatch buiten `site/` lost dit in de leerlingroute niet op. ‘1F/2F/3F’ mag dus uitsluitend als interne moeilijkheidsindeling worden gepresenteerd, zonder leerjaarkoppeling of officiële niveaucertificering.

In de gelezen 54 uitlegvoorbeelden en 81 oefenmodellen is geen overtuigende fout in de **gevraagde tokenafbakening** gevonden. Dit omvat onderscheid PV/WG, losse gezegdedelen, hele onderwerpen/voorwerpen, woordsoorten in de hele zin en zinsdelen in de aangewezen hoofdzin. Zinnen met nevenschikking verlangen uitsluitend de aangewezen hoofdzin; dat is technisch correct maar vergt didactische uitleg. Naamwoordelijk gezegde en lijdende vorm worden in basisuitleg/extra uitleg genoemd; zij zijn geen bewezen nieuwe oefenvormen.

Twijfelgevallen, afzonderlijk van zekere ontleedfouten:

- ‘Nadat de sportieve actrices hebben gewerkt, wil hij het paarse werktuig dragen.’ Hoofdzin-WG correct, maar relatie tussen actrices/hij en attribuutkeuze is onduidelijk.
- ‘Zij wil de opa de rode tablet sturen terwijl zij praten.’ Zij kan eerst enkelvoud en daarna meervoud betekenen; zonder context verwarrend, niet noodzakelijk ongrammaticaal.
- ‘De brandweerman heeft mij het zwarte rapport gestuurd nadat zij hebben gelachen.’ Meervoudig zij heeft geen expliciet antecedent in deze tekst; niet zelfstandig duidelijk.
- ‘... een actueel gedicht ...’, ‘... de oranje kleine foto ...’ en ‘... de vriendelijke enthousiaste agent ...’: mogelijk Nederlands, maar omslachtig/contextarm. Geen automatische afkeur of bankwijziging op basis van deze audit.
- Zelfstandig gebruikte infinitieven zoals ‘het zwemmen’ kunnen methodische terminologieverschillen geven. De gekozen schoolanalyse is verdedigbaar; leg de methode vast vóór externe docentvrijgave.

Deze gevallen horen in een gerichte docentbeoordeling met zins-ID en volledige antwoordscope, niet in een stilzwijgende bankvervanging.

## Begeleid oefenen: feitelijke route en feedback

| Gebeurtenis | Geobserveerd gedrag | Didactisch oordeel |
| --- | --- | --- |
| Beginnen | Werkvorm kiezen, onderwerp/niveau/kwaliteit kiezen, Start. Inhoud en selectie-instructie aanwezig; actuele opgave verschijnt onder een groot instellingenblok. | Werkbaar, maar veel navigatie voor beginner en mobiel. |
| Correct | ✓, oplossing en algemene verklaring; tokens vergrendelen; Volgende stap/opgave. | Correct bevestigd; verklaring blijft vaak generiek. |
| Gedeeltelijk correct | Aantal gemiste/extra woorden, volledige oplossing en markeringen. Geen nieuwe poging. | Foutlocatie is telbaar, ontbrekende denkstap wordt niet vastgesteld. |
| Verkeerd/leeg bij aanwezig antwoord | Zelfde afhandeling als gedeeltelijk fout; doorgaan is mogelijk. | Geen herstelcyclus; het antwoord lezen vervangt zelf verbeteren. |
| Leeg bij afwezig antwoord | Terecht goed; ‘niet aanwezig’ in feedback. | Nodig vanaf 2F voor LV/MV. Afwezigheid bij ZN/LW ook mogelijk; opdracht zegt dit vooral in de uitklaphulp. |
| Meerdere fouten | Iedere stap geeft oplossing; pas na eindstap van opgave wordt volgende hulpstand berekend. Bij volledige hulp blijft dezelfde route. | Geen fijnere diagnose of extra uitgewerkt voorbeeld bij blijvende problemen. |
| Hint | Dezelfde ene zin bij iedere klik, ook na selectiewijziging. Telt mee als extra hulp. | Geen ladder aanwijzing→denkstap→deelvoorbeeld→antwoord. |
| Verbeteren | Vóór Controleer: aan-/uitklikken werkt. Na Controleer: alle tokens disabled. | Kernprobleem F8-01. |
| Doorgaan | Volgende wordt beschikbaar; dubbel klikken slaat in de geteste reeks geen ongecontroleerde stap over. Focus gaat naar eerste h2 van panel: instellingen. | Technisch beschermd, slechte focusbestemming. |
| Niveau/onderwerp wijzigen | Wijzigt toekomstige startinstelling; lopende opgave en selecties blijven behouden. | Behoud is goed; verschil tussen instelling en actieve ronde wordt niet duidelijk uitgelegd. |
| Terug/herladen | Tabwisseling en herladen bewaren ronde, antwoorden, hints en stap. Stoppen/herladen/hervatten bewaart ronde eveneens. | Goed bij beschikbare opslag. Geen belofte van herstel bij geblokkeerde opslag mogelijk. |

Bestaande feedback is beter dan alleen ‘Helaas, fout’: aantallen, antwoorden en inhoudelijke tekst zijn aanwezig. Zij blijft onvoldoende voor het beoogde zelfstandig leren omdat zij geen gerichte herstelhandeling aanbiedt. Een tweede Hint geeft geen nieuwe ondersteuning; pas Controleer toont de eindoplossing. Dit oordeel vraagt eerst een passend feedbackontwerp, geen blind vervangen van de bestaande logica.

## Leerlingprofielen en differentiatie

**A — Beginnend.** Gesimuleerd met lege/verkeerde/partiële antwoorden en herhaalde hints in alle 27 volledige rondes. Kan stappen doorlopen en oplossingen lezen. Kan de fout niet zelf herstellen; termen zoals deelzin/overgankelijk zijn niet uitgewerkt. Start in Vrij proberen en standaard WG helpt niet vanzelf om voorkennis PV op te bouwen. Oordeel: onvoldoende zelfstandige begeleiding.

**B — Gemiddeld.** Naast de foutloze en foutreeksen is een volledige gemengde MV-2F-ronde uitgevoerd: juiste antwoorden, hint bij opgave 4 en een ontbrekend woord bij opgave 7. De hulp neemt af en weer toe, resultaten bewaren fout-/hintstatus. Terug naar uitleg werkt met behoud van oefening, maar onderwerp/niveau van uitleg volgen de oefening niet. Een hint wordt als niet-schoon geteld, ook als het antwoord inhoudelijk juist is; dit is zichtbaar beleid en geen gemeten beheersingsdiagnose. Oordeel: bruikbare oefenbasis, onvoldoende gerichte remediëring.

**C — Gevorderd.** Alle 27 foutloze rondes doorlopen hulp 0→1→2 na respectievelijk twee en drie schone opgaven. Kan direct 3F kiezen of Vrij proberen gebruiken. Moet bij iedere nieuwe begeleide reeks opnieuw met volledige hulp beginnen; er is geen instap op eerdere vaardigheid. 3F oefent complexere zinnen, maar geen open redenering en niet alle uitgelegde uitzonderingen. Oordeel: enige differentiatie, beperkte inhoudelijke verdieping.

**Teruggaan en opnieuw openen:** normale navigatie behoudt voortgang. Uitleg onthoudt per onderwerp/niveau open voorbeelden en controlekeuze. De drie werkvormen hebben afzonderlijke instellingen. Na uitleg VN-3F kunnen Oefenen BN-1F en Vrij proberen WG-1F blijven staan: geen gegevensverlies, wel een onderbroken leerroute. Dit is geen reden om de afgesproken tabvolgorde zonder apart ontwerpbesluit te veranderen.

## Visuele en technische browseraudit

Echte Chromium op Linux via Python Playwright, geen nagebootste screenshots. Breedtes **390, 768 en 1280 px**, normale matrixhoogte 900 px; aanvullende mobiele scenario’s 844 px. Engineversie en uitvoertijd staan in `browserresultaten.json`.

- Geen horizontale paginaoverloop in de gemeten 27×3×2 uitleg/vrij-toestanden en de aanvullende 27×3×2 begeleide toestanden (vóór/na controle; samen 324 layoutmetingen). Tokens breken om; ook de langste huidige AI-toegelaten 3F-zin (echte banksessie-fixture, geen verzonnen tekst) blijft binnen 390/768/1280 px.
- Lopende tekst: 17 px, 25,5 px regelafstand. Kleine labels en hints zijn kleiner (o.a. 13,6 px); belangrijk onderscheid mag daar niet uitsluitend rusten. De gedeelde stijl begrenst paragrafen, lijstitems en feedback op 68ch; de gemeten brede paragraaf is circa 749 px bij dit lettertype.
- In de onderzochte zichtbare toestanden geen knoppen/selects/summary’s lager dan 44 px. Tokens zijn ruim en afzonderlijk selecteerbaar; OG toont twee fieldsets met legends.
- Mobiel start de eerste MV-3F-controleknop in het gemeten scenario op y≈1581 en de zin op y≈1694, bij een viewport van 844 px. Na Controleer staat de feedback op y≈729–961: onderste uitleg buiten beeld, terwijl Volgende focus heeft. Na Volgende gaat focus naar ‘Begeleid oefenen’ bovenaan. Zie screenshots bij F8-07.
- Geen pagina-excepties, HTTP-fouten of externe verzoeken in de 27-cellenmatrix. Het doelbewuste beschadigde-sessiescenario geeft wél ‘Onbekende uitleg’. Niet verwarren met een foutloze ideale-routeclaim.
- Tabs: pijlen/Home/End werken. Tokens: spatie en Enter schakelen selectie correct om; focus is 3px solide, rgb(22,35,59). Uitleg-Vorige/Volgende vervangen de DOM en laten focus op BODY achter.
- Axe-core 4.11.0: zes echte scans (uitleg en begeleid, drie breedtes), **nul bevestigde overtredingen** voor geselecteerde WCAG A/AA-tags. Handmatige beoordeling blijft nodig bij titelcontrast met achtergrond en `aria-label` op generieke `.viewer-card`. Semantische fieldsets, legends, aria-pressed, aria-selected en livefeedback zijn aanwezig. Livefeedback wordt tegelijk met de gehele panel-DOM vervangen: daadwerkelijke aankondiging door VoiceOver/NVDA is niet vastgesteld.
- Gecontroleerde gewone kleuren voldoen aan 4,5:1 voor tekst (gemeten combinaties 6,56:1–15,70:1); berekende stijlwaarden staan in `extra.json` en verhoudingen in `automatische-controles.json` (titel met markeerstreep niet uitsluitend door axe afgedekt). Geen volledige WCAG-conformiteitsclaim.
- **Geen iPhone/Safari-test.** Er is geen fysiek iPhone-/Safari-apparaat in deze omgeving. Een echte Playwright-WebKit-start is geprobeerd en faalt omdat de engine niet geïnstalleerd is; ook een Linux-WebKit-test zou geen iPhone-Safari-bewijs zijn.

Representatieve screenshots en specifieke probleembeelden staan in de [bewijsindex](../bronnen/grammaticalab/audit-fase8/LEESMIJ.md). De beelden zijn werkelijk door Playwright gemaakt; geen composities of gesimuleerde screenshots.

## C. Problemenregister

‘Publicatieblokkerend’ hieronder betekent: oplossen vóór vrijgave als zelfstandige leerroute volgens deze opdracht. Niet elk probleem is een technische crash. Bestandspaden zonder prefix verwijzen naar `site/nederlands/grammaticalab/`. Broncode is ongewijzigd gelaten.

### F8-01 — Geen verbeterpoging na een fout

**Ernst: blokkerend.** Bestand: `app.mjs`, `action('check')`, `selectBox`.

Reproduceer: start eender welke begeleide reeks; selecteer een verkeerd of onvolledig antwoord; Controleer. Verwacht: gerichte terugkoppeling en gelegenheid om de selectie te verbeteren voordat de oplossing verschijnt. Werkelijk: `checked=true`, alle tokens disabled en volledige antwoordset zichtbaar. Alleen doorgaan mogelijk. Bewijs: fouttraces van alle 27 cellen in `browserresultaten.json`; `mv-3f-fout-1280.png`. Advies: ontwerp een herstelcyclus met pogingstatus, verbeterknop en afzonderlijk moment voor oplossing; eerste fout blijft meetellen zonder verbetering te verhinderen. Ook Vrij proberen toetsen.

### F8-02 — Hint ondersteunt geen volgende denkstap

**Ernst: hoog; publicatieblokkerend.** Bestand: `app.mjs`, hintactie; `theory.mjs`.

Reproduceer: klik Hint tweemaal, wijzig selectie en klik opnieuw. Verwacht: oplopende, bij de huidige stap passende hulp. Werkelijk: dezelfde tekst bij iedere klik; geen concreet deelvoorbeeld; daarna alleen volledige oplossing via Controleer. Bewijs: `sameHint` in alle fouttraces; `scenarios.json`. Advies: per doel/stap eerst aanwijzing, dan controlevraag, dan gedeeltelijke uitwerking, pas als laatste antwoord met reden. Test hulp zonder volledig antwoord vooraf en behoud hintniveau bij herladen.

### F8-03 — Stap voor stap demonstreert geen ontleding

**Ernst: hoog; publicatieblokkerend.** Bestand: `lesson-view.mjs`, `inspectExample`, `.walk`; `app.mjs`, `data-walk`.

Reproduceer: Uitleg→WG→2F; blader door stappen en bekijk de vaste zin. Verwacht: zien welk woord door welke proef als PV/ander werkwoord wordt gevonden. Werkelijk: alleen een strategieregel verandert; zin en markering volgen niet. Openklapvoorbeelden tonen eindselectie met dezelfde reden voor twee zinnen. Bewijs: `walkBefore`/`walkAfter` in `scenarios.json`, uitlegscreenshots. Advies: verbind de bestaande voorbeeldzin aan expliciete denkstappen en tussenmarkeringen, inclusief concrete tijd-/getalsproef. Geen animatie of herbouw vereist.

### F8-04 — Niveauverdieping wordt niet in oefenen doorgezet

**Ernst: hoog; publicatieblokkerend.** Bestand: `lesson-levels.mjs`, `theory.mjs`, `production.mjs`, `app.mjs`.

Reproduceer: lees ZN-2F/3F, LW-3F, BN-3F of VN-3F en start hetzelfde oefenniveau. Verwacht: de uitgelegde denkhandeling oefenen of helder begrijpen dat deze nog niet beschikbaar is. Werkelijk: bank oefent bekende woordselecties in complexere zinnen; nominalisatie, weer-het, predicatief BN en aanwijzend die/dat uit de uitleg ontbreken in deze export. VN-strategie/hint noemen alleen persoon/bezit; BN-uitzondering zegt dat BN in dit lab vóór ZN staat terwijl uitleg stevig na is markeert. Bewijs: bronvergelijking en alle 27 celinventarissen. Advies: maak per bestaand doel een bindend leerdoelcontract: uitleg, voorbeelden, controle en toegelaten oefeningen moeten dezelfde inhoud dekken. Maak huidige grenzen expliciet; voeg geen nieuwe onderwerpen of ongecontroleerde banken toe.

### F8-05 — Onderwerp en gezegde niet onderscheiden in voorbeeldmarkering

**Ernst: hoog; publicatieblokkerend.** Bestand: `lesson-view.mjs`, `marked`; `lesson-levels.mjs`, OG.

Reproduceer: Uitleg→Onderwerp en gezegde→2F→eerste ontleding openen. Verwacht: ‘de vrijwilligers’ als onderwerp en ‘hebben ... geveegd’ als gezamenlijk gezegde herkenbaar gelabeld. Werkelijk: drie identieke markeringen in tekstvolgorde; de controlevraag biedt ‘hebben · de vrijwilligers · geveegd’ zonder rollen. Bij vaste inspectie zijn labels wel aanwezig, dus niet iedere OG-weergave heeft dit gebrek. Bewijs: `og-2f-gelijke-markering.png` en kleurwaarden in `aanvullend.json`. Advies: tekstlabels/haakjes per rol en verbind de gescheiden gezegdedelen; gebruik naast kleur ook vorm/tekst. Controleer alle zes OG-uitlegvoorbeelden.

### F8-06 — Uitleg geeft geen gerichte ingang naar passend oefenen

**Ernst: middel.** Bestand: `lesson-view.mjs`, `app.mjs` instellingen/tabwisseling.

Reproduceer: Uitleg VN-3F, klik Oefenen. Verwacht: een duidelijke optie om dit onderwerp/niveau te oefenen met behoud van een eventueel lopende reeks. Werkelijk: vorige oefeninstelling blijft staan, doorgaans WG-1F; geen directe oefenlink. Tijdens actieve reeks kunnen instellingen al BN-1F tonen terwijl opgave MV-3F blijft. Bewijs: `theoryToPractice`, `settingsWhileActive` in `scenarios.json`. Advies: voeg gerichte overgang toe en maak ‘instelling voor nieuwe reeks’ expliciet; behoud lopende antwoorden, geen tabherordening nodig.

### F8-07 — Mobiele oefening en feedback raken uit de lees-/focusroute

**Ernst: hoog; publicatieblokkerend.** Bestand: `app.mjs`, `action` focusTarget, `settings`, `question`; `grammaticalab.css`.

Reproduceer op 390×844: start MV-3F, selecteer iets, Controleer, Volgende stap. Verwacht: opdracht/zin/feedback en de nieuwe stap logisch volgen. Werkelijk: instellingen/strategie duwen zin ver onder de vouw; Volgende krijgt focus vóór de feedback die onderaan deels wegvalt; daarna focus op eerste h2 ‘Begeleid oefenen’ in instellingen. Bewijs: `mobileStart`, `mobileAfterCheck`, `duplicateNext` in `scenarios.json`; `mobiel-start-viewport.png`, `mobiel-feedback-buiten-beeld.png`, `mobiel-na-volgende-stap.png`. Advies: focus actieve stap of feedback, houd acties bij de zin/feedback en maak instellingen tijdens een ronde compacter binnen de bestaande stijl. Test daadwerkelijke scrollpositie en toetsenbord na elke actie.

### F8-08 — Opslagweigering is stil en verliest voortgang bij herladen

**Ernst: middel.** Bestand: `session.mjs`, `load/save`; `app.mjs` opslaginitialisatie.

Reproduceer: blokkeer localStorage, start een reeks, selecteer en vraag hint, herlaad. Verwacht: app blijft werken en meldt vóór verlies dat alleen tijdelijk geheugen beschikbaar is. Werkelijk: binnen de pagina/tabwisseling blijft toestand behouden; herladen begint opnieuw zonder actieve ronde en zonder voorafgaande waarschuwing. Bewijs: `blockedStorage` in `scenarios.json`, `opslag-geblokkeerd.png`. Advies: zichtbare opslagstatus en eventueel vrijwillige sessie-export; beloof geen persistentie die de browser onmogelijk maakt. Meldingen hebben al een aparte waarschuwing, oefeningen nog niet.

### F8-09 — Ongeldige opgeslagen v1-sessie laat panelen leeg

**Ernst: hoog.** Bestand: `session.mjs`, `load`; `lesson-levels.mjs`, `lessonFor`; `app.mjs`, `render`.

Reproduceer via DevTools: in bestaande sessie `tab='uitleg'`, `uitleg.topic='unknown'`, versie 1 behouden; herlaad. Verwacht: ongeldige deeltoestand veilig herstellen, overige geldige voortgang behouden. Werkelijk: ‘Onbekende uitleg’, lege `#panels`. Ook verborgen uitleg wordt bij elke render opgebouwd. Bewijs: `invalidSession` in `scenarios.json`, `ongeldige-sessie-leeg.png`. Advies: valideer topics, niveaus, stapindex en rondevorm vóór gebruik; herstel alleen ongeldige velden. Geen totaalwissen als standaardreparatie.

### F8-10 — Persoonsvorm als zelfstandig zinsdeel gelabeld

**Ernst: middel.** Bestand: `catalog.mjs`, `lesson-view.mjs`, opdrachttekst in `app.mjs`.

Reproduceer: Uitleg of Oefenen→Persoonsvorm. Verwacht: PV is een werkwoordsvorm/onderdeel van het gezegde, onderscheiden van volledige zinsdelen. Werkelijk: ‘Zinsdeel — benoem woordgroepen’ en ‘Selecteer het zinsdeel persoonsvorm’. Definitie zelf is wel bruikbaar. Bewijs: broncode, `blockedStorage.noticeBeforeReload` bevat opdrachttekst. Advies: introduceer een correct label en gerichte opdrachttekst zonder het antwoordmodel te veranderen.

### F8-11 — Onderwerphint verwijst naar niet aanwezig antwoordvak

**Ernst: middel.** Bestand: `app.mjs`, `action('hint')`; `theory.mjs`, OG-hint.

Reproduceer: begeleid LV/MV, ga naar hulpstap Onderwerp en klik Hint. Verwacht: alleen de onderwerpdenkhandeling. Werkelijk: OG-hint: ‘Kies daarna de werkwoorden in het tweede selectievak’; deze stap heeft alleen één onderwerpvak. Bewijs: `subject`-stapfeedback in fouttraces. Advies: scheid hint voor tussenstap Onderwerp van de gecombineerde OG-eindopdracht; controleer gerichte tekst per route-target.

### F8-12 — Alle controleantwoorden voorspelbaar en beperkte transfer

**Ernst: middel.** Bestand: `lesson-levels.mjs`, `theory-modules.mjs`.

Reproduceer: kies bij Controleer jezelf in ieder van de 27 cellen de eerste knop. Verwacht: inhoudelijke kennis nodig voor de keuze. Werkelijk: overal goed; 2F vraagt vaak dezelfde selectie als het net geopende eerste voorbeeld en afleiders zijn hele zin/geen woorden. Bewijs: `lesson.control.correct=0` in alle `inhoud.json`-cellen, browserfeedback. Advies: varieer antwoordpositie en gebruik een nieuwe verwante zin plus betekenisvolle foutanalyses; toets 3F met een onderbouwingskeuze die echte verwarring onderscheidt.

### F8-13 — Contextarme oefenzinnen en onduidelijke verwijzingen

**Ernst: middel.** Bestand: huidige `production.mjs`; relevante bankreviews buiten `site/`.

Reproduceer: inspecteer hierboven genoemde twijfelzinnen via hun ID’s in `inhoud.json` (willekeurige Start garandeert niet dezelfde zin). Verwacht: natuurlijk, zelfstandig begrijpelijk Nederlands. Werkelijk: grammaticaal mogelijke maar contextarme verwijzingen en willekeurige kenmerken. Bewijs: concrete teksten onder ‘Twijfelgevallen’ en volledige modellen in de inventaris. Advies: gerichte docentreview van deze records met behoud van oorspronkelijke ID’s/hashes/besluiten; pas daarna een afzonderlijke gecontroleerde export. Geen gehele bank vervangen.

### F8-14 — Herhaald oefenen put de bank blijvend uit

**Ernst: hoog; publicatieblokkerend.** Bestand: `bank-runtime.mjs`, `selectSentences`; `app.mjs`, `state.history`/`start`.

Reproduceer met schone opslag, AI/docent, BN-1F: start drie keer een reeks van tien. Verwacht: veilig opnieuw kunnen oefenen, met begrijpelijk herhaalbeleid. Werkelijk: 24 unieke fingerprints in deze cel; na twee starts zijn er 20 in historie, derde start weigert. Ook onafgemaakte reeksen vullen de historie. De lopende ronde blijft behouden, maar er is geen gerichte herhaal-/historiehersteloptie; alles wissen verliest ook voortgang. Bewijs: `aanvullend.json`, `bank-uitputting-bn-1f.png`; capaciteit in `inhoud.json`. Advies: expliciete herhaalroute met gecontroleerd venster/nieuwe oefenronde, geen stille kwaliteitsverlaging, geen wissen van resultaten. Test minstens vijf opeenvolgende rondes bij de kleinste cel.

### F8-15 — Docentkeuze heeft geen bruikbare dekking

**Ernst: middel.** Bestand: `production.mjs`, `quality.mjs`, `app.mjs`.

Reproduceer: kies ‘Alleen door docent gecontroleerd’, Start. Verwacht: vooraf duidelijke beschikbaarheid en zinvolle vervolgstap. Werkelijk: nul geschikte zinnen, start geweigerd; bij bestaande ronde kan ‘onvoldoende’ als wachtmelding verschijnen. Geen ongecontroleerde fallback; dat is goed. Bewijs: alle 27 capaciteiten, `teacherEmpty` in `scenarios.json`, `docentkeuze-geen-dekking.png`. Advies: maak deze lege keuze vooraf begrijpelijk en geef een bewuste terugkeer naar AI/docent; daadwerkelijke docentvrijgave blijft afzonderlijk. PR #422 kan tellingen veranderen, maar is hier niet getest.

### F8-16 — Voorkennis en termen worden onvoldoende opgebouwd

**Ernst: middel.** Bestand: `theory.mjs`, `lesson-levels.mjs`, `lesson-view.mjs`.

Reproduceer: begin zonder voorkennis bij standaard WG-1F of LV-1F. Verwacht: begrijpen wat persoonsvorm/deelzin/overgankelijk betekent en een uitgevoerde proef zien. Werkelijk: term verwijst naar volgende term; geen directe voorkennislink of concrete omzetting. Eén complexe vaste zin staat ook op 1F. WG/PV-1F-controle introduceert perfectum terwijl niveauexemplaren één werkwoord tonen. Bewijs: celinhoud en vaste inspectie in `scenarios.json`. Advies: korte definities/voorkennislinks en één werkelijk uitgewerkte instapproef; behoud verdieping achter bestaande uitklapvorm.

### F8-17 — Volledige volumetest faalt op lexiconbereik

**Ernst: middel.** Bestand: `bronnen/grammaticalab/tests/volume.mjs:294`; `engine.mjs`, scenarioselectie.

Reproduceer: `node bronnen/grammaticalab/tests/volume.mjs /tmp/fase8-volume.json`. Verwacht: alle relevante controles slagen óf een expliciet actueel dekkingscontract. Werkelijk: 101.250 gevallen/3.375 reeksen doorlopen, daarna `AssertionError: nouns onbereikbaar`, 164 ongebruikte naamwoorden. Ook 93 adjectieven, 11 voornaamwoordlemma’s en een als lidwoord blijven ongebruikt volgens het gegenereerde rapport; eerste assert stopt verdere bereikasserties. Alle 60 constructies geraakt, nul exacte/fingerprint-herhaling binnen reeksen. Oorzaak: de standaardgenerator kiest nu eerst een beperkt scenario; de oude test eist nog bereik van het volledige lexicon. Bewijs: `automatische-controles.json`, `volume-fout.txt`. Advies: bepaal expliciet actief scenariolexicon versus reserve en test beide toepasselijke contracten; onderzoek onbedoeld verloren functies zoals onbepaald lidwoord. Niet simpelweg de assert verwijderen. Dit verandert de huidige vaste leerlingexport niet.

### F8-18 — Uitlegbediening verliest toetsenbordfocus

**Ernst: middel.** Bestand: `lesson-view.mjs`, `app.mjs`, `grammaticalab.css`.

Reproduceer: Uitleg; geef Volgende in Stap voor stap toetsenbordfocus en activeer de knop. Verwacht: focus op de nieuw zichtbare stap of overeenkomstige bediening. Werkelijk: de knop wordt vervangen en focus valt terug op BODY. Bewijs: `walkAfter.focus` in `scenarios.json`; de handler vervangt de panel-DOM zonder focusherstel. Advies: herstel focus naar de stap of overeenkomstige knop en test doorbedienen met Tab/Enter. De bestaande leesbreedte van 68ch hoeft hiervoor niet te worden aangepast.

## D. Publicatieadvies en uitvoerbaar verbeterplan

### 1. Vóór publicatie als zelfstandige leerroute

Los F8-01/02/03/04/05/07/14 samen op. Deze blokkeren het centrale doel: zelf begrijpen, zien hoe een ontleding ontstaat, fouten herstellen en blijven oefenen. Behoud de bestaande bank-/veiligheidspoorten; publiceer geen kandidaatsets om alleen dekking te vullen.

### 2. Wenselijk vóór een begeleide proefversie

F8-06/08/09/10/11/12/13/15/16/17/18. Een beperkte proef onder docentbegeleiding vraagt in ieder geval herstel van crashes, juiste grammaticale terminologie, zichtbare opslagbeperking en verholpen misleidende hints. Laat de docent daarna de twijfelzinnen, de methode bij nominalisatie en de niveauaansluiting beoordelen. Voer een echte schermlezer- en iPhone/Safari-test uit. Een proefversie is geen vrijgaveclaim voor zelfstandig onderwijsgebruik.

### 3. Na een gecontroleerde publicatie

Pas daarna: grotere gevarieerde oefendekking binnen bestaande doelen, snellere route voor gevorderden, gerichte instapdiagnose, verdere tekstverkorting en evaluatie met leerlingen. Meet taakbegrip, herstelgedrag en transfer met nieuwe zinnen; trek geen leereffectconclusie uit klik-/scoretellers. Geen noodzaak voor nieuwe onderwerpen of volledige herbouw.

### Concrete volgende ontwikkelopdracht

1. **Bevries de gewenste integratiebasis.** Kies expliciet #420 vóór of na apart beoordeelde #422-integratie. Leg SHA en bankhash vast; herhaal de 27 capaciteitscellen. Laat corpusimport en historische beoordelingen intact.
2. **Leg het leerdoelcontract per bestaande cel vast.** Koppel herkenning/toepassing/beredenering aan een zichtbaar voorbeeld en een passende bestaande oefenvorm. Beperk claims waar de bank de verdieping nog niet ondersteunt. Corrigeer PV-label en subject-hint.
3. **Werk herstel en hints als één toestandmodel uit.** Eerste fout behouden voor ronde-indicatie; selectie opnieuw bewerkbaar; oplopende hints; expliciet oplossing vragen; geen tegenstrijdige feedback. Test leeg/partieel/extra, herhaald fout en hint→wijziging op alle doelen, inclusief twee OG-vakken en nulantwoorden.
4. **Maak de bestaande voorbeelden daadwerkelijk stapsgewijs.** Toon uitgevoerde tijd-/getalsproef, hoofdzingrens en het toevoegen van gezegdedelen. Geef OG-groepen functielabels; behoud gekozen voorbeeld/stap bij wisselen en herladen.
5. **Herstel navigatie en mobiele focus.** Gerichte uitleg→oefenen-overgang met behoud van actieve reeks; focus op actieve stap/feedback; acties in leesvolgorde. Maak instellingen compact tijdens een ronde, zonder sitebrede ontwerpwijziging. Controleer 390×844, 768 en 1280 met echte toetsenbordacties.
6. **Maak herhaling en opslag robuust.** Vijf opeenvolgende BN-1F-rondes zonder kwaliteitsverlaging of voortgangswissen; duidelijke opslagstatus; herstel beschadigde deeltoestand zonder leeg scherm of verlies van geldige resultaten.
7. **Herstel het automatische testcontract.** Reguliere 190 tests behouden, scenario-/reservebereik verklaren en passende volumetests laten slagen; bronartefacten bytegelijk houden tenzij de afzonderlijke wijziging dat expliciet vereist.
8. **Laat de inhoud onafhankelijk beoordelen.** Docent leest 54 uitlegvoorbeelden plus gerichte oefensteekproef, blind waar mogelijk vóór antwoordsleutel. Leg twijfel en alternatieve analyses apart vast. Geen formele goedkeuring uit louter overeenstemming afleiden.
9. **Herhaal acceptatie.** Alle 27 leer-/oefenroutes met drie profielen, foutscenario’s, vijf opeenvolgende kleinste-bankrondes, 390/768/1280, VoiceOver/NVDA en echte iPhone/Safari. Vergelijk met dit problemenregister; rapporteer overgebleven beperkingen. Afzonderlijk releasebesluit; niet automatisch mergen/publiceren.

## Uitgevoerde automatische controles en open controles

| Controle | Resultaat |
| --- | --- |
| `python3 tools/controleer.py` | Alles in orde, 122 HTML-bestanden. |
| `node --test bronnen/grammaticalab/tests/*.test.mjs` | 190/190 geslaagd. |
| Drie bestaande DOM-simulaties | Bediening, reviewer en gedeeltelijke toelating geslaagd; geen browserbewijs. |
| Fase-6-bronbatch generate/audit/review `--check` | Geslaagd, bestaande artefacten niet gewijzigd. |
| Historische fase-6 generate/review en fase-5-audit `--check` | Geslaagd. |
| Werkelijke productiecapaciteit | 405 controles; experimenteel 135/135 reekslengtecellen; AI 134/135; docent 0/135. AI BN-1F heeft 24 unieke fingerprints en kan geen 30 leveren. |
| Volumetest | Gefaald op bereikassert na 101.250 gevallen; F8-17, geen groene totaalclaim. |
| Echte browsermatrix | Zie JSON en bewijsindex; volledige resultaten per cel, geen uitsluitend DOM-simulatie. |
| Gerichte fout-/focus-/opslag-/axe-proeven | Uitgevoerd; bevindingen hierboven, geen volledige WCAG-claim. |

Niet uitgevoerd of niet bewijsbaar:

- Fysieke iPhone/Safari en andere echte mobiele hardware: niet beschikbaar. WebKit-probe faalt op ontbrekende engine; Chromium is geen vervanging voor Safari.
- Werkelijke schermlezeruitvoer met VoiceOver/NVDA: geen beschikbare sessie/gebruiker. ARIA-inspectie en axe uitgevoerd; aankondigingsvolgorde blijft open.
- Tweede blinde grammaticale reviewer voor deze audit: niet beschikbaar; eerdere onafhankelijke analyses zijn historische bron, geen nieuwe docentcontrole.
- Corpusintegratie #422: bewust buiten auditbasis; andere branch/PR en veranderende bank. Na integratie opnieuw toetsen.
- Volledige inhoudelijke inspectie van alle 2.112 exportzinnen en experimentele varianten: steekproef uitgevoerd, geen census. Alle 27 cellen en meerdere voorbeelden per cel wel onderzocht.
- Fase-6-uitbreidingen als leerlingoefeningen: niet aangeboden, dus geen bestaande route om te doorlopen. Extra uitleg is geïnventariseerd, niet als nieuw oefendoel gecertificeerd.
- Netwerk op trage fysieke telefoon, langdurig geheugen-/duuronderzoek en echte leerlingtransfer: geen meting. Geen prestatie- of leereffectclaim.
- Sitebrede browser-/andere-labregressies: niet relevant voor deze documentatie-only diff; gedeelde runtimebestanden zijn ongewijzigd.

Stop na deze audit. Geen van de aanbevolen functionele wijzigingen is hier uitgevoerd.
