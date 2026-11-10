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

Na expliciete goedkeuring van de eerste ingebruikname zet de eigenaar repositoryvariabele `SFTP_PUBLICATIE_ACTIEF` op `true`. Daarna publiceert GitHub iedere merge naar `main` automatisch, na de basiscontrole en relevante appcontroles (inclusief browsers waar relevant). Handmatig herhalen: **Actions → Site publiceren via SFTP → Run workflow → main**.

Een korte onderbreking of tijdelijk gemengde versie tijdens upload is acceptabel. Opnieuw uitvoeren herstelt een onderbroken upload. Er wordt niets verwijderd; onbekende hostingbestanden blijven staan. De workflow controleert na afloop homepage, sitemap, versie en enkele labs via HTTP.

Eerste activering, instellingen en rollback via **Re-run all jobs** van een eerdere geslaagde publicatierun: zie [publicatieprocedure](overdracht/eenvoudige-sftp-publicatie/README.md). **SFTP-proefrun en diagnose** biedt alleen lezen. Zie ook [de workflowinventaris](overdracht/eenvoudige-sftp-publicatie/WORKFLOWS.md).

Een optioneel downloadpakket maak je via **Actions → Basiscontrole en downloadpakket → Run workflow → pakket**. Dit is een artifact van de gekozen commit en publiceert niets.

## Zo werk je eraan

- Elke wijziging komt binnen als een **pull request**: een voorstel met precies de gewijzigde bestanden en een uitleg.
- GitHub controleert elk voorstel automatisch met de lichte controles (zonder browser). Een groen vinkje betekent:
  geen fouten in de uitgevoerde afspraken- en modelcontroles. Relevante browsercontroles volgen na merge; de appworkflows zijn ook afzonderlijk handmatig te starten.
- Ben je tevreden, druk dan op **Merge pull request**. Dan staat het in `main`. Na de eenmalige activering volgen de geselecteerde controles en SFTP-publicatie automatisch.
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

### Downloadpakket

`python3 tools/maak-site-zip.py --uit /tmp/oefenlab-site.zip` maakt lokaal een pakket met commit en bestandscontrolegetallen. Actions kan dit als downloadbaar artifact bewaren. Het pakket is geen publicatiemethode en bewijst niet wat er online staat; de SFTP-publicatierun en HTTP-rooktest geven het publicatieresultaat.
