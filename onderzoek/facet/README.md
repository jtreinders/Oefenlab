# Technische inventarisatie openbare Facet-examens

Onderzoek voor Oefenlab en Toetslab op 3 december 2026. Zie het [eindrapport](eindrapport.md), de [catalogus](catalogus/examens.md), het [ontwikkelplan](ontwikkelplan.md) en [gebruiksrechten](analyse/gebruiksrechten.md). Onder `onderzoek/` staat alleen onderzoek; de Plesk-uitvoer komt uit `site/`.

## Lokaal uitvoeren

Python 3.10+ met Playwright en Chromium. Python sluit aan op de bestaande Toetslab-browsertests. De browser leest de reacties op gewone klikken. Hij doet geen directe herhalingsverzoeken naar examendata-API's. De tool bewaart feitelijke catalogusvelden en gereduceerde proefwaarnemingen. De lokale cache is uitgesloten van Git. Controleer vooraf de actuele voorwaarden van het openbare portaal.

```sh
cd onderzoek/facet
python3 -m venv .venv
. .venv/bin/activate
python -m pip install playwright jsonschema
python -m playwright install chromium
tools/inventariseer-facet
tools/inventariseer-facet --proef 1
python -m unittest discover -s tests -v
```

Met `--browser /pad/naar/chromium` gebruikt de tool een bestaande installatie. Eén browser en één tab lopen de menugroepen en een optioneel aantal examens sequentieel af. Per menugroep en proefresultaat schrijft de tool een checkpoint. `--herhaal-fouten` probeert mislukte proefstarts opnieuw. `--refresh` ververst de catalogus en de gevraagde proef. Een fout bij een menugroep geeft exitcode 2 en staat in `.lokaal/cache/catalogus-fouten.json`. Een mislukte examenstart ontbreekt niet stilzwijgend, maar krijgt een fase en foutstatus in het proefbestand. Stop bij een gewijzigde toegangsvoorwaarde of een structurele toegangsbeperking.

De catalogus verschijnt in `.lokaal/export/`. Geef bij de opdrachten hieronder een `bron_id` uit `examens.json` op. De observatie-export is neutraal JSON. Een volwaardig examen dat voldoet aan het conceptschema staat in `voorbeelden/`.

```sh
tools/analyseer-examen .lokaal/export/proef.json "$BRON_ID"
tools/exporteer-examen .lokaal/export/examens.json .lokaal/export/proef.json "$BRON_ID" .lokaal/examenobservatie.json
```
