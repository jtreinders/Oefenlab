# Urban & Street — ronde 2

Werkbranch: `feature/rekenhuis-urban-ronde2-20261105`. Basis: gemergede PR #324 en actuele main `732f919`. De startbranch stond al op deze main. De open PR's #345, #337, #336 en #308–310 hebben geen Rekenhuis-afhankelijkheid. Geen productiepublicatie.

## Ontwerp en herstel

De twaalf handmatig toegevoegde SVG's kwamen geen van alle exact overeen met `generate-urban.mjs`. Alle 24 Urban-aanzichten komen nu uit die bron. `--check` vergelijkt ieder bestand en het manifest byte voor byte; de modelsuite voert dit ook uit. De browserdistributie is opnieuw gebouwd.

Productcontracten blijven: `urban-bed` 18 munten, 1×2, hoogte 66; `urban-chair` 9 munten, 1×1, hoogte 79; `urban-rug` 8 munten, 3×2, hoogte 3. De bestaande drie artikelen behouden hun ID, prijs en voetafdruk. Geen wijziging aan actieve collecties, opslagversie, rekenregels, beloningen of voorbeeldinventarissen.

De contactschaduw volgt de werkelijk geroteerde vloercontour met een kleine vaste lichtverschuiving. De vlakvolgorde houdt sterker rekening met hoogte, zodat het bedkussen zichtbaar blijft. Het grafische patroon ligt expliciet boven op het kleed, niet tussen de vlakken van de ondergrond. Het kleed gebruikt de bestaande `floor`-laag: meubels mogen erboven staan, twee kleden botsen onderling en de renderer tekent de vloerlaag vóór meubels. Hiervoor is geen wijziging in de plaatsingsengine nodig.

## Visuele bewijsvoering

`browser-urban.py` koopt alle zes objecten via de echte winkel met modelmatig verdiende munten, plaatst en draait ieder object afzonderlijk, bergt het op en bouwt vervolgens de kamer via de bediening. Op alle drie breedtes worden de nieuwe artikelen in vier rotaties vastgelegd. Op 1280 px worden ook de bestaande drie artikelen in vier rotaties vastgelegd.

- Kamer en bediening: `390-kamer.png`, `768-kamer.png`, `1280-kamer.png`.
- Kameruitsnede: `390-materialen.png`, `768-materialen.png`, `1280-materialen.png`.
- Winkel: `{breedte}-winkel.png`.
- Standaardschil ter vergelijking: `{breedte}-standaard.png`.
- Los geplaatste objecten: `{breedte}-urban-{bed,chair,rug}-{0,1,2,3}.png`.

Dit zijn directe Chromium-screenshots, zonder beeldbewerking. De drie volledige paginabeelden zijn na de laatste tekstcorrectie vastgelegd met `browser-urban-audit.py` en `REKENHUIS_AUDIT_SCREENSHOTS=overdracht/rekenhuis-urban-street/ronde-2`: hetzelfde geplaatste bezit in een modelmatig opgebouwd testspel, zonder selectie. De overige beelden komen uit de interactieve browserproef. Touch is ingeschakeld, DPR 1, viewporthoogte 1000. Referenties blijven de goedgekeurde concept-JPG, de Urban-referentiekaart en de ronde-1-beelden in `../screenshots/`. De illustraties zijn herkenbare eenvoudige vectorobjecten, geen gelijkwaardige vervanging van het schilderachtige concept. Materiaaltextuur, verlichting en decoratie horen bij ronde 3.

## Controle-uitkomsten

- Rekenhuis-modelsuite: **93 geslaagd, 0 mislukt**, 341,7 s. De acht Urban-controles zijn hierin opgenomen.
- Snelle Rekenlab-suite: **185 geslaagd, 0 mislukt**, 234,4 s.
- Urban-asset/integratiesuite opnieuw na de laatste illustratiecorrectie: **8 geslaagd, 0 mislukt**. Inclusief twee kleden die elkaar niet mogen overlappen.
- Browserbouwcontroles: **42 Rekenhuis- en 75 Rekenlab-modules in orde**.
- Sitecontrole: **geen fouten**; bestaande Meetlab-leerhulpwaarschuwing buiten scope.
- Definitieve `browser-urban.py`: **390, 768 en 1280 px geslaagd**. Zes aankopen, 24 rotaties per breedte, samen plaatsen, touchselectie, verplaatsen/opbergen, echte bestandsdownload en -import, herladen, oude voorbeelden en afscherming zonder parameter. Geen pageerror of HTTP-fout.
- `browser.cjs`: **volledig geslaagd**, met opslagversies 1–5, muis/touch/toetsenbord, huizen/verdiepingen, tuin/sport, 4B/4C/4D en echte bestandsimport. Geen JavaScript-fouten, ontbrekende bronnen of externe verzoeken. Renderproeven: 36 meubels ×10 124 ms; 12 kamers/24 meubels ×10 106 ms; landgoed ×10 246 ms.
- `browser-phase5a.cjs`: **geslaagd**. Echte corrector, 0/5/10 goede antwoorden op drie breedtes, beheersing, quota/locks/corruptie, timeout/herstel en dubbele ontvangers. Geen console-/netwerkfouten.
- `browser-phase5b.cjs`: **geslaagd**. Twintig zichtbare sommen per breedte, hervatten, beloning, kopen, plaatsen en beide apps herladen; blocked/silent/readback met retry exact één bon en geen dubbele betaling. Geen console-/netwerkfouten.
- `browser-urban-audit.py`: drie breedtes geslaagd, zes geladen afbeeldingen, geen console-/laadfouten, externe verzoeken of horizontale overloop. Definitieve audit na tekstcorrectie: 30 renders **256/175/162 ms** (390/768/1280). Geen claim over echte hardwareprestaties.

De eerste aangepaste Urban-browserrun stopte op een fout in het testscript (deselecteren na import had geen selectie meer); dit is hersteld en de definitieve volledige run slaagt. De visuele review vond bovendien een bedekt kussen en gedeeltelijk verdwenen kleedstrepen; beide tekenfouten zijn vóór de definitieve beelden hersteld.

**PR #347:** gemerged als `a73059c`; relevante bestanden op main gelijk aan geaccepteerde head `c64d298`. [Algemene CI](https://github.com/jtreinders/Oefenlab/actions/runs/42124872769) en [Rekenhuis-CI](https://github.com/jtreinders/Oefenlab/actions/runs/42124872741) geslaagd. Geen productiepublicatie.

De definitieve beelden zijn visueel bekeken op alle drie breedtes; alle twaalf nieuwe aanzichten zijn naast elkaar beoordeeld. Ankers blijven gelijk, bed/kussen en stoelrug draaien mee, het patroon blijft zichtbaar op de vloer. Geen logische overlap tussen meubels; bij de gecombineerde opstelling bedekt de kast vanuit de vaste kijkrichting een deel van het bureau. Alle objecten zijn daarom ook los vastgelegd. De schil is rustig en industrieel, maar beton, hout, staal en stof missen nog de fijnere textuur en lichtkwaliteit van het concept. Safari/Firefox en echte mobiele hardware zijn niet getest.

Actuele main `77deaca` opnieuw gecontroleerd en zonder conflict opgenomen: alleen het ideeënregister (#337) en een Weerlab-bewijsscript (#345), geen gewijzigde appbestanden of noodzakelijke Rekenhuis-voorganger.

Open PR’s #348–350 zijn nieuwe Rekenlab-bronproeven en geen voorgangers voor deze wijziging; #346 betreft Weerlab. Hun werk is ongemoeid gelaten.

Voor exacte reproductie van ronde 2: checkout mergecommit `a73059c`. De actuele generator en browserproef zijn vanaf ronde 3 uitgebreid naar negen artikelen en schrijven uitsluitend in `ronde-3/`; de zestig ronde-2-beelden zijn ongewijzigd bewaard.
