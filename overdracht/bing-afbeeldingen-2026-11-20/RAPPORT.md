# Bing en alternatieve teksten · 20 november 2026

Bing Webmaster Tools meldt 114 gevallen voor de homepage. Chromium vindt op de huidige live homepage **119 afbeeldingen met een aanwezig, bewust leeg `alt`-attribuut**. In een reconstructie van de homepage van 15 november verschijnen **precies 114** van zulke afbeeldingen. De oorspronkelijke 114 elementen, de door Bing ontvangen HTML en de rendergegevens waren niet beschikbaar. Daardoor is een exacte één-op-éénvergelijking niet mogelijk.

## Bron en meting

- Basis van de PR is `main` op `a059302df7c062f63d527defe0f1b7da4ff2f5b9`. De 193 HTML-, 464 JS-, 22 CSS- en 466 WebP-bestanden op de basis komen volgens de hashes uit het releasemanifest overeen met de gerapporteerde release. De eerdere audit uit #465 gebruikte 125 HTML-pagina’s, 391 initiële DOM-afbeeldingen op die pagina’s samen en 113 afbeeldingen op de toenmalige live homepage. De bevinding over zeven Toetslab-vragen stond nog open op de nieuwe basis. De titelreparatie uit #523 was al aanwezig. Open PR #577 raakt ook de gegenereerde Toetslab-pagina. Beide wijzigingen moeten bij integratie uit de bronnen worden herbouwd. [Audit #465](../seo-bereikbaarheid-2026-11-13/RAPPORT.md) · [PR #523](https://github.com/jtreinders/Oefenlab/pull/523) · [PR #577](https://github.com/jtreinders/Oefenlab/pull/577)
- Live HTTPS gaf 200. `index.html`, `homepage.js`, `onderdelen.js` en `toetslab/banken/_beelden.js` waren bytegelijk aan de basis. De live `versie.json` rapporteerde `af744ca8abb733bc6cb25e8663f65fcf37c38f1a`. Een losse HTTP-opvraag met Bingbot-user-agent gaf dezelfde bron-HTML. Die aanvraag deelt alleen de user-agent en bewijst geen toegang of renderresultaat voor de echte crawler. [Homepage](https://jtreinders.nl/) · [Releasegegevens](https://jtreinders.nl/versie.json)
- Chromium met Playwright opende de homepage in twee nieuwe browsercontexten, telde alle `document.images`, wachtte ook de lazy images af met `decode()` en controleerde voor CSS URL-achtergronden de berekende stijl inclusief `::before` en `::after`. Met JavaScript uit staan er 0 `img`-elementen. Met JavaScript aan ontstaan er 119, allemaal buiten de links en knoppen. Iedere tegelafbeelding staat naast een benoemde kaartlink en begeleidende tekst. Beide momentopnamen hadden 0 berekende CSS-achtergronden met afbeelding. [Register van alle live homepage-afbeeldingen](live-homepage.csv) · [W3C over decoratieve afbeeldingen](https://www.w3.org/WAI/tutorials/images/decorative/)
- Historische reconstructie in Chromium met `index.html`, `homepage.js`, `homepage-niveaus.js` en `onderdelen.js` van commit `8d6c65d` van 15 november en lokale assets. De meting vond 114 geladen tegelafbeeldingen, allemaal met `alt=""`. De catalogi van 17 en 19 november leveren vervolgens 115–119 tegelpaden op. De historische reconstructie reproduceert het **aantal** bij een telling van lege attributen. Of Bing die regel en die versie daadwerkelijk gebruikte, is onbevestigd. [Homepagecatalogus op 15 november](https://github.com/jtreinders/Oefenlab/blob/8d6c65dfa7e56b723d334bfb0f492dc2cf572d4b/site/onderdelen.js)

## A. Inventarisatie

| Onderdeel | Aantal |
| --- | ---: |
| Door Bing gemelde gevallen, aangeleverd totaal | 114 |
| Onderzochte live homepage-afbeeldingen met / zonder JavaScript | 119 / 0 |
| Ontbrekende alt-attributen op de live homepage | 0 |
| Correct decoratieve afbeeldingen op de live homepage, klasse A | 119 |
| Onvoldoende alternatieve teksten op de live homepage | 0 |
| Laadfouten op de live homepage, klasse E | 0 |
| Onvoldoende beschrijvingen in de eigen Toetslab-audit, klasse D | 7 rasterbeeldvragen en 8 SVG-vragen |
| Onvoldoende catalogusbeschrijvingen, klassen B en D | 10 bevestigd in de eigen audit |
| Herstelde problemen | 15 vraagreferenties via 3 renderers en 10 catalogusbeschrijvingen |
| Individuele Bing-gevallen die nog tegen de export moeten worden beoordeeld, klasse F | 114 |
| Vraagreferenties met genummerde anatomie-/bloedsomloopschema’s voor handmatige beoordeling, klasse F | 9, plus interactieve herkenningstaken waarvan geen totaal is vastgesteld |

### Sitebrede audit

De initiële DOM-meting in Chromium omvatte 177 pagina’s met en zonder JavaScript. Zestien doorverwijsbestanden zijn via de HTML-bron gecontroleerd, zodat een doorgestuurde pagina niet tweemaal meetelt. Zonder JavaScript waren er drie beelden, waaronder één lege dialoogplaceholder. Met JavaScript waren er 619 beelden, waarvan 358 leeg. Dat zijn 357 decoratieve tegels verdeeld over de homepage en twee ontwerpvoorbeelden, plus de placeholder. De overige 261 beelden hebben tekst. Er waren in deze momentopnamen geen ontbrekende alt-attributen, naamloze beeldbedieningen of afbeeldingsdecodeerfouten. De vier berekende CSS-beeldachtergronden zijn vinkjes in de twee schakelingenpagina’s. De checkbox levert de status ook aan hulptechnologie.

Alle HTML onder `site/` is via de SEO-broncontrole geparseerd, inclusief redirects en ontwerpvoorbeelden. De letterlijke afbeeldingssjablonen in HTML/JS/MJS zijn aanvullend geteld. Alle 53 gevonden bronplaatsen (inclusief de 3 statische elementen) hebben een `alt`-attribuut. Twee generieke lege `img:`-sjablonen in Toetslab en Leren hebben geen actuele bankverwijzingen. Bij een nieuwe informatieve rasterfiguur is een echte beschrijving nodig.

| Klasse | Beoordeling buiten de homepage |
| --- | --- |
| A · Decoratief | Tegelherhalingen op vak-/ontwerppagina’s krijgen leeg alt. Ook het gevarensymbool naast de zichtbare optienaam in Stoffenonderzoekslab herhaalt de knoptekst niet. De beeldbibliotheek toont 213 catalogustegels en zeven draaierbeelden en heeft één verborgen, lege dialoogplaceholder vóór het kiezen van een afbeelding. |
| B · Informatief | Foto’s van stoffen, materialen en veiligheidsuitrusting gebruiken een omschrijving, vaak met aanvullende zichtbare tekst. De cataloguscontrole valideert 213 bestanden en bijbehorende beschrijvingen. De catalogusbeelden van alcohol en ijzer zijn visueel vergeleken met hun tekstalternatieven. |
| C · Functioneel | Alle 213 afbeeldingsknoppen in de afbeeldingenbibliotheek hebben een expliciete naam. In de rekenmachine staat een gewone URL-link bij de QR-code. De rekenmachinebediening bestaat uit afzonderlijk benoemde knoppen. |
| D · Educatief | Bekeken voorbeelden buiten Toetslab zijn de enzymstructuren met legenda, NaSk-practicummateriaal en het afweeroverzicht met details en bijschriften. Bij Toetslab zijn de pictogrammen, deeltjesmodellen en opwarmkrommen aangepast. Acht atoomvergelijkingen tonen nu de relevante schilbezetting in alt. Zeven daarvan blijven afgekeurd voor leerlinggericht gebruik. |
| E · Laadfout | De tegels zijn ook vóór verrichte wijzigingen geladen. Bewuste lege dialoogplaceholders zijn buiten de bestandscontrole gehouden totdat een bron wordt ingesteld. |
| F · Handmatige beoordeling | Gelijkwaardigheid bij overige herkenningstaken (inclusief anonieme catalogusmodus) en genummerde anatomie-/bloedsomloopschema’s vereist beoordeling per vraag. Canvas, inline SVG en 3D vallen buiten de HTML-img-telling. Texturebuffers die met `new Image()` worden ingeladen en buiten de DOM blijven zijn apart beoordeeld op hun rol. De initiële scan oefent niet elke toestand uit. |

## B. Wijzigingen en tests

| Bestand | Voor | Na en reden | Test |
| --- | --- | --- | --- |
| `bronnen/toetslab/src/banken/_beelden.js`, gebouwd naar `site/toetslab/banken/_beelden.js` | GHS-renderer kondigde alleen ‘gevarensymbool’ aan | Alle negen ingebouwde pictogrammen beschrijven hun zichtbare vormen. De huidige zeven vragen vragen naar de betekenis. Die blijft door de leerling af te leiden uit de vormen, zoals de vlam of de druppels uit reageerbuizen. | Chromium rendert de zeven vragen via de echte vraagrenderer, controleert naam, bestand en afwezigheid van de antwoordtekst. Alle negen ingebouwde beelden decoderen. |
| `bronnen/toetslab/src/engine.js`, gebouwd naar `site/toetslab/toetslab.html` | Deeltjesfiguren heetten ‘deeltjesmodel’. Opwarmgrafieken hadden alleen een titel | Deeltjesfiguren noemen aantallen, kleuren en ruimtelijke verdeling. Opwarmgrafieken noemen assen, °C, circa afleesbare temperaturen en het verloop, zonder faseovergangen of stofclassificatie te benoemen. De grafiek gebruikt geen numerieke tijdschaal. | Chromium controleert de equivalentie van de acht geregistreerde vraaglabels met verwachte visuele kenmerken. |
| `bronnen/toetslab/tests/acceptatie-browser.py` | Geen gerichte regressie voor deze drie renderers | Controle van bestaande vraagreferenties, alle negen GHS-pictogrammen en de acht SVG-labels. | Uitgevoerd via Chromium. |
| `site/img/catalogus/afbeeldingen.json` | Twee stofvergelijkingen hadden een algemeen label. Acht atoomvergelijkingen noemden alleen het bronlabel, dat bij drie bestanden een ander element suggereert | De alt-tekst beschrijft de inhoud van de twee beeldhelften. Bij alcohol onderscheidt hij ook de wijn van de gelabelde sprayfles met 70% isopropanol. Bij atoommodellen benoemt de tekst de getoonde modellen en schilbezetting. Bij foutieve bronlabels benoemt hij het passende element op grond van de getoonde schilbezetting of kern. De bibliotheek leest deze beschrijvingen via de bestaande renderer. | Catalogusvalidatie, browserproef van de Stoffenlab-selectie en tien gerichte Chromium-proeven in de afbeeldingenbibliotheek. |
| `controles/afbeeldingen/browser.py`, `controles/afbeeldingen/controleer.py` | Renderertest controleerde afmetingen en selectie. Het alcoholscenario verwachtte nog geen afbeelding, terwijl de catalogus sinds 18 november de vergelijking toestaat | Controleert ook de doorgegeven alt, de inhoud van de getoonde alcoholvergelijking en de aanwezigheid van inhoud in het beschrijvingsveld. | Cataloguscontrole en browser op 1280, 768 en 390 px. |
| `bronnen/tests/seo-controles.py` | Parseerde links en metadata | Controleert ook aanwezigheid van alt in statische HTML en bestaan van rechtstreeks genoemde lokale bronnen. | SEO-suite geslaagd op 193 HTML-bestanden, inclusief 137 sitemap-URL’s. |
| `site/ontwerp/tests/homepage-b.cjs` | De bestaande tegelproef gebruikte alleen titels, die sinds de taallabs kunnen samenvallen. De proef kende het label ‘In ontwikkeling’ nog niet | Identificeert de kaart via haar bestemming, test het lege alt-attribuut én dat de afbeelding buiten de bediening staat. Beoordeelt de al aanwezige kwaliteitslabels. | Chromium-tegelproef en gesimuleerde laadfout. |
| `tools/browsertest.py` | Controleerde HTTP- en JavaScript-fouten | Controleert ook ontbrekende alt-attributen, afbeeldingsdecodering, naamloze bediening met beeld. De homepage wordt ook zonder JavaScript gecontroleerd. | Diagnostische proef met lege decoratieve alt, ontbrekende alt, naamloze bediening en ongeldige bron, met en zonder JavaScript. |

## C. Voor en na

| Bevinding | Voor | Na |
| --- | ---: | ---: |
| Live homepage, bewust lege alt | 119 | 119 lokaal gemeten, homepagecode bytegelijk |
| Live homepage, ontbrekende alt | 0 | 0 lokaal gemeten |
| GHS-vragen met algemene alt | 7 | 0 in de vraagproef |
| Deeltjes- en grafiekvragen met uitsluitend een algemeen label of titel | 8 | 0 in de figuurproef |
| Inhoudelijk onvoldoende catalogusbeschrijvingen die visueel bevestigd zijn | 10 | 0 bij de tien getoetste catalogusrecords |
| Exact aan de Bing-export gekoppelde elementen | 0 | 0 zolang exports of inspectiedetails ontbreken |

## D. Eindbeoordeling

1. **Waarom 114?** De historische Chromium-reconstructie produceert precies 114 geladen afbeeldingen met lege alt. Tellen van de lege waarden in die versie is een plausibele verklaring. De huidige pagina heeft er 119. De beschikbare resultaten leggen de crawlversie en Bings behandeling van `alt=""` niet vast.
2. **Hoeveel Bing-meldingen zijn echte toegankelijkheidsproblemen?** Het aantal binnen de 114 is onbekend. Er is geen bevestigd individueel Bing-geval. De onafhankelijke actuele homepagemeting vindt geen ontbrekend attribuut of onvoldoende tekst.
3. **Wat is opgelost?** Zeven GHS-vragen en acht SVG-vragen krijgen informatie die het beeld in de toets overdraagt. De alcohol- en ijzervergelijkingen en acht atoomvergelijkingen hebben nu beeldspecifieke alt-teksten. De tests dekken de gedeelde renderers, afbeeldingbestanden, toegankelijke namen en de decoratieve tegels.
4. **Welke meldingen kunnen onterecht of verouderd zijn?** Correct lege tegelbeschrijvingen zijn mogelijke onterechte meldingen. De aantallen 114 historisch en 119 nu maken een oudere momentopname plausibel. Per melding blijft dit open.
5. **Welke handmatige controle resteert?** Laat een vakdocent en schermlezergebruiker de herkenningstaken, anatomische nummering, complexe schema’s en grafiekaflezing beoordelen. [Vakinhoudelijke review #591](https://github.com/jtreinders/Oefenlab/issues/591)

   Voer na publicatie opnieuw de Bing Live URL-test uit. Bewaar datum, gerenderde HTML en de elementlijst. Vergelijk de exacte elementen en onderscheid lege alt-waarden van ontbrekende attributen. Ook met correcte alt-waarden kan er een Bing-waarschuwing overblijven. [Live-hercontrole #592](https://github.com/jtreinders/Oefenlab/issues/592)

## Regressieresultaten

Geslaagd zijn de sitebasiscontrole, de SEO-broncontrole, de cataloguscontrole met Git-bestandscontrole, de media- en selectietests, de Toetslab-bouwvergelijking en alle tien bouwtests. De vijf Node-modeltests voor Toetslab (acceptatie, krachten, talen, vergelijkingen en vlakke figuren) zijn afzonderlijk of in een batch geslaagd. De Chromium-acceptatie van Toetslab omvatte de zeven GHS-vragen, negen ingebouwde GHS-pictogrammen, acht SVG-vraaglabels en de bestaande 96 families. De catalogusbrowsertest slaagde bij 1280, 768 en 390 px. De tien herziene catalogusbeelden en de 213 toegankelijke namen in de afbeeldingenbibliotheek zijn ook apart in Chromium gecontroleerd.

De vindbaarheidstest heeft op de huidige basis één bestaande fout. De statische homepage-links missen Hoger onderwijs uit de dynamische catalogus. Dit vraagt een aparte navigatiewijziging. [Issue #593](https://github.com/jtreinders/Oefenlab/issues/593)

De algemene Chromium-browsertest is geslaagd voor alle 175 pagina’s die de bestaande suite op 1280 en 390 px opent. De suite meldt horizontaal scrollen in de twee schakelingenpagina’s bij 390 px. De sitebasiscontrole meldt een waarschuwing over de animatie van Stereolab. De homepageproeven voor de 119 tegels, de gesimuleerde afbeeldingslaadfout en de aangepaste kaartselectie en kwaliteitslabels zijn na de testcorrecties opnieuw geslaagd. De overige homepageproeven, waaronder reflow, toetsenbordbediening en uitgeschakeld JavaScript, slaagden in de bestaande suite.

Voor de negen GHS-pictogrammen en acht SVG-figuren is de gegenereerde markup vóór en na de wijziging vergeleken zonder de tekstalternatieven. De overige markup en beelddata waren bytegelijk. De controles voor auditregels, indexering en crawlerdiagnose zijn ook geslaagd.
