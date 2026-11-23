# Rekenlab 4P · Bronkandidaten meten en meetkunde

Deze map bevat de vier bronmakers en de proefpagina. De
[acceptatiematrix](acceptatiematrix.md) legt de bewijsgrenzen per opgavenvorm
vast. De [integratieoverdracht](../integratie4p/acceptatie.md) beschrijft de
leerlingroute en de vastgestelde inclusieve trapeziumdefinitie.

## Uitgangspunt bij de bronoplevering

De [ontwerpbank](../../../overdracht/rekenlab-vaardighedenbank-ontwerp/vaardigheden.json)
en de toenmalige dekkingsmatrix vermeldden
rk.m.011, rk.m.012, rk.m.025 en rk.m.026 als ontbrekend. De actieve Rekenlab-stand
na [4N](https://github.com/jtreinders/Oefenlab/pull/579) is 76 vaardigheden
op 2.12.0. De registratie van **rk.v.025** betreft prijzen per maat en heeft
geen betrekking op **rk.m.025**. De Rekenlab-onderdelen voor meten oefenen
onder meer eenheidsomzetting. Getallen kent een rechthoekige ordening voor
vermenigvuldigen. Die technieken geven de vier bedoelde doelen geen eigen
bewijsroute.

Buiten Rekenlab bevat [Vlakke figuren](../../vlakke-figuren/LEESMIJ.md)
al oefeningen voor classificatie en hoeken, met eigen SVG-code, bediening en
opgavenlogica. De bestaande pagina's gebruiken zowel een indeling met
één parallel paar als een hiërarchie waarin een parallellogram ook onder een
trapezium valt. 4P gebruikt de inclusieve definitie consequent en toont haar
in de betreffende opdrachten. De bestaande productieroutes behouden hun eigen
antwoordcontract.

## Uitvoeren

Start een server in de repositoryroot en open
[de bronproef](http://127.0.0.1:8174/bronnen/rekenlab/bouwronde4p/).
Vaardigheid, tier, vorm en seed staan in de URL. Herladen reproduceert de
opgave. De bronproef registreert geen leerlingantwoorden of voortgang.

```sh
python3 -m http.server 8174 --bind 127.0.0.1
node --test bronnen/rekenlab/bouwronde4p/tests/model.test.mjs
```

Voer de browsertest uit terwijl de server draait. Gebruik de Chromium van
Playwright of wijs een lokale Chromium aan met `CHROMIUM_BIN`.
`REKENLAB_4P_BEELDEN` is optioneel en geeft de uitvoermap voor de vier
schermafbeeldingen aan.

```sh
npm install --prefix /tmp/rekenlab-4p-browser playwright@1.47.0 axe-core@4.10.3
NODE_PATH=/tmp/rekenlab-4p-browser/node_modules \
  CHROMIUM_BIN=/usr/bin/chromium \
  node bronnen/rekenlab/bouwronde4p/tests/browser.cjs
```

Elke maker exporteert `meta`, `make(tier, variant, trek)` en
`generate(tier, variant, seed)`. De seed gebruikt de bestaande deterministische
Rekenlab-functie. `opgave.mjs` beoordeelt een antwoordobject per veld. De
browserproef vertaalt een HTML-formulier naar dat object. Het SVG gebruikt
één schaal over beide assen. Geometrische eigenschappen volgen uit exacte
gehele vectoren. Tekenschalen en SVG-posities dienen alleen voor weergave.
Bij opgaven met een onbekende maat waar verhoudingen de uitkomst kunnen
weggeven, wordt een schets met een expliciete schaalnoot getoond.

## Oorspronkelijk integratievoorstel

Getoetst op `4fb604ce` met [4M](https://github.com/jtreinders/Oefenlab/pull/558)
en [4N](https://github.com/jtreinders/Oefenlab/pull/579) gemerged.
[4O](https://github.com/jtreinders/Oefenlab/pull/628) staat nog open bij
de bronoplevering en raakt de registratie, versies en historische controles.
Verwerk de 4O-uitkomst voordat de 4P-integratie begint. De huidige
[4N-acceptatiematrix](../integratie4n/acceptatiematrix.md) beschrijft het laatste
historische ijkpunt en de huidige scheiding tussen uitgifte, antwoord en bewijs.

1. Stel vóór een integratie-PR opnieuw de head van main, actieve registry en
   volgorde van integratierondes vast. Laat inhoudelijk beslissen hoe de
   gekozen trapeziumconventie in de leerlingroute wordt behandeld. Beoordeel
   ook de gelijkwaardigheid van de tekstweergave voor de beoogde doelgroep.
2. Leg vóór verandering een historisch ijkpunt vast van alle op dat moment
   ondersteunde sessie- en generatorversies, inclusief open opgave, hint,
   verbeterpoging en hervatting. Hergebruik de aanpak van
   [4N](../integratie4n/baseline-2110.mjs). Vergelijk oude vraagmodellen en
   opgeslagen sessies na de wijziging met dat ijkpunt.
3. Bouw in een afzonderlijke PR een adapter voor de nieuwe generatorversie en
   een SVG-visualisatie-ingang. Houd de leerlingvelden voor randselectie,
   eenheden, categorieën en redenen expliciet. Laat historische versies hun
   eigen invoer en correctie behouden. Test de drie routes correct,
   fout en gedeeltelijk ingevuld ook in gemengde en hervatte sessies.
4. Leg een inhoudelijk bewijsbeleid per tier vast. Neem verschillende vormen
   op en vereis zelfstandig eerste-antwoordbewijs. Leg bij .012 rekenbewijs
   en begripsbewijs afzonderlijk vast. Test dat hints, latere verbeteringen
   en verkennen geen nieuwe beheersing opleveren. Sluit overlapcredit en
   dubbel uitgekeerde Rekenhuisresultaten uit.
5. Werk de productie-dekkingsmatrix bij in de integratieronde. Voer de
   bestaande Rekenlab- en Rekenhuis-regressies, de browserbouw en de
   4P-matrix opnieuw uit. Technisch slagen geeft geen vrijgave. Activering
   vereist het inhoudelijke en technische vrijgavebesluit.

De integratie en het besluit over de leerlingconventie horen bij [issue #631](https://github.com/jtreinders/Oefenlab/issues/631).

## Beoordeelde browserbeelden

Alle vier beelden zijn uit de Chromium-proef met seed 42. De proef
opende alle 40 combinaties op beide breedtes en controleerde invoer, hints,
veldfeedback, SVG-tekst binnen het beeld, onderdelen van de tabvolgorde en
interactie met muis en touch. Op vier vormen per breedte vond de axe-audit
geen fouten binnen de geteste WCAG-regels.

| Beeld | Visueel beoordeeld |
| --- | --- |
| [Omtrek, 390 px](beelden/binnenlijn-uitsluiten-390.png) | De gekozen zijde is herkenbaar aan zowel lijnpatroon als vinkje. De maatlabels van BC en CD zijn na aanpassing afzonderlijk leesbaar. De stippellijn AC loopt door het vlak. |
| [Oppervlakte, 390 px](beelden/lengte-vergroten-390.png) | Het rooster houdt vierkante vakjes. Na één stap markeert de stippellijn de vorige buitenrand en blijft de toegevoegde kolom zichtbaar. |
| [Classificatie, 1280 px](beelden/trapezium-kiezen-1280.png) | Drie verschillende voorbeelden zijn naast elkaar te vergelijken. De conventie staat bij de opdracht en de figuren dragen letterlabels. |
| [Hoeken, 1280 px](beelden/hoek-bij-binnenlijn-1280.png) | De twee bogen en bijbehorende labels wijzen naar verschillende openingen vanaf A. De stippellijn is tegelijk been van de deelhoek. |
