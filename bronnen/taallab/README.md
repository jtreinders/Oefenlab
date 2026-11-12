# Taallab — kleine grammaticalabs voor de vreemde talen (proef: Engels)

Eén onderdeel per lab. De app staat in `site/engels/grammatica/`:

| Bestand | Wat |
|---|---|
| `taallab.js`, `taallab.css` | de motor: Oefenen (drie stappen), Vrij proberen, Uitleg |
| `<lab>.html` | de pagina; `<body data-vak="engels" data-lab="<lab>" data-taal="en">` |
| `<lab>.js` | uitleg, regels en zinnen van dat lab |

Notatie van een zin: aanklikken `She [is] my sister.||regel`; kiezen en invullen `I ___ from Spain.|am|regel` (bij kiezen eventueel `|optie1,optie2`).
Meer goede antwoorden scheid je met `/`. Elke stap heeft 30 zinnen.

```sh
node bronnen/taallab/controleer-zinnen.mjs   # antwoord past bij de regel, één gat per zin, opties kloppen
python3 tools/controleer.py
```

De zinnen zijn voor Oefenlab geschreven (AI-assistent) en nog niet door een docent Engels nagekeken.
Plan en volgorde voor Frans en Duits: projectdocument `claude/taallabs-voorstel.md`. Bij uitbreiding naar meer vakken
verhuist de motor naar `site/gedeeld/` (akkoord JT, 12-11-2026).
