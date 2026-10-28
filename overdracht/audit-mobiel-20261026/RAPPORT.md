# Audit mobiele bruikbaarheid en toegankelijkheid

Onderzoek: 26–27 oktober 2026. Repository: `jtreinders/Oefenlab`.
Basis: actuele `main`, **`b13870e8aaf70ce49d56935455955116973d41ac`**, op 27 oktober opnieuw opgehaald en gecontroleerd. Dit rapport wijzigt uitsluitend documentatie en auditbewijs. Geen applicatiebestanden, bouwbronnen, gedeelde code of workflows gewijzigd. Geen merge of publicatie uitgevoerd.

## Conclusie en afbakening

De homepage, de vakroutes en de onderzochte moderne labs passen in hun gemeten beginstand op 320, 390, 768 en 1280 CSS-pixels. De gemeten uitzondering is Schakelingenlab: 674 px documentbreedte op zowel 320 als 390 px. Die mobiele beperking is al gedocumenteerd, maar verklaart niet de afzonderlijke toegankelijkheidsproblemen met toetsenbordbediening, contrast en labels.

De belangrijkste nieuwe werkpunten zijn de toetsenbordbediening van de gereedschapskist, de focusafbakening van de Boerenlab-hulpdialoog en de bereikbaarheid van de scrollbare Meetlab-tabel. Daarnaast zijn afwijkende toegankelijke namen en kleinere bedieningsdoelen gevonden. Deze audit is een gerichte steekproef met WCAG 2.2 AA als richtlijn, **geen volledige WCAG-conformiteitsverklaring** en geen opdracht om de bevindingen te implementeren.

Prioriteiten: **P0** = sitebreed onbruikbaar/acute blokkade; **P1** = kernhandeling voor een gebruikersgroep geblokkeerd; **P2** = relevante belemmering met beperkter bereik of alternatief; **P3** = verbetering met lage directe impact. Geen P0 gevonden.

## Bronnen en methode

Gelezen: `AGENTS.md`, `overdracht/ONTWERPSTANDAARD.md`, `ONTWIKKELAFSPRAKEN.md`, `CONTROLES.md`, de homepage-B2-status en stap-9-acceptatie, plus overdrachten van NaSk Startlab, Geodriehoek, Vergelijkingen, Toetslab, Buffers, Schakelingenlab en Weerlab. Actuele code en browsergedrag zijn gebruikt om historische overdrachten te toetsen. De ontwerpstandaard vraagt onder meer 44×44 px doelen, 3 px zichtbare focus, 17 px basistekst, leesbare feedback en behoud van bestaande functies. Een afwijking van de projectstandaard is niet automatisch een WCAG-fout.

Lokaal getest via HTTP, niet via `file://` of de productiehosting. Playwright/Python met **Chromium 154.0.8037.57**, Nederlandse locale; **axe-core 4.14.0** met WCAG A/AA-regels inclusief WCAG 2.2. Mobiele breedtes 320 en 390, tablet 768 en desktop 1280; hoogte 844 px. De hoofdmatrix gebruikt touch/mobile-emulatie onder 768 px. De aanvullende toetsenbordmetingen gebruiken een gewone Chromium-context op 390 px. Dit emuleert geen iOS-besturingssysteem.

- [Hoofdmetingen](metingen.json): 22 routes × vier breedtes = **88 pagina-openingen**; op 390 px ook axe, kleine doelen en DOM-diagnostiek. Alle initiële responses HTTP 200, geen `pageerror` in deze matrix.
- [Vakinformatie](vakinfo.json): zeven `info.html`-pagina’s × vier breedtes = **28 metingen**, op 390 px ook axe.
- [Werkvormen en leerhulpmodal](toestanden.json): 40 werkvormmetingen van zeven verschillende labs op 320 en 390 px, plus drie modalmetingen; geen documentoverloop in de 40 werkvormmetingen. Zie het JSON voor daadwerkelijk aanwezige knoppen en aantallen.
- [Gerichte reproducties](gericht.json), [focusmeting](focus.json), [geopende werkvormen](interacties.json) en [Boerenlab-hulp](modals.json) onderbouwen de bevindingen. `modals.json` bevat ook axe best-practice-signalen; die zijn niet als extra WCAG-AA-fouten geteld.
- Screenshots zijn viewportbeelden op de genoemde breedte, geen volledige apparaatopnamen. Niet-zichtbare semantiek wordt door de DOM-/axe-uitvoer onderbouwd.

### Dekking

| Onderdeel | Gecontroleerde routes / situaties |
|---|---|
| Homepage | `index.html`; niveauhulp met Enter; vakselectie, juiste hash en resultaatfocus; reset; eerste Tab en zichtbare springlinkfocus |
| Vakcatalogus | `wiskunde/`, `natuurkunde/`, `scheikunde/`, `biologie/`, `aardrijkskunde/`, `engels/` via hun `index.html`-doorverwijzingen naar de homepage met vakselectie |
| Vakinformatie | `rekenen/info.html` en de zes vakken hierboven met `/info.html` |
| Rekenen/wiskunde | `rekenen/start/index.html`, `wiskunde/rekenhuis/index.html`, `wiskunde/vergelijkingen/index.html`, `wiskunde/geodriehoek.html` |
| Natuurkunde | `natuurkunde/nask-startlab/index.html`, `natuurkunde/druk.html`, `natuurkunde/schakelingenlab/schakelingenlab.html` |
| Scheikunde | `scheikunde/meetlab.html`, `scheikunde/formulelab.html`, `scheikunde/buffers/index.html`; extra Uitleg, Vrij proberen en berekening |
| Overige vakken | `biologie/ecosysteemlab.html`, `aardrijkskunde/weerlab/index.html`, `engels/engelse-literatuur.html`; Boerenlab Sahel Begin → Hoe werkt het? |
| Centrale oefen-/leerhulp | `toetslab/index.html`, `leren/index.html`; leerhulp met `?lab=stoffenlab`, één leerdoel en Begeleid inoefenen → Open de uitleg |

Straling maakt geen deel uit van de gerichte mobiele steekproef; de bestaande algemene browserrunner bevat wel zijn eigen Straling-test-URL. Er is geen toegangsvraag of applicatiecode aangepast. Referentielabs Formulelab en Buffers zijn uitsluitend gelezen en getest; er is geen toestemming tot herontwerp afgeleid uit de audit. De steekproef doorloopt niet alle vragen, generatorvarianten, 3D-scènes of voortgangssituaties.

## Bevindingen

| ID | Prioriteit | Probleem |
|---|---|---|
| A01 | P2 | Homepage: zichtbare tekst en toegankelijke naam verschillen |
| A02 | P1 | Schakelingenlab: onderdelen niet met toetsenbord toevoegen |
| A03 | P2 | Schakelingenlab: bekende mobiele overloop en overlap |
| A04 | P2 | Schakelingenlab: beperkende zoomconfiguratie |
| A05 | P2 | Schakelingenlab: regelaars zonder naam |
| A06 | P2 | Schakelingenlab: tekstcontrast 4,12:1 |
| A07 | P1 | Meetlab: scrollbare uitleg niet via Tab bereikbaar |
| A08 | P2 | Boerenlab: naamloze hulpdialoog |
| A09 | P1 | Boerenlab: focus buiten/binnen verborgen modal |
| A10 | P2 | Gedeelde terugknop kleiner dan projectstandaard |
| A11 | P3 | Ecosysteemlab: ongeldige ARIA-status op body |
| A12 | P2 | Weerlab: knopnaam bevat de zichtbare tekst niet |

### A01 — P2 — Zichtbare linktekst ontbreekt in de toegankelijke naam

**Reproductie:** open `/index.html` op 390 px. Inspecteer de vaktegels Alles/Rekenen en de links Over dit vak. Bijvoorbeeld zichtbaar **Rekenen**, maar `aria-label="Open Reken & Bouw"`; zichtbaar **Over dit vak**, maar `aria-label="Meer informatie over Wiskunde"`. Ook Alles is vervangen door “Toon alle vakken”. De homepage levert negen axe-meldingen `label-content-name-mismatch`; de vakselecties tonen dezelfde gedeelde fout waar de links aanwezig zijn. Een leerling die een zichtbare tekst via spraakbediening benoemt, krijgt een andere naam aangeboden.

**Bestanden:** `site/homepage.js` (vaknavigatie en `subject-info-link`). **Richtlijn:** WCAG 2.5.3 Label in Name. **Bewijs:** [metingen.json](metingen.json), [screenshot vaktegels](homepage-naam-focus.png). De screenshot toont de zichtbare tekst; het JSON bevat de afwijkende naam.

**Acceptatie:** elke toegankelijke naam bevat de volledige zichtbare tekst in dezelfde volgorde, bijvoorbeeld “Rekenen – open Reken & Bouw” en “Over dit vak: Wiskunde”. Controleer Alles, alle vakken, alle informatielinks en reset-/filterstanden opnieuw. Bestaande doelen, aria-current, focusverplaatsing en links blijven werken.

### A02 — P1 — Schakelingen bouwen is niet volledig met toetsenbord mogelijk

**Reproductie:** open `/natuurkunde/schakelingenlab/schakelingenlab.html`; probeer met Tab een Draad of Batterij te kiezen en toe te voegen. `#toolbox .tool` bestaat uit `div`-elementen zonder rol, zonder tabstop (`tabIndex=-1`) en met uitsluitend een `pointerdown`-handler voor het toevoegen. Daardoor is de kernhandeling toevoegen via deze kist niet via Tab/Enter beschikbaar. Een temperatuurregelaar reageert wel op ArrowRight (20 → 21); dat bewijst geen toetsenbordtoegang tot bouwen.

**Bestanden:** `bronnen/schakelingenlab/d_ui.js`, gegenereerd `site/natuurkunde/schakelingenlab/schakelingenlab.html`; gedeeld gebruik in practicum moet bij een voorstel onderzocht worden. **Richtlijn:** WCAG 2.1.1, 4.1.2; ook 2.5.7 bij uitsluitend slepen. **Bewijs:** [gericht.json](gericht.json), [werkblad op 390 px](natuurkunde_schakelingenlab_schakelingenlab-390.png). Axe meldt ook `scrollable-region-focusable` voor de kist.

**Acceptatie:** elk onderdeel heeft een benoemde semantische bediening, zichtbare focus en een toetsenbordroute om toe te voegen, te positioneren, te verbinden en te verwijderen. Bied ook een alternatief voor slepen met één aanwijzer. Laat een batterij-lamp-schakeling volledig zonder muis/touch bouwen en bedienen; behoud bestaande sleepbediening, simulatie, opslag en practicumopdrachten.

### A03 — P2 — Bekende mobiele Schakelingenlab-beperking raakt ook bediening en oriëntatie

**Reproductie:** dezelfde URL op 320 of 390 px; `document.documentElement.scrollWidth` is **674**. Onderbalkknoppen Meettabel, Opslaan en Openen staan rechts buiten het scherm; het rechterpaneel bedekt een groot deel van het centrale werkvlak. Op 390 px begint Meettabel rond de rechterrand; de rechtergrens van Opslaan ligt op 508 px en Openen op 594 px.

**Aanvullend:** de bestaande algemene browserrunner bevestigt ook de bekende overloop van `natuurkunde/schakelingenlab/practicum.html`: 625 px op 390 px. Dat practicum is niet met dezelfde bedieningsstappen onderzocht.

**Bestanden:** `bronnen/schakelingenlab/a_head.html`, `d_ui.js` en gegenereerde labpagina; voor het practicum ook `bronnen/schakelingenlab/p_body.html`; `site/gedeeld/animatie-bediening.js` alleen betrekken als de gezamenlijke plaatsing afzonderlijk is goedgekeurd. **Bewijs:** [320 px](natuurkunde_schakelingenlab_schakelingenlab-320.png), [390 px](natuurkunde_schakelingenlab_schakelingenlab-390.png), [geometrie](metingen.json).

**Status/richtlijn:** expliciet bekende uitzondering in AGENTS.md; geen stilzwijgende herstelopdracht. Een tweedimensionaal schakelingenwerkblad kan onder de uitzondering van WCAG 1.4.10 vallen; dat verklaart niet automatisch afgekapte tekstuele bediening of overlappende panelen. Geen ongeclausuleerde WCAG-afkeur van het canvas zelf.

**Acceptatie voor een apart mobiel voorstel:** tekstuele navigatie en alle acties bereikbaar op 320/390 px zonder documentbrede zijwaartse verplaatsing; panelen inklapbaar/omschakelbaar zonder verlies van instellingen. Het benodigde tweedimensionale werkvlak mag apart pannen/zoomen. Terugnavigatie en animatiebediening blijven zichtbaar en bedienbaar, ook in landschap.

### A04 — P2 — Schakelingenlab vraagt om mobiele zoom uit te schakelen

**Reproductie:** bekijk de viewportmeta op dezelfde URL: `width=device-width, initial-scale=1, user-scalable=no`. Axe rapporteert `meta-viewport`.

**Bestanden:** `bronnen/schakelingenlab/a_head.html` en gegenereerde labpagina. **Richtlijn:** risico voor WCAG 1.4.4 (Resize Text). **Bewijs:** [metingen.json](metingen.json). Dit is bewezen configuratie, **geen bewezen blokkade van pinchzoom op een echte iPhone**; sommige Safari-versies negeren deze beperking.

**Acceptatie:** viewportconfiguratie beperkt vergroting niet. Controleer 200% tekstvergroting/zoom en daadwerkelijke pinchzoom op iPhone Safari en Android Chrome. Bestaande canvasgebaren blijven bruikbaar; beperk eventuele gesture-interceptie tot het werkvlak.

### A05 — P2 — Twee omgevingsregelaars zonder programmatische naam

**Reproductie:** dezelfde URL, paneel Omgeving: `#tEnv` (temperatuur) en `#lEnv` (licht). De zichtbare tekst is niet via een `label` of ARIA gekoppeld. Axe vindt twee `label`-overtredingen. De regelaars zijn wel met pijltjes veranderbaar.

**Bestanden:** `bronnen/schakelingenlab/a_head.html`, gegenereerde labpagina; controleer bij uitvoering ook de vergelijkbare practicumtemplate `p_body.html`. **Richtlijn:** WCAG 1.3.1 / 4.1.2. **Bewijs:** [metingen.json](metingen.json).

**Acceptatie:** unieke naam, actuele waarde en bruikbare eenheid voor beide regelaars; temperatuur en licht afzonderlijk met schermlezer en toetsenbord kunnen instellen. Geen wijziging van de simulatierekenregels.

### A06 — P2 — Onvoldoende tekstcontrast in Schakelingenlab

**Reproductie:** dezelfde URL: labels zoals Bronnen en Weerstanden en lampjes (`.tgroup`). Gemeten tekst **#6a7f96** op **#ffffff**, **4,12:1** bij 12 px normaal; vereist is 4,5:1. Axe vindt elf contrastnodes; de precieze nodes en kleuren staan in de ruwe meting.

**Bestanden:** `bronnen/schakelingenlab/a_head.html` en gegenereerde labpagina. **Richtlijn:** WCAG 1.4.3. **Bewijs:** [screenshot](natuurkunde_schakelingenlab_schakelingenlab-390.png), [contrastnodes](metingen.json).

**Acceptatie:** alle betreffende gewone teksten ten minste 4,5:1 op hun werkelijke achtergrond; ook hover, actieve en omgevingsstanden controleren. Niet oplossen door labels weg te laten of alleen op kleur te vertrouwen.

### A07 — P1 — Meetlab-uitlegtabel is scrollbaar maar niet met Tab bereikbaar

**Reproductie:** `/scheikunde/meetlab.html` → Uitleg. Eerste tabel in `#view > .tablewrap`: zichtbaar kader **334×240 px**, inhoud **381×454 px** bij 390 px viewport. Rechterkolom en onderste rijen vragen horizontaal/verticaal scrollen. Het kader heeft `tabIndex=-1`, geen focusbare inhoud; een ronde van 45 Tabs bereikt het niet. Axe meldt `scrollable-region-focusable`. De pagina zelf loopt niet horizontaal over: de beperking zit binnen het tabelkader.

**Bestanden:** `site/scheikunde/meetlab.html`, onder meer `grootTabel()` / `.tablewrap`. **Richtlijn:** WCAG 2.1.1; een lokaal scrollbare tweedimensionale tabel is op zichzelf geen fout onder 1.4.10. **Bewijs:** [tabel](meetlab-tabel.png), [afmetingen](gericht.json), [Tab-volgorde](focus.json), [axe in Uitleg](interacties.json).

**Acceptatie:** alle tabelcellen zijn met alleen toetsenbord leesbaar, via een benoemd focusbaar scrollkader met zichtbare focus of een evenwaardig alternatief. Pijltjes/PageDown kunnen de verborgen rijen/kolommen bereiken. Behoud formules, kolomkoppen, gegevens en uitlegstappen; test op 320/390 px en bij vergroting. Een caption of toegankelijke kadernaam maakt de tabeloriëntatie duidelijk.

### A08 — P2 — Boerenlab-hulpdialoog heeft geen toegankelijke naam

**Reproductie:** `/aardrijkskunde/boerenlab-sahel.html` → Begin → Hoe werkt het? `#blad` heeft `role="dialog" aria-modal="true"`, maar geen toegankelijke naam. De zichtbare H1 is niet via `aria-labelledby` verbonden. Axe meldt `aria-dialog-name`.

**Bestanden:** `bronnen/boerenlab/shell.html`, `ui.js` (`open()` / `uitlegScherm()`), gegenereerd `site/aardrijkskunde/boerenlab-sahel.html`. Groningen heeft vergelijkbare bronnen, maar is niet met deze modalstappen getest. **Richtlijn:** WCAG 4.1.2. **Bewijs:** [dialoog bovenaan](boerenlab-hulp-boven.png), [axe](modals.json).

**Acceptatie:** elke dialoogvariant heeft een actuele naam die het zichtbare onderwerp bevat; koppeling naar de bestaande titel of een passende expliciete naam. Test hulp, weetjes, keuzes en jaarverslag afzonderlijk, met behoud van spelinhoud en opgeslagen voortgang.

### A09 — P1 — Boerenlab-modal laat focus ontsnappen en herstelt focus niet bij sluiten

**Reproductie:** open dezelfde hulpdialoog. Focus de eerste Sluiten-knop en druk Shift+Tab: focus gaat naar **Start regenseizoen** (`#knopStart`) achter de open modal. Open via toetsenbord opnieuw en druk Escape: de dialoog wordt verborgen, terwijl `document.activeElement` de verborgen **Verder spelen**-knop blijft. `sluit()` verbergt het venster zonder focusherstel.

**Bestanden:** `bronnen/boerenlab/ui.js` (`open()` / `sluit()` en toetsafhandeling), `shell.html`, gegenereerde Sahel-pagina. **Richtlijn:** WCAG 2.4.3 / 2.4.7, 4.1.2; modaal focuspatroon. **Bewijs:** [focus buiten modal](boerenlab-focus-buiten.png), [focusmeting](focus.json), [Escape-resultaat](gericht.json).

**Acceptatie:** zolang de modal open is, blijft Tab/Shift+Tab binnen de actieve dialoog en is de achtergrond niet bedienbaar. Escape/Sluiten brengt focus terug naar de opener of een logisch zichtbaar vervolgdoel als de spelstand verandert. Test beginvenster, hulp en een spelkeuze; voorkom dat een fix het spel laat vastlopen of focus opsluit na sluiten.

### A10 — P2 — Kleine gedeelde terugknop voldoet niet aan de afgesproken 44×44 px

**Reproductie:** `/wiskunde/geodriehoek.html`, `/natuurkunde/druk.html`, `/rekenen/start/index.html` of `/leren/index.html` in hun beginstand: de vaste terugpijl is **30×30 px**. Ook Meetlab toont secundaire Uitleg/Vrij proberen-knoppen van 32 px hoog; die zijn een aanvullend projectstandaardpunt.

**Bestanden:** `site/terug.js` (vaste terugknop); voor de secundaire knoppen `site/scheikunde/meetlab.html`. **Bewijs:** [Geodriehoek](wiskunde_geodriehoek-390.png), [gemeten doelen](metingen.json).

**Acceptatie:** zichtbare knop of aantoonbaar klikvlak minstens 44×44 px, zonder extra overlap met tabbladen, diagrammen of iOS-safe-area. Alle huidige terugroutes behouden. Dit is een **projectstandaardafwijking**, niet automatisch WCAG 2.5.8-afkeur: WCAG AA vraagt in beginsel 24×24 px of de toepasselijke afstandsuitzondering. Kleine checkboxmetingen worden hier niet als fout geteld zonder hun gekoppelde labelklikvlak te beoordelen. Ook homepage-kaarttitels worden niet afgekeurd op hun 22 px tekstvak: hun `::after` maakt de hele kaart aanklikbaar.

### A11 — P3 — Ongeldige ingedrukte status op de body van Ecosysteemlab

**Reproductie:** `/biologie/ecosysteemlab.html` in beginstand: de body krijgt `aria-pressed="true"`. Axe meldt `aria-allowed-attr`. De pagina is geen toggleknop. De selectie op `[data-tab]` omvat ook de body en is daarmee een onderzoekspunt voor de oorzaak.

**Bestanden:** `site/biologie/ecosysteemlab.html`; bij uitvoering bronroute via `bronnen/ecosysteemlab/bron/app.js` volgen, met name `tab()` en `init()`. **Richtlijn:** WCAG 4.1.2. **Bewijs:** [metingen.json](metingen.json), ook gemeten na Vrij proberen in [interacties.json](interacties.json).

**Acceptatie:** `aria-pressed` uitsluitend op daarvoor bedoelde bediening; tabstatus via passende semantiek op de daadwerkelijke tabs. Geen wijziging van ecosysteemmodel, onderzoeken, opslag of soortselectie.

### A12 — P2 — Weerlab-knopnaam verbergt de zichtbare resultaattekst

**Reproductie:** `/aardrijkskunde/weerlab/index.html`, SVG-groep `g[data-onderdeel="achter"]`. Deze heeft `role="button"`, `tabindex="0"` en naam “Achter de berg”, terwijl de zichtbare inhoud uit berekende vocht-/temperatuurtekst bestaat. Axe meldt `label-content-name-mismatch`.

**Bestanden:** `bronnen/weerlab/beeld/landschap.mjs`, gegenereerd `site/aardrijkskunde/weerlab/beeld/landschap.js`. **Richtlijn:** WCAG 2.5.3. **Bewijs:** [metingen.json](metingen.json), [Weerlab op 390 px](aardrijkskunde_weerlab_index-390.png).

**Acceptatie:** zichtbare knoptekst en toegankelijke naam stemmen overeen, ook wanneer de berekende resultaattekst verandert of de smalle weergave andere tekst toont. Geef het klikdoel een herkenbare zichtbare naam of neem de zichtbare resultaattekst op in de naam. Enter/spatie en focus blijven functioneren; model en leerinhoud blijven behouden.

## Positieve resultaten en resterende apparaatcontrole

- Geen documentbrede overloop in de overige 21 routes van de beginmatrix of de zeven vakinformatiepagina’s op de vier breedtes. Geen axe A/AA-overtredingen in de zeven vakinformatiepagina’s op 390 px. Dit zegt niets over niet-geopende oefentoestanden.
- Homepage-niveauhulp opent via Enter zonder overloop op 390 px. Eerste Tab toont de springlink met 3 px focusrand. Vakselectie zet de juiste hash en focust de betreffende resultaatkop; reset focust het zoekveld. Bestaande kaartklikvlakken en focus-within zijn in de bron gecontroleerd.
- Buffers → Vrij proberen → Berekening toont alle zes berekeningskaarten met Kz, concentraties, pH en de scheiding tussen numerieke oplossing en benadering zonder documentoverloop op 390 px; de tekst staat in [gericht.json](gericht.json). [Screenshot](buffers-berekening.png).
- Geodriehoek toont bij onvolledige invoer een tekstuele aanwijzing met `!` in een livegebied, niet alleen kleur. Dit test één invoersituatie, niet alle goede/foute antwoorden. [Screenshot](geodriehoek-feedback.png).
- Leerhulpmodal: één leerdoel → Begeleid inoefenen → Open de uitleg. Focus gaat naar `z-vklaar`, de achtergrond `#app` is inert, Escape sluit en herstelt de focus op de opener. [Bewijs](toestanden.json), [screenshot](leren-modal.png). Dit is geen volledige focus-/schermlezercertificering van alle ingesloten labs.

**Niet uitgevoerd:** fysieke iPhone/Safari, Android-apparaat, VoiceOver/NVDA, hardwaretoetsenbord, echte browsertekstvergroting, pinchzoom, dynamische adresbalk/safe-area, virtueel toetsenbord, high-contrastmodus en leerlingtests. Geen beoordeling van alle formules door een schermlezer. Geen productie-/hostingcontrole. De WebKit-download lukte, maar uitvoering is niet afgetekend: de host meldde ontbrekende `libgtk-4`, `libgraphene`, `libharfbuzz-icu`, `libmanette`, `libhyphen` en `libGLESv2`. Chromium met een mobiele viewport is geen Safari-test; zelfs Linux-WebKit zou geen echte iPhone vervangen.

Voor handmatige acceptatie: test iPhone Safari portret/landschap, tekstvergroting tot 200%, pinchzoom, focus bij invoer en scrollen met het virtuele toetsenbord. Doorloop homepage → vak → lab → terug, niveauhulp, Meetlab-tabel, Bufferberekening en beide onderzochte modals. Controleer met VoiceOver naam/rol/status, leesvolgorde van formules en tabellen, feedbackaankondiging en focusherstel. Leg apparaat, iOS-versie, browser, datum en uitkomst vast; deze punten blijven open.

## Validatie van deze oplevering

- `python3 tools/controleer.py`: **113 HTML-bestanden**, 44 onderdelen in negen vakken, **Alles in orde**.
- Bestaande `tools/browsertest.py`, via de [wrapper](regressie.py) met het lokale Chromium-pad: **96 pagina’s op 1280 en 390 px**, exitcode 0, geen gerapporteerde JavaScript-fouten, ontbrekende bestanden of externe verzoeken. Twee waarschuwingen: Schakelingenlab 674 px en practicum 625 px op 390 px. [Volledige uitvoer](browsertest.log). Deze runner opent beginstanden; hij test niet alle bediening.
- Auditmatrix: 88 beginmetingen + 28 vakinformatiemetingen, 29 axe-controles op 390 px; daarnaast 40 werkvormmetingen zonder documentoverloop en gerichte hulp-/focus-/feedbackmetingen.
- Python-auditscripts syntactisch gecontroleerd; JSON-bestanden leesbaar; alle lokale rapportlinks bestaan; `git diff --cached --check` zonder meldingen.
- Alle gewijzigde bestanden staan onder `overdracht/audit-mobiel-20261026/`. Geen applicatiecode gewijzigd. Openstaande fysieke apparaat- en schermlezertests zijn hierboven vermeld.

## Reproduceren en beschermde functionaliteit

Start vanuit de repositoryroot `python3 -m http.server 8000 --directory site`. Gebruik Python met Playwright, lokaal Chromium (`/usr/bin/chromium`) en axe-core op `/workspace/oefenlab-test-deps/node_modules/axe-core/axe.min.js`. De dependencies staan buiten deze repository. Installeer zo nodig Playwright en `npm install --prefix /workspace/oefenlab-test-deps axe-core@4.14.0`; systeemafhankelijke browserinstallatie afzonderlijk regelen.

Voer de bewijsrunners uit vanuit de repositoryroot:

```sh
python3 overdracht/audit-mobiel-20261026/meting.py
python3 overdracht/audit-mobiel-20261026/vakinfo.py
python3 overdracht/audit-mobiel-20261026/interactie.py
python3 overdracht/audit-mobiel-20261026/modals.py
python3 overdracht/audit-mobiel-20261026/toestanden.py
python3 overdracht/audit-mobiel-20261026/gericht.py
python3 overdracht/audit-mobiel-20261026/focus.py
python3 tools/controleer.py
python3 overdracht/audit-mobiel-20261026/regressie.py
```

De runners meten en exporteren bewijs; het zijn geen nieuwe CI-tests en ze veranderen geen applicatiebestanden. Onderdeelstanden gebruiken een verse browsercontext. De ruwe lijst van kleine elementen is diagnostiek, geen lijst met bewezen WCAG-fouten. Axe-incomplete-resultaten zijn evenmin geslaagde controles.

Voor uitvoering van elk voorstel is afzonderlijke scope nodig volgens de ontwikkelafspraken. Bronbestanden eerst wijzigen en gegenereerde apps opnieuw bouwen waar dat bij het lab hoort. Herhaal de betreffende browserstappen én de functionele labtests: antwoorden/feedback, hint, voortgang en localStorage, animatiepauze, vrije simulatie, terugroutes en bron/site-overeenstemming. Geen brede CSS-, navigatie- of simulatierefactor combineren met deze documentatie-PR.
