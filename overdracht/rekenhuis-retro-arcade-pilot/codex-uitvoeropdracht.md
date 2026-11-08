# Codex — nieuwe Rekenhuis-stijl Retro Arcade: echte ontwerppilot

**Opdrachtstatus:** gereed voor uitvoering; er zijn nog geen nieuwe stijlbeelden gegenereerd. Branch: `research/rekenhuis-retro-arcade-pilot-20261108`, rechtstreeks vanaf `main`. Onafhankelijk van de niet-goedgekeurde gamingbed-proeven #398/#399. **De gebruiker kiest expliciet om ondanks de NO-GO verder te gaan.**

## Vooronderzoek (verplicht)
Lees eerst `AGENTS.md`, `ONTWIKKELAFSPRAKEN.md`, `overdracht/REKENHUIS-ONTWERPKOMPAS.md`, `overdracht/REKENHUIS-VISUELE-STANDAARD.md`, de relevante Rekenhuis-overdrachten, actuele stijlconfiguratie, catalogus, render- en assetpaden. Lees de conclusies uit #394, #398 en #399 waar beschikbaar. Controleer of Retro Arcade al als stijl bestaat en of de onderstaande objectcategorieën werkelijk in de actuele catalogus voorkomen. Leg de gecontroleerde paden, IDs, footprints, ankers en broncommit vast. Geen aannames over niet-gelezen bestanden.

## Ontwerprichting
**Retro Arcade**: warme jaren-80-speelhal gecombineerd met verfijnde huismeubels. Kleurpalet donker petrol `#153c47`, turkoois `#2b8c88`, koraal `#e76a54`, warm crème `#f4dfb4`, messing `#b18a4e`. Materialen: donker gelakt hout, geribbeld textiel, email, geborsteld messing, mat acryl. Vormtaal: afgeronde geometrie, analoge knoppen, horizontale ribbels, duidelijke materiaalscheiding. Warm, rijk, speels; **niet** Hardcore Gaming en **niet** Neon & Cyber. Als de actuele catalogus al een gelijkwaardige stijl heeft, documenteer overlap en kies een echt nieuwe, herkenbare variant zonder bestaande IDs te overschrijven.

## Fase A — visuele referentie vóór modellering
1. Maak één hoogwaardige isometrische **kamerstijlplaat** met minimaal drie herkenbare voorwerpen, rijke materialen, coherente belichting en concrete details. Gebruik een beeldgeneratietool indien beschikbaar; documenteer prompts, bronbeelden, generator, versie/instellingen voor zover beschikbaar, mislukte pogingen en gebruiksrechten. Als er geen beeldgeneratietool is, **stop en rapporteer die beperking**; vervang dit niet stilzwijgend door een primitieve Blender-kamer.
2. Maak drie afzonderlijke hoogwaardige **hoofdbeeldreferenties** in exact dezelfde stijl: een zacht meubel (bij voorkeur bank), een hard meubel (bij voorkeur bureau/tafel) en een samengesteld of elektronisch object (bij voorkeur arcade-achtig object, maar alleen als bestaande catalogus-ID dat toelaat). Kies alternatieven op basis van echte catalogusdekking, niet op verzonnen producttypen.
3. Beoordeel stijlcoherentie en visuele kwaliteit op werkelijke spelgrootte. Leg de stijlkaart en een korte materiaal-/vormspecificatie vast. Laat de hoofdbeelden leidend zijn voor kwaliteit; behandel ze nog niet als vier richtingsvaste spelassets.

## Fase B — methodevergelijking op ÉÉN voorwerp
4. Kies uit de drie referenties het meest representatieve voorwerp en vergelijk twee routes, als tools beschikbaar zijn:
   A. **Echte 3D-geometrie** met zorgvuldig gemodelleerde vormen en hoogwaardige materialen, één scène en vier rotaties;
   B. **2D AI-/illustratieroute met gecontroleerde geometrie**: vier consistent gerichte beelden afgeleid van één vast objectmodel, bijvoorbeeld met geometry/depth/normal-conditioning als daadwerkelijk ondersteund. Alleen RGB-referenties of vier losse prompts tellen niet als bewezen geometriecontrole.
5. Maak een 4-aanzichten-contactblad per werkelijke route, plus een side-by-side met het oorspronkelijke hoofdbeeld. Registreer afwijkingen in vorm, onderdelen, kleuren, materiaal, licht, ankers en schaal. Geen AI-beeld in een hoek retoucheren om inconsistentie te verhullen.
6. Maak echte geïsoleerde kamer-/mobiele screenshots op 390, 768 en 1280 px, met 2:1-spelprojectie, originele catalogusfootprint en vloeranker. Lever PNG/WebP op 1280/640/320 en bronbestanden indien een route technisch slaagt. Geen wijzigingen aan productiecatalogus of saves.

## Beslispoort en verdere objecten
7. Visuele minimumscore per route: silhouet, materiaal, licht, detail en mobiele leesbaarheid >=4/5; geometrische consistentie 5/5; correcte ankers/footprint; geen clipping of witte alpha-randen. Beoordelingen van Codex zijn voorlopig; de gebruiker beslist visueel.
8. Bij GO: werk de andere twee representatieve voorwerpen uit met de gekozen methode en controleer dat gedeelde materialen, camera en exportrecept werkelijk herbruikbaar zijn. Bij NO-GO: stop na één object en lever een eerlijke vergelijking; maak geen volledige stijl met inferieure beelden.
9. Werk op basis van de praktijk de standaardopdracht uit `overdracht/rekenhuis-assetproductie/02-standaardopdracht-alle-stijlen.md` (in #399) bij tot een **voorgestelde v1.0** in deze branch, inclusief concrete meetresultaten. Een document is geen bewijs dat de methode schaalbaar is.

## Output en begrenzing
Werk in nieuwe onderzoeksmappen `bronnen/rekenhuis/retro-arcade-pilot/` en `overdracht/rekenhuis-retro-arcade-pilot/`. Lever een inventaris/manifest, echte referentiebeelden, prompts, bronnen, contactbladen, screenshots, scripts, testverslag, scorematrix en tijdregistratie. Als een tool ontbreekt: vermeld blokkade, claim geen beelden. Geen wijzigingen aan `site/`, prijzen, object-IDs, saves, publicatie, bestaande stijlen of andere PR's. **Niet mergen of publiceren.**

## Rapportage
Rapporteer na fase A eerst de drie echte hoofdbeelden en stijlplaat ter beoordeling; daarna fase B. De gebruiker heeft gevraagd een nieuwe stijl te genereren, dus blijf niet steken in een theoretisch plan: maak daadwerkelijk beelden wanneer beeldgeneratie beschikbaar is.
