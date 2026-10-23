# 1. Functionele specificatie

Wat de app moet kunnen, gezien vanuit leerling en docent. Hoe het eruitziet staat in [deel 2](02-visueel-ontwerp.md); hoe het rekent in [deel 3](03-simulatiemodel.md).

## 1.1 Doel

Leerlingen begrijpen dat water op aarde rondgaat tussen **voorraden** (zee, lucht, wolk, sneeuw, bodem, grondwater, rivier, planten) en dat de **plek** (zee of land, berg, windrichting, begroeiing) bepaalt hoeveel regen er valt.

De app is een model, geen weerbericht. De eerste versie gaat over het **klimaat** (gemiddelde toestand) en over **processen**, niet over het weer van morgen.

## 1.2 Doelgroep

Voorstel: vmbo leerjaar 1 tot en met vwo 6 (zie beslissing B1). Drie niveaus: **Basis**, **Gevorderd**, **Verdieping** ([deel 4](04-didactiek.md)).

## 1.3 Werkvormen (tabbladen)

De site heeft vaste tabbladen. Ze dekken de "twee modi" uit het ChatGPT-plan:

| Tabblad | Bedoeling (ChatGPT-term) | Wat de leerling doet |
|---|---|---|
| **Uitleg** | Ontdekken | Klikt op onderdelen van het landschap, ziet de waterstromen, zoomt in. Korte teksten, steeds één stap. |
| **Oefenen** | Onderzoeken, met opdrachten | Krijgt een onderzoeksvraag, voorspelt eerst, verandert één variabele, controleert. Hint en feedback volgens de site-afspraken. |
| **Vrij proberen** | Onderzoeken, zonder opdrachten | Alle schuiven, vergelijken en meetpaneel. Geen opdrachten. |

Alle drie gebruiken **hetzelfde landschap en dezelfde modeltoestand**. Wisselen bewaart instellingen en antwoorden.

## 1.4 Functies van de eerste stabiele versie (1.0)

### Landschap
- Eén vaste doorsnede: zee – kust – loefhelling – bergkam – lijhelling – binnenland met rivier.
- Klikbare onderdelen: zee, lucht boven zee, wolk, berg (sneeuw), bodem, grondwater, rivier, bos.
- Waterstromen als bewegende pijlen, met dikte naar grootte (alleen als het model een grootte uitrekent; anders vaste dikte en de tekst "schematisch").
- **Lagen** aan/uit: waterstromen, wolken en neerslag, temperatuur en luchtvochtigheid, grondwater. Dit is het "detailniveau": wat je ziet, los van het niveau van de uitleg.

### Instelbare variabelen (Oefenen en Vrij proberen)
| Variabele | Bereik | Standaard |
|---|---|---|
| Temperatuur van de lucht boven zee | 0 – 30 °C | 15 °C |
| Relatieve luchtvochtigheid boven zee | 30 – 100 % | 80 % |
| Windrichting | Aanlandig / Aflandig | Aanlandig |
| Berghoogte | 0 – 3000 m | 1500 m |
| Begroeiing op de loefhelling | kaal – bos | gemengd |
| Zeewatertemperatuur (alleen Verdieping) | 0 – 30 °C | gelijk aan lucht |

Windsnelheid staat er bewust **niet** in versie 1.0: in dit model verandert die de regen per kilo lucht niet, alleen hoe snel het gebeurt. Een schuif die niets doet, leert leerlingen iets onjuists. Windsnelheid komt terug bij verdamping (fase 3).

### Moleculaire zoom (versie 1.0)
- **Verdamping** aan het zeeoppervlak: moleculen, temperatuurschuif, sommige moleculen ontsnappen, sommige komen terug.
- **Condensatie** in een stijgend luchtpakketje: moleculen hechten aan een condensatiekern; er ontstaat een wolkendruppeltje.
- **Van wolkendruppel naar regendruppel**: geen moleculen, wel druppels (schaalbalk, botsen en samensmelten).

Sneeuw, ijs en planten (transpiratie) volgen in een latere fase.

### Vergelijken
- Twee situaties naast elkaar (of onder elkaar op een telefoon), bijvoorbeeld aanlandig en aflandig, of berg 500 m en 2500 m.
- De app toont welke variabelen **verschillen** en welke **gelijk** zijn gehouden.

### Meetpaneel (Gevorderd en Verdieping)
- Grafiek langs de doorsnede: hoogte van het terrein, temperatuur, relatieve luchtvochtigheid en regen.
- Meettabel: de leerling legt een meting vast (bijvoorbeeld "berg 1000 m → regen loefzijde"), maximaal tien regels.
- Elk getal heeft een label: **berekend door het model**, **klimaatgemiddelde (bron)** of **voorbeeldwaarde**.

### Water volgen
- De leerling kiest "volg een druppel" en ziet één mogelijke route. Een tweede klik geeft een andere route. Tekst: water volgt geen vaste route.

## 1.5 Voortgang en privacy
- Alleen `localStorage` met prefix `weerlab_`, in `try { } catch`. Werkt ook zonder opslag.
- Bewaard: gekozen niveau, lagen, instellingen, beantwoorde opdrachten. Niets naar een server.

## 1.6 Niet in versie 1.0
Wereldkaart of -bol, 3D-landschap, landschapseditor, seizoenen, luchtdruk en fronten, oceaanstromen, klimaatverandering, sneeuw/ijs-zoom, transpiratie-zoom. Deze staan wel in het ontwerp van de rekenkern ([deel 5](05-architectuur.md)), zodat ze later passen.

## 1.7 Aansluiting op de site
- Plek: `site/aardrijkskunde/weerlab/` (map, meerdere bestanden), bron in `bronnen/weerlab/`.
- Tegel in `onderdelen.js`, soort **Simulatie**, nieuw onderwerp **Weer en klimaat** bij aardrijkskunde.
- Later een knop "Zo leer je dit" (`leren/`), zodra er een Toetslab-bank met leerdoelen is.
- Verwijzingen naar Waterlab (fasen van water) en Deeltjeslab, met relatieve links.
