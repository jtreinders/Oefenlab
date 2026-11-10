# Concrete indexeringsproblemen — 10 november 2026

Basis: actuele `main` **1f2dc0b2c7619107af083eac6f3e98677bd6f09a** (PR #433). Eigen branch `fix/indexering-gsc-urls`. Geen merge, publicatie of hostingwijziging uitgevoerd.

Gelezen: AGENTS.md, LABSTIJL.md, ONTWERPSTANDAARD.md, SEO-PLAN.md en seo-fase3a/LEESMIJ.md; relevante Krachten-, Boerenlab-, Vergelijkingen- en Rekenhuis-bronnen/overdracht. Actuele workflows gecontroleerd: nachtpublicatie is uitgeschakeld. Oudere documentatie over automatische publicatie is historisch.

## Bewezen en nog onbewezen

[Live bewijs](live-20261110.json): 26 GET-verzoeken met TLS-verificatie via de beheerde cloudproxy, zonder HTTP-redirects te volgen. Een momentopname van de **bestaande hosting**, niet van deze nog ongepubliceerde wijziging. Geen Search Console-account, crawlverwijzers, serverlogs of Google-selected canonical beschikbaar.

- `https://jtreinders.nl/;$1stroke=`, `https://jtreinders.nl/>` en `https://www.jtreinders.nl/>` geven **404**. `>` is voor het HTTP-verzoek gecodeerd als `%3E`. Dit zijn ongeldige inhoudsroutes; hun 404-status is correct. Er is geen grond om ze naar de homepage te sturen of er pagina's voor te maken.
- Beide HTTPS-hostnamen geven voor alle onderzochte bestaande inhoudspagina's **200**, zonder `Location`. De www-consolidatie ontbreekt dus nog steeds.
- De zes gemelde inhoudspagina's missen live een canonical. Rekenhuis met slash, expliciete `index.html` en `?tuinproef=1` geeft telkens 200 zonder canonical, robots-meta of X-Robots-Tag.
- De huidige sitemap bevat geen www-URL's, queries of de drie ongeldige URL's. De bestaande HTML-links en catalogusbestemmingen verwijzen niet naar deze drie paden.
- Dezelfde ongeldige hrefs zijn ook niet in de opgehaalde HTML van de onderzochte live URL's gevonden. Dat bewijst geen volledige afwezigheid in alle mogelijke dynamische toestanden of historische versies.

### Oorsprong van de drie vreemde URL's

Doorzocht: HTML, JavaScript, `onderdelen.js`, homepage-linkgeneratie, sitemap, bouwbronnen en templates. De HTML-parser controleert echte href-attributen en behandelt scriptinhoud als code. De catalogus wordt daadwerkelijk in Node uitgevoerd en alle gegenereerde bestemmingen worden op tekens, hostnaam en lokaal bestand gecontroleerd. De homepage kent de kaartlinks rechtstreeks toe uit `item.bestand`/`variant.bestand`; daar is geen foutieve tekenconcatenatie gevonden.

`$1stroke=` is teruggevonden in **geldige SVG-vervanging**, bijvoorbeeld `bronnen/stoffenlab/src/stap.js:31`, met gebouwde kopieën in Stoffenlab, Meetlab, Deeltjeslab, Scheidingslab, Materialenlab en Gaslab. De regex vangt het begin van een SVG-pad op; `$1` plaatst dat terug en verandert uitsluitend de lijnkleur. Een nieuwe test voert de werkelijke vervangexpressie uit en vergelijkt de volledige SVG-uitkomst. Er ontstaat geen href, navigatie of `$1` in het resultaat. De exacte combinatie `;$1stroke=` is niet als linkbron aangetroffen. Ook `>` is algemene HTML-/JavaScript-syntaxis, geen aangetoonde linkbestemming.

Een crawler die code als URL uitleest is een **hypothese**, geen bewezen oorzaak. Daarom geen willekeurige wijziging aan correct werkende SVG-code. De herkomst van deze drie ontdekte URL's is **nog niet bewezen**; daarvoor is bij voorkeur de verwijzende pagina uit Search Console/URL-inspectie of een serverlog met verzoekpad, verwijzer, user-agent en tijdstip nodig. Onbekende verwijzers horen niet als bewezen bronreparatie in de PR. De regressietests voorkomen wel dat zulke bestemmingen later in echte HTML-links, de catalogus of sitemap terechtkomen.

## Beoordeling per gemelde dubbele URL

| Gemelde URL (HTTPS) | Aangetroffen functie | Keuze |
|---|---|---|
| `www.jtreinders.nl/wiskunde/geodriehoek.html` | Zelfstandige hoekmeetapp; catalogusbestemming | Canonical naar hetzelfde bestand op non-www; app blijft staan |
| `www.jtreinders.nl/natuurkunde/reflections-kleur.html` | Zelfstandig Nederlandstalig kleurenspel; andere variant dan gewoon Reflections en de Engelse vertaling | Eigen non-www canonical; geen samenvoeging met andere spel-/taalvariant |
| `jtreinders.nl/natuurkunde/krachten/index.html` | Bestaand inhoudelijk overzicht met drie verschillende lessen, geen meta-refresh | Eigen canonical; opnemen in sitemap; niet gelijkstellen aan `krachten/info.html` of Krachten tekenen |
| `jtreinders.nl/wiskunde/rekenhuis/index.html` | Zelfstandig spel; slashroute serveert hetzelfde indexdocument | Expliciete `index.html` blijft voorkeursroute, conform bestaand SEO-beleid/catalogus/sitemap; slash blijft werken |
| `jtreinders.nl/wiskunde/rekenhuis/?tuinproef=1` | Speelbare voorbeeldtuin met eigen proefvoortgang, geen gewone zelfstandige publicatie | Queryloze canonical én vroeg `noindex,follow` bij proefparameters; geen redirect/verwijdering van proefkeuze |
| `jtreinders.nl/aardrijkskunde/boerenlab-sahel.html` | Eigen Sahel-spel met andere inhoud/model dan Groningen | Eigen canonical, niet samenvoegen met Groningen |
| `jtreinders.nl/wiskunde/vergelijkingen/lijnen.html` | Eigen les Formules en lijnen met oefeningen; gekoppeld vanuit leerpad, Toetslab en Presentatielab | Eigen canonical en sitemap; geen duplicaat van leerpadindex of `grafieken.html` |

Geen van de zes inhoudspagina's is een oude redirect. De concrete duplicaten zijn **hostvarianten** en bij Rekenhuis de **slash/index-alias**. De Google-melding alleen bewijst niet dat de inhoudspagina's onderling duplicaten zijn. Er zijn geen bestanden verplaatst of verwijderd en geen lessen op noindex gezet.

## Wijzigingen

- Zes HTML-bestanden: uitsluitend eigen non-www canonical toegevoegd; Rekenhuis laadt daarnaast vroeg het kleine `indexering.js` in de head.
- `site/wiskunde/rekenhuis/indexering.js`: `noindex,follow` zodra een bekende proefparameter aanwezig is: `tuinproef`, `cozyproef`, `urbanproef`, `urbanvoorbeeld`, `boomkandidaat`, `boomproef`, `ontwerpproef`. Ook lege/uitgeschakelde waarden mogen geen afzonderlijk zoekresultaat vormen. Gewone URL's en overige parameters blijven indexeerbaar. Spelcode, opslag, query en fragment worden niet gewijzigd.
- `bronnen/boerenlab/shell.html` en `bronnen/vergelijkingen/site_integratie.py`: dezelfde canonical in de bouwbron, zodat opnieuw bouwen de correctie behoudt. Geen brede herbouw van bestaande lesinhoud.
- `site/sitemap.xml`: alleen het zelfstandige Krachten-overzicht en Formules en lijnen toegevoegd. Bestaande interne navigatie en querylinks zijn geldig en behouden; proeven staan niet in de sitemap. Robots.txt blijft crawlen toestaan zodat noindex gelezen kan worden.
- Twee kleine testbestanden en dit verslag met compacte live meting. Geen ontwerp, didactiek, bronvermelding, workflow of hostingconfiguratie veranderd.

## Reproduceerbare verificatie

Vanuit de repository-root:

```sh
python3 tools/controleer.py
python3 bronnen/tests/audit-controles.py
python3 bronnen/tests/seo-controles.py
python3 bronnen/tests/indexerings-controles.py
python3 bronnen/tests/indexerings-controles.py --live
python3 bronnen/rekenhuis/bouw-browser.py --check
node --test bronnen/rekenhuis/tests/model.test.mjs
```

Lokale repositorycontrole, auditcontrole, SEO-controle, gerichte GSC-regressies en browserdistributie-bouwcontrole slagen. De gerichte tests controleren alle HTML-hrefs, negatieve fixtures van de foutieve URL's (ook encoded), cataloguslinks en gegenereerde leerpadnavigatie, zes canonicals, sitemap, bronmetadata, echte SVG-vervanging en proefmetadata op beide Rekenhuis-routes. De VM biedt bewust geen opslag-/spel-API's: de metadata-code kan die niet ongemerkt gebruiken. Query en `#winkel` moeten identiek blijven. Geen browser gebruikt; dit is geen bewijs van volledige Google-rendering of spelbediening. Geen fysieke apparaten of Search Console getest.

Alle 101 Rekenhuis-modeltests slagen (57 seconden). Relevante browsercontrole na afzonderlijke opdracht: Rekenhuis-tuinproef openen/herladen met eigen voortgang, gewone spel openen, proefmetadata in gerenderde head controleren en een bestaande fragmentdeeplink bedienen. De gemelde 404's kunnen zonder verwijzer niet als aan deze PR gerelateerde browserregressie worden gereproduceerd.

## Handmatig hostingwerk en controle na publicatie

1. **Plesk/Mijndomein:** stel de voorkeursdomeinredirect in van `www.jtreinders.nl` naar `jtreinders.nl`, permanent 301/308, met behoud van volledige route en query. Geldig TLS-certificaat voor beide namen behouden. Test homepage, Geodriehoek en `www.../wiskunde/rekenhuis/?tuinproef=1#winkel` (het fragment blijft bij de browser). Geen generieke redirect van foutieve paden naar de homepage.
2. **Robuuste proefuitsluiting:** laat de host aanvullend `X-Robots-Tag: noindex, follow` sturen voor uitsluitend `/wiskunde/rekenhuis/` en `/wiskunde/rekenhuis/index.html` met een van bovengenoemde proefparameters. Dit dekt crawlers zonder JavaScript. De lokale wijziging geeft deze metadata aan renderende crawlers; een gewone HTTP-GET kan queryafhankelijke HTML op deze statische host niet zelf leveren. Controleer dat de header ontbreekt op de gewone spelroute, ook na caching. Niet blokkeren met robots.txt.
3. Publiceer de gereviewde sitebestanden via de bestaande vrijgegeven publicatieroute; de uitgeschakelde nachtworkflow publiceert deze PR niet automatisch. Geen hostinginstellingen of publicatie door deze opdracht uitgevoerd.
4. Voer `--live` opnieuw uit: zes canonicals moeten zichtbaar zijn, www moet correct doorsturen en de drie ongeldige routes moeten 404 blijven. Controleer query-noindex daarnaast met een renderende Google-inspectie of de hostingheader; het live script voert geen JavaScript uit.
5. Controleer in Search Console opgegeven versus door Google gekozen canonical voor de zes pagina's; inspecteer de proef-URL en dien de bijgewerkte sitemap in. Vraag validatie pas na publicatie en nacontrole aan. Een canonical is een voorkeurssignaal, geen indexeringsgarantie.

## Samenloop met ander werk

Open PR **#434** onderzoekt crawlerbereikbaarheid en voegt andere openbare bestemmingen toe aan de sitemap. Deze PR neemt dat werk niet over en heeft er geen functionele afhankelijkheid van. Bij samenvoegen de unie van beide sitemapaanvullingen behouden, dubbelen verwijderen en SEO-tests opnieuw uitvoeren. Andere open Rekenhuis-PR's bevatten productie-/ontwerpproeven; hier alleen metadata, geen overname van hun spel- of beeldwijzigingen. PR blijft afzonderlijk en ongemergd voor review.


## Actualisatie op main na #434 — 10 november 2026

PR #435 bijgewerkt met mergecommit van actuele main `37d9d44d4b1159f1c18786e3e72b8ce3c9ec4b89`.
Alleen sitemap.xml conflicteerde. De oplossing is de exacte unie: 56 oorspronkelijke,
17 nieuwe bestemmingen uit #434 en de twee zelfstandige bestemmingen uit #435:
75 unieke URL's. De overige wijzigingen uit beide PR's zijn bytegelijk behouden;
alleen de bestaande indexeringscontrole is uitgebreid met expliciete uniciteit,
HTTPS/non-www, geen query/fragment/witruimte en het bestaan van ieder doelbestand.
Zes canonicals, beide bouwbronnen, proefparameters, tests en eerdere rapportages blijven behouden.

Geslaagd: tools/controleer.py, audit-controles.py, seo-controles.py,
crawler-diagnose.py, indexerings-controles.py (ook --live), beide bouwcontroles
van Rekenhuis en Rekenlab met --check, alle 101 Rekenhuis-modeltests (54 seconden),
exacte sitemapunie en behoud van bestanden uit beide PR's, git diff --check.
Geen browsertests uitgevoerd, conform AGENTS.md; de opdracht noemt geen expliciete browsermatrix.

Nieuwe live GET-meting via de beheerde proxy: de sitemap bevat nog 56 URL's;
alle 17 aanvullingen uit de reeds gemergde #434 en beide uit #435 ontbreken.
De zes inhoudspagina's missen nog hun nieuwe canonical; het Rekenhuis-proefscript
is nog niet gepubliceerd. HTTPS-www blijft 200 zonder Location. De ongeldige
routes blijven 404. De --live-test rapporteert observaties, en garandeert dus
geen geslaagde publicatie wanneer zijn lokale regressies slagen.

Publicatieworkflows gecontroleerd: de cron in publiceer-automatisch.yml is
uitgeschakeld sinds 27 oktober; een merge publiceert niet automatisch.
De laatste handmatige proefrun, Actions 42379441238 van 7 november, faalde bij
SFTP-verbinding na vier TimeoutError-pogingen; de uploadstap werd overgeslagen.
Tag gepubliceerd wijst nog naar e4c6416e058fae0b54fc7db55e71974ebadfdbe3.
Er is geen bewijs dat #434 live is; de ontbrekende sitemapregels bewijzen dat
die sitemapwijziging niet op de opgehaalde live versie staat.

Hosting: in site/ staat geen .htaccess. Geen toegang tot Plesk/serverconfiguratie
of serverlogs in deze omgeving; de achterliggende oorzaak van de ontbrekende
redirect/header is daarmee niet vastgesteld. Geen hosting-, secret-, workflow-
of publicatiewijzigingen uitgevoerd. Eerst in Plesk de effectieve voorkeursdomein-,
TLS-, webserver- en cacheregels verifiëren. Daarna uitsluitend met een gecontroleerde
proef permanente www→non-www met behoud van pad/query en conditionele X-Robots-Tag
voor de zeven bekende proefparameters op beide Rekenhuis-routes instellen.
Gewone routes en onbekende parameters moeten zonder noindex blijven; controleer
beide hosts, slash/index.html, elke proefparameter en cachevarianten vóór vrijgave.
