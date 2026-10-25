# Productie-integratie 4A

De vier makers zijn via `runtime.mjs` aangesloten op module Verhoudingen in
Rekenlab 2.4.0 (40 actieve vaardigheden). De zelfstandige API hieronder houdt
haar ontwerpversie 0.1.0. Zie [de integratieoverdracht](../../../overdracht/rekenlab-bouwronde4a-integratie.md)
voor activering, historische sessies, G2-beleid en testresultaten. Onderstaande
niet-activeringsstatus beschrijft uitsluitend de oorspronkelijke generatorronde #178.

# Verhoudingen — zelfstandige makers, bouwronde 4A

Niet geactiveerd. Basis: main `7f3dc08b1d06a95b471890c795eea410b15ff662`.
Ontwerp #175 was op 24 oktober 2026 open/draft, niet gemergd; gelezen vanaf
`docs/rekenlab-bouwronde4a-verhoudingen` op `ed4aaa6`. Geen afhankelijkheid van
code uit die branch. Alleen deze map is toegevoegd; productie blijft 2.3.0 / 36 vaardigheden.

```js
import {generate,publicQuestion,feedback,explain,skills,coverageKeys} from './index.mjs';
const q=generate({skillId:'rk.v.004',tier:3,variant:'direct',seed:17});
const zichtbaar=publicQuestion(q);
const resultaat=feedback(q,'2;6');
// explain(q) pas tonen na een antwoordpoging.
```

`seed` is een unsigned 32-bit geheel getal, tier 1–5. Onbekende parameters worden
geweigerd. Optioneel `context:0|1` wisselt de verpakking zonder nieuwe inhoud.
`0.1.0` is uitsluitend een ontwerpversie, geen ondersteunde productiesessie.
De export heeft dezelfde privé/publieke scheiding als eerdere makers.
Het bestaande centrale `check()` bepaalt alle scores. Bij samengestelde
foutvoorbeelden wordt dezelfde corrector nogmaals gebruikt voor een vermoedelijke
foutcode; die presentatie verandert de oorspronkelijke score niet.

Elke maker heeft vijf tiers en twee varianten, beschreven in
[dekkingsmatrix.md](dekkingsmatrix.md). [voorbeelden.md](voorbeelden.md) bevat alle
40 combinaties met antwoorden, drie hints en uitleg. Opnieuw maken:

```sh
node bronnen/rekenlab/bouwronde4a/voorbeelden.mjs
node --test --test-isolation=none bronnen/rekenlab/bouwronde4a/tests/generatoren.test.mjs
```

Standaard 2.000 seeds per combinatie: 80.000 basisvragen, elk opnieuw gegenereerd
en met een andere context gemaakt. `VERHOUDING_N` kan een kortere ontwikkelrun
kiezen; die vervangt de volledige controle niet. Zie testresultaten.txt voor
werkelijk uitgevoerde regressies. `tests/orakel.mjs` importeert geen maker of
rationale kern: het leest zichtbare Nederlandse tekst en gebruikt eigen BigInt
kruisproducten en breukparen. Geen floatingpoint als rekenorakel. Kleine gehele
parameters en selectie gebruiken Number; antwoorden gebruiken de bestaande
rationale kern. Getalantwoorden mogen exacte breuken zijn.

## Inhoud en foutpatronen

- .001: relatie kiezen en referentiegroep bepalen. Bij deel-geheel moet het
  geheel uit aantallen worden afgeleid; tier 5 sluit een aanwezige kleur uit.
  Fouten: deel-deel als geheel, geheel als deel, verwisselde volgorde/referentie.
- .002: gelijkwaardige of juist afwijkende verhouding kiezen. Fouten:
  gelijke verschillen optellen, één deel schalen, een gelijke verhouding afwijzen.
  Tier 3 gebruikt verschillende gehele schaalfactoren; tier 4 een factor 3/2;
  tier 5 dezelfde relatie in tienden. Kruisproducten geven een exacte controle.
- .003: ontbrekende waarden of de schaalfactor bepalen in een verhoudingstabel. Tiers: vermenigvuldigen, delen,
  via een tussenwaarde (factor 3/2), twee onbekenden met verschillende factoren en niet-gehele
  factor. Fout: verschilregel. Een correcte eindwaarde bewijst niet welke
  tussenstap de leerling werkelijk gebruikte.
- .004: directe en omgekeerde eenheidsrichting, in prijzen, recepten en afstand
  per tijd. Altijd twee waarden: per eenheid én gevraagd aantal. Tiers voegen
  halve/algemene rationale eenheidswaarden, niet-veelvouden, halve gevraagde
  eenheden en een omgekeerde vraagrichting toe. Fouten: eenheid omgekeerd,
  niet doorgeschaald; een los eindantwoord wordt afgewezen. Een verplichte
  tussenwaarde bewijst nog niet de feitelijk gebruikte mentale strategie.

Inhoudssleutels bevatten alleen taakrelevante getallen en handeling; context en
keuzeletters tellen niet als nieuwe inhoud. Dekkingssleutels komen uit gesloten
exports. De varianten van .004 verschillen in rekenrichting, niet in verhaalnaam.
Alleen het primaire skill-ID staat in evidenceSkills. Geen credit voor b.quantity,
geen breuk-van-hoeveelheid-opgaven en geen nieuwe harde voorkennisblokkades.
Hints/verbeteringen leveren bij latere integratie geen zelfstandig eerste bewijs.

## Overdracht voor integratie naar 40

Advies: één aparte gezamenlijke integratie-PR na docentbeoordeling van deze
40 voorbeelden en de dekkingsmatrix. Neem pas dan een besluit over de nieuwe
productieversie; verander historische cohorten of hun seeds niet.

1. Registreer vier IDs, module en varianten in de actuele runtime. Ontwerp een
   expliciet cohort voor de vier nieuwe doelen; oude sessies blijven op hun
   versie/cohort. Geen nieuw opslag- of resultaatcontract nodig veronderstellen.
2. Gebruik de bestaande bouwroute voor mjs/JS. Pas taal/presentatie gericht aan:
   tabellen krijgen echte gelabelde cellen; .004 twee gelabelde velden met de
   centrale sequence-controle, geen los eindantwoord. De huidige tekstpresentatie
   is een makercontract, geen afgeronde mobiele interface.
3. Laat G1-voorkennis taakgericht beoordelen; niet-actieve bank-IDs blokkeren
   niets. Stel G2-dekking afzonderlijk inhoudelijk vast; deze dekkingskeys zijn
   geen automatische minStructures-policy. Behoud G3-herhaling en eerste feiten.
4. Test historische versies, saves, tien eerste antwoorden, hints, export 1.0,
   Rekenhuis-ontvangst/ontdubbeling, touch/toetsenbord en Chromium/WebKit.
5. Neem open fase-3A-punten D01–D05 mee als afzonderlijke besluiten. De gemelde
   geslaagde leerlingproef vervangt de ontbrekende formele observatiegegevens niet.

## Open punten en grenzen

Inhoudelijk: docentacceptatie van tiers, inverse eenheden (kilogram per euro),
B1-taal en hints; fysieke PO-/vmbo-proef en normering ontbreken. Sommige hogere
tiers bevatten basisankers; tiers zijn geen garantie dat elk item moeilijker is.
Eenheidsrichtingen en verhoudingstabellen kunnen rekenkundig hetzelfde feit
gebruiken: geef bij integratie nooit dubbele beheersingscredit voor één antwoord.

Technisch: nog geen registry, workeradapter, runtimeversiecohort, mobiele
antwoordvelden of G2-policy voor deze IDs; bewust uitgesteld tot integratie.
De nieuwe makersuite wordt lokaal expliciet gedraaid; bestaande workflows zijn
volgens opdracht niet gewijzigd. Voeg haar bij integratie aan de bestaande
modelverzamelaar toe. De statische worker is geen beveiligde toetsgrens.
Deze ronde blijft draft ter inhoudelijke beoordeling; geen merge/publicatie.
