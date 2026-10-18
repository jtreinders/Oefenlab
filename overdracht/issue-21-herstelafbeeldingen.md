# Issue #21 — herstel van twee verkeerd gekoppelde beelden

Status: Ter controle; geen merge of publicatie zonder toestemming eigenaar.
Branch: `codex/issue-21-herstelafbeeldingen`.
Basis: actuele GitHub-main `f99914d`, inclusief samengevoegde PR #20.

Vooraf gelezen: actuele AGENTS.md, ONTWIKKELAFSPRAKEN.md, centrale catalogus,
bibliotheek.js, catalogushandleiding en batch-2-registratie. Instructies in de
ZIP zijn als bronmateriaal beoordeeld; de gebruikersopdracht en issue #21 bepalen
de scope. Geen andere beelden of labs gewijzigd.

## Visuele controle

Beide daadwerkelijke WebP-bestanden zijn geopend en visueel bekeken.
- Water: drie kolommen vast (ijs), vloeibaar (water) en gasvormig (waterdamp),
  H₂O-molecuulmodellen en afzonderlijke aanwijzingen voor onzichtbare damp bij de
  keteltuit en zichtbare gecondenseerde vloeibare druppeltjes verderop.
  Inhoudelijke beperking: de algemene tekst over deeltjesafstand in vast en
  vloeibaar water is misleidend voor ijs; ijs is minder dicht dan vloeibaar water.
  De exacte door eigenaar goedgekeurde afbeelding is behouden. Het verplichte
  bijschrift benoemt de beperking; niet voor exacte dichtheden of modelafstanden.
- Scheidingsmethoden: precies zes getitelde vakken met filtreren, bezinken en
  afgieten, destilleren, indampen, extraheren en magnetische scheiding. Geen
  decanteren, zeven of extra uitleg toegevoegd. Alleen overzicht/herkenning,
  geen uitvoerings-, veiligheids- of opstellingsinstructie.

## Bestanden en herkomst

De twee WebP's zijn byte voor byte uit de herstel-ZIP overgenomen op de bestaande
paden. IDs en aantal records (108) blijven gelijk. Alleen deze twee records zijn
nu goedgekeurd. Onderwerp, categorie, beschrijving, bijschrift, zoektermen,
voorkeur (10), bronregistratie en goedkeuringsgrondslag volgen de herstelversies.
`gebruikt_in` en `geschikte_labs` blijven leeg; er is geen nieuwe labkoppeling.
Alle 106 overige records, labs, selectielogica en atoombeperkingen zijn behouden.
Oude beelden blijven beschikbaar in Git-historie, niet in de actuele leerlingselectie.

| ID | SHA256 daadwerkelijke WebP | Afmetingen |
| --- | --- | --- |
| aggregatietoestanden-water | d8378d74d5d1e9a619a28463840a68ff112d16c5a3707a37f2dc18822e29d8b8 | 1536 × 1024 |
| scheidingsmethoden-overzicht | 6111f0f65a1b5ba3f7cacc3a19a33cac8e7636f144360f585be439a92ffe48f2 | 1536 × 1024 |

Alle WebP-hashes en werkelijke afmetingen komen overeen met het herstelmanifest.
De oorspronkelijke PNG-bestanden zijn niet aangeleverd. Hun namen en bronhashes
zijn uit het manifest geregistreerd, zonder te claimen dat de PNG-hashes onafhankelijk
zijn geverifieerd. De WebP-hashes zijn wel aan de daadwerkelijke bestanden getoetst.
Het originele herstelmanifest is bewaard als afbeeldingen-batch3-herstel.json;
de controle gebruikt dit voor deze twee paden boven het historische deel-2-manifest.
De inventaris bewaart de vervangen bronregistratie en actuele WebP-hash.

## Testresultaten

- JSON/paden/inventaris en `python3 controles/afbeeldingen/controleer.py --git`:
  108 records en 108 WebP-bestanden, geen fouten. De herstelhashes zijn leidend.
- `node controles/afbeeldingen/selectie.test.mjs`: geslaagd. De twee geselecteerde
  bestanden hebben exact de herstelhash, verschillend van de oude batch-2-bytes.
  Ook bij deze IDs blokkeert controle_nodig/afgekeurd nog steeds. Bestaande
  statusgrenzen, URL-beveiliging, brilvoorkeur en 2D/3D-fallback slagen.
- `python3 controles/afbeeldingen/browser.py` met systeem-Chromium: geslaagd op
  1280, 768 en 390 px, ook onder een submap. Alle 108 URL's geven HTTP 200,
  image/webp en correcte natuurlijke afmetingen. Alle twaalf aanleveringen
  uit deel 1–3 zijn gevonden en vergroot. De herstelbeelden worden door
  toonAfbeelding met type vergelijking geselecteerd en gedecodeerd.
- De vier bestaande labintegraties, 3D-bediening, goedgekeurde 2D-fallback,
  ontbrekende catalogus, geblokkeerde opslag en gelijktijdige aanvragen slagen.
  Geen JS-fouten, externe aanvragen of horizontale scroll in de gerichte proeven.
- `python3 tools/controleer.py`: 72 HTML-bestanden in orde.
- `python3 tools/browsertest.py` met systeem-Chromium: 57 pagina's op desktop en
  mobiel in orde. Alleen de twee bekende scrollwaarschuwingen uit AGENTS.md:
  practicum 567 px en Schakelingenlab 615 px bij 390 px schermbreedte.
- `git diff --check`: geslaagd. Alle 106 overige catalogusrecords zijn één op één
  vergeleken met de basiscommit en exact behouden.

Tests gebruiken uitsluitend lokale HTTP-servers. Geen merge of publicatie uitgevoerd.
De volledige diff en deze resultaten worden in de pull request ter controle aangeboden.
