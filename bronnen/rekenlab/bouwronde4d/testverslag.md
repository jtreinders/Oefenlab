# Testverslag — bouwronde 4D

Basis main: `b13870e8aaf70ce49d56935455955116973d41ac`. Alleen bronmap 4D gewijzigd. Geen nieuwe vaardigheden actief of productiegeneratorversie aangepast.

## Uitgevoerde controles

| Controle | Omvang | Resultaat |
| --- | --- | --- |
| Onafhankelijke exacte 4D-seedmatrix | 2.000 seeds × 110 tier/variant/structuurcombinaties = 220.000 vragen | 116 tests geslaagd, 0 mislukt; zie testresultaten.txt |
| Determinisme en context | Elke vraag opnieuw gegenereerd; elke context gewisseld | Onderdeel van de seedmatrix |
| Foutmodellen en keuzes | Alle aangemaakte foutpatronen en alle keuzeopties beoordeeld | Onderdeel van de seedmatrix |
| Bewijs, afscherming en antwoordvorm | Eén primair ID; geen private velden publiek; equivalente breuken; verkeerde en ontbrekende componenten geweigerd | Onderdeel van de suite |
| Aanvullende exacte controles | Acht vaste tegenvoorbeelden; 5.500 rekenvragen op domeingrenzen en geld in centen; automatische bereikbaarheid van alle structuren | Onderdeel van de suite |
| Bestaande Rekenlab-modelsuite | 255 tests, inclusief historische fixtures/saves, sessies, G1/G2/G3, foutfeedback, versiecohorten en contract 1.0 | 255 geslaagd, 0 mislukt |
| Bestaande Rekenhuis-modelsuite | 82 tests | 82 geslaagd, 0 mislukt |
| Repositorycontrole | `python3 tools/controleer.py`, 113 HTML-bestanden | Alles in orde |
| Laatste tekstcontrole .017 | 1.500 beoordelingsvragen na verduidelijking van maal 100 | Geslaagd; zie tekstcontrole-resultaten.txt |
| Docentvoorbeelden | 110 opgaven met exacte orakelantwoorden, uitleg, drie hints en parameters | Reproduceerbaar met voorbeelden.mjs |

De rekenorakels importeren niets uit de makers, kern of corrector. Ze lezen de publieke Nederlandse tekst en reconstrueren de benodigde begin-/eindwaarden en veranderingen met eigen BigInt-breuken. De keuzecontrole toetst de correcte bewerking en referentiebasis; deze is tekstgebonden en moet bij taalwijzigingen bewust worden bijgewerkt. Geen bewering dat tests het werkelijk gebruikte denkproces meten.

De tests controleren de gericht herkende foutcategorie én de bijbehorende concrete volgende stap. Samenvallende numerieke foutantwoorden worden door de bestaande verpakking gededupliceerd, zodat één antwoord geen twee diagnoses krijgt. De .014-maker bevat een derde foutmodel om ook in het 50%-geval minstens twee verschillende foutantwoorden te behouden.

## Tijdens ontwikkeling hersteld

- Sterke daling van een klein aandeel kon een negatief eindpercentage opleveren. De daling bij die tier is nu begrensd; de domeintest controleert 0 < aandeel ≤ 100.
- Bij 50% konden twee .014-foutantwoorden samenvallen. Een extra foutmodel voor procentgetal als factor bewaart voldoende onderscheiden kandidaten.
- Drie decimale groeistappen konden fracties van centen geven. De beginprijzen zijn zo geconstrueerd dat de bedragen exact in centen eindigen.
- De eerste run met procesisolatie gaf alleen een procesfout zonder inhoudelijk testresultaat. De gedocumenteerde runs gebruiken, net als de eerdere bouwrondes, `--test-isolation=none`. Alleen de definitieve complete run geldt als testbewijs.

## Grenzen en vrijgave

Geen pagina of browserinterface gewijzigd. Algemene browsercontrole, nieuwe mobiele invoerroutes en nieuwe worker-/sessie-integratie zijn daarom niet als 4D-acceptatie getest; die bestaan nog niet en horen bij latere integratie. Er is geen leerlingproef of formele leerjaarnormering uitgevoerd. De Rekenlab-regressie betreft de productie op de genoemde basis-main, geen vooruitlopende acceptatie van PR #246.

| Vaardigheid | Zelfstandige maker | Productie nu |
| --- | --- | --- |
| rk.v.014 | GO voor conceptmaker; docentreview beschikbaar | NO-GO |
| rk.v.015 | GO voor conceptmaker; docentreview beschikbaar | NO-GO |
| rk.v.016 | GO voor conceptmaker; docentreview beschikbaar | NO-GO |
| rk.v.017 | GO voor conceptmaker; docentreview beschikbaar | NO-GO |
| rk.v.018 | GO voor conceptmaker; docentreview beschikbaar | NO-GO |

Zie overlapmatrix.md voor de inhoudelijke grenzen. Deze concept-PR blijft open en wordt niet gemergd of gepubliceerd vanuit deze opdracht.
