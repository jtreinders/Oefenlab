# SEO-plan — nulmeting en vervolg

Historische peildatum: 23 oktober 2026; repository-main `689fd74c8fdbc2519ff2326ec8a9a7698aabad33`. Status nulmeting: Gereed voor controle. Deze nulmeting betreft aangetroffen broncode, geen gemeten Google-indexdekking. Geen openbare SEO-pagina’s, robotsbeleid of metadata gewijzigd.

## Fase 3A — technische SEO, 23 oktober 2026

Status: **Ter controle** op branch `seo/fase-3a`, vanaf actuele main `ced58de05d7d215d4fde8902e293b9daaed98c96`. De nulmeting hieronder blijft historisch; de toen ontbrekende technische basis is nu in deze conceptwijziging uitgewerkt, nog niet gepubliceerd.

- Voorkeursdomein: `https://jtreinders.nl/`. HTTP geeft 301 naar HTTPS; HTTPS-www geeft nog zelfstandig 200. Consolidatie www → non-www blijft hostingvervolg na expliciete vrijgave. Geen hostingredirect toegevoegd.
- Sitemap met 40 gecontroleerde openbare URL’s; robots.txt verwijst ernaar en laat het lezen van HTML-noindex toe. Straling, afbeeldingenbibliotheek, ontwerp-proeven, redirects en interne hulppagina’s uitgesloten. Waterlab ontbreekt voorlopig wegens aantoonbare live 404; lokaal pad blijft correct.
- Homepage: SEO-titel en beschrijving verbeterd. Eigen canonicals op homepage, Toetslab, Presentatielab, Vergelijkingen en Vlakke figuren. Geen algemene canonical die alle apps of parameterafhankelijke leerstrategieën samenvoegt.
- Alle drie ontwerp-proeven krijgen `noindex,follow`. Bestaande bewuste noindex behouden. Straling en Reflections niet gewijzigd.
- Alle catalogusbestemmingen, interne HTML-links en 15 bestaande redirects gecontroleerd. Live 39/40 catalogusbestemmingen bereikbaar; Waterlab wacht op publicatie. Alle 40 sitemapvermeldingen live 200 zonder noindex of redirect.

Bestanden, uitsluitingen, hostingbewijs en testresultaten: [opleververslag fase 3A](seo-fase3a/LEESMIJ.md). Vervolg: na vrijgave hostingredirect www, live sitemap/robots/canonicals controleren, Waterlab na bewezen publicatie toevoegen en Search Console inspecteren. Geen onderwerpstartpagina’s aangemaakt.

## Historische nulmeting

| Onderwerp | Aangetroffen | Gevolg / aanbeveling |
|---|---|---|
| Sitemap | Geen `site/sitemap.xml` | Maak later een sitemap met absolute, gekozen canonical-URL’s van openbare inhoud; sluit redirects, proeven en bewust niet-indexeerbare pagina’s uit |
| Robots | Geen `site/robots.txt` | Ontwerp later een eenvoudig beleid met sitemapverwijzing; ontbreken betekent op zichzelf geen blokkade. Controleer ook de echte hostingheaders en robotsrespons |
| Titels | Alle 84 HTML-bestanden hebben een title | Generieke titels als Oefenlab en Toetslab geven weinig onderwerp/doelgroepcontext; formuleer later per openbare hoofdtoepassing een unieke beschrijvende titel |
| Beschrijvingen | 36 van 84 bestanden missen een metabeschrijving; 15 daarvan zijn meta-refreshredirects. Van de 69 niet-redirectbestanden missen er 21 een beschrijving | Richt verbetering op echte bestemmingspagina’s, niet op opvullen van redirects. Voorbeelden: geodriehoek, koershoekmeter, krachten/index.html, Schakelingenlab/practicum en de vlakke-figurenlessen |
| Dubbelen | Herhaalde titels o.a. Krachten tekenen, Reflections, Schakelingenlab, Vlakke figuren; deels doorverwijzingen/varianten | Breng oude route, definitieve bestemming en taalvariant in kaart vóór een canonicalkeuze; geen oude URL verwijderen |
| Canonical | Geen canonical-link in de 84 HTML-bestanden | Kies later voorkeursdomein, HTTPS, trailing slash/index.html-beleid en definitieve URL per toepassing. Geen zelfbedachte serverredirects of canonical naar de homepage voor alle apps |
| Expliciete noindex | `afbeeldingenbibliotheek.html`: noindex,nofollow; Straling-vraagpagina en animatie: noindex | Behoud bewust besloten beleid. Straling wordt niet aangepast; vraag-/licentiebeperking niet omzeilen |
| Proeven | Homepage A/B en labdemo hebben geen noindex in HTML | De map `site/ontwerp/` zit in de siteboom en kan bij publicatie ontdekt worden. Stel gerichte noindex voor proeven voor; robots-disallow alleen verwijdert geen al geïndexeerde URL. In deze fase niets publiek wijzigen |
| Interne navigatie | Homepage bouwt vakken en applicatielinks met JavaScript; alle 40 unieke catalogusbestemmingen lokaal bereikbaar | De initiële homepage-HTML bevat geen inhoudelijke applicatielinks; noscript zegt alleen JavaScript aan te zetten. Overweeg later statische linkdekking naast de dynamische interface, zonder serverbouwstap |
| Vakroutes | Bijvoorbeeld `wiskunde/index.html` en `natuurkunde/index.html` verwijzen via meta refresh naar homepagefragmenten | Dit zijn geen zelfstandige inhoudelijke vaklandingspagina’s. Fragmenten zoals #wiskunde vormen geen eigen indexeerbare documenten |
| Indexeerbaarheid apps | Eigen HTML-bestemmingen bestaan; veel inhoud/interactie ontstaat in JavaScript | Bereikbaarheid is aangetoond, indexering niet. Zorg later voor zichtbare onderwerpintroductie en relevante interne links in de HTML waar dat past; beoordeel ieder lab afzonderlijk |
| Live bewijs | Geen hosting-/Search Console-inzage gebruikt | HTTP-statussen, X-Robots-Tag, domeinredirects, Google-canonical en indexdekking moeten nog op de hosting worden gecontroleerd. Geen zoekverkeer- of rankingclaims |

De telling omvat **alle** HTML onder `site/`, inclusief 15 redirects, 3 ontwerpvoorbeelden, sublessen en beschermde pagina’s. Het is geen telling van 84 zelfstandige openbare toepassingen. De catalogus bevat 37 registraties. De lichte repositorycontrole slaagt en de gerichte B-test controleert 40 unieke hoofd-/variantbestemmingen; dit bewijst geen indexering door Google.

## Prioriteiten

1. Leg na toestemming de voorkeurs-URL’s vast; controleer live HTTPS, www/non-www, redirects, robots.txt en responsheaders. Bewaar bestaande gedeelde links.
2. Maak een uitsluitingslijst voor proeven en bewust niet-indexeerbare inhoud. Respecteer Straling en Reflections; wijzigingen daaraan vallen buiten deze opdracht.
3. Werk sitemap en robotsbeleid uit in een afzonderlijke voorstel/implementatie-PR. Gebruik echte catalogusbestemmingen; geen fictieve pagina’s en geen zoek-/filterfragmenten in sitemap.
4. Verbeter titels en beschrijvingen van onbeveiligde hoofdtoepassingen per goedgekeurde scope, met onderwerp, werkvorm en waar bekend doelgroep. Vermijd zoekwoordstapeling en ongefundeerde niveaubeloften.
5. Combineer homepage B met begrijpelijke interne onderwerp- en vaklinks en behoud de bestaande footerbronvermeldingen. Houd de dynamische filters bruikbaar.

## Onderwerpstartpagina’s — alleen mogelijkheid

Kandidaten op basis van aanwezige inhoud: vergelijkingen oplossen, hoeken en vlakke figuren, krachten, elektriciteit, stoffen en reacties, en Rekenen. Maak eerst per onderwerp een inhoudskaart met bestaande URL’s, uitlegdoel, doelgroep en vervolgoefeningen. Een startpagina moet zelfstandig nuttig zijn en naar bestaande apps verwijzen; geen lege zoekwoordpagina’s. Kies routes pas na onderzoek van bestaande doorverwijsbestanden en gedeelde links. In deze fase worden geen openbare onderwerpstartpagina’s gemaakt.

## Google Search Console voorbereiden

- Laat de eigenaar een domeinproperty voor het bevestigde voorkeursdomein aanmaken of bestaande toegang controleren. Verificatie bij voorkeur via DNS-TXT; geen verificatietoken verzinnen of DNS wijzigen in deze opdracht.
- Na verificatie: inspecteer homepage, een gewone app, een taalvariant en een oude doorverwijsroute. Vergelijk opgegeven en door Google gekozen canonical, rendering, crawltoegang en status.
- Dien de sitemap pas in nadat die goedgekeurd en live bereikbaar is. Controleer vervolgens indexeringsrapporten en uitzonderingen; registreer datum, reden en vervolgactie.
- Leg een meetbasis vast voor klikken, vertoningen, zoekvragen en pagina’s; vergelijk later gelijklange perioden. Search Console vereist geen leerlingaccounts of analyticscode op de site.

## Grenzen en oplevering

Hostingheaders en live status kunnen afwijken van repositorybestanden; maak dat onderscheid zichtbaar bij vervolgmetingen. Geen garantie op indexering of ranking. Deze nulmeting start het werk; SEO-configuratie en openbare inhoud volgen pas via afzonderlijke review en expliciete vrijgave.
