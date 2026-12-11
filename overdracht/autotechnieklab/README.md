# Autotechnieklab

Cluster H van [#1290](https://github.com/jtreinders/Oefenlab/issues/1290), voor vmbo en mbo. Opent via `techniek/autotechnieklab/`. Een URL-fragment kiest onderdeel en werkvorm, bijvoorbeeld `#abs/vrij`, `#esp/uitleg` of `#vering/oefen`.

## Leerlingroutes

- **Vrij proberen** heeft zeven proefopstellingen, instelbare modelparameters, voorbeeldstanden en één meetklok voor het beeld, de waarden en de grafieken. Leerlingen kunnen pauzeren, op ¼×, ½×, 1× of 2× afspelen, tijdstippen kiezen en de laatste vier metingen per onderdeel vergelijken. Elke deelproef geeft een onderzoeksvraag.
- **Uitleg** heeft vier stappen per onderdeel, voorbeeldkeuze en verdieping. De grafiekcursor en doorsnede springen naar het bijbehorende meetmoment.
- **Oefenen** heeft per onderdeel zes vragen, hints met drie hulpniveaus, feedback en een overzicht. Vijf goede antwoorden gelden als beheerst. Alleen beheersing wordt lokaal opgeslagen, onder `autotechnieklab-voortgang`. Proefinstellingen, meetpunten en lopende rondes blijven tijdens werkvormwissels bewaard.

## Voorstel voor het technische ideeënregister

De status **gerealiseerd in [PR #1298](https://github.com/jtreinders/Oefenlab/pull/1298)** hoort bij de vermelde onderwijssimulatie. Op de startpagina past na registratie het kwaliteitslabel **In ontwikkeling**.

| ID | Status en ingang |
| --- | --- |
| T-033 | Gerealiseerd. [Remschijf en remklauw](../../site/techniek/autotechnieklab/#schijfrem/vrij). |
| T-034 | Gerealiseerd. [Trommelrem](../../site/techniek/autotechnieklab/#trommelrem/vrij). |
| T-035 | Gerealiseerd. [Vering en schokdempers](../../site/techniek/autotechnieklab/#vering/vrij). |
| T-036 | Deels gerealiseerd. [Resonantie van een kwartauto](../../site/techniek/autotechnieklab/#vering/vrij) bij golvend wegdek. Het bredere onderwerp trillingen blijft in het register staan. |
| T-136 | Gerealiseerd. [Hydraulische en elektrische stuurbekrachtiging](../../site/techniek/autotechnieklab/#sturen/vrij). |
| T-137 | Gerealiseerd. [ABS met vier ondergronden](../../site/techniek/autotechnieklab/#abs/vrij). |
| T-138 | Gerealiseerd. [ESP bij onderstuur en overstuur](../../site/techniek/autotechnieklab/#esp/vrij). |
| — | Gerealiseerd binnen cluster H. [Wielophanging](../../site/techniek/autotechnieklab/#ophanging/vrij) stond zonder eigen T-ID in de opdracht. Gebruik een nieuwe ID als de integrator een regel toevoegt. |
| T-139 | Buiten sessiescope. Elektrische aandrijving, batterijmanagement en regeneratief remmen horen bij cluster I. |

De aansluiting op Verbrandingsmotoren, Overbrengingen, Hydrauliek en Verkeerslab is inhoudelijk. De remdoorsnede past `F = p · A` toe, de ABS-sensor gebruikt wielomtreksnelheid en de remwegmeting begint bij de remactie. De overdrachtsbronnen waren [Motorenlab #679](https://github.com/jtreinders/Oefenlab/pull/679), [Overbrengingen #877](https://github.com/jtreinders/Oefenlab/pull/877), [Hydrauliek #875](https://github.com/jtreinders/Oefenlab/pull/875) en [Verkeerslab](../verkeerslab.md).

## Voorstel voor centrale integratie

Voeg aan de onderwerpen van vak `techniek` toe:

```js
{ id: "autotechniek", naam: "Autotechniek", icoon: "rekenmachine" }
```

Voeg één item toe aan `site/onderdelen.js`:

```js
{
  vak: "techniek", onderwerp: "autotechniek",
  titel: "Autotechnieklab", soort: "Lab",
  schooltype: "vmbo", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  tekst: "Kijk in remmen, stuurhuis en wielophanging. Vergelijk remmen met en zonder ABS.",
  zoektekst: "Onderzoek schijfrem, trommelrem, ABS, ESP, stuurbekrachtiging, vering, schokdempers en wielophanging. Geschikt voor vmbo en mbo.",
  plaatje: "img/autotechnieklab.jpg",
  bestand: "techniek/autotechnieklab/"
}
```

- Kopieer `site/techniek/autotechnieklab/tegel.jpg` naar `site/img/autotechnieklab.jpg`. De uitsnede (480 × 240) komt uit de eigen schijfremdoorsnede.
- Draai `python3 tools/vindbaarheid_site.py` voor de sitemap en de canonical `https://jtreinders.nl/techniek/autotechnieklab/index.html`. Draai `python3 tools/over_onderdeel.py` voor het centrale onderdeelblok.
- Neem [het logboekconcept](logboek-voorstel.json) over in `overdracht/logboek.json`. Vul bij catalogusregistratie `lab` met `techniek/autotechnieklab/` en zet `onderdeel` en `url` op `null`.
- De catalogus heeft een vmbo-label. Mbo staat in zoektekst en doelgroepomschrijving. Een link *Zo leer je dit* vraagt eerst om leerdoelen en een passende Toetslab-bank.

## Controle

```sh
node --test bronnen/autotechnieklab/tests/model.test.mjs
python3 tools/controleer.py
python3 -m http.server 3000 --directory site
# Tweede terminal, met Python Playwright en Chromium
CHROMIUM_BIN=/usr/bin/chromium python3 bronnen/autotechnieklab/tests/browser.py
```

De tien gerichte modeltests controleren krachten, remkoppel, drukfasen, remwegvolgorde, gripgrenzen, ESP-spiegelsymmetrie, stuurhulpkrachten, demping, resonantie, armgeometrie, eindige teken- en meetwaarden en de vragenbank. De browserproef controleert alle zeven beelden en grafieken, tijdsturing, de ABS-vergelijking, ESP-remwiel, wisselen van stuurbekrachtiging, een volledige oefenronde, behoud van metingen en oefenkeuzes, voortgang na herladen, toetsenbord, geblokkeerde opslag en minder beweging. Chromium op 1280, 390 en 320 px.

## Modelgrenzen en resterende risico’s

- De getallen stellen onderwijsvoorbeelden voor. De bandcurves, remdrukregelaar, laterale krachtgrenzen, stuurhulp en geometrie zijn vereenvoudigd en geven geen voertuigspecifieke voorspelling. De hogere blokkeerweerstand op los grind is bewust gemodelleerd om remweg van bestuurbaarheid te onderscheiden. De ABS-proef rijdt rechtuit en meet stuurvermogen niet afzonderlijk.
- Het ESP-voorbeeld toont mogelijke selectieve ingrepen. Echte regelaars kunnen meerdere wielen, motorkoppel en uitgebreidere sensoren gebruiken. Grote sliphoeken en het eindtraject bij verlies van grip zijn kwalitatief.
- De kwartauto kan geen loskomende band of aanslag simuleren. De dubbele draagarm is een voorprojectie zonder toespoor, stuurbeweging of krachtmetingen. De carrosserierol is bij die module gekoppeld aan opgelegde wielhoogtes. Dynamische demping staat in de module Vering en schokdempers.
- Vakcollegiale en leerlingvalidatie, Safari/WebKit, fysieke apparaten en handmatige schermlezertests staan nog open. Modelgrenzen en vakbronnen staan ook in **Voor de docent**.
