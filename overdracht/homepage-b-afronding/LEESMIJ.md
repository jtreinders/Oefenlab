# Homepage B — voorstel voor de definitieve startpagina

23 oktober 2026. Branch `design/homepage-b-afronden-20261023`, vanaf main `689fd74c8fdbc2519ff2326ec8a9a7698aabad33` (inclusief PR #102 en #103). **Concept, niet gemerged of gepubliceerd. Geen groene releasevrijgave.**

## Wat verandert

`site/index.html` is in deze branch voorbereid als homepage B. `homepage.css`, `homepage.js` en `homepage-niveaus.js` staan alleen naast de startpagina; bestaande labs, gedeelde bestanden en `onderdelen.js` wijzigen niet. De ontwerpvarianten A/B en de labdemo blijven bestaan. De nieuwe startpagina gebruikt gewone HTML/CSS/JS met lokale fonts, zonder bouwstap.

### Vergelijking met de bestaande homepage

| Bestaand onderdeel | Voorbereide homepage B |
|---|---|
| Merknaam, favicon, ondertitel en voettekst uit `SITE` | Behouden, inclusief bronvermeldingen van Reflections en Boerenlab |
| Catalogus als centrale bron | Ongewijzigd; iedere actuele registratie verschijnt precies eenmaal bij Alles |
| Vakken en bestaande kleuren | Behouden; Rekenen wordt alleen in de homepage apart gegroepeerd. Geen verhuizing van bestanden |
| Onderwerpkoppen en gegroepeerde kaarten | Behouden, met de bestaande volgorde. Onbekende onderwerpen komen bij Overig; onbekende vakken krijgen een zichtbare groep |
| Beeldkaarten en 2:1-uitsnede | Alle bestaande beeldpaden behouden. Laadfouten krijgen een zichtbare tekstfallback; de app blijft bereikbaar |
| Hele kaart aanklikbaar, aparte versielinks | Behouden. Alle hoofd- en variantbestemmingen komen rechtstreeks uit de catalogus |
| Niveau, soort en Straling-label ‘met vraag’ | Zichtbaar behouden; geen wijziging aan de toegangsvraag |
| Alles en vakkeuze | Behouden; aangevuld met zoeken, niveau/type, reset, focus en geschiedenis |
| Oude fragmenten zoals `#natuurkunde` | Blijven werken, naast `#vak-natuurkunde`. Oud `#wiskunde` toont ook de vroegere rekenonderdelen, ook tijdens zoeken. Nieuwe Wiskunde-keuze en Rekenen zijn apart |
| Mobiel, licht ruitjespapier en foutmelding zonder catalogus | Behouden; ook uitleg zonder JavaScript en een springlink naar zoeken |
| Typografie | Volgens ontwerpafspraak: Bricolage Grotesque 600/800 op koppen, Atkinson Hyperlegible op tekst en bediening, lokaal geladen, basis 17px/1,5 |

De vergelijkingslinks naar ontwerp A en de labdemo staan niet op de voorgestelde productiehomepage. Die pagina's blijven bereikbaar onder hun bestaande ontwerp-URL's. Er is geen toepassing, afbeelding of lab-URL verwijderd of hernoemd.

## Niveau-indeling

Er zijn twee duidelijk benoemde groepen in één keuzelijst: brede groepen en oorspronkelijke niveaulabels. De kaarttekst en alle bestaande cataloguslabels blijven letterlijk gelijk. De indeling is expliciet vastgelegd in `homepage-niveaus.js`; er wordt niet met tekstfragmenten gegokt.

| Label | Brede groep |
|---|---|
| Voorkennis | Voorkennis |
| 1 vmbo-KGT; 2 vmbo; 2 vmbo (BB, kader, TL); 3 vmbo; 3/4 vmbo; 4 vmbo | Vmbo |
| Havo-vwo | Havo/vwo |
| 2 vmbo / 2 havo-vwo | Vmbo én Havo/vwo |
| Ontbrekend of een nieuw, nog niet ingedeeld label | Zonder ingedeeld niveau; blijft ook zichtbaar bij elke brede groep |

‘Voorkennis’ krijgt geen verzonnen leerjaar. Leerjaren worden niet uit beschrijvingen afgeleid. De exacte labels blijven apart selecteerbaar. Alleen een bewuste keuze voor een exact label sluit anders gelabelde onderdelen uit. Nieuwe labels verschijnen automatisch in die lijst en blijven in brede groepen zichtbaar totdat hun indeling is beoordeeld. De uitleg bij het veld maakt dat gedrag zichtbaar. Alles/Wis filters herstelt de volledige catalogus.

## Waterlab: aantoonbare publicatieachterstand

- Op main staat exact `site/img/waterlab.jpg`, kleine letters, 15.245 bytes, Git-blob `85083a0fff387486cfefaee0cdffd19bc94f6365`. De catalogus verwijst naar `img/waterlab.jpg`; de voorgestelde homepage neemt dit pad ongewijzigd over.
- Alleen-lezen controle: `https://jtreinders.nl/img/waterlab.jpg` geeft HTTP 404. `https://jtreinders.nl/versie.json` meldt de gepubliceerde commit `ed464013c5c2061b6c11b518e9c668fc92ebf1ec`, publicatie 23 oktober om 11:28:09 Europe/Amsterdam. Zowel het beeld als `natuurkunde/waterlab/index.html` ontbreken in dat manifest én in de Git-tree van die gepubliceerde commit. Ze bestaan wel op de actuele main. Dit is een oudere publicatiestand, geen aangetoonde fout in bestandsnaam of cataloguspad.
- `tools/maak-site-zip.py` neemt alle bestanden onder `site/` op, relatief aan de ziproot. `.github/scripts/sftp_publiceer_site.py` verzamelt eveneens alle sitebestanden en uploadt ontbrekende bestanden als nieuw. Er is geen uitsluiting voor Waterlab. De nachtworkflow publiceert alleen na geslaagde controles. Deze scripts/workflows zijn gelezen en niet gewijzigd of gestart. Er is geen compleet zipbestand uit een volledige checkout gebouwd in deze sessie.
- **Herstel na expliciet releaseakkoord:** publiceer een volledig gecontroleerd pakket van de dan goedgekeurde commit, inclusief het bestaande Waterlab-beeld en de app. Pak de inhoud rechtstreeks in `httpdocs` uit, niet in `httpdocs/site`. Controleer daarna de commit en beide Waterlab-paden in `versie.json`, HTTP 200 voor het beeld en de app, en zichtbaar laden van de originele afbeelding. Geen bestand hernoemen of vervangend beeld gebruiken. Een publicatie alleen om deze 404 te herstellen is ook een releaseactie en is hier niet uitgevoerd.

## Uitgevoerde tests en bewijs

Playwright met geïnstalleerde Microsoft Edge 155.0.4283.62, lokale HTTP-server. `results.json`: **20 van 21 controlegroepen geslaagd**, exitcode 1 door het lokaal ontbrekende originele Waterlab-beeld. Geen uitzonderingsregel die dit groen maakt.

- Alle 37 actuele catalogusregistraties eenmaal; vakken, Rekenen, alle titels, onbekende fragmenten, nulresultaten en herstel gecontroleerd. De tests rekenen met de actuele catalogus, zonder vast siteaantal als eis.
- Alle oorspronkelijke niveaulabels × types en alle brede groepen × types vergeleken met een afzonderlijke verwachte indeling. Gemengde labels, onbekende/ontbrekende labels en letterlijk behoud op kaarten gecontroleerd.
- Oude/nieuwe vaklinks, oude Wiskunde-betekenis tijdens zoeken, Enter, Tab, spatie, focus, reset en terug/vooruit met herstelde filters geslaagd.
- Alle hoofd- en variantlinks vergeleken met de catalogus; alle 40 unieke bestemmingen lokaal HTTP 200. Dit test geen inhoudelijke werking van individuele labs.
- 36 originele kaartbeelden geladen, gerenderde 2:1-verhouding gecontroleerd. Waterlab ontbreekt lokaal; de GitHub-connector kan dit binaire bestand niet uitlezen en de live site heeft het nog niet. Geforceerde afbeeldingsuitval toont een leesbare fallback met werkende applicatielink.
- Geen horizontale overloop op 375, 390, 414, 430, 640, 768, 1024, 1280 en 1920 CSS-pixels. De gecontroleerde velden, knoppen, vak- en versielinks zijn minstens 44×44 px. Screenshots op 390/1280 en de desktop-kaartgroep zijn bekeken en bijgevoegd.
- Werkelijk geladen fonts, kleurcontrast van gecontroleerde tekstcombinaties (minimaal 5,52:1), labels, één statusmelding, focusranden, onderwerpkoppen en bronvermeldingen gecontroleerd.
- Proef A en labdemo blijven werken; antwoord en feedback blijven bij werkvormwissel bewaard. Ontbrekende catalogus en uitgeschakeld JavaScript geven zichtbare uitleg.
- Geen JavaScript-fouten of externe verzoeken in de hoofdtests. De enige HTTP 404 is de lokaal ontbrekende Waterlab-afbeelding. De afzonderlijke foutproeven blokkeren doelbewust een afbeelding of catalogusscript.
- `node --check` voor de drie JS-bestanden (homepage, niveaus, browsertest): geslaagd.
- `tools/controleer.py --rapport ...`: exitcode 1, 98 ontbrekend-bestandsmeldingen in de gedeeltelijke lokale testsnapshot; geen melding voor de gewijzigde `index.html`. Alle 98 paden bestaan op de actuele GitHub-tree. Zeven gebruikte ongewijzigde bronbestanden zijn met Git-blobhash gecontroleerd. Zie `broncontrole.json`.

## Grenzen en nog te doen vóór release

Git clone kan niet aanmelden bij de private repository. De bestanden voor deze wijziging zijn van de vastgepinde main via de GitHub-connector gelezen; de tests gebruiken een gedeeltelijke snapshot met echte catalogus, bestemmings-HTML, beelden en fonts. De nieuwe Git-tree is rechtstreeks bovenop de volledige main-tree opgebouwd; de snapshot vervangt nooit de repository en bevat geen placeholders in de PR.

De algemene repositorycontrole moet nog groen op een volledige checkout. De volledige `tools/browsertest.py`, de controles in `bronnen/tests/` en andere browserengines zijn in deze sessie niet uitgevoerd. De bestaande groene CI van PR #102 bewijst niet dat deze nieuwe startpagina is goedgekeurd. Een concept-PR slaat CI volgens de bestaande workflow over; die instellingen zijn behouden. iPhone/Safari, Android en handmatige schermlezeracceptatie blijven open. Geen volledige WCAG-conformiteit of inhoudelijke labacceptatie geclaimd.

Bij aanvang stond alleen PR #97 (Rekenlab-documentatie) open; geen overlap met deze homepagebestanden. Main is vóór het maken van de wijzigingscommit opnieuw gecontroleerd en bleef `689fd74`. Er is geen andere branch bijgewerkt. Opnieuw controleren vóór merge, omdat ander werk kan doorgaan.

**Releasepoort:** eigenaar beoordeelt deze concept-PR en de screenshots; volledige checkout/CI en Waterlab-beeldtest moeten eerst groen. Mergen en publiceren vereisen afzonderlijke expliciete toestemming. Er is niets naar main geschreven, geen workflow gestart en niets gepubliceerd.
