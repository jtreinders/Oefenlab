# Issue #17 — vijf goedgekeurde afbeeldingen

Status: Ter controle; releasegoedkeuring van eigenaar afwachten.
Branch: `codex/issue-17-goedgekeurde-afbeeldingen`.
Uitgangspunt: actuele `main`, commit `c0cbd2b28f49991509b9fe532d3123da8d21deba`.

De actuele GitHub-bestanden, AGENTS.md en ONTWIKKELAFSPRAKEN.md zijn vooraf gelezen.
De inhoud van de ZIP's is als aangeleverde bron beoordeeld. Het integratiescript
is gereviewd en niet uitgevoerd: het registreert geen broninventaris, vult een
niet onderbouwde licentie in en houdt geen rekening met de bestaande maatcontrole.

## Wijzigingen

- Vijf WebP-bestanden ongewijzigd in de centrale afbeeldingenbank geplaatst.
- Vijf unieke catalogusrecords toegevoegd: gasbrander-vlamstanden,
  fietsband-oppompen, leerling-natuurkundig-onderzoek, rolmaat-foto en
  liniaal-schaalverdeling-foto. Alle 96 bestaande records zijn exact behouden.
- Het originele manifest opgeslagen in afbeeldingen-goedgekeurd-deel1.json;
  vijf bronnen toegevoegd aan controles/afbeeldingen/inventaris.json.
- Cataloguscontrole uitgebreid met de drie nieuwe categorieën en exacte
  manifesthashes/afmetingen voor uitsluitend deze vijf grotere originelen.
- Selectie- en browsertests uitgebreid voor deze vijf beelden; bestaande
  browseraantallen volgen nu de cataloguslengte.
- Catalogushandleiding bijgewerkt met herkomst en gebruiksbeperkingen.

Geen labcode of centrale selectielogica gewijzigd. Geen bulkgoedkeuring,
nieuwe generatie, atoomherbeoordeling, merge of publicatie uitgevoerd.
`gebruikt_in` blijft leeg: beschikbaarheid in de bank is geen nieuwe labkoppeling.

## Controle

- Beide ZIP's bevatten dezelfde vijf WebP-bestanden; alle vijf SHA256-hashes
  komen overeen met beide manifesten. Werkelijk WebP-formaat en afmetingen gecontroleerd.
- JSON, unieke IDs/paden, broninventaris en alle 101 catalogusbestanden: geslaagd.
- Selectie op ID en onderwerp/categorie/type, goedkeuringsgrens,
  URL-beveiliging, 3D-atoombeperking en goedgekeurde 2D-fallback: geslaagd.
- Chromium op 1280, 768 en 390 pixels: alle vijf beelden gefilterd en vergroot,
  via toonAfbeelding geselecteerd en daadwerkelijk gedecodeerd; alle 101 beelden
  geven HTTP 200, image/webp en correcte natuurlijke afmetingen.
- Bestaande vier labintegraties, 3D-bediening, ontbrekende catalogus,
  geblokkeerde localStorage, gelijktijdige aanvragen en statusomzeiling: geslaagd.
  Geen JavaScript-fouten, externe aanvragen of horizontale scroll in deze proeven.
- `python3 tools/controleer.py`: alle 72 HTML-bestanden in orde.
- `python3 tools/browsertest.py` met aanwezige systeem-Chromium: 57 pagina's
  op 1280 en 390 pixels in orde, zonder JavaScript-fouten, ontbrekende bestanden
  of externe aanvragen. Twee bekende waarschuwingen: practicum is 567 px en
  Schakelingenlab 615 px breed op 390 px; beide uitzonderingen staan in AGENTS.md.
- `git diff --check`: geslaagd. Alle catalogusbeelden staan in de Git-index.

De browserproeven gebruiken alleen een lokale HTTP-server; er is niets gepubliceerd.
De GitHub-verbinding via lokale Git faalde op de proxy; de actuele branch en PR
zijn daarom via de beschikbare GitHub-koppeling voorbereid.
