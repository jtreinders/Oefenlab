# Testrapport antwoordmodellen — fase 6

## Resultaat

181 Node-tests geslaagd: de bestaande suite met 175 tests en zes fase-6-tests.
De DOM-simulatie slaagt daarnaast voor de bestaande 27 onderwerp/niveaucellen,
een volledige oefenronde, selectie, hints, meldingen, tabwisseling, hervatten,
herladen en geweigerde opslag, plus alle 17 uitlegmodules met gemarkeerde
voorbeelden en fout-/goedfeedback. `python3 tools/controleer.py` meldt
**Alles in orde**. `git diff --check` en syntaxcontrole van `app.mjs` slagen.

## Wat de antwoordcontrole aantoont

- 120 uitbreidingszinnen hebben 195 deelzinnen. Per deelzin zijn negen rollen
  vergeleken met een tweede tekstgerichte implementatie: 1.755 rolvergelijkingen.
  Daarbij worden onderwerp, PV, WG, LV, MV, NWG, VV, BWB en BVB expliciet vergeleken,
  ook als zij afwezig zijn.
- De antwoordfunctie wordt per deelzin rechtstreeks aan deze rolreferentie
  getoetst. Een aparte kleine tekst-/rolregelcontrole bepaalt de vier geoefende
  woordsoorten. De hoofdzin- en bijzinselecties zijn nieuwe antwoordsoorten.
- De 120 zinnen hebben elk vijftien opgeslagen antwoordsets. Alle 1.800 sets
  doorlopen de bestaande exacte tokencontrole. De tests weigeren een onbekend
  token, ontbrekende verwachte tokens en waar mogelijk een extra echt zinstoken.
  Afwezigheid mag dus leeg zijn; een willekeurig woord aanklikken wordt afgekeurd.
- Gerichte regressies: passief onderwerp is geen LV; wordt + deelwoord is WG;
  naamwoordelijk gezegde bevat koppelwerkwoord én naamwoordelijk deel; daar is
  geen WG/LV; de beknopte bijzin heeft geen PV; impliciet onderwerp verwijst naar
  de hoofdzin; de betrekkelijke bijzin hoort bij het volledige onderwerp;
  voorzetselvoorwerp en plaatsbepaling krijgen verschillende antwoordsets.
- Dubbele token-ID's, ongeldige rollen/antwoorden, ongebonden verwijzingen,
  onbekende constructies/varianten en ontbrekende uitvoerder worden geweigerd.
- De 80 bestaande-generatorzinnen slagen voor de bestaande gesloten validator,
  antwoordconsistentie, semantiekregels en veiligheidsregels. Dit is geen nieuwe
  onafhankelijke referentieanalyse van hun 720 bestaande onderwerpmodellen.
- De fase-5-audit van de vastgezette 100 zinnen en hun 900 modellen blijft slagen,
  inclusief de eerdere 25 BWB-correcties. Behoudshashes van historische banken,
  beoordelingen, docentbesluiten en leerlingexport blijven correct.
- De nieuwe reviewtest controleert vijf oordelen per kandidaat, uitsluiting van
  alle twijfelgevallen uit de aanvaarde set, vijftig unieke selectierecords en
  uitsluitend lege docentvelden. Geen testgoedkeuring komt in echte bestanden.

## Reproductie

Vanuit de repositoryroot, zonder runtime-afhankelijkheden:

```sh
node bronnen/grammaticalab/bank/phase6/generate.mjs --check
node bronnen/grammaticalab/bank/phase6/review.mjs --check
node --test bronnen/grammaticalab/tests/*.test.mjs
python3 tools/controleer.py
git diff --check
```

Beide `--check`-opdrachten vergelijken bytegelijk en schrijven niets. Zonder
`--check` schrijven zij uitsluitend de nieuwe fase-6-artefacten. Seeds,
constructies en variantvolgorde staan vast. De rolreferentie importeert geen
generator, generatorlexicon of antwoordfunctie.

DOM-simulatie gebruikt alleen een tijdelijke ontwikkeldependency buiten de
repository, zoals al beschreven in de Grammaticlab-README:

```sh
GRAMMATICALAB_DOM_MODULE=/tmp/grammaticalab-dom/node_modules/linkedom/esm/index.js \
  node bronnen/grammaticalab/tests/bediening-dom.mjs
```

De oude DOM-fixture vroeg via de gebalanceerde generator 2.400 zinnen en liep
vóór het starten van de controller vast: na 240.000 pogingen waren 584 zinnen
geaccepteerd. De test maakt nu rechtstreeks veertig deterministische voorstellen
per bestaande constructie en verwijdert dubbele teksten. Deze synthetische
fixtures krijgen uitsluitend in het testproces goedkeuring. De generator en
zijn spreidingsregels zijn niet gewijzigd of omzeild voor echte banken.

## Grenzen

De tekstgerichte referentie, vakinhoudelijke controle en implementatie zijn van
dezelfde auteur. Dit is geen blinde tweede modelreview of docentgoedkeuring en
geen bewijs voor willekeurige Nederlandse constructies buiten de gesloten scope.
Een geslaagd antwoordmodel maakt een onnatuurlijke zin niet geschikt: de 36
inhoudelijke twijfelgevallen blijven uitgesloten van de aanvaarde reviewset.

93/200 zinnen passen in de bestaande veiligheidswoordenbank. De andere 107 zijn
inhoudelijk op veiligheid gelezen, maar blijven door de bestaande automatische
exportpoort geblokkeerd. Er zijn geen veiligheidsregels versoepeld.

Geen browsertests uitgevoerd conform AGENTS.md §3/§9. De DOM-simulatie bewijst
geen layout, focusgedrag in een echte browser, Safari of schermlezertoegankelijkheid.
Bij een afzonderlijk toegestane browsercontrole horen: alle 17 modules, feedback
en tabbehoud, toetsenbord, 390/1280 px, geen externe verzoeken/404's en herladen.
Hosting en publicatie zijn niet aangeroepen; PR blijft concept.
