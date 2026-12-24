# Franse literatuur: tijdlijn en stromingen

Het lab staat in `site/frans/literatuur/` en heeft geen bouwstap.

| Bestand | Wat |
|---|---|
| `gegevens.js` | stromingen, gebeurtenissen, schrijvers en werken, uitlegverhaal |
| `vragen.js` | maakt de oefenvragen |
| `app.js` | bediening en tijdlijn |
| `beelden.js`, `beeld/bronnen.csv` | beelden met bron |
| `audio/` | uitspraak van namen en titels (Piper, Siwis) |

```sh
node --test bronnen/frans-literatuur/vragen.test.mjs
node bronnen/frans-literatuur/bouw-audio.mjs --check
```

- **Meer dan één goede stroming:** zet de tweede mogelijkheid in `ook` (schrijver of gebeurtenis) of `niet` (kenmerk). Die komt dan niet als fout antwoord in een vraag.
- **Jaartallen:** levensjaren vergeleken met Wikidata op 24-12-2026. Voor Charles d'Orléans en Nicolas Mathieu gaf Wikidata geen treffer. Ook voor een deel van de werken was er geen treffer; die jaartallen komen uit algemene kennis. Er was geen tegenspraak met de lijst, behalve dat *Meursault, contre-enquête* in Algerije in 2013 en in Frankrijk in 2014 verscheen.
- **Teksten:** eigen omschrijvingen, geen citaten uit werken.
