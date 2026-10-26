> Integratie-update 23 oktober 2026: de makers zijn aangesloten in bouwronde 2c. Zie `overdracht/rekenlab-bouwronde2c.md` voor de actuele runtime, bewijskeuzes en tests. De oorspronkelijke oplevering hieronder blijft als historie behouden.

# Rekenlab bouwronde 2b

Drie zelfstandige ontwerpgeneratoren, **niet geactiveerd**. Alleen deze map is
nieuw. De website, 28 actieve vaardigheden, engine, G1/G2/G3, voortgang,
resultaatcontract 1.0, Rekenhuis en actieve generatorversie 2.2.0 zijn ongewijzigd.

```js
import {generate, publicQuestion, feedback, explain, skills, coverageKeys}
  from './index.mjs';
const q = generate({skillId:'rk.g.041', tier:2, variant:'exact', seed:42});
const leerlingvraag = publicQuestion(q);
const beoordeling = feedback(q, '1,5');
// explain(q) alleen tonen na de antwoordpoging.
```

`generate` accepteert een skillId, tier 1–5, een gehele unsigned 32-bit seed en
optioneel een variant. Zonder variant bepaalt de seed de variant. De uitvoer
volgt de bestaande vraagvorm: antwoordmodel en foutpatronen blijven privé.
`publicQuestion` gebruikt de bestaande centrale functie en past uitsluitend de
losse decimale antwoordinstructie aan. `feedback` roept de bestaande `check()` aan
en voegt alleen feedbacktekst toe bij nieuwe foutcodes; het bepaalt geen score.
`explain`, `skills`, `coverageKeys`, `foutpatronen`, `generatorId`,
`generatorVersion` en `status` zijn exports voor de latere adapter.

`0.1.0` is een lokale ontwerpversie, geen nieuw ondersteunde engineversie.
Deze makers leveren geen geldig runtime-beheersingsbewijs. Gebruik de ruwe
modules niet rechtstreeks in de productieapp.

## Inhoud

Alle tiers bevatten alle varianten. Complexiteit zit in plaatswaarde,
representatie, inverse bewerking en exacte of afgeronde uitvoering; tiers zijn
geen leerjaren. Eenvoudige ankers kunnen op hogere tiers terugkomen.

| Vaardigheid | Varianten | Tiers 1 → 5 |
| --- | --- | --- |
| g.040 | product, missing, estimate, context | geheel × tienden; twee tienden onder 1; honderdsten × tienden; ongelijke schalen; twee honderdstengetallen |
| g.041 | exact, round, context | decimaal : geheel; geheel : tienden; twee decimalen met geheel quotiënt; niet-geheel quotiënt; duizendsten en ongelijke schalen |
| g.043 | to-decimal, to-fraction, equivalent, approximate | halven/vijfden/tienden; kwarten/twintigsten; achtsten/veertigsten; zestienden/vijfentwintigsten; honderdvijfentwintigsten/tachtigsten en aantallen boven 1 |

G.040 gebruikt lengte, geld en verfhoeveelheden. Geldvragen hebben hoogstens
twee decimalen in de exacte prijs. `estimate` vraagt een eenduidige benadering:
het product afronden op een heel getal, zonder de factoren tussentijds af te
ronden. Dit toetst ordecontrole met één bepaald antwoord; het bewijst niet dat
de leerling spontaan een schatstrategie kiest. Vermenigvuldigen met een factor
onder 1 wordt expliciet uitgelegd.

G.041 construeert exacte delingen vanuit quotiënt × deler; geen deling door nul.
`round` wisselt van gehele naar decimale dividenden en delers. Het aantal
gevraagde decimalen is respectievelijk 1, 1, 2, 2 en 3. Ook als een gekozen
getallenpaar exact uitkomt, blijft de afrondingsopdracht eenduidig. In de context
mag een deel van een portie voorkomen: dit is geen vraag naar volle verpakkingen.

G.043 gebruikt voor exacte decimalen alleen eindige waarden. `to-fraction`
vraagt expliciet de eenvoudigste teller/noemer; dit is het bestaande
antwoordtype `fraction`, hoewel de ontwerpbank alleen het bredere `number`
vermeldt. Er is geen nieuw antwoordtype of bankwijziging. `equivalent` vraagt
een ontbrekende teller bij een opgegeven noemer en een decimale waarde.
`approximate` gebruikt periodieke waarden en vraagt vooraf 1, 2, 2, 3 of 4
decimalen. Benadering en exacte gelijkheid zijn in de uitleg onderscheiden.

## Exactheid, feedback en bewijsgrenzen

`exact.mjs` hergebruikt de bestaande rationale kern en seedgenerator. Vermenigvuldigen,
delen en afronden gebruiken BigInt. Alleen selectie van kleine gehele parameters
gebruikt Number. De formatter maakt Nederlandse komma's uit gehele restdelingen;
er is geen floatingpointantwoord, epsilon of `toFixed` als bron van waarheid.
Positieve halve gevallen ronden naar boven; negatieve opgaven vallen buiten scope.

De centrale corrector accepteert eindnullen en gelijkwaardige exacte breuken bij
waardeantwoorden. Bij `to-fraction` moet de leerling werkelijk een vereenvoudigde
breuk invoeren. Een gelijkwaardige, niet-vereenvoudigde breuk geeft notatiefeedback.
Het voorgeschreven aantal decimalen beschrijft de afrondingshandeling: eindnullen
hoeven niet verplicht getypt te worden. Een afgerond getal geldt niet als exact
antwoord op een andere vraag.

Elk item heeft drie opeenvolgende hints, een uitleg na beantwoording en exacte
foutwaarden. Correcte en dubbele foutwaarden worden verwijderd. Mogelijke fouten:
kommaplaats/factor 10 of 100, optellen bij een product, verkeerde inverse,
slechts één getal verschuiven, delen als vermenigvuldigen, afkappen,
omgekeerde teller/noemer en de verkeerde gehele afrondingsbuur. Foutfeedback
geeft een verbeterstap, geen opgelost antwoord. Een kandidaat is een vermoeden,
geen bewijs van een tekort of automatische G1-route.

`contentKey` gebruikt canonieke rationale waarden. Product en geld-/maatcontext
van hetzelfde rekenfeit delen de inhoudssleutel; verwisselde factoren ook; ook een exacte deling en haar
context. Exactheid en betekenisvolle afrondprecisie blijven onderscheiden.
`coverageKeys` is een gesloten export van de 20, 15 en 20 variant/tierstructuren.
Dit zijn taakbeschrijvingen, **geen vastgesteld G2-beheersingsbeleid**. Er worden
geen minStructures of onderwijsnormen verzonnen.

Taakgebonden voorkennis staat in `features.prerequisiteSkills` en `priorKnowledge`:
g.040: decimale plaatswaarde/producten, bij ontbrekende factor plaatswaarde/delen; g.041: decimale plaatswaarde/exact delen;
g.043: bij breuk → decimaal breukbegrip en delen, bij decimaal → breuk
breukbegrip en plaatswaarde, bij gelijkwaardigheid breukbegrip en plaatswaarde. De IDs zijn
voorlopige bankrelaties, geen algemene toegangspoort. `skills.prerequisites` is
bewust leeg: niet-actieve IDs mogen starten niet blokkeren. Vereenvoudiging
wordt binnen de taak ondersteund.

Elke vraag kent één `skillId` en `features.evidenceSkills` bevat uitsluitend dat
ID. Bestaande `b.equivalent`, `b.simplify`, `b.recognize` en `b.quantity` overlappen
inhoudelijk met delen van g.043, maar krijgen geen credit. Evenmin levert g.043
bewijs voor g.041 of andersom. Hints en verbetering mogen later alleen via de
bestaande regels worden geregistreerd, zonder zelfstandig extra bewijs.

## Testen

```sh
node --test --test-isolation=none bronnen/rekenlab/bouwronde2b/tests/generatoren.test.mjs
```

Het onafhankelijke orakel importeert niets van de makers of rationale kern. Het
leest de zichtbare Nederlandse vragen en rekent met eigen BigInt-breukparen,
bewerkingen en afronding op basis van quotiënt/rest. Elke combinatie van
vaardigheid, tier en variant draait 2.000 seeds: 55 combinaties, 110.000 vragen,
elke vraag opnieuw gegenereerd voor reproduceerbaarheid. Foutwaarden worden
onafhankelijk uit de zichtbare taak afgeleid en met de centrale corrector getest.
Daarnaast: afrondgrenzen, equivalente antwoorden, notatie, hoge/ongeldige seeds,
inhoudssleutels, gesloten dekking, publiek/privé, hintopbouw, taalcontroles en
ongewijzigde actieve versie. Automatische taalcontroles vervangen geen
leerling-/docentacceptatie. Zie de overdracht voor werkelijke uitslagen en grenzen.
