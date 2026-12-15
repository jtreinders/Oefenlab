# Centrale afbeeldingenbibliotheek

`afbeeldingen.json` is de enige catalogus. De site werkt als gewone statische HTML/CSS/JavaScript; een build, database of externe API is niet nodig. De URL wordt bepaald ten opzichte van de centrale module, zodat labs ook in submappen werken.

## Een afbeelding gebruiken

Vanuit `site/scheikunde/`:

```js
import { getAfbeelding, toonAfbeelding } from '../afbeeldingen/bibliotheek.js';
const afbeelding = await getAfbeelding({
  onderwerp: 'bekerglas', categorie: 'labmateriaal', type: 'lijntekening'
});
// afbeelding is null als geen passende goedgekeurde afbeelding beschikbaar is.
await toonAfbeelding(document.querySelector('#illustratie'), {
  onderwerp: 'helium', categorie: 'atoommodellen', type: 'rutherford-3d'
});
```

Laad daarnaast `../afbeeldingen/bibliotheek.css`. `toonAfbeelding` maakt een afbeelding met afmetingen, alt-tekst en verplicht inhoudelijk bijschrift. De functie dwingt goedkeuring af. Een ontbrekend bestand of een ontbrekende catalogus laat de bestaande uitleg intact. Bij snel wisselen wint de laatste aanvraag.

Gebruik bij een herkenningsvraag `{ anoniem: true }` als derde argument. Daarmee verdwijnen de naam uit de alt-tekst en het bijschrift. Gebruik deze optie alleen wanneer er een equivalente manier is om de oefening zonder beeld te doen. De beheerbrowser en broncode zijn geen beveiligde toetsomgeving.

Voor gewone HTML kan een lab een lege plek opnemen:

```html
<div class="ol-afbeelding-host" data-afbeelding-onderwerp="suiker"
     data-afbeelding-categorie="stoffen" hidden></div>
<script type="module" src="../afbeeldingen/koppelingen.js"></script>
```

Dit gebruikt dezelfde centrale module. De koppeling reageert ook op nieuw gerenderde leskaarten. Gebruik een expliciet onderwerp; selecteer geen afbeeldingen door trefwoorden in vraagteksten te raden.

## Goedkeuring en fallback

- Standaard worden uitsluitend regels met `status: "goedgekeurd"` geselecteerd.
- `goedgekeurd`, `controle_nodig` en `afgekeurd` zijn de enige statussen. Een nieuwe afbeelding begint bij `controle_nodig` en `goedkeuring: null`.
- `goedkeuring` vermeldt de grondslag: gebruikersgoedkeuring voor de losse atoommodellen; een beschreven inhoudelijke herkenningscontrole bij de overige vrijgegeven illustraties. Dit is geen nieuwe docentgoedkeuring. De vrijgave geldt alleen binnen de beschreven toepassing en met het bijschrift.
- Een aangevraagde ontbrekende goedgekeurde Rutherford-afbeelding valt terug op een beschikbaar goedgekeurd los Bohr-model van hetzelfde element. Als ook dat ontbreekt, is de uitkomst `null`. Geen ander element of ongecontroleerd model als vervanger.
- Voor helium is alleen een los 2D-model beschikbaar. De fout gelabelde samengestelde beelden gelden niet als goedgekeurde helium-3D-versie.
- Een vergelijking met een ongecontroleerde 3D-helft krijgt geen goedkeuring door de goedkeuring van de 2D-helft. De vergelijkingen zijn niet gesplitst en de deeltjes zijn niet aangepast.
- `alleenGoedgekeurd: false` is alleen voor beheerinzage. Leerlingonderdelen gebruiken `toonAfbeelding`, dat deze optie niet toestaat.

## Metadata en bronnen

`didactisch_gebruik` maakt de beschreven toepassing expliciet. `licentie` is
`null` en `licentiestatus` is `niet_vastgelegd` wanneer de aangeleverde registratie
geen licentiebewijs bevat. Een inhoudelijke goedkeuring is geen bewijs van rechten.
Er zijn geen licenties verzonnen of goedkeuringsstatussen verhoogd. De centrale
leerlingselectie blokkeert daarnaast 3D-atoombeelden buiten waterstof, helium,
lithium en stikstof, ook als een catalogusregel per ongeluk goedgekeurd wordt.

Ieder record bevat onderwerp, categorie, Nederlands WebP-pad, type, beschrijving, bijschrift, mogelijke labs, werkelijk gekoppelde labs, niveau, status, grondslag van de goedkeuring en opmerkingen. `voorkeur` bepaalt welk vrijgegeven beeld bij een algemeen onderwerp wordt gekozen. `weergave` onderscheidt `bohr-2d`, `bohr-3d` en `rutherford-3d`. `zoektermen` bevat onder andere bestaande labnamen zoals `keukenzout` en `olie`.

De bron-ID blijft gelijk wanneer een foutieve naam wordt gecorrigeerd. Zo is `glas-vergelijking` de bron-ID van kaarsvet, maar zijn onderwerp en nieuw bestandspad correct. `bronbestand` en `bron_sha256` verwijzen naar het oorspronkelijke bestand in de aangeleverde ZIP. De oorspronkelijke PNG/JPEG-bestanden blijven in die bronpakketten; alleen de kleinere WebP-versies gaan mee in de website. Er zijn geen bronnen verwijderd of identieke bestanden samengevoegd: geen van de 96 bronnen was byte-identiek.

`gebruikt_in` vermeldt de beelden die de huidige koppelingen daadwerkelijk kunnen tonen; `geschikte_labs` is een indicatie voor toekomstig gebruik, geen ingebouwde koppeling. Ook goedgekeurde beelden die nog niet zijn gekoppeld staan in de beheerbrowser.

## Beheer en uitbreiding

Open `afbeeldingenbibliotheek.html` via de webserver. Deze pagina is niet opgenomen in de leerlingnavigatie en heeft `noindex,nofollow`. Ze is wel bereikbaar voor wie het adres kent; er is geen login.

Voeg een nieuw geoptimaliseerd WebP-bestand en een catalogusregel met unieke ID toe. Vermeld de bron ook in `controles/afbeeldingen/inventaris.json`. Controleer eerst de inhoud en leg een eventuele goedkeuring expliciet vast. Een versienummer is geen bewijs van goedkeuring. Vul `gebruikt_in` pas na een werkelijke koppeling en controle in. Pas zo nodig de gerichte browserproeven aan wanneer nieuwe goedgekeurde atoommodellen worden aangeleverd.

Controle vanaf de repositorymap:

```sh
python3 controles/afbeeldingen/controleer.py
python3 controles/afbeeldingen/controleer.py --git
node controles/afbeeldingen/selectie.test.mjs
python3 tools/controleer.py
python3 controles/afbeeldingen/browser.py
python3 tools/browsertest.py
```

De laatste twee controles hebben Playwright, Chromium en toestemming voor een lokale webserver nodig. `CHROMIUM` kan voor de gerichte browserproef een ander browserpad aangeven. Alle bestanden onder `site/` kunnen zonder aanvullende handmatige configuratie naar de bestaande hosting.

## Vijf goedgekeurde herkenningsbeelden — issue #17

Op 18 oktober 2026 zijn vijf originele WebP-bestanden toegevoegd uit
`oefenlab-integratie-afbeeldingen-deel1.zip`. De bestanden zijn byte-identiek aan
het tweede aangeleverde pakket `oefenlab-afbeeldingen-goedgekeurd-deel1.zip`.
`overdracht/afbeeldingen-goedgekeurd-deel1.json` bewaart de aangeleverde paden,
afmetingen en SHA256-controlesommen. Deze vijf originelen blijven op hun
manifestafmetingen, ook boven 1280 pixels; de controle verifieert hun exacte hashes.

De vrijgave geldt voor herkenning. De gasbrander toont vier standen (derde en
vierde blauw), zonder aansteekinstructie of informatie over geluid. Het onderzoek,
de rolmaat en de liniaal mogen niet voor exacte meetopgaven worden gebruikt.
De liniaal is de goedgekeurde versie zonder potlood. De beelden zijn beschikbaar
via de centrale selectie en beheerbrowser; er zijn geen nieuwe labkoppelingen
gelegd (`gebruikt_in` blijft leeg). De rechtenstatus blijft `niet_vastgelegd`,
omdat de aangeleverde metadata geen licentiebewijs bevat.

## Deel 2 — issue #19

De zeven originele WebP-bestanden en hun ongewijzigde manifest staan nu in de
bank en `overdracht/afbeeldingen-goedgekeurd-deel2.json`. Vijf beelden zijn alleen
voor herkenning goedgekeurd: smartphone-bellen, oordopjes-en-luidspreker,
veiligheidsbril, materialen-overzicht en practicumwerkplek-veilig. Bijschriften
vermelden de beperkingen. Materialen herkennen is geen bewijs van stofzuiverheid;
de practicumfoto is geen volledige veiligheidsinstructie.

Bij verwerking van deel 2 zijn twee bestanden op verzoek van de eigenaar bewaard
als `controle_nodig` (inmiddels vervangen door herstelbatch 3, zie hieronder):
- `aggregatietoestanden-water`: toont warm, lauw en koud water; geen eenduidig
  overzicht van vast, vloeibaar en gasvormig water. Geen nauwkeurig deeltjesmodel.
- `scheidingsmethoden-overzicht`: toont een brede NaSk-collage, geen overzicht
  van scheidingsmethoden; geen instructies aan de collage ontlenen.

De bron-ID's en bestandspaden zijn behouden voor traceerbaarheid; beschrijvingen
benoemen de werkelijke inhoud. Het originele manifest bevat de aanvankelijke
gebruikersgoedkeuring en is bronmateriaal; de actuele catalogusstatus is leidend.
De toenmalige afwijkende beelden kregen geen goedkeuring of geschikte/gekoppelde
labs en werden uitgesloten van leerlingselectie.
Voor alle zeven blijft `gebruikt_in` leeg en de licentiestatus `niet_vastgelegd`.
De exacte manifesthashes en afmetingen worden gecontroleerd, zoals bij deel 1.

## Herstelbatch 3 — issue #21

De twee verkeerde deel-2-bestanden zijn op dezelfde paden vervangen door de exact
visueel goedgekeurde WebP-versies uit `oefenlab-afbeeldingen-batch3-herstel.zip`.
Alleen de twee bijbehorende records zijn van `controle_nodig` naar `goedgekeurd`
gegaan. Er zijn geen nieuwe labkoppelingen; alle overige records zijn ongewijzigd.
De oude bestanden staan uitsluitend in Git-historie, zonder selecteerbaar record.

`overdracht/afbeeldingen-batch3-herstel.json` bewaart het originele herstelmanifest.
Bij controle heeft dit manifest voor deze twee paden voorrang op het historische
deel-2-manifest. De WebP-hash wordt aan de daadwerkelijke bytes getoetst.
`bronbestand` en `bron_sha256` zijn de aangeleverde oorspronkelijke PNG-registratie;
die PNG's zitten niet in de herstel-ZIP en konden niet zelfstandig worden geverifieerd.
De broninventaris bewaart daarnaast de actuele WebP-hash en de vervangen registratie.

De waterplaat onderscheidt vast, vloeibaar en gasvormig H₂O, met onzichtbare
damp bij de tuit en gecondenseerde vloeibare druppeltjes verderop. De modellen
zijn schematisch, niet voor exacte dichtheden of afstanden. De dichtheidstekst
in de plaat is voor ijs niet correct: ijs is minder dicht dan vloeibaar water.
Deze beperking staat expliciet in het bijschrift; geen beeldbewerking uitgevoerd.

Het scheidingsoverzicht bevat precies filtreren, bezinken en afgieten,
destilleren, indampen, extraheren en magnetische scheiding. Het is bedoeld
voor herkennen van methoden; niet als uitvoerings- of veiligheidsinstructie.


## Voorbereidingsbatch vanaf plant — 19 oktober 2026

32 nieuwe WebP-bestanden staan onder `img/verschijnselen/`, `img/zintuigen/`,
`img/hefbomen/` en `img/katrollen/`. De originele bytes en afmetingen zijn
behouden. `overdracht/afbeeldingen-vanaf-plant-manifest.json` bewaart het originele
manifest; de controle verifieert de WebP-hashes en afmetingen eraan.

Alle 32 staan op `controle_nodig`: de bronstatus `goedgekeurd_voor_voorbereiding`
is geen definitieve leerlingvrijgave. `geschikte_labs` en `gebruikt_in` zijn leeg.
De beelden kunnen in de beheerbrowser worden beoordeeld; de leerlingselectie
blijft ze blokkeren. De bestaande 108 records en alle bestaande goedkeuringsgrenzen
zijn behouden. Het controleverslag per beeld staat in
`overdracht/afbeeldingen-vanaf-plant.md` en het bijbehorende JSON-bestand.

Bij `katrol-bouwtakel` volgt de beschrijving de feitelijke emmer aan één vaste
katrol, in plaats van de onjuiste manifestomschrijving met een betonblok en een
losse katrol. Overige mechanische beelden vragen beoordeling van draaipunten,
contactkrachten, touwroutes en bevestigingen voordat er uitleg of berekeningen
op worden gebaseerd. Ooranatomie vraagt eveneens inhoudelijke controle.

De oorspronkelijke PNG-bronhashes en AI-/licentieclaim zijn als aangeleverde
herkomstinformatie geregistreerd; ontbrekende PNG's en rechten zijn niet
onafhankelijk geverifieerd. Er is geen licentie verzonnen of extra vrijgave gedaan.

## Eigen foto's van JT — 16 november 2026

66 eigen foto's van JT staan als `foto` in de bank, onder `img/meten/fotos/`,
`img/labmateriaal/fotos/`, `img/proefopstellingen/fotos/` en `img/stoffen/fotos/`.
Ze zijn bijgesneden (hand en lege achtergrond weg) en verkleind tot maximaal
1280 pixels; verder niet bewerkt. `bronbestand` is de originele `IMG_….jpeg`,
`bronstatus` is `eigen_foto`, `licentiestatus` is `eigen_werk`.

Alle 66 zijn op 16-11-2026 door JT goedgekeurd ("Keur alles goed"); gebruik ze
binnen de beperkingen in het bijschrift. `geschikte_labs` en `gebruikt_in` zijn leeg.
`voorkeur` is -1: bij een algemeen onderwerp (zoals maatcilinder) blijft de bestaande
vrijgegeven afbeelding de standaardkeuze. Vraag een eigen foto op met zijn `id`.
De drie maatcilinderfoto's hebben een veld `aflezing` (7,3, 4,0 en 3,0 ml, marge 0,1 ml),
vastgesteld door JT. De waarde staat bewust niet in het bijschrift.
Ook de veerunsterfoto's hebben een `aflezing`: 0,5 N per gewichtje van 50 g
(marge 0,1 N); volgens JT komt dat overeen met de schaal. De foto's met de schaar
en de losse veer hebben nog geen vastgestelde aflezing.

- Meten: multimeter, voltmeter, ampèremeter, thermometer, maatcilinder van 10 ml
  met vloeistof, losse veer met liniaal, veerunsters van 5 N en 10 N, doos
  gewichten van 50 g. Bij afleesfoto's staat in het bijschrift dat de aflezing
  nog niet is vastgesteld; gebruik ze niet als antwoordsleutel.
- Labmateriaal: meetsnoeren, bouwstenen NTC, LDR en relais, reageerbuisknijper,
  kroezentang, spuitfles, metalen indampschaaltje, bekerglas van 150 ml.
- Proefopstellingen: Maagdenburger halve bollen, uitgangsstoffen van negen
  neerslagreacties, bruistabletproeven.
- Stoffen: zestien genummerde reageerbuizen (`stof-buis-01` t/m `16`). De namen en
  specificaties volgen de inhoudslijst van JT (19-11-2026, #533), inclusief de
  handgeschreven correctie: 5 = terpentine, 6 = azijn. Herken de stoffen niet
  uitsluitend aan hun uiterlijk. Vraag de beelden anoniem op bij een herkenningsvraag.

Draaireeksen en video's van dezelfde fotosessie staan in de mediabibliotheek (zie hieronder).

## Video's en draaiers (mediabibliotheek)

`site/media/catalogus.json` beschrijft video's (`soort: "video"`) en draaiers
(`soort: "draaier"`, 360°-fotoreeksen). De bestanden staan in `site/media/video/`
(MP4 + stilstaand beginbeeld als WebP) en `site/media/draaiers/<naam>/01.webp …`.
Dezelfde statussen en goedkeuringsregels als bij de foto's.

Gebruik in een lab, vanuit `site/scheikunde/`:

```html
<link rel="stylesheet" href="../afbeeldingen/bibliotheek.css">
<div data-media-id="neerslag-cuso4-na3po4" hidden></div>
<div data-media-id="draaier-teclubrander" hidden></div>
<script type="module" src="../afbeeldingen/media.js"></script>
```

Of met `toonMedia(host, { id })` uit `media.js`. Alleen goedgekeurde items worden
getoond; een fout of ontbrekend item laat de plek leeg.

- **Video:** speelt nooit vanzelf, heeft bediening, geen geluid, een beginbeeld en
  een bijschrift dat zegt wat je ziet (gekoppeld met `aria-describedby`).
- **Draaier:** slepen met muis of vinger, of de schuif gebruiken (ook met de
  pijltjestoetsen). Alleen het eerste beeld laadt meteen; de rest bij de eerste beweging.
- De beheerpagina `afbeeldingenbibliotheek.html` heeft tabbladen Foto's · Video's · Draaiers.
- `controles/afbeeldingen/controleer.py` controleert ook de mediacatalogus en
  `selectie.test.mjs` draait `media.test.mjs` mee.
