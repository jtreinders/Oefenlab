# Overdracht: Bloedsomlooplab

## Wat het is
Een oefenlab bij biologie leerjaar 2 (vmbo BB, kader, TL), hoofdstuk 8 *Hart en bloedvaten* van Vivo Biologie 2 kgt, plus gaswisseling uit 9.3.
- Pagina: `site/biologie/bloedsomloop/bloedsomlooplab.html`
- Toetsbank: `toetslab/banken/hart-en-bloedvaten.vragen.js`
- Bouwen: `bronnen/bloedsomlooplab/BOUWEN.md`

## Keuzes van JT (niet terugdraaien)
- **Het schema volgt JT's bordschema.** Het hart is één geheel, met RB en LB boven en RK en LK onder. Links lopen de aders, rechts de slagaders.
  - Organen van boven naar onder: hoofd, longen, hart, lever, darm (schuin onder de lever), nieren, benen.
- **Niveauknop BB · Kader · TL:**
  - BB: longen, hart en lichaam, met aorta, holle ader, longslagader en longader.
  - Kader: daarbij lever, darm, nieren en benen.
  - TL: daarbij het hoofd.
- **Namen en nummers van JT:**
  - 1 aorta, 2 leverslagader, 3 darmslagader, 4 nierslagader, 5 beenslagader;
  - 6 leverader, 7 nierader, 8 beenader;
  - 9 hoofdslagader, 10 hoofdader (alleen TL);
  - 11 holle ader, 12 longslagader, 13 longader, 14 poortader.
  - Geen armen. Het boek zegt halsslagader/halsader en bovenste/onderste holle ader; dat staat in de info-teksten.
- Foto's van het lesmodel op school zijn alleen gebruikt als voorbeeld voor eigen tekeningen. Ze staan niet in de site.

## Hartdoorsnede (14-11-2026)
- De doorsnede bij **Hart** is een AI-beeld (gemaakt met ChatGPT) dat JT als uitgangspunt koos. Het zwart rond het hart is vervangen door de lichte achtergrond van het lab; de namen staan er in donkere letters bij.
- JT wilde **eenvoudige hartkleppen**: twee slippen per klep, zonder peesdraden en zonder de spiertjes eronder. Die zijn uit het beeld gehaald; de browser tekent de slippen.
- Het beeld trekt echt samen (boezems in fase A, kamers in fase B). De drie fasen en hun verdeling zijn dezelfde als voorheen: A 0–0,15 · B 0,15–0,5 · C 0,5–1.
- Onder het hart loopt een **hartfilmpje** mee. De letters P, QRS en T staan alleen aan bij niveau vwo.
- De voettekst noemt de methode niet meer (verzoek JT). De leerdoelen en paragraafnummers in de uitleg zijn gebleven.
- Het schema met *Hart als doorsnede* gebruikt nog de eenvoudige eigen tekening; dat is een ander beeld dan dit hart.
- Bouwen: `bronnen/bloedsomlooplab/BOUWEN.md`, punt 3.

## Open punten
- **Anatomische controle van het AI-hart door een vakdocent.** De onderste holle ader verdwijnt achter het hart; je ziet niet waar hij de rechterboezem in gaat. De kleppen en de samentrekking zijn een schematische weergave.
- **Licentie van de organen in het 3D-torso nagaan.** Het is hetzelfde model als in het Spijsverteringslab; zie werkpunten in het project.
- **De extra vaten in 3D** (naar hoofd, lever, darm, nieren, benen) zijn een schema in 3D, geen exacte anatomie.
- **Idee: oefening bij de nummers van het torso op school.** Daarvoor is de nummerlijst van dat model nodig.

## Presentatie en leerstrategie (15-11-2026)

Presentatielab heeft nu **Hart en bloedvaten**, met dezelfde zeven doelen en
vier bankniveaus. Schema's, hart V3, bloedbeelden en afweer komen live uit
het lab; hartfasen, verhoudingen en bediening blijven behouden. De zichtbare
link **Zo leer je dit** staat naast de drie werkvormen en opent de bestaande
vijf leerdoelgroepen. Gerichte links ondersteunen onderwerp, niveau, stap,
vrij onderdeel en `#oefen` (ook bij een hashwijziging binnen de pagina).
Zie [implementatie, controles en beperkingen](presentatie-hart-en-bloedvaten.md).
Geen publicatie gestart.

## Hart van buiten met kransvaten (15-11-2026, ter visuele beoordeling)

Aparte branch `codex/hart-buitenaanzicht`, vanaf main `8d6c65df` (inclusief
#484). Onafhankelijk van de nog open presentatie-PR #492. Niet mergen of
publiceren zonder beoordeling door JT.

- Originele, door JT aangeleverde AI-illustratie:
  `bronnen/bloedsomlooplab/hart-buitenaanzicht/referentie.png` (1330 × 1182).
  Dit is het aangeleverde bestand, geen nieuw gegenereerd hart.
- Website: `site/biologie/bloedsomloop/hart-buitenaanzicht.webp` (1.481.636
  bytes), lossless en RGB-pixelgelijk aan de bron; oorspronkelijke verhouding.
  Bouwscript: `bronnen/bloedsomlooplab/maak-hart-buitenaanzicht.py`.
- Alleen de fabriek `TK.fig.krans()` is vervangen. Die wordt direct gebruikt
  in Vrij proberen → Hart en via `toonFig` in de standaarduitlegstap
  *Kransslagaders en kransaders* en de vwo-stap *Kransvaten*.
- De checkbox en de bestaande zuurstoftekortuitleg zijn ongewijzigd.
  `root._zetVerkalk(aan)` schakelt een CSS-klasse op de bestaande figuur;
  het img-element en de bron blijven gelijk. De rode kransslagader rechts
  krijgt een plaatselijke **schematische vaatwanduitsnede** met twee gele
  afzettingen en een smalle resterende binnenruimte. Dus vernauwing van het
  lumen, niet simpelweg een stip of een kleiner getekende buitenwand.
  Middelpunt (914,577), rotatie 29°, lengte 66 bronpixels. De uitsnede ligt
  langs het rode vat tussen ongeveer (884,561) en (942,595), vóór het witte
  aanwijspunt. Geen spierverkleuring of willekeurige wijziging van anatomie.
  Een vergroot detail toont dezelfde uitsnede en hetzelfde lokale beelddeel.
  De schematische aard en betekenis van de kleuren staan in gewone tekst.
- De volledige illustratie schaalt proportioneel, tot de beschikbare
  kolombreedte. De basis kan in een nieuw tabblad op volledige resolutie
  worden bekeken. Digitale vergroting van het detail vergroot ook de
  bronpixels; de uitleg-overlay blijft vectorieel scherp.
- De zes ingebakken labels blijven voorlopig behouden. Daarnaast: image-alt,
  dynamische status en een native details/summary met zes Nederlandstalige
  onderdelen/functies in gewone HTML. Geen dubbele labels over het beeld.
  Een labelvrije basis is onderzocht maar niet gemaakt: reconstructie van
  achtergrond/aanwijslijnen kan beeldresten opleveren; verwijderen bij de
  uiteinden kan vaatdetails aantasten. Het oorspronkelijke beeld blijft
  beschikbaar voor een gecontroleerde, latere bewerking. Een echt labelvrij
  bronbeeld verdient de voorkeur voordat deze versie als oefenplaat dient.
  De nieuwe labels zijn nog niet los verbergbaar in het beeld.

### Afzonderlijke controle van de zes aanwijslijnen

Coördinaten zijn de witte eindpunten in de bron, geen anatomische links/rechts.
De lijnen en vaten zijn visueel bekeken op het originele beeld en op de
mobiele/desktopweergave; kleur en ligging zijn geen medische goedkeuring.

| Aanduiding | Eindpunt circa | Visuele bevinding |
|---|---|---|
| Bovenste holle ader | (367,204) | Op het grote verticale blauwe vat linksboven. |
| Aorta | (885,224) | Op de rode aortaboog, boven de blauwe longslagader. |
| Longslagader | (1029,352) | Op de rand van het grote blauwe vat naar rechts. |
| Kransslagader links in beeld | (340,687) | Op een donkerrood oppervlakkig vat langs de linker hartrand. Oorsprong uit de aorta niet volledig zichtbaar. |
| Kransslagader rechts in beeld | (949,599) | Op het rode oppervlakkige vat rechtsboven; de overlay eindigt vóór dit punt. Oorsprong/vertakkingspatroon door vet en omliggende structuren deels aan het zicht onttrokken. |
| Kransader | (774,899) | Op het blauwe oppervlakkige vat rechts van het midden onderaan. Afvoer naar de sinus coronarius niet zichtbaar. |

**Aan JT/vakdocent vóór inhoudelijke goedkeuring:** beoordeel vooral de
kleine extra rode stomp aan de linkerzijde van de aortaboog/ascenderende aorta
naast de drie grote takken (wat stelt die voor?), de niet volledig zichtbare
oorsprongen van de kransslagaders en de veneuze afvoer. Er is geen anatomie overschilderd
om zulke onzekerheden te verbergen. De termen links/rechts in beeld benoemen
geen anatomische linker/rechter kransslagader. Technisch gereed is geen
anatomische vrijgave; gebruik het beeld voorlopig als te beoordelen model.

### Uitgevoerde controles

- Repositorycontrole: 188 HTML-bestanden in orde; JavaScript-syntaxis groen.
- Lossless beeldvergelijking, oorspronkelijke afmetingen/verhouding en lokale
  beeldpaden gecontroleerd.
- Alle code buiten `F.krans()` in het tekeningenbestand exact gelijk aan main.
  Hart V3-code/data/beelden, app.js, vragen, uitleg en vwo-code bytegelijk;
  daarmee ook bloedcelroute, oefeningen en antwoordcontrole behouden.
- Chromium via HTTP op **390, 768 en 1280 px**: normaal en vernauwd;
  checkbox met toetsenbord, dynamische status, zes toegankelijke beschrijvingen,
  groter-openlink, vier niveaus en alle A/B/C-fasen, pauze/afspelen,
  hartslagschuif, Namen tonen en beide uitlegvarianten. Geen horizontale
  overloop, console-/paginafouten, ontbrekende bestanden of externe verzoeken.
  De ongewijzigde ingebakken labels overlappen niet. Op een telefoon zijn ze
  klein; gebruik de HTML-beschrijvingen of volledige basisafbeelding.
- Toetslab `build.py --check`, 10 bouwtests en de bestaande acceptatieregressie
  (3294 beoordelingen over 96 families) geslaagd. Geen Toetslab-bestanden of
  andere biologielabs gewijzigd.
- Screenshots van beide toestanden op 390 en 1280 px staan onder
  `bronnen/bloedsomlooplab/tests/screenshots/` en worden in de PR getoond.

Niet getest: fysieke telefoon/tablet/digibord of pen, fysieke schermlezer,
Safari/WebKit/Firefox, volledige sitebrede browsermatrix of leerlingpraktijk.
Geen anatomische vakdocentgoedkeuring of WCAG-certificering geclaimd.
Geen publicatie gestart; de PR blijft open voor visuele/anatomische review.
