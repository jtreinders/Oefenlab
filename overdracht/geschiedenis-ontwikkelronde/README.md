# Geschiedenis · ontwikkelronde cluster B

Werkplan [#1290](https://github.com/jtreinders/Oefenlab/issues/1290), cluster B. Ontwikkel-PR [#1295](https://github.com/jtreinders/Oefenlab/pull/1295). Branch [codex/geschiedenis-ontwikkelronde](https://github.com/jtreinders/Oefenlab/compare/main...codex/geschiedenis-ontwikkelronde).

| Idee en werkissue | Status in deze PR | Directe route | Inhoudelijke vervolgstap |
| --- | --- | --- | --- |
| I-015 · [#946](https://github.com/jtreinders/Oefenlab/issues/946) | Gerealiseerd op branch | [Tijdreislab](../../site/geschiedenis/tijdreislab/index.html) | Laat een geschiedenisdocent de geselecteerde peiljaren en contouren beoordelen. Houd de grens tussen bronfeit en kaartschets zichtbaar. |
| I-016 · [#949](https://github.com/jtreinders/Oefenlab/issues/949) | Gerealiseerd op branch | [Industriële Revolutie](../../site/geschiedenis/industriele-revolutie/index.html) | Beoordeel of leerlingen fictieve reeksen en Britse en Nederlandse feiten uit elkaar houden. |
| I-017 · [#950](https://github.com/jtreinders/Oefenlab/issues/950) | Gerealiseerd op branch | [Handelslab](../../site/geschiedenis/handelslab/index.html) | Laat de perspectieven op dwang en koloniale handel vakinhoudelijk beoordelen en controleer de bronleesbaarheid in de klas. |

## Didactiek en modellen

- **Tijdreislab.** Zes peiljaren (125–1993), drie uitsneden en kaartlagen voor bestuur, gebeurtenissen en handel. Een gestreepte contour legt een tweede peiljaar over hetzelfde gebied. Plaatspunten en een keuzelijst geven toegang tot broncontext. De gebieden en trajecten zijn eigen schetsen op een moderne kustlijn.
- **Industriële Revolutie.** Een fictieve textielstad groeit van 1780 tot 1900 in stappen van vijf jaar. Mechanisatie, fabrieksinvesteringen, woningbouw, vervoer en arbeidswetgeving beïnvloeden de uitkomst. Ingrepen gelden voor volgende stappen. Een bewaarde proef maakt een vergelijking per meetjaar mogelijk. Het stadsbeeld, vijf grafieken en de metingen komen uit dezelfde rekenkern. Britse en Nederlandse ijkpunten hebben afzonderlijke bronvermeldingen.
- **Handelslab.** Vijf netwerken tonen historische routes en goederenstromen. Routekeuze, vervoermiddel waar passend en extra reistijd veranderen de logistieke vergelijking. Leerlingen lezen ook perspectieven van getroffen groepen en onderzoeken koloniale macht. De kaart toont gedwongen overtochten als bronlaag. De logistieke berekening en goederenanimatie zijn daar uitgeschakeld.
- Elk lab opent op **Vrij proberen**, met vier beeldgestuurde voorbeelden in **Uitleg** en zes opdrachten per onderzoeksronde in **Oefenen**. Havo/vwo voegt bronkritiek en gecontroleerde vergelijkingen toe. Instellingen en beste resultaten worden lokaal bewaard. De docentblokken geven leerdoelen, bronnen en modelgrenzen.
- Kaarten gebruiken [Natural Earth 1:110m Land](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson), publiek domein. De GeoJSON is lokaal omgezet naar polygonen en op drie decimalen afgerond. Historische vlakken, routes, stadsbeeld, grafieken en tegeluitsneden zijn in deze PR gemaakt. Externe bronsites openen alleen via links.

## Integratievoorstel

Voeg na beoordeling het vakblok toe aan `window.VAKKEN` in `site/onderdelen.js`, bijvoorbeeld na Aardrijkskunde. Bruin `#7a4c24` is de voorgestelde vakkleur en komt overeen met de clusteropmaak.

```js
{ id: "geschiedenis", naam: "Geschiedenis", kleur: "#7a4c24", onderwerpen: [
  { id: "tijd-en-grenzen", naam: "Tijd en grenzen", icoon: "wereldbol" },
  { id: "industrie-en-samenleving", naam: "Industrie en samenleving", icoon: "grafiek" },
  { id: "handel-en-kolonisatie", naam: "Handel en kolonisatie", icoon: "wereldbol" }
]},
```

Voeg deze drie blokken toe aan `window.ONDERDELEN`. Verplaats de bijgeleverde tegeluitsneden volgens de gebruikelijke beeldmap: kopieer `site/geschiedenis/<lab>/tegel.jpg` naar `site/img/<lab>.jpg` voor de drie onderstaande namen. Alle drie zijn 480 × 240.

```js
{
  vak: "geschiedenis", onderwerp: "tijd-en-grenzen", titel: "Tijdreislab",
  soort: "Lab", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  tekst: "Vergelijk historische kaarten en ontdek hoe grenzen en handelsroutes veranderden.",
  zoektekst: "Reis door zes historische peiljaren. Vergelijk grenzen, bestuur en gebeurtenissen in Europa en de Lage Landen en volg wereldwijde handelsverbindingen.",
  bestand: "geschiedenis/tijdreislab/index.html", plaatje: "img/tijdreislab.jpg"
},
{
  vak: "geschiedenis", onderwerp: "industrie-en-samenleving", titel: "Industriële Revolutie",
  soort: "Simulatie", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  tekst: "Laat een textielstad groeien. Onderzoek banen, woningen, lonen en kinderarbeid.",
  zoektekst: "Vergelijk mechanisatie, stedelijke groei, woningbouw, transport en arbeidswetgeving in een fictieve industriestad tussen 1780 en 1900.",
  bestand: "geschiedenis/industriele-revolutie/index.html", plaatje: "img/industriele-revolutie.jpg"
},
{
  vak: "geschiedenis", onderwerp: "handel-en-kolonisatie", titel: "Handelslab",
  soort: "Lab", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  tekst: "Volg handelsroutes over land en zee en onderzoek koloniale macht en slavernij.",
  zoektekst: "Vergelijk vervoer op de Hanze, Zijderoutes, het VOC-netwerk, Atlantische routes en de Suezroute. Onderzoek goederenstromen, dwang en economische gevolgen.",
  bestand: "geschiedenis/handelslab/index.html", plaatje: "img/handelslab.jpg"
},
```

- Voeg `geschiedenis: 'Geschiedenis'` toe aan de namenlijst in `site/terug.js`. De teruglink verwijst al naar `index.html#vak-geschiedenis`. Tot registratie gebruikt hij het opschrift *Terug naar alle vakken*.
- Draai na registratie `python3 tools/vindbaarheid_site.py` en `python3 tools/over_onderdeel.py` voor de canonical, sitemap en de blokken *Over dit onderdeel*. Neem de gegenereerde wijzigingen mee in de integratie-PR.
- Voeg de drie regels uit [logboek-voorstel.json](logboek-voorstel.json) toe aan `overdracht/logboek.json`. Voeg het nummer van de integratie-PR toe aan `prs`; de ontwikkel-PR staat er al in. Laat de status op `concept` tot de live controle volgens het reguliere proces.
- Neem de gerealiseerde status, paden en PR over voor I-015, I-016 en I-017. De bijbehorende issues volgen de afronding door de integrator. Het techniekregister heeft voor dit cluster geen statuswijzigingen.

## Gerichte controle

```sh
node --test bronnen/geschiedenis-ontwikkelronde/model.test.mjs
python3 -m http.server 3000 --bind 0.0.0.0 --directory site
# In een tweede terminal met Python Playwright en Chromium beschikbaar:
GESCHIEDENIS_EXECUTABLE=/usr/bin/chromium python3 bronnen/geschiedenis-ontwikkelronde/browser.py
```

De modeltests controleren atlasdekking, de timing en gevolgen van ingrepen in de stad, en reistijd en het ontbreken van berekeningen voor gedwongen vervoer. De Chromium-proeven openen elk lab op 320, 390 en 1280 px en doorlopen de werkvormen, oefenfeedback, belangrijke instellingen en opslag. Er zijn geen ernstige of kritieke meldingen in de gerichte axe-scan van de startweergaven gevonden. Safari/WebKit, fysieke apparaten, een schermlezer en praktijkgebruik in de klas zijn hier nog niet beoordeeld.
