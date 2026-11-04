> **Actualisatie 31 oktober 2026:** De oorspronkelijke aanbeveling *Uitleg als start* is achterhaald door het latere, gemergde besluit #316 (*Vrij proberen als standaardstart*). PR #270 heeft oefenrondes per module behouden; daarmee zijn Onderzoeken, Practicum en Meten niet automatisch opgelost. De vervolgopdracht is toestandbehoud in deze routes, inclusief invoer, proefopstelling en feedback. Verander de startkeuze niet terug naar Uitleg. Expliciete deeplinks en hervatten gaan voor. Dit document blijft voor overige technische bevindingen geldig.

# NaSk Startlab — analyse en uitvoerbaar verbeterplan

Datum: 26 oktober 2026; eindcontrole en samenloop bijgewerkt op 27 oktober. Status: **Voorstel klaar; geen implementatie-akkoord**.
Onderzocht vanaf GitHub-main `b13870e8aaf70ce49d56935455955116973d41ac`, op zelfstandige branch `docs/nask-startlab-verbeterplan`.
Deze oplevering wijzigt uitsluitend documentatie. Niets mergen of publiceren.

Bij afronding is de branch zonder conflicten bijgewerkt naar main `578621d` (27 oktober). Een gerichte diff bevestigt dat Startlab-bron, gebouwde app, AGENTS.md en centrale ontwerpstandaard sinds de onderzoeksbasis niet zijn gewijzigd. De oorspronkelijke browsermetingen blijven daardoor van toepassing.

## Advies

Behoud **Uitleg als eerste werkvorm** voor nieuwe bezoekers. Maak eerst het wisselen tussen werkvormen betrouwbaar, zet de knoppen daarna in de afgesproken volgorde **Uitleg → Oefenen → Vrij proberen** en maak de uitleg beter scanbaar. Behoud alle inhoud, onderzoekstappen, zelfstandige beoordeling en vrije simulaties. Voeg Zo leer je dit pas toe na een gecontroleerde koppeling van leerdoelen en werkende terugroutes.

Startlab introduceert begrippen, veiligheidsgrenzen en onderzoeksvaardigheden; het is geen enkelvoudige, direct begrijpelijke simulatie. Vrij proberen opent in A bij een verborgen deeltjesbeeld waarvoor eerst een voorspelling nodig is. Dat is bruikbaar binnen de activiteit, maar geen overtuigender eerste ingang dan een korte uitleg. Oefenen is geschikt voor herhaling en diagnose, maar vraagt voorkennis. De bestaande keuze Uitleg blijft daarom passend. De laatste geldige werkvorm en module mogen voor terugkerende bezoekers behouden blijven. Geen verplichte startpagina of verplichte volgorde invoeren.

## Bronnen, gezag en grenzen

Gelezen: `AGENTS.md`, [centrale ontwerpstandaard](ONTWERPSTANDAARD.md), [ontwikkelafspraken](ONTWIKKELAFSPRAKEN.md), [werkregister](ONTWERP-WERKREGISTER.md), [Startlab-overdracht](nask-startlab.md), [oorspronkelijke PR-overdracht](nask-startlab-pr.md), [leerdoelenmatrix](nask-startlab-leerdoelenmatrix.md), [onderzoekstests](nask-startlab-12-tests.md), [practicumoverdracht](nask-startlab-13-practicum.md), de drie screenshotregisters onder `nask-startlab-beelden/ronde1/` t/m `ronde3/`, `bronnen/nask-startlab/BOUWEN.md`, `build.py` en de bestaande testingangen. Ook de visualisatiestandaard `overdracht/herstel-3d/ONTWERPSTANDAARD.md` is betrokken.

De actuele `index.html`, `css/app.css` en JS-modules onder `site/natuurkunde/nask-startlab/` en de overeenkomstige bestanden onder `bronnen/nask-startlab/src/` zijn geïnventariseerd en op navigatie, inhoud, toestand, beelden en bediening onderzocht. De bron/site-controle bevestigt dat beide bomen identiek zijn. Daarnaast zijn `site/leren/labs.js`, `site/leren/leren.js`, `site/onderdelen.js`, de beschikbare Toetslab-banken en de gebruikte gedeelde componentkoppelingen bekeken. De voorgestelde wijzigingen blijven per stap afgebakend.

De centrale standaard vermeldt expliciet dat haar nieuwe werkvormvolgorde en typografie de oudere bepalingen in AGENTS.md vervangen. De oude volgorde in Startlab is dus verklaarbaar uit de oorspronkelijke opdracht, maar inmiddels een afwijking. De centrale standaard geeft geen toestemming om de app automatisch te wijzigen.

Het historische werkregister en oudere overdrachten zijn geen actuele merge- of publicatiestatus. De eerste overdracht noemt 143 vragen en een screenshot als tegel; de huidige bank telt 221 varianten en de latere overdracht beschrijft de gekozen AI-tegel. Oude aantallen en bouwinstructies niet blind hergebruiken. De volledige NOVA Max-bron, fysieke apparaten en klassikale acceptatie ontbreken; methodevolledigheid en volledige WCAG-conformiteit zijn niet vastgesteld. Dit onderzoek betreft de repositoryversie, geen bevestiging van de live hostingversie.

## Actuele implementatie tegenover de afspraken

| Onderwerp | Aangetroffen gedrag | Beoordeling en vervolg |
|---|---|---|
| Uitleg | Zestien stappen met eigen controlevragen; A/B/C hebben aanvullende lesblokken met voorbeeld, denkvraag en uitklapbaar ‘Vergelijk je gedachte’. Knoppen naar de bijpassende vrije activiteit. | Sterke didactische basis behouden. Verdieping staat grotendeels open; stapnavigatie en controle komen pas erna. Eerst scanbaarheid verbeteren, geen inhoud schrappen. |
| Oefenen | Zes vragen per module, tien gemengd; Controleer, Hint, Opnieuw, Volgende in correcte volgorde. Hulp telt niet als zelfstandig goed. A/B/C hebben aparte doelrapportage. | Behoud scoring en vraag-ID’s. Lopende ronde gaat verloren bij wisselen. D gebruikt nog bredere beheersingstaal (‘Je kunt dit zelfstandig’) dan A/B/C; apart beoordelen zonder D inhoudelijk uit te breiden. |
| Vrij proberen | A: classificeren, materialen, veranderingen. B: zintuigen, ruiken, proeven en twee onderzoeken. C: materiaalbank, toepassingen, veiligheid en vijfstaps brander. D: meten/omrekenen. | Rijk aanbod; geen vierde werkvorm toevoegen voor begeleid oefenen. Verkennen en Test jezelf blijven binnen deze tab. Voorspellingen en meetgegevens zijn lokale componenttoestand en verdwijnen bij opnieuw opbouwen. |
| Hoofdnavigatie | `app.js`: Oefenen, Vrij proberen, Uitleg; standaard `load('tab','uitleg')`. Tabs hebben rollen, selectie en pijltjestoets/Home/End-bediening. | Nieuwe volgorde toepassen in dezelfde configuratie voor DOM én toetsenbord. Huidige automatische activering start render opnieuw, ook bij klikken op de al geselecteerde tab. |
| Module/activiteit | Vier modules; E ‘Alles door elkaar’ alleen in Oefenen. Bij verlaten van E wordt A gekozen. Hoofdkeuzekaarten maken activiteiten zichtbaar. | Behoud E als oefenoptie, geen lege vijfde module elders. Terugkeer naar E en andere modules mag de lopende ronde niet vernietigen. Activiteitkeuze per module onthouden. |
| Vervolgnavigatie | ‘Probeer dit zelf’ en ‘Probeer dit in de activiteit’ openen de passende activiteit; rondeadvies opent gerichte uitleg via `explain-goal`. | Behouden. Overgangen naar andere schermen moeten doel en invoer respecteren; huidige render wist de voorgaande toestand. Houd knopteksten herkenbaar, eventueel ‘Naar Vrij proberen’ met activiteitsnaam. |
| Terug/vooruit buiten het lab | `terug.js` levert de enige vakteruglink; `app.js` verplaatst die naar de footer. Daarnaast ‘Verder met Stoffenlab’. | Juiste vakroute behouden, geen tweede eigen homepageknop. Links staan pas onder lange inhoud en hebben gemeten hoogte 21/26 px. Grotere raakvlakken binnen app-CSS voorstellen. Externe labovergang geeft nog geen sessiebehoud. |
| Hulp en vormgeving | Geen uniforme Hulp-ingang per werkvorm; wel hints, voorbeelden, details en modelwaarschuwingen. Actieve tabs gebruiken vakkleur. Titel is Kalam. Opdrachtkaarten zijn al neutraal. | App-lokaal aansluiten bij Hulp, blauw/groen/amber en Bricolage uit centrale standaard. Neutrale kaarten behouden; geen algemene CSS-migratie. |
| Bewaren | Tab, module, afgeronde scores, doelstatistieken, uitlegcontroles en B/C-bewijs worden lokaal bewaard via `try/catch`. | Voldoet aan oude afspraak ‘onafgemaakte ronde begint opnieuw’, maar niet aan nieuwe afspraak ‘invoer en voortgang behouden bij wisselen’. Geen bestaande opslagsleutels wissen of oud bewijs promoveren. |
| Zo leer je dit | Geen Startlab-knop of registratie in `site/leren/labs.js`; geen eigen Startlab-bank tussen de bestaande Toetslab-banken. Startlab-router leest geen doel/tab uit de URL. | Eerst inhoudelijke doelmapping en routes ontwerpen. Een link met alleen `?lab=nask-startlab` toont nu de algemene labkeuze; dat is geen integratie. |

### Gereproduceerd toestandverlies

`app.js` roept bij render `active.destroy()` aan, leegt `#content` en maakt de werkvorm opnieuw. `oefenen.js` initialiseert dan ronde, vragen, antwoorden, hulpstatus en resultaten opnieuw. `uitleg.js` begint zonder doelverwijzing bij stap 1. De activiteiten houden voorspellingen, metingen en instellingen in lokale variabelen.

In de aanvullende browserproef: Uitleg stap 2 → Oefenen → Uitleg wordt stap 1; een gestarte ronde met gekozen antwoord → Uitleg → Oefenen toont opnieuw ‘Start oefenronde’; veranderlab na voorspelling → Uitleg → Vrij proberen verbergt het model weer. Zie [meetgegevens](nask-startlab-analyse-20261026/browser-steekproef.json). Afgeronde scores blijven afzonderlijk bewaard: dit is geen verlies van alle opgeslagen voortgang.

## Tekst, hulp en navigatie zichtbaar houden

Het eerste A-uitlegpaneel bevat circa 327 zichtbare woorden, exclusief ingeklapte gedachtevergelijkingen. Op 390×844 is de pagina ongeveer 4.689 px hoog; de eerste activiteitknop staat rond y=1.586. Op 1280×900 blijft dezelfde pagina ongeveer 3.801 px hoog. Dit zijn momentopnamen met beeldruimte en tekst, geen vast prestatiedoel; lazy-loading en lettertypen kunnen de hoogte beïnvloeden.

Voorstel: direct onder titel/leerdoel een korte kernuitleg en één voorbeeld, daarna Vorige/Volgende en ‘Naar Vrij proberen’. Zet de aanvullende lesblokken in benoemde details-secties (‘Meer voorbeelden’, met inhoudelijke subtitels). Houd één herkenbare Hulp-bediening boven de inhoud voor bedieningshulp. ‘Vergelijk je gedachte’ blijft een afzonderlijke inhoudelijke onthulling. Controleer blijft bij de controlevraag; maak niet alle uitlegcontroles verplicht voor andere tabs.

Veiligheidsregels, de kritische duiding van de ruikfoto, voorwaarden voor een voorspelling en essentiële meetinstructies blijven zichtbaar op het moment dat ze nodig zijn. Stop ze niet uitsluitend achter Hulp. Hulp open/dicht mag antwoorden, hints, feedback, vraagvolgorde en voortgang niet veranderen. Behoud afzonderlijk de status van opengeklapte verdieping per uitlegstap gedurende de sessie. Geen sticky balk toevoegen voordat korte landschapschermen en toetsenbordbediening zijn beoordeeld.

## Afbeeldingen en animaties

Sterk: eigen SVG’s en procedurele 3D, lokaal geladen bestanden, 2D als volledige standaard, gedeelde modeltoestand tussen 2D/3D, cameraknoppen en toetsenbordalternatieven, WebGL-terugval en opruimen van viewers. Gewone schalen/displays blijven terecht 2D. De materiaalbank combineert realistische herkenningsbeelden met modellen; anonieme vragen verbergen namen en antwoordverradende bijschriften. Er is geen reden om alles naar één beeldsoort of 3D om te bouwen.

Gerichte verbeteringen:

- Maak per scène duidelijk of het een herkenningsbeeld, schematisch model of meetbeeld is. Behoud exacte catalogus-ID’s, goedkeuringsfilter, neutrale alt-tekst bij vragen en verplichte bijschriften bij uitleg. Foto’s mogen meetwaarden niet vervangen.
- De waterplaat heeft een bekende fout in de weergegeven ijsdichtheid. De bestaande duiding is nodig en mag niet inklappen terwijl het beeld zichtbaar is. Voorlopig behouden met waarschuwing; eventuele vervanging vraagt afzonderlijke inhoudelijke beeldgoedkeuring en wijziging van de centrale catalogus buiten de eerste pilot-PR’s.
- De ruikfoto is uitsluitend goedgekeurd als kritisch te beoordelen situatie, niet als veilig voorbeeld. De vlamfoto heeft vier zichtbare varianten; de simulator drie onderwijsstanden zonder geluid. Deze verschillen moeten herkenbaar blijven.
- Practicum mist losse realistische beelden voor borstel, rek, klem en voet; een losse gasbranderfoto is optioneel. De bestaande modellen blijven bruikbaar. Nieuwe beelden zijn P2 en een afzonderlijke opdracht, geen generatietaak binnen dit plan.
- `core.js` exporteert `reduced()`, maar de animatieklok en voorspellingsovergang gebruiken die functie niet. `veranderlab.js` start na een voorspelling direct `view.clock.play()`. De bestaande reduced-motion-test controleert vooral de mediavoorkeur en terugval, niet dat deze overgang stilstaat. Bij verminderde beweging moet een voorspelling het model onthullen zonder automatisch afspelen; handmatig afspelen, pauze en begin/eindbeeld blijven beschikbaar.
- ‘Speel alles af’ in Uitleg wisselt elke acht seconden van uitlegstap, ook bij lange lesblokken. Maak duidelijk dat dit een stappenpresentatie is; behoud handmatig bladeren en pauze. Toets dat een automatische stapwisseling geen ingevuld controleantwoord wist. Geen decoratieve animatie of tweede klok invoeren.

## Apparaten: bevindingen en acceptatiematrix

Aanvullende Chromium-steekproef: schone opslag, module A, alle drie startschermen op onderstaande zes maten; geen JS-fouten of horizontale pagina-overloop. Dit bewijst geen volledige bediening van alle modules op alle apparaten. De bestaande Startlab-suite bestrijkt daarnaast alle activiteiten en 2D/3D op 390 en 1280 px, met aanvullende B-routes op 768 px.

| Doelapparaat / maat | Aangetroffen knelpunt | Vereiste acceptatie voor implementatie |
|---|---|---|
| iPhone portret 390×844 | Lange uitleg; Start oefenronde ligt rond y=846, dus onder de eerste viewport; externe links zijn laag en smal. | Tabs en module herkenbaar, kerninstructie en primaire startactie zonder lange tekstpassage bereikbaar; geen overloop; 44×44 raakvlakken, decimalen met komma, focus zichtbaar boven softwaretoetsenbord. Test echte Safari plus VoiceOver. |
| Telefoon landschap 844×390 | Weinig hoogte; boven 800 px schakelt werkruimte al naar twee kolommen. | Alle acties en feedback bereikbaar bij toetsenbord; geen vaste panelen die inhoud afdekken. Scrollen mag; geen schermvullendheid afdwingen. |
| Tablet 768×1024 en 1024×768 | Eén kolom bij 768, twee bij 1024; onderzoeksscène kan sticky zijn, practicum wijkt bewust af. | Beide oriëntaties, scrollen over canvas, native selects, aanraken/schuiven en camera controleren; sticky scène verbergt geen invoer of waarschuwing. Echte iPad/Safari controleren. |
| Laptop 1280×900 | Uitlegcontrole en stapknoppen verdwijnen diep onder lesblokken; beeld en antwoord kunnen ver uit elkaar staan. | Vroege stapnavigatie, feedback naast/onder invoer, volledige route met Tab/Enter/spatie/pijlen, 200% zoom en fallback zonder WebGL. |
| Digibord 1920×1080 (ook 1280 breed) | Ook op groot scherm blijft Uitleg lang; kleine schaaltekst/3D-labels zijn niet op kijkafstand gevalideerd. | Docent kan kernuitleg, beeld en volgende stap aanwijzen zonder lang scrollen. Proef op echt bord met touch en achterste rij; schaalwaarden en labels leesbaar. Geen uitsluitend slepen of hover. |

Voor alle maten: tabvolgorde, modulewisseling, alle vraagtypen, hulp, 2D/3D, camera, begin/eindbeeld, pauze/herstart, toestandsbehoud en terugroutes testen. Ook geblokkeerde opslag, langzame/mislukte beeldlading, verminderde beweging en browser-terugkeer. Geen fysieke apparaat-, schermlezer- of digibordacceptatie claimen op basis van Chromium-afmetingen.

## Kleine implementatie-PR’s, in volgorde

Bestandsnotatie: hieronder is `src/` steeds **`bronnen/nask-startlab/src/`**. Ieder gewijzigd bronbestand krijgt via de bestaande build exact dezelfde relatieve uitvoer onder **`site/natuurkunde/nask-startlab/`**. Tests staan onder **`bronnen/nask-startlab/tests/`**. Geen uitvoerbestand los aanpassen. Elke PR krijgt een eigen branch vanaf dan actuele main, eigen scope-akkoord, bijgewerkte overdracht en onderstaande acceptatie. P0 = eerst oplossen; P1 = kernverbetering; P2 = aanvullend.

### PR 1 — P0: lopende oefenronde behouden

Bestanden: `src/js/app.js`, `src/js/oefenen.js`; `tests/browser.py` en `tests/nieuw-vak-browser.py`; `overdracht/nask-startlab.md`.

Bewaar één oefentoestand per module in sessiegeheugen: concrete gegenereerde vragen en optievolgorde, vraagindex, gekozen/getypte/gekoppelde/geordende antwoorden, pogingen, hulpstatus, feedback, reeds getelde resultaten en afgerondstatus. Gebruik expliciete snapshot/herstel bij render; geen verborgen draaiende viewers bewaren. Klik op de reeds actieve tab/module doet geen reset. Nieuwe ronde blijft de bewuste resetactie. Opslag over herladen van een onafgemaakte ronde valt buiten deze kleine PR; bestaande afgeronde opslag blijft intact.

Acceptatie: ieder vraagtype invullen → andere tab/module → terug geeft exact dezelfde vraag, invoer en hulpstatus. Een eerder gegeven hint wordt nooit een zelfstandig punt. E blijft hervatbaar via Oefenen. Afronden verhoogt rondetelling en B/C-bewijs precies één keer. ‘Nieuwe ronde’ maakt wel nieuwe vragen. Ook zonder localStorage blijft de sessie bruikbaar.

Risico hoog: dubbele score/bewijs, randomisatie bij herstel, ongewenste resets. Geen wijziging aan `questions.js`, doel-ID’s, cesuur of bestaande opslagsleutels. Test 5/6 met onvoldoende doelbewijs en alle gemengde rondes.

### PR 2a–2d — P0: uitleg en vrije activiteiten stapsgewijs behouden

Na PR 1. Bestanden: `src/js/app.js`, `src/js/uitleg.js`, `src/js/veranderlab.js`, `src/js/onderzoekslab.js`, `src/js/onderzoek-proeven.js`, `src/js/onderzoek-situaties.js`, `src/js/practicumbank.js`, `src/js/practicum-veiligheid.js`, `src/js/practicum-brander.js`, `src/js/meten.js`, `src/js/stage.js`; bestaande `tests/browser.py`, `tests/uitlegcontroles.py`, `tests/onderzoeken-browser.py`, `tests/practicum-browser.py`; `overdracht/nask-startlab.md`.

Voer deze brede wijzigingsgroep uit als vier opeenvolgende, afzonderlijke PR’s met hetzelfde herstelcontract:

| PR | Afgebakende bronbestanden (naast de gebouwde kopieën) | Gerichte bestaande tests |
|---|---|---|
| 2a Uitleg en A | `src/js/app.js`, `src/js/uitleg.js`, `src/js/veranderlab.js`, `src/js/stage.js` | `tests/uitlegcontroles.py`, `tests/nieuw-vak-browser.py`, `tests/browser.py` |
| 2b Onderzoeken B | `src/js/app.js`, `src/js/onderzoekslab.js`, `src/js/onderzoek-proeven.js`, `src/js/onderzoek-situaties.js` | `tests/onderzoeken-browser.py`, `tests/browser.py` |
| 2c Practicum C | `src/js/app.js`, `src/js/practicumbank.js`, `src/js/practicum-veiligheid.js`, `src/js/practicum-brander.js` | `tests/practicum-browser.py`, `tests/browser.py` |
| 2d Meten D | `src/js/app.js`, `src/js/meten.js` | `tests/browser.py` |

Iedere deel-PR werkt `overdracht/nask-startlab.md` bij en valideert de eerdere herstelde routes opnieuw. Bewaar per module/activiteit de uitlegstap en antwoorden, gekozen situatie, voorspelling, meetwaarden/tabel/conclusie, veiligheidskeuzes, branderstap en gas/lucht, instrument/eenheid/liniaalstand en weergavemodus. Een animatie hervat gepauzeerd op dezelfde tijd; viewers worden opnieuw opgebouwd en de oude worden opgeruimd. Camerastand bewaren waar technisch nodig om dezelfde kijktaak te vervolgen.

Acceptatie: wisselen via tabs, modules, activiteiten en uitlegknoppen herstelt bovenstaande toestand zonder nieuw zelfstandig bewijs. Bewuste ‘nieuwe meting/voorspelling’ behoudt de bestaande invalidatie van oude gegevens. Geen voorspelling overslaan; geen eerdere meetgegevens gebruiken na temperatuurwijziging. Eén klok per zichtbare scène, geen achterblijvende canvas/lus/eventhandler; 2D blijft volledig bruikbaar bij WebGL-uitval.

Risico hoog: verouderde meetgegevens, antwoorden die te vroeg zichtbaar worden, meerdere klokken en GPU-geheugenlekken. Bron-/modelwaarden herstellen vóór de weergave, nooit uit HTML terugrekenen. Sessiebehoud over uitstap naar andere pagina’s apart testen en indien nodig als beperkte vervolgscope aanbieden; niet stilzwijgend volledige herlaadopslag toevoegen.

### PR 3 — P1: werkvormknoppen en oriëntatie

Na PR 1–2 voor complete acceptatie. Bestanden: `src/js/app.js`, `src/index.html`, `src/css/app.css`; `tests/browser.py`; `overdracht/nask-startlab.md`.

Zet de configuratie in volgorde Uitleg, Oefenen, Vrij proberen. Voeg één korte beschrijving per werkvorm toe; behoud Uitleg als eerste bezoek en laatst geldige keuze bij terugkeer. Gebruik app-lokaal de afgesproken werkvormkleuren en Bricolage voor grote koppen; behoud vakkleur, neutrale kaarten en gedeelde variabelen. Geef bestaande footerlinks een raakvlak van minstens 44×44. Geen tweede vakteruglink of centrale stylesheetwijziging.

Acceptatie: DOM, visuele volgorde en pijl/Home/End-bediening kloppen; aria-selected/tabpanel blijven gekoppeld. Schone, bestaande, ongeldige en geblokkeerde opslag openen een bruikbare werkvorm. Geen verplichte leerroute. Teruglink gaat nog naar `index.html#vak-natuurkunde`; Stoffenlab blijft bereikbaar. Contrast en focus per toestand gemeten, kleur nooit enige indicator. Bestaande tests verwachten nu Home=Oefenen en End=Uitleg: pas die gericht aan, verwijder de toetsenbordcontrole niet.

Risico middel: verkeerde tabroutering, een andere betekenis van opgeslagen tabwaarden of onbedoelde gedeelde stijlwijziging. Interne waarden `uitleg/oefen/vrij` behouden.

### PR 4 — P1: korte uitleg en uitklapbare Hulp

Na PR 2–3. Bestanden: `src/js/uitleg.js`, `src/js/app.js`, `src/js/oefenen.js`, `src/css/app.css`; bestaande inhoud uit `src/js/nieuw-vak.js`, `src/js/onderzoek-lessen.js` en `src/js/practicum-lessen.js` bij voorkeur alleen anders presenteren; `tests/uitlegcontroles.py`, `tests/browser.py`; `overdracht/nask-startlab.md`.

Voer de tekstindeling hierboven uit. Geen lesblokken verwijderen, hints automatisch activeren of veilig werken achter een dicht paneel verbergen. Benoem ‘Hulp’ als bediening, toon één korte startinstructie per werkvorm en behoud voorbeelden, verdieping en controlevragen.

Acceptatie: vóór verdieping staan kerntekst, voorbeeld en stapnavigatie. Details werken met toetsenbord en toegankelijke naam/openstatus. Open/dicht behoudt antwoord en feedback. Alle zestien controles werken leeg/fout/goed en na herladen zoals voorheen. Op 390×844 en 1280×900 bereikt een leerling de volgende stap zonder eerst alle verdieping te passeren. De inhoud blijft volledig via details bereikbaar.

Risico middel: inhoud wordt onvindbaar, toetsenbordfocus verdwijnt of beeldbijschriften raken los van het beeld. Toets lesblokbereik en niet alleen een lagere paginahoogte.

### PR 5 — P1: animatie en verminderde beweging

Kan na PR 2, afstemmen met PR 4 vanwege `uitleg.js`. Bestanden: `src/js/core.js`, `src/js/veranderlab.js`, `src/js/uitleg.js`, zo nodig `src/js/onderzoekslab.js` en `src/js/stage.js`; `tests/browser.py`, `tests/nieuw-vak-browser.py`; `overdracht/nask-startlab.md`.

Respecteer verminderde beweging bij automatisch starten na voorspelling. Handmatige presentatie en simulatiebediening blijven bestaan. Behoud één klok en een stilstaand begin/eindbeeld; maak het verschil tussen stappenpresentatie en modelanimatie duidelijk.

Acceptatie: met reduce verandert het model na voorspelling niet vanzelf in de tijd; handmatig afspelen/pauze/herstart werkt. Pauze houdt dezelfde modelstand; tabwissel stopt de oude klok en herstelt gepauzeerd. Uitlegantwoord blijft behouden bij automatische/handmatige stapwisseling. Geen autonome 3D-camerabeweging. Test werkelijk veranderende frames, niet alleen de aanwezigheid van knoppen of de mediaquery.

Risico middel: herstart stopt met werken, klok en beeld lopen uiteen of bestaande begin/eindbediening raakt geblokkeerd.

### PR 6 — P1, afhankelijk van inhoudelijk besluit: Zo leer je dit koppelen

Eerst documenteer per Startlab-doel de koppeling met een bestaande Toetslab-doelcode. Gebruik geen oppervlakkige overeenkomst: met name onderzoeken, ruiken en materiaalherkenning hebben nog geen aangetoonde volledige dekking. Als dekking ontbreekt, maak eerst een kleine, inhoudelijk goedgekeurde bank-PR met exact doelbereik; kies geen lege bank of hergebruik van niet-passende doelen.

Bestanden bij goedgekeurde koppeling: `site/leren/labs.js`, `src/index.html`, `src/js/app.js`; mogelijk `site/leren/leren.js` uitsluitend indien de bestaande adapter echt onvoldoende blijkt; `tests/browser.py` en `bronnen/tests/bediening-browser.py` voor de bestaande Toetslab-bediening. Voeg voor de nieuwe leerhulpkoppeling een gerichte browserproef `bronnen/nask-startlab/tests/leren-koppeling.py` toe; laat die via `tests/browser.py` meedraaien. Bij een nieuwe bank: voorgesteld nieuw bestand `site/toetslab/banken/nask-startlab.vragen.js`, scriptregistratie in `site/toetslab/toetslab.html` (de huidige banken staan daar onderaan), en een nieuwe mappingdocumentatie `overdracht/nask-startlab-leren-koppeling.md`. Dit is expliciet bredere scope dan alleen Startlab en vergt apart akkoord.

Voorstel routecontract: Startlab ondersteunt gevalideerde `?tab=uitleg&doel=1.2.4` en `?tab=oefen&module=B`; ongeldige waarden vallen terug zonder crash. Een doel kiest zijn echte module en uitlegstap. Een expliciete link weegt zwaarder dan de laatst opgeslagen tab, zonder oude sessie te wissen. De aparte link naast de tabs wordt `../../leren/index.html?lab=nask-startlab`, buiten role=tablist.

Acceptatie: Zo leer je dit toont Startlab met uitsluitend gecontroleerd gekoppelde doelen; uitleg/oefenlinks komen op het juiste scherm uit, ook met oude opgeslagen tab. Terugkeer behoudt de lopende taak conform afgesproken sessiecontract. Toets onbekend lab/doel, submaphosting, geblokkeerde opslag en bestaande deelnemende labs. Centrale leervoortgang wordt niet gelijkgesteld aan zelfstandig Startlab-bewijs. Zonder inhoudelijke mapping blijft deze PR geblokkeerd; geen schijnbaar werkende knop toevoegen.

Risico hoog: verkeerde leerdoelen, dode/onnauwkeurige links en regressies bij andere labs. Geen wijzigingen aan referentielabs of gedeelde siteonderdelen als bijvangst.

### PR 7 — P2: gerichte beeld- en taalconsistentie

Na bovenstaande kernverbeteringen. Bestanden binnen Startlab: `src/js/uitleg.js`, `src/js/afbeelding11.js`, `src/js/stage.js`, `src/js/view2d.js`, `src/js/view3d.js`, `src/css/app.css`, waar nodig lesbestanden en `src/js/oefenen.js`; `tests/practicum-browser.py`, `tests/browser.py`; `overdracht/nask-startlab-13-practicum.md`.

Inventariseer labels, lettergrootte en herkennings-/modelbijschriften per scène. Beoordeel apart de beheersingstaal van D; geen beoordelingslogica veranderen in een beeld-PR. Ontbrekende nieuwe foto's en correctie van de waterplaat zijn afzonderlijke beeldbankopdrachten, buiten deze bestandslijst en pas na toestemming.

Acceptatie: herkenningsfoto en model spreken elkaar niet tegen, meetbeeld blijft schaalvast, anonieme vragen verraden geen antwoord, relevante waarschuwing staat bij zichtbaar beeld, geen stretch/crop van schalen. Twaalf materialen, vijf veranderingen en alle meetinstrumenten blijven bereikbaar; tekst/labels beoordeeld op echt bord en mobiel. Geen centrale goedkeuring of catalogusbytes stilzwijgend aanpassen.

Risico middel: antwoordlekkage via beeld/alt/bijschrift, schaalvervorming en inhoudelijke misvattingen. Volledige fotorealistische vervanging of 3D-herbouw is geen doel.

## Parallel werk en afhankelijkheden

GitHub-controle op 26 oktober 2026: alle zeven toen open PR’s én hun volledige gewijzigde bestandslijsten bekeken: [#237](https://github.com/jtreinders/Oefenlab/pull/237), [#238](https://github.com/jtreinders/Oefenlab/pull/238), [#240](https://github.com/jtreinders/Oefenlab/pull/240), [#241](https://github.com/jtreinders/Oefenlab/pull/241), [#244](https://github.com/jtreinders/Oefenlab/pull/244), [#246](https://github.com/jtreinders/Oefenlab/pull/246), [#247](https://github.com/jtreinders/Oefenlab/pull/247). Geen daarvan wijzigt `site/natuurkunde/nask-startlab/` of `bronnen/nask-startlab/`.

Wel inhoudelijke samenloop: #241 is een concept met `overdracht/SITEBREED-VERVOLGPLAN-20261026.md` (gelezen op head `96f4866`), waarin D2 precies deze Startlab-analyse vraagt. Dit plan concretiseert D2 en vervangt de centrale standaard niet. #247 documenteert een sitebrede niveau/statusherziening; geen niveau- of kwaliteitsclaims aanpassen in deze pilot. De overige PR’s betreffen Weerlab, Reken & Bouw, Rekenlab en Enzymen; nu geen bestandsafhankelijkheid.

Zoeken naar open NaSk-issues leverde niets op; zoeken naar remote branches met ‘nask’ eveneens geen resultaten. Dat sluit anders benoemde branches of niet-gepushte sessies niet uit. Geen auteurschap van Codex/Claude afleiden uit een titel. De gitgeschiedenis bevestigt dat eerdere Startlab-uitbreidingen op main staan (A/B/C) en dat #225 de teruglink al bijwerkte. Die navigatiecorrectie niet opnieuw bouwen.

Vóór iedere latere implementatie opnieuw open PR’s, gewijzigde paden en nieuwe main controleren. Overlap in `app.js`, `uitleg.js`, `stage.js` en browsertests maakt sequentiële PR’s veiliger; geen gelijktijdige onverenigbare wijzigingen aan deze bestanden. Dit document hoeft niet op #241 te wachten om beoordeeld te worden. Geen bestaande PR gewijzigd, gesloten of gemerged.

### Eindcontrole 27 oktober

#241, #244, #240 en #238 zijn inmiddels door andere werkzaamheden gemergd. Ook [#250](https://github.com/jtreinders/Oefenlab/pull/250), [#252](https://github.com/jtreinders/Oefenlab/pull/252) en [#253](https://github.com/jtreinders/Oefenlab/pull/253) staan op de nieuwe basis. De relevante aanvullingen zijn gelezen: [labinventarisatie](LABINVENTARISATIE-DIDACTISCHE-NAVIGATIE-20261027.md), [mobiele audit](audit-mobiel-20261026/RAPPORT.md) en de Startlab-/testpassages van [publicatieaudit](AUDIT-PUBLICATIEBETROUWBAARHEID-20261027.md). De inventarisatie bevestigt voor Startlab Uitleg als start, ontbrekende centrale leerhulp en verloren oefenronde. Dit plan werkt de pilot uit; de sitebrede inventarisatie hoeft niet opnieuw te worden uitgevoerd.

Bij deze eindcontrole zijn #237, #246, #247 en [#248](https://github.com/jtreinders/Oefenlab/pull/248) open. De bestandslijst van #248 bevat uitsluitend `bronnen/rekenlab/bouwronde4d/`; geen Startlab-overlap. #247 blijft relevant voor toekomstige sitebrede statuslabels; dit voorstel verandert die niet. Geen open Startlab-code-PR gevonden. De beschreven merges zijn waargenomen externe gebeurtenissen; deze opdracht heeft niets gemergd.

## Verificatie en vervolgstatus

Voor deze documentatie zijn de bestaande afsprakencontrole, bron/site-check en dekkingstest uitgevoerd; aanvullende browsermetingen staan in het gekoppelde JSON-bestand. De definitieve browseruitslagen staan in [het controleverslag](nask-startlab-analyse-20261026/controles.md). Alle tijdelijke onderzoeksscripts en volledige ruwe screenshots staan buiten de repository; er is geen test- of applicatiecode aan deze PR toegevoegd.

Voor iedere implementatie-PR: `python3 tools/controleer.py`, `python3 bronnen/nask-startlab/build.py --check`, `node bronnen/nask-startlab/tests/dekking.mjs` en `python3 bronnen/nask-startlab/tests/browser.py`; gebruik de bestaande gespecialiseerde suites voor A/B/C en uitlegcontroles. Na bronwijzigingen eerst de bestaande build draaien. Nieuwe tests richten zich op daadwerkelijk toestandbehoud, didactische grenzen en bediening; geen vaste aantallen voor de hele site. Bij wijzigingen in leren/Toetslab ook de bestaande centrale tests en algemene browsertest uitvoeren.

Maak per PR een korte bestandenlijst, resultaten/beperkingen en representatieve desktop-/mobielbeelden met werkelijk geladen beelden. Een groene technische test vervangt geen docent-/leerlingproef. Scope-akkoord voor de gekozen wijzigingsgroep is de volgende beslissing; dit plan geeft geen toestemming tot implementatie. De expliciete opdracht voor deze documentatie-PR blijft: **geen applicatiecode wijzigen en niets mergen**.
