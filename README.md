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
| `.github/workflows/` | Wat GitHub automatisch doet: controleren, na merge publiceren (na eenmalige activering) en handmatig een zip maken. |

## De site online zetten

Na expliciete goedkeuring van de eerste ingebruikname zet de eigenaar repositoryvariabele `SFTP_PUBLICATIE_ACTIEF` op `true`. Daarna publiceert GitHub iedere merge naar `main` automatisch, na de bestaande snelle bouw- en modelcontroles. Handmatig herhalen: **Actions → Site publiceren via SFTP → Run workflow → main**.

Een korte onderbreking of tijdelijk gemengde versie tijdens upload is acceptabel. Opnieuw uitvoeren herstelt een onderbroken upload. Er wordt niets verwijderd; onbekende hostingbestanden blijven staan. De workflow controleert na afloop homepage, sitemap, versie en enkele labs via HTTP.

Eerste activering, instellingen en rollback via **Re-run all jobs** van een eerdere geslaagde publicatierun: zie [publicatieprocedure](overdracht/eenvoudige-sftp-publicatie/README.md). **Publicatie Mijndomein** biedt alleen nog diagnose en proefrun. De oude nachtcron blijft uit.

Een losse zip maken kan via **Actions → Controle en zip → Run workflow → main**. De releasezip wordt niet meer na iedere publicatie vernieuwd; controleer de commit voordat je een zip gebruikt.

## Zo werk je eraan

- Elke wijziging komt binnen als een **pull request**: een voorstel met precies de gewijzigde bestanden en een uitleg.
- GitHub controleert elk voorstel automatisch met de lichte controles (zonder browser). Een groen vinkje betekent:
  geen fouten in de uitgevoerde afspraken- en modelcontroles. Browsercontroles starten alleen afzonderlijk met de hand.
- Ben je tevreden, druk dan op **Merge pull request**. Dan staat het in `main`. Na de eenmalige activering volgen de snelle controles en SFTP-publicatie automatisch.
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
