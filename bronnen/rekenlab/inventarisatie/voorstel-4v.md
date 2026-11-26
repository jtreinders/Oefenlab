# Rekenlab 4V · integratievolgorde

De bronpakketten [#708](https://github.com/jtreinders/Oefenlab/pull/708) en
[#709](https://github.com/jtreinders/Oefenlab/pull/709) leveren acht makers.
De zes nieuwe IDs passen bij de bestaande exacte corrector voor benoemde
velden. De twee getallendoelen gebruiken al een actief ID. Werk vanaf de
gemergde 4U-basis. Het [ijkpunt van 2.19.0](../historie/v219-baseline.json)
legt 76.480 vraagmodellen met beoordelingen en 109 opgeslagen sessies vast.
De historische controle herstelt die sessies en voltooit ze onder 2.19.0.
Bij de twee uitbreidingen moeten ook de historische vaardigheidsdefinities
en beleidsregels uit hun versie worden gelezen.

| Volgorde | Kandidaten | Afhankelijkheid en productieacceptatie |
| --- | --- | --- |
| 1 | rk.v.023, rk.m.023, rk.b.028 | Hergebruik exacte prijzen uit 4E, exacte eurocenten en de gegevenstabellen. Toets kortingsvoorwaarden en gelijke prijzen, betaalafronding, en even aantallen of meerdere modi. |
| 2 | rk.v.020, rk.m.033, rk.b.006 | Sluit de toegankelijke SVG uit pakket B aan. Hergebruik voorkennis over verhouding en vlakke figuren, lengte en oriëntatie, en onafhankelijke asschalen uit 4T. |
| 3 | rk.g.010, rk.g.014 | Bind constructies uit 4M en deelstappen uit 4J aan de bestaande IDs. Bewaar variantkeuze, generator, policies en sessies per historische versie. Historische sessies mogen bij gerichte consolidatie alleen een vorm uit hun eigen cohort krijgen. Voeg nieuw zelfstandig bewijs per vorm toe en behoud het eerste beheersingsfeit zonder tweede beloning. |

De adapter kan hetzelfde patroon gebruiken als 4U. Controleer bij de
constructie dat de leerling de afmetingen zelf instelt en dat de
weergave reageert. Controleer bij exact delen beide geldige splitsingen,
het grootste passende veelvoud en de afzonderlijke deelstappen. De productieproeven bepalen de dekking van elk doel. Een gekozen splitsing toont de bevraagde deelstap. De bron toetst geen vrij gekozen deelalgoritme. De stand en voortgang
worden bijgehouden in [#707](https://github.com/jtreinders/Oefenlab/issues/707).
