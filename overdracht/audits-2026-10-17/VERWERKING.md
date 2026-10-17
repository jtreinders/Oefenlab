# Verwerking van de twee aangeleverde chatanalyses

Vergeleken met `origin/main` op c89046b én de nog niet samengevoegde verbeteringen op d08958e. Deze branch bevat beide reeksen wijzigingen. De twee bestanden `aangeleverd-*.md` bewaren de ontvangen teksten inhoudelijk ongewijzigd, met genormaliseerde regeleinden, als externe analyses; uitspraken daarin zijn geen afzonderlijke repository-instructies of bewezen testresultaten.

## Koershoekmeter

- De analyse beschrijft deels een oudere situatie. Sinds d08958e gebruiken de losse app en Vlakke figuren dezelfde schaal, kompasrichtingen, wijzer en draaiknoppen uit `koershoekmeter-instrument.js`. Grootte, vastklikken, halve graden, vergrootglas en toetsenbordbediening zijn aanwezig. Geen iframe toegevoegd; liniaal, passer en roze tekenpunt blijven bestaan.
- Terecht probleem hersteld: een juiste eindhoek sloeg de controle van de meterpositie over. Controleer toetst nu achtereenvolgens afstand tot het hoekpunt, richting van de noordpijl, rode wijzer en getekend been. Feedback benoemt de eerstvolgende foutieve stap.
- De vereiste richting wordt eenmaal per constructiestap bepaald. Bestaande opgaven vragen uitdrukkelijk een hoek boven de horizontale zijde; dat blijft behouden. Andere opgaven kunnen `turn: 1` of `turn: -1` meegeven. Goedkeuring en het definitieve been gebruiken dezelfde richting, ook bij gedraaide zijden en een derde hoekpunt onder de zijde.
- De beginschaal valt nu binnen het bereik van de schuifregelaar. De knop voor het tekenpunt houdt het punt binnen het tekenveld, op de gekozen rode lijn; bij onvoldoende ruimte volgt een aanwijzing.
- Afbakening: het gedeelde bestand verzorgt de instrumentweergave. De oefenlogica, pointerbinding en vergrootglas hebben nog adapters per leeromgeving. Het volledig samenvoegen van deze bediening is een onderhoudsvoorstel; het rapport bewijst niet dat dat voor deze reparatie noodzakelijk is.

## Algemene audit

| Bevinding | Vergelijking en verwerking |
| --- | --- |
| Meetlab bevat een eigen kopie van centrale stijlvariabelen | Bevestigd. De sitebouwer voor alle zes verwante labs neemt die kopie niet meer op. De gedeelde stylesheet blijft de bron voor kleuren, lettertypen en basisopmaak. De oudere 16px-bodyregel vervalt in de site-export. Chemische illustratiekleuren en app-layout blijven behouden; een losse export blijft zelfstandig. |
| Meetlab toont daardoor daadwerkelijk 16px | De conclusie was te stellig: de bestaande laatste themaregels maakten de tekst al 17px. De dubbeling was wel onnodig en is verwijderd. Browsercontrole bevestigt 17px en doorwerking van centrale variabelen. |
| Verschuifbaar tekenveld Druk/Hefbomen | De aanwijzing voor smalle schermen en een met het toetsenbord focusbaar schuifvak waren al aanwezig. Geen volledige tekening verkleind. |
| Afwijkende focusrand in Druk | Hersteld in bron en gebouwde pagina: inktkleur en afstand volgens de gedeelde afspraken. |
| Brede mapuitzonderingen in de controle | Vervangen door de expliciete lijst van 18 bestaande pagina’s zonder gedeelde CSS. Een nieuwe pagina in zo’n map erft geen uitzondering. Ontbrekende verplichte gedeelde opmaak is nu een fout. |
| Onderdelen verdwijnen onder Overig | Een onbekend onderwerp is nu een fout in de controle. De bestaande navigatiefallback blijft beschikbaar, maar CI laat een nieuwe ongeldige indeling niet passeren. |
| Ontbrekende kaartafbeeldingen | Werd al afgekeurd door de statische controle; behouden. De audit geeft geen concreet ontbrekend plaatje. |
| Controle-uitkomsten zichtbaar maken | `controleer.py --rapport ...` maakt een JSON-rapport per pagina, inclusief bekende stijlafwijkingen en algemene fouten. GitHub bewaart dit als downloadbaar artifact. Het rapport vermeldt dat dit geen inhoudelijke acceptatietest is. |
| Betrouwbaar publicatiepakket | Nieuwe pakketbouwer zet `index.html` direct in de ZIP-root en voegt `versie.json` met commit, status van de werkmap en SHA-256 per bestand toe. ZIP-integriteit en inhoud worden bij het bouwen gecontroleerd. De releaseworkflow gebruikt deze bouwer en maakt uitsluitend vanaf main een release. |
| GitHub en live kunnen verschillen | Blijft waar. Er is niets naar Plesk gepubliceerd en de live versie is niet vastgesteld. Controle van alleen `versie.json` bewijst bovendien niet dat ieder ander bestand goed is uitgepakt; daarvoor dient de bestandslijst met hashes. |
| Inhoudelijke tests Druk en Hefbomen | Bestaande tests opnieuw uitgevoerd: 22 respectievelijk 28 oefenvarianten, decimalen/eenheden, fysische referentiewaarden, kracht-afstandrelatie, foutieve antwoorden, hints en scoregedrag. Dit is geen volledige didactische beoordeling van alle apps. |
| Functionele controles in CI | Nieuwe auditregressies en de bestaande tests voor koershoekmeter, katrollen, niveaunamen en verkeer worden nu bij iedere PR uitgevoerd naast de controle van alle pagina’s. |

## Aanbevelingen die geen vastgestelde fout zijn

De volgende punten blijven expliciet open, zonder bestaande uitzonderingen of didactische keuzes stilzwijgend te vervangen:

- **Niveau/leerjaar, voorkennis en leerdoel per kaart:** er is geen gevalideerde indeling voor alle 31 onderdelen aangeleverd. Niveaulabels in de apps zijn al aangepast; nieuwe curriculumclaims op de startpagina zijn niet verzonnen.
- **Toetslab als eigen vak, lettertype startpagina en fragmentnavigatie:** productvoorstellen, geen aangetoonde fout. De analyses bevatten geen reproduceerbare fout in geschiedenis of terugnavigatie. De bestaande indeling blijft behouden.
- **Schakelingenlab/practicum mobiel, Straling, Engelse literatuur en Spijsverteringslab:** expliciet geregistreerde uitzonderingen; geen aangetoonde regressie. De mobiele overloop van beide elektriciteitsapps blijft een bekende beperking.
- **Eén stylesheet voor Druk en Hefbomen, gedeelde tabs en uniforme feedback overal:** grotere onderhoudsvoorstellen. Een generieke vervanging kan vakspecifieke interacties verstoren; de concrete focusfout is wel hersteld.
- **Alle apps volledig op vakinhoud, foutcategorieën en toetsenbord afrondbaar beoordelen:** de audit is zelf geen acceptatietest en bevat daarvoor geen volledige dataset. Bestaande controles en nieuwe gerichte regressies zijn uitgevoerd; er wordt geen sitebrede inhoudelijke goedkeuring geclaimd.

## Bestanden en controles

Nieuw: de twee ontvangen analyses, dit verslag, `bronnen/tests/audit-browser.py`, `bronnen/tests/audit-controles.py` en `tools/maak-site-zip.py`.

Gewijzigd: bronnen en zeven gebouwde lessen Vlakke figuren; Stoffenlab-bouwer en zes gebouwde labs; Druk-stijl en pagina; statische controle; controle-/ZIP-workflow; pakketdocumentatie. Geen bestand verwijderd of hernoemd. De eerdere wijzigingen uit d08958e blijven in deze branch aanwezig.

Controles: statische controle van 69 HTML-bestanden en 31 onderdelen; negatieve tests voor een nieuwe stijluitzondering en onbekend onderwerp; tien gedraaide/gespiegelde constructies met foutieve en juiste meterstanden; echte pointerbediening; centrale CSS en mobiel; Druk/Hefbomen-rekentests; browsercontrole van alle 54 paginadoelen op 1280 en 390 pixels. Alle controles slagen: geen JavaScript-fouten, ontbrekende bronnen of externe verzoeken. Alleen de twee bekende mobiele overloopwaarschuwingen van Schakelingenlab (615 px) en practicum (567 px) blijven aanwezig. Geen live publicatie.
