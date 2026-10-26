# PEM — screenshots van de werkende module

Gemaakt met `python bronnen/elektrochemielab/pem_browser.py` in Chromium. De PNG's zijn duurzame bestanden in PR #205, geen tijdelijk verlopende Actions-artifacts. De repository is privé: log in met een account dat repositorytoegang heeft. Alle vijf originele bestanden zijn na upload via de geauthenticeerde GitHub Contents API opgehaald en byte voor byte geverifieerd ([resultaat](download-results.json)). Downloadlinks verwijzen naar de werkbranch; de bestanden blijven na merge ook op de integratiebranch beschikbaar.

| Opname | Bekijken | Originele PNG downloaden |
| --- | --- | --- |
| Desktop 1440 — batterij/accu | [Beeld](desktop-accu.png) | [Download](https://github.com/jtreinders/Oefenlab/raw/refs/heads/codex/elektrochemielab-accu-brandstofcel-visualisatie/bronnen/elektrochemielab/screenshots/pem/desktop-accu.png) |
| Desktop 1440 — PEM tijdens animatie | [Beeld](desktop-pem-animatie.png) | [Download](https://github.com/jtreinders/Oefenlab/raw/refs/heads/codex/elektrochemielab-accu-brandstofcel-visualisatie/bronnen/elektrochemielab/screenshots/pem/desktop-pem-animatie.png) |
| Mobiel 390 — PEM tijdens animatie | [Beeld](mobiel-pem.png) | [Download](https://github.com/jtreinders/Oefenlab/raw/refs/heads/codex/elektrochemielab-accu-brandstofcel-visualisatie/bronnen/elektrochemielab/screenshots/pem/mobiel-pem.png) |
| Oefenen — vrije halfreacties | [Beeld](oefenen-halfreacties.png) | [Download](https://github.com/jtreinders/Oefenlab/raw/refs/heads/codex/elektrochemielab-accu-brandstofcel-visualisatie/bronnen/elektrochemielab/screenshots/pem/oefenen-halfreacties.png) |
| Oefenen — samengestelde examenberekening | [Beeld](oefenen-examenberekening.png) | [Download](https://github.com/jtreinders/Oefenlab/raw/refs/heads/codex/elektrochemielab-accu-brandstofcel-visualisatie/bronnen/elektrochemielab/screenshots/pem/oefenen-examenberekening.png) |

[Acceptatieresultaten](acceptance-results.json) · [Node-resultaten](node-tests.txt) · [SHA256-controlesommen](SHA256SUMS)

Lokaal bekijken: serveer de repositoryroot met `python -m http.server 8000` en open `http://localhost:8000/bronnen/elektrochemielab/energiebronnen-prototype.html`. De bronmodule gebruikt lokale stijlen en fonts onder `site/`.
