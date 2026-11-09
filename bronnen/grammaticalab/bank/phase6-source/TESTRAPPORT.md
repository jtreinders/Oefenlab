# Antwoordmodel- en regressietestrapport — brongeïnformeerde fase 6

## Resultaat

190 Node-tests geslaagd, inclusief negen nieuwe bronopdrachttests. De suite
behoudt de fase-5-audit van 100 teksten/900 modellen en de eerdere fase-6-tests.
De afzonderlijke DOM-simulatie slaagt voor de bestaande 27 oefencellen, een
volledige ronde, hints, selecties, meldingen, hervatten en geweigerde opslag,
plus de 27 nieuwe uitlegcellen, geopende voorbeeldontledingen en bewaarde
niveau-/onderwerpkeuze en feedback. Er is geen nieuwe runtime-afhankelijkheid.

De onafhankelijke tekstafleiding bevestigt 2.100 opgeslagen antwoordsets,
1.851 token-/woordsoortposities en 1.938 zinsdeelrollen. Geen verschillen of
onopgeloste ontledingsonzekerheden binnen deze gesloten eindset.

## Verschillen per grammaticaonderwerp

| Onderwerp | Gecontroleerde sets | Gelijk | Verschil |
|---|---:|---:|---:|
| wg | 200 | 200 | 0 |
| zn | 200 | 200 | 0 |
| lw | 200 | 200 | 0 |
| bn | 200 | 200 | 0 |
| vn | 200 | 200 | 0 |
| og | 200 | 200 | 0 |
| pv | 200 | 200 | 0 |
| lv | 200 | 200 | 0 |
| mv | 200 | 200 | 0 |
| nwg | 50 | 50 | 0 |
| vv | 50 | 50 | 0 |
| bwb | 50 | 50 | 0 |
| bvb | 50 | 50 | 0 |
| hoofdzin | 50 | 50 | 0 |
| bijzin | 50 | 50 | 0 |

De eerste negen onderwerpen worden op alle 200 teksten gecontroleerd, ook bij
lege antwoorden. De zes extra antwoordsoorten zijn uitsluitend van toepassing
op de 50 uitbreidingsrecords. Bij NG geeft OG het hele naamwoordelijk gezegde;
WG is daar afwezig. In een beknopte bijzin zijn PV en uitgedrukt onderwerp afwezig.
Een bijzin kan binnen het volledige hoofdzinonderwerp vallen, terwijl zijn lokale
woorden apart als deelzin zijn geannoteerd.

## Onafhankelijkheid en inhoudelijke grenzen

`reference.mjs` krijgt alleen een tekststring. Het maakt eigen tokenposities,
deelzinnen, woordsoorten en rollen. Het gebruikt de afzonderlijke lexicale
testreferentie, geen runtimelexicon, generator, annotatie- of antwoordmodule.
De vergelijking koppelt pas daarna referentieposities aan de vastgelegde token-ID's.
Ook lokale grenzen, deelzintypen en volledige BWB-functies worden vergeleken.
`answer-audit.json` bevat de beslissingen per ID en de verwachte antwoorden.

De parser is een tweede implementatie van dezelfde auteur. Dit is onafhankelijk
van de generatorafleiding, maar geen blinde tweede modelreview of externe docent.
Onbekende woorden worden geweigerd. De controle geldt niet voor willekeurige nieuwe
Nederlandse zinnen. Grammaticale overeenstemming zegt niets over natuurlijkheid:
zeven teksten blijven op dat onderdeel twijfelachtig en zijn uitgesloten van de
inhoudelijk aanvaarde reviewset. Er zijn geen nieuwe docentgoedkeuringen.

## Nieuwe regressiecontroles

- 27 uitlegcellen met twee eigen voorbeelden, herkennings-/toepassings-/redenervraag
  en inhoudelijke feedback voor ieder antwoordalternatief.
- Alle 60 kernconstructies blijven technisch en semantisch geldig in het kandidaatprofiel;
  alle nieuwe deelnemers/voorwerpen passen in de bestaande lexicale valentie.
- Ontbrekende of ongeldige antecedenten bij persoonlijke terugverwijzingen worden
  semantisch geweigerd. Een locatie buiten de vastgelegde situatie wordt eveneens geweigerd.
- Normaal jij wilt is geldig; verkeerde persoonscongruentie wordt geweigerd;
  klassieke jij wil blijft geldig en oude generatie blijft reproduceerbaar.
- Een bronkandidaat wordt ook na technische validatie niet geëxporteerd.
  De veiligheidswoordenbank en bestaande toelatingsregels blijven van kracht.
- 200 unieke teksten, geen identieke tekst in oudere kandidaatbanken; alle 27
  kerncellen en 60 constructies zijn vertegenwoordigd. De blinde selectie heeft
  50 unieke volledige ID's, hashes en herkomst, lege docentvelden en geen antwoorden
  of auteursoordelen. De antwoordsleutel staat apart.
- Onbekende referentiewoorden worden geweigerd; gewijzigde generatorantwoorden
  sturen de tekstreferentie niet. 2.100 sets worden rechtstreeks met die referentie vergeleken.
- Historische bestanden blijven bytegelijk. Reproductie van batch, audit en
  beoordelingsbestanden slaagt met --check, zonder iets te schrijven.

153/200 kandidaten passen in de bestaande automatische veiligheidswoordenbank;
47 vallen erbuiten en blijven geblokkeerd. De inhoudelijke veiligheidscontrole
van de auteur wordt niet als automatische of onafhankelijke veiligheidsvrijgave
gebruikt. Alle 200 blijven buiten de leerlingexport.

## Uitgevoerde opdrachten

Vanuit de repositoryroot:

```sh
node --test bronnen/grammaticalab/tests/*.test.mjs
node bronnen/grammaticalab/bank/phase6-source/generate.mjs --check
node bronnen/grammaticalab/bank/phase6-source/audit.mjs --check
node bronnen/grammaticalab/bank/phase6-source/review.mjs --check
GRAMMATICALAB_DOM_MODULE=/tmp/grammaticalab-dom/node_modules/linkedom/esm/index.js \
  node bronnen/grammaticalab/tests/bediening-dom.mjs
python3 tools/controleer.py
git diff --check
```

De DOM-simulatie gebruikt de al gedocumenteerde LinkeDOM-ontwikkeldependency buiten
de repository. Native details/summary biedt toetsenbordbediening zonder een extra
JavaScript-widget. De controller herstelt de focus op de controleknop of keuzelijst
na opnieuw tekenen. Feedback heeft tekst, symbool en een live-statusgebied;
markeringen gebruiken ook onderstreping en vet, niet uitsluitend kleur.
De nieuwe voorbeeldblokken gebruiken een maximale tekstbreedte en afbrekende tekst,
met bedieningsdoelen van minstens 44 px. De bestaande mobiele mediaregels blijven
behouden; er zijn geen vaste brede elementen toegevoegd.

Repositorycontrole: **Alles in orde**. Syntaxcontrole van de gewijzigde modules en
diffcontrole geslaagd. Geen browsertests conform AGENTS.md §3/§9: DOM-controle
bewijst geen echte mobiele layout, Safari, schermlezers of browserfocus. Bij een
latere expliciete browseropdracht: 390/1280 px, alle uitlegniveaus en uitbreidingen,
keyboardfocus na controle en tabwisseling, native voorbeeldontledingen, teruglink,
geen 404/externe verzoeken, herladen en geweigerde opslag. Dit draait niet vanzelf
via een publicatieclaim. PR blijft concept; hosting is niet aangeroepen.
