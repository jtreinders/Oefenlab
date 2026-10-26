# Homepage B2 — analyse en ontwerpvoorstel

Datum: 24 oktober 2026  
Status: **Voorstel ter inhoudelijke en visuele beoordeling; geen implementatie-akkoord**

## Bron en afbakening
Gebaseerd op actuele GitHub-`main`: `site/index.html`, `site/homepage.css`, `site/homepage.js`, `site/homepage-niveaus.js`, `overdracht/ONTWERPSTANDAARD.md`, `overdracht/ONTWERP-WERKREGISTER.md` en `AGENTS.md`. De eigenaar bevestigde dat de actuele site is gepubliceerd. Er is in deze analyse geen nieuwe live-browsertest of fysieke iPhone/Safari-test uitgevoerd. Wijzig daarom nog geen productiecode.

## Vastgestelde uitgangssituatie
- Homepage B is al productiecode: licht ruitjespapier, Bricolage Grotesque-koppen en Atkinson Hyperlegible-tekst.
- De vaknavigatie wordt uit de catalogus opgebouwd, met een aparte categorie Rekenen en behoud van oude fragmentlinks.
- Zoekveld, vak-, niveau- en typefilter werken via `homepage.js`; filters en browsergeschiedenis zijn gekoppeld.
- Vakken worden in onderwerpsecties weergegeven, met afbeeldingen, niveau- en soortlabels en eventuele variantlinks.
- De nieuwe link **Over dit vak** verschijnt bij zeven vakken met `info.html`.
- Footer bevat links naar Over Oefenlab, Voor docenten, Disclaimer & privacy en Contact; siteversie komt uitsluitend van live `versie.json` indien aanwezig.

## B2-ontwerpvoorstel (nog niet programmeren)

### 1. Introductie en vakkeuze
Behoud de herkenbare kop **Oefenlab**. Maak de instructie onder de kop kort en taakgericht. Behoud de vaknavigatie als primaire ingang; onderzoek een subtiele aanduiding van het geselecteerde vak, zonder nieuwe vakkleuren of decoratieve animatie.

### 2. Zoeken en filters
Behoud alle drie filters, hun betekenis en de bestaande resultatenlogica. Verkort de altijd zichtbare uitleg van het niveaufilter; bied de volledige nuance toegankelijk aan via een uitklapbare hulptekst. Maak de relatie tussen een vaktegel en de dropdown **Vak** begrijpelijk, zonder twee concurrerende filtertoestanden te creëren. Zorg dat **Wis filters** en het aantal resultaten duidelijk blijven.

### 3. Resultaten en kaarten
Behoud de catalogusvolgorde, onderwerpindeling, 2:1-afbeeldingen, kaarttitels, niveau- en soortlabels, slotvermelding, varianten en bronverwijzingen. Onderzoek iets meer witruimte tussen vaksecties en een rustiger hiërarchie van vak → onderwerp → toepassing. Maak **Over dit vak** visueel secundair aan het openen van een oefening. Vermijd extra tegels of grotere afbeeldingen die mobiel tot onnodig lang scrollen leiden.

### 4. Niveaus
`homepage-niveaus.js` bevat geen expliciete vertaling voor **Onderbouw**. Dit is een bekende openstaande inhoudelijke kwestie (issue #139). Niet automatisch alle schoolsoorten en leerjaren toekennen zonder didactische beoordeling. Een B2-implementatie mag bestaande filters niet stilzwijgend verruimen.

### 5. Mobiel en toegankelijkheid
Controleer minimaal breedtes 375, 390, 768, 1280 en 1920 px; geen horizontale overloop; links/knoppen minimaal 44×44 px; zichtbare toetsenbordfocus; VoiceOver-/schermlezerlabels; Safari/iPhone waar beschikbaar. Behoud fragmentnavigatie, browser terug/vooruit, zoeken met diakritische tekens, reset, afbeeldingenfallback en varianten.

## Implementatiegrenzen
**Wel binnen een afzonderlijk goedgekeurde B2-scope:** gerichte aanpassing van `site/index.html`, `site/homepage.css` en waar nodig `site/homepage.js`, plus gerichte tests.

**Niet zonder afzonderlijk akkoord:** `site/onderdelen.js` herindelen, niveauvertaling wijzigen, labpagina's of gedeelde CSS aanpassen, branding hernoemen, URLs veranderen, Straling/Reflections wijzigen, workflows/hosting aanpassen.

## Acceptatiecriteria voor een latere code-PR
1. Geen verlies van vakken, toepassingen, zoekresultaten, niveau- en typefilter, varianten, informatiepagina's of footerlinks.
2. Oude `#wiskunde`-links blijven ook het voormalige rekenaanbod tonen; `#vak-wiskunde` blijft alleen Wiskunde.
3. Resultaatteller, filters en browsergeschiedenis blijven consistent.
4. Geen horizontale overloop of onbereikbare bediening op de genoemde breedtes.
5. Automatische controles en relevante homepage-browsertests groen; echte Safari/iPhone-test apart benoemen als niet uitgevoerd.
6. Voor/na-beelden of concrete screenshots ter beoordeling vóór vrijgave van de nieuwe visuele hiërarchie.

## Aanbevolen volgorde
Eerst visueel ontwerpvoorstel en acceptatie van de B2-scope; daarna een kleine implementatie-PR met regressietests; vervolgens pas gecontroleerd mergen volgens `AGENTS.md`. Geen automatische merge van dit voorstel als toestemming voor een onbesproken herontwerp.

## Besluiten eigenaar — vervolg 24 oktober 2026
- Het **vakfilter** verdwijnt uit de zichtbare homepage; de vaktegels blijven de primaire vaknavigatie. Zorg dat alle vakken bereikbaar blijven en dat zoekresultaten en reset correct werken.
- Het **typefilter** verdwijnt eveneens uit de zichtbare homepage. Het type blijft als catalogusmetadata en op kaarten beschikbaar; verwijder geen data.
- **Zoeken** en **niveaufilter** blijven zichtbaar en functioneel.
- Reserveer in de ontwerpdocumentatie ruimte voor **Nederlands, Geschiedenis, Duits en Frans**. Maak deze vakken pas zichtbaar zodra er echte inhoud voor is; geen lege tegels.
- **Economie, Maatschappijleer en Informatica** blijven optionele toekomstige vakken.
- Voorbereidende vakgroepen: Rekenen en wiskunde; Natuurwetenschappen; Mens en maatschappij; Talen; Technologie. Het raster blijft voorlopig één geheel; nog geen verplichte groepskoppen in de homepage.
- Nieuwe vakkleuren zijn **voorstellen, niet definitief**. Beoordeel de volledige set samen op onderlinge herkenbaarheid en toegankelijk contrast, met bijzondere aandacht voor overlap Duits/Scheikunde, Frans/Engels en Nederlands/Aardrijkskunde. Bestaande vakkleuren blijven ongewijzigd.
- De besluiten geven richting aan B2, maar vormen **geen toestemming om zonder visuele controle de productiehomepage te vervangen**.

### Aangepaste B2-acceptatiecriteria
1. Er is geen zichtbaar vak- of type-dropdownfilter meer; vaktegels, zoeken en niveaufilter werken.
2. Alle catalogusitems blijven via de homepage bereikbaar, inclusief zoekopdrachten en het overzicht **Alles**.
3. Terug/vooruit, oude fragmentlinks, wissen van filters en resultaatmeldingen blijven werken.
4. Geen lege toekomstige vaktegels of nieuwe vakregistraties zonder inhoud.
5. Regressietests verifiëren dat bestaande kaartsoorten als metadata zichtbaar blijven.
