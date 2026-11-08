# A4d — wetenschappelijke audit, 6 november 2026

Uitgangspunt: main `02db53f`, A4c #353–#358 gelezen en implementaties
gecontroleerd. Open #308–#310 betreffen beeldarchief/ontwerpkaders; geen
voorgangers. Andere open PR's betreffen andere labs. Live `wereld.html`,
`kern/regionaal-water.js` en `regionale-profielen.js` geven HTTP 200 en zijn
bytegelijk aan main (6 november, circa 12:32 UTC). Pages-API geeft 403;
de werkelijke hosting is daarom rechtstreeks via HTTPS gecontroleerd.
Geen publicatie gestart.

## Balans en eenheden

Per dag en over dezelfde 30 dagen geldt P = ET + Q + ΔS.
ET = openwaterverdamping + bodemverdamping + transpiratie.
Q = oppervlakkige afstroming + grondwaterafvoer naar buiten het modelgebied.
S = oppervlaktewater + bodemwater + grondwater + sneeuw in waterequivalent.
Infiltratie (oppervlak → bodem), percolatie (bodem → grondwater) en
smelt (sneeuw → oppervlak) zijn interne overdrachten. Ze tellen niet opnieuw
als externe toevoer of verlies. Regen en sneeuwval zijn samen P.

Voorraden en daghoeveelheden zijn mm water over dezelfde horizontale oppervlakte;
1 mm = 1 liter/m². De dagstap duurt exact één dag: getalsmatig is een
hoeveelheid per stap gelijk aan mm/dag. Sommen over 30 dagen zijn mm, geen
mm/dag. Capaciteit is mm, doorlatendheid en potentiële ET mm/dag, temperatuur
°C, fracties dimensieloos. Geen debieten in m³/s zonder oppervlak/tijdsconversie.

## A4c-referentie, onafgerond gerekend

Alle waarden hieronder in mm over 30 dagen, behalve sneeuw: eindvoorraad in mm.
De tabel is afgerond; het residu gebruikt de onafgeronde waarden.

| Profiel | P | ET | Q | ΔS | Infiltratie | Grondwaterafvoer | Smelt | Sneeuw einde | Residu |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| amazone/standaard | 240.000 | 120.000 | 75.996 | 44.004 | 233.600 | 75.996 | 0.000 | 0.000 | 1.4e-14 |
| sahara/standaard | 0.000 | 2.000 | 0.000 | -2.000 | 0.000 | 0.000 | 0.000 | 0.000 | 0.0e+0 |
| griekenland/zomer | 15.000 | 41.000 | 11.980 | -37.980 | 11.500 | 11.980 | 0.000 | 0.000 | 7.1e-15 |
| griekenland/winter | 120.000 | 45.000 | 43.748 | 31.252 | 121.650 | 43.748 | 0.000 | 0.000 | -5.0e-14 |
| canada/zomer | 90.000 | 75.000 | 26.824 | -11.824 | 86.750 | 26.824 | 0.000 | 0.000 | -1.8e-14 |
| canada/winter | 30.000 | 2.550 | 11.980 | 15.470 | 0.000 | 11.980 | 0.000 | 130.000 | 2.3e-14 |
| groenland/zomer | 15.000 | 0.000 | 0.000 | 15.000 | 0.000 | 0.000 | 0.000 | 215.000 | 0.0e+0 |
| groenland/winter | 30.000 | 0.000 | 0.000 | 30.000 | 0.000 | 0.000 | 0.000 | 330.000 | 0.0e+0 |

## Bevindingen en vervolg

1. Massabehoud, niet-negatieve voorraden, bodemcapaciteit, eenheden en
   determinisme slagen voor alle vijf regio's en acht seizoensprofielen.
   De bestaande extremenmatrix heeft **96**, niet 48 combinaties
   (2×2×2×3×2), elk 60 dagen. Het A4c-eindrapport onderschat dit aantal.
   Geen aangetoonde massafout in de bereikbare onderwijsinstellingen.
2. Werkelijke ET is aanbodbegrensd: Sahara verdampt zonder regen maximaal de
   beginvoorraad van 2 mm. De vraag is 210 mm per 30 dagen. Toon beide expliciet;
   hoge vraag is geen werkelijk verlies. Openwaterverdamping gebruikt uitsluitend
   de vloeibare oppervlaktevoorraad, geen sneeuw of grondwater.
3. Vegetatie verdeelt in A4c één vaste bodemvraag; verlies van planten verandert
   ET, bodemvocht en afvoer daardoor niet. Dit is een didactische beperking,
   geen massafout. Vervolg: aparte bodem-/plantvraag en een expliciete
   vochtstressfactor, met gevoeligheidsproeven. Geen bos-regenfeedback toevoegen.
4. Infiltratie is aanbod-, dagdoorlatendheid- en capaciteitsbegrensd. Een droge
   maar slecht doorlatende bodem geeft al afstroming. Er is geen bui-intensiteit
   binnen de dag, korstvorming, hellingsafhankelijke stroming of bevroren bodem.
   Bodemcapaciteit 150 mm, drempel 60%, percolatie 20%, snelle afvoer 80% en
   grondwaterafvoer 3% per dag zijn onderwijskeuzes, geen regionale metingen.
   Ontsluit beginbodemvoorraad; toon berekende bodem- en afvoerreeksen.
5. Sneeuwval/smelt zijn conservatief. Geen smelt bij ≤0 °C of lege voorraad.
   Lineaire regen/sneeuwdrempels −2/4 °C en graaddagfactor 3 mm/(°C·dag)
   zijn vereenvoudigingen. Gebruik van daggemiddelden mist dooi binnen de dag.
   Winterbodem blijft in dit model vloeibaar: geen claim over vorsthydrologie.
6. Seizoensselectie start een andere proef met een andere beginvoorraad; dit
   is geen doorlopend jaar. Vervolg: alleen voor een expliciete winter/dooireeks
   voorraad doorgeven en temperatuur/neerslag per dag opleggen; geen reset tussen
   stappen. Benoem de opgelegde overgang en toon de voorraadvertraging.
7. Groenland rekent alleen seizoenssneeuw boven bestaand landijs. Het oude
   landijs is een vaste modelgrens zonder berekende massa, smelt of stroming.
   Afvoer verlaat het model richting zee zonder reistijdmodel. Geen ijskapverlies
   kwantificeren zonder energiebalans, oppervlak en gevalideerde ijsparameters.
8. Profielen zijn gedachte-experimenten, geen klimaatnormalen of weersverwachting.
   De atlasnormalen zijn afzonderlijke brongegevens. Een sluitende balans
   bewijst interne consistentie, geen lokale voorspellende kwaliteit.
9. Opdrachten: twaalf teksten bestaan, maar twee gedeelde sets geven weinig
   regionale differentiatie. Vooral verklaringen zijn soms definities. Vervolg:
   regionale onderzoeksvragen met werkelijk gemeten verschillen, getallen en
   modelkritiek; behoud voorspelling en voortgang bij werkvormwissels.

## Onderbouwing

- Allen et al. (1998), FAO Irrigation and Drainage Paper 56, hoofdstukken 6–8:
  scheiding bodemverdamping/transpiratie en waterstress. De structuur is bruikbaar;
  FAO-gewascoëfficiënten zijn geen Amazonekalibratie.
  https://www.fao.org/4/x0490e/x0490e00.htm
- Hock (2003), Temperature index melt modelling in mountain areas,
  Journal of Hydrology 282, 104–115, doi:10.1016/S0022-1694(03)00257-9.
  Graaddagen zijn empirisch; geen energiebalans of bewijs van regionale juistheid.
- A4c `ONTWERP.md`, `EINDRAPPORT.md` en bronmodules leggen alle huidige
  onderwijskeuzes vast. Geen nieuwe regio's of ongekalibreerde regenfeedback.

## Verificatie audit

Oorspronkelijke kern: 1241 controles, 216 rastergevallen. Regionale balans,
onderzoek, opdrachten en vergelijking: 17 Node-tests geslaagd. Bouwstructuur
en algemene sitecontrole worden vóór de PR gecontroleerd. Verdere A4d-resultaten
komen in het eindrapport; A4c-getallen hierboven blijven de historische nulmeting.

## Aanvullende correctie uit de eindcontrole

Het bestaande Canadese **maandmodel** (dus niet de regionale dagbalans) liet
ongeldige instellingen door: `ddf: Infinity` of `startMaand: 1.5` leverden in A4c
`NaN` als sneeuwvoorraad. Dit is rechtstreeks gereproduceerd met de module uit
`2554c5c`. A4d weigert niet-eindige maandgegevens, negatieve neerslag, ongeldige
maandindices, drempels en onbekende instellingen. Geldige stationsuitkomsten
blijven behouden. Iedere maand toont in de data nu de echte beginvoorraad;
een jaarbalans telt de overgedragen sneeuw mee. Nieuwe tests controleren ook
blijvend accumulerende sneeuw na het aanloopjaar; dat is geen evenwichtstoestand.
