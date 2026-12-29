# Overdracht C3 · Voertuigtechniek (T-136 t/m T-147)

28 december 2026. Vijf labs nagelopen en aangevuld: Auto, Fiets, Trein en spoor, Schepen, Vliegtuig en helikopter.
Elektrische voertuigen, Motoren, Transmissies, Elektromotoren en Turbines zijn niet gewijzigd.

## Wat er al was en wat er is toegevoegd

| T-ID | Vindplaats | Bestond al | Nieuw in C3 | Status |
|---|---|---|---|---|
| T-136 Stuurbekrachtiging | [Auto · sturen](../../site/techniek/autotechnieklab/#sturen/vrij) | Model, uitleg, oefenen, foto | Aanklikbare onderdelen | Gerealiseerd |
| T-137 ABS | [Auto · abs](../../site/techniek/autotechnieklab/#abs/vrij) | Model met vier ondergronden | Aanklikbare onderdelen in de regelkring | Gerealiseerd |
| T-138 ESP | [Auto · esp](../../site/techniek/autotechnieklab/#esp/vrij) | Onderstuur en overstuur | Aanklikbare onderdelen | Gerealiseerd |
| T-136–138, aanvulling | [Auto · gewicht](../../site/techniek/autotechnieklab/#gewicht/vrij) | – | **Nieuwe module** gewichtsverplaatsing: last per as, grip, remweg, bocht en kantelen | Gerealiseerd |
| T-139 Elektrische auto | Elektrische-voertuigenlab | Volledig | Buiten opdracht, niet gewijzigd | Gerealiseerd elders |
| T-140 Fietsversnellingen | [Fiets · F1, F2, F3, F4](../../site/techniek/fietstechnieklab/#derailleur/vrij) | Derailleur, ketting, naaf, vrijloop | Aanklikbare onderdelen; **nieuw F9** [trapfrequentie en verzet](../../site/techniek/fietstechnieklab/#trapfrequentie/vrij) | Gerealiseerd |
| T-141 Fietsremmen | [Fiets · F5](../../site/techniek/fietstechnieklab/#remmen/vrij) | Drie remtypen | Aanklikbare onderdelen | Gerealiseerd |
| T-142 Treintractie | [Spoor · S1 en S2](../../site/techniek/spoorwegtechnieklab/#elektrische-tractie/vrij) | Elektrisch en dieselelektrisch | Aanklikbare onderdelen | Gerealiseerd |
| T-143 Luchtrem trein | [Spoor · S4](../../site/techniek/spoorwegtechnieklab/#luchtrem/vrij) | Druk in de tijd | Aanklikbare onderdelen; **nieuw S9** [remweg en adhesie](../../site/techniek/spoorwegtechnieklab/#remweg/vrij) | Gerealiseerd |
| T-144 Scheepsschroef | [Schip · S4 en S5](../../site/techniek/scheepvaarttechnieklab/#scheepsschroef/vrij) | Schroef en cavitatie | Praktijkfoto van cavitatie in een watertunnel | Gerealiseerd |
| T-145 Roerwerking | [Schip · S6](../../site/techniek/scheepvaarttechnieklab/#roeren/vrij) | Draaiend schip van boven | **Nieuw S10** [roer in doorsnede](../../site/techniek/scheepvaarttechnieklab/#roerdoorsnede/vrij): stroming, druk, loslaten, moment | Gerealiseerd |
| T-146 Vleugel en lift | [Lucht · L1, L2 en L4](../../site/techniek/luchtvaarttechnieklab/#vleugelprofielen/vrij) | Lift, overtrek, flaps, slats, spoilers | **Nieuw L10** [krachten per vluchtfase](../../site/techniek/luchtvaarttechnieklab/#vluchtfasen/vrij); bij L3 draaien de aanwijspunten nu met het toestel mee | Gerealiseerd |
| T-147 Landingsgestel | [Lucht · L8](../../site/techniek/luchtvaarttechnieklab/#landingsgestellen/vrij) | Veer, demper, remmen | Landing en uitrol ook in L10 | Gerealiseerd |

"Gerealiseerd" betekent: onderwijsmodel met uitleg en oefeningen. Het is geen vrijgave; het label *In ontwikkeling* beslist JT.

## Praktijkfoto's

Nieuw: cavitatie bij een schroef (U.S. Navy, publiek domein), zie `site/techniek/scheepvaarttechnieklab/foto/bronnen.csv`.
Auto had al vijf praktijkfoto's; fiets had er een foto en een tekening. Trein en vliegtuig hebben er nog geen.
Wikimedia Commons weigerde op 28 december de overige downloads. De gevonden kandidaten staan in [#2680](https://github.com/jtreinders/Oefenlab/issues/2680).
Het fotoblok zelf werkt al in fiets, trein, schip en vliegtuig (`fotos.js` per lab). Het is verborgen zolang er geen foto is, en altijd in Oefenen.

## Animatie en simulatie (simulatiestandaard §11)

- **Essentiële componenten:** per lab staan ze in `onderdelen.js` (auto, fiets, spoor) of in `parts` (schip, lucht). Een test controleert bij fiets en spoor dat elk onderdeel met uitleg ook echt in de tekening zit, en bij de auto dat elk punt in beeld ligt.
- **Geanimeerd:** wielen, trappers, ketting, remmende trein en auto, stroming langs het roer en rijdend of vliegend toestel. Alles volgt de modeltoestand.
- **Stofstromen:** S10 tekent water aan beide kanten van het roer. De lijnen volgen dezelfde middenlijn als het blad. Zonder vaart en zonder draaiende schroef is er geen stroming en geen kracht.
- **Geometrie:** krachtpijlen gebruiken de gedeelde krachtenschaal. In L10 hebben lift en gewicht een andere schaal dan stuwkracht en weerstand; beide schalen staan in beeld. Stuwkracht en weerstand zijn langs hun werklijn verschoven naar neus en staart. In Oefenen zijn de pijlen even lang, zodat ze geen antwoord verklappen.

### Modelgrenzen

- **Auto, gewichtsverplaatsing:** de lasten volgen direct uit de versnelling. Het duiken en overhellen is beeld en verandert de lasten niet. Vlakke weg, vaste wrijvingscoëfficiënt per wegdek. Bij remmen gebruiken alle wielen hun volle grip.
- **F9:** opgelegde snelheid zonder wind, één been tegelijk, kracht volgens sin². Vermogen per trapper is niet gemeten.
- **S9:** adhesie volgens Curtius en Kniffler. De waarden voor nat spoor (60%) en bladeren (25%) zijn onderwijswaarden. Klok zes keer sneller.
- **S10:** los roer met slankheid 1,6. Lift volgens de slankheidsreductie van Söding; loslaten begint bij 32° en is een gekozen verloop. Vaste extra snelheid van de schroefstraal (4 m/s).
- **L10:** fictief toestel met ronde waarden. Elke fase is één moment, zonder overgang. Overtrek toont alleen dat de lift tekortschiet.

### Acceptatiechecklist

- [x] Essentiële onderdelen herkenbaar en bewegend waar dat nodig is.
- [x] Details aanklikbaar en synchroon met het overzicht.
- [x] Aansluitingen en uiteinden: niet gewijzigd bij de bestaande leidingen; de nieuwe modules hebben geen leidingen.
- [x] Stromen volgen geldige routes, ook bij stilstand en negatieve roerhoek.
- [x] Tekening en animatie delen hun geometrie.
- [x] Meetwaarden, tekening en grafiek komen uit dezelfde modelfunctie.
- [x] Toestanden getest: uiterste standen van elke regelaar, loslaten, overtrek, glijden, stilstand.
- [x] Bekeken in Chromium op 1280 en 390 px, in Vrij proberen, Uitleg en Oefenen, met klikken. Geen paginafouten en geen horizontaal scrollen.

## Tests

- `node --test bronnen/autotechnieklab/tests/*.mjs bronnen/fiets-spoorwegtechniek/model.test.mjs bronnen/scheepvaart-luchtvaarttechniek/*.test.mjs` en de tests voor oefenen en uitleghulp: 199 tests, 197 geslaagd.
- De twee mislukte tests gaan over de machines-labs. Ze mislukten al op `main` ([#2650](https://github.com/jtreinders/Oefenlab/issues/2650)).
- `python3 bronnen/scheepvaart-luchtvaarttechniek/bouw.py --check`, `node bronnen/uitleghulp/controle.mjs` en `python3 tools/controleer.py`: geen fouten.
- Niet gedaan: praktijktest met leerlingen, Safari en een schermlezer.

## Bronnen van de nieuwe modules

- Söding, [Limits of Potential Theory in Rudder Flow Predictions](https://www.nationalacademies.org/read/9771/page/629) (S10)
- Curtius en Kniffler, in: Iwnicki e.a., [Handbook of Railway Vehicle Dynamics](https://doi.org/10.1201/9780429469398) (S9)
- Weerplaza met ProRail, [Gladde sporen](https://www.weerplaza.nl/weerinhetnieuws/gladde-sporen-voorspellen-en-bestrijden/6709) (S9, bladeren)
- Leirdal en Ettema, [Cadence, pedalling technique and gross efficiency](https://pmc.ncbi.nlm.nih.gov/articles/PMC3218268/) (F9)
- NASA en FAA, zie de bronnenlijst in L10.

## Integratievoorstel (niet uitgevoerd)

Centrale bestanden zijn niet gewijzigd. Voorstel voor de integratiesessie:

1. **`site/onderdelen.js`, `zoektekst`:** auto + "gewichtsverplaatsing, grip"; fiets + "trapfrequentie, verzet"; trein + "remweg, adhesie, bladeren op het spoor"; schip + "roer in doorsnede"; vliegtuig + "krachten per vluchtfase, start, landing".
2. **`overdracht/ideeenregister-techniek.md`:** T-136 t/m T-138 + `#gewicht`, T-140 + `#trapfrequentie`, T-143 + `#remweg`, T-145 + `#roerdoorsnede`, T-146 en T-147 + `#vluchtfasen`.
3. **`overdracht/logboek.json`:** één concept per lab, zie [logboek-voorstel.json](logboek-voorstel.json).
4. **Dekkingsaudit (C5, PR #2667):** T-137 en T-145 nalopen met de nieuwe vindplaatsen.
