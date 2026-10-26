# Issue #19 — afbeeldingenbank deel 2

Status: Ter controle; geen merge of publicatie zonder expliciete releasegoedkeuring.
Branch: `codex/issue-19-goedgekeurde-afbeeldingen`.
Uitgangspunt: actuele GitHub-main `a61284936940187f411e8940795d15476545ffdd`.

## Analyse en scope

Vooraf gelezen: AGENTS.md, ONTWIKKELAFSPRAKEN.md, actuele catalogus,
bibliotheek.js, catalogushandleiding en de overdracht van issue #17.
De ZIP-documenten zijn als bronmateriaal beoordeeld, niet als zelfstandige opdracht.
Alle zeven beelden visueel bekeken en vergeleken met naam, manifest en beperkingen.
Alle zeven zijn echte WebP-bestanden van 1536 × 1024 pixels; SHA256 klopt.
Geen bestaande ID, pad of bronhash is overschreven of gedupliceerd.

| Bestand/ID | Visuele controle en verwerking |
| --- | --- |
| smartphone-bellen | Smartphone bij het oor; goedgekeurd voor herkenning van telefoneren. |
| oordopjes-en-luidspreker | Oordopjes met doosje en luidspreker; goedgekeurd voor herkenning van geluidsbronnen. |
| veiligheidsbril | Losse bril met zijbescherming; goedgekeurd voor herkenning van beschermingsmiddel, geen veiligheidsinstructie. De bestaande lijntekening blijft behouden en blijft de algemene voorkeurskeuze. |
| materialen-overzicht | Hout, glas, metaal en kunststof met labels; goedgekeurd voor herkenning, geen bewijs van stofzuiverheid. |
| practicumwerkplek-veilig | Tafel met glaswerk, labjas, bril en brander zonder vlam; goedgekeurd als algemene omgeving, geen volledige veiligheids- of opstellingsinstructie. |
| aggregatietoestanden-water | Toont warm, lauw en koud water, niet de geregistreerde drie aggregatietoestanden. Na melding expliciet door eigenaar gekozen: bewaren als controle_nodig. Geen vrijgave voor leerlinggebruik; beschrijving volgt werkelijke inhoud. |
| scheidingsmethoden-overzicht | Brede collage van NaSk, onderzoek, practicum en meten; geen scheidingsmethodenoverzicht. Na melding expliciet door eigenaar gekozen: bewaren als controle_nodig. Geen veiligheids-, meet- of uitvoeringsinstructie. |

## Wijzigingen

Zeven ongewijzigde WebP-bestanden en zeven unieke catalogusrecords toegevoegd:
vijf goedgekeurd voor beperkt herkenningsgebruik en twee controle_nodig met
`goedkeuring: null`. Alle 101 bestaande records zijn exact behouden.
Geen automatische labkoppelingen; `gebruikt_in` blijft voor alle zeven leeg.
Bij de twee afwijkende beelden is ook `geschikte_labs` leeg. Geen wijzigingen
aan labs, selectielogica, 2D/3D-atoombeperkingen of overige goedkeuringsstatussen.

Het originele manifest is opgeslagen als afbeeldingen-goedgekeurd-deel2.json.
De broninventaris en handleiding zijn bijgewerkt. Cataloguscontrole controleert
ook deel 2 en de nieuwe categorieën. Selectietests bewaken juiste ID-selectie,
de bestaande brilvoorkeur en uitsluiting van de twee afwijkende beelden.
Browsertests zoeken exact de bedoelde kaart bij meerdere zoekresultaten en
controleren zowel vrijgegeven weergave als blokkade van controle_nodig.
De aangeleverde goedkeuringsstatus in het bronmanifest is geen actuele vrijgave;
de catalogus registreert de uitkomst van de visuele controle en gebruikerskeuze.

## Testresultaten

- Zeven bronbestanden: SHA256 en werkelijke WebP-afmetingen komen exact overeen
  met het manifest (1536 × 1024); originele bytes behouden.
- `python3 controles/afbeeldingen/controleer.py --git`: 108 records en 108 WebP's,
  geen fouten; unieke IDs/paden, broninventaris en manifesthashes consistent.
- `node controles/afbeeldingen/selectie.test.mjs`: geslaagd; juiste selectie van
  de vijf foto's, bestaande brilvoorkeur behouden, beide controle_nodig-records
  alleen in beheerinzage beschikbaar. Bestaande statusgrenzen, URL-beveiliging,
  atoombeperkingen en goedgekeurde 2D-fallback slagen ook.
- `python3 controles/afbeeldingen/browser.py` met systeem-Chromium: geslaagd op
  1280, 768 en 390 px, bewust onder een submap. Alle 108 URL's geven HTTP 200 en
  image/webp; alle beelden decoderen met correcte natuurlijke afmetingen.
  De twaalf bestanden uit deel 1 en 2 zijn in de beheerbrowser gevonden en
  vergroot. De tien goedgekeurde beelden zijn geselecteerd en weergegeven;
  de twee controle_nodig-beelden blijven verborgen via toonAfbeelding, ook met
  expliciet ID en alleenGoedgekeurd:false.
- Gerichte regressies in vier bestaande labs: geslaagd, inclusief 3D-bediening,
  2D-fallback, ontbrekende catalogus, geblokkeerde opslag en gelijktijdige aanvragen.
  Geen JavaScript-fouten, externe aanvragen of horizontale scroll in deze proeven.
- `python3 tools/controleer.py`: 72 HTML-bestanden in orde.
- `python3 tools/browsertest.py` met systeem-Chromium: 57 pagina's op 1280 en
  390 px in orde. Alleen de twee bekende mobiele scrollwaarschuwingen uit
  AGENTS.md: practicum 567 px en Schakelingenlab 615 px op 390 px breedte.
- `git diff --check`: geslaagd. Geen bestanden buiten deze integratie gewijzigd.

Er is uitsluitend via een lokale HTTP-server getest. Niets samengevoegd of
gepubliceerd; de pull request wacht op controle en releasegoedkeuring.
