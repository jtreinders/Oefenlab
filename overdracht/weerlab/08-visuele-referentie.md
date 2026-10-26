# 8. Visuele referentie en opbouw van het landschap

Toegevoegd op 23 oktober 2026, naar aanleiding van "Weerlab – visueel ontwerp 2.0" van ChatGPT ([referentiebeeld](referentie/chatgpt-visueel-ontwerp-2.jpg)) en de vraag welke technische opbouw het landschap krijgt.

Stijlproef van mijn voorstel: [schetsen/stijlproef-landschap.svg](schetsen/stijlproef-landschap.svg). Daarin komen terrein, wolk, wolkenbasis, regen en de waarden aan de lijzijde rechtstreeks uit het rekenmodel. Alleen de berghoogte verschilt tussen de twee panelen.

## 8.1 Wat we overnemen uit de referentie

- **Landschap groot**: ± 75 % van de breedte op digibord en laptop; bediening rechts, inklapbaar op kleinere schermen. (Was 60 % in [deel 2](02-visueel-ontwerp.md); aangepast.)
- **Ondergrond in doorsnede** met lagen, infiltratie en grondwater.
- **Vaste kleuren per proces**: blauw voor water, groen voor planten, oranje voor energie (zon, warmte bij condensatie en verdamping). Steeds samen met een label of pijlvorm, nooit alleen kleur.
- **Rustig standaardbeeld**: weinig pijlen en begrippen; de leerling zet lagen aan.
- **Zoomreeks** landschap → proces → moleculen in drie panelen; dat sluit aan bij de zoomladder uit deel 2.
- **Vergelijken naast elkaar** (aanlandig en aflandig) met een staafje per stroom.

## 8.2 Wat niet klopt of niet past

**Inhoudelijk**
- Bij **Neerslag** wijzen de pijlen omhoog. Neerslag valt.
- Bij **Sneeuw en ijs** wijzen de pijlen omhoog; de grondwaterpijlen gaan omhoog de berg in. Smeltwater stroomt omlaag, grondwater stroomt naar lager gelegen plekken.
- Bij **Condensatie** suggereert het beeld dat damp recht omhoog gaat (ChatGPT zegt dat zelf ook). Luchtbeweging en faseovergang zijn verschillende dingen.
- De **regen valt uit een losse wolk boven zee**, niet waar de lucht tegen de berg opstijgt. Dat is precies het verband dat de app moet leren.
- Bij **Aflandige wind** is het een ander landschap (bruine woestijn). Een windrichting verandert een landschap niet; dat mengt weer en klimaat. In de app blijft het landschap gelijk; alleen de stromen en de regen veranderen.
- De wereldverkenner noemt de **Sahara**; het ontwerp noemt de Atacama. De Sahara is vooral droog door een hogedrukgebied, niet door een regenschaduw. Als voorbeeld van regenschaduw past de Atacama beter.
- Het vergelijkingspaneel toont staafjes zonder schaal of soort. In de app krijgt elk staafje het label berekend / klimaat / schematisch.

**Met de site-afspraken**
- Tabbladen **Ontdekken / Onderzoeken** worden **Uitleg · Oefenen · Vrij proberen** (B2, besloten).
- Een **schuif "detailniveau"** naast het onderwijsniveau: ik stel lagen voor (deel 2.5).
- **Windsnelheid** als schuif: doet in dit model niets aan de regen per kg lucht (deel 1.4).
- Knop **Start simulatie**: niet nodig; het model rekent direct bij elke wijziging.
- **Donkere, fotorealistische vlakken** en veel verlopen wijken af van de lichte, rustige vormgeving van de site. Op een digibord met daglicht zijn labels op een drukke foto slecht leesbaar.
- Het is een **gegenereerd beeld**. Elk nieuw beeld wordt anders, dus je krijgt geen reeks die precies op elkaar aansluit (berg hoog/laag, aanlandig/aflandig, zoomstappen). De rechten van gegenereerde beelden zijn bovendien niet altijd duidelijk (het open werkpunt over de 3D-torso laat zien hoe lastig dat achteraf is).

Conclusie: **goed als sfeer- en indelingsreferentie, niet als beeldmateriaal.**

## 8.3 De technische keuze: hoe bouwen we het landschap op?

### Optie A — één achtergrondafbeelding met interactieve lagen
- **Voor:** mooi, snel te maken.
- **Tegen:** de **berghoogte is de belangrijkste variabele** van de eerste simulatie. Die kan op een vaste afbeelding niet veranderen. Dan moet de simulatie zich aanpassen aan het plaatje: de wolkenbasis, de plek van de regen en de sneeuwgrens zouden niet kloppen met de getekende berg. Daarnaast: klikvlakken moeten met de hand op de foto worden gelegd en schuiven mee bij elke schermbreedte; een grote afbeelding is zwaar op telefoons.
- **Oordeel:** niet geschikt voor deze app.

### Optie B — volledig uit losse grafische elementen
- **Voor:** alles wat het model uitrekent, kan het beeld laten zien. Terrein, wolk, regen en sneeuwgrens volgen de getallen. Scherp op elk scherm, klein bestand, elk onderdeel heeft een naam en is met het toetsenbord bereikbaar.
- **Tegen:** minder natuurgetrouw; meer tekenwerk.
- **Oordeel:** geschikt, mits de tekenstijl rijker is dan mijn eerste schetsen.

### Optie C (ChatGPT) — achtergrondafbeelding + losse interactieve elementen, berg "later" dynamisch
- Het probleem van A blijft: de berg is geen latere toevoeging, maar zit in de eerste simulatie.

### Mijn advies: B, in een geïllustreerde stijl met lagen

Alles in **SVG**, in vier lagen:

| Laag | Inhoud | Rekent mee? |
|---|---|---|
| 1. Decor | lucht met zacht verloop, verre heuvels, horizon | Nee, vaste tekening |
| 2. Terrein | zee, kust, berg, binnenland, ondergrond met lagen en grondwater | **Ja**: de bergvorm wordt uit het terreinprofiel van het model getekend |
| 3. Processen | wolk, regen, sneeuw, damp- en waterpijlen, rivier | **Ja**: plek en hoeveelheid uit het model |
| 4. Bediening | klikvlakken, labels, zoomknoppen | Volgt laag 2 en 3 |

- De decorlaag mag natuurgetrouwer zijn (zachte verlopen, verre bergen, textuur in gesteente), want hij rekent niet mee.
- Bomen, huizen en details zijn kleine herbruikbare SVG-symbolen die op het terrein worden gezet. Zo blijven ze kloppen als de berg verandert.
- Hoogte is in de doorsnede sterk overdreven; dat staat in het beeld.
- Later een **landschapseditor** of **3D**: het terrein is dan al een profiel met getallen. Een 3D-hoogteveld kan uit hetzelfde profiel worden opgebouwd.

De [stijlproef](schetsen/stijlproef-landschap.svg) laat het principe zien: bij een berg van 800 m een kleine kapwolk en weinig regen (0,71 g/kg), aan de lijzijde 16,7 °C en 65 %. Bij 2500 m een wolk tegen de hele helling, sneeuw op de top, veel regen (3,62 g/kg) en aan de lijzijde 23,9 °C en 26 %. Dezelfde tekencode, alleen een ander getal.

De tekenstijl kan in fase 2 nog rijker. Ik stel voor dat JT dan twee of drie stijlvarianten van hetzelfde landschap naast elkaar beoordeelt, op het digibord en op een telefoon.

## 8.4 Besluiten die hieruit volgen

- **B9 (nieuw). Opbouw van het landschap:** optie B in SVG met vier lagen. *Advies:* zo besluiten. Een fotografische achtergrond niet gebruiken.
- Gevolg voor [deel 2](02-visueel-ontwerp.md): landschap ± 75 % breed; proceskleuren blauw/groen/oranje; rijkere decorlaag.
