# Rekenlab 4G — leerdoelen en bewijsgrenzen

Basis: main 8d059ca, 60 actief, productie 2.8.0. Alleen bronkandidaten.
De tiers zijn geen leeftijds- of 1F/2F-classificatie. Lengte, massa en inhoud
zijn inhoudsspreiding, geen zelfstandige denkhandelingen. Varianten zijn per tier
vastgelegd; een T5-grootheidsherkenningsvraag kan dus nooit T5-bewijs geven.

## rk.m.001 — grootheden, eenheden, instrumenten

| Tier | Zelfstandig kunnen | Noodzakelijke voorkennis | Denkhandeling / verplichte vormen | Verschil met vorige tier | Foutdiagnoses | Toelaatbaar beheersingsbewijs |
|---|---|---|---|---|---|---|
| 1 | Grootheid bij meetdoel noemen en koppelen aan een eenheid | Woorden lengte, massa, inhoud; betekenis van dagelijkse voorwerpen | `grootheid`: doel classificeren; `koppelen`: grootheid–eenheid verbinden | Instap; geen instrumentprestatieclaim | Massa met inhoud verwarren; eenheid van andere dimensie | Beide vormen, alle drie dimensies, meerdere meetdoelen; geen bewijs van instrumentkeuze |
| 2 | Een praktische eenheid kiezen bij concrete hoeveelheid en gegeven leesbaarheidsvoorwaarde; equivalente maten herkennen | T1, metrische verhoudingen | `praktisch`: uitdrukking tussen 10 en 100 kiezen; `gelijkwaardig`: beide equivalente rapportages herkennen | Contextvoorwaarde toepassen i.p.v. symbool bij woord zoeken | Voorvoegsel/factor omkeren; een andere juiste eenheid absoluut fout noemen | Beide vormen; gelijkwaardige maten samen als correct aanvaarden; geen omrekencredit op ander ID |
| 3 | Een instrument kiezen dat de hele doelband in één aflezing aankan en de vereiste afleesstap heeft | T2; grensvergelijkingen; bereik en resolutie lezen | `bereik`, `resolutie`: twee voorwaarden samen toetsen met wisselende beperkende eigenschap | Van eenheidskeuze naar toets aan expliciete instrumentgegevens | Te kort bereik, ondergrens vergeten, fijne schaal gelijkstellen aan nauwkeurigheid | Beide vormen en dimensies; doelband, bereik, resolutie en methode zichtbaar; geen werkelijke meetfout afleiden |
| 4 | Meerdere instrumenten vergelijken en de geschikte verzameling of beste volgens expliciete tijdvoorwaarde kiezen | T3; verzamelingen vergelijken | `vergelijk`: alle geschikte instrumenten selecteren als één combinatie; `beste`: geschikte set bepalen en kortste meettijd kiezen | Niet alleen één instrument aan twee grenzen toetsen; concurrerende geschikte opties afwegen | Alleen fijnste kiezen; twee goede instrumenten tot één reduceren; tijd vóór geschiktheid wegen | Beide vormen, ook twee gelijkwaardige geschikte instrumenten; beste alleen onder benoemde voorwaarde, met afwisselend grovere/fijnere snelste keuze |
| 5 | Zelf meetplan maken en onderbouwen: stapelen of twee metingen aftrekken; bereik, resolutie, foutmodel, uitvoerbaarheid beschrijven | T4; delen, intervalrekening; identieke voorwerpen/gedeelde fouten begrijpen | `stapelen`: indirecte strategie ontwerpen; `verschil`: tarra-/verschilstrategie ontwerpen; eigen tekst plus controleberekening | Geen aangeboden plan als bewijs van zelfstandig ontwerpen; eigen aanpak en aannamen vereist | Onbeperkt middelen als foutreductie; vervorming negeren; bereik van totaal/volle bak vergeten; foutgrenzen niet combineren | **Alleen na docentbeoordeling van eigen plan en onderbouwing.** Automatische deelberekening geeft uitsluitend oefenfeedback; T5-primary blijft geblokkeerd |

## rk.m.010 — resolutie, foutgrens, onzekerheid

| Tier | Zelfstandig kunnen | Noodzakelijke voorkennis | Denkhandeling / verplichte vormen | Verschil met vorige tier | Foutdiagnoses | Toelaatbaar beheersingsbewijs |
|---|---|---|---|---|---|---|
| 1 | Afleesstap uit gelijke schaalintervallen bepalen; een meetwaarde op die schaal lezen | Getallenlijn, delen, eenheid bij schaal | `stap`: verschil delen door aantal intervallen; `waarde`: positie reconstrueren | Instap: aflezen; geen foutinterval of afronding | Streepjes i.p.v. intervallen tellen; beginwaarde negeren | Beide vormen en drie dimensies; stap en waarde afzonderlijk verplicht |
| 2 | Meetwaarde op de instrumentresolutie afronden; onmogelijke schijnprecisie herkennen | T1; dichtstbijzijnde veelvoud; halverwege naar boven voor positieve waarden | `afronden`: zelf getal produceren; `rapportage`: juiste rapportage tussen schijnprecisie en afkappen kiezen | Beslissen over rapportage, niet schaal alleen lezen | Afkappen; altijd omhoog; extra decimalen als extra nauwkeurigheid | Beide vormen; ook resoluties 0,2 en 0,5, halfgevallen en overschrijding geheel getal |
| 3 | Gegeven aflezing ± totale foutgrens als gesloten interval interpreteren; mogelijke grenswaarde beoordelen | T2; ongelijkheden, optellen/aftrekken | `interval`: beide eindpunten zelf berekenen; `mogelijk`: binnen/buiten inclusief grens beslissen | Van één gerapporteerd getal naar verzameling mogelijke waarden | Foutgrens halveren; grenzen uitsluiten; foutgrens nogmaals als afronding behandelen | Beide vormen; alle numerieke grensgevallen; foutgrens is hier al totaal, geen extra halve stap erbij |
| 4 | Afrondinterval uitbreiden met apart begrensde instrumentfout; resolutie uit foutbudget afleiden | T3; halfopen interval en worst-case som | `combineren`: halfopen afrondinterval + gesloten foutband; `budget`: maximale resolutie uit resterende foutmarge | Twee benoemde foutbronnen combineren of voorwaarde omkeren | Instrumentfout vergeten; hele stap i.p.v. halve; radius met resolutie verwarren | Beide vormen; andere fouten expliciet uitgesloten; geen wortelsom of statistische onzekerheid claimen |
| 5 | Aantoonbaar verschil beoordelen of voldoende instrument voor verschil kiezen | T4; extremen combineren; strikt positief onderscheiden van nul | `verschil`: gesloten verschilinterval plus zekerheidsconclusie; `instrument`: bereik én som van twee afrondfouten en twee afzonderlijk begrensde fouten toetsen | Model naar beslissing over twee metingen vertalen | Overlap gelijkstellen aan bewijs van gelijkheid; nul positief noemen; halve foutgrens voor twee aflezingen; gemeenschappelijke offset als onafhankelijke fout tellen | Beide vormen; negatieve, nul en positieve ondergrens; alleen het expliciete model, geen universele instrumentwet |

## Terminologie en antwoordcontract

Meetresolutie is de kleinste getoonde stap. Nauwkeurigheid gaat over nabijheid
van een referentie/werkelijke waarde; die volgt niet uit het aantal decimalen.
Een foutgrens is een in de taak gegarandeerde maximale absolute afwijking.
Meetonzekerheid beschrijft de onzekerheid over de waarde en is modelafhankelijk;
we gebruiken hier begrensde intervallen, geen standaardonzekerheid of kansniveau.
T4 noemt afronding en bijkomende instrumentfout afzonderlijk. T3 heeft al een
totale foutgrens. T5 gebruikt afzonderlijk variabele begrensde fouten; een gedeelde
constante offset kan bij aftrekken wegvallen en mag niet dubbel worden geteld.

Voorgeschreven antwoord: een expliciet getalveld met vaste eenheid of één unieke
combinatie van uitspraken. Gelijkwaardige juiste antwoorden: rationale notaties
voor getal/intervalvelden; beide passende instrumenten/eenheden staan samen in
een combinatieoptie. Beste keuze: eerst alle geschiktheidsvoorwaarden toetsen,
dan uitsluitend de expliciet genoemde optimalisatie. Niet-gekozen geschikte
instrumenten worden nooit als fysisch onbruikbaar beschreven.

Alleen eerste zelfstandige antwoorden kunnen later primair bewijs op het eigen
ID geven. Geen credit voor afronden rk.g.038, conversies .m.003–.007 of delen.
T5 .001 vereist daarnaast eigen onderbouwing en docentbeoordeling; deze bron
heeft geen docentopslag of tweede adaptieve engine. Er wordt nu niets geregistreerd
of naar resultaatcontract 1.0/munten geëxporteerd. Hints en verbeteringen blokkeren
nieuw bewijs volgens de bestaande integratieregels. De bronmetadata benoemt die
grens, maar kan zonder integratie zelf geen runtimebeheersing bewijzen.
