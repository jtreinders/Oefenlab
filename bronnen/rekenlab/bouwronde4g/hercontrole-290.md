# Hercontrole van de afwijzingen uit PR #290

Lees de oorspronkelijke [4F-acceptatie](../bouwronde4f/acceptatie.md).
Die historische beoordeling en de 4E-makers zijn ongewijzigd. De onderstaande
oplossingen gelden uitsluitend voor de nieuwe 4G-bronnen.

| Eerder tegenvoorbeeld | Nieuwe oplossing en bewijs | Resterende grens |
|---|---|---|
| Paperclip van 1 g op precisiebalans zonder bereik | Ieder T3/T4-instrument vermeldt onder- en bovengrens en resolutie. Onafhankelijk handanker wijst bereik 0–0,5 g bij doelband 0,9–1,1 g af; 0–5 g met stap 0,01 g voldoet | Geen totale nauwkeurigheid afleiden uit 0,01 g resolutie |
| Tank “precies” vullen met ongespecificeerde watermeter | Geen onbeperkte precisieclaim. Numerieke doelband en maximale stap zijn verplicht. Handanker 9900–10100 l: bereik 0–20000 l met stap 100 l (het exacte 4F-tegenvoorbeeld) of 1000 l voldoet niet aan stap ≤1 l; dezelfde capaciteit met stap 1 l wel | Geen uitspraak over fysieke bediening of debiet |
| Maatkan kan zelf maar 1 l zijn bij fles 1,5 l | Alle capaciteiten zichtbaar; hele doelband vereist. Handanker 1400–1600 ml met bereik 0–1000 ml faalt | Herhaald overgieten wordt alleen bij T3/T4 uitdrukkelijk verboden; niet als fysisch onmogelijk beschreven |
| Plank past door opening zonder openingsmaat/foutgegevens | Nieuwe instrumentvragen vragen uitsluitend bereik en resolutie. Geen paszekerheidsvraag of impliciete conclusie over opening | Zo'n pasvraag vereist een afzonderlijk, volledig intervalmodel |
| Klein instrument kan met herhaald aanleggen toch meten | “In één aflezing; herhaald aanleggen of overgieten niet toegestaan” staat in iedere T3/T4-vraag | T5 laat eigen indirecte methoden toe en vraagt hun aannamen |
| cm én mm kunnen correct zijn | T2-praktisch heeft concrete situatie plus expliciete getalband 10–100; andere eenheden worden niet fysisch fout genoemd. T2-gelijkwaardig bevat zowel twee correcte kaarten als één kaart met factorfout; de correcte combinatie wordt beoordeeld | Geen globale voorkeurseenheid; vrije tekstconversie hoort niet bij een vast getalveld |
| Hogere grootheidsvragen oplosbaar op antwoordcategorie | Tiers hebben eigen varianten. T3/T4 bieden alleen instrumenten van dezelfde grootheid. T5 vraagt een eigen plan | Open plan vereist docentbeoordeling, geen automatische taalbeoordeling |
| T4/T5 .001 vragen dezelfde herkenning | T4 toetst geschikte verzameling en optimalisatie onder tijdvoorwaarde. T5 vraagt zelf indirect meetplan, eigen argumenten en later controleberekening | T5 geeft géén automatisch primair bewijs; zie review |
| Algemene feedback verwees naar niet-gestelde rapportage-afspraak | Feedback volgt de concrete vorm: grootheid, kaartvoorwaarde, instrumenteisen, vergelijking of eigen plan | Geen los algemeen feedbackblok als inhoudelijke verklaring gebruiken |
| .010 T1/T2/T3 gelijk na schaalnormalisatie | T1 schaal aflezen; T2 afronden/rapportage; T3 totale foutgrens interpreteren. In iedere tier aparte invoer en actie. Test controleert daadwerkelijk publiek schaal-/afrond-/foutgrenscontract | Andere getallen alleen gelden niet als hoger niveau |
| .010 afronding, aparte fout en totale fout verwisseld | T3: foutgrens is al totaal, gesloten interval. T4: aparte begrensde instrumentfout + halve stap, expliciete afrondconventie en halfopen bovengrens | Geen standaardafwijking, kansniveau of wortelsom |
| A=10±0,2; B=10,3/10,4/10,5±0,2 | Handankers leveren verschilondergrens −0,1 / 0 / +0,1. Alleen de laatste bewijst B>A. Alle optieoordelen in massatest onafhankelijk uit publieke tekst | “Niet aangetoond” betekent geen bewijs van gelijkheid |
| Gemeenschappelijke offset kan wegvallen | Expliciet afzonderlijk variabele fouten zonder gedeelde constante offset. Handanker (13+0,2)−(10+0,2)=3 blijft in onafhankelijk orakel | Geen universele optelwet voor ieder onzekerheidsmodel |
| Fijn instrument met te klein bereik | Elk instrumentoordeel toetst bereik vóór resolutie/foutbudget. T5 .010 telt twee halve stappen en twee aparte foutgrenzen | Geen fysieke kalibratie geclaimd |

De volledige massatest controleert alle 60 tier/vorm/dimensiecellen. Meer seeds
sluiten de open-planbeoordeling niet: die grens is inhoudelijk en staat apart.
Instrumentletters en volgorde worden gevarieerd; inhoudssleutels normaliseren
die variatie. Het juiste antwoord is dus niet altijd instrument A. Ook de
praktische eenheid en de combinatie van equivalente kaarten wisselen echt.
