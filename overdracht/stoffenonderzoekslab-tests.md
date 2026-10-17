# Testrapport Stoffenonderzoekslab

Uitgevoerd op 17 oktober 2026, met Chromium 151 (Playwright) en software-WebGL (SwiftShader).

| Controle | Uitkomst |
|---|---|
| `tests/model.mjs` | Geslaagd: eenheden, balkvolume, dichtheid, filtratie, thermische uitzetting, leerdoelconfiguraties en 909 onderdompelposities met volumebehoud |
| `tests/browser.cjs` | Geslaagd: 226 schermen/vragen; alle 18 leerdoelen in complete rondes; alle modules, tabs, experimentkeuzes en 2D/3D-schakelaars |
| Resoluties | 1280 × 900 en 390 × 800; geen horizontale overloop |
| Kernproeven | Onbekende stoffen, vijf veiligheidssituaties, vier mengsels, vier filtraties, alcohol, weegschaal/tarra, drie maatcilinderschalen, balk, drie onderdompelvoorwerpen, zes omrekenrichtingen, vergelijking, dichtheidsberekening, drijven/zweven/zinken, verwarmen |
| Browserconsole en netwerk | 0 JavaScript-fouten, 0 ontbrekende runtimebestanden, 0 externe runtimeverzoeken |
| Opslag | Voortgang blijft na herladen; de app opent en werkt bij geblokkeerde localStorage |
| WebGL-fallback | Alle WebGL-contexttypen geblokkeerd; 2D blijft zichtbaar en bruikbaar met melding |
| Animatie zonder verminderde beweging | Geslaagd: beweging, pauze, hervatten, opnieuw, behoud bij 2D/3D, uitleg pauzeren |
| Toegankelijkheid | Toetsenbordfocus 3 px; tabpijltjes, native invoer en alternatieven voor slepen/draaien. Geen volledige schermlezeraudit uitgevoerd |
| Bouwen | Gecontroleerd; publicatiebestanden zijn uit de geleverde bron opgebouwd |

De machineleesbare uitkomst staat in `stoffenonderzoekslab-testresultaten.json`. De zes beelden staan in `stoffenonderzoekslab-beelden/`.

## Controle van de gehele repository

De wijziging is gebaseerd op `main` commit `95b68f8` (inclusief de inmiddels samengevoegde reparatie van 3D en bediening). Alleen de nieuwe app, documentatie, kaartafbeelding en één extra kaartblok worden toegevoegd.

`tools/controleer.py` is lokaal uitgevoerd. De lokaal opgehaalde repository mist uitsluitend het bestaande bestand `natuurkunde/straling/animatie.html`: het GitHub-uitleesgereedschap levert voor dit grote bestand geen inhoud. Daardoor meldde de lokale volledige controle één ontbrekend bestaand bestand, buiten deze wijziging. Er zijn geen lokale fouten voor het nieuwe lab. Het bestand is aantoonbaar aanwezig op `main`; het wordt niet gewijzigd, nagemaakt of omzeild. De GitHub-PR-controle draait op een volledige checkout en is daarom de volledige sitecontrole.

Niet getest: fysieke telefoon, Chromebook, digibord, echte leerlingen of een volledige WCAG-audit. De simulaties zijn vereenvoudigd zoals beschreven in de overdracht.
