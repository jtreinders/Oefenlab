> Actuele herstelronde: zie [herstel-overdracht.md](herstel-overdracht.md) en [acceptatie.md](acceptatie.md). .001/.010 zijn als bron hersteld maar blijven buiten activering. De integratieselectie blijft acht IDs; productie blijft 52/2.7.0. Oudere bevindingen hieronder beschrijven de eerdere bronhead.

> Actuele acceptatieronde 28 oktober: lees [acceptatie.md](acceptatie.md) voor de definitieve selectie (acht GO, .001/.010 NO-GO), [voorstel-rk-m-002.md](voorstel-rk-m-002.md) voor open schatten en [integratievoorstel.md](integratievoorstel.md) voor de voorwaardelijke vervolgstap. Productiebasis: 52 actief, 2.7.0. Oudere tellingen en voorlopige adviezen hieronder zijn historisch. Vrijgavestatus en werkelijk uitgevoerde tests staan in acceptatie-overdracht.md.

> Actuele aanvulling 28 oktober: .001 heeft nu ook instrumentkeuze en conceptuele tieropbouw. .002 gebruikt referentiekeuze en situatieschattingen; open zelfstandig schatten blijft NO-GO. Er zijn 375 voorbeeldcellen. Zie de herbeoordeling in kritische-review.md en hercontrole-20261028.txt. Oudere aantallen en adviezen hieronder beschrijven de oorspronkelijke ronde.

# Rekenlab 4E — zelfstandige meetmakers

Concept voor beoordeling. Elf bestaande ontwerpbank-IDs, **geen activering**.
Alleen deze bronmap wordt toegevoegd. Productie blijft op basis-main 2.5.0 met
42 actieve vaardigheden; `rk.v.008` blijft inactief. Geen wijzigingen onder site/.

```js
import {generate,publicQuestion,feedback,hint,explain} from './index.mjs';
const q=generate({skillId:'rk.m.006',tier:3,variant:'invullen',structure:'omzetten',seed:42});
const leerling=publicQuestion(q); // antwoordvorm en expliciete gevraagde eenheid
const hulp=hint(q,1);            // bewust opgevraagde hulp
const uitslag=feedback(q,'540000');
const uitleg=explain(q);         // pas na antwoord of opgevraagde uitleg tonen
```

Tiers 1–5, unsigned 32-bit seeds, optionele context 0/1 en inhoudsdimensie uit
`skills[id].structures`. Onbekende waarden worden geweigerd. Dezelfde parameters
geven hetzelfde model. Ontwerpversie 0.1.0 is geen ondersteunde productiesessie.
De bestaande RNG, rationale kern en centrale check bepalen alle antwoorden en
scores. Er is geen adaptieve engine, sessieopslag of beloning in deze map.
De façade verduidelijkt uitsluitend de feedback bij een eenheid in het vaste
getalveld; zij verandert de centrale score niet.

`publicQuestion` bevat alleen zichtbare tekst, invoerinstructie, opties of vaste
eenheid en een ondoorzichtige vraag-ID. Oplossingen, foutpatronen, hints en
inhoudssleutels blijven intern. Dit is geen beveiligde toetsomgeving.
Getalvelden vragen uitsluitend een getal in de vaste eenheid. Een antwoord met
een eenheidssuffix wordt afgewezen, ook als dat suffix de juiste eenheid is.
Geen stilzwijgende omzetting van een antwoord in een andere eenheid.

## Lokaal reproduceren

Vanuit de repositoryroot (Node met ondersteuning voor `--test-isolation=none`):

```sh
node --test --test-isolation=none bronnen/rekenlab/bouwronde4e/tests/generatoren.test.mjs
node bronnen/rekenlab/bouwronde4e/voorbeelden.mjs
node --test --test-isolation=none bronnen/rekenlab/tests/model.test.mjs
node --test --test-isolation=none bronnen/rekenhuis/tests/model.test.mjs
python3 tools/controleer.py
python3 bronnen/rekenlab/bouw-browser.py --check
python3 bronnen/rekenlab/bouwronde1a/bouw.py --check
```

Standaard 625 seeds × 360 cellen = 225.000 onafhankelijke controles.
`REKENLAB_4E_N` mag alleen een ontwikkelrun verkorten. Het orakel importeert
geen makers, centrale rekenkern of corrector; het leest openbare tekst en
rekent met eigen BigInt-breuken en onafhankelijk afgeleide eenheidsrelaties.
Een seedcontrole is niet automatisch een unieke zichtbare opgave. De log
rapporteert per ID de werkelijke unieke prompts binnen de massatest.

Lees [didactisch ontwerp](didactisch-ontwerp.md), [dekking](dekkingsmatrix.md),
[overlap](overlapmatrix.md), [360 voorbeelden](voorbeelden.md),
[testverslag](testverslag.md), [kritische review](kritische-review.md) en
[overdracht](overdracht.md). De voorbeelden zijn materiaal voor docentreview;
geen docentacceptatie, leerlingacceptatie of formele 1F/2F-dekking geclaimd.
