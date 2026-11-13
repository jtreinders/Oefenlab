# Bereikbaarheid, Bing-afbeeldingen en SEO — 13 november 2026

## Besluit voor beoordeling

1. **Volledig herstel is niet aangetoond.** In de nieuwe GitHub-meting verdwijnen 17×403 en 5×429: 80/80 antwoorden zijn 200. Maar **alle 80 antwoorden zijn `text/html`**, ook robots.txt, sitemap.xml en versie.json. Dat is geen bewijs dat de gevraagde bestanden zijn geleverd. Vanuit Codex is de homepage leesbaar en zijn robots/sitemap correct van type, maar versie.json geeft nog 403. IPv6 en echte crawlers blijven ongeverifieerd.
2. **Van de 95 Bing-meldingen is geen individuele melding aantoonbaar bevestigd of weerlegd.** De volledige export, betrokken URL’s, elementen en crawlmomenten ontbreken. Het werkelijke aantal fouten binnen die 95 is **onbekend**, niet nul. Deze eigen repository-audit is geen één-op-ééncontrole van Bing.
3. De eigen audit vindt **nul ontbrekende alt-attributen** in 3 statische img-elementen, 47 letterlijke img-bronplaatsen inclusief JS-templates en 391 aanvankelijke DOM-img-elementen. Die verzamelingen overlappen. Wel: één gedeelde renderer met ontoereikende alt-tekst voor vijf gevarensymbolen, gebruikt door zeven vragen; verlies van de uitgebreide homepage-titel na JS; onvolledige navigatie zonder JS; ontbrekende metadata en koppen op specifieke pagina’s; een verouderde homepage-test. Live en main verschillen bovendien wezenlijk.
4. Eerst inhoudelijk bereikbaarheid verifiëren en publicatieversie vaststellen; daarna kleine PR’s voor gevarensymbolen, homepage-titel, statische navigatie, metadata/koppen en gerichte testdekking. Geen herstel geïmplementeerd.

## Scope, bron en beperkingen

Repository `jtreinders/Oefenlab`, actuele default branch `main`, commit **fc619760ec3d47e4094348e814d625ff17c81006**. Aan het eind opnieuw met `git ls-remote` gecontroleerd. Eigen branch `audit/bereikbaarheid-seo-2026-11-13`; uitsluitend deze rapportagemap gewijzigd. Geen hosting-, beveiligings-, credential-, publicatie- of vormgevingswijzigingen; geen merges.

Alle 125 HTML-bestanden onder `site/` zijn geparseerd. Daarnaast zijn JS-img-templates, DOM-creatieplaatsen, afbeeldingscatalogus en relevante bron-/bouwbestanden onderzocht. Chromium heeft alle 125 pagina’s lokaal geopend, plus gerichte homepage- en figuurproeven. Dit is een repositorybrede broninventarisatie met een initiële DOM-controle, **geen uitputtende bediening van iedere oefening, geen volledige schermlezertest en geen WCAG-conformiteitsverklaring**. Canvas, inline SVG, WebGL en CSS-beelden zijn niet hetzelfde als img-elementen; hun inhoudelijke toegankelijkheid volgt niet uit een alt-telling.

De tijdelijke onvolledige archiefdownload is niet als auditbron gebruikt. Alle repositorybevindingen komen uit de volledige Git-checkout. Live HTTP-waarnemingen dienen uitsluitend als vergelijking met de repository. Open PR’s zijn niet samengevoegd met main en hun wijzigingen worden niet als main-bevinding gepresenteerd.

## A. Bereikbaarheid

### Herhaalde bestaande workflow

Bestaande workflow: [diagnose-http.yml](../../.github/workflows/diagnose-http.yml), toegevoegd via #462; script [http_diagnose.py](../../.github/scripts/http_diagnose.py). Handmatig gestart met de beschikbare GitHub-rechten op main; geen wijziging aan de workflow.

| Meting | Oud | Nieuw |
|---|---|---|
| Run | [43378869723](https://github.com/jtreinders/Oefenlab/actions/runs/43378869723) | [43492416473](https://github.com/jtreinders/Oefenlab/actions/runs/43492416473) |
| Meetstart UTC | 2026-11-13 06:28:11 | 2026-11-13 19:28:22 |
| Commit | 0a27afdf2067f2c738edcea066f6027b0715737d | fc619760ec3d47e4094348e814d625ff17c81006 |
| HTTP 200 | 58 | 80 |
| HTTP 403 | 17 | 0 |
| HTTP 429 | 5 | 0 |
| Netwerkfouten | 0 | 0 |
| Geteste IP-familie | IPv4 | IPv4 |
| IPv6 | Geen lokale route, errno 101 | Geen lokale route, errno 101 |

Dezelfde matrix: 2 hosts × 4 paden × GET/HEAD × 5 user-agents = 80 verzoeken. Volledige vergelijking per combinatie: [http-matrix.md](http-matrix.md) en [http-vergelijking.csv](http-vergelijking.csv). Geen retries, geen redirect in deze HTTPS-matrix. Gewone UA is `Mozilla/5.0 (compatible; Oefenlab-diagnose/1.0)`; overige namen zijn nagebootst.

**Wat verdwijnt:** alle statusweigeringen/limieten binnen deze ene GitHub-steekproef. Eerdere Bingbot-429’s op www-homepage en versie.json komen niet terug. Versie.json wordt 200 voor alle tien host/methode-combinaties per gewone of nagebootste agent.

**Wat niet bewezen is:** echte bestandsinhoud. Alle nieuwe antwoorden hebben `server: openresty/1.31.1.1`, `content-type: text/html`, `cache-control: private, no-cache, no-store, must-revalidate, max-age=0`; GET-bodylengtes liggen rond 12 kB, ook voor de drie machinebestanden. Een WAF-/challenge-/tussenpagina is een sterke hypothese, geen vastgestelde bodydiagnose: het script gooit de body weg. HEAD bevat geen bodybewijs. De workflow slaagt ook bij onbereikbaarheid: hij is bewust diagnostisch en kent elke 2xx alleen het label “HTTP bereikbaar” toe. Een groene workflow is geen inhoudelijke goedkeuring.

DNS in beide runs: beide hosts A `213.249.67.30`, AAAA `2a01:448:2001::30`; geen CNAME-antwoord. Alle nieuwe gemeten remote-IP’s: `213.249.67.30`. Een AAAA-record bewijst geen werkende IPv6-route. De beheerde Codex-proxy bepaalt de uitgaande verbinding; `curl -4/-6` zou daar de proxyverbinding selecteren, niet betrouwbaar de IP-familie van de origin. Daarom geen origin-IPv6-resultaat uit Codex geclaimd.

### Afzonderlijke inhoudscontrole vanuit Codex

GET via de geërfde, TLS-gevalideerde beheerde proxy, 19:30–19:37 UTC; aanvullende gewone, korte Bingbot- en volledige Bingbot-UA. Alle drie leveren dezelfde onderstaande uitkomst op de apex. Geen echte botidentiteit.

| URL | Status / type | Inhoudelijke waarneming |
|---|---|---|
| `https://jtreinders.nl/` | 200 / text/html | 4492 bytes, echte homepage, uitgebreide titel, canonical `https://jtreinders.nl/` |
| `/robots.txt` | 200 / text/plain | 295 bytes; bytegelijk aan main; lege Disallow, sitemapverwijzing |
| `/sitemap.xml` | 200 / text/xml | 12193 bytes, XML met 137 URL’s; main heeft 75 |
| `/versie.json` | **403 / text/html** | 146 bytes; HTML “403 Forbidden”, footer nginx; geen JSON |
| `https://www.jtreinders.nl/` | 200 / text/html | Zelfde homepage, canonical naar apex; geen hostredirect |
| `http://jtreinders.nl/` | 301 → HTTPS apex → 200 | Geen lus |
| `http://www.jtreinders.nl/` | 301 → HTTPS www → 200 | Geen lus; www blijft www |

De geobserveerde proxyheaders tonen `server: envoy`, dus niet zonder meer de oorspronkelijke serverheader. De 403-body bewijst weigering op deze route, maar wijst de verantwoordelijke hostingregel of tussenlaag niet aan. Homepage/sitemap hebben Last-Modified `Fri, 13 Nov 2026 12:00:00 GMT`; dat bewijst geen Git-commit. In de onderzochte headers geen X-Robots-Tag, Retry-After of identificerende WAF-header. Afwezigheid hiervan sluit filtering niet uit. Geen cross-host HTTPS-redirect is op zichzelf geen indexeringsblokkade als canonical en inhoud consistent blijven; consolidatie is P2.

### Nodige vervolgbewijzen, zonder beveiliging te wijzigen

- Vanaf een IPv4-machine met dezelfde uitgaande route als Actions: per pad één GET-body en headers bewaren; controleer homepage op de echte titel/canonical/HTML-links, robots op tekstregels, sitemap met XML-parser en versie met JSON-parser. Correlatie in hostinglogs op 19:28:23–19:29:07 UTC en `213.249.67.30` als doeladres; registreer ook bron-IP. De huidige workflow kan dit bodybewijs niet leveren. Hiervoor is een afzonderlijke diagnostiek-PR voorgesteld, nog niet uitgevoerd.
- Op een machine met aantoonbare native IPv6-route dezelfde controles met `curl -6`; IPv4 afzonderlijk met `curl -4`. Gebruik geen proxy die deze scheiding onzichtbaar maakt. Vergelijk beide hosts, GET en HEAD en de vijf UA’s. Stop bij limieten; geen hoge belasting of beveiligingsomzeiling.
- Bing Webmaster Tools: live URL-inspectie voor homepage, representatief lab en sitemap, inclusief ontvangen HTML/render en crawlmoment. Hostingbeheerder laat echte crawlerverzoeken in access-/WAF-logs correleren en herkomst verifiëren. Een botnaam alleen bewijst geen toegang voor Bing, OpenAI of andere crawlers.
- Verklaar de routeafhankelijke versie.json-403 en de HTML-200’s met hosting-/proxylogs. **Niet** oplossen door beveiliging breed uit te zetten.

Conclusie A: HTTP-statussen zijn verbeterd vanuit Actions, maar correcte aflevering aan alle routes en crawlers is nog niet vastgesteld. Vooralsnog geen “opgelost”-verklaring.

## B. Afbeeldingen en de 95 Bing-meldingen

Geen volledige Bing-export gevonden in de repository of aangeleverde bestanden. Er zijn geen 95 URL/element/crawldatum-combinaties beschikbaar. Dubbeltellingen, verdwenen afbeeldingen, vervangen componenten en oude crawls kunnen daarom niet per Bing-melding worden bepaald. De homepage kan één gedeelde renderer vele malen gebruiken; een meldingentotaal is geen aantal unieke bestanden of oorzaken.

### Gecontroleerde aantallen — niet optellen

| Verzameling | Onderzocht | Ontbrekend alt | Overig resultaat |
|---|---:|---:|---|
| Statische HTML-img-elementen, buiten scripts | 3 | 0 | 2 met tekst, 1 lege verborgen dialoogplaceholder |
| Letterlijke img-bronplaatsen inclusief JS-templates | 47 | 0 | 6 oudere labbestanden herhalen dezelfde 6 beeldtemplates |
| Initiële DOM, alle 125 lokale pagina’s | 391 | 0 | 210 leeg, 181 met tekst; inclusief redirect-/ontwerpherhalingen en verborgen placeholder |
| Homepage main, na eager laden | 53 | 0 | 53 geladen, 0 fallbacks; 53 bestaande unieke kaartbestanden |
| Centrale beeldcatalogus | 140 regels / 140 WebP-bestanden | Geen lege beschrijving | Alle bestanden aanwezig; selectie-/goedkeuringscontroles slagen |
| Live homepage, na wachten op complete afbeeldingen | 113 | 0 | 113 geladen, 0 fallbacks; andere versie dan main |
| Enzymlab, gerichte echte-enzymweergave | 3 | 0 | Alle 3 bestanden laden; inhoudelijke alt, bijschrift en legenda aanwezig |
| Toetslab-gevarensymbolen, bron + rendererproef | 5 symbolen / 7 vraagreferenties | 0 | **Alt “gevarensymbool” is inhoudelijk onvoldoende** |

De DOM-snapshot laadt niet automatisch alle lazy afbeeldingen; `naturalWidth=0` is daar geen ontbrekend bestand. Voor homepage is eager laden afzonderlijk afgewacht; voor de catalogus zijn alle bestanden door de bestaande validator gecontroleerd. Niet alle interactieve toestanden zijn uitgevoerd. Geen ontbrekend afbeeldingsbestand als E bevestigd in de gecontroleerde actuele verwijzingen; dit bewijst niet dat elke toekomstige/dynamische URL bestaat.

Registers: [afbeeldingen-dom.csv](afbeeldingen-dom.csv) bevat elk geobserveerd DOM-element met classificatie; [afbeeldingen-bron.csv](afbeeldingen-bron.csv) alle 47 letterlijke img-bronplaatsen; [afbeeldingen-catalogus.csv](afbeeldingen-catalogus.csv) alle 140 catalogusbeelden. Data-URI’s zijn als hash weergegeven, geen grote base64-blokken opgenomen. Classificatie beschrijft de functie in die context, niet de bestandssoort; een catalogusbeeld kan elders een herkenningsvraag of decoratieve thumbnail worden.

### Inhoudelijke beoordeling en gedeelde oorzaken

| URL/bestand | Element | Probleem / oordeel | Klasse | Advies |
|---|---|---|---|---|
| `index.html`, `homepage.js:77` | 53 dynamische `img.tile-image` | Leeg alt is aanwezig en passend: titel/link en beschrijving geven kaartdoel; plaatje is geen bedieningselement | B | Leeg alt behouden; geen massale vervanging |
| `ontwerp/ontwerp-proef.js:57`, ontwerp-homepages | Kaartplaatjes | Zelfde decoratieve rol; proeven hebben noindex | B | Geen alt-reparatie |
| `afbeeldingenbibliotheek.html:26` | `img#voorbeeld-img` | Verborgen dialog heeft bij start geen src; geen defect afbeeldingspad | A | Bij openen zet browser.js src én beschrijving; geen lege-altmelding repareren |
| `afbeeldingen/browser.js:28–33` | 140 thumbnails en geselecteerd groot beeld | Thumbnails in knop met expliciet `aria-label="Vergroot: …"`; beschrijving uit catalogus | C / A | Toegankelijke naam aanwezig; eventueel menselijkere knopnaam als P2, geen ontbrekend alt |
| `afbeeldingen/bibliotheek.js:65–67` | Gedeelde afbeeldingsrenderer | Beschrijving aanwezig; herkenningsmodus gebruikt bewust anonieme tekst | A / D | Bij iedere herkenningstaak beoordelen of gelijkwaardige tekstuele route beschikbaar is; antwoord niet automatisch in alt zetten |
| `natuurkunde/nask-startlab/js/afbeelding11.js:6` | Situatiebeeld | Anonieme tekst vermeldt dat vraag ook tekstueel te beantwoorden is | A | Geen bewezen altfout; didactische gelijkwaardigheid per taak beoordelen |
| `biologie/bloedsomloop/afweer-zoom.js:16` | Overzicht en 6 detailbeelden | Korte alt plus uitvoerige tekst, benoemde HTML-knoppen met focusherstel | D / C | Deze opbouw behouden; geen volledige schermlezergoedkeuring geclaimd |
| `natuurkunde/hefbomen-katrollen.html:398` | Catalogusbeeld | Beschrijving of onderwerp wordt alt | D | Voor complex schema telt ook de omringende uitleg; korte alt alleen is geen bewijs van volledige equivalentie |
| 6 oudere stof-/gas-/materialenlabs; alle regels in bronregister | Foto’s, veiligheidssymbolen, borden | Alle templates hebben alt; dezelfde bron wordt in meerdere pagina’s herhaald | A | Geen ontbrekend alt; inhoud alleen gericht beoordelen |
| `scheikunde/enzymen/index.html:511–513` | 3 molecuulstructuren | Alt beschrijft relevante vorm/remmer; tekst en legenda vullen aan; bestanden laden | D | Geen actie voor deze img-teksten |
| `natuurkunde/stoffenonderzoekslab/app.js:44` | Gevarensymbool naast radiotekst | Leeg alt voorkomt herhaling van zichtbare Vlam/Doodskop/Uitroepteken | C | Bediening heeft tekstuele naam; leeg alt behouden |
| idem `:76` | Veiligheidsuitleg | Betekenisvolle alt en figcaption | A | Geen actie |
| `toetslab/banken/_beelden.js:3` | `FIGS.ghs` | Alleen “gevarensymbool”; vorm/betekenis ontbreekt in het alternatief | A | P1: beschrijf vorm (bijv. vlam/doodshoofd) zonder het toetsantwoord voor te zeggen; vakdocent laten beoordelen |
| `toetslab/toetslab.html:199`, `leren/leren.js:381` | Generieke img-renderers met leeg alt | Latent risico; geen actuele `img:`-figuurreferenties in banken aangetroffen. Leren filtert niet-ondersteunde figuurtypen vooraf uit | D | Contract voor nieuwe img:-vragen verbeteren; **geen huidige kapotte GHS-afbeelding in Leren claimen** |
| `rekenen/start/index.html:19` | `img.scene` | Sfeerbeeld met beschrijving; bestand bestaat | B | Beschrijving mag blijven; geen verplichte wijziging |
| `wiskunde/rekenmachine.html:14,725` | Rekenmachineachtergrond en QR | Tekst aanwezig; toetsen zijn afzonderlijke bediening; QR heeft URL in alt en gewone link in context | C | Geen ontbrekend-altprobleem; toetsenbordbediening niet door plaatje vervangen |
| `wiskunde/rekenhuis/browser/style-room.js:35` | Productbeelden | Productnaam en kijkrichting aanwezig | A | Geen ontbrekend-altprobleem |
| `new Image()` in Three/GLTFLoader, Heelallab, Weerlab, Straling | Offscreen texture-/canvasbuffers | Geen zelfstandig DOM-img-element; ontbreken van alt op buffer is geen Bing-imgfout | D | Toegankelijkheid van uiteindelijke visualisatie apart beoordelen; Straling/Reflections niet wijzigen |

**Aantal bevestigde actuele beeldproblemen:** één gedeelde alt-kwaliteitsfout, vijf unieke gevarensymbolen, zeven vraagreferenties. Betrokken banken: `stoffen-en-mengsels.vragen.js` v1–v5 (regels 52–56) en `stoffen-onderbouw.vragen.js` v1–v2 (regels 38–39). De rendererproef levert voor alle vijf `alt="gevarensymbool"`. Geen daarvan is bewezen één van Bings 95 ontbrekende-altmeldingen. De vraaginhoud vraagt herkenning van juist het symbool; het algemene label biedt daarvoor geen gelijkwaardige informatie. Ontwerp de vervanging samen met de toetsinhoud.

SVG-vraagfiguren zoals bloedsomloopschema’s en het verteringsstelsel hebben een korte `role="img"`/`aria-label`, maar dat bewijst niet dat alle genummerde posities en grafiekwaarden tekstueel bruikbaar zijn. Dit is een gerichte vervolgbeoordeling D, geen getelde ontbrekende img-alt. Geen aantallen “opgeloste Bing-fouten” verzonnen.

## Homepage: waarom kaarten geen afbeelding toonden

`homepage.js` maakt alleen bij een ingevuld `item.plaatje` een img. Het `error`-event vervangt dat beeld door een paragraaf “Afbeelding niet beschikbaar”. Dat is een bewust ingestelde **foutfallback**, niet de normale kaartinhoud en ook geen bewijs dat het bestand uit Git ontbreekt. De trigger kan bijvoorbeeld 403, 404 of decode-/netwerkfalen zijn. Zonder het oorspronkelijke netwerkverzoek is de toenmalige oorzaak onbekend.

Alle 53 main-kaartpaden bestaan en laden lokaal; de bestaande browsersuite bevestigt ook 2:1-verhoudingen en behoud van de kaartlink bij een opzettelijk gesimuleerde laadfout. Live laden bij deze audit alle 113 beelden. De eerder gekopieerde fallback-kaarten zijn dus nu niet gereproduceerd. Geen bewijs dat een specifieke afbeelding is verwijderd of vervangen; daarvoor ontbreken Bing-URL’s en crawlmomenten.

### Zonder JavaScript

De homepage heeft één H1, label voor zoeken, statische vaklinks, footerlinks en een noscriptmelding. Lokaal blijven **15 links** over (10 vakken + 5 footerlinks), live 17 (12 + 5). Die zijn gewone HTML-links. De homepage is dus basaal navigeerbaar, maar **niet volledig functioneel of inhoudelijk gelijkwaardig**: kaarten, resultaten en filters ontstaan alleen door JS; de zichtbare zoek-/filterbediening werkt zonder JS niet.

Een graph-traversal via uitsluitend echte `<a href>`-links vanaf de main-homepage bereikt 66 HTML-pagina’s. Van de catalogusbestemmingen zijn de volgende 17 zonder JS niet via deze linkgrafiek bereikbaar (query’s en directory-indexen genormaliseerd):

- `rekenen/start/index.html`; `wiskunde/kwadratische-vergelijkingen/index.html`; `wiskunde/procentenlab/index.html`.
- `natuurkunde/kracht-en-beweging/`; `natuurkunde/reflections-en.html`; `natuurkunde/reflections-kleur-en.html`; `natuurkunde/straling/index.html`; `natuurkunde/schaal-universum/index.html`; `natuurkunde/heelallab/index.html`; `natuurkunde/gravitatielab/index.html`.
- `scheikunde/reactiesnelheid/`; `scheikunde/verbranding/`; `scheikunde/buffers/`; `scheikunde/amfolyten/`; `scheikunde/elektrochemielab/`; `scheikunde/enzymen/`; `aardrijkskunde/weerlab/index.html`.

Dit zijn geen ontbrekende bestanden. Sitemap en JS kunnen ze wel vindbaar maken; Straling is bewust noindex. De lijst is geen bewijs dat de hele app zonder JS zou moeten werken. Een actueel statisch vakoverzicht kan de navigatie verbeteren zonder simulaties om te bouwen.

### Bing-HTML, main en publicatie verschillen

De ontvangen raw homepage heeft nu de uitgebreide titel, geen tegel-img’s en statische links. Na JS verschijnen de kaarten en zet `homepage.js:7` `document.title` terug naar `window.SITE.titel`, momenteel **Oefenlab**. De korte titel in de gekopieerde Bing-HTML kan dus door rendering ontstaan; die bewijst op zichzelf geen oude crawl.

Live raw HTML is **niet bytegelijk aan main**: Frans/Duits-links zijn toegevoegd. Dit bestand is wel bytegelijk aan `site/index.html` op de lokale remote-ref van open PR #454 (`c021296a…`), SHA-256 `2b3cd804be85ba2834744d6a6c5990218f13d3cad2489bae5104522b9efa2196`. Dat identificeert een bestand, niet de hele release.

| Bestand / omvang | main | Live |
|---|---|---|
| Homepage-catalogus | 53 onderdelen | 113 onderdelen, o.a. 9 Nederlandse deellabs en 51 taallabs extra |
| Sitemap | 75 URL’s | 137 URL’s |
| homepage.js | SHA-256 284abdf73f857fcb12e0b8ceaf00704f70dbac29c902c573e03fe4c95e784f7b | Identiek |
| homepage-niveaus.js | SHA-256 215baafc0fb5a21a0c2585a1c1e17b762a7b2179e16e8e635b3d175aedc2066b | Identiek |
| robots.txt | SHA-256 eceb8e6761a38baa1014d8abedb2aba63429c3d5477f2fc566727e587d6b0ac2 | Identiek |
| onderdelen.js | SHA-256 e90abbf957b2f2bca74e653ab8db1d4908c1cf699e3b6dcdc847ebce856a79c2 | SHA-256 7c1baac8863956dbcac8bae748134f7c92adca12229cfca56fe9ce9a518cb976 |

De aantallen sluiten aan bij werk in open PR’s #450/#454/#459/#461, maar een exacte gepubliceerde commit is **niet vastgesteld**, mede doordat versie.json 403 geeft. Geen publicatie of rollback uitgevoerd. De volledige Bing-HTML, datum, fetch versus render en crawlherkomst ontbreken; daarom kan niet bewezen worden dat Bing exact dezelfde versie ontvangt als de huidige gewone bezoeker. Nagebootste Bing-UA’s krijgen via Codex wel dezelfde raw homepage, canonical en uitgebreide titel.

## C. SEO en toegankelijkheid, op prioriteit

Prioriteit gaat over gevolg, niet over het aantal scannerwaarschuwingen. **Er is geen algemene indexeringsblokkade van de educatieve site bewezen.** Het P0-onderwerp hieronder blijft een urgente onzekerheid die eerst moet worden opgelost.

| Prioriteit / type | Bevinding | Reikwijdte en bewijs | Actie |
|---|---|---|---|
| **P0 onderzoek — bereikbaarheid/indexering mogelijk geraakt** | Actions ontvangt HTML bij machinebestanden; 200 is geen inhoudsvalidatie | 80/80 text/html, ook robots/sitemap/versie; bodies ontbreken | Bodybewijs en echte Bing-inspectie; pas daarna herstelverklaring |
| **P1 technisch** | versie.json blijft 403 via Codex, ook in live browser | Gewone en twee Bing-UA’s; frontend vangt fout af, versie ontbreekt maar homepage blijft bruikbaar | Correlatie hosting-/tussenlaaglogs; geen algemene site-indexblokkade uit afleiden |
| **P1 technisch / auditbetrouwbaarheid** | Live publicatie wijkt af van main | 113 vs 53 kaarten; 137 vs 75 sitemap-URL’s; exact publicatie-SHA onbekend | Publicatieherkomst read-only vaststellen; niets blind terugzetten of publiceren |
| **P1 toegankelijkheid** | Gevarensymbolen hebben alleen algemene alt | 1 renderer, 5 symbolen, 7 vraagreferenties; geen ontbrekend attribuut | Kleine inhoudelijk beoordeelde PR, vraagvaliditeit behouden |
| **P1 SEO** | Homepage-script maakt uitgebreide titel weer generiek | `homepage.js:7`; raw uitgebreide titel → DOM “Oefenlab” | Alleen document.title-logica herstellen; geen automatische tekstgenerator |
| **P1 navigatie / toegankelijkheid** | Statisch vakkader is geen volledig alternatief voor JS-kaarten | 17 catalogusbestemmingen niet bereikbaar via HTML-linkgrafiek; één daarvan bewust uitgesloten Straling | Vakoverzichten actualiseren; zoeken zonder JS begrijpelijk begrenzen |
| **P1 controlekwaliteit** | Homepage-browsersuite verwacht afwezig Nederlands | 43/44 tests slagen; enige fout `1 !== 0` | Test laten aansluiten op catalogus, geen catalogus verwijderen |
| **P2 SEO** | 17 gewone pagina’s missen description | 37 totaal, waarvan 20 redirects/noindex-uitzonderingen; lijst hieronder | Menselijk geschreven, onderscheidende descriptions waar zinvol |
| **P2 SEO** | Eén dubbele description op twee inhoudelijk verschillende krachtenpagina’s | Samenstellen / tekenen: beide “Oefen met krachtpijlen, meten en rekenen. Bekijk de uitleg stap voor stap.” | Gerichte beschrijvingen na inhoudelijke controle |
| **P2 structuur/toegankelijkheid** | 7 gewone pagina’s missen H1 in bron; 6 ook na JS | Practicum krijgt runtime wel H1; lijst hieronder | Benoemde hoofdkop/structuur gericht beoordelen, geen vormgeving wijzigen |
| **P2 structuur** | H1 → H3-sprong | `wiskunde/vergelijkingen/balansmethode.html:273` | Semantisch passend niveau kiezen; layout behouden |
| **P2 SEO** | Korte titels en dubbele titel “Reflections” NL/EN | Elke HTML heeft een niet-lege titel; geen bewijs van indexeringsblokkade | Alleen waar nuttig onderwerpen/taal onderscheiden; geen merknaam verplicht uitrekken |
| **P2 SEO** | Veel pagina’s zonder canonical; sitemap dekt niet alle HTML | 27 canonicals, allemaal correct; 76 gewone pagina’s zonder canonical. 75 sitemapbestemmingen, 28 gewone pagina’s erbuiten | Eerst bepalen wat zelfstandig indexeerbaar moet zijn, daarna gericht aanvullen |
| **P2 toegankelijkheid** | Complexe SVG/canvas-/WebGL-vragen niet door alt-scan beoordeeld | Korte naam van schema beschrijft niet noodzakelijk data, posities of interactie | Kleine didactische beoordelingen per app; tekst/tabel of gelijkwaardige taak waar nodig |
| **Geen actie** | Leeg alt bij decoratieve kaarten en benoemde radio-opties | Aanwezig attribuut, link-/bedieningsnaam komt uit tekst | Leeg alt behouden |
| **Geen actie** | Verborgen bibliotheek-img zonder src bij start | Dialog krijgt src bij selectie | Niet als ontbrekend bestand tellen |
| **Geen actie** | Geen ontbrekende statische HTML-linkbestemmingen | Alle lokale a-href-bestanden bestaan; 9 fragmentkandidaten worden door JS geïnterpreteerd | Geen “kapotte ankers” automatisch repareren |
| **Geen actie** | Robots en bestaande sitemap/canonicals in main consistent | Lege Disallow; unieke HTTPS-URL’s zonder query/fragment; bestaande canonicals zelfverwijzend, in sitemap | Behouden; netwerkaflevering afzonderlijk valideren |
| **Geen actie** | Noindex bij ontwerp/beheer en Straling | 6 statische noindex-pagina’s; proefvarianten Rekenhuis via indexering.js | Bewuste uitsluitingen behouden, niet verwijderen voor een hogere SEO-score |
| **Geen actie** | Dubbele titels op oude doorverwijspagina’s | Meeste ruwe duplicaatgroepen zijn redirects, proeven of bewuste uitsluitingen | Niet gelijkstellen aan dubbele indexeerbare content |
| **Geen actie** | Momenteel geen gereproduceerde ontbrekende homepagebeelden | 53 lokaal en 113 live geladen | Historische Bing-fallbacks niet zonder bewijs aan ontbrekende bestanden toeschrijven |

### Metadata en koppen: volledige inventaris

[paginas.csv](paginas.csv) bevat **alle 125 pagina’s**, met bron-/DOM-titel, descriptions, canonical, robots, meta-refresh en H1/koppen. Verdeling op bron: 103 gewone pagina’s, 16 meta-refresh-doorverwijzingen, 6 noindex-pagina’s. Dit zijn technische groepen, geen definitieve lijst van indexeerbare content: sommige proefparameters krijgen noindex via JS.

**17 gewone pagina’s zonder description:**

- `wiskunde/koershoekmeter.html`, `wiskunde/geodriehoek.html`.
- `wiskunde/vlakke-figuren/index.html`, `namen.html`, `hoeken-driehoek.html`, `driehoeken-tekenen.html`, `parallellogram-ruit.html`, `door-elkaar.html`, `vlieger-trapezium.html`, `hoeken-vierhoek.html` (alle acht onder `wiskunde/vlakke-figuren/`).
- `natuurkunde/krachten/index.html`.
- `natuurkunde/schakelingenlab/practicum.html`, `natuurkunde/schakelingenlab/schakelingenlab.html`.
- `natuurkunde/reflections.html`, `reflections-kleur.html`, `reflections-en.html`, `reflections-kleur-en.html` (alle vier onder `natuurkunde/`).

Ontbrekende descriptions blokkeren indexering niet; een zoekmachine kan zelf een snippet kiezen. De bestaande overkoepelende infopagina vervangt niet noodzakelijk een passende description op een zelfstandig lab. Reflections blijft in deze opdracht onaangeroerd; metadata kan later afzonderlijk en zonder visuele wijziging beoordeeld worden.

**7 gewone pagina’s zonder H1 in bron:** bovenstaande vier Reflections-pagina’s, beide Schakelingenlab-pagina’s en `wiskunde/rekenhuis/ontvangst.html`. Practicum heeft na JS wel een H1; de andere zes niet. Ontvangst is een technische hulppagina, waarvoor indexeerbaarheid eerst een productbesluit vraagt. De andere ruwe H1-meldingen betreffen redirects/noindex. Geen pagina heeft meerdere statische H1’s. Dit is geen bewijs dat de volledige dynamische koppenstructuur van iedere werkvorm goed is.

**Titels:** 0 ontbrekend/leeg. Ruw 10 duplicaatgroepen; na uitsluiten van redirects en noindex blijft één duplicaatgroep over: Reflections NL/EN. Titels zoals Gaslab, Massalab en Enzymlab zijn kort maar benoemen het product; een toevoeging kan zoekintentie verduidelijken, maar is geen technische reparatie. De betekenisvolle lange raw homepage-titel is al aanwezig; de JS-overschrijving is het concrete probleem.

**Sitemap:** 75 unieke hoofdbestemmingen, allemaal lokaal bestaand en zonder statische noindex of meta-refresh. Niet iedere HTML hoeft in de sitemap. Van de 28 gewone niet-opgenomen pagina’s zijn er 9 vergelijkingen-deellessen, 7 vlakke-figuren-deellessen, Rekenlab, Procentenlab, 6 Rekenhuis-hulp/proefpagina’s, Weerlab/wereld, 2 bufferdeellessen en disclaimer. Dat vraagt een gericht indexeringsbesluit; voeg geen technische hulppagina’s automatisch toe. Bestaande 27 canonicals wijzen naar de eigen juiste HTTPS-apex-URL en staan in de sitemap; ontbreken op andere pagina’s is niet automatisch fout.

**Interne links:** geen ontbrekende statische a-href-bestanden. De 9 niet-bestaande HTML-id’s zijn vakfilters (`#wiskunde`, enz.) en `#cel=pem`, die door JS worden geïnterpreteerd; geen bevestigde kapotte link. Catalogus-/variantlinks zijn door de bestaande suite en aanvullende broncontrole onderzocht. Dit is geen sluitende validator voor willekeurige runtime-URL-concatenatie in alle oefeningen.

### Detecteert de bestaande CI dit?

- `.github/workflows/controle-en-zip.yml` draait op niet-concept-PR’s `controleer.py`, `audit-controles.py`, `seo-controles.py`, `indexerings-controles.py` en `crawler-diagnose.py`. Browsertests draaien alleen bij expliciete browserkeuze buiten PR’s. Er is dus geen algemene browserdekking op gewone PR’s.
- `tools/controleer.py` bewaakt o.a. doctype, taal, viewport, gedeelde opmaak, lokale bronnen, teruglinks en catalogusafspraken. Het controleert **niet** systematisch ontbrekende/dubbele titels, descriptions, H1’s of img-alt.
- `seo-controles.py` bewaakt sitemap-uniciteit, lokale bestemmingen, robots, noindex/redirects, aanwezige canonicals en gewone HTML-links. Het eist geen canonical op elke pagina en valideert geen img-alt, betekenisvolle descriptions of koppen. Daardoor slaagt het met de hierboven beschreven metadata-afwijkingen.
- `indexerings-controles.py` bewaakt specifieke GSC-URL’s, href-integriteit, bouwbronnen en proefindexering. Geen volledige content-/a11y-audit.
- `controles/afbeeldingen/controleer.py` en `selectie.test.mjs` bewaken catalogus, bestanden en goedkeuringsselectie. Zij bepalen niet of een alternatief inhoudelijk voldoende is voor een vraag.
- `site/ontwerp/tests/homepage-b.cjs` controleert o.a. kaartladen, 2:1-verhouding, foutfallback, toetsenbord/focus, contrast en zonder-JS-uitleg. Het stelt geen eis aan behoud van de uitgebreide DOM-title en verwacht verouderd dat Nederlands ontbreekt.
- `http_diagnose.py` bewaart status/headers/DNS/route, geen body en geen strikte inhoudsvalidatie. HTTP-fouten maken die diagnose bewust niet rood. Deze workflow staat los van de publicatiepoort.

## D. Herstelplan — afzonderlijke kleine PR’s, na beoordeling

De volgorde hieronder voorkomt dat inhoud wordt gerepareerd tegen een onbekende publicatieversie. Dit zijn voorstellen, geen reeds gemaakte herstelwijzigingen. De P0/P1-verificatie bij hosting/Bing is een read-only onderzoekstaak; geen hostingbeveiliging wijzigen.

| Volgorde / PR | Bestanden | Voorgestelde wijziging | Regressierisico | Benodigde tests | Verwachte invloed |
|---|---|---|---|---|---|
| 1. Diagnose valideert inhoud | `.github/scripts/http_diagnose.py`, `.github/workflows/diagnose-http.yml`, `bronnen/tests/http-diagnose.py` | Bounded bodybewijs of hash plus gecontroleerde tekstmarkers; JSON/XML/robots-validatie; challenge/inhoud-onbekend onderscheiden van HTTP-bereikbaar. Geen nieuwe publicatiepoort | Laag voor site; privacy/omvang artifacts begrenzen; workflow beschermd, afzonderlijke scopegoedkeuring | Lokale fixtures: echte 200, HTML-challenge met 200, fout JSON/XML, 403/429, HEAD; één beperkte live run | Betrouwbare herstelbeslissing, minder vals positieve groene diagnose |
| 2. Publicatieherkomst vaststellen | Eerst alleen rapportage; eventuele correctie pas na oorzaakvaststelling in aparte PR | Leg vast welke goedgekeurde Git-commit live hoort te zijn en vergelijk manifests/bestanden read-only. Geen upload, rollback of credentialwijziging in deze audit | Hoog als ongericht herpubliceerd wordt; daarom eerst onderzoek | Exacte bodyhashes, manifest/versie, relevante GitHub-publicatieruns; main/open-PR-conflicten controleren | Voorkomt beoordelen/herstellen van de verkeerde release |
| 3. Toetslab-symbolen toegankelijk beschrijven | `site/toetslab/banken/_beelden.js`, zo nodig de twee stoffenbanken en hun inhoudelijke bron | Vijf vormbeschrijvingen i.p.v. alleen “gevarensymbool”; toetsdoel en antwoorden niet prijsgeven. Complexe genummerde schema’s buiten deze kleine PR | Middel: hints kunnen antwoord verraden | Alle 7 vragen openen, screenreader-/toetsenbordproef, afbeeldingen laden, vakdocent beoordeelt gelijkwaardigheid | Concreet betere toegang tot veiligheidsvragen; geen garantie op daling van Bing-95 |
| 4. Homepage-titel behouden + verouderde test bijwerken | `site/homepage.js`, `site/ontwerp/tests/homepage-b.cjs`; `site/index.html` alleen indien inhoudelijk nodig | Uitgebreide bestaande titel behouden; verwachting over zichtbare vakken uit catalogus afleiden | Laag; gedeeld homepagebestand expliciet beoordelen | Bestaande 44 tests; raw én DOM-title controleren; vakfilters/teruggeschiedenis/noscript | Duidelijkere titel voor JS-renderende zoekmachines; betrouwbare regressiecontrole |
| 5a. Statische vakoverzichten actualiseren | `site/rekenen/info.html`, `site/wiskunde/info.html` | Ontbrekende reken-/wiskunderoutes toevoegen op basis van actuele catalogus | Laag; dubbelingen en submappaden controleren | Linkgrafiek zonder JS, lokale bestanden, catalogusvergelijking, seo/indexering | Betere vindbaarheid en navigatie zonder JS |
| 5b. Overige vakoverzichten actualiseren | `site/natuurkunde/info.html`, `site/scheikunde/info.html`, `site/aardrijkskunde/info.html`; eventuele homepage-noscriptbediening apart | Bestaande onderwijsbestemmingen bereikbaar maken; bewuste Straling-uitsluiting behouden. Reflections-vormgeving niet aanraken | Laag/middel; afstemmen met gelijktijdige taal-/homepage-PR’s | Zonder-JS-route, links/labels, geen noindex verwijderd, bestaande homepage-suite | Minder afhankelijkheid van JS voor ontdekken van labs |
| 6a. Metadata wiskunde/krachten | `site/wiskunde/{geodriehoek,koershoekmeter}.html`, `site/wiskunde/vlakke-figuren/*.html`, `site/natuurkunde/krachten/index.html`, de twee krachtenoefeningen; relevante bronbestanden | Per onderwerp handmatig gecontroleerde descriptions; twee dubbele descriptions onderscheiden; H1→H3 alleen in passende aparte appwijziging | Laag; gegenereerde pagina’s via bron aanpassen | Bouw `--check` waar van toepassing, seo/indexering, metadata-inventaris | Betere snippets en begrijpelijkheid; geen bewezen indexeringsblokkade opgelost |
| 6b. Schakelingenlab-koppen/metadata | `site/natuurkunde/schakelingenlab/{schakelingenlab,practicum}.html`, bouwbron indien aanwezig | Semantische hoofdkop en beschrijving, bestaande layout behouden | Middel door schermvullende UI | Toetsenbord-/koppeninspectie, relevante appregressies en 390/1280 px | Betere structurele navigatie; beperkte SEO-winst |
| 6c. Reflections alleen na gerichte beoordeling | Vier `site/natuurkunde/reflections*.html` | Alleen voorstel voor metadata/semantiek; geen vormgeving. Straling blijft buiten herstel | Middel; beschermde vormgeving en Engelse varianten | Visuele gelijkheid, bestaande bediening, taal-/koppeninspectie | Mogelijk duidelijkere metadata; geen reden om korte merknamen massaal te wijzigen |
| 7. Gerichte SEO/a11y-contracttests | `bronnen/tests/seo-controles.py` of kleine gerichte nieuwe test; workflow alleen indien nodig | Ontbrekend alt onderscheiden van leeg; titelbehoud, generieke symbool-alt en relevante metadata bewaken. Redirects/noindex/latente renderers expliciet behandelen | Laag/middel: voorkom scannerregels die correct gedrag verbieden | Positieve én negatieve fixtures; geen vaste sitebrede aantallen; bestaande tests groen | Voorkomt herhaling zonder massale SEO-teksten of decoratieve alt |
| 8. Complexe beelden per lesdoel | Afzonderlijk Toetslab-bank / lab / didactische bron per PR | Beoordeel grafiekdata, nummerposities en schema’s; voeg tekst/tabel of gelijkwaardige taak toe waar nodig | Middel/hoog: toetsinhoud en antwoordverraad | Vakinhoudelijke review plus echte schermlezer-/toetsenbordtest van de taak | Toegang tot inhoud die een korte alt nooit volledig kan vervangen |

Canonical-/sitemapuitbreidingen volgen pas na besluit welke deellessen en hulppagina’s zelfstandig moeten indexeren. Geen automatische opname van alle 125 HTML-bestanden. Verwijder geen bestaande URL of functionaliteit.

### Gelijktijdig werk

Open PR’s gecontroleerd: o.a. #450 (Nederlandse deellabs), #454/#459/#461 (talen en sitemap), #447 (publicatieroute), #455 (animatiebediening), #451 (Weerlab) en #464 (Bloedsomloop). Vooral sitemap, catalogus, homepage en publicatie raken dit onderzoek. De voorgestelde herstel-PR’s moeten na beoordeling opnieuw vanaf actuele main worden afgesplitst; open PR’s niet dupliceren of overschrijven. Dit rapport heeft geen bestanden van die ontwikkelaars gewijzigd. Laat nieuwe metingen hun commit en UTC-moment vastleggen.

## Uitgevoerde tests

| Controle | Resultaat |
|---|---|
| `python3 tools/controleer.py` | Geslaagd; 125 HTML-bestanden, 53 onderdelen, 10 vakken; “Alles in orde” |
| `python3 bronnen/tests/audit-controles.py` | Geslaagd |
| `python3 bronnen/tests/seo-controles.py` | Geslaagd; 75 sitemap-URL’s, robots, canonicals, noindex, links en redirects |
| `python3 bronnen/tests/indexerings-controles.py` | Geslaagd, inclusief Node-indexeringregressies |
| `python3 bronnen/tests/crawler-diagnose.py` | Geslaagd met lokale HTTP-fixtures |
| `python3 bronnen/tests/http-diagnose.py` | 5 tests geslaagd |
| `python3 bronnen/tests/vindbaarheid.py` | 8 tests geslaagd; gemockte IndexNow, geen echte melding verzonden |
| `python3 controles/afbeeldingen/controleer.py` | Geslaagd: 140 catalogusregels en 140 WebP-bestanden |
| `node controles/afbeeldingen/selectie.test.mjs` | Geslaagd: selectie, goedkeuringsgrenzen, URL-beveiliging en fallbacks |
| `BASE_URL=http://127.0.0.1:8766 BROWSER_EXECUTABLE=/usr/bin/chromium node site/ontwerp/tests/homepage-b.cjs` | **43/44 geslaagd, exit 1**; enige fout verouderde Nederlands-verwachting. Onder meer laden, fallback, toetsenbord, labels, contrast en reflow slagen |
| Aanvullende initiële Chromium-controle over alle 125 lokale HTML-pagina’s | Geen pageerror of navigatietimeout; 391 img-elementen met aanwezig alt. Redirects zijn gevolgd, dus herhalingen tellen mee |
| Eigen homepage zonder JS / linkgrafiek | 15 lokale links; 66 HTML-pagina’s bereikbaar; 17 catalogusbestemmingen niet via statische linkgrafiek |
| Gerichte Toetslab-renderer-/Enzymlab-proef | 5 generieke symbool-altteksten bevestigd; 3 enzymbeelden geladen met tekst |
| Live homepage Chromium | 113/113 beelden geladen, 0 fallbacks, geen pageerror; versie.json enige HTTP-fout (403) |
| Nieuwe Actions-diagnose | Workflow geslaagd; inhoudelijk voorbehoud bij alle HTML-200’s zoals hierboven |

Chromium gebruikte het reeds geïnstalleerde `/usr/bin/chromium`; de standaard Playwright-browserbundle ontbrak. Dat is opgelost met de bestaande executable, zonder installatie. Geen Firefox/WebKit-matrix of volledige modellen/browsersuites van ongewijzigde apps gedraaid. De initiële pagina-opencontrole bewijst niet dat alle verborgen werkvormen toegankelijk zijn. Gerichte proef Leren bevestigde dat ongeschikte figuurtypen vooraf worden uitgefilterd; geen defecte GHS-URL daar gerapporteerd.

De CSV’s zijn compacte inventarissen, geen ruwe browserlogs of screenshots. Voor herhaling: checkout van bovengenoemde commit, parseer alle `site/**/*.html` met HTMLParser (scriptinhoud niet als echte DOM-img tellen); zoek aanvullend alle letterlijke `<img>`-templates en `createElement('img')`/`new Image()`; serveer `site/` lokaal en inspecteer initiële DOM via Chromium; laad homepagebeelden afzonderlijk eager; vergelijk cataloguspaden. Normaliseer queries en directory-indexen bij de linkgrafiek. Draai daarna de genoemde bestaande tests. Tellervergelijkingen zijn meetresultaten, geen nieuwe vaste-aantallentests.

## Benodigde overdracht na beoordeling

Bing-export per melding met URL, betrokken element/bron, laatste crawldatum en indien mogelijk ontvangen/rendered HTML aanleveren. Daarna pas de 95 regels dedupliceren op URL + element + afbeeldingsbron + gedeelde renderer, koppelen aan huidige Git/live-versie en afzonderlijk bevestigen/weerspreken/verouderd/onbekend markeren. Vraag geen automatische hertelling als bewijs van herstel voordat crawlmomenten zijn vernieuwd.

De analyse stopt hier. Alleen rapportage is voorbereid; alle implementatie, eventuele beveiligingsmaatregelen, publicatie en merges wachten op beoordeling van de bevindingen.
