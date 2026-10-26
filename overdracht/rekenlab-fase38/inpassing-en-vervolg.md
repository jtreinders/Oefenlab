# Technische inpassing en ontwikkelvolgorde — voorstel

Deze tekst beschrijft de latere, nog goed te keuren implementatie. In fase 38 wordt uitsluitend documentatie/datareview uitgevoerd. Er wordt geen codepad geactiveerd en geen leerlingopslag ingelezen of gewijzigd.

## 1. Eerste code-PR: 1a met zes IDs

De centrale ontwerp-ID wordt voor deze zes nieuwe primaire handelingen voorgesteld als nieuwe runtime-ID: `rk.g.003`, `rk.g.004`, `rk.g.006`, `rk.g.007`, `rk.g.008`, `rk.g.009`. Dit is een expliciet scopebesluit, geen stilzwijgende hernoeming van de bestaande a/b/c-IDs. De overige 156 centrale records worden niet actief; de drie 1b-records evenmin.

Een vierde **technische module G, Getallen**, kan de zes routes aanbieden. De 44 inhoudelijke kandidaatfamilies worden niet 44 registers of enginekopieën. PR #65 bevat inmiddels losse plaatswaarde-, vergelijk-/sorteer- en afrondingshelpers en modules in `bronnen/rekenlab/getalbegrip/`. Hergebruik die implementatie waar passend; voeg geen tweede generator voor dezelfde handeling toe. Nieuw is vooral de integer-casehelper voor plus/min en inverse. Zie [de recente codebeoordeling](recente-getalbegrip.md). De casehelper levert directe plus/min en inversevragen; geen aparte inversefabriek, contextfabriek of cijferstrategie-engine. De geregistreerde families gf.g.01/.02/.03/.04 blijven inhoudelijke verwijzingen.

| Component | Aanwezig en herbruikbaar | Werkelijk nieuw/beperkt aan te passen na akkoord |
|---|---|---|
| `rational.mjs` en `check.mjs` | Exacte gehele/rationale vergelijking; gemengde breuknotatie bestaat al; number/choice/sequence | Geen nieuwe corrector. Alleen feedbackteksten voor nieuwe foutvermoedens en expliciete versiegeschiktheid waar nodig. Getalnaamproductie/duizendtalscheiding niet stilzwijgend als ondersteund aannemen |
| `generators.mjs`, `generators-v2.mjs` | Seedgestuurde fabriek, vraagcontract en features | Nieuwe plus/min-cases, aanpassing van de drie bestaande losse ontwerpgeneratoren en zes skillroutes, met bevroren v1/v2-replay. Niet zes bestaande generatoren als nieuwe vaardigheden herlabelen |
| `skills.mjs` | Registry, per-skill-varianten, coveragePolicies | Zes records, modulelabel, bijbehorende coverage-minima en beperkte runtime-fallbacks. Geen import van alle centrale prerequisites |
| `adaptive.mjs` | Gescheiden skillState, G1-promotie/demotie, G2-inhoudsdekking | Geteste 2.1.0-vragen expliciet onder hetzelfde gekalibreerde bewijsbeleid brengen; geen nieuwe statistiek, globale norm of parallel leermodel |
| `session.mjs` | Tien eerste antwoorden, planner/terugkeer, hints/retries en stabiele IDs | Alleen nieuwe versie-/variantregistratie waar nodig. Behoud uitgifte-relatie vóór antwoord en één primaire skillId per vraag |
| `review.mjs`, `recovery.mjs`, `worker.mjs` | G3-herhaling, herstel en workercontract | Nieuwe toegelaten IDs/versie zorgvuldig laten herstellen, oude actieve reeksen blijven hun eigen versie houden. Geen reviewinterval-/beloningsherontwerp |
| `index.html`, `app.mjs` binnen Rekenlab | Bestaande moduskeuze, vrije tekst-/sequence-invoer en resultaten | Module G kunnen kiezen; “alle drie” en “20 vaardigheden” begrensd actualiseren. Geen nieuw scherm, leerlingniveau, sitekaart of andere app |
| Resultaatcontract 1.0 | SkillId als string, dezelfde sessie-/antwoord-/eerste-feitstructuur | Contract behouden. De actuele Rekenhuis-validator is alleen gelezen en kent geen centrale-bank-whitelist; Rekenlab zelf valideert wel registry-IDs |

De technische namen zijn een voorstel voor review. Een grote nieuwe architectuur of nieuwe antwoordcomponent hoort niet ongemerkt bij 1a. De generieke correctie van number/choice/sequence is al aanwezig; opgaveconstructie, afleiders, inhoudssleutels, hints en testorakels voor vijf ontwerp-IDs zijn inmiddels aanwezig buiten de app. Ze voldoen nog niet volledig aan de voorgestelde 1a-tiers en gesloten bewijssets. De plus/min-code en geïntegreerde sessieregressies ontbreken nog.

## 2. Grenzen tegen dubbel meten

g.007 krijgt feiten/getalfamilies tot en met 20. Bij g.008 is de totale optelsom groter dan 20; bij g.009 het aftrektal groter dan 20. Het uitgerekende verschil mag klein of nul zijn. Zo is `24−17=7` een andere inhoud dan het feit `10−3=7`, maar een commutatieve herschrijving of hetzelfde getalfamilietje in een ander verhaaltje is geen tweede nieuw geval.

Elke gegenereerde vraag heeft exact één primaire ID. Een goede ontbrekende-addend-vraag is bewijs voor g.008 of g.007 binnen de afgebakende scope, geen extra g.009-antwoord omdat de leerling mogelijk aftrok. `place-transform` krijgt g.003 als primaire handeling, geen g.008-credit omdat plaatswaarden worden opgeteld. Hints over splitsen/aanvullen/compensatie maken g.018 niet automatisch beheerst.

`contentKey` moet het wiskundige geval canoniek identificeren, onafhankelijk van context, presentatie, addendenvolgorde of onbekendpositie bij dezelfde inverse optelrelatie. Bij g.007/008/009 kan daarvoor de genormaliseerde getalfamilie dienen. `coverageKey` beschrijft uitsluitend de in de specificatie benoemde kernstructuur. Geen suffix per verhaal, positiespiegeling of extra representatie die een ontbrekende kernstructuur kan vervangen.

Er is geen nieuw required-bucket-mechanisme nodig: de generator mag per skill alleen de eindige lijst in de specificatie uitgeven en `minStructures` is gelijk aan de lengte daarvan. Bij zo’n gesloten lijst impliceert voldoende verschillende keys dat alle vereiste keys aanwezig zijn. Dit moet met een whitelist-invariant worden getest. Als later meer substructuren nodig zijn, mag de betekenis van deze telregel niet stilzwijgend veranderen; dan is een nieuw bewijsbesluit nodig.

Inhoudscategorieën eerst kiezen en daarna geldige getallen construeren. In het bijzonder halve afrondingsgevallen, gelijkheid, interne nullen en lenen door nul mogen geen toevallig extreem zeldzame restklasse van uniforme grote getallen zijn. Geen onbegrensde rejectionloop. Gespreide seeds en echte gemengde sessies moeten voldoende variatie en bereikbaarheid aantonen; een ontbrekend bewijs wordt niet met cosmetische keys of een lagere drempel omzeild.

## 3. Versies en bewaren van voortgang — B10/B11

Een globale versie ophogen is onvoldoende. De huidige code heeft onder meer exacte `2.0.0`-checks in `adaptive.mjs` bij gekalibreerd recorden en legacybridge, en in `check.mjs` bij een diagnose. Zonder aanpassing kunnen nieuwe vragen buiten de inhoudsdekkingscontrole vallen. De nieuwe functies moeten daarom expliciet als geteste gekalibreerde versie worden behandeld, terwijl onbekende versies afgewezen blijven. Geen algemene `version.startsWith('2')`-toestemming voor nog ongeteste versies.

Voorgestelde beperkte strategie:

1. Leg vóór wijzigingen de uitkomst-/features-/vraagfixture van bestaande 1.0.0- en 2.0.0-tuplecombinaties vast. Behoud hun dispatch én variantlijsten. Een legacy-vraag voor een nieuwe rk.-ID moet als niet beschikbaar voor die oude versie worden afgewezen.
2. Introduceer 2.1.0 voor nieuwe sessies en de zes nieuwe routes. Oude a/b/c-opgaven kunnen in de nieuwe versie inhoudelijk gedelegeerd worden aan hun bestaande berekening, maar moeten onder een ondubbelzinnig uitgegeven versie reproduceerbaar blijven. Geen nieuwe code kopiëren als tweede doelenbank.
3. Gebruik een expliciete lijst van ondersteunde en gekalibreerde versies waar de kern dat nodig heeft. `evidenceVersion=2`, contentKey/coverageKey en de betekenis van zelfstandig bewijs blijven dezelfde. Oude geldige G2/G3-historie blijft bruikbaar binnen haar bestaande skillId.
4. Een onderbroken 1.0.0-/2.0.0-sessie hervat met haar eigen versie, selectie en vraag-ID. Een reeds getoonde opgave mag door herladen niet veranderen. Nieuwe vragen/IDs uit 2.1.0 moeten na herstel dezelfde uitgifte-relatie, seed en inhoud terugkrijgen.
5. Registreer alleen de zes nieuwe IDs in de rekenmodule. Behoud alle twintig bestaande IDs en hun historische eerste feiten. Geen conversie van een oude a/b/c-status naar rk.-mastery; geen tweede eerste feit bij opnieuw leren of herhalen.

Als deze strategie niet met de genoemde bestaande componenten klein en controleerbaar uitvoerbaar is, moet de implementatie vóór verdere architectuurwijzigingen terug naar de eigenaar. Deze voorbereiding wijzigt versievelden of opslag niet.

## 4. Voorkennis en G1-hulp in de eerste uitbreiding

De volledige catalogusgraph wordt niet uitgevoerd. Voorstel voor eenvoudige runtime-fallbacks binnen uitsluitend de beschikbare 1a-set:

| Nieuwe skill | Hoogstens gekozen hulp | Grens |
|---|---|---|
| g.003 | Eigen hint/eenvoudiger plaatswaarde | g.002/g.001 zijn nog niet actief; niet naar onbekende ID verwijzen |
| g.004 | g.003 indien een herhaald plaatswaardeprobleem aannemelijk is | Tekenverwarring vraagt eerst opdrachtuitleg, niet automatisch een plaatswaardediagnose |
| g.006 | g.003 | Afrondingsrichting zelf kan binnen dezelfde skill worden ondersteund |
| g.007 | Eigen getalfamiliehint/eenvoudiger item | Geen externe terugkerende route naar nog niet gebouwde telmodellen |
| g.008 | g.007 als feiten/inverse tekort aannemelijk; eventueel g.003 bij herhaald positieprobleem | Dit zijn alternatieve routes per foutvermoeden, geen recursieve keten |
| g.009 | g.007 bij inverse-/feitenprobleem; eigen scaffold voor lenen | Niet elk verschilprobleem is een gebrek aan optellen of tellen |

De bestaande begrenzing, wachttijd en terugkeer blijven gelden. Een foutpatroon is een hypothese, geen diagnose. Twee gelijke foutwaarden van verschillende oorzaken mogen niet tot een zekere oorzaak worden geforceerd. Gerichte hulp mag andere geselecteerde vaardigheden en de tien-reeks niet verdringen. Alternatieve correcte strategieën blijven correct.

## 5. Aansluiting op vervolgrondes

| Volgorde | Voorwaarde/inhoud | Wat hergebruiken / wat nog beslissen |
|---|---|---|
| 1a | Zes gevalideerde integerhandelingen | Getallenmodel, number/choice/sequence, huidige G1/G2/G3. Eerst compatibiliteit en bewijsbereikbaarheid aantonen |
| 1b | Aantal/nul, getalnaam en gehele getallenlijn | Bestaande losse woordfunctie en lijngegevens uit PR #65 beoordelen/hergebruiken; toegankelijke 1D-renderadapter ontbreekt nog. Geen nieuwe sleepinvoer nodig om aflezen te vragen |
| 2a | Decimale plaatswaarde, vergelijken/afronden/plus/min | Uitbreiding van dezelfde plaatswaarde-/casehelpers; geen nieuwe cijferstrategie-engine. Centenroute niet blokkeren op formele decimaalbank |
| 2b | Bestaande B en breukbasis verder begrenzen, equivalentie en operator/inverse | Eerst bestaande descriptorverschillen en gecombineerde plus/min-dekking beoordelen. g.033/v.006/v.008-overlap expliciet besluiten; huidige b.*-historie behouden |
| 3 | Verhoudingen/procenten en eenvoudige tarief-/schaalvragen | Zelfde exacte helpers/table; deel-geheelbasis en referentiebasis uitwerken. Geen lineaire tabel met startwaarde als verhoudingstabel behandelen |
| 4, deels parallel aan 3 | Meten, tijd/geld en rechthoekige maten | Nieuwe maat-/instrumentmodellen, gegeven eenheden als eenvoudige numerieke start. Geen harde decimaalpoort voor eenvoudige hele maatconversies |
| 5 | Passende statistiek, diagrammen, bredere verbanden en vmbo-verdieping | Nieuwe representaties met eigen orakels; BB/KB/GT-routes, procesbewijs en latere 3D expliciet beoordelen |

Voor een deel van de ondersteunde leerlingen zijn tafels, verdelen en modelmatige breukintroductie al beschikbaar. De leerlijn hoeft daarom niet te wachten totdat iedere vorige centrale skill volledig is geïmplementeerd of “beheerst”. Voorwaarden gelden voor de concrete taak. Geen grotere generatortelling, leerjaarkopie of dubbele beloning om de oude ontwerpgetallen te halen.
