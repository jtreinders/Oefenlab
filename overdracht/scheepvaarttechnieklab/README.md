# Scheepvaarttechnieklab

[Open het lab](../../site/techniek/scheepvaarttechnieklab/) · [Werkplan #1290, cluster M](https://github.com/jtreinders/Oefenlab/issues/1290) · branch `codex/scheepvaart-luchtvaarttechniek`.

Negen proeven voor vmbo, havo/vwo, mbo en hbo. Vrij proberen opent meteen met instelbare situaties, live meetwaarden, grafieken met tabellen en een te bewaren meting A. Verander bovenaan het niveau om meer onderzoeksopdrachten te zien. Uitleg biedt drie demonstratiestappen per module. Oefenen biedt per niveau zes vragen met afnemende hulp, inhoudelijke feedback en lokale opslag van beheersing. Gebruik de nummerpunten in de tekeningen of de onderdelenknoppen onder het beeld.

| Module | Proef | Modelgrens en controle |
| --- | --- | --- |
| [S1 Drijfvermogen](../../site/techniek/scheepvaarttechnieklab/#drijfvermogen/vrij) | Vrachtschip, tanker en containerschip, waterlijn, twee dichtheden en grensvolume. | Lineair groeiend waterlijnoppervlak tot dek. Detecteert onvoldoende volume zonder een zinktraject. Getest op Archimedes-evenwicht en overbelasting. |
| [S2 Stabiliteit](../../site/techniek/scheepvaarttechnieklab/#stabiliteit/vrij) | Dwarsdoorsnede met G, B, M, verschoven lading, vrij vloeistofoppervlak en GZ- en momentgrafieken. | Rechthoekige waterlijn en kleine-hoekbenadering. Geen betrouwbare grote-hoekcurve, slagzijadvies of kapseisgrens. Getest op tekens, symmetrie en tankcorrectie. |
| [S3 Ballast](../../site/techniek/scheepvaarttechnieklab/#ballast/vrij) | Twee tanks, kleppen en pomp met tijdgrafiek. Lading, trim en teruggekoppelde tankdoelen. | Vaste pompgrens en tankvolumes. Geen leidingverliezen of pompkarakteristiek. Getest op massabalans en verzadiging. |
| [S4 Schroef](../../site/techniek/scheepvaarttechnieklab/#scheepsschroef/vrij) | Draaiende schoepen, stroomlijnen, vaste en verstelbare spoed, koppel en vermogen. | Schematische open-watercoëfficiënten. Voor- en achteruitsituaties zijn afzonderlijke gevestigde toestanden. Getest op neutraal, omkering en asvermogen. |
| [S5 Cavitatie](../../site/techniek/scheepvaarttechnieklab/#cavitatie/vrij) | Drukminimum bij variabel toerental, plaatselijke drukgrafiek, dampbellen en implosie in een vergroting. | Kwalitatieve erosielocatie en geluids-/trillingsindex. Bellen worden niet individueel fysisch doorgerekend. Getest op drukdrempel en temperatuur. |
| [S6 Roeren](../../site/techniek/scheepvaarttechnieklab/#roeren/vrij) | Bovenaanzicht met spoor, roer, boegschroef, azimut, draaimaat en stopproef. | Giersnelheid uit een vaste momentfactor. Geen stroming, wind, ondiep water of botsingsmodel. Getest op remmen en symmetrie. |
| [S7 Aandrijving](../../site/techniek/scheepvaarttechnieklab/#scheepsaandrijving/vrij) | Vijf aandrijfketens met zuigers, generator, reductie, accu en schroef. | Vaste ketenrendementen. Accuvermogen gemeten vanaf de accuaansluiting. Energiebalans en vermogensgrenzen getest. |
| [S8 Weerstand](../../site/techniek/scheepvaarttechnieklab/#scheepsweerstand/vrij) | Wrijving, golfvorming, planeren en bulbsteven. Weerstands- en vermogensgrafieken. | ITTC-wrijvingslijn met schematische golf- en planermodellen. Geen geldig golfveld of rompoptimalisatie. Getest op stilstand, bulbregio en vermogen. |
| [S9 Onderzeeërs](../../site/techniek/scheepvaarttechnieklab/#onderzeeers/vrij) | Civiel onderzoeksvaartuig met drukromp, hoofdtanks, trimtank en duikroeren. | Een verticale bewegingsvergelijking, eerste-ordevulling en vast buitenvolume. Geen drukrompberekening of operationeel duikmodel. Getest op neutraal drijfvermogen, hydrostatische gradiënt en duikrichting. |

## Hergebruik en bronnen

De berekening gebruikt de valversnelling uit Hydraulieklab, de Antoine-functie uit Pompenlab en kruk-drijfstangkinematica plus arbeidsslagfrequentie uit Motorenlab. S3 gebruikt een P-regelaar die aansluit bij de tankproef van Regeltechnieklab. De koppeling van regelactie aan twee fysieke tanks is specifiek voor S3. Voor de aandrijfketens van S7 zijn de ketenverliezen fictieve onderwijswaarden. Bestaande motor-, pomp- en regelproeven blijven beschikbaar via de bronnen per module. ITTC, FAO, OpenStax en NIST staan bij **Voor de docent**. De technische tekeningen zijn eigen SVG en gebruiken bestaande Oefenlab-primitieven voor machineonderdelen. Stroomlijnen en drukvelden zijn schematisch en geen gevalideerde CFD.

## Controle

```sh
python3 bronnen/scheepvaart-luchtvaarttechniek/bouw.py --check
node --test bronnen/scheepvaart-luchtvaarttechniek/model.test.mjs
python3 tools/controleer.py
python3 -m http.server 3000 --bind 0.0.0.0 --directory site
# Tweede terminal, met Python Playwright en Chromium
python3 bronnen/scheepvaart-luchtvaarttechniek/browser.py --chromium /usr/bin/chromium --screenshots
```

Alle 19 modeltests zijn geslaagd. Chromium controleerde alle achttien onderdelen, werkvormen en grafieken op 1280, 768, 390 en 320 px. De proef omvat een volledige oefenronde per lab, meting A, toetsenbordbediening, opslagblokkade en axe in Vrij proberen. De ballastweergave tekende 23 keer in 1,2 s en stond stil bij pauze en buiten beeld.

De bouwcontrole vergelijkt de twee uitvoerkopieën met de bron in `bronnen/scheepvaart-luchtvaarttechniek/`. Pas de gedeelde bediening daar aan, en modelspecifieke bestanden in de eigen labmap. De browserproef gebruikt viewportemulatie. Praktijkvalidatie met leerlingen, controle in Safari op een fysiek iPad of iPhone en handmatige schermlezertoetsing vallen onder [#1290](https://github.com/jtreinders/Oefenlab/issues/1290).

[Desktop](beelden/desktop.jpg) · [Telefoon](beelden/telefoon.jpg) · [Ballast](beelden/ballast.jpg) · [Schroef](beelden/scheepsschroef.jpg) · [Cavitatie](beelden/cavitatie.jpg) · [Onderzeeër](beelden/onderzeeers.jpg)

## Voorstel voor de integratieronde

Gebruik het gezamenlijke [onderwerpvoorstel uit Fietstechnieklab en Spoorwegtechnieklab](../fietstechnieklab.md#registratievoorstel) uit [#1307](https://github.com/jtreinders/Oefenlab/pull/1307). Plaats dit onderwerp na `motoren` als het nog ontbreekt. Voeg beide tegels aan dat onderwerp toe.

```js
{ id: "mobiliteit", naam: "Mobiliteit", icoon: "rekenmachine" }
```

```js
{
  vak: "techniek", onderwerp: "mobiliteit",
  titel: "Scheepvaarttechnieklab",
  schooltype: "beide", hogeronderwijs: true, bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
  soort: "Lab",
  tekst: "Belaad en stuur een schip. Onderzoek ballast, scheepsschroeven en rompvormen.",
  zoektekst: "Onderzoek drijfvermogen, stabiliteit, ballast, scheepsschroeven, cavitatie, roeren, scheepsaandrijving, rompweerstand en een civiele onderzeeër. Voor vmbo, havo/vwo, mbo en hbo.",
  plaatje: "techniek/scheepvaarttechnieklab/tegel.jpg",
  bestand: "techniek/scheepvaarttechnieklab/"
},
```

| Technisch idee | Voorstel voor registerstatus en pad |
| --- | --- |
| T-144 Scheepsschroef | Gerealiseerd als onderwijsmodel, cataloguslabel In ontwikkeling. `techniek/scheepvaarttechnieklab/#scheepsschroef/vrij` |
| T-145 Roerwerking | Gerealiseerd als onderwijsmodel, cataloguslabel In ontwikkeling. `techniek/scheepvaarttechnieklab/#roeren/vrij` |
| T-151 Cavitatie | Behoud Pompenlab-verwijzing. Voeg variant `techniek/scheepvaarttechnieklab/#cavitatie/vrij` toe. |
| T-003, T-017, T-028 | Kruisverwijzing naar `techniek/scheepvaarttechnieklab/#scheepsaandrijving/vrij`. De maritieme keten vervangt de algemene motor- en hybride onderwerpen niet. |
| T-157 Niveauregeling | Aanvullende toepassing `techniek/scheepvaarttechnieklab/#ballast/vrij`. |

Neem de implementatie-PR bij deze verwijzingen op. Beide ideeënregisters bevatten geen apart ID voor de overige scheepvaartproeven. Reserveer voor die proeven geen nummers.

**Openbaar logboek voor de integratie-PR**. Concept-ID `scheepvaarttechnieklab-nieuw`. Titel **Nieuw Scheepvaarttechnieklab**. Omschrijving **Belaad en stuur een schip. Volg het water in ballasttanks, vergelijk aandrijvingen en onderzoek hoe een civiele onderzeeër stijgt en daalt.** Vak `techniek`, lab `techniek/scheepvaarttechnieklab/`, type `nieuw`, status `concept`. Bewijsbestanden `index.html`, `model.js`, `beeld.js` en `lessen.js` uit de labmap. Voeg de implementatie- en integratie-PR toe. Vul publicatiedatum en bewijs in na de livecontrole.
