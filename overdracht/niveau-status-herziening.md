# Niveau- en statusindeling Oefenlab — implementatieafspraken

Status: voorbereidende wijziging, nog niet gepubliceerd.

## Besluiten
- Schooltype: vmbo, havo/vwo, beide, geen.
- Bouw: onderbouw, bovenbouw, beide, geen.
- Kwaliteitsstatus: bèta, proefversie, geen.
- Geen leerjaarlabels meer op de catalogustegels; didactisch relevante leerjaren binnen applicaties blijven voorlopig intact.
- Schooltype en bouw zijn onafhankelijke filters. 'Beide' matcht beide specifieke keuzes; 'Geen' is een bewuste niet-indeling en mag niet automatisch bij elk schooltype worden ingedeeld.
- Bestaande applicatiefunctionaliteit, links en didactische inhoud blijven intact.

## Uitdrukkelijke correcties op het voorlopige register
- Stoffenlab: beide schooltypen, beide bouwen, geen kwaliteitsstatus.
- Scheidingslab: beide schooltypen, beide bouwen, geen kwaliteitsstatus.
- Animatie Straling: beide schooltypen, bovenbouw, geen kwaliteitsstatus.
- Kwadratische vergelijkingen: havo/vwo, onderbouw, bèta.
- Alle overige classificaties volgen het door de eigenaar aangeleverde register van 26 oktober 2026.

## Nog uit te voeren
1. Leg alle 44 catalogusonderdelen vast met afzonderlijke schooltype- en bouwvelden en de afgesproken kwaliteitsstatus.
2. Vervang verouderde leerjaarfiltering op de homepage door schooltype- en bouwfilters; behoud vindbaarheid van onderdelen zonder niveau.
3. Gebruik de bestaande vormgeving en behoud kaarttitels, links, plaatjes, beschrijvingen en varianten.
4. Controleer alle overige publieke weergaven van niveau- en statuslabels.
5. Test filtercombinaties, de 44 catalogusvermeldingen, browserweergave op mobiel/desktop en regressies.
6. Geen merge vóór inhoudelijke controle en geslaagde CI.

Dit document legt de opdracht vast; de sitecode wordt in een volgende commit gewijzigd.
