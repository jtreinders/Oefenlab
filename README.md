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
| `.github/workflows/` | De workflowbestanden voor controles, handmatige hulpmiddelen en publicatie. Daarnaast staan onder `.github/` acties, scripts en andere configuratie. |

`site/` bevat de publieke bestanden. `bronnen/` bevat niet automatisch de canonieke bron van elke app: raadpleeg de [applicatie-index](docs/APPLICATIE-INDEX.md) en bestaande `README.md`- of `BOUWEN.md`-bestanden voor de vastgestelde relatie tussen bron en uitvoer. Een builder kan alleen een deelbestand genereren; controleer daarom de genoemde outputbestanden.

## De site online zetten

Een merge naar `main` zet de site **vanzelf online** via SFTP. Elke nacht volgt een grondige controle. Zie `AGENTS.md` §3 en [publicatie en rollback](overdracht/eenvoudige-sftp-publicatie/README.md).

De ZIP in Plesk is alleen reserve: zie [handmatige Plesk-publicatie](overdracht/handmatige-plesk-publicatie.md). Er wordt nooit iets verwijderd: wat uit `main` is verdwenen, blijft online staan tot je het in Plesk weghaalt.

## Zo werk je eraan

- Elke wijziging komt binnen als een **pull request**: een voorstel met precies de gewijzigde bestanden en een uitleg.
- GitHub controleert elk voorstel automatisch met de lichte controles (zonder browser). Een groen vinkje betekent:
  geen fouten in de uitgevoerde controles. Welke appcontroles draaien staat bij de workflow; browsercontroles zijn afhankelijk van de workflowkeuze.
- Agents mergen zelf zodra de vereiste controles slagen. Een merge zet de wijziging vanzelf online.
- Iets toch niet goed? Bij de gemergde pull request staat de knop **Revert**. Na het mergen daarvan staat de vorige versie weer online.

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
