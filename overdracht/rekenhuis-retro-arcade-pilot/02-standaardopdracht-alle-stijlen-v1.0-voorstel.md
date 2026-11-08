# Standaardopdracht v1.0 — voorstel, geen bewezen productiestandaard

Doorontwikkeling van `overdracht/rekenhuis-assetproductie/02-standaardopdracht-alle-stijlen.md` v0.1 uit PR #399, gelezen op branch `research/rekenhuis-assetstandaard-en-nieuwe-stijl-20261108`. Dit voorstel blijft binnen de nieuwe overdrachtsmap; het oorspronkelijke document en die PR worden niet gewijzigd.

## Invoer

Vul stijlnaam/onderzoekssleutel, kleurrollen, materiaalbrief, daadwerkelijke bronbeelden met rechtenstatus, bestaande catalogus-IDs, broncommit en budget in. Lees eerst AGENTS, ontwikkelafspraken, ontwerpkompas, visuele standaard, actuele catalogus en render-/assetpaden. Een geregistreerde stijlnaam betekent niet dat er actieve artikelen in die collectie bestaan. Geen artikel of samengestelde bezitsrelatie verzinnen.

## Uitvoering en poorten

1. Leg machineleesbaar per ID de categorie, width/depth, hoogte, rotaties, laag, bronasset, broncanvas en vloeranker vast. Controleer actuele main opnieuw bij oplevering. Maak geen wijziging aan productiecatalogus, prijzen, saves of IDs in een ontwerppilot.
2. Maak een echte kamerreferentie en drie losse hoofdbeelden: zacht meubel, hard meubel, samengesteld/elektronisch object voor zover de catalogus dat toestaat. Gebruik een beeldgenerator wanneer beschikbaar. Bewaar exacte prompt, alle blootgelegde parameters, ongewijzigde raw, toolwachttijd en iedere poging. Noteer modelversie/seed als onbekend wanneer de tool die niet levert. Een sfeerobject zonder catalogus-ID krijgt expliciet alleen een referentierol.
3. Rapporteer de echte beelden vóór modellering. Maak materiaal-/vormregels en vergelijk bronnen én echte catalogusschaal. Gebruikersbijsturing wordt een nieuwe bewaarde versie; vervang de eerdere resultaten niet. Eén mooie voorkant bewijst geen vier spelrichtingen.
4. Kies één representatief artikel. Vergelijk alleen werkelijk beschikbare routes. A: één bewerkbaar 3D-model, vaste wereldbelichting/camera, vier echte kwartslagen. B: aantoonbaar gecontroleerde geometrie bij AI/illustratie. RGB-referenties of vier losse prompts voldoen niet. Ontbrekende conditioning betekent een expliciet geblokkeerde kolom, geen verzonnen contactblad.
5. Controleer projectie met punten, niet met een cameranaam. Voor de huidige projectie moeten één tegelstap U en V respectievelijk (+40,+20) en (−40,+20) spelpixels opleveren. In een orthografische camera met 45° azimut vraagt dat 30° elevatie. De gangbare echte isometrische 35,264° geeft hier een andere helling. Bewijs tevens bronanker (160,180) bij 320², alle vier footprintbounds en vier gegronde voeten indien van toepassing. Knoppen, biezen en uitstekende onderdelen tellen mee in de volledige geëvalueerde geometrie.
6. Bewaar mislukkingen. Een camera-/footprintfout vraagt eerst technische correctie. Gebruik één geometrische schaal en een vaste camera voor alle richtingen. Geen individuele view schalen, spiegelen of AI-retouche om inconsistentie te verbergen. Volledige model-/onderdeelinvariantie mag geen automatisch bewijs voor goede materialen worden.
7. Maak een echt contactblad per werkelijk uitgevoerde route met gedeelde uitsnede en schaal. Maak daarnaast een vergelijking met het ongewijzigde hoofdbeeld. Zet duidelijk bij de vergelijking of alleen zichtbare beeldbreedte is genormaliseerd; daarmee zijn anker en projectie nog niet gelijk. Leg vorm-, onderdeel-, kleur-, materiaal-, licht-, schaal- en ankerafwijkingen vast.
8. Maak echte browserscreenshots van een geïsoleerde kamer met originele footprint en 2:1-vloer op 390/768/1280, alle vier richtingen. Meet browserfouten, ontbrekende HTML- én SVG-beelden, externe verzoeken en overloop. Geen leerlingopslag gebruiken. Scheid deze proef van productie-interactie, echte telefoons en gebruikersonderzoek.
9. Bij technische doorgang: bewaar master en bewerkbare bron, PNG/WebP 1280/640/320, vast sRGB-profiel en manifest met bytes, SHA, decoded SHA, alpha-bbox, transparante randen, projectie, ankers en bronmapping. Bewijs verliesloze PNG/WebP-pixels en exportherhaling uit opgeslagen raw. Gebruik een echte gerenderde contactschaduw wanneer nodig, met eigen vast anker; geen universele ellipse als kwaliteitsvervanging.
10. Visuele poort: silhouet, materiaal, licht, detail en mobiele leesbaarheid ieder ≥4/5; geometrie 5/5; footprint/anker correct; geen clipping/witte randen. Auteurscores blijven voorlopig. De gebruiker beoordeelt de concrete beelden. Bij NO-GO stoppen na één artikel, geen inferieure volledige stijl maken. Pas na GO andere families uitwerken en materiaal-/camera-/exporthergebruik opnieuw aantonen.
11. Houd een actieve arbeidstimer bij vanaf start, gescheiden van generatie-/renderwachttijd, brononderzoek, technische correcties, export en beoordeling. Als die timer ontbreekt: zeg dat. Tel afgekeurde pogingen mee. Nul goedgekeurde artikelen betekent geen berekenbare kostprijs per goedgekeurd artikel. Geen schaalbaarheids- of arbeidsbesparingsclaim op basis van seconden tot een mooi hoofdbeeld.

## Praktijkbewijs in deze pilot

- Vijf echte beeldgeneraties: eerste stijlplaat + drie losse hoofdbeelden + arcade-bijsturing. De eerste vier toolwachttijden: 31,435 / 32,010 / 35,004 / 33,933 s; bijsturing circa 37,9 s. Modelversie/seed niet beschikbaar.
- Drie bestaande IDs gecontroleerd; geen arcadekast-ID gevonden. Catalogusbron en actuele-maincontrole staan in fase-a.md.
- Eén bureau, vier daadwerkelijke 3D-richtingen. Twee technische correcties: camerahoek na puntmeting, ladeknopruimte na volledige footprintcontrole. Afkeurbeelden blijven bij de bronnen.
- Route B geblokkeerd: geen blootgestelde geometry/depth/normal-conditioning. Er is dus geen volledige tweeroutenvergelijking en geen bewezen generieke AI-productiemethode.
- Export-, browser- en kwaliteitsoordelen staan in resultaten.md en het machineleesbare manifest; die tellen als bewijs, deze tekst niet. De visuele kwaliteitspoort blijft bepalend, ook bij technisch correcte exports.

Geen merge, publicatie, productie-integratie of batchproductie inbegrepen.
