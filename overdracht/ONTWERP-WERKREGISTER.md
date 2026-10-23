# Oefenlab — ontwerpwerkregister
Bijgewerkt: 23 oktober 2026. **Onderdeel K is de actuele releasekandidaatstand; G t/m J zijn historische uitvoeringen.** PR #85, #93, #102 en #105 zijn gemerged. Releasebranch `release/homepage-b-kandidaat-20261023` begint op actuele main `89ebe1cf48c52d7b82f258ecf80f25d707c6e8a1`, inclusief de latere leeromgeving, Formulelab en Scheidingslab. Alleen ontbrekende homepage-B-verbeteringen overgenomen. Geen merge of publicatie in deze ronde; een merge uit een eerdere ronde bewijst geen hostingpublicatie.

Statuscodes: **Afgesproken** = ontwerpkeuze van eigenaar; **Proef** = alleen in `site/ontwerp/`; **Open** = nog uit te werken; **Te toetsen** = code aanwezig, werking niet gevalideerd; **Later onderzoeken** = geen besluit.

## A. Website en homepage — versie B als gekozen ontwerprichting

| Onderdeel | Afspraak | Stand | Volgende actie |
|---|---|---|---|
| Richting | Homepage **B** | **Op main via #105; releasekandidaat getest** | Visuele acceptatie en expliciete vrijgave; zie K |
| Rekenen | Eigen vak naast Wiskunde | **Echte catalogusregistratie op releasebranch; getest** | Twee bestaande rekenonderdelen heringedeeld; URL’s behouden; zie K |
| Nederlands | Op termijn eigen vak wanneer aanbod bestaat | **Open** | Geen lege tegel of fictieve modules tonen |
| Afbeeldingen | Vertrouwde 2:1-kaartbeelden behouden | **Alle 37 originele beelden getest** | Waterlab laadt op volledige checkout; hosting pas na toegestane publicatie controleren |
| Lettertypen | Bricolage-koppen, Atkinson-tekst/bediening | **Op main; lokaal laden getest in Chromium** | Fysieke apparaatacceptatie open |
| Visuele identiteit | Licht ruitjespapier, bestaande vakkleuren en kaarten | **Op main; releasekandidaat getest** | Geen nieuwe vormgeving toegevoegd |
| Navigatie | Vakkeuze, Rekenen, Oefentoetsen, Presentaties | **Op main; teruglinks Rekenen aangevuld en getest** | Oude en nieuwe fragmenten behouden; zie K |
| Zoeken | Volledige actuele catalogus | **Op main; alle titels opnieuw getest** | Schermlezeracceptatie open |
| Filters | Vak, niveau, type en reset | **Op main; leerjaren aangevuld en getest** | Oorspronkelijke labels blijven; ontbrekende gegevens niet raden |
| Linkcompatibiliteit | Bestaande URL’s, fragmenten en terugnavigatie | **Opnieuw getest in Chromium** | Echte Safari/Firefox-controle open; zie K |
| Publicatie | Gerichte goedkeuring vereist | **Open besluit** | Concept-PR; geen merge/publicatie; zie K |

## B. Gedeelde ontwerpstandaard voor individuele labs

| Onderdeel | Afspraak | Stand | Volgende actie |
|---|---|---|---|
| Werkvormen | **Uitleg → Oefenen → Vrij proberen** in vaste volgorde, vrij te kiezen | **Afgesproken; proefdemo** | Per lab bestaande structuur en werkvormen analyseren |
| Werkvormkleuren | Uitleg blauw, Oefenen groen, Vrij proberen amber; kleur niet als enige signaal | **Afgesproken; proefdemo** | Integreren met `site/gedeeld/oefenlab.css` zonder dubbeling |
| Kop | Labtitel, teruglink, korte zichtbare doelzin | **Afgesproken; proefdemo** | Op mobiel maximaal circa twee regels voor doelzin |
| Hulp | Uitklapbare, duidelijk benoemde knop **Hulp** | **Afgesproken; proefdemo** | Toets touchdoel, toetsenbord en schermlezer |
| Uitleg | Duidelijke blauwe uitlegkaart, begrijpelijke voorbeelden | **Afgesproken; proefdemo** | Inhoudelijke uitwerking per lab |
| Oefening | Neutrale opdrachtkaart, instructie direct bij de opdracht | **Afgesproken; proefdemo** | Voortgang, Controleer, Hint, Opnieuw, Volgende per lab |
| Feedback | Onder invoer, goed/fout/hint visueel onderscheiden met tekst en volgende stap | **Afgesproken; proefdemo** | Controleer ook bij foutieve antwoorden en lege invoer |
| Voortgang | Geen onbedoeld verlies bij wisselen tussen werkvormen | **Afgesproken; deels proef** | Demo bewaart antwoord; echte labs per stuk testen |
| Mobiel/toegankelijk | Min. 44x44px, WCAG AA, zichtbare focus, reduced motion | **Afgesproken; te toetsen** | iPhone, desktop, toetsenbord, schermlezer |
| Inhoud | Uitleg en oefeningen voldoende diepgaand voor doelgroep; vrije simulatie behouden | **Afgesproken; open per lab** | Geen algemene inhoudelijke herschrijving zonder analyse |

## C. Uitrol per lab
- **Eerste kandidaat: NaSk Startlab.** Eerst actuele GitHub-code, bronbestanden, overdracht en ontwikkelafspraken lezen; daarna concreet voorstel met afzonderlijk scope-akkoord.
- **Referenties behouden:** Straling, Stoffenlab, Formulelab, Reactielab niet automatisch aanpassen. Reflections buiten scope; Toetslab-afbeeldingen geen prioriteit.
- Per lab: analyse → voorstel → expliciet akkoord → branch/PR → tests → expliciete vrijgave. Bestaande functionaliteit behouden.

## D. Bewust nog geen besluiten
- Naam **Oefenlab** en het gebruik van het achtervoegsel **-lab** versus oefenmodule/leerpad/simulatie: **later onderzoeken**, niets hernoemen.
- Atkinson Hyperlegible **Next**: pas testen met echte fontbestanden; niet stilzwijgend vervangen.
- Eventuele nieuwe vakken of leerroutes zonder inhoud: pas toevoegen na inhoudelijke keuze.

## E. Werkvolgorde
1. Versie B afronden: volwaardige vaknavigatie, echte afbeeldingen, echte catalogus, duidelijke visuele hiërarchie.
2. Browser- en CI-controle op iPhone/desktop; fouten corrigeren; preview beschikbaar maken.
3. Ontwerpkeuze B visueel goedkeuren; dan pas productiehomepage aanpassen via afzonderlijke gecontroleerde wijziging.
4. Labnavigatie-demo toetsen; daarna één pilotlab met expliciet akkoord.
5. Register bij iedere ontwerp-PR bijwerken: **afgesproken / proef / getest / gepubliceerd / open**.

## F. Verificatiegrens
De eerdere proefcode koppelt catalogus en kaartafbeeldingen en maakt Rekenen als apart vak zichtbaar **zonder** de productiecatalogus te wijzigen. Dat is nog geen bewezen productieklare implementatie. In dit register betekent 'proef' nooit 'getest' of 'gepubliceerd'.

## G. Laatste uitvoering — homepage B
- Vaktegels dynamisch uit `VAKKEN`, met Rekenen als zelfstandige proefcategorie; geen wijziging aan de productiecatalogus.
- Afbeeldingen van apps uit `plaatje` blijven op de kaarten; ontbrekende afbeeldingen worden in de preview verborgen.
- Actieve vaktegel herkenbaar gemaakt; filter-reset toegevoegd; niveau heet voorlopig 'Niveaulabel'.
- CSS-volgorde voor versie B gecorrigeerd zodat proefopmaak voorrang heeft.
- Compact raster voor mobiele vakkeuze toegevoegd.
- **Nog niet getest:** daadwerkelijke iPhone/desktopweergave, gebroken plaatjes, alle 36 links, CI en live publicatie. Volgende stap: deze verificatie en vervolgens gecontroleerde preview.

## H. Implementatieronde — 23 oktober 2026
- Nieuwe branch vanaf actuele `main`: `design/homepage-b-implementatie-20261023`.
- Gecontroleerd: `overdracht/ONTWIKKELAFSPRAKEN.md`; geen labwijzigingen zonder afzonderlijk scope- en releaseakkoord.
- Proefpagina B: vaklinks gebruiken nu `#vak-<id>`; hashselectie werkt bij laden en bij browser-terug/vooruit. Geen productie-URL's gewijzigd.
- **Nog nodig:** browser- en toegankelijkheidstests, afbeeldingen en alle links controleren, metadata-niveaus structureren, vergelijking met bestaande homepage, releasebesluit.
- **Releasepoort:** pas na afzonderlijke expliciete goedkeuring `site/index.html` en eventuele catalogus aanpassen; geen automatische deploy.

## I. Technische vervolgronde — 23 oktober 2026

### Bron, branch en reikwijdte
- De acht opgegeven GitHub-bestanden en `AGENTS.md` gelezen. PR #93 is al gemerged op 23 oktober 2026 om 11:08 uur (Europe/Amsterdam); de bestaande PR kan geen vervolgwijzigingen ontvangen.
- Oorspronkelijke branch `design/homepage-b-implementatie-20261023`: `f841991801a553fc29b05b456dc61a024a867952`. Actuele `main` bij begin en einde van de voorbereiding: `0ad50b34ac8a2eafbdda4de4b089f2e1c73a743c` (inclusief latere PR #95). Vervolgbranch vanaf deze main, aangeboden als opvolg-PR #102; werk van andere ontwikkelaars behouden.
- Alleen `site/ontwerp/` en dit werkregister gewijzigd. Productiehomepage, catalogus, gedeelde bestanden en individuele labs blijven buiten deze wijziging.
- Git-checkout kon niet aanmelden bij de private repository. Daarom een lokale testsnapshot samengesteld uit de GitHub-connector, met de echte catalogus en de 40 unieke HTML-bestemmingen. De 36 beschikbare kaartbeelden en 10 fontbestanden van jtreinders.nl zijn met Git-blobhashes gecontroleerd: alle 46 exact gelijk aan de bestanden op GitHub.

### Aangetoond en opgelost
- Vak-dropdown wijzigde de URL niet; deze schrijft nu hetzelfde deelbare `#vak-<id>` als de vaklinks.
- Oude fragmenten zoals `#wiskunde` werden genegeerd. Oude en nieuwe vakfragmenten worden nu herkend. Een fout gecodeerd fragment (`#%E0%A4%A`) veroorzaakte `URI malformed` en een lege pagina; onbekende of ongeldige fragmenten vallen nu veilig terug op alle vakken.
- Een vaklink liet een eerdere zoekopdracht actief en kon daardoor nul resultaten tonen. Vaklinks wissen nu zoek-, niveau- en typebeperkingen. De dropdown behoudt bewust de andere filters voor gecombineerd zoeken.
- Terug/vooruit en reset gebruiken nu geschiedenisitems met de bijbehorende filterwaarden. Reset wist alle velden en zet focus op zoeken; terug herstelt ook de eerdere zoek-, niveau- en typekeuze.
- Variantlinks ontbraken: de Engelse versies van Reflections en de losse balansmethode waren niet bereikbaar vanaf de proef. Alle geregistreerde versies staan nu als eigen links op dezelfde kaart, zonder dubbele applicatiekaarten.
- Vaklinks verplaatsten alleen het beeld, niet de toetsenbordfocus. Focus gaat nu naar de zichtbare vakkop. Kaarten hebben echte koppen en een duidelijke focusrand; de volledige kaart blijft aanklikbaar en de versieknoppen zijn afzonderlijk bereikbaar.
- De volledige resultatenlijst en de teller waren beide live-regio's. Alleen de compacte teller meldt nu veranderingen. Filters hebben expliciete labels, een zoeklandmark en uitleg over letterlijke niveaulabels. De vraagbeperking bij Straling blijft zichtbaar als 'met vraag'.
- Een mislukte afbeelding werd stil verwijderd. Nu verschijnt een leesbare 2:1-fallback en blijft de applicatielink staan. Geen beeld vervangen.
- Het proef-CSS had een effen achtergrond en gebruikte Bricolage voor vakbediening maar Atkinson voor kaarttitels. B krijgt weer licht ruitjespapier; koppen gebruiken Bricolage 600/800, overige tekst en bediening Atkinson. Vakkleuren behouden. Nieuwe B-opmaak is op de B-pagina begrensd.

### Uitgevoerde controles
Uitvoering: Playwright met de geïnstalleerde Microsoft Edge 155.0.4283.62, lokale HTTP-server, 23 oktober 2026. **17 van 18 controlegroepen geslaagd; de afbeeldingsgroep blijft rood door de ontbrekende Waterlab-afbeelding in de testsnapshot. Geen volledige groene vrijgave.**

| Controle | Resultaat |
|---|---|
| Catalogus | Alle 37 actuele registraties precies eenmaal, bij de juiste groep. 9 navigatiegroepen: 8 catalogusvakken plus Rekenen. Geen leeg Nederlands-vak. |
| Rekenen | Eigen vak naast Wiskunde | **Echte catalogusregistratie op releasebranch; getest** | Twee bestaande rekenonderdelen heringedeeld; URL’s behouden; zie K |
| Zoeken | Volledige actuele catalogus | **Op main; alle titels opnieuw getest** | Schermlezeracceptatie open |
| Filters | Vak, niveau, type en reset | **Op main; leerjaren aangevuld en getest** | Oorspronkelijke labels blijven; ontbrekende gegevens niet raden |
| Navigatie | Vakkeuze, Rekenen, Oefentoetsen, Presentaties | **Op main; teruglinks Rekenen aangevuld en getest** | Oude en nieuwe fragmenten behouden; zie K |
| Applicatielinks | Alle hoofd- en variantlinks vergeleken met de catalogus; alle 40 unieke bestemmingen geven lokaal HTTP 200. Dit controleert de bestemming, niet de volledige werking van de labs. |
| Bronpaden | Alle 80 geregistreerde padvermeldingen (inclusief herhaalde varianten) bestaan in de actuele GitHub-bestandenlijst, ook `img/waterlab.jpg`. |
| Afbeeldingen | Vertrouwde 2:1-kaartbeelden behouden | **Alle 37 originele beelden getest** | Waterlab laadt op volledige checkout; hosting pas na toegestane publicatie controleren |
| Responsief | 375, 390, 414, 430, 640, 768, 1024, 1280 en 1920 CSS-pixels: geen horizontale overloop. Screenshots op 390 en 1280 px bekeken. 640 px is een reflowcontrole, geen bediende browserzoom. |
| Bediening | Tab-route door zoeken, vak, niveau, type, reset en kaarten; Enter op vakkeuze; spatie op reset; focusherstel en 3px-focusrand gecontroleerd. De gecontroleerde velden, links en knoppen zijn minstens 44×44 px. |
| Toegankelijkheid | Toegankelijke namen en browsertoegankelijkheidsboom gecontroleerd; één atomaire statusmelding, gelabelde vakregio's en koppenstructuur. Geen volledige schermlezeracceptatietest. |
| Contrast | Gebruikte inkt- en zachte tekstkleuren op wit, papier en actieve tegelachtergrond: minimaal 5,52:1 bij de gecontroleerde combinaties. Focus gebruikt de inktkleur. |
| Typografie | Werkelijk geladen lokale fontfaces en berekende stijlen gecontroleerd: Bricolage op H1/H3, Atkinson op tekst, invoer en vakbediening. |
| Regressie | Proef A toont de volledige catalogus. Labnavigatiedemo blijft werken en bewaart antwoord en feedback bij werkvormwissel. De inhoud van `mountLab` is niet gewijzigd. |
| Fouten en privacy | Geen JavaScript-fouten en geen externe verzoeken vanuit de geteste pagina's. Eén echte lokale HTTP 404: het niet opgehaalde Waterlab-beeld; de geforceerde afbeeldingsfout is een afzonderlijke test. |
| Syntax | `node --check` geslaagd voor het proefscript en de browsertest. |
| Repositorycontrole | Lokaal op de gedeeltelijke snapshot: exitcode 1 met 98 ontbrekende-bestandsmeldingen; alle 98 bestanden staan wél op GitHub. **Op volledige checkout geslaagd in GitHub Actions:** `tools/controleer.py` en `bronnen/tests/audit-controles.py`, run 39955158987 op commit `cbc669eb70594b389a812ebdd07fa54068bad2c6`. De zware browser- en zipjobs zijn overgeslagen, zoals bedoeld voor deze PR. |

Herhaalbare test: `site/ontwerp/tests/homepage-b.cjs`; uitvoerinstructies in `site/ontwerp/tests/LEESMIJ.md`. Geen nieuwe workflow of buildstap toegevoegd. De volledige `tools/browsertest.py` is niet gedraaid op deze onvolledige snapshot; de gerichte Playwright-test dekt de gewijzigde homepage en de twee gedeelde proefpagina's.

### Open werkpunten en publicatierisico's
1. **Waterlab-beeld verifiëren vanuit een volledige checkout.** Het juiste pad en het bestand staan op GitHub, maar de connector kan dit binaire bestand niet uitlezen. `https://jtreinders.nl/img/waterlab.jpg` gaf tijdens de controle HTTP 404. Daarom geen vervangend beeld toegevoegd en de beeldtest bewust niet groen gemaakt.
2. Echte iPhone/Safari-, Android- en schermlezercontrole met docent/leerling, plus andere browserengine (Firefox/WebKit), blijven open. De Edge-schermbreedtetests zijn geen fysieke apparaattests en bewijzen geen volledige WCAG-conformiteit.
3. Niveaus blijven vrije teksten: leerlingen zien nu expliciet dat de filter het hele label vergelijkt. Een echte niveau-indeling en eventuele catalogusmigratie zijn een afzonderlijke vervolgopdracht.
4. **Publicatie blijft geblokkeerd zonder expliciet releaseakkoord.** Ook na een groene CI is dit uitsluitend een ontwerp-proef; geen wijziging van `site/index.html` of `site/onderdelen.js`, geen merge en geen publicatie.


Historisch CI-bewijs van PR #102: [Controle en zip — geslaagde lichte controle](https://github.com/jtreinders/Oefenlab/actions/runs/39955158987). Deze CI geldt voor die eerdere proefwijziging. **Statuscorrectie: PR #102 is inmiddels wel gemerged op 23 oktober om 15:13:31 (Europe/Amsterdam); zie J.**

## J. Afronding homepage B — 23 oktober 2026

- Nieuwe eigen branch `design/homepage-b-afronden-20261023` vanaf actuele main `689fd74c8fdbc2519ff2326ec8a9a7698aabad33`. PR #93 en #102 allebei gesloten en gemerged; eerdere vermelding van #102 als open gecorrigeerd. Alleen PR #97 stond nog open, zonder overlap. Main opnieuw gecontroleerd vóór de wijzigingscommit; ongewijzigd.
- Op opdracht van de eigenaar is **de voorgestelde definitieve B in `site/index.html` voorbereid op de aparte branch**. Dit is geen publicatie of merge. Nieuwe `site/homepage.css`, `site/homepage.js` en `site/homepage-niveaus.js`; geen wijziging aan labs, catalogus, gedeelde bestanden of workflows.
- Vergelijking met de oude homepage uitgevoerd: merknaam/favicon, `SITE`-teksten en bronvermeldingen, onderwerpgroepen, kaartafbeeldingen, hoofd- en variantlinks, soort/niveau, Straling-label, oude vakfragmenten en Alles behouden. Oud `#wiskunde` behoudt ook Rekenen. Nieuwe Wiskunde- en Rekenen-keuze zijn apart zonder bestanden te verplaatsen. Bricolage-koppen, Atkinson-tekst/bediening, ruitjespapier en bestaande vakkleuren behouden.
- Niveau-indeling: brede groepen Vmbo, Havo/vwo, Voorkennis en Zonder ingedeeld niveau, naast alle letterlijke cataloguslabels. Gemengde labels hebben meerdere groepen. Ontbrekende of nieuwe labels blijven zichtbaar in brede groepen. Geen verzonnen leerjaar en geen catalogusmigratie. Uitleg staat bij het veld.
- **Waterlab-404 verklaard:** live `versie.json` draait commit `ed46401` (11:28:09 Europe/Amsterdam), waarin Waterlab nog niet voorkomt. Beeld en app ontbreken in die Git-tree en dat manifest; actuele main heeft beide. Naam, hoofdletters en cataloguspad zijn correct. Zip- en SFTP-code nemen alle sitebestanden mee. Er is geen aantoonbare codefout om met een padwijziging te herstellen. Herstel van de daadwerkelijke publicatieachterstand vereist expliciet releaseakkoord en is niet uitgevoerd.
- **Browsercontrole: 20/21 groepen geslaagd in Edge 155**, enige rode groep: origineel Waterlab-beeld lokaal niet beschikbaar. Alle 37 registraties en 40 unieke bestemmingen behouden; exacte/brede filters, geschiedenis, reset, toetsenbord, focus, fonts, bronvermeldingen en negen breedtes getest. 36 beelden geladen met 2:1-uitsnede. Geen JavaScript-fouten of externe verzoeken; alleen lokale Waterlab-404. Screenshots op 390/1280 en desktopkaartgroep bekeken. Foutafhandeling zonder catalogus/JavaScript getest; proef A en labdemo werken nog.
- Syntaxcontroles geslaagd. Algemene repositorycontrole op de **gedeeltelijke snapshot**: exitcode 1 met 98 ontbrekend-bestandsmeldingen, alle paden bestaan op actuele GitHub-main; geen fout voor de nieuwe `index.html`. Git-aanmelding voor volledige checkout is niet beschikbaar. Geen volledige sitebrowsertest of nieuwe groene CI geclaimd. Concept-PR houdt de bestaande CI-beperking in stand.
- **Open vóór vrijgave:** originele Waterlab-afbeelding in volledige checkout laden en groene beeldtest; volledige repositorycontrole/CI; andere browserengine en echte iPhone/Android-/schermlezeracceptatie. Daarna expliciet besluit over merge en publicatie. Geen labs gewijzigd, geen URL hernoemd, geen workflow gestart, niets gepubliceerd.

Volledige vergelijking, niveaukeuzes, herstelstappen en verificatiegrenzen: [afrondingsverslag](homepage-b-afronding/LEESMIJ.md). Ruwe [browserresultaten](homepage-b-afronding/results.json), [broncontrole](homepage-b-afronding/broncontrole.json) en screenshots staan erbij. De eerdere groene CI van #102 is geen vrijgave van deze wijziging.


## K. Schone releasekandidaat — 23 oktober 2026

### Vergelijking en selectie

| Bron | Vastgepinde stand | Bevinding |
|---|---|---|
| Actuele main | `89ebe1cf48c52d7b82f258ecf80f25d707c6e8a1` | #105 gemerged via `0cfae86`; homepage B, CSS, lokale fonts, SITE-footer, onderwerpkaarten, zoek-/vak-/type-/brede niveaufilters, geschiedenis, reset, varianten en oude Wiskunde-compatibiliteit staan er al op |
| `design/homepage-b-afronden-20261023` | `c71f9999c182761090a0d997833ccfe9ac7eaa47` | Volledig voorouder van main; niets opnieuw overnemen |
| `design/homepage-b-productie` | `fff48dd5ee8ab28befb73bc7b09997affe650d13` | Ontbrekende gerichte code uit deze branch overgenomen; niet de oude volledige siteboom |
| `design/standaard-en-implementatieplan` | `3aad452d239979c605351573b1d19b38aea99bb4` | Documentatievoorbereiding in open concept-PR #106; gelezen als context. SEO en brede documentconsolidatie blijven in die afzonderlijke PR |

Nieuwe branch: `release/homepage-b-kandidaat-20261023`, rechtstreeks vanaf bovenstaande main, zonder merge van de oudere productiebranch. De latere wijzigingen uit #97 (Rekenlab-overdracht), #104 (leeromgevingvenster) en #107 (Formulelab) zijn behouden. Tijdens de eindcontrole kwam #109 (`89ebe1c`, leerknop Scheidingslab) erbij; de releasebranch is daarop zonder conflict bijgewerkt. Startmain was `9a657f3`; de bronvergelijking is opnieuw tegen de definitieve main uitgevoerd. Bestaande concept-PR #108 bevat een oudere, bredere implementatie; deze nieuwe concept-PR biedt uitsluitend het ontbrekende verschil. #106 en #108 zijn niet gewijzigd of gesloten; merge die overlappende implementatie niet daarnaast ongecontroleerd.

### Overgenomen en behouden

- `site/onderdelen.js`: Rekenen is werkelijk één eigen VAKKEN-registratie met een eigen onderwerp. Alleen Rekenhuis en rekenmachinehelpdesk krijgen `vak: "rekenen"`; scheikundig rekenen blijft Scheikunde. Alle overige velden, bestaande vakkleuren en alle applicatie-URL’s blijven gelijk.
- `site/homepage.js`: virtuele herindeling vervangen door catalogusindeling. SITE-naam/footer blijven leesbaar bij catalogusuitval; springlink behoudt filters en geschiedenis; ontbrekend niveau wordt eerlijk benoemd. Bestaande oude #wiskunde-links omvatten ook Rekenen, #vak-wiskunde kiest uitsluitend Wiskunde.
- `site/terug.js`: uitsluitend de twee bestaande rekenroutes krijgen #rekenen als terugbestemming; geen labbestanden aangepast.
- `site/homepage-niveaus.js` en één uitlegzin in `site/index.html`: expliciete school-/leerjaargegevens uit bestaande labels, leerjaar 1–4 als filter, gemengde combinaties en 3/4 behouden. Onbekend is niet automatisch een toegekend niveau; brede filters houden onbekende gegevens zichtbaar. Geen nieuwe inhoudelijke niveaus verzonnen.
- Tests en leeswijzer uit productiebranch overgenomen. Extra bronasserties bewijzen dat Rekenen echt geregistreerd is en geen Wiskunde/rekenen-restgroep bestaat. Screenshots nu op alle zes gevraagde breedtes.
- Afbeeldingen, fonts, bronvermeldingen, apps, Straling, Reflections, gedeelde CSS, tools en workflows zijn ongewijzigd tegenover de nieuwe main. Catalogus- en bestandsvergelijking: [catalogusregressie.json](homepage-b-releasekandidaat/catalogusregressie.json).

### Nieuwe controles en vrijgavegrens

Bewijs en herhaalinstructies: [homepage-b-releasekandidaat/LEESMIJ.md](homepage-b-releasekandidaat/LEESMIJ.md). Volledige checkout, lokale HTTP-server en systeem-Chromium; geen gedeeltelijke snapshot.

- Repositorycontrole: 84 HTML, 37 onderdelen in 9 echte catalogusvakken; geen fouten. Audit van controleregels en JS-syntax geslaagd.
- Homepage **24/24**, proef B **18/18** controlegroepen geslaagd; regressie van proef A en labdemo inbegrepen. Alle 37 oorspronkelijke beelden laden, alle 40 unieke hoofd-/variantbestemmingen bereikbaar; geen onverwachte HTTP-fouten, externe verzoeken of JS-fouten.
- Elf breedtes 320–1920px, alle vakken: geen homepage-overloop. **320, 375, 390, 430, 768 en 1280px** afzonderlijk vastgelegd en screenshots bekeken; desktopkaartgroep ook bekeken. Toetsenbord, focus, 44px-doelen, fonts, contrast, oude/nieuwe/ongeldige fragmenten, filters, terug/vooruit, reset, touch/landscape, geblokkeerde opslag en submap slagen.
- Bestaande audit-, bediening-, ruimte- en animatieherstelregressies opnieuw uitgevoerd; resultaten in bewijsmap. Geen reparaties aan individuele labs opgenomen.
- Volledige `tools/browsertest.py`: **68 pagina’s in orde**, alleen de twee bestaande 390px-overloopwaarschuwingen van Schakelingenlab (615px) en practicum (567px). #109 is tijdens de eindcontrole toegevoegd; de gewijzigde Scheidingslab-pagina is aanvullend op 390/1280px gecontroleerd. Concept-PR/CI: zie de bewijsleeswijzer en PR voor de definitieve eindstand.

Open vóór publicatie: fysieke iPhone/Safari en Android, andere browserengine, schermlezer, echte browserzoom en docent-/leerlingacceptatie zijn niet uitgevoerd. Chromium-emulatie bewijst dat niet. Geen volledige WCAG-conformiteit geclaimd. CI van concept-PR’s wordt volgens de bestaande workflow overgeslagen; eerdere groene CI is geen controle van deze releasecommit. Merge en publicatie vereisen expliciete toestemming; geen hostingcontrole of publicatie uitgevoerd.
