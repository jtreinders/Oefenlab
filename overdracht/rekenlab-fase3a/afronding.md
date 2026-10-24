# Afronding PR #174 en resterende onzekerheden

24 oktober 2026. Vervolgopdracht: bestaande PR gereed zetten, GitHub Actions onderzoeken en uitsluitend bij groene relevante controles, zonder conflicten en binnen AGENTS.md §3 mergen. De actuele integratiestatus en runlinks staan bij [PR #174](https://github.com/jtreinders/Oefenlab/pull/174). Dit is geen toestemming voor nieuwe leerlingfunctionaliteit of handmatige publicatie.

## Scopecontrole

Actuele main bij controle: `afdab62ad38952c2e5b7464efe6a610e73f26eae`. De volledige diff bevat uitsluitend acceptatietests, diagnostiek, documentatie en synthetische controlevoorbeelden/beelden. `site/`, generators, G1/G2/G3, opslag, resultaatcontract, Rekenhuis, workflows, gedeelde bestanden en overige apps zijn ongewijzigd. De gehele `site`-Gitboom is gelijk aan main: `e2701f465fa1e96500bc7bb04f50fa2c3bc0a847`.

De 180 synthetische routes / 3.960 antwoorden en 2.275 orakelgevallen zijn opnieuw geslaagd. De gegenereerde bestanden zijn bytegelijk aan de vorige oplevering. Ook de 85 eerder vastgelegde runtimehashes passen nog exact bij de checkout en main. De algemene lokale controle slaagt (97 HTML-bestanden). De open PR's #162, #171, #172 en #173 zijn geïnventariseerd; geen is een noodzakelijke voorganger. Met name de nog open Rekenhuis-uitbreiding #172 wordt niet in deze leerlingproef verondersteld.

## Gerichte technische correctie: wachten op de derde hint

De aanvullende lokale decimalenproef op de oorspronkelijke PR-commit `c43ce402ea438966d11d3fbab5106ebbcfc24dd5` reproduceerde een time-out na een hint:

- Chromium, 390 px; rk.g.037, tier 1, variant `vergelijken`, seed `1013905113`, verwacht antwoord `<`.
- De vraag bleef onbeantwoord en `helped=true`. Feedback toonde de derde hint: “Maak de getallen even lang door nullen achteraan toe te voegen. Bijvoorbeeld 0,7 = 0,70.”
- `Practice.hint()` begrenst `hintLevel` op 2. Die waarde staat na de tweede hint al op 2. De test klikte vervolgens de derde hint en wachtte op `hintLevel === 2`; die voorwaarde was dus onmiddellijk waar.
- De test kon daardoor Controleer indrukken vóór de lopende hintactie klaar was. De app voorkomt gelijktijdige acties met `busy`; de te vroeg ingediende testactie werd niet verwerkt. De hint verscheen, maar er kwam terecht geen resultaatmelding voor een niet-verwerkte indiening.

Oorzakelijke proef: in alleen de testcontext zijn uitgaande workerverzoeken met methode `hint` 250 ms vertraagd. De oude test faalt daarmee op dezelfde vraag. De gecorrigeerde test slaagt onder dezelfde vertraging: 64 vaardigheid/tier/variantgevallen en twee volledige reeksen van tien, inclusief geholpen antwoord, verbetering, export/import, beloning, retry en herladen; geen console-/netwerkfouten.

Correctie in `bronnen/rekenlab/tests/browser-decimals.cjs`: bewaar de tekst van de tweede hint, wacht na de derde klik op veranderde zichtbare feedback en controleer de exacte derde hinttekst. Controleer daarna ook dat het opgeslagen hintniveau 2 blijft. De 15 seconden, muntverwachtingen, eerste-antwoordeisen en alle overige criteria blijven gelijk. Er is geen vaste wachttijd aan de eigenlijke test toegevoegd en geen productcode aangepast.

De gecontroleerde vertraging is uitsluitend een lokale diagnose-injectie; zij zit niet in de app of de gewone test. Reproduceren vanuit de repositoryroot (Node + Playwright + systeem-Chromium):

```sh
REKENLAB_PORT=8103 REKENLAB_BROWSER=/usr/bin/chromium REKENLAB_ENGINE=chromium REKENLAB_WIDTHS=390 node <<'JS'
const fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const file=path.resolve('bronnen/rekenlab/tests/browser-decimals.cjs');
let source=fs.readFileSync(file,'utf8');
// Voor de oorspronkelijke test: vervang bovenstaande regel door:
// let source=require('node:child_process').execFileSync('git',
//  ['show','c43ce402ea438966d11d3fbab5106ebbcfc24dd5:bronnen/rekenlab/tests/browser-decimals.cjs'],{encoding:'utf8'});
source=source.replace('pg.setDefaultTimeout(15000);',`pg.setDefaultTimeout(15000);await ctx.addInitScript(()=>{const Original=window.Worker;window.Worker=class extends Original{postMessage(message,...rest){if(message?.method==='hint')setTimeout(()=>super.postMessage(message,...rest),250);else super.postMessage(message,...rest);}};});`);
const test=new Module(file,module);test.filename=file;
test.paths=Module._nodeModulePaths(path.dirname(file));test._compile(source,file);
JS
```

De volledige gewone Chromium-matrix wordt vóór de push opnieuw uitgevoerd op 375/390/430/1280 px. De definitieve lokale uitvoer staat onderaan [testresultaten.txt](testresultaten.txt). GitHub voert na de push de bestaande relevante controles opnieuw uit; de merge vereist groene controles op de definitieve PR-commit. De bestaande workflows zijn niet aangepast. De losse fase-3A-acceptatie en decimalensuite staan niet als afzonderlijke stappen in die workflows en zijn daarom ook lokaal expliciet uitgevoerd.

## Wat onzeker blijft

- De allereerste time-out uit de oorspronkelijke oplevering had geen concrete opgavediagnose. De nu bewezen testfout verklaart een opnieuw waargenomen fout met dezelfde verschijnselen; de allereerste gebeurtenis kan niet met zekerheid retrospectief aan die oorzaak worden gekoppeld. Het oorspronkelijke foutlog blijft ongewijzigd bewaard. Een nieuwe blokkade betekent opnieuw onderzoeken en de betrokken proefroute stoppen.
- Geen fysieke tablet-/telefoonproef, echte leerlingobservatie, schermlezerproef of volledige Safari/Firefox-controle. De reguliere GitHub Rekenlab-workflow bevat wel mobiele en antwoordvormproeven met Chromium/WebKit; dat vervangt geen specifieke decimalenmatrix op WebKit en geen echte apparaatproef. De eerdere lokale WebKit-beperking blijft als historische waarneming in het eerste testverslag staan.
- De didactische aandachtspunten D01–D05 en de beperkte betekenis van “beheerst” blijven voorstellen/meetgrenzen. Geen hints, vragen, drempels, beloningen of generatoren zijn hiervoor aangepast. Munten bewijzen geen zelfstandigheid; mondelinge hulp blijft een aparte docentobservatie.
- De hashvergelijking van productie is een gedateerde steekproef van uitvoerbare bestanden; controleer die opnieuw op de proefdag. Een merge van dit pakket verandert de leerlingapp niet. De bestaande nachtworkflow blijft intact; er is geen handmatige publicatie gestart.

Het oordeel blijft beperkt GO voor ongeveer vijf begeleide proefplaatsen op de geteste Chromium-route. Voor verbreding blijven de criteria uit [bevindingen.md](bevindingen.md) van kracht. De leerlingproef gebruikt de bestaande [Rekenlab-app](https://jtreinders.nl/wiskunde/rekenlab/), zonder accounts of nieuwe gegevensverzameling.
