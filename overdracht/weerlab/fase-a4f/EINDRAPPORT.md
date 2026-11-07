# Weerlab A4f — regionale validatie en gevoeligheidsanalyse

7 november 2026, [opdracht #383](https://github.com/jtreinders/Oefenlab/issues/383).
**NO-GO voor reguliere activering in alle vijf regio's.** GO voor voortzetting
van de expliciet begrensde onderwijsproef en echte docent-/leerlingbeoordeling.
Geen productiepublicatie, profielwijziging of nieuw proces. Geen aangetoonde
rekenbug gevonden waarvoor een afzonderlijke herstel-PR nodig is.

## Oplevering en reproduceerbaarheid

- [Invoer en uitkomsten](INVOER-UITKOMSTEN.md): vijf regio's/acht profielen,
  klimaatvergelijking, volledige eenheden, periode, schaal en alle voorraden.
- [Bronnen en aannamen](BRONNEN-AANNAMES.md): reanalyse, literatuurafleiding,
  procesbron en onderwijsparameter apart verantwoord; ontbrekende validatie benoemd.
- [Gevoeligheid](GEVOELIGHEID.md): proefopzet, effecten en leerlinginterpretatie.
- [Ruwe resultaten](resultaten.json): 521 dagproeven, 15.630 stappen, 24 aparte
  sneeuwmaandproeven, volledige parameters en componentfluxen, bron-/kernhashes.
- `bronnen/weerlab/tests/a4f-gevoeligheid.mjs`: automatische regressies, ook
  geïmporteerd door de bestaande snelle ingang `tests/regionaal-water.mjs`.

```sh
node --test bronnen/weerlab/tests/a4f-gevoeligheid.mjs
node bronnen/weerlab/tests/a4f-gevoeligheid.mjs --check
```

`--write` vernieuwt uitsluitend de ruwe JSON. Verander daarna de menselijke
beoordeling alleen na inhoudelijke controle; de teksten worden niet automatisch
bijgewerkt. Geen netwerk, toeval, kalibratie of alternatieve kern in de proeven.

## Wetenschappelijk oordeel per regio en proces

U = onderbouwd op de genoemde schaal; P = plausibel als begrensd onderwijsmodel;
O = onvoldoende onderbouwd als **regionale kwantitatieve uitkomst**.
Een P is geen lokaal kalibratieoordeel. Geen lokale flux krijgt U alleen door
een sluitende balans of een algemene procesreferentie.

| Regio | T/P-interpretatie | ET | Bodemvocht | Afvoer | Sneeuw | Regulier besluit |
| --- | --- | --- | --- | --- | --- | --- |
| Amazone | P warm/nat; bronmaandnormalen U op roosterschaal | P orde enkele mm/dag | O lokale voorraad; P reservoir | O lokaal Q; P waterverdeling | P afwezig in warme proef | NO-GO; lokale fluxbasis en leerlingvalidatie ontbreken |
| Sahara | P warme droogte, geen jaarklimaat | P aanbodbegrensd; O lokale ET/vraag | O beginwater; P uitputting | O stormafvoer; P nul bij droge lege start | P afwezig in warme proef | NO-GO; beginwater en episodische regen onvoldoende onderbouwd |
| Griekenland | P seizoensrichting; O winter als normaal | P seizoen; O lokaal ETo/ET | O gekozen voorraden; P stress | O lokaal Q; P reservoir | O gebergtesneeuw | NO-GO; winterclaim, lokale fluxen en leerlingvalidatie open |
| Canada | P zomer; O winter als normaal | P zomer; O winter-ET | O winter zonder bodemvorst | O lokaal Q/voorjaarspiek | P opslag/dooi; O lokaal SWE en timing | NO-GO; winterinterpretatie vergt expliciete begrenzing/inhoudelijke keuze |
| Groenland | P koud; O als puntnormalen | O dampverlies/sublimatie | P geen bodem op ijskap; O bodemexperiment als echte ijskap | O firn/landijsafvoer | P seizoensopslag; O lokaal SWE/ijskapbalans | NO-GO; puntklimaat en ontbrekende ijsprocessen sluiten kwantitatieve claim uit |

De proef mag vraag/aanbod, opslag, modelkritiek en massabehoud onderwijzen.
Canada-winter mag geen bewijs voor echte vloeibare winterbodemwaterhuishouding
heten; Groenland mag geen ijskapverlies, nul sublimatie of zeespiegelbijdrage
suggereren. Een seizoensknop start een ander voorbeeld, geen doorlopend jaar.
Doorlatendheid en vegetatie veranderen hier geen opgelegde neerslag.

## Wat de nieuwe proeven aantonen

De externe controle berekent P − ET − Q − ΔS opnieuw uit fluxen en voorraden,
per dag en per reeks. Maximaal residu circa 6,04×10⁻¹³ mm bij tolerantie 10⁻⁸.
Voorraden blijven eindig/niet-negatief; smelt en ET blijven aanbodbegrensd.
Fasegrenzen, determinisme, invoerbehoud en voorraadoverdracht slagen.

ET reageert in de natte Amazone sterk op de opgelegde vraag; in de Sahara vooral
op beginwater. Mediterrane zomerstress geeft een asymmetrische respons.
Grondwatercoëfficiënten bepalen veel van Q. Groenlandse nul-ET ontstaat door
ontbrekend vloeibaar aanbod, zonder representatie van sublimatie.
Deze effecten zijn geen parameteronzekerheidsintervallen of validatie van
individuele processen. Vaste dagkernfactoren zijn niet afzonderlijk instelbaar;
hun gevoeligheid blijft deels open. De graaddagfactorproef gebruikt expliciet
de bestaande **maandkern**, geen gewijzigde dagkern.

## Vervolgadvies

1. Kies per regio doelperiode, hoogte, schaal en exacte productclaim. Behoud
   onderwijsparameters waar onafhankelijke gegevens ontbreken, met zichtbare grenzen.
2. Selecteer onafhankelijke passende ET/voorraad/afvoer/SWE-reeksen. Geen m³/m³
   met mm vergelijken zonder laagdikte; geen stroomgebieddebiet met puntreservoir.
3. Beslis inhoudelijk of Canada-winter alleen sneeuwopslag onderwijst en of
   Groenland alleen een begrensd seizoenssneeuwreservoir blijft. Een nieuw
   bodemvorst-/energie-/firnmodel is een latere opdracht, geen stilzwijgende bugfix.
4. Voer de voorbereide A4e-leerlingvalidatie echt uit en toets vooral de hierboven
   genoemde misinterpretaties. Geen GO op grond van fictieve leerlinguitkomsten.
5. Herbeoordeel daarna per regio de acceptatiepoorten vóór reguliere activering.

## Oplevering en controles

[PR #384](https://github.com/jtreinders/Oefenlab/pull/384) bevat deze volledige
ronde. Uitgangspunt en opnieuw gecontroleerde main: `f404168`. De open PR's
#308–#310 betreffen beeldarchief/beeldkwaliteit en zijn geen voorganger van deze
modelvalidatie. #348–#350/#370 betreffen Rekenlab; #382 een ander lab. Geen
inhoudelijke afhankelijkheid of overlap met de negen gewijzigde bestanden.

- Alle zestien bestaande relevante Node-testbestanden: 89 tests geslaagd,
  inclusief de vier nieuwe A4f-regressies via `regionaal-water.mjs`.
- De oorspronkelijke kern rapporteert daarnaast 1241 eigen controles; deze
  controle-eenheid wordt niet bij Node-tests opgeteld.
- `a4f-gevoeligheid.mjs --check`: ruwe uitvoer exact reproduceerbaar.
- `python3 bronnen/weerlab/tests/structure.py`: in orde, bron/site gelijk.
- `python3 tools/controleer.py`: geen fouten, alleen bestaande Meetlab-melding.
- `git diff --check`: geen witruimtefouten.

Geen browserproeven uitgevoerd: geen browsercode gewijzigd en geen expliciet
browserverzoek in deze opdracht (conform AGENTS.md). Geen fysieke apparaten,
echte leerlingen, lokale ET/Q/SWE-validatie of productiepublicatie geclaimd.
De definitieve GitHub-CI- en mergestatus zijn via PR #384 te controleren;
conceptjobs of overgeslagen jobs gelden niet als geslaagde controle.
