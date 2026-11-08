# Weerlab A4d — eindrapport, 6 november 2026

De ontwikkelronde A–H is uitgevoerd. De vijf regio's hebben een gecontroleerde
waterbalans, aanbodbegrensde evapotranspiratie, bodemonderzoek, doorlopende
winter-dooiproeven, berekende tijdgrafieken en regionale onderzoeksopdrachten.
Wetenschappelijke beperkingen blijven zichtbaar. **Alle regionale uitbreidingen
blijven in de expliciete proefmodus. Geen productiepublicatie gestart.**

## Bekijken en status

Bouw met `python3 bronnen/weerlab/build.py`, start
`python3 -m http.server 8000 --directory site` en open
`http://localhost:8000/aardrijkskunde/weerlab/wereld.html?proef=waterbalans#regio=amazone`.
Ook `sahara`, `griekenland`, `canada` en `groenland` zijn beschikbaar.
Nieuw bezoek start in Vrij proberen; hervatte werkvorm en invoer blijven leidend.

Op main na de onderstaande PR's: audit, modeluitbreidingen, grafieken, opdrachten,
werkvormen, toegankelijkheidsverbeteringen, tests en deze overdracht. De gewone
atlas/landschappen en Canadese maandroute blijven aanwezig. Buiten de proef gelden
ook het afgesproken starttabblad, reduced motion en noodzakelijke invoercorrecties
van het bestaande sneeuwjaar. Nieuwe regionale onderwijsrelaties worden niet
gepresenteerd als gevalideerde lokale voorspellingen.

Bij de start waren de live HTML, regionale dagkern en profielen via HTTPS
bereikbaar (HTTP 200) en bytegelijk aan A4c/main. De automatische nachtpublicatie
staat uit in de actuele workflow; geen hosting-/workflowbestanden gewijzigd en
geen publicatieworkflow gestart. Een merge is geen bewijs van nieuwe live hosting.

## Fasering en PR's

Uitgangspunt main `02db53f`, inclusief A4c #353–#358. Gelijktijdige Rekenhuis-PR
#359 is tijdens de audit gemergd; actuele main is steeds opnieuw opgehaald.
Open #308–#310 waren geen noodzakelijke voorgangers en blijven ongemoeid.

| Fase | Afgerond | PR / merge |
| --- | --- | --- |
| A | Audit van vijf regio's/acht profielen; eenheden, interne stromen, nulmeting en beperkingen | [#360](https://github.com/jtreinders/Oefenlab/pull/360), `251dbae` |
| B | Gescheiden openwater-/bodem-/plantverlies, vegetatievraag, vochtstress en grenstests | [#361](https://github.com/jtreinders/Oefenlab/pull/361), `2f04351` |
| C + E | Beginbodemwater, zeven berekende grafieken, dagtabellen en regiografieken | [#362](https://github.com/jtreinders/Oefenlab/pull/362), `73a25b3` |
| D | Expliciete dagtrajecten, sneeuwopslag/dooi zonder voorraadreset, ijsafbakening | [#363](https://github.com/jtreinders/Oefenlab/pull/363), `c6b612e` |
| F | Vijftien regionale opdrachten, rekenverschillen, vergelijking en eigen conclusies | [#364](https://github.com/jtreinders/Oefenlab/pull/364), `44ecbf4` |
| G | Drie werkvormen met behoud van regio/invoer, toegankelijke namen, focus en mobiel | [#365](https://github.com/jtreinders/Oefenlab/pull/365), `7fa5f51` |
| H | Gedeelde referentiereeksen, correctie sneeuwjaar, volledige controles, metingen en overdracht | [#366](https://github.com/jtreinders/Oefenlab/pull/366), definitieve merge-SHA via PR |

Iedere stap gebruikt een eigen branch/PR. Gereedmelding volgt na lokale controles;
mergen gebeurt na groene CI, controle van diff, actuele main en open PR's.
Conflicten door het squashen van voorgangers zijn opgelost met behoud van alle
voorgaande functies; relevante controles zijn herhaald. Andere labs zijn niet
gewijzigd. Alleen Weerlab-bron, gebouwde kopieën en Weerlab-overdracht zijn aangepast.

## Wetenschappelijke uitkomst

[De audit](AUDIT.md) legt de nulmeting en vereenvoudigingen vast.
Per dag én gehele reeks geldt:

**P = ET + Q + ΔS**

ET telt openwaterverdamping, bodemverdamping en transpiratie. Q telt oppervlakkige
afstroming en grondwaterafvoer naar buiten het modelgebied. S telt oppervlakte-,
bodem-, grondwater en sneeuw in waterequivalent. Infiltratie, percolatie en smelt
zijn interne overdrachten; geen extra toevoer of verlies. Voorraden en sommen zijn
mm water over hetzelfde gebied, dagvragen mm/dag; 1 mm = 1 liter/m².

Geen aangetoonde massafout in de bereikbare A4c-dagproeven. De standaard A4d-reeksen
sluiten tot circa 4×10⁻¹³ mm; de regressietolerantie is 10⁻⁸ mm. De bestaande
extremenmatrix bevat 96 combinaties van 60 dagen, niet 48 zoals het A4c-rapport
noemde. Droogte, verzadiging, neerslag-/temperatuurextremen, sneeuwuitputting,
niet-negatieve voorraden, invoerbehoud en reproduceerbaarheid slagen.

[Verdamping](VERDAMPING.md): de opgelegde bovengrens wordt verdeeld over open water
en bodem/planten. Bij bedekking v heeft kale bodem vraagfactor 0,35·(1−v) en
planten factor v; onder 40% bodemcapaciteit vermindert een lineaire vochtfactor
hun verliezen. De vraag bij deze bedekking is de potentiële ET vóór beperking
door watertekort. De som van werkelijke verliezen blijft onder vraag én aanbod.
Structuur geïnspireerd op FAO 56, hoofdstukken 7–8; coëfficiënten zijn expliciete
eigen onderwijskeuzes, geen FAO-/Amazonekalibratie. Minder vegetatie verandert
hier transpiratie, ET, bodemwater en afvoer; opgelegde neerslag blijft gelijk.
De droge Sahara heeft hoge vraag maar over 30 dagen slechts circa 1,47 mm
werkelijke ET uit 2 mm beginbodemwater. Bij leeg aanbod is werkelijke ET nul.

[Bodem/grafieken](BODEM-GRAFIEKEN.md): infiltratie wordt begrensd door aanbod,
dagdoorlatendheid en vrije bodemruimte. Een droge bodem kan daardoor toch veel
afstroming geven. De nieuwe beginbodemvariabele verandert uitsluitend die
beginvoorraad; de tabel toont voor beide proeven begin → einde. Percolatie en
vertraagde grondwaterafvoer blijven het eenvoudige reservoirprincipe volgen.

[Sneeuw](SNEEUW.md): een expliciete rij dagparameters geeft alle voorraden door.
Canada/Groenland vergelijken een blijvende winter met dooi vanaf een zelfgekozen
dag. Smelt is beperkt tot beschikbare seizoenssneeuw. Bestaand landijs wordt niet
berekend; de Groenlandse ijskap kan in de proef niet verdwijnen.
De dooiproef is een afzonderlijk onderzoek met eigen grafieken, geen onzichtbare
wijziging van het hoofdlandschap.

In de eindcontrole bleek het oorspronkelijke Canadese **maandmodel** ongeldige
instellingen door te laten: `ddf: Infinity` en `startMaand: 1.5` leverden `NaN`.
Die worden nu expliciet geweigerd, net als ongeldige maandgegevens. De echte
beginvoorraad en een jaarbalans maken ook blijvende sneeuwopbouw controleerbaar.
48 geldige maanduitkomsten en vier jaarsamenvattingen zijn exact gelijk aan A4c.
Een aanloopjaar betekent bij blijvende kou geen sneeuw-evenwicht.

## Didactiek en gebruik

[Didactiek](DIDACTIEK.md): vijftien nieuwe regionale opdrachten, drie per regio
(Basis/Gevorderd/Verdieping), bovenop de twaalf bestaande teksten. Dat zijn
27 verschillende definities en negen beschikbare opdrachten per regio.
Onderwerpen: ontbossing/ET, watertekort, mediterrane droogte, sneeuwsmelt,
Groenlandse modelgrenzen, infiltratie, twee afvoerroutes en regiovergelijking.

Leerlingen voorspellen, veranderen zelf een variabele, vergelijken berekende
waarden en verklaren de oorzaak. Regionale Verdieping vraagt ook een verschil
uit twee waarden. De Amazone–Sahara-opdracht zet echte regiomodellen klaar en
bewaakt de standaardreferentie; zij benoemt dat meerdere beginvoorwaarden
verschillen. Eigen conclusies worden lokaal bewaard en niet automatisch inhoudelijk
beoordeeld. Oude modelbeoordelingen vervallen na een relevante wijziging.

[Gebruikskwaliteit](GEBRUIK.md): Uitleg geeft regio-inhoud, Vrij proberen ruimte
voor een eigen vraag/conclusie en Oefenen de opdrachten. Regio, landschap-DOM,
invoer, grafiek en voortgang blijven bij tabwissels behouden. Herladen, geblokkeerde
of beschadigde opslag, reset, toetsenbord, focus, schermlezerlabels, statusregio's,
pauze en reduced motion zijn gecontroleerd. Zeven grafiekkeuzes tonen echte
modeldata, met nulas, eenheden, lijnpatronen en uitklapbare dagtabellen.
Geen horizontale overflow op 390/768/1280 px; bedieningsdoelen minstens 44 px hoog.

## Testresultaten

De oorspronkelijke kern: **1241 controles**, waaronder 216 rastergevallen.
Daarnaast **81 Node-tests in veertien suites**, alle geslaagd. Deze verschillende
controle-eenheden worden niet opgeteld. Bouw, JavaScript-syntax, bron/site-pariteit
en `python3 tools/controleer.py` slagen zonder fouten. Alleen de bestaande
Meetlab-leerhulpwaarschuwing buiten Weerlab blijft staan.

Chromium 156.0.8078.79; drie breedtes, tenzij een historische route twee gebruikt:

| Controle | Resultaat |
| --- | --- |
| Gewone route, landschapsproef, A3, A3.1, wereldkaart | Alle vijf historische routes geslaagd |
| Bestaand regionaal onderzoek | 6 regio/breedtecombinaties + opslagfoutpaden |
| Grafieken/beginbodem/vergelijkgrafieken | 15 regio/breedtecombinaties, zeven grafiekkeuzes |
| Bestaande algemene opdrachten | 36 uitvoeringen |
| Nieuwe regionale opdrachten | 45 uitvoeringen, inclusief rekenfout-/goedpaden en referentieherstel |
| Bestaande seizoen-/sneeuwbediening | 18 combinaties |
| Nieuwe doorlopende winter-dooi | 6 combinaties, dagkeuze/herladen/toetsenbord |
| Regiovergelijkingen | 30 combinaties |
| Bestaande regionale matrix | 18 geslaagd; Firefox/WebKit ontbreken |
| Feedbackbehoud en opnieuw beoordelen | 3 breedtes |
| Werkvormen, eigen onderzoek, bediening, gericht contrast | 3 breedtes |
| Landschapsregressie/cache/fallback | 70 + 7 bytegelijke lagen; LRU/gedeelde opbouw/foutherstel geslaagd |

Geen onverwachte browser-/assetfouten in de controlerende matrices. Nieuwe modules
laden geen externe gegevens. Echte pijltoetsen en verschillende reduced-motion-
standen zijn gebruikt. Contrast ≥4,5:1 is gericht gemeten voor nieuwe feedback,
primaire controleknop en grafiekbijschrift; geen volledige WCAG-verklaring.
Compact resultaat: [testresultaten.json](testresultaten.json).

## Prestaties tegenover A4c

Zelfde cloudomgeving, Chromium, 390×1000, reduced motion; drie afwisselende koude
contexten per versie, geen andere eigen browserproeven tegelijk. Baseline A4c:
`2554c5c` (#358). Dezelfde onderschepping van lokale tekstbestanden voor beide
versies. De twee beeldframes zijn een meetproxy, geen fysieke scherm-/GPU-meting.

| Onderzoekspagina | A4c | A4d |
| --- | ---: | ---: |
| Eerste inhoud (FCP), gemiddeld | 293 ms | 297 ms |
| Navigatie tot gereed landschap en lettertypen | 1779 ms | 1831 ms |
| Invoerhandler, gemiddeld | 2,77 ms | 4,81 ms |
| Invoer tot tweede beeldframe | 31,35 ms | 31,13 ms |
| Dagberekeningen bij nieuwe waarde | 60 | 30 |
| Dagberekeningen bij herhaalde waarde | 60 | 0 |
| Dag + pauze zonder modelwijziging | 120 | 0 |
| JS-heap na expliciete GC | 14,20 MiB | 14,40 MiB |
| Chromium-RSS na GC | 557,27 MiB | 560,30 MiB |

De uitgebreidere pagina is circa 52 ms / 2,9% later gereed in deze meting.
De verwerking tot het tweede beeldframe blijft rond 31 ms. De grafiek kost circa
2 ms extra in de invoerhandler. Heap stijgt circa 0,20 MiB, RSS circa 3 MiB.
Geen claim van geheugenbesparing of bewezen lekvrijheid.

De cache bewaart maximaal zestien onveranderlijke resultaatparen, met acht gedeelde
profielreferenties. Een nieuwe waarde berekent alleen de gewijzigde 30 dagen;
dag/pauze/filters en herhaalde waarden rekenen niet opnieuw. De grafiek behoudt
zijn DOM bij gelijkblijvende gegevens. Landschappen worden bij modelschuiven niet
opnieuw opgebouwd.

| Losse Amazonegenerator | A4c | A4d |
| --- | ---: | ---: |
| Koude opbouw, gemiddeld | 1156,9 ms | 1157,9 ms |
| Cacheherhaling | 0,07 ms | 0,03 ms |
| Heap na GC | 14,72 MiB | 14,72 MiB |
| Chromium-RSS | 562,27 MiB | 563,63 MiB |

De generator blijft dus vrijwel gelijk (+0,08%); alle zeven PNG's blijven
bytegelijk. De historische A4c-rapportwaarde was 1115 ms; alleen bovenstaande
metingen in dezelfde huidige omgeving zijn geschikt voor de directe vergelijking.
RSS is de som van Chromium-processen, geen afzonderlijke GPU-meting. Absolute
tijden en de kleine verschillen zijn geen fysieke-telefoonbenchmark.
Ruwe gegevens: [onderzoek](prestaties-onderzoek.json),
[landschap](prestaties-landschap.json).

## Screenshots

Visueel beoordeelde contactbladen met uitsneden van landschap, grafiek, vrij
onderzoek en een uitgevoerde opdracht: [390 px](screenshots/onderzoek-390.jpg),
[768 px](screenshots/onderzoek-768.jpg), [1280 px](screenshots/onderzoek-1280.jpg).
Dit zijn samengestelde bewijsbladen van de vermelde viewports; de kolommen van
het contactblad zijn geen nagebouwde pagina-indeling. Slechts drie compacte
bestanden toegevoegd; historische screenshotarchieven niet herschreven.

## Grenzen, niet afgerond en volgende ronde

De implementatiefasen zijn afgerond binnen de onderwijsproef. Volgende zaken
zijn **niet gevalideerd of niet gebouwd** en worden niet als uitkomst aangeboden:

- Regionale ijking tegen meetreeksen, echte leerlingproeven en gemeten leerwinst.
  Alle dagprofiel-, bodem-, stress- en afvoercoëfficiënten blijven onderwijskeuzes.
- Stralings-/windgestuurde verdampingsvraag, aparte wortel-/bovenlaag, interceptie,
  bevroren bodem, capillaire opstijging, externe rivieraanvoer en diepe aquifers.
- Atmosferische vochtrecycling/bos-regenfeedback, convectieberekening en voorspelde
  neerslag; de klimaatkaart blijft een afzonderlijke bronlaag.
- Energiebalans, herbevriezing, sublimatie, landijsstroming en langetermijnverlies
  van bestaand Groenlands landijs. Seizoensselectie blijft een nieuwe beginsituatie;
  alleen de aparte winter-dooiproef geeft haar eigen voorraden door.
- Een volledige WCAG-audit met echte schermlezers, Safari/Firefox en fysieke
  mobiele hardware. Firefox en WebKit zijn expliciet overgeslagen, niet geslaagd.
- Productiepublicatie en promotie van proef naar gewone route.

Advies voor A4e: laat docent/leerlingen eerst de onderzoeksvragen, grafieken en
modelgrenzen beoordelen. Selecteer daarna brononderbouwde regionale tijdreeksen
met vaste periode en licentie, kalibreer/valideer op andere gegevens en rapporteer
gevoeligheid voor de onderwijscoëfficiënten. Test echte telefoon/Safari en een
schermlezer. Onderzoek pas daarna bevroren bodem, wortelzones of een energiebalans;
voeg geen exacte ontbossingsneerslag of ijskapverlies toe zonder passend model.
