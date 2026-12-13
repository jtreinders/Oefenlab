# Sessie 25 · Restpunten bij de ontwikkelmarathon

[Werkplan #1290](https://github.com/jtreinders/Oefenlab/issues/1290) · [PR #1345](https://github.com/jtreinders/Oefenlab/pull/1345) · `codex/ontwikkelmarathon-restpunten`

## Herstel in Schaal van het universum

Op de bestaande route stuurden de toetsen + en − de zoom in de tegenovergestelde richting van de uitleg en de schermknoppen. Ook kon het loslaten van een vinger na een knijpgebaar een hemellichaam selecteren. Daardoor veranderde het cameradoel tijdens het zoomen. **+ zoomt in, − zoomt uit.** De 3D-weergaven onderscheiden nu een tik, slepen en knijpen. Handmatige zoomstappen onderbreken een lopende cameravlucht. De bestaande beelden, meetgegevens en werkvormen worden hergebruikt.

De wijziging in #1314 bouwt een aparte logaritmische schaalverkenning en voegt astronomische proeven toe. De twee kleine wijzigingen in de bestaande gedeelde scène en pagina zitten in andere codeblokken dan die uitbreidingen. De combinatie is met Git op mergeconflicten gecontroleerd. De actieve bronbranches zijn alleen gelezen.

- `node --test bronnen/schaal-universum/tests/aanwijzer.test.mjs` · vier gevallen geslaagd. Tik, slepen met terugkeer, beide loslaatvolgordes en annuleren.
- `python3 bronnen/schaal-universum/tests/zoom-browser.py` · Chromium. Op 1280 px toetsenbordzoom in beide richtingen. Op 390 px een CDP-knijpgebaar met twee vingers, camerabeweging en vervolgens een losse tik met selectie. De browser simuleert een telefoon.
- [Screenshot toetsenbordzoom op 1280 px](../../controles/sessie-25/afstanden-toetsenbord-1280.jpg) · [Screenshot van Jupiter na de mobiele proef op 390 px](../../controles/sessie-25/zonnestelsel-aanraken-390.jpg).
- Safari op fysieke hardware en handmatige schermlezertests staan nog open. Logboekconcept `schaal-universum-zoombediening`.

## Sessie 16 · Industriële meettechniek

[#1342](https://github.com/jtreinders/Oefenlab/pull/1342) levert dertien proeven. De twaalf gevraagde onderwerpen zijn afgedekt door de modules `druk`, `temperatuur`, `debiet`, `niveau`, `kracht`, `positie`, `encoders`, `trilling`, `scope`, `signaal`, `kalibratie` en `pid`. Analyse levert aanvullend spectrofotometrie, pH, geleidbaarheid en optische afstand. Kalibratie berekent een voorbeeldbudget uit herhaalspreiding en resolutie. In P&ID kan de leerling de bestaande installatie onderzoeken en geen eigen diagram opbouwen.

Op commit `1c34869a` slaagden hier de vijftien modeltests. De Chromium-hercontrole op 1280, 390 en 320 px slaagde voor de dertien modules, 33 instrumentkeuzes, registratie, P&ID en geblokkeerde opslag. Axe-core meldde bij Vrij proberen geen overtredingen. Praktijkvalidatie van de onderwijsmodellen staat open. [Overdracht sessie 16](https://github.com/jtreinders/Oefenlab/blob/1c34869a53873ef29222c4da834df82424133a6e/overdracht/sessie-16-meettechniek/README.md)

## Sessie 17 · Talen en NT2

[#1341](https://github.com/jtreinders/Oefenlab/pull/1341) levert NT2 van pre-A1 tot B1, Arabische taalsteun, Gesprekslab, Uitspraaklab en gemengde grammatica voor Nederlands, Engels, Frans en Duits. Gecontroleerd op `680832ef`: zeven modeltests, Chromium op 1280, 390 en 320 px en 393 lokale audiobestanden. De browserproef dekt RTL, modelantwoorden en de microfoonroute met en zonder toestemming.

De drie apps draaien statisch. De media-analyse leest de lokale voorbeeldbestanden of een opnameblob. De opname vraagt een expliciete gebruikersactie, stopt na maximaal vijftien seconden, geeft de microfoon vrij en trekt de tijdelijke URL in bij wissen of verlaten. Vrije gesprekstekst blijft in het paginageheugen. Het Gesprekslab kan modelzinnen herkennen. De leerling kan overige formuleringen zelf naast de voorbeelden leggen.

De steekproef bevestigt de RTL-tekst en de kernbetekenis van voorbeelden voor lidwoorden, zinsvolgorde en schooltaal. Laat een vakredacteur alle Arabische uitleg en audio beoordelen. Concreet revisievoorstel voor de uitleg bij `werkwoorden`: verwijs naar de Latijnse extra uitgang `-t` in plaats van alleen naar de Arabische letternaam «التاء». Formuleer de regel over de extra uitgang, zodat bij een stam die al op t eindigt de stamletter blijft staan. Opnamen in deze browserproef gebruiken een gesimuleerde microfoon. [Overdracht sessie 17](https://github.com/jtreinders/Oefenlab/blob/680832ef7a9b1c7d80301f8aa52d566529c8895d/overdracht/sessie-17-talen/README.md)

## Sessie 19 · Schaallab en sterrenkunde

[#1314](https://github.com/jtreinders/Oefenlab/pull/1314) bevat de opvolger van het prototype in [#624](https://github.com/jtreinders/Oefenlab/pull/624) en de uitwerking van [#622](https://github.com/jtreinders/Oefenlab/issues/622) en [#536](https://github.com/jtreinders/Oefenlab/issues/536). De open sessie-PR bevat zowel de schaalzoom als de twee baanvoorbeelden voor de Lokale Groep, getijden, roodverschuiving en terugkijktijd. De bronwaarden komen onder meer van JPL, IAEA en gepubliceerde astronomische literatuur. De twee baanvoorbeelden tonen gevoeligheid voor aannames. De kansschattingen uit verschillende publicaties staan afzonderlijk van die voorbeeldbanen.

Op `24c4ca8d` slaagden hier vijf modeltests en de Chromium-proef op 390 px, inclusief knijpzoom, detailpaneel, vergelijking, les, oefening en kosmische proeven. Van **336** door sessie 19 vakinhoudelijk nagelopen catalogusmaten zijn **336** structureel gecontroleerd en **16** voorzien van lokaal leesbaar beeld. Alle zestien WebP-bestanden zijn gedecodeerd. Vier daarvan zijn byte-identiek aan de goedgekeurde pilot. Twaalf gebruiken beeld onder CC BY 4.0 en wachten op JT-beoordeling. Van de overige **320** hebben er zes bewust alleen een schaalmarkering. Voor de andere **314** ontbreekt apart beeld. De vier Hubble-opnamen zijn detailbeelden. De uitsnede bepaalt geen maat. [Beeldinventaris en bronnen](https://github.com/jtreinders/Oefenlab/tree/24c4ca8dab709544ccd304760e75ca982ca1444f/overdracht/sessie-19)

## Centrale integratie en opvolging

[#1343](https://github.com/jtreinders/Oefenlab/pull/1343) ging tijdens sessie 25 van concept naar gemerged op `212403e5`. De PR registreert 24 nieuwe tegels, voegt Geschiedenis en Lichamelijke opvoeding toe en maakt het mbo-aanbod filterbaar. De 24 routes hebben in de integratieversie een tegelbeeld en sitemapvermelding. De aardrijkskunde-, geschiedenis-, biologie-, techniek-, natuurkunde- en sportroutes werden in de eerdere liveversie `95c043f4` al rechtstreeks met HTTP 200 geleverd. De werkelijke HTML-bestanden kwamen overeen met de in `versie.json` opgeslagen SHA-256. De homepage op de samengevoegde versie is in Chromium op 1280 en 390 px beproefd via Tijdreislab, Trainingslab en Procesindustrielab. Per route zijn vak, zoeken, kaartbeeld en teruglink getest. Procesindustrielab is ook met Mbo-filter gevonden. De eerste cataloguspublicatie via [run 49032787824](https://github.com/jtreinders/Oefenlab/actions/runs/49032787824) is door een nieuwere main-commit vervangen. [Run 49033573711](https://github.com/jtreinders/Oefenlab/actions/runs/49033573711) bevat de integratie eveneens.

### Eerstvolgende catalogusstap

Voer één aansluitende registratie-PR uit zodra de betreffende inhoud op main staat. Neem de exacte velden en bestaande beeldbestanden uit de drie sessieoverdrachten over. Gebruik bij Industriële-meettechnieklab `schooltype: "vmbo", mbo: true, hogeronderwijs: true, bouw: "geen"`, in overeenstemming met de lesniveaus en het filter dat #1343 invoerde. Houd het kwaliteitslabel `ontwikkeling` aan. Registreer met de bestaande sitemap- en canonicalgereedschappen en controleer de teruglink per vak.

| Nieuwe tegel | Vak en onderwerp | Catalogusroute | Tegelbeeld in integratie-PR |
| --- | --- | --- | --- |
| Industriële-meettechnieklab | Techniek → Mechatronica | `techniek/industriele-meettechniek/` | `site/techniek/industriele-meettechniek/tegel.jpg` → `site/img/industriele-meettechniek.jpg` |
| NT2-lab | Nederlands → Grammatica | `nederlands/taallabs/nt2/index.html` | `controles/sessie-17-talen/tegels/nt2-lab.jpg` → `site/img/nt2-lab.jpg` |
| Gesprekslab | Nederlands → Formuleren | `nederlands/taallabs/gesprek/index.html` | `controles/sessie-17-talen/tegels/gesprekslab.jpg` → `site/img/gesprekslab.jpg` |
| Uitspraaklab | Nederlands → Formuleren | `nederlands/taallabs/uitspraak/index.html` | `controles/sessie-17-talen/tegels/uitspraaklab.jpg` → `site/img/uitspraaklab.jpg` |
| Schaallab | Natuurkunde → Heelal | `natuurkunde/schaallab/index.html` | `site/img/schaallab.jpg` uit #1314 |

- **T-099, T-102, T-103, T-156, T-159, T-160, T-204, T-215, T-216, T-229, T-230**. Voeg de verwijzingen per meetproef uit de tabel *Ideeënregister* van sessie 16 toe. Behoud de overlap met onder andere #1312. T-159 en T-230 blijven deels gerealiseerd. T-036 krijgt aanvullende dekking voor accelerometer en spectrum, naast de bestaande resonantieproeven.
- **I-021 t/m I-024**. Behoud de bestaande tegels. Leg de vier bundels en hun gemengde/contextingangen uit de sessieoverdracht vast, inclusief #859 en #1341. Neem **I-025 t/m I-027** op bij de drie nieuwe taalroutes.
- **I-006**. Leg de bestaande routes Zon, maan en sterren en Schaal van het universum vast, aangevuld met `natuurkunde/schaal-universum/#kosmische-proeven` en Schaallab uit #1314. Houd de beelddekking van #622 en de beoordeling van #536 apart.
- Neem de reeds geschreven logboekconcepten op of verwijs ernaar indien ze al bestaan. Controleer na de normale publicatie de vijf URL’s, nieuwe tegelbeelden, sitemap, zoekopdrachten en teruglinks. Leg publicatie pas vast na die livecontrole.

De tegels Rekenen met formules en Oefenen in Binas werken live. De 30 modeltests zijn geslaagd en het filter Alleen examenformules is aanwezig voor havo/vwo. [#1177](https://github.com/jtreinders/Oefenlab/issues/1177) blijft open: [#1264](https://github.com/jtreinders/Oefenlab/pull/1264) noemt nog gravitatie-energie en spectraallijnen van waterstof. De tabellen uit de fysieke boeken zijn in deze sessie niet opnieuw geverifieerd.

## Statusmatrix sessies 1 t/m 24

**Geregistreerd** betekent vindbaar via een eigen catalogustegel of de vermelde bestaande ingang. **Gepubliceerd** onderscheidt rechtstreeks bereikbare inhoud van de homepage-integratie. **Getest** gebruikt de tests in de aangehaalde PR, behalve waar hierboven een hercontrole staat. **Goedkeuring** betreft het opgeleverde pakket. Bij deze ronde is geen zelfstandige inhoudelijke vrijgave van een volledig pakket gevonden. De beeldpilot van sessie 19 is een deelgoedkeuring.

De koppeling van sessies 1–6 en 13 volgt de volgorde van de werkpakketten en bijbehorende PR’s. Sessie 21 is genoemd in de overdracht van sessie 17. De koppelingen van 22 en 24 volgen uit onderwerp en werkplan. Voor 23 is geen eigen bewijs gevonden.

| Sessie | Werk en bewijs | Gebouwd | Gemerged | Geregistreerd op main | Gepubliceerd | Getest | Inhoudelijk goedgekeurd |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Geschiedenis B · [#1295](https://github.com/jtreinders/Oefenlab/pull/1295) | Drie labs | Ja | 3 tegels via #1343 | Routes live | Model, browser | Niet aangetoond |
| 2 | Aardrijkskunde A · [#1300](https://github.com/jtreinders/Oefenlab/pull/1300) | Platentektoniek en waterbouw. CBS #610 en geparkeerde beeldronde #789 blijven apart | Ja | 2 tegels | Routes live | Model, browser | Niet aangetoond |
| 3 | Biologie C · [#1296](https://github.com/jtreinders/Oefenlab/pull/1296) | Osmose, fotosynthese, temperatuurregeling en ademhaling vwo | Ja | 2 tegels en bestaande ingangen | Routes live | Model, browser | Niet aangetoond |
| 4 | Installaties D · [#1297](https://github.com/jtreinders/Oefenlab/pull/1297) | Installatietechnieklab | Ja | Ja | Route live | Model, browser | Niet aangetoond |
| 5 | Autotechniek H · [#1298](https://github.com/jtreinders/Oefenlab/pull/1298) | Autotechnieklab | Ja | Ja | Route live | Model, browser | Niet aangetoond |
| 6 | Elektriciteitsnet F · [#1299](https://github.com/jtreinders/Oefenlab/pull/1299) | Elektriciteitsnetlab | Ja | Ja | Route live | Model, browser | Niet aangetoond |
| 7 | Duurzame energie E · [#1301](https://github.com/jtreinders/Oefenlab/pull/1301) | Duurzame-energielab | Ja | Ja | Route live | Model, browser | Niet aangetoond |
| 8 | Vermogenselektronica G · [#1302](https://github.com/jtreinders/Oefenlab/pull/1302) | Vermogenselektronicalab | Ja | Ja | Route live | Model, browser | Niet aangetoond |
| 9 | Elektrische voertuigen I · [#1305](https://github.com/jtreinders/Oefenlab/pull/1305) | Elektrische-voertuigenlab | Ja | Ja | Route live | Model, browser | Niet aangetoond |
| 10 | Bouwtechniek J · [#1304](https://github.com/jtreinders/Oefenlab/pull/1304) | Bouwtechnieklab | Ja | Ja | Route live | Model, browser | Niet aangetoond |
| 11 | Hijstechniek K · [#1303](https://github.com/jtreinders/Oefenlab/pull/1303) | Hijstechnieklab | Ja | Ja | Route live | Model, browser | Niet aangetoond |
| 12 | Gebouwinstallaties L · [#1306](https://github.com/jtreinders/Oefenlab/pull/1306) | Gebouwinstallatielab | Ja | Ja | Route live | Model, browser | Niet aangetoond |
| 13 | Mobiliteit M · [#1307](https://github.com/jtreinders/Oefenlab/pull/1307) | Fiets- en spoorwegtechniek | Ja | 2 tegels | Routes live | Model, browser | Niet aangetoond |
| 14 | Mobiliteit M · [#1311](https://github.com/jtreinders/Oefenlab/pull/1311) | Scheepvaart- en luchtvaarttechniek | Ja | 2 tegels | Routes live | Model, browser | Niet aangetoond |
| 15 | Procesindustrie N · [#1312](https://github.com/jtreinders/Oefenlab/pull/1312) | Procesindustrielab | Ja | Ja | Route live | Model, browser | Niet aangetoond |
| 16 | Meettechniek O · [#1342](https://github.com/jtreinders/Oefenlab/pull/1342) | Dertien proeven | Open | Nee | Nee | Model, browser | Niet aangetoond |
| 17 | Talen P · [#1341](https://github.com/jtreinders/Oefenlab/pull/1341) | Drie labs en grammaticamix | Open | Alleen bestaande grammatica | Alleen bestaande grammatica | Model, browser, lokale audio | Arabische revisie open |
| 18 | LO Q · [#1313](https://github.com/jtreinders/Oefenlab/pull/1313) | Drie sportlabs | Ja | 3 tegels | Routes live | Model, browser | Niet aangetoond |
| 19 | Schaallab en sterrenkunde R · [#1314](https://github.com/jtreinders/Oefenlab/pull/1314) | Zoom en kosmische proeven, beperkte beelddekking | Open | Alleen bestaande heelalroute | Alleen bestaande heelalroute | Model, browser | 4 pilotbeelden |
| 20 | Scheikunde S · [#1315](https://github.com/jtreinders/Oefenlab/pull/1315) | Tien verdiepingen | Ja | Bestaande ingangen | Routes live | Model, browser | Niet aangetoond |
| 21 | Onderwijsondersteuning T · [#545](https://github.com/jtreinders/Oefenlab/issues/545), [#647](https://github.com/jtreinders/Oefenlab/issues/647) | Bestaande leerhulp en tekstenbank. Geen aparte sessie-PR of OBIT-uitbreiding aangetroffen | Bestaande basis | Bestaande basis | Tekstenbank live | Geen sessiebewijs | Niet aangetoond |
| 22 | Bestaande techniek U · [#678](https://github.com/jtreinders/Oefenlab/issues/678), [#790](https://github.com/jtreinders/Oefenlab/issues/790) | Deels gedekt door bestaande labs. Geen aparte sessie-PR aangetroffen | Bestaande basis | Bestaande basis | Bestaande basis | Geen sessiebewijs | Niet aangetoond |
| 23 | Geen herleidbare sessieoverdracht of PR | Onbekend | Onbekend | Onbekend | Onbekend | Onbekend | Onbekend |
| 24 | Centrale integratie · [#1343](https://github.com/jtreinders/Oefenlab/pull/1343) | 24 tegels, twee vakken, mbo-filter, bestaande vervolgbladen, sitemap | Ja | Ja | Cataloguspublicatie via SFTP | CI en browser | Niet aangetoond |
