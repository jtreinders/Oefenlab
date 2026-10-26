# SEO fase 3A — technische basis

Datum: 23 oktober 2026 (UTC). Basis: actuele main `ced58de05d7d215d4fde8902e293b9daaed98c96`. Branch: `seo/fase-3a`. Bij eindcontrole is main bijgewerkt naar `b26f77e12227c43fa94a538dcaedc3a378c251d7` (PR #119: alleen Rekenhuis-onderzoek/balansbestand, geen sitewijziging); deze basis is meegenomen. Status: Ter controle; geen merge, hostingwijziging of publicatie uitgevoerd.

## Eerst gecontroleerd

SEO-plan, ontwerpstandaard, werkregister, ontwikkelafspraken, AGENTS.md, homepage en catalogus gelezen op deze basis. Homepage B en zelfstandig Rekenen zijn aanwezig. Nog geen sitemap, robots.txt of canonical aangetroffen. De drie HTML-proeven hebben nog geen noindex. Bestaand noindex van Straling en afbeeldingenbibliotheek behouden.

## Voorkeurs-URL en hostingbewijs

Voorkeur: **https://jtreinders.nl/**. De homepage krijgt `/` als canonical; inhoudelijke apps behouden hun bestaande expliciete bestandsnaam, inclusief `index.html` waar de catalogus die gebruikt. Geen URL hernoemd. Query’s en fragmenten zijn geen sitemapvermeldingen. De parameterafhankelijke pagina `leren/index.html?lab=…` krijgt geen generieke canonical die verschillende labcontexten samenvoegt; de basispagina staat wel in de sitemap.

Live GET-controle met TLS-verificatie:

| URL | Respons | Betekenis |
|---|---|---|
| http://jtreinders.nl/ | 301 → https://jtreinders.nl/ | HTTPS afgedwongen |
| http://www.jtreinders.nl/ | 301 → https://www.jtreinders.nl/ | HTTPS afgedwongen, www blijft bestaan |
| https://jtreinders.nl/ | 200 | Gekozen voorkeursdomein |
| https://www.jtreinders.nl/ | 200 | Nog geen consolidatie naar non-www |
| https://jtreinders.nl/index.html | 200 | Dubbele homepage krijgt canonical naar `/` |
| /robots.txt en /sitemap.xml | 404 vóór deze wijziging | Nieuwe bestanden nog niet gepubliceerd |
| /natuurkunde/waterlab/index.html | 404 | Publicatieachterstand; lokaal wel aanwezig |
| /bestaat-niet-seo-controle.html | 404 | Ontbrekende URL geeft echte foutstatus |

`versie.json` meldt live commit `ed464013c5c2061b6c11b518e9c668fc92ebf1ec`, gepubliceerd op `2026-10-23T09:28:09+00:00`. Repository-main en hosting zijn dus verschillende versies. Alle 40 catalogusbestemmingen getest: 39 geven 200; Waterlab geeft 404. Er is geen reden om het correcte Waterlab-pad in de catalogus te veranderen.

Vervolg op hosting, uitsluitend na afzonderlijke vrijgave: www met een permanente 301/308 naar dezelfde route op non-www sturen, met behoud van query. HTTPS moet ook op www geldig blijven voor die redirect. Geen `.htaccess`, DNS of hostinginstellingen gewijzigd. Canonicals zijn een voorkeurssignaal; geen claim over Googles gekozen canonical.

## Sitemap en robotsbeleid

`site/sitemap.xml` bevat 40 unieke URL’s: homepage, 38 publiek bereikbare catalogusbestemmingen en de bestaande leerstrategieënpagina. Geen verzonnen onderwerp-/vakpagina’s, filters of oude redirects. Alle vermeldingen hebben live 200 zonder meta refresh, noindex of X-Robots-Tag-blokkade. De openbare Reflections-taalvarianten blijven zelfstandige URL’s; hun bestanden zijn niet gewijzigd.

Uitgesloten: Straling (hele beschermde inhoud), afbeeldingenbibliotheek, drie ontwerp-proeven, 15 meta-refreshroutes, interne sublessen en niet-gecatalogiseerde hulppagina’s. Sublessen worden niet nieuw op noindex gezet; een sitemap is een selectie van hoofdbestemmingen. Waterlab voorlopig uitgesloten wegens live 404; pas toevoegen na bewezen publicatie. Geen `lastmod` verzonnen.

`robots.txt` laat crawlen toe en verwijst naar de sitemap. Geen Disallow voor noindex-pagina’s: crawlers moeten het bestaande HTML-noindex kunnen lezen. Robots biedt geen beveiliging; bestaande vraag-/licentiebeperking blijft onaangeroerd. De drie ontwerp-proeven krijgen `noindex,follow`, zonder canonical naar een andere pagina.

## Wijzigingen per bestand

| Bestand | Wijziging |
|---|---|
| `site/index.html` | Beschrijvende SEO-titel, metabeschrijving en canonical naar https://jtreinders.nl/ |
| `site/toetslab/toetslab.html` | Eigen canonical, zonder de redirect `toetslab/index.html` als bestemming te kiezen |
| `site/presentatielab/index.html` | Eigen canonical |
| `site/wiskunde/vergelijkingen/index.html` | Eigen canonical van het leerpad |
| `site/wiskunde/vlakke-figuren/index.html` | Eigen canonical van het leerpad |
| `site/ontwerp/homepage-a.html` | noindex,follow |
| `site/ontwerp/homepage-b.html` | noindex,follow |
| `site/ontwerp/lab-navigatie.html` | noindex,follow |
| `site/sitemap.xml` | Nieuwe sitemap met uitsluitend gecontroleerde openbare URL’s |
| `site/robots.txt` | Nieuw eenvoudig crawlbeleid en sitemapverwijzing |
| `tools/controleer.py` | Noodzakelijke gerichte uitzondering: canonical naar de eigen HTTPS-URL is metadata, geen geladen externe bron. Stylesheet/preload blijft geblokkeerd |
| `bronnen/tests/seo-controles.py` | XML/robots/canonical/noindex/linkcontrole en negatieve regressies voor externe bronnen; optionele live audit |
| `overdracht/SEO-PLAN.md` | Historische nulmeting afgebakend; fase 3A, URL-beleid en resterend hostingwerk toegevoegd |
| `overdracht/ONTWERP-WERKREGISTER.md` | Status en bewijs van fase 3A toegevoegd |
| `overdracht/seo-fase3a/LEESMIJ.md` | Dit volledige opleververslag |
| `overdracht/seo-fase3a/live-urls.json` | Live status van catalogus, leerstrategieën, index en ontbrekende pagina |
| `overdracht/seo-fase3a/live-seo.json` | Live headers, HTML-indexeringssignalen, domeinvarianten en alle oude redirects |
| `overdracht/seo-fase3a/controles.txt` | Uitvoer van de lokale controles en browserreeksen |

Geen wijziging aan Straling, Reflections, catalogus, gedeelde styling, referentielabs, appgedrag, doorverwijsbestanden of workflows. Canonicals beperkt tot vijf openbare hoofdingangen; verdere appmetadata blijft een afzonderlijk vervolg.

## Reproduceerbare controles

- `python3 tools/controleer.py`
- `python3 bronnen/tests/audit-controles.py`
- `python3 bronnen/tests/seo-controles.py` (zonder netwerk)
- `python3 bronnen/tests/seo-controles.py --live` (netwerk; momentopname)
- Bestaande volledige sitebrowsertest, algemene audit-/bedienings-/ruimte-/animatietests en homepagetest voor productie en proef B.

Lokaal systeem-Chromium gebruikt. Voor de Python-sitebrowsertest is alleen een tijdelijke launcher buiten de repository gebruikt om die browser te selecteren. Node gebruikt de aanwezige Playwright-driver via een tijdelijke moduleverwijzing. Aanvankelijk blokkeerden sandbox-sockets en de ontbrekende standaardbrowser/module; opnieuw uitgevoerd met lokale servertoegang en de aanwezige driver. Geen test of website aangepast om browserresultaten groen te maken.

Definitieve testresultaten staan hieronder. Geen publicatie-, SFTP- of releaseworkflow uitgevoerd. Fysieke mobiele apparaten, Safari/WebKit, schermlezer en Google Search Console zijn niet getest. Live robots/canonicals van deze branch kunnen pas na expliciete publicatievrijgave worden geverifieerd; de meting hier betreft de bestaande hosting.

## Testresultaten

| Controle | Resultaat |
|---|---|
| Repositorycontrole | Geen fouten; 85 HTML, 37 onderdelen, 9 catalogusgroepen |
| Bestaande audit van controleregels | Geslaagd |
| Nieuwe SEO-controle | Geslaagd: XML, robots-parser, alle sitemapdoelen, vijf canonicals, drie noindex-proeven, interne HTML-links en redirects; negatieve bronregressies groen |
| Live SEO | Alle 40 sitemapdoelen 200 zonder redirect/noindex; 15 oude HTML-doorverwijzingen bereikbaar en ongewijzigd; HTTP-domeinen 301 naar HTTPS |
| Productiehomepage | 24/24 controlegroepen geslaagd; alle cataloguslinks en beelden bereikbaar; geen JS-fouten/externe verzoeken |
| Proef B | 18/18 controlegroepen geslaagd |
| Volledige sitebrowsertest | 69 pagina’s in orde; geen JS-fouten, externe verzoeken of ontbrekende bestanden. Twee bekende waarschuwingen: Schakelingenlab 615px en practicum 567px op 390px |
| Algemene audit-/bedienings-/ruimte-/animatiebrowsertests | Alle vier geslaagd |
| NaSk- en Rekenhuis/Rekenlab-bouwcontroles | Geslaagd; bron en uitvoer komen overeen |
| Stoffenonderzoekslab bouwen en modeltests | Geslaagd; herbouwen veroorzaakt geen siteverschil |
| Afbeeldingencontrole en selectietests | Geslaagd; 140 catalogusregels/WebP-bestanden |
| Rekenhuis- en Rekenlab-modeltests | Beide geslaagd |
| NaSk volledige browserreeks en uitlegcontroles | Geslaagd, inclusief de drie gekoppelde vervolgreeksen |
| Stoffenonderzoekslab browser-, laad- en animatietests; kooktrajecttest | Geslaagd; appcontrole herhaald op zijn vaste poort 8765 |

De appgerichte browsercontroles voor de ongewijzigde Rekenhuis/Rekenlab-apps zijn niet opnieuw volledig doorlopen; de algemene sitebrowsertest opent ze wel. Geen volledige andere-browser- of apparaattest geclaimd. De enige gewijzigde applicatiepagina’s hebben uitsluitend canonical-metadata; de algemene browsertest dekt hun laden op desktop en mobiel.
