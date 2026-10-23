# Waterlab — Bouwronde 1

Status: **Ter controle**. Branch: `feature/waterlab-bouwronde1`. Basis: actuele opgehaalde main `ed46401` (laatste integratie vóór oplevering; oorspronkelijke bouwbasis `6a8e19e`), 23 oktober 2026. Geen merge of publicatie. Bouwrondes na deze ronde zijn niet uitgevoerd.

## Resultaat

Zelfstandig leerpad voor vmbo-KGT leerjaar 1: W1 Water in drie fasen en W2 Temperatuur onderzoeken. Drie vrij toegankelijke werkvormen: Uitleg, Oefenen en Vrij proberen. Acht basisdoelen, twee verdiepingsdoelen, dertig inhoudelijke vraagfamilies met feedback en lokale voortgang. Geen methode-, uitgever-, boekpagina- of hoofdstukverwijzingen in de leerlingomgeving.

W1: voorspellen van afstand én bewegingsvrijheid, kiezen tussen ijs/vloeibaar/damp, afspelen/pauzeren/opnieuw/snelheid, gedeelde 2D/3D-toestand, camerabediening en vergelijkingstabel. Aparte drijfactiviteit met voorspelling, deels ondergedompeld ijsblok en fysische volumeverhouding.

W2: onderdelen daadwerkelijk aanwijzen in het SVG-model met muis, touch of toetsenbord; onderdelen uitleggen; verwarmen/afkoelen; zelf twee ijkmerken positioneren; gelijke tussenstappen kiezen; onbekend monster aflezen; een verkeerde schaal herstellen; thermometeruitvoeringen en gebruik onderscheiden. Geen automatische plaatsing van de ijkmerken. De hulplijn is met pijltjestoetsen instelbaar.

## Voorbereiding en hergebruik

Gelezen/gecontroleerd: `AGENTS.md`, `ONTWIKKELAFSPRAKEN.md`, actuele ontwerpvoorstel en ontwerpwerkregister, visualisatieafspraken in `herstel-3d/ONTWERPSTANDAARD.md`, Stoffenlab-overdracht, Stoffenonderzoekslab inclusief v1.1/H2 en NaSk Startlab-overdracht. Bijbehorende model-, oefen-, 2D/3D- en bouwcode en centrale afbeeldingenbank onderzocht. De Git-ophaalactie werkte na toegang tot de ingestelde proxy vanuit de toegestane testomgeving; de branch is op de werkelijk opgehaalde actuele main gezet.

Hergebruikt zonder wijziging: `oefenlab.css`, lokale lettertypen, `terug.js`, animatieklok, `ruimte-viewer.js`, `ruimte.css`, Three.js r160 en OrbitControls. De onafhankelijke eerste poging, uitsluiting bij hint/fout en unieke vraagfamilies volgen het didactische patroon van Stoffenonderzoekslab. De UI van bestaande labs is niet gekopieerd: die hangt samen met hun eigen doelen en globale toestand. Het oude watermodel had andere H-kleuren; daarom niet overgenomen. Geen bestaande labs of gedeelde bestanden aangepast. Alleen een nieuw kaartblok in `onderdelen.js` en een screenshot van het eigen model als kaart-JPG.

## Leerdoeldekkingsmatrix

De opdracht bevat geen oorspronkelijke doelcodes of exacte tien doelzinnen. Daarom onderstaande **lokale werkcodes**, geen claim dat het oorspronkelijke methodecodes zijn. Bij aanlevering kunnen die intern worden gekoppeld. Codes verschijnen niet in de leerlingomgeving. Alle doelen hebben eigen uitleg, activiteit en drie families in `bronnen/waterlab/data.mjs`.

| Code | Niveau | Uitleg/doel | Interactie | Drie inhoudelijke vraagfamilies |
|---|---|---|---|---|
| B1 | Basis | Water herkennen in drie fasen | Fasekeuze, waarnemen en vergelijken | Vast ijs herkennen; wit wolkje duiden; vloeibare plas toepassen |
| B2 | Basis | Onveranderd gebogen H₂O | Zelfde moleculen in 2D/3D en drie fasen | Atomen tellen; gelijkblijvend molecuul voorspellen; juist model kiezen |
| B3 | Basis | Structuur en afstand | Voorspellen, open kristal bekijken, vergelijking | Regelmatig patroon; vloeibare dichtheid; afstand in gas |
| B4 | Basis | Beweging en temperatuur | Start/pauze, snelheidsregeling, vergelijken | Trillen herkennen; verwarming voorspellen; botsing verklaren |
| B5 | Basis | Thermometeronderdelen | Reservoir, buis, kolom en schaal aanwijzen | Bol herkennen; schaalfunctie; bewegende vloeistof |
| B6 | Basis | Uitzetten en krimpen | Temperatuur schuiven en kolom vergelijken | Afkoelen voorspellen; stijging verklaren; meetgrootheid |
| B7 | Basis | Zelf ijken | Omgevingen kiezen, hulplijn plaatsen, ijkmerken maken | Nulpunt; voorwaarden honderdpunt; schaal verdelen |
| B8 | Basis | Aflezen en thermometer kiezen | Onbekende monsters en gebruikskeuze | Stappen aflezen; ovenbereik; digitaal én koorts |
| V1 | Verdieping | Kristalstructuur, dichtheid en drijven | Onderdompelfractie voorspellen en onderzoeken | Dichtheid verklaren; gelijke massa vergelijken; fractie berekenen |
| V2 | Verdieping | Schaalfouten herstellen | Verkeerde merken met twee metingen herstellen | Nulpuntfout; stapgroottefout; volledige herstelstrategie |

Voortgang: alleen eerste goede antwoorden zonder hint of eerdere fout leveren bewijs. Twee **verschillende families** zijn het minimum voor ‘voldoende zelfstandig geoefend’. Herhalen van dezelfde familie geeft geen extra bewijs. Een hint, fout of Opnieuw kan die vraag niet herstellen tot zelfstandig bewijs. Vraagkeuze en hulpstatus blijven tijdens tabwissels bewaard. Goede antwoorden worden vergrendeld. Opslag: uitsluitend `waterlab_v1` in `localStorage`, afgevangen bij blokkade/ongeldige JSON. Fasekeuze wist geen leerdoelbewijs. Geen accounts, trackers of verzending van leerlinggegevens.

## H₂O-model en fysische grenzen

`model.mjs` is de enige molecuuldefinitie. O: rood `#dc322f`, straal 0,24 modelellenheden. H: wit `#ffffff`, straal 0,15. O op (0,0,0); H op (±0,42·sin(52,25°), 0,42·cos(52,25°), 0). Zo is H–O–H exact 104,5° en elke O–H-afstand 0,42. Alle coördinaten en atoomdefinities zijn bevroren. Alleen molecuulpositie en molecuulrotatie veranderen. In 3D zitten beide H-bollen, O-bol en staafjes in één groep; 2D gebruikt één gezamenlijke SVG-transformatie. Donkere contouren geven wit contrast op licht.

Elke fase bevat 24 moleculen, geen losse atoomsimulatie. IJs: twee lagen open zeshoekige ringen, begrensde kleine trillingen rond vaste gemiddelde posities. Dit is een schematische ruimtelijke ordening, geen volledige kristallografische reconstructie van ijs Ih. Stippellijnen ondersteunen het zien van de rangschikking; ze zijn geen O–H-bindingen. Vloeistof: deterministisch onregelmatige, gemiddeld dichtere startverdeling en verplaatsing/rotatie. Damp: grotere modelruimte, vrijere beweging en richtingsverandering bij wanden en molecuulbotsingen. Botsingen benaderen molecuulcentra, geen exacte moleculaire dynamica. Structuren en snelheden zijn geen werkelijke schaal of metingen. De voorbeeldtemperaturen zijn −10, 20 en 120 °C; de tekst noemt temperatuur als factor en schrijft de snelheid niet toe aan fase alleen.

2D projecteert dezelfde x/y/z-posities schuin op het vlak. 3D gebruikt dezelfde positie-/rotatieobjecten en gedeelde klok. Er is geen tweede simulatietijd. Wit kan door perspectief tijdelijk achter rood liggen; de molecuuldefinitie verandert niet. 2D blijft volledig bruikbaar zonder WebGL. Animatie begint gepauzeerd, ook bij reduced motion. Een verborgen tab pauzeert. Camera draait uitsluitend op verzoek.

Drijven: dichtheid ijs 0,917 g/cm³, modelwater 0,998 g/cm³. Ondergedompelde volumefractie = ρ_ijs/ρ_water ≈ 0,91884: ongeveer 92%. Het rechte blok heeft dezelfde hoogtefractie onder water. Groot reservoir met vaste waterspiegel; geen golf- of stromingsberekening. Dit is bijzonder voor water, geen algemene regel voor alle stoffen.

Thermometer: kolomhoogte h(T)=60+2T in modelhoogte-eenheden. Aflezing T=100(h−h₀)/(h₁₀₀−h₀). Geldige ijkmerken liggen binnen twee modelhoogte-eenheden van de echte kolomtop. De leerling kiest 5, 10 of 20 gelijke delen. Afleestolerantie is 2,5 °C (een halve kleinste schaalstap bij 5 °C). Lineair didactisch model voor 0–100 °C; geen echte vloeistofconstante, kwikgebruik of kookproef voor thuis. Kokend zuiver water geldt als 100 °C bij normale luchtdruk. Dit ijkpunt loopt niet vooruit op een afzonderlijk onderdeel over kookpunt.

## Afbeeldingeninventaris

| Beeld | Besluit en begrenzing |
|---|---|
| `thermometer-lijntekening` | Status goedgekeurd; gebruikt voor herkennen/benoemen, nooit nauwkeurig meten |
| `thermometer-vergelijking` | Status goedgekeurd; gebruikt voor herkenning, nooit ijken of exact aflezen |
| `aggregatietoestanden-water` | Gecontroleerd, niet gebruikt. De dichtheidstekst is ongeschikt voor water; bovendien past het molecuulbeeld niet overal bij de harde Waterlab-standaard |
| Foto ijsblok in water | Geen passende afzonderlijke goedgekeurde foto aangetroffen; gewenst voor herkenningscontext |
| Foto vloeibaar water | Geen passende afzonderlijke goedgekeurde foto aangetroffen; gewenst voor context |
| Foto keteltuit / onzichtbare dampzone | Geen passende afzonderlijke goedgekeurde foto aangetroffen; bij toekomstige selectie verschil damp/nevel bewaken |
| Losse foto digitaal, koorts en oven | Geen passende afzonderlijke goedgekeurde foto’s aangetroffen; vergelijking wordt nu met eigen tekstvragen aangeboden |
| Kaart `img/waterlab.jpg` | Schermafbeelding van het eigen interactieve model, geen gegenereerde foto of nieuw goedgekeurd catalogusbeeld |

Catalogus en goedkeuringsstatussen zijn niet gewijzigd. Geen nieuwe externe beelden gegenereerd of zelfstandig goedgekeurd. De bestaande catalogus vermeldt voor gebruikte illustraties geen vastgelegde licentie; hun bestaande gebruikersgoedkeuring is behouden, niet uitgebreid.

## Bestanden, bouwen en controles

Bron en bouwinstructies: `bronnen/waterlab/BOUWEN.md`. Publicatiekopie: `site/natuurkunde/waterlab/`. `.js`-extensies voorkomen het bestaande Plesk/MIME-probleem. Alle paden relatief en alle runtimebronnen lokaal. Geen nieuwe workflow: de tijdens uitvoering bijgewerkte AGENTS-afspraken verbieden die zonder afzonderlijke opdracht. Automatische model-, structuur- en browsertests staan bij de bron; de bestaande sitecontroles blijven van toepassing.

Modelresultaten: [model-resultaten.json](waterlab-beelden/model-resultaten.json). Browserresultaten: [browser-resultaten.json](waterlab-beelden/browser-resultaten.json). Desktop- en mobiele screenshots: [beeldindex](waterlab-beelden/LEESMIJ.md). Browsercontrole gebruikt Chromium met software-WebGL; test geen fysiek toestel of schermlezer. Toetsenbord, geëmuleerde touch, reduced motion, geblokkeerde opslag en WebGL-uitval zijn functioneel getest. Geen claim van volledige WCAG-certificering.


### Uitgevoerde testresultaten

- Modeltests geslaagd: 57.600 starre O–H-afstandscontroles tijdens drie fasen, exacte hoek, kleur/aantal/radius, fasebehoud, trillingsgrens, open structuur, onderlinge afstanden, pauze/opnieuw/snelheid, alle 101 gehele temperatuuraflezingen en de zelfstandigheidsregels voor tien doelen.
- Dichtstbijzijnde gemiddelde modelafstand bij start: ijs 1,225; vloeibaar 0,8113; damp 1,4653. Dit zijn modelafstanden, geen echte waarden.
- Browserregressies geslaagd op 1280 en 390 px: alle fasen in 2D en echte 3D, exacte overeenkomst van 24 groepsposities/rotaties met de centrale toestand, O/H-aantallen, cameraknoppen/toetsen, start/pauze/opnieuw/snelheid, echte touch-taps, handmatig ijken, schaalherstel, aflezen, onderdelen aanwijzen, dertig vraagfamilies per viewport, lokale voortgang, hint/fout/tabwissels, opslagblokkade, WebGL-uitval en contextverlies. Geen JavaScript-fouten, ontbrekende bestanden, externe verzoeken of horizontale overflow in Waterlab.
- `tests/structure.py` geslaagd: bron/site gelijk, methode-onafhankelijk, alleen goedgekeurde herkenningsbeelden. Deterministische herbouw gecontroleerd.
- `python3 tools/controleer.py`: alles in orde.
- Bestaande `tools/browsertest.py`: **68 pagina’s in orde op geïntegreerde main `ed46401`**, op desktop en mobiel, zonder fouten. Alleen de twee al in `AGENTS.md` beschreven mobiele breedtewaarschuwingen van Schakelingenlab/practicum (615/567 px). Die apps zijn niet gewijzigd. Uitgevoerd met de bestaande Playwright-venv en systeem-Chromium via een tijdelijke launch-adapter; het testbestand zelf is ongewijzigd. De gerichte Waterlab-test is daarna opnieuw uitgevoerd voor de aanvullende controles.
- Referentielabs, centrale styles/scripts, afbeeldingenbank en bestaande kaarten inhoudelijk ongewijzigd; één nieuwe Waterlab-kaart toegevoegd. Er is geen publicatie of merge uitgevoerd.


### Laatste main-integratie

Tijdens oplevering is main `ed46401` opgehaald en zonder conflicten geïntegreerd. De nieuwe AGENTS-afspraken over zuinige controles en concept-PR zijn gelezen. De aanvankelijk voorbereide eigen workflow is verwijderd; `.github/` blijft in de uiteindelijke wijzigingsvergelijking ongewijzigd. Deze PR wordt als concept aangeboden. De recente wijzigingen van anderen aan referentielabs en homepage worden behouden; Waterlab wijzigt die niet.

Definitieve controle na integratie: 84 HTML-bestanden statisch gecontroleerd; 68 volledige pagina’s in de sitebrede browsercontrole geslaagd. De Waterlab-regressie is opnieuw geslaagd, inclusief behoud van gekozen thermometeractiviteit/zelfgemaakte ijkschaal bij werkvormwissels, vetgedrukte feedback en vier afzonderlijke thermometerherkenningsvragen.
