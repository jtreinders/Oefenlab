# Cluster J · Bouwtechnieklab

Sessie 10 van [werkplan #1290](https://github.com/jtreinders/Oefenlab/issues/1290) op `codex/bouwtechnieklab`, vanaf `a26cf6ed`. Review via [PR #1304](https://github.com/jtreinders/Oefenlab/pull/1304). De leerlingroute staat in [Bouwtechnieklab](../../site/techniek/bouwtechnieklab/index.html) en opent in **Vrij proberen**. Gebruik bijvoorbeeld [`#balk/uitleg`](../../site/techniek/bouwtechnieklab/index.html#balk/uitleg) voor een directe link naar een werkvorm.

## Inventarisatie en hergebruik

`AGENTS.md`, `LABSTIJL.md`, `ONTWERPSTANDAARD.md`, `ONTWIKKELAFSPRAKEN.md` en beide centrale ideeënregisters waren leidend. Het mbo/hbo-curriculumregister gaf extra context voor de niveauverdieping. De inventarisatie is na de hervatting herhaald op de bijgewerkte main. De tak `claude/541-constructielab` bevat het werk dat via [#870](https://github.com/jtreinders/Oefenlab/pull/870) in main is opgenomen. De open [#1253](https://github.com/jtreinders/Oefenlab/pull/1253) behandelt de plaatsing van een boogbrug in Rekenhuis. De overige open PR's en actieve takken leverden geen overlappend Bouwtechnieklab op.

Bouwtechnieklab importeert de vakwerkoplosser, Pratt-geometrie, voertuiglastverdeling en materiaalgegevens uit [Constructielab](../../site/natuurkunde/constructielab/model.js). De uitgebreide balkproef ondersteunt willekeurige lastposities en twee soorten oplegging. De betonproef heeft een afzonderlijke doorsnedeberekening vóór en na scheurvorming. De hangbrug heeft een eigen kabelmodel voor een doorgaande hoofdkabel met verticale hangers. Constructielab ondersteunt zelf ook een tuibrug, met schuine kabels die elk aan een pyloon eindigen.

## Statusvoorstel ideeënregisters

Voorgestelde ideeënstatus **gerealiseerd als onderwijssimulatie**. Voor de catalogus geldt bij integratie het kwaliteitslabel **In ontwikkeling**. Laat #1290 open voor de integrator. Het algemene ideeënregister bevat voor cluster J geen I-ID.

| ID of opdracht | Voorgestelde status en ingang |
| --- | --- |
| T-107 · Krachten in vakwerkbrug | Gerealiseerd. [Vakwerkconstructies](../../site/techniek/bouwtechnieklab/index.html#vakwerk/vrij) en de vakwerkbrug onder [Brugconstructies](../../site/techniek/bouwtechnieklab/index.html#brug/vrij). |
| T-108 · Boogbrug | Gerealiseerd. [Brugconstructies](../../site/techniek/bouwtechnieklab/index.html#brug/vrij), standaardtype boogbrug. |
| T-109 · Hangbrug | Gerealiseerd. Kies Hangbrug in [Brugconstructies](../../site/techniek/bouwtechnieklab/index.html#brug/vrij). |
| T-110 · Betonwapening | Gerealiseerd. [Beton en betonwapening](../../site/techniek/bouwtechnieklab/index.html#beton/vrij). |
| T-111 · Voorgespannen beton | Gerealiseerd. [Voorgespannen beton](../../site/techniek/bouwtechnieklab/index.html#voorspanning/vrij). |
| T-112 · Fundering en paalbelasting | Gerealiseerd. [Funderingen](../../site/techniek/bouwtechnieklab/index.html#fundering/vrij), inclusief strook, plaat en paalgroep. |
| Balken en liggers uit sessie 10 | Gerealiseerd. [Balken en liggers](../../site/techniek/bouwtechnieklab/index.html#balk/vrij). Geen eigen ID. |
| Liggerbrug uit sessie 10 | Gerealiseerd. Kies Liggerbrug in [Brugconstructies](../../site/techniek/bouwtechnieklab/index.html#brug/vrij). Geen eigen ID. |

## Voorstel voor centrale registratie

Voeg bij vak `techniek` in `site/onderdelen.js` één onderwerp en één tegel toe.

```js
{ id: "bouwtechniek", naam: "Bouwtechniek en constructies", icoon: "grafiek" }
```

```js
{
  vak: "techniek", onderwerp: "bouwtechniek",
  titel: "Bouwtechnieklab", soort: "Lab",
  schooltype: "vmbo", bouw: "beide", hogeronderwijs: true, kwaliteitsstatus: "ontwikkeling",
  tekst: "Belast beton, funderingen en bruggen. Meet trek, druk, scheuren en doorbuiging.",
  zoektekst: "Onderzoek betonwapening, voorspanning, strook-, plaat- en paalfunderingen, balken, vakwerken, liggerbruggen, boogbruggen en hangbruggen. Voor vmbo, mbo en hbo.",
  plaatje: "img/bouwtechnieklab.jpg",
  bestand: "techniek/bouwtechnieklab/"
}
```

Kopieer [de tegeluitsnede van 480 × 240 px](../../site/techniek/bouwtechnieklab/tegel.jpg) naar `site/img/bouwtechnieklab.jpg`. Laat de integratie-PR de catalogusregistratie, sitemap en bijbehorende pagina-informatie genereren met de bestaande Oefenlab-tools. Een vermelding in Zo leer je dit kan volgen zodra er geschikte leerdoelen en een Toetslab-bank zijn.

## Functionaliteit, modelgrenzen en toetsing per module

| Module | Proef en metingen | Modelgrens en resterend risico | Gerichte controle |
| --- | --- | --- | --- |
| Beton en betonwapening | Stel puntlast, verdeelde last en staaloppervlak in. Vergelijk scheurvorming, betondruk, staaltrek en doorbuiging. Meet de verplaatsing en lees randspanningen af. | Rechthoekige sectie, bruto vóór scheuren, getransformeerd zonder trekbeton erna. Ideale hechting. De scheuren zijn schematisch. Het model extrapoleert elastisch tot het waarschuwingsbeeld en beschrijft geen scheurwijdte, schuifbreuk of nascheurpad na staalvloei. | Modeltest voor reacties, scheurgrens, evenwicht tussen betondruk en staaltrek. Browser vergeleek gewapend met ongewapend en bediende de meetcursor. |
| Voorgespannen beton | Stel kabelkracht, kabelpositie en procentueel verlies in. Volg werkzame kracht, uniforme druk, excentrische opbuiging, decompressie en de trekgrens aan beide zijden. | Rechte kabel na overdracht, bruto sectie en één verliesfactor. Verankering, kruip, krimp, relaxatie en gescheurd beton vallen buiten het model. | Modeltest voor centrische druk, verlies, opbuiging en trek aan de bovenrand. Browser zag opbuiging bij excentrische en nulbuiging bij centrische voorspanning. |
| Funderingen | Vergelijk strook, vierkante plaat en palen, met bodemkeuze, voetbreedte, paallengte en paalaantal. Meet contactdruk, zetting, mantel- en puntkracht en het diepteprofiel. | Ideale centrische last en lineaire onderwijsveren. Overgang bij de vaste laag is abrupt. Geen bodemonderzoek, consolidatie, groepseffecten, zijlast of verschilzetting. De curve voorbij de eerste grens is extrapolatie. | Modeltest voor oppervlakteratio, evenwicht per paal, diepteprofiel en overgang bij 6 m. Browser doorliep de drie typen en beide paalpuntlagen. |
| Balken en liggers | Kies scharnier en rol of een uitkraging. Varieer materiaal, doorsnede, lengte, puntlastpositie en verdeelde last. Lees reacties, dwarskracht, moment, spanning en doorbuiging. | Lineair elastische Euler–Bernoulli-balk, ideale steunen en een buigspanningsgrens. Afschuiving, verbindingen, kruip en zijwaartse instabiliteit vallen buiten de proef. | Modeltest met analytische midden- en einddoorbuiging, momentenevenwicht en sprong in dwarskracht. Browser testte de inklemming, wisseling van grafiek en een complete ronde. |
| Vakwerkconstructies | Plaats of verwijder diagonalen per vak. Verplaats de last, meet de kracht in iedere staaf en wijzig het kokerprofiel. De geanimeerde doorsnede toont mechanisme of knikschets. | Vlakke scharnieren met gelijk EA, staalvloeigrens en ideale Euler-knik. De getoonde mechanismevorm is één mogelijke bewegingsrichting. Er is geen groot-verplaatsingsmodel, lokale knik of herverdeling na een grens. | Modeltest voor trek, druk, symmetrie, schaalgedrag, knik en stabiliteit. Browser verwijderde en herplaatste een schoor en las een drukstaaf af. |
| Brugconstructies | Belast ligger-, boog-, vakwerk- en hangbrug met dezelfde verkeerslast. Bekijk dek, drievoudig gescharnierde boog, staven of hoofdkabel en meet verticale reacties, horizontale krachten, vervorming en eigen grenswaarden. | Dekgewicht is een vaste verdeelde last. De boog gebruikt kleine verplaatsingen. De kabel is inextensibel, heeft verticale hangers en vaste torentoppen. Wind, torsie, dek-kabelinteractie en dynamische instorting vallen buiten de modellen. De aparte demonstratiegrenzen zijn ongeschikt voor een vergelijking van werkelijk draagvermogen. | Modeltest voor evenwicht bij alle typen, het topscharnier en vaste kabellengte. Browser wisselde alle typen en verplaatste de last over de hangbrug met pauze en hervatten. |

Alle modellen zijn vereenvoudigd en ongeschikt voor werkelijke constructieberekeningen. De beweging bij het opbouwen en verplaatsen van lasten is een reeks statische toestanden. Eigen gewicht is buiten de brugproef bij de gekozen belasting op te tellen. De docentuitklap bevat formules en vakbronnen voor verdieping. Alle zes modules hebben vier lesstappen en een oefenronde van zes proeven met inhoudelijke feedback. Het basisbeeld dient vmbo, de metingen en regelopdrachten dienen mbo, en de formules met aannames geven hbo-verdieping. De beste score per module wordt lokaal bewaard. Vrije instellingen en een lopende ronde blijven in het geheugen bij een werkvormwissel.

## Uitgevoerde controles

```sh
node --test bronnen/bouwtechnieklab/tests/model.test.mjs bronnen/constructielab/tests/model.test.mjs
python3 tools/controleer.py
python3 -m http.server 3000 --directory site
# In een tweede terminal met Playwright en Chromium
python3 bronnen/bouwtechnieklab/tests/browser.py
```

- 15 gerichte Bouwtechnieklab-tests en 8 regressietests van Constructielab geslaagd. De modeltests zoeken voor elke praktische opdracht minstens één geldige instelling.
- Chromium op 1280, 390 en 320 px. Alle lesstappen, vaste en mobiele bediening, toetsenbordtabs, meetcursor, verminderde beweging, opslagblokkade, voltooiing van een ronde en herstel van de beste score na herladen werkten. De automatische axe-proef gaf geen ernstige of kritieke bevinding op de geteste vrij-proberenstand.
- De repositorycontrole gaf geen fouten en één bestaande waarschuwing voor de pauzeknop in Stereolab. Het lab gebruikt statische bronnen rechtstreeks vanuit `site/`.
- Vakcollegiale en leerlingvalidatie, Safari/WebKit, fysieke apparaten en handmatige schermlezertests staan nog open.
