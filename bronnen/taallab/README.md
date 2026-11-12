# Taallab — kleine grammaticalabs voor Engels, Frans en Duits

Eén onderdeel per lab, voor de onderbouw. Elk lab heeft Oefenen (drie stappen: aanklikken, kiezen, invullen),
Vrij proberen en Uitleg.

| Bestand | Wat |
|---|---|
| `site/gedeeld/taallab.js`, `taallab.css` | de motor, gedeeld door alle taallabs |
| `site/<vak>/grammatica/<lab>.html` | de pagina, **gebouwd** door `bouw.py` (niet met de hand aanpassen) |
| `site/<vak>/grammatica/<lab>.js` | uitleg, regels en zinnen van dat lab (met de hand geschreven) |
| `bronnen/taallab/bouw.py` | lijst van alle labs; bouwt de pagina's |
| `bronnen/taallab/controleer-zinnen.mjs` | controleert de zinnen tegen vervoegingstabellen |

```sh
python3 bronnen/taallab/bouw.py            # pagina's bouwen (of --check)
node bronnen/taallab/controleer-zinnen.mjs # zinnen controleren
python3 tools/controleer.py
```

## Notatie van een zin

- Aanklikken: `She [is] my sister.||regel` (meer woorden tussen haken mag).
- Kiezen en invullen: `I ___ from Spain.|am|regel`. Bij kiezen eventueel eigen keuzes: `|play,plays`.
- Een gat mag aan een woord vastzitten: `J'___ un chien.|ai|je`.
- Twee gaten: `Ich ___ um sieben Uhr ___. (aufstehen)|stehe+auf|split`. De leerling typt de twee woorden met een spatie.
- Meer goede antwoorden: `a/b`.
- Elke stap heeft minstens 20 zinnen (de eerste vijftien labs 30). De `regel` verwijst naar `regels` in hetzelfde bestand; die tekst staat in de feedback.

## Een lab toevoegen

1. Schrijf `site/<vak>/grammatica/<lab>.js` (kopieer een bestaand lab).
2. Zet het lab in `LABS` in `bouw.py` en bouw.
3. Voeg in `controleer-zinnen.mjs` bij `VERWACHT` een controle toe als het antwoord uit een tabel af te leiden is.
4. Tegel in `site/onderdelen.js` en kaartplaatje `site/img/<vak>-<lab>.jpg` (480 × 240, het beeld uit Uitleg).

## Grenzen

- De zinnen zijn voor Oefenlab geschreven met een AI-assistent en nog niet door een vakdocent nagekeken.
  De automatische controle vangt een fout antwoord, niet een onnatuurlijke zin.
- Bij zelfstandige naamwoorden staat het geslacht erbij, (m), (v), (o) of (mv): het lab oefent de regel, niet de woordenschat.
- Er is nog geen vierde oefenvorm *zet in volgorde* (nodig voor woordvolgorde).
- Plan en volgorde van alle labs: projectdocument `claude/taallabs-voorstel.md`.
