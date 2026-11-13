# Vergelijking GitHub Actions per URL, methode en user-agent

Alle cellen: oud → nieuw. Beide metingen IPv4; geen redirects. Nieuwe status 200 betekent hier **geen bewezen correcte inhoud**: alle 80 antwoorden hebben content-type text/html.

| URL / methode | Gewoon | ChatGPT-User | OAI-SearchBot | PerplexityBot | Bingbot |
|---|---|---|---|---|---|
| https://jtreinders.nl/ · GET | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 |
| https://jtreinders.nl/ · HEAD | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 |
| https://jtreinders.nl/robots.txt · GET | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 |
| https://jtreinders.nl/robots.txt · HEAD | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 |
| https://jtreinders.nl/sitemap.xml · GET | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 |
| https://jtreinders.nl/sitemap.xml · HEAD | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 |
| https://jtreinders.nl/versie.json · GET | 403 → 200 | 403 → 200 | 403 → 200 | 403 → 200 | 403 → 200 |
| https://jtreinders.nl/versie.json · HEAD | 403 → 200 | 403 → 200 | 403 → 200 | 403 → 200 | 429 → 200 |
| https://www.jtreinders.nl/ · GET | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 | 429 → 200 |
| https://www.jtreinders.nl/ · HEAD | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 | 429 → 200 |
| https://www.jtreinders.nl/robots.txt · GET | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 |
| https://www.jtreinders.nl/robots.txt · HEAD | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 |
| https://www.jtreinders.nl/sitemap.xml · GET | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 |
| https://www.jtreinders.nl/sitemap.xml · HEAD | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 | 200 → 200 |
| https://www.jtreinders.nl/versie.json · GET | 403 → 200 | 403 → 200 | 403 → 200 | 403 → 200 | 429 → 200 |
| https://www.jtreinders.nl/versie.json · HEAD | 403 → 200 | 403 → 200 | 403 → 200 | 403 → 200 | 429 → 200 |
