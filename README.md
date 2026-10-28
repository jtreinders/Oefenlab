# Oefenlab – jtreinders.nl

Zelfgemaakte oefenapps voor wiskunde, natuurkunde, scheikunde, biologie, aardrijkskunde en Engels.
Alles werkt direct in de browser, zonder account. Leerlinggegevens gaan nergens heen.

## Wat staat waar

| Map of bestand | Wat het is |
|---|---|
| `site/` | De website zelf. Dit is precies wat in `httpdocs` bij Mijndomein staat. |
| `site/onderdelen.js` | De lijst met vakken, onderwerpen en tegels op de startpagina. |
| `AGENTS.md` | De afspraken voor iedereen die aan de site werkt: Claude, Codex, ChatGPT. |
| `CLAUDE.md` | Verwijst Claude naar `AGENTS.md`. |
| `tools/` | Controles: `controleer.py` (afspraken) en `browsertest.py` (elke pagina openen in een browser). |
| `bronnen/` | Broncode waaruit een app gebouwd wordt (nu: het Ecosysteemlab). Komt niet online. |
| `.github/workflows/` | Wat GitHub automatisch doet: controleren, 's nachts publiceren en de zip maken. |

## De site online zetten

1. Ga in deze repository naar **Releases** → **Laatste versie van de site**.
2. Download `oefenlab-site.zip`. GitHub maakt die vanzelf opnieuw na elke geslaagde nachtpublicatie.
   Nu meteen een zip nodig? **Actions** → **Controle en zip** → **Run workflow** (vanaf `main`).
3. Plesk bij Mijndomein → **Bestanden** → map `httpdocs` → zip uploaden → **Bestanden uitpakken**.
4. Ga naar jtreinders.nl en ververs met Ctrl+F5.

### Of: automatisch publiceren vanuit GitHub

- Zeg in Claude: **"publiceer de site"**. Claude start dan de publicatie en meldt het resultaat.
- Zelf: **Actions** → **Publicatie Mijndomein** → **Run workflow**.
  - `proefrun-site`: laat alleen zien wat er zou veranderen. Er wordt niets geüpload.
  - `publiceer-site` met bevestiging `PUBLICEREN`: zet nieuwe en gewijzigde bestanden online.
- Er wordt nooit iets verwijderd. Overschreven bestanden staan 7 dagen als reservekopie bij de run (`reservekopie-site`).
- Een merge publiceert niet meteen. Elke avond om 23:00 publiceert GitHub vanzelf, maar alleen als alle controles slagen.

## Zo werk je eraan

- Elke wijziging komt binnen als een **pull request**: een voorstel met precies de gewijzigde bestanden en een uitleg.
- GitHub controleert elk voorstel automatisch met de lichte controles (zonder browser). Een groen vinkje betekent:
  geen fouten in de afspraken en de rekenmodellen. De browsertests draaien 's nachts, vóór het publiceren.
- Ben je tevreden, druk dan op **Merge pull request**. Dan staat het in `main`. 's Nachts volgen de browsertests,
  de publicatie en een nieuwe zip.
- Iets toch niet goed? Bij de gemergde pull request staat de knop **Revert**. Die zet alles terug.

Een losse zip uit een chat die niet in deze repository werkt? Geef die aan Claude in een sessie op deze repository,
met de vraag hem in te bouwen. Claude maakt er dan een pull request van.

## Afspraken in het kort

Zie `AGENTS.md` voor alles. De belangrijkste punten:

- Gewone html/css/js, geen bouwstap. Niets laden van andere sites.
- Elke app gebruikt `gedeeld/oefenlab.css` en `terug.js`, heeft `lang="nl"` en is altijd licht.
- Tabbladen heten Oefenen · Vrij proberen · Uitleg.
- Bestaande bestanden niet hernoemen of verplaatsen: er zijn links naar gedeeld.
- Oefentoetsen komen in het Toetslab, niet als losse tegel.

### Site-ZIP met versienummer

Maak lokaal het volledige Plesk-pakket met `python3 tools/maak-site-zip.py --uit /tmp/oefenlab-site.zip`.
De ZIP bevat direct `index.html`, de vakmappen en `versie.json`; upload dus de inhoud rechtstreeks naar `httpdocs`.
`versie.json` vermeldt de Git-commit, eventuele lokale wijzigingen en een SHA-256-controlegetal per sitebestand.
Na uitpakken kun je `versie.json` op de website vergelijken met die uit de ZIP. Dat controleert de pakketversie;
voor zekerheid over alle bestanden moet ook de bestandsinhoud overeenkomen met de controlegetallen.
Het maken of downloaden van dit pakket publiceert niets. GitHub bouwt de release uitsluitend vanaf `main` na geslaagde controles.
