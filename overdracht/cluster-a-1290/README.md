# Cluster A · Platentektonieklab en Waterbouwlab

Werkpakket A van [#1290](https://github.com/jtreinders/Oefenlab/issues/1290) op `codex/platentektoniek-waterbouw`. Bouw gestart op `0380c199` en bijgewerkt naar `4acddb3c` voor de model- en browserproeven. Beide labs staan op **in ontwikkeling**, wachtend op integratie. Zie [PR #1300](https://github.com/jtreinders/Oefenlab/pull/1300).

## Inventarisatie en status

Bevolkingslab en Wereldcijferslab behandelen demografie en gegevensvergelijking. Weerlab behandelt weer, klimaat en de waterkringloop. Het bestaande Waterlab in Natuurkunde gaat over fasen en temperatuur. Pompenlab modelleert pomptypen en pompkarakteristieken. Hydraulieklab toont druk- en krachttransmissie in oliesystemen. Turbinelab behandelt energiewinning. Scheidingslab oefent afzonderlijke scheidingsmethoden, zoals filtreren en bezinken. Waterbouwlab gebruikt enkele van dezelfde natuurkundige principes voor een schutsluis, een dijk, het peil van een polder en de gehele afvalwaterroute. Het gemaal heeft één ingesteld debiet per pomp. Daarmee blijft de werking van de pomp zelf onderwerp van Pompenlab.

De open PR's voor Rekenlab, Rekenhuis, Schaallab en de bestaande CI-voorstellen zijn bekeken. Er was geen open PR met inhoudelijke overlap. CBS-werkstand `#610` en Weerlab `#789` vallen buiten deze uitvoering van cluster A.

| Idee | Status | Pad in deze PR |
| --- | --- | --- |
| I-012 Platentektonieklab | In ontwikkeling | [Plaatgrenzen, aardbeving en tsunami](../../site/aardrijkskunde/platentektonieklab/index.html) |
| T-118 Waterzuivering | In ontwikkeling | [Afvalwaterzuivering](../../site/aardrijkskunde/waterbouwlab/index.html#zuivering/vrij) |
| T-119 Sluiswerking | In ontwikkeling | [Schutsluis](../../site/aardrijkskunde/waterbouwlab/index.html#sluis/vrij) |
| T-120 Dijk en grondwater | In ontwikkeling | [Dijk, kwel en piping](../../site/aardrijkskunde/waterbouwlab/index.html#dijk/vrij) |
| T-245 Grondwaterstroming door dijk | Deels | [Onderwijsmodel met één grondlaag](../../site/aardrijkskunde/waterbouwlab/index.html#dijk/vrij). Technische uitwerking van bodemprofielen en lokale druk ontbreekt. |
| Polder en gemaal uit #1290 | In ontwikkeling | [Polderpeil en waterbalans](../../site/aardrijkskunde/waterbouwlab/index.html#polder/vrij) |

## Registratievoorstel

Voeg bij Aardrijkskunde in `site/onderdelen.js` deze onderwerpen toe.

```js
{ id: "platentektoniek", naam: "Platentektoniek", icoon: "grafiek" },
{ id: "waterbeheer", naam: "Waterbeheer", icoon: "druppel" }
```

Voeg de volgende tegels toe. Kopieer voor elke tegel de JPEG van 480 × 240 px uit de eigen appmap naar het genoemde pad onder `site/img/`. De beelden zijn uitsneden van de interactieve SVG's.

```js
{
  vak: "aardrijkskunde", onderwerp: "platentektoniek",
  titel: "Platentektonieklab", soort: "Simulatie",
  schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  tekst: "Kies een plek op de kaart. Onderzoek plaatgrenzen, aardbevingen en tsunami’s.",
  zoektekst: "Onderzoek plaattektoniek, divergentie, convergentie, transformbreuken, subductie, gebergtevorming, vulkanisme, P- en S-golven en tsunami’s.",
  plaatje: "img/platentektonieklab.jpg",
  bestand: "aardrijkskunde/platentektonieklab/index.html"
},
{
  vak: "aardrijkskunde", onderwerp: "waterbeheer",
  titel: "Waterbouwlab", soort: "Simulatie",
  schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  tekst: "Bedien een sluis. Onderzoek dijkkwel, polderpeil en afvalwaterzuivering.",
  zoektekst: "Schut een schip. Onderzoek waterdruk, grondwater, kwel, piping, polders, gemalen, peilbeheer en de stappen in een rioolwaterzuivering.",
  plaatje: "img/waterbouwlab.jpg",
  bestand: "aardrijkskunde/waterbouwlab/index.html"
}
```

De [logboekconcepten](logboek-concepten.json) zijn klaar voor de redactiebron van de integratie-PR. De catalogusregistratie levert de vaklinks voor deze berichten. Beide concepten hebben een lege publicatiedatum en leeg publicatiebewijs.

## Modellen en toetsing

- De kaart gebruikt de GeoJSON van PB2002 (`339b0c56563c118307b1f4542703047f5f698fae`) en Natural Earth 1:110m v5.1.2. `kaartdata.mjs` bewaart de afgewerkte plaatvlakken, grenzen en kustlijnen lokaal. De equirectangulaire projectie gebruikt 2 SVG-eenheden per graad, lijnen vereenvoudigd met Douglas–Peucker op 0,42° en afgerond op 0,1 SVG-eenheid. Bronvermelding en licentie staan ook in het lab.
- Plaatverplaatsing gebruikt vaste snelheid en tijd in miljoenen jaren. De schuine beweging wordt ontbonden. Het aardbevingsmodel rekent twee golven in homogeen gesteente. Het tsunamimodel rekent reistijd en een illustratieve hoogte boven het plat. Beide vereenvoudigen het terrein en de ondergrond sterk.
- Voor sluis en polder liggen de volumebalansen vast. De dijk gebruikt hydrostatische druk en Darcy-stroming door één zandlaag. Het modelkanaaltje groeit vanaf de uittrede bij de ingestelde lesdrempel. Bij de afvalwaterzuivering sturen het debiet en de luchttoevoer de vracht die overblijft. Modelwaarden voor de Nederlandse voorbeelden zijn illustratief.
- Vier oefenniveaus per lab met zes vragen per ronde, adaptieve hulp en een voortgangsvinkje na vijf foutloze vragen. Vrije instellingen en een lopende oefenronde blijven in het geheugen bij werkvormwissels. De voortgangsvinkjes worden lokaal opgeslagen. Er is uitleg per model met vier stappen en gelijklopende beelden.
- Gerichte modeltests en alle uitlegbeelden: `node --test bronnen/{platentektonieklab,waterbouwlab}/tests/model.test.mjs`. De browserproef staat in [rooktest.py](rooktest.py). Start een lokale server uit `site/` en draai `python3 overdracht/cluster-a-1290/rooktest.py` met Playwright en Chromium. Browserpad en server zijn instelbaar met `OEFENLAB_CHROMIUM` en `OEFENLAB_TEST_URL`.
- Chromium op 1280, 390 en 320 px. De proeven dekken kaartbediening, plaatverplaatsing, aankomst van P- en S-golven, verandering van tsunamireistijd, een volledige schutting, piping, polderbalans, zuivering en oefenfeedback met lokaal voortgangsbehoud. De mobiele proef gebruikt touch en verminderde beweging. Browserproeven zijn gesimuleerd. Veldvalidatie, Safari en leerlingproeven vallen buiten de uitgevoerde dekking.

Integratie en kwaliteitsvrijgave blijven onderdeel van #1290.
