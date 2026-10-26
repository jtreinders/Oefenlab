# Fase 1 — nulmeting en publicatiecontrole, 24 oktober 2026

Status rapport: **Gereed voor controle**. Dit rapport bevat een historische meting; onderstaande actualisatie betreft uitsluitend de GitHub-PR-stand, geen nieuwe live meting. Advies: **fase 1 nog niet afsluiten; eerst de hoge risico’s herstellen en de vrijgavepunten beoordelen**. Deze nulmeting autoriseert geen herstel, merge, publicatie of afsluiting. Alleen dit rapport en het werkregister zijn gewijzigd.

## 1. Meetbasis en bewijssoorten

Repository: [jtreinders/Oefenlab](https://github.com/jtreinders/Oefenlab). Werkbranch: `controle/fase1-nulmeting-20261024`. Metingen op 24 oktober 2026, UTC; eerste HTTP-reeks 09:45, browserreeks gestart 09:46. Alle controles gebruiken TLS-verificatie.

| Bron | Vastgesteld |
|---|---|
| GitHub-main, vastgepinde onderzoeksbasis | `4b40b0466d582608af96e8a6038f05166190783e`, merge PR #142 |
| Lokale checkout | Exact deze commit; schone werkmap bij start; eigen branch vanaf opgehaalde `origin/main` |
| Live `https://jtreinders.nl/versie.json` | `commit: 2b2a4622c5655c951f3df214b05ad36eded1216a`, `gepubliceerd: 2026-10-23T21:39:39+00:00` |
| Publicatiemarkering `gepubliceerd` | Dezelfde `2b2a462…` |
| Siteversie in manifest/footer | Veld `siteversie` ontbreekt; footer toont geen nummer. `v0.129` volgt uit de PR-afspraak voor deze release, maar is **geen aangetroffen live waarde** |
| Catalogus main / live | 38 / 37 onderdelen; 38 / 37 unieke beelden; 41 / 40 unieke hoofd- en variantbestemmingen; 9 catalogusgroepen |
| Bestandsverschillen sinds live release | 28 gewijzigde/toegevoegde bestanden onder `site/`; geen aanwijzing dat hosting al de nieuwe release bevat |

**Bewijsniveaus:** “Aanwezig in GitHub” betekent gelezen op bovengenoemde commit. “Getest in een lokale browser” betreft de lokale HTTP-server en systeem-Chromium. “Aantoonbaar gepubliceerd” vereist live HTTP-/inhoudsbewijs. “Live functioneel getest” betekent werkelijk uitgevoerde browserbediening op jtreinders.nl; een HTTP 200 bewijst alleen bereikbaarheid. Een merge, zip of groene Action is afzonderlijk workflowbewijs.

Het live manifest bevat 901 SHA-256-vermeldingen. Die lijst is volledig vergeleken met de 901 Git-bestanden onder `site/` op **de live commit**: geen ontbrekende, extra of afwijkende vermelding. `versie.json` wordt gegenereerd en staat niet als bronbestand in `site/`; dit is geen ontbrekend repositorybestand. De HTTP-inhoud van homepage, scripts, catalogus, beelden, bestemmingen en metadata is afzonderlijk onderzocht. De volledige HTTP-hashcontrole staat bij de testresultaten.

Gelezen: `AGENTS.md`, de vier opgedragen overdrachtsdocumenten, `SEO-PLAN.md`, `seo-fase3a/LEESMIJ.md`, `straling-toegang.md`, betrokken homepage-/catalogus-/niveaubestanden, disclaimer, gedeelde terugnavigatie, SEO-bestanden, publicatieworkflows, zipmaker en SFTP-/versiemijlpaalscripts. Historische statuszinnen in overdrachten zijn geen actuele publicatiebewijzen.

## 2. GitHub-status en parallel werk

De checkout wees aanvankelijk op `0a410f0` (PR #135). Tijdens het onderzoek is #142 gemerged; daarom is vóór wijzigingen opnieuw opgehaald en de basis op `4b40b04` gezet. Geen bestaande branch gewijzigd, geen wijzigingen van andere sessies teruggedraaid. Auteurschap van sessies is niet uit branchnamen afgeleid.

| PR | GitHub-status bij controle | Betekenis voor nulmeting |
|---|---|---|
| #102, #105 | Gemerged | Technische homepagevoorbereiding/eerste productieversie; geen open implementatie meer |
| #106, #108 | Gemerged op 23 oktober, 15:38 UTC | Centrale documentatie en homepage B met zelfstandig Rekenen/niveaufilters op main én in live release |
| #113 | Gesloten, **niet gemerged** | Alternatieve releasekandidaat; geen ontbrekende release die alsnog gemerged moet worden |
| #117 | Gemerged | Extra homepagetests overgenomen |
| #98 | Gemerged | Waterlab op main en inmiddels ook aantoonbaar live |
| #120 | Gemerged | SEO-basis live; oude vermelding “nog geen sitemap/robots” is achterhaald |
| #128, #129 | Gemerged | Disclaimer en homepagefooter live, maar geen siteversie en geen gedeelde labfooter |
| #130 | Gemerged op 24 oktober, 08:04 UTC | Neutraal gemaskeerd Straling-veld, verwijdering antwoord uit LEESMIJ, disclaimeraanvulling: **nog niet live** |
| #131, #132, #133 | Gemerged | Algemene informatiepagina’s, navigatieherstel, Rekenen-/Wiskunde-info: lokaal aanwezig, live 404 |
| #135 | Gemerged | Weerlab + kaartbeeld/catalogusregistratie: lokaal aanwezig, live 404 |
| #142 | Gemerged op 24 oktober, 09:28:50 UTC | Vijf resterende vakpagina’s gecombineerd; alle zeven info-pagina’s nu op main |
| #134, #136, #137 | Nog open | Inhoud inmiddels ook via #142 aanwezig; eerst overlap/sitemapconflicten beoordelen, niet opnieuw blind mergen |
| #141 | Open concept | Links “Over dit vak” in homepage-JS/CSS; niet in onderzoeks-main of live. Afhankelijkheden in PR-tekst moeten na #142 opnieuw beoordeeld worden |

Open issues relevant voor vervolg: #99 (disclaimer/footer/privacy/Straling/siteversie), #100 (versiemijlpalen), #139 (Onderbouw-niveaulabel), #140 (Weerlab-sitemap). #138 meldt animatiebediening elders; geen herstel in deze documentatieopdracht. Huidige ontwerpstandaard en implementatieplan bevatten historische tekst dat de homepage nog niet vervangen is; de merges en hostingmeting bewijzen dat B inmiddels wél productie is. Historie behouden; actuele correctie in het werkregister.

## 3. Resultaten per onderdeel

De status beschrijft het genoemde werkpunt, niet een algehele vrijgave. Gebruikte statussen: **Gepubliceerd / Getest / Gereed voor controle / Open besluit / Geblokkeerd**.

| Werkpunt | Status | GitHub / lokale browser | Hosting / live functionaliteit |
|---|---|---|---|
| Homepage B | **Gepubliceerd** | Nieuwe homepage, aparte CSS/JS/niveaumodel; 24/24 bestaande lokale controlegroepen slagen | B zichtbaar; lichte ruitjes, vakkleuren, Bricolage-koppen en Atkinson-tekst. CSS en niveauscript gelijk aan main; HTML/JS/catalogus zijn de oudere release |
| Zelfstandig Rekenen | **Gepubliceerd** | Eigen VAKKEN-groep; Rekenhuis en Rekenmachinehelpdesk fx-82NL+ op bestaande wiskunde-URL’s | Eigen tegel; selectie toont precies deze twee onderdelen; scheikundig rekenen blijft Scheikunde |
| Zoeken, vak, niveau, type, reset | **Getest** | Alle titels, letterlijke niveaus/types, brede groepen, combinaties, geschiedenis en oude/nieuwe fragmenten in lokale regressietest | Zoekterm Waterlab, alle letterlijke niveaus/types, Rekenen, geen-resultaten en reset getest; reset focust zoeken. Geen verlies van bestaande hoofd-/variantlinks |
| Niveaugegevens inhoudelijk | **Open besluit** | 13 onderdelen zonder niveau; Weerlab heeft nieuw label Onderbouw zonder mapping (#139) | Live 13 ontbrekende niveaus; brede filters houden onbekenden bewust zichtbaar. Technisch gedrag correct, geen bewijs van inhoudelijke niveauvalidatie |
| Catalogusafbeeldingen | **Gepubliceerd** | Alle 38 decoderen; bestaande test controleert ook 2:1 en foutfallback | Alle 37 live beelden laden op alle vijf breedtes; geen defect beeld in huidige live catalogus. Nieuw Weerlab-beeld nog 404 |
| Hoofd-/variantlinks | **Getest** | Alle 41 lokale bestemmingen bereikbaar; bestaande URL’s behouden | Alle 40 bestemmingen van de **live** catalogus HTTP 200. De 41e op main, Weerlab, 404. Geen claim dat alle oefeningen in elk lab volledig zijn doorlopen |
| Waterlab | **Gepubliceerd** | Beeld, pad en betrokken bestanden aanwezig | Beeld én `natuurkunde/waterlab/index.html` 200, inhoud gelijk aan main. Uitleg, Oefenen, Vrij proberen, waterdampfase en 3D bediend; canvas aanwezig, geen JS-/netwerkfout |
| Disclaimer | **Gepubliceerd** | Nieuwere tekst uit #130 lokaal aanwezig | `disclaimer.html` 200 en homepage-link aanwezig. Live mist de nieuwste twee Straling-zinnen en heeft nog de dubbele terugnavigatie; dus niet de actuele maintekst |
| Privacy-inventarisatie | **Open besluit** | Disclaimer noemt terecht dat technische audit nog niet volledig is | Geen externe verzoeken in gerichte homepage-/Waterlab-browserreeks; dit bewijst geen afwezigheid van verwerking in alle labs/hostinglogs. Hostingcookies, bewaartermijnen en diensten niet volledig geaudit |
| Homepagefooter/contact | **Gepubliceerd** | Main voegt Over Oefenlab/Voor docenten toe | Live © 2026, Disclaimer & privacy, Contact en bronvermeldingen zichtbaar na scrollen. `mailto:info@jtreinders.nl` klopt als link; geen e-mail verzonden of bezorging getest |
| Disclaimer/contactfooter in labs | **Gereed voor controle** | Gedeeld terugscript voegt geen disclaimerfooter toe; statische inventarisatie: disclaimerlinks alleen op homepage en nieuwe informatiepagina’s | Waterlab heeft een eigen footer, maar geen disclaimerlink. Afgesproken gedeelde footer dus niet voltooid; geen nieuwe labwijzigingen gemaakt |
| Siteversienummer | **Geblokkeerd** | Lezer verwacht `siteversie`; beide manifestmakers schrijven het niet | Live veld ontbreekt en `#siteversie` is leeg; kan niet met alleen documentatie opgelost worden |
| Straling-neutraal codeveld | **Getest** | Main: `type=password`, neutrale tekst; ongeldige code houdt gebruiker op toegangspagina | Live: `type=text`, oude schoolvraag. Ongeldig antwoord wordt geweigerd; nieuw gemaskeerd veld niet gepubliceerd |
| Straling-serverafscherming | **Open besluit** | Huidige controle is JavaScript, ook na #130 | Rechtstreekse HTTP GET van animatie levert volledige HTML met 200; geen 401. Browser zonder code stuurt wel naar vraagpagina terug. De drempel is geen serverbeveiliging |
| SEO-basis | **Gepubliceerd** | Robots, sitemap, canonicals en metadata aanwezig; lokale SEO-regressie geslaagd | Robots en sitemap 200; 40 live sitemapdoelen HTTP 200; homepage canonical `https://jtreinders.nl/`. Nieuwe main-sitemap heeft 49 URL’s |
| Nieuwe SEO-informatiepagina’s | **Gereed voor controle** | Alle zeven vakpagina’s + twee algemene pagina’s op main; lokaal geopend in sitebrede test | Alle negen live 404. Huidige live footer verwijst daar nog niet naar; dus geen defecte live footerlinks naar die nieuwe pagina’s |
| www-consolidatie / appmetadata | **Open besluit** | Geen hostingwijziging in opdracht | HTTPS-www blijft zelfstandig 200; HTTP gaat naar HTTPS met behoud van www/non-www. Verdere metadata, interne vaklinks en Search Console blijven vervolg |
| Andere engine / fysieke apparaten | **Geblokkeerd** | WebKit gedownload maar start niet door ontbrekende systeembibliotheken; installatie vraagt onbeschikbaar beheerderswachtwoord | Geen WebKit-resultaat, fysieke iPhone, echte Safari, Android of schermlezertest geclaimd |

## 4. Concreet verschil GitHub ↔ hosting

Dit is een aantoonbare **releaseachterstand**, niet aangetoonde gedeeltelijke mislukking van de live release. De 28 verschillen sinds `2b2a462` betreffen onder andere Weerlab en zijn submappen/beeld, negen informatiepagina’s, disclaimer/Straling/LEESMIJ, homepagefooter, catalogus en sitemap. Geen afwijkende content gevonden in de eerste HTTP-reeks ten opzichte van het manifest van de live release.

| Bestanden/inhoud | Live | Main |
|---|---|---|
| `homepage.css`, `homepage-niveaus.js`, gedeelde CSS/fonts | Gepubliceerde release; gemeten hoofdstyles/scripts gelijk aan main | Zelfde hoofdstyles/scripts |
| `index.html`, `homepage.js`, `onderdelen.js` | Oudere footer/catalogus en label “met vraag”; 37 onderdelen | Nieuwe informatiefooter, label “met toegangscode”, Weerlab; 38 onderdelen |
| `disclaimer.html`, Straling-ingang/`vraag.js`, `LEESMIJ.txt` | Oudere inhoud uit #129 of eerder | Herstel #130 aanwezig |
| Waterlab-HTML en kaartbeeld | 200, SHA-256 gelijk aan main | Aanwezig; eerdere 404 uit SEO-overdracht is opgelost |
| `sitemap.xml` | 40 URL’s, nog zonder Waterlab | 49 URL’s door negen nieuwe informatiepagina’s; Waterlab nog steeds niet opgenomen |
| `robots.txt` | 200, gelijk aan main | Aanwezig, sitemapverwijzing klopt |
| Weerlab + negen informatiepagina’s | 404 | Aanwezig |

Ter reproduceerbare inhoudscontrole, SHA-256 van gemeten live bestanden:

```text
index.html                 c3828075b2b2b314652ba02f9479e2fd078de8a0b49ec097de9c1f3bbaca8c19
homepage.js                a07c5f82bb320bac6fd4959a980b29b04aceebb5836a80abc1ce66784f2fe05f
homepage.css               6b8a11288353a1f741685f301ea701ced97e424b1029ef8bc84c43c50e74a705
homepage-niveaus.js         6145f50fec1cf31c52214f44a258dc02dc0b42698bed470daee242bbcb09e9d4
onderdelen.js              1d191ce20379fbe56ad693cf080271192c9a43582380fb90a5891c6cdfb66409
img/waterlab.jpg           e08fcfd9d3b7b076be43d76dc2a329ae5a117d1b7d77d00bb40523603ec4b58e
natuurkunde/waterlab/index.html d1cab8e565badc6e7c6595eb9515e65b070431f7d1c4e2179e87a04b01d9f767
```

## 5. Reproduceerbare bevindingen, risico en prioriteit

P1 = vóór afsluiting oplossen of expliciet als risico besluiten; P2 = gerichte volgende herstelronde; P3 = lager vervolg. “Kritiek” is niet vastgesteld; Straling is **hoog**, de overige risico’s hieronder middel/laag. Geen herstel uitgevoerd.

| ID | Prioriteit / risico | Reproductie en betrokken URL’s | Herstelvoorstel |
|---|---|---|---|
| F1 | **P1 / hoog** | GET `https://jtreinders.nl/LEESMIJ.txt`: openbaar bestand noemt het actuele toegangantwoord. GET `https://jtreinders.nl/natuurkunde/straling/animatie.html`: volledige inhoud, 200 zonder authenticatie. Antwoord en bruikbare toegangstokens worden hier niet overgenomen | Reeds gemerged herstel #130 na afzonderlijk releaseakkoord publiceren; daarnaast eigenaar laten besluiten over Plesk-mapbeveiliging en nieuwe langere code. Daarna privévenster/HTTP controleren op 401 voor ingang, animatie en bestanden. Alleen neutrale tekst publiceren lost serverafscherming niet op |
| F2 | **P1 / middel** | GET `https://jtreinders.nl/versie.json` meldt `2b2a462`, terwijl onderzoeks-main `4b40b04` is. `/over-oefenlab.html`, `/voor-docenten.html`, `/{rekenen,wiskunde,natuurkunde,scheikunde,biologie,aardrijkskunde,engels}/info.html`, `/aardrijkskunde/weerlab/index.html`, `/img/weerlab.jpg`: 404 | Bedoelde release expliciet kiezen; na toestemming publiceren en HTTP-/hash-/browsercontrole uitvoeren. Gewone wachttijd tot nachtpublicatie is geen kapotte applicatie-URL en geen reden voor URL-wijzigingen |
| F3 | **P2 / middel** | Open homepage, scroll naar footer; geen versie. `versie.json` heeft geen `siteversie` | Beide manifestmakers dezelfde releasegebonden versie laten schrijven. Bepaal hoogste gemergede PR die werkelijk in de gepubliceerde commit zit; geen latere merge meetellen. Footer live vergelijken; alleen na akkoord workflow/script-PR |
| F4 | **P2 / middel** | Open `https://jtreinders.nl/natuurkunde/waterlab/index.html`; eigen footer zonder disclaimerlink. Gedeeld `terug.js` maakt die ook niet | Afzonderlijk voorstel voor compacte gedeelde disclaimer/contact/versiefooter met uitzonderingsinventarisatie. Referentie-/beschermde labs uitsluitend na eigen toestemming; niets sitebreed stilzwijgend injecteren |
| F5 | **P2 / middel** | Main: homepage → niveau “Zonder ingedeeld niveau”: Weerlab met label Onderbouw verschijnt als onbekend. Ook brede leerjaarfilters nemen het mee; issue #139 | Inhoudelijk besluiten wat Onderbouw betekent; expliciete mapping toevoegen na akkoord, geen leerjaren raden. Live ontbreekt Weerlab nog |
| F6 | **P2 / middel** | `https://www.jtreinders.nl/` blijft 200 op www; geen redirect naar gekozen non-www | Na hostingakkoord permanente redirect per route/query en certificaat controleren; geen applicatiepad wijzigen |
| F7 | **P2 / middel** | Bron `index.html` heeft beschrijvende title; na JS is `document.title` lokaal én live alleen “Oefenlab” | In aparte homepage-PR SEO-titel behouden, met bron- én gerenderde-titeltest |
| F8 | **P2 / middel** | Publicatiescript kan bestanden al vervangen hebben vóór fout; workflowmelding belooft toch dat de site niet veranderd is. Geen volledige release-atomiciteit of live nacontrole | Zie §6: correcte foutmelding, manifest-/HTTP-controle en herstelprocedure; workflow nu niet wijzigen |
| F9 | **P3 / laag** | `https://jtreinders.nl/sitemap.xml` mist het inmiddels bereikbare Waterlab, ook op main | Na bewezen publicatie gerichte sitemapaanvulling voorstellen. Weerlab pas na eigen bewezen publicatie (#140). Geen directe sitemappublicatie in deze opdracht |
| F10 | **P3 / laag** | Ongefilterde homepagefooter ligt live circa 17.432 px vanaf boven op 390px en 8.034 px op 1280px (vensterhoogte 900) | In B2 bepalen of disclaimer/contact eerder vindbaar moeten zijn; bestaande footer is zichtbaar en niet door CSS verborgen |
| F11 | **P2 / middel** | Privacytekst zegt zelf dat technische inventarisatie voorlopig is | Apart opslag/cookies/externe diensten/hostinglogbeleid inventariseren. Deze browsersteekproef is geen privacyvrijgave |

`https://jtreinders.nl/natuurkunde/straling/ruffle/` geeft **403**, geen 401. Dat bewijst niet dat de oude map bestanden bevat, evenmin dat de hele Straling-map beveiligd is. Geen directorybruteforce, toegangscode zoeken/raden, broncode-aanpassing of toegangsomzeiling uitgevoerd. Correcte-codepad niet live bediend; verkeerde code en directe URL zonder code wel gecontroleerd.

## 6. Publicatieworkflow: bevindingen en concrete voorstellen

Onderzocht: `.github/workflows/controle-en-zip.yml`, `publiceer-automatisch.yml`, `publiceer.yml`, relevante aanroepen van kwaliteits-/appcontroles, `tools/maak-site-zip.py`, `.github/scripts/sftp_publiceer_site.py`, `controleer_versiemijlpaal.py`. Geen workflow of script gewijzigd of gestart.

### Wat wordt gepubliceerd en wanneer?

- Push naar main start lichte controle en maakt een zip voor release-tag `laatste`. Deze zip is **geen hostingpublicatie**. Het releaselabel kan blijven bestaan terwijl de asset vervangen wordt; de oude `published_at` van de release is geen bouwtijd van de huidige zip.
- Nachtworkflow plant 21:00 en 22:00 UTC en laat alleen de run passend bij 23:00 Nederlandse tijd door. Geen actie als `GITHUB_SHA` gelijk is aan tag `gepubliceerd`, behalve bij forceren. Reusable controles en publicatie gebruiken de workflowrun-context; checkout zonder afwijkende `ref` gebruikt de commit van die run. Het script schrijft `git rev-parse HEAD`, niet “main op het latere uploadmoment”.
- Handmatige sitepublicatie eist `refs/heads/main`, bevestiging en lichte controle; zij draait niet automatisch de volledige browserreeks. Zowel handmatig als automatisch delen dezelfde publicatie-concurrencygroep.
- Nachtpublicatie [run 40026214385](https://github.com/jtreinders/Oefenlab/actions/runs/40026214385), commit `2b2a462`, heeft controles, browserjob en publicatiestappen succesvol uitgevoerd. Publicatiejoblog: 901 ongewijzigd, 0 nieuw/gewijzigd; manifest opnieuw geschreven en tag gezet. Live manifesttijd sluit daarop aan.
- Handmatige [run 40024290996](https://github.com/jtreinders/Oefenlab/actions/runs/40024290996) op dezelfde commit had een geslaagde echte sitepublicatiestap. De latere nachtelijke [run 40033623414](https://github.com/jtreinders/Oefenlab/actions/runs/40033623414) is algemeen groen maar heeft **publiceren overgeslagen**. Alleen een groene run bewijst dus zelfs geen uitgevoerde upload.
- Main-controle [run 40082114904](https://github.com/jtreinders/Oefenlab/actions/runs/40082114904) is groen op `4b40b04`; dit is Controle en zip, geen bewijs van hostingrelease.

### Volledigheid, versies en foutgedrag

1. **Volledige siteboom:** zipmaker en SFTP lopen recursief door alle bestanden in `site/`; geen afbeeldings- of submapuitsluiting. Ook ontwerpbestanden/tests en LEESMIJ worden meegenomen als ze daar staan. Nieuwe mappen worden per pad aangemaakt. De ontbrekende Weerlab-/infopagina’s zijn van ná de live commit, dus geen bewijs van een foutieve recursieve upload.
2. **Manifestgeneratie:** bron-`versie.json` wordt uitgesloten; SFTP schrijft commit, UTC-tijd, instructie en hashes **als laatste**. Zip schrijft commit, dirty-werkmapvlag, instructie en hashes. Verschillende velden zijn dus verklaarbaar door de gekozen publicatieroute.
3. **Ontbrekend siteversieveld:** geen van beide makers schrijft `siteversie`. De mijlpaalcontrole berekent/print wel een PR-versie maar voegt die niet aan het manifest toe; zij draait bovendien alleen in de handmatige workflow, niet in de nachtworkflow. Haar hoogste-PR-berekening is repositorybreed en niet beperkt tot de gepubliceerde commit; latere merges kunnen verkeerd meetellen.
4. **Oude bestanden:** worden bewust nooit verwijderd. Een oud hostingbestand buiten het manifest kan bereikbaar blijven. De manifestlijst kan dus geen volledige inventaris van hostingextra’s bewijzen. Geen SFTP-mapinventaris/Plesk-toegang beschikbaar in deze sessie.
5. **Bestandsveiligheid:** upload naar tijdelijke naam, teruglezen en SHA-256-controle vóór `posix_rename`; goede bescherming per gewijzigd bestand. Reservekopieën van overschreven bestanden worden als artifact zeven dagen bewaard.
6. **Geen releasebrede atomiciteit:** na enkele succesvolle renames kan de volgende upload falen. Action faalt dan wel duidelijk, maar hosting kan gemengd zijn en het oude manifest blijft staan. Geen automatische rollback. De melding “De site online is niet veranderd” is dan onjuist. Bij herhaalde pogingen kunnen eerdere back-ups door de dan al nieuwe remote inhoud worden overschreven.
7. **Mogelijk groen met afwijkende hosting:** ongewijzigde bestanden worden alleen op grootte plus de **oude manifesthash** beoordeeld, niet op opnieuw gelezen remote bytes. Handmatige wijziging/corruptie van dezelfde lengte kan daardoor onopgemerkt blijven. Er is geen HTTP-check na upload; verkeerde documentroot, cache of webservergedrag kan onzichtbaar blijven. Handmatige publicatie actualiseert de tag `gepubliceerd` niet; de tag is dus niet op zichzelf gezaghebbend.
8. **Releasecontrole nu:** lichte/browsercontroles testen checkout/lokale server; SFTP verifieert gewijzigde uploads. Er is geen stap die browser/HTTP van de publieke host vergelijkt met de bedoelde release. Het huidige live bewijs is door deze nulmeting verzameld, niet automatisch door de pipeline.

### Voorgestelde afzonderlijke herstel-PR, na goedkeuring

- **P1:** maak de live nacontrole verplicht: cachevrije `versie.json` met exacte bedoelde commit + siteversie, daarna HTTP-status/contenthash van HTML/CSS/JS, alle catalogusbeelden/bestemmingen en nieuwe submap-assets; praktische browsersmoketest voor filters, footer, disclaimer en Waterlab. Controleer ontbrekende URL op echte 404. Straling apart op overeengekomen authenticatiebeleid.
- **P1:** markeer pas na die nacontrole gepubliceerd, met dezelfde werkwijze voor handmatig/automatisch. Toon bij fouten expliciet dat hosting gedeeltelijk gewijzigd kan zijn; log resterende verschillen en instructie voor herstel. Kies na hostingonderzoek een volledige releasewissel of gecontroleerde rollback; geen veronderstelling dat Plesk dit zonder onderzoek ondersteunt.
- **P2:** één releasegebonden manifestschema voor zip en SFTP, met commit, siteversie, bouw/publicatietijd en hashes; versie afleiden uit PR’s die onderdeel zijn van deze commit. Controleer werkelijk opnieuw gelezen inhoud periodiek en bij twijfel, ook als lengte gelijk is.
- **P2:** bewaar een onveranderlijk gecontroleerd artifact per commit en publiceer precies dat artifact. Leg vervanging van `laatste`-assets vast en voorkom dat een oudere vertraagde run een nieuwere kandidaat overschrijft. Pin en controleer SHA in iedere job expliciet.
- **P2:** inventariseer hostingextra’s alleen-lezen tegen manifest; eigenaar laat per pad bepalen wat weg mag. Nooit automatisch wissen op basis van alleen GitHub. Bewaar back-ups per release/poging en test herstelbaarheid.
- **P2:** neem de bestaande uitgebreide homepagetest en gerenderde metadata op in de releasecontrole; gebruik één duidelijke samenvatting “getest / gepubliceerd / publiek geverifieerd”. Geen nieuwe Actions-minuten of workflowaanpassingen uitgevoerd voor deze nulmeting.

## 7. Mobiel, toegankelijkheid en testdekking

Systeem-Chromium **154.0.8037.57**, Playwright via aanwezige Python/Node-driver; lokale server `http://127.0.0.1:8766/`. Browserstart en netwerk vereisten uitvoering buiten de socketsandbox. Tijdelijke launchers kozen uitsluitend de aanwezige browser; repositorytests en productiecode zijn niet aangepast.

| Breedte × hoogte | Lokaal scrollWidth | Live scrollWidth | Lokale / live beelden gedecodeerd |
|---|---:|---:|---:|
| 375 × 900 | 375 | 375 | 38/38 · 37/37 |
| 390 × 900 | 390 | 390 | 38/38 · 37/37 |
| 768 × 900 | 768 | 768 | 38/38 · 37/37 |
| 1280 × 900 | 1280 | 1280 | 38/38 · 37/37 |
| 1920 × 900 | 1920 | 1920 | 38/38 · 37/37 |

Geen horizontale homepage-overloop; lokale bestaande regressie controleert daarnaast 320–1920px, alle vakken/filters, touch, landscape, opslagblokkade en submappaden. Screenshots van live 390 en 1280 visueel bekeken: lichte ruitjesachtergrond, eigen vaktegels, bruikbare filtervelden, geen zichtbare clipping. Dit is geen volledige visuele WCAG-audit.

Toetsenbord lokaal én live: springlink met Enter focust `q`; Tab gaat naar vakselectie; vaktegel met Enter selecteert Biologie; reset focust zoeken. Zoekveld heeft gemeten **3px** zichtbare focusrand. Lokale regressie controleert overige focusroutes, labels/statusmelding, contrast en geschiedenis. Een eerste aanvullende test nam ten onrechte aan dat Tab na een reeds gebruikte pagina altijd op de eerste link begon; die meetopstelling is vervangen door expliciete startfocus. De hercontrole slaagt; geen productfout afgeleid uit die testfout.

| Controle | Resultaat en begrenzing |
|---|---|
| `python3 tools/controleer.py --rapport /tmp/fase1-controle.json` | Geslaagd: 96 HTML, 38 onderdelen, 9 groepen |
| `python3 bronnen/tests/audit-controles.py` | Geslaagd |
| `python3 bronnen/tests/seo-controles.py` | Geslaagd: 49 lokale sitemap-URL’s, robots, canonicals, noindex, interne links/redirects en negatieve regressies |
| `site/ontwerp/tests/homepage-b.cjs` tegen lokale site | **24/24 controlegroepen geslaagd**, alle 38 beelden en 41 hoofd-/variantbestemmingen |
| Dezelfde test tegen live met main als verwachting | **11/24 geslaagd, 13/24 niet geslaagd**. Onder andere Weerlab ontbreekt; vervolgfouten door achtergebleven filterstaat zijn geen 13 onafhankelijke sitefouten. Deze test bewijst juist releaseverschil; geen groene live/main-gelijkheid geclaimd |
| Aanvullende lokale/live browserreeks | Alle vijf breedtes, live catalogus als verwachting, letterlijke filters/reset, Rekenen, Waterlab, footer, verkeerde Straling-code en directe URL getest; geen JS-fouten, ontbrekende geladen assets of externe verzoeken in deze reeks |
| HTTP-eerste reeks | 109 verzoeken inclusief domeinvarianten; alle 40 live-catalogusbestemmingen en 37 beelden 200. Main-only Weerlab/beeld + negen informatiepagina’s 404; ruffle-map 403 |
| Live sitemap en indexeringssignalen | 40/40 doelen HTTP 200, zonder HTML-noindex of X-Robots-Tag. Alle drie ontwerpproeven live noindex,follow; Straling-ingang noindex. Geen claim over Google-indexering |
| Volledige sitebrowsertest | **80 pagina’s in orde** op 1280/390px; geen JS-fouten, externe verzoeken of ontbrekende bestanden. Twee bekende overloopwaarschuwingen: Schakelingenlab 615px en practicum 567px bij 390px; geen homepagefout |
| Volledige HTTP-manifestcontrole | **901/901 bestanden HTTP 200 en SHA-256 gelijk aan live manifest**; 47.647.471 bytes gecontroleerd, afgerond 09:50:15 UTC. Reeds gemeten bestanden uit eerste reeks hergebruikt. Geen afwijking gevonden binnen de beschreven release; hostingextra’s buiten manifest blijven onbekend |

WebKit 26.5/build 2336 kon na downloaden niet starten: ontbrekende GTK4, Graphene, HarfBuzz-ICU, Manette, Hyphen en GLES-bibliotheken. `playwright install-deps webkit` vereist een beheerderswachtwoord dat niet beschikbaar is. **Fysieke iPhone en echte Safari niet getest**; ook Android, schermlezer, menselijke docent-/leerlingacceptatie, volledige privacy-/opslagaudit en Google Search Console niet getest. Historische WebKit-CI voor Rekenlab is geen homepage-/iPhone-test van deze ronde. Niet elke oefening/variant inhoudelijk live doorlopen; wel alle catalogusbestemmingen via HTTP gecontroleerd.

Herhalen zonder productie te wijzigen:

```bash
python3 tools/controleer.py
python3 bronnen/tests/audit-controles.py
python3 bronnen/tests/seo-controles.py
python3 -m http.server 8766 --bind 127.0.0.1 --directory site
# In tweede terminal met beschikbare Playwright-module:
BASE_URL=http://127.0.0.1:8766 BROWSER_EXECUTABLE=/usr/bin/chromium node site/ontwerp/tests/homepage-b.cjs
python3 tools/browsertest.py
curl -fsS https://jtreinders.nl/versie.json
curl -I https://jtreinders.nl/natuurkunde/waterlab/index.html
curl -I https://jtreinders.nl/natuurkunde/straling/animatie.html
```

Eindcontrole: live manifest blijft `2b2a462`; homepagebron bevat de beschrijvende SEO-titel, canonical en description, maar het script verkort de titel. GitHub-main blijft `4b40b04`; open PR’s blijven #134/#136/#137/#141. Statische SEO-inventarisatie op main: 14 canonicals en 36 HTML-bestanden zonder metabeschrijving, inclusief redirects/proeven/beschermde pagina’s; dit zijn niet 36 openbare labs die automatisch aangepast moeten worden. Verdere metadata per goedgekeurde scope beoordelen.

Browser-/HTTP-uitvoer en screenshots staan tijdens deze sessie onder `/tmp/fase1-*`; ze zijn vluchtig en geen blijvend repositoryartifact. De belangrijkste meetwaarden, hashes, URL’s en fouten zijn daarom in dit rapport opgenomen. Er worden geen toegangcodes of tokens als bewijsbestand meegecommit.

## 8. Afsluitadvies en overdracht fase 2 — homepage B2

**Niet afsluiten.** De nulmeting is gereed voor beoordeling; hoge Straling-risico’s, actuele release/publicatiecontrole, siteversie en open acceptatiepunten zijn niet afgehandeld. De eigenaar moet expliciet besluiten over herstel-/hostingscope en over de acceptatie van geblokkeerde apparaatcontroles. Een documentatie-PR sluiten of mergen is op zichzelf geen afsluiting van fase 1.

Voor een afzonderlijke herstelopdracht: begin met F1/F2 en de noodzakelijke publicatienacontrole, vervolgens siteversie, gedeelde footer en privacy-inventarisatie. Behoud alle bestaande applicatie-URL’s, Straling/Reflections en referentielabs. Een inhoudelijk niveauvoorstel en metadataherstel blijven afzonderlijke, afgebakende wijzigingen.

**B2 begint bij de bestaande gepubliceerde B**, niet bij een nieuwe bouw van de oude proef. Neem de opnieuw gecontroleerde actuele main als basis; let op #141 in `homepage.js`/`homepage.css` en de dubbele SEO-PR’s #134/#136/#137 na #142. Bewaar echte Rekenen-registratie, onderwerpsecties, variantlinks, oude fragmenten/terugnavigatie, lokale fonts en beeldenfallback. Neem 375/390/768/1280/1920, toetsenbord/focus en werkelijke Safari/iPhone-acceptatie op als expliciete testpunten. Onderzoek footer-vindbaarheid, begrijpelijkheid van brede niveaus en “Onderbouw” inhoudelijk; verander geen branding of niveau-indeling op eigen gezag.

Wacht na deze oplevering op expliciete goedkeuring voordat fase 1 wordt afgesloten of herstelwerk wordt uitgevoerd.


## Actualisatie PR-overzicht — 24 oktober 2026

Het oorspronkelijke rapport is een momentopname van commit `4b40b04` en de live release `2b2a462`; latere merges maken deze historische meting niet ongeldig, maar zij is **geen bewijs van de actuele live situatie**. Bij de opvolgcontrole is GitHub `main` verder gegaan (laatst waargenomen `ac447d08f4a4f6d57cb35c27328d04a3c5633cdb`). PR #142 en #153 zijn gemerged. PR #134, #136 en #137 zijn gesloten zonder merge omdat de vijf vakinformatiepagina's en hun sitemapvermeldingen al op `main` staan. PR #141 is een afzonderlijke nog niet geteste homepagewijziging. Controleer voor een releasebesluit opnieuw de actuele live `versie.json` en het actuele `main`.
