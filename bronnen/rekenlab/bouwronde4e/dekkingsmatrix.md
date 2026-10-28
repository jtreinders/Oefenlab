# Dekkingsmatrix 4E

Let op: de API noemt inhoudsdimensies `structures`. Lengte/massa/inhoud en materiaalnamen zijn inhoudsspreiding, geen drie nieuwe denkhandelingen. De bewijsinterpretatie hieronder is leidend. Context, tier en keuzeletter vormen nooit nieuw bewijs.

| ID | Varianten/handelingen | Inhoudsdimensies | Cellen over 5 tiers |
|---|---|---|---|
| rk.m.001 | grootheid, eenheid, instrument | lengte, massa, inhoud | 45 |
| rk.m.002 | referentie, bandbreedte | lengte, massa, inhoud | 30 |
| rk.m.003 | invullen, fout-herstellen | omzetten, samenvoegen, verschil | 30 |
| rk.m.004 | invullen, fout-herstellen | omzetten, samenvoegen, verschil | 30 |
| rk.m.005 | invullen, fout-herstellen | omzetten, samenvoegen, verschil | 30 |
| rk.m.006 | invullen, fout-herstellen | omzetten, samenvoegen, verschil | 30 |
| rk.m.007 | invullen, fout-herstellen | omzetten, samenvoegen, verschil | 30 |
| rk.m.010 | interval, instrument | lengte, massa, inhoud | 30 |
| rk.m.021 | omzetten-en-duur, terugrekenen-en-eindtijd | eenheden, uurgrens, middernacht | 30 |
| rk.v.024 | afstand, reistijd, snelheid | km-min, m-min, m-s | 45 |
| rk.v.025 | kosten, hoeveelheid, tarief | massa, inhoud, lengte | 45 |

Totaal 375 cellen. De massatest gebruikt 625 seeds per cel: 234375 controles. Dit zijn geen evenzoveel unieke opgaven. Zie hercontrole-20261028.txt voor werkelijke aantallen.

## Inhoudelijke bewijsgrenzen

- .001: grootheid, expliciet afgesproken rapportage-eenheid en instrument onderscheiden. Hogere tiers vragen bruikbaar bereik en meetstap en een specifiek meetdoel. Drie domeinen geven spreiding. Geen omrekenbewijs of bewijs van fysieke instrumentbediening.
- .002: zelf een bruikbare referentie kiezen en een aannemelijke bandbreedte herkennen, zonder gegeven vermenigvuldigingsfactor. Hogere tiers vragen delen, meerdere referenties en grenscombinatie. Keuzeherkenning bewijst geen open schatantwoord. Geen exact meetbewijs of zelfstandige procentcredit.
- .003–007: omzetten, twee maten samenvoegen en verschil na gelijknamig maken; daarnaast zelf invullen versus een foutantwoord verbeteren via keuze. Die keuze is herkenning, geen geschreven uitleg.
- .010: T1–T3 afrondinterval en bereik/resolutie; T4 combineert afronding met foutgrens of leidt resolutie af; T5 bepaalt verschilintervallen en zekerheid of combineert twee afrondfouten bij instrumentkeuze. Grootheden zijn spreiding. Geen fysieke meetvaardigheid.
- .021: eenheden in beide richtingen, duur en eindtijd bepalen; uurgrens en middernacht zijn relevante tijdstructuren. Voor eenheden zijn de varianten twee richtingen, geen verschillende klokvragen.
- .024: afstand, tijd en snelheid bepalen; km/min, m/min en m/s zijn echt verschillende noodzakelijke eenheidsroutes.
- .025: kosten, hoeveelheid en tarief; kg/g, l/ml en m/cm zijn inhoudsspreiding met verschillende conversiefactoren, geen drie algemene evenredigheidsconstructen.

## Advies voor G2 na integratie

Eis spreiding van primaire handelingen en conversierichtingen. Eis bij .006/.007 dimensionele factoren en de literbrug, bij .021 beide klokgrenzen en de inverse eenheidsrichting, bij .024 alle drie onbekenden met gemengde eenheden. Bij .025 moet omzetting noodzakelijk blijven: zonder omzetting is dit al .004. Ontwerp geen minStructures op basis van alleen het aantal exports. MinContents en aantallen eerste antwoorden pas na kalibratie bepalen.
