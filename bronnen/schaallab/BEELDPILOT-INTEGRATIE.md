# Schaallab — resterende stap: vier WebP-bestanden toevoegen

De vier goedgekeurde AI-gegenereerde proefbeelden staan in het eerder aan de gebruiker geleverde pakket `schaallab-beeldpilot-4-objecten.zip`. Dit pakket is **niet** automatisch onderdeel van GitHub. De vier binaire bestanden mogen pas als geïntegreerd worden beschouwd als zij op de ontwikkelbranch staan en de browsertests zijn uitgevoerd.

## Uitvoering door Codex met toegang tot het ZIP-bestand

1. Werk op `feat/schaallab-zoom-prototype`; haal eerst de nieuwste wijzigingen op.
2. Plaats `schaallab-beeldpilot-4-objecten.zip` in een tijdelijke lokale map (niet committen).
3. Voer uit vanuit de repositoryroot:

```sh
python3 bronnen/schaallab/importeer-beeldpilot.py /pad/naar/schaallab-beeldpilot-4-objecten.zip
git add bronnen/schaallab/assets/{aarde,rode-bloedcel,voetbal,jupiter}.webp
git commit -m "Voeg vier transparante WebP-proefbeelden toe aan Schaallab"
python3 tools/controleer.py
node --test bronnen/schaallab/tests/schaal.test.mjs
cd bronnen/schaallab/tests
npm ci
npx playwright install chromium firefox webkit
npm test
```

4. Maak screenshots van elk object op desktop en mobiel. Controleer of de browser daadwerkelijk `.webp` laadt en niet terugvalt op `.svg`.
5. Controleer de wetenschappelijke maatvoering en afbeeldingscredits. De beelden zijn illustraties, geen NASA-foto's of microscoopopnamen.
6. Leg de testresultaten vast in `TESTRAPPORT.md`, inclusief commit-SHA en eventuele afwijkingen.

## Acceptatie

- Alle vier `.webp`-bestanden bestaan in de GitHub-branch.
- De browser laadt alle vier zonder 404, consolefouten of SVG-fallback.
- De oorspronkelijke vier SVG's blijven aanwezig als terugvaloptie.
- De tests zijn uitgevoerd; niet alleen voorbereid.
- PR #624 blijft concept; geen merge of publicatie.

**Let op:** de ZIP is alleen beschikbaar in de chat-/werkruimte waar hij is gemaakt. GitHub kan deze niet zelfstandig ophalen. Als Codex geen toegang tot het ZIP-bestand heeft, moet het pakket expliciet aan de Codex-werkruimte worden toegevoegd.
