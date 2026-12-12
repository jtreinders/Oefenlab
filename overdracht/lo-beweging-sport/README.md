# Sessie 18 · Lichamelijke opvoeding, sport en bewegingsonderwijs

Werkpakket Q van [#1290](https://github.com/jtreinders/Oefenlab/issues/1290), branch `codex/lo-beweging-sport`. Begonnen vanaf `518bcc63` en vóór de eindcontrole bijgewerkt tot `11941ae6` van `main`. [PR #1313](https://github.com/jtreinders/Oefenlab/pull/1313).

## Ideeën en registratie

| Idee | Voorgestelde status bij integratie | Leerlingroute |
| --- | --- | --- |
| I-028 Bewegingsanalyselab | In ontwikkeling | [Vijf biomechanische proeven](../../site/natuurkunde/bewegingsanalyselab/index.html) en [virtueel practicum](../../site/natuurkunde/bewegingsanalyselab/index.html#practicum/vrij) |
| I-029 Tactieklab | In ontwikkeling | [Tactiekeditor voor vijf sporten](../../site/natuurkunde/tactieklab/index.html) |
| I-030 Trainingslab | In ontwikkeling | [Vijf trainingsmodellen](../../site/biologie/trainingslab/index.html) |

Bij de start was er geen parallel sportlab in de open PR’s of in de op onderwerp gecontroleerde Codex- en Claude-branches. `claude/714-kracht-beweging-vwo3` betrof het bestaande natuurkundeonderdeel Kracht en beweging. Het bestaande Bewegingsdiagrammen behandelt algemene grafieken en blijft via een verdiepingslink bereikbaar. Het nieuwe practicum vergelijkt de sportmodellen zelf, met hun actuele instellingen. Het brede natuurkunde-idee I-003 heeft een eigen reikwijdte. Voor de techniek-ID’s is er geen statuswijziging nodig.

Registreer de tegels bij integratie onder de bestaande vakken. Natuurkunde → Beweging is hier de ingang voor de biomechanische proeven en de meetbare ruimte op het tactiekbord. Maak bij Biologie dit onderwerp aan.

```js
{ id: "inspanning", naam: "Inspanning en herstel", icoon: "blad" }
```

Kopieer voor iedere tegel het bestand `tegel.jpg` uit de appmap naar het bijbehorende pad in `site/img/`. De beelden zijn 480 × 240 px en komen uit de interactieve modellen.

```js
{
  vak: "natuurkunde", onderwerp: "beweging",
  titel: "Bewegingsanalyselab", soort: "Simulatie",
  schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  tekst: "Vertraag sportbewegingen en meet gewrichtshoeken, krachten en bewegingstrajecten.",
  zoektekst: "Hardlopen, pasfrequentie, springen, afzet, grondreactie, werpen, squat, deadlift, uitvalpas, balans, afstand-tijdgrafiek en snelheid-tijdgrafiek.",
  plaatje: "img/bewegingsanalyselab.jpg",
  bestand: "natuurkunde/bewegingsanalyselab/index.html"
},
{
  vak: "natuurkunde", onderwerp: "beweging",
  titel: "Tactieklab", soort: "Simulatie",
  schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  tekst: "Teken loop- en passlijnen en speel spelsituaties in vijf teamsporten af.",
  zoektekst: "LO, teamsport, voetbal, basketbal, volleybal, hockey, handbal, opstelling, vrijlopen, druk zetten, screens, rotatie en omschakeling.",
  plaatje: "img/tactieklab.jpg",
  bestand: "natuurkunde/tactieklab/index.html"
},
{
  vak: "biologie", onderwerp: "inspanning",
  titel: "Trainingslab", soort: "Simulatie",
  schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  tekst: "Onderzoek energie, hartslag, trainingsbelasting en herstel met fictieve sporters.",
  zoektekst: "LO, sportopleiding, mbo, ATP-CP, anaerobe glycolyse, aerobe energie, hartslagreserve, interval, vermoeidheid, adaptatie en supercompensatie.",
  plaatje: "img/trainingslab.jpg",
  bestand: "biologie/trainingslab/index.html"
}
```

De drie openbare logboekconcepten staan in de [redactiebron](../logboek.json). Vul bij catalogusintegratie per concept `lab` met het voorgestelde bestandspad en zet `onderdeel` en `url` op `null`.

## Inhoud en lesgebruik

- **Bewegingsanalyselab.** Getekend 2D-zijaanzicht met gelede modellen, gewrichtshoeken, krachtpijlen, zwaartepunt en bewegingssporen. Kies een meetmoment, speel op 1×, ½× of ¼× en vergelijk met een referentie op dezelfde fractie van de beweging. Het practicum vergelijkt lopen, de zweeffase van een sprong en de vlucht van een worp op dezelfde verstreken tijd met afstand-tijd- en snelheid-tijdgrafieken.
- **Tactieklab.** Tien onderzoeksscenario’s. Versleep genummerde spelers en de bal, teken routes en neem posities op. De tijdlijn kan naar een opgenomen moment springen of lineair tussen momenten afspelen. Met pijlknoppen maak je dezelfde soorten wijzigingen. Keuzes in de onderzoeksopdrachten krijgen kwalitatieve feedback over ruimte, risico en timing. De zes oefenvragen per sport gaan over begrippen en spelposities.
- **Trainingslab.** Fictieve profielen, tijdcurves, instelbare scenario’s en referentielijnen. Klik in een grafiek of kies een meetmoment. Open de meetpunten als tabel om de assen en waarden te vergelijken. Modelcoëfficiënten en herkomst van de begrippen staan in *Voor de docent*.
- **Werkvormen.** Elk onderdeel opent in Vrij proberen en heeft vier uitlegstappen met beeld en een oefenronde van zes vragen, van basis naar toepassing. Hulp neemt af bij opeenvolgende goede antwoorden. Vanaf vijf foutloze antwoorden staat het onderdeel op beheerst. Alleen de beste oefenscore per onderdeel blijft in de eigen browser bewaard. Samenstellingen, opnames en vrije instellingen blijven tijdens de pagina open in het geheugen. Alle modellen en beelden worden lokaal geladen.

## Controles en beelden

```sh
node --test bronnen/lo/tests/model.test.mjs
python3 tools/controleer.py
python3 -m http.server 3000 --directory site
python3 bronnen/lo/tests/browser.py
```

- **15 modeltests geslaagd.** Onder meer voetcontact en cyclustijd, sprongtop en landingskracht, ideale kogelbaan en weerstand, externe momenten, balansgrens, opnametijd, passlijn, rotatie, overlappende energiesystemen, hartslagcontinuïteit en herstelcurves.
- **Chromium geslaagd op 1280, 390 en 320 px.** De eerste twee breedtes dekken de interactieve leerlingroutes, inclusief pointer-slepen, mobiel touch-slepen, toetsen, opnames, referenties en oefenvoortgang. Alle 16 onderdelen en 64 uitlegstappen zijn doorlopen. Op 320 px is de reflow gecontroleerd. De proef controleert ontbrekende of externe netwerkbestanden, consolefouten en geblokkeerde lokale opslag.
- **Sitecontrole geslaagd.** De bestaande waarschuwing voor de pauzeknop in Stereolab is buiten dit pakket. De bestaande CI controleert de branch.
- **Screenshots.** Bewegingsanalyse [desktop](../../bronnen/lo/beelden/bewegingsanalyselab-1280.jpg) · [telefoon](../../bronnen/lo/beelden/bewegingsanalyselab-390.jpg). Tactiek [desktop](../../bronnen/lo/beelden/tactieklab-1280.jpg) · [telefoon](../../bronnen/lo/beelden/tactieklab-390.jpg). Training [desktop](../../bronnen/lo/beelden/trainingslab-1280.jpg) · [telefoon](../../bronnen/lo/beelden/trainingslab-390.jpg).

## Grenzen van de lesmodellen

Bewegingsanalyse gebruikt één vlak en vaste segmentlengtes. De krachtproef rekent externe momenten van de afgebeelde last. Tactiek gebruikt handmatige keuzes en geometrische afstanden. De spelregels zijn bronnen voor uitleg en veldbelijning. De trainingscurves illustreren het gedrag van fictieve lesparameters. De browserproef simuleert een telefoon. Praktijkvalidatie met klassen en controle op een fysiek mobiel toestel met Safari vallen buiten deze ronde.
