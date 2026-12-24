# Oefenlab – jtreinders.nl

Zelfgemaakte oefenapps voor wiskunde, natuurkunde, scheikunde, biologie, aardrijkskunde en Engels.
Alles werkt direct in de browser, zonder account. Leerlinggegevens gaan nergens heen.

## Wat staat waar

| Map of bestand | Wat het is |
|---|---|
| `site/` | De website zelf. Dit is precies wat in `httpdocs` bij Mijndomein staat. |
| `site/onderdelen.js` | De lijst met vakken, onderwerpen en tegels op de startpagina. |
| `AGENTS.md` | De afspraken voor iedereen die aan de site werkt: Claude, Codex, ChatGPT. |
| `LABSTIJL.md` | De aanvullende vormgevings- en interactieafspraken voor labs. |
| `CLAUDE.md` | Verwijst Claude naar `AGENTS.md`. |
| `bronnen/` | Broncode en bouw- of testbestanden voor apps en prototypes, onder meer Rekenlab, Rekenhuis, Toetslab, Amfolyten, Buffers, Ecosysteemlab en Grammaticalab. Een deel wordt naar `site/` gebouwd; deze map komt niet online. |
| `overdracht/` | Projectoverdrachten, ontwerpstukken, rapporten en historische resultaten. Komt niet online. |
| `tools/` | Algemene hulpprogramma's, waaronder `controleer.py` en `browsertest.py`. |
| `controles/` | Controles en inventaris voor de afbeeldingenbibliotheek; geen websitebestanden. |
| `docs/` | Onderhoudsindexen en uitleg bij de repository; komt niet online. |
| `.github/workflows/` | De 11 workflowbestanden voor controles, handmatige hulpmiddelen en publicatie. Daarnaast staan onder `.github/` acties, scripts en andere configuratie. |

`site/` bevat de publieke bestanden. `bronnen/` bevat niet automatisch de canonieke bron van elke app: raadpleeg de [applicatie-index](docs/APPLICATIE-INDEX.md) en bestaande `README.md`- of `BOUWEN.md`-bestanden voor de vastgestelde relatie tussen bron en uitvoer. Een builder kan alleen een deelbestand genereren; controleer daarom de genoemde outputbestanden.

## De site online zetten

Publiceren gebeurt **handmatig met een ZIP in Plesk** (besluit van 29-11-2026). Een merge naar `main` publiceert de site niet. Start **Actions → Basiscontrole en downloadpakket → Run workflow** op `main` met *pakket* aan, download het artifact en pak de binnenste `oefenlab-site.zip` uit in `httpdocs`. Controleer daarna `/versie.json`. Zie [handmatige Plesk-publicatie](overdracht/handmatige-plesk-publicatie.md).

Uitpakken verwijdert geen bestanden: wat uit `main` is verdwenen, blijft online staan tot je het in Plesk weghaalt. De SFTP-workflows zijn buiten gebruik.

Een optioneel downloadpakket maak je via **Actions → Basiscontrole en downloadpakket → Run workflow → pakket**. Dit is een artifact van de gekozen commit en publiceert niets.

## Zo werk je eraan

- Elke wijziging komt binnen als een **pull request**: een voorstel met precies de gewijzigde bestanden en een uitleg.
- GitHub controleert elk voorstel automatisch met de lichte controles (zonder browser). Een groen vinkje betekent:
  geen fouten in de uitgevoerde controles. Welke appcontroles draaien staat bij de workflow; browsercontroles zijn afhankelijk van de workflowkeuze.
- Ben je tevreden, druk dan op **Merge pull request**. Dan staat het in `main`. Controles draaien volgens hun workflow; publiceren blijft een afzonderlijke handmatige stap.
- Een merge publiceert niet automatisch. Publiceer alleen met het pakket in Plesk; zie [De site online zetten](#de-site-online-zetten).
- Iets toch niet goed? Bij de gemergde pull request staat de knop **Revert**. Die zet alles terug.

Een losse zip uit een chat die niet in deze repository werkt? Geef die aan Claude in een sessie op deze repository,
met de vraag hem in te bouwen. Claude maakt er dan een pull request van.

## Afspraken in het kort

Zie `AGENTS.md` voor alles. De belangrijkste punten:

- Gewone html/css/js, geen bouwstap. Niets laden van andere sites.
- Elke app gebruikt `gedeeld/oefenlab.css` en `terug.js`, heeft `lang="nl"` en is altijd licht.
- Tabbladen heten Vrij proberen · Uitleg · Oefenen (in deze volgorde).
- Bestaande bestanden niet hernoemen of verplaatsen: er zijn links naar gedeeld.
- Oefentoetsen komen in het Toetslab, niet als losse tegel.
- Volg bij nieuwe of gewijzigde simulaties de [simulatiestandaard](docs/SIMULATIESTANDAARD.md).
- De site wordt regelmatig als geheel nagekeken: zie [audits](docs/audits/README.md) voor de lijst, de standaarden, het rooster en het logboek.

Voor bouw-, test- en catalogusdetails: [applicatie-index](docs/APPLICATIE-INDEX.md),
[testen](docs/TESTEN.md), [homepagecatalogus](docs/HOMEPAGE-CATALOGUS.md) en
[bron-outputcontrole](docs/BRON-OUTPUT-CONTROLE.md). De [overdracht-index](docs/OVERDRACHT-INDEX.md)
ordent projectdocumentatie zonder de originele stukken te vervangen.

### Downloadpakket

`python3 tools/maak-site-zip.py --uit /tmp/oefenlab-site.zip` maakt lokaal een pakket met commit en bestandscontrolegetallen. Actions kan dit als downloadbaar artifact bewaren. Het pakket is geen publicatiemethode en bewijst niet wat er online staat; de SFTP-publicatierun en HTTP-rooktest geven het publicatieresultaat.
