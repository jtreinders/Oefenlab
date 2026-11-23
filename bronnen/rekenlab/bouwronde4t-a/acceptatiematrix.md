# Rekenlab 4T · bronpakket A

De vier doelen komen uit [#698](https://github.com/jtreinders/Oefenlab/issues/698).
Ze gebruiken de bestaande exacte getalcontrole. Deel-geheelopgaven bouwen
voort op de deelvorm uit `b.quantity`. De schattingsvragen gebruiken
afronding van de invoer vóór de bewerking.

| Ontwerp | Vorm 1 en opbouw | Vorm 2 en opbouw | Zelfstandig bewijs |
| --- | --- | --- | --- |
| `rk.g.001` Aantallen en nul | Tellen tot 5, 9, 12, 18 en 24. Vanaf tier 3 verschillen afleiders en doelvorm. | De leerling maakt een verzameling door vakjes te vullen, tot dezelfde waarnemingsgrenzen. | Getal invoeren of een verzameling actief vastleggen. Een lege verzameling kan expliciet het antwoord nul zijn. |
| `rk.g.018` Bewerkingskenmerken | Optellen en product verwisselen, anders groeperen, een product verdelen over een som en over een verschil. | Verwisselen bij verschil, som, quotiënt, product en gemengde gevallen. | Gelijkwaardigheid invullen én de passende eigenschap kiezen. Een gekozen reden toont herkenning van de rekenregel. |
| `rk.g.050` Een berekening schatten | Ronde waarden in twee velden en met die waarden rekenen. Van tientallen optellen tot honderden en duizenden vermenigvuldigen. | Ronde waarden kiezen, orde van grootte vergelijken en vanaf tier 3 een fout met een factor tien beoordelen. | Twee gekozen benaderingen en een daarmee consistente uitkomst. Het systeem vraagt geen exacte tussenuitkomst. |
| `rk.v.006` Breuk van een hoeveelheid | Gehele aantallen kaartjes. Van één deel naar meerdere delen, met oplopende noemers. | Meetcontext met liters en meters, halve eenheden en fijnere decimalen. | Afzonderlijk één deel, het gevraagde aantal delen en de eenheid. Zowel breuk- als kommanotatie kunnen exact zijn. |

| Ontwerp | Inhoudelijke bronbeoordeling | Technische bronbeoordeling |
| --- | --- | --- |
| `rk.g.001` | GO voor bronreview. Nul is onderscheiden van een ongeopende invoer en van afleiders. | De orakelproef telt de zichtbare vormen en leest het bouwdoel uit de vraag. |
| `rk.g.018` | GO voor bronreview. Alleen optellen en vermenigvuldigen worden als verwisselbaar aangeboden. | Een aparte parser berekent beide rekenuitdrukkingen. |
| `rk.g.050` | GO voor bronreview. De gekozen ronde waarden en de orde van grootte hebben aparte beoordeling. | Het orakel vergelijkt afstanden tot ronde getallen en controleert de band van de exacte uitkomst. |
| `rk.v.006` | GO voor bronreview. Losse kaartjes blijven geheel. Doorlopende maten mogen breukdelen zijn. | Het orakel rekent de openbare gegevens om naar exacte rationale waarden. |

Draai de 42 gerichte modeltests met
`node --test bronnen/rekenlab/bouwronde4t-a/tests/model.test.mjs`.
Start voor de bronpagina een HTTP-server op poort 8768 vanuit de
hoofdmap. Met Playwright en axe beschikbaar draait
`node --test bronnen/rekenlab/bouwronde4t-a/tests/browser.cjs`
in Chromium en WebKit op 390 en 1280 px. Productie-integratie vraagt een
eigen praktijkroute, G2/G3-matrix en historische vrijgave.
