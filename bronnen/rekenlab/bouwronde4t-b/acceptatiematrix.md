# Rekenlab 4T · bronpakket B

De vier doelen komen uit [#698](https://github.com/jtreinders/Oefenlab/issues/698).
De prismataak hergebruikt oppervlakte van driehoek en parallellogram.
De aanzichten en kansen bouwen voort op de ruimtelijke projecties en
kansnotaties van [4S](https://github.com/jtreinders/Oefenlab/pull/700).

| Ontwerp | Eerste vorm, tiers 1 tot en met 5 | Tweede vorm, tiers 1 tot en met 5 | Zelfstandig bewijs |
| --- | --- | --- | --- |
| `rk.m.018` Prisma-inhoud | Driehoekige doorsnede, andere maten, parallellogram, grotere lengtes en halve lengtematen. | Twee blokken samenvoegen of een uitsparing aftrekken, met oplopende maten. | Doorsnede, inhoud en keuze voor de formulevoorwaarde. Twee aparte inhouden plus gekozen bewerking bij samengestelde vormen. |
| `rk.m.031` Aanzichten en kijklijnen | Vooraanzicht, linkerzijaanzicht en bovenaanzicht bij hogere en bredere stapelingen. | Eerste blokje en het aantal verborgen blokjes bepalen, eerst van voren en later ook van achteren. | Aanzicht uit het bouwplan afleiden. Verborgen delen blijven meetellen op de aangegeven lijn. |
| `rk.b.005` Assen en schaal | Twee asstappen, verschillende schalen, ontbrekend label, negatieve en positieve grenzen. | Een schaal met gehele of halve kandidaten instellen, ook met een positieve beginwaarde, en het eindlabel berekenen. | x- en y-stap zijn aparte antwoorden. Gekozen schaal moet het hele bereik dekken. |
| `rk.b.031` Eenvoudige kansen | Eén eerlijke dobbelsteen met pariteit of vergelijking, twee onafhankelijke worpen met oplopend aantal ogen. | Gelijkkansige kaartjes met getal, kleur of beide voorwaarden. | Gunstige uitkomsten, alle uitkomsten, breuk en verantwoording van gelijke kansen hebben aparte velden. |

| Ontwerp | Inhoudelijke bronbeoordeling | Technische bronbeoordeling |
| --- | --- | --- |
| `rk.m.018` | GO voor bronreview. De doorsnede blijft gelijk en is loodrecht op de gemeten lengte. | Het orakel berekent de veelhoekoppervlakte uit de openbare punten en telt het volume van beide blokken apart. |
| `rk.m.031` | GO voor bronreview. De voorkant is gemarkeerd en de volgorde bij achteraanzicht wisselt. | Het orakel projecteert de individuele blokjes en vergelijkt afleiders. |
| `rk.b.005` | GO voor bronreview. Een nulwaarde op één as bepaalt de stap op de andere as niet. | Het orakel berekent het interval uit de labels en selecteert de kleinste schaal die het bereik dekt. |
| `rk.b.031` | GO voor bronreview. De sommen zijn niet even waarschijnlijk. Afzonderlijke worpparen zijn het model. | Het orakel telt de passende uitkomsten opnieuw vanuit de openbare lijst. |

Draai `node --test bronnen/rekenlab/bouwronde4t-b/tests/model.test.mjs`
voor de 42 modeltests. Start vanuit de hoofdmap een HTTP-server op poort
8769 en draai met Playwright en axe beschikbaar
`node --test bronnen/rekenlab/bouwronde4t-b/tests/browser.cjs`.
Productie-integratie vraagt een eigen G2/G3-bewijsproef en historische
controles. De bouw van het prismavolume, de aanzichten en de kansen kan
verder zodra de betreffende 4S-voorkennis is geactiveerd.
