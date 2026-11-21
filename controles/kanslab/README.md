# Kanslab — eindcontrole proefversie

Op 20 november 2026 opnieuw uitgevoerd vanaf GitHub-main `f5cad549` met de cataloguscorrecties. De browsers gebruikten lokaal HTTP, Playwright 1.65.1, Chromium 156.0.8078.79, WebKit 27.2 en axe 4.14.1 op Linux. De suite controleerde 390, 768, 1024, 1280 en 1920 px.

## Schermbeelden

| Werkvorm of experiment | Desktop 1280 × 1000 | Mobiel 390 × 844 |
| --- | --- | --- |
| Kop of munt na 10.000 worpen | [Beeld](desktop-coin.webp) | [Beeld](mobiel-coin.webp) |
| Dobbelstenen na 10.000 worpen | [Beeld](desktop-dice.webp) | [Beeld](mobiel-dice.webp) |
| Galtonbord na 10.000 balletjes | [Beeld](desktop-galton.webp) | [Beeld](mobiel-galton.webp) |
| Oefenen met antwoordfeedback en voorbeeldproef | | [Beeld](mobiel-oefenen-feedback.webp) |
| Uitlegstap 8 met route en kansverdeling | [Beeld](desktop-uitleg.webp) | |

De grafieken gebruiken een aparte lijn of markering voor de theorie en behouden op beide formaten hun legenda. Op desktop staan bediening en beeld naast elkaar. Op mobiel is het beeld ook tijdens de bediening zichtbaar en blijft de toetsenbordfocus vrij. Oefenfeedback staat direct onder de invoer. De vakkleur, typografie, tabbladen en docentinformatie volgen de Oefenlab-stijl. De animatietest vergelijkt de zichtbare worp of route met de uiteindelijk geboekte uitkomst.

## Resultaten

- **Modeltests** — 11/11. De theoretische kansen zijn vergeleken met uitputtende enumeratie. De test controleert vaste trekkingen, Galtonroutes, de drie simulatiemodi, grensgevallen, adaptieve hulp en 2.400 opgave-instanties uit 30 vraagtypen op twee niveaus.
- **Browsertests** — beide engines geslaagd. Munt op 10, 100, 1.000 en 10.000 worpen, één tot drie dobbelstenen, pauzeren en hervatten van een Galtonroute, alle acht uitlegbeelden, oefenfeedback, toetsenbordfocus en verminderde beweging. Instellingen en lopend werk blijven bewaard tussen werkvormen. Opgeslagen beheersing overleeft herladen.
- **Toegankelijkheid en netwerk** — nul axe-bevindingen in de geteste toestanden van de drie werkvormen. Geen horizontale overloop op de vijf schermbreedtes. Geen JavaScript- of consolefouten, mislukte netwerkverzoeken, ontbrekende bestanden of externe verzoeken tijdens de Kanslab-suite.
- **Catalogus** — Kanslab is bereikbaar via Wiskunde met het label Proefversie. Het kaartbeeld laadt op 480 × 240. De tests volgen de kaartlink en de teruglink naar Wiskunde. De catalogusfilters bieden schooltype en bouw afzonderlijk. De kaarttekst specificeert vmbo-TL klas 2–4 en havo/vwo onderbouw.
- **Repository en publicatie** — de basiscontrole controleerde 196 HTML-bestanden zonder fouten. Vier basisregressies slaagden. De lokale SFTP- en publicatiediagnose, workflowconfiguratie en HTTP-diagnose slaagden met samen 42 tests. De publicatieregels en rollback staan in de [SFTP-handleiding](../../overdracht/eenvoudige-sftp-publicatie/README.md). De verwachte URL is `https://jtreinders.nl/wiskunde/kanslab/index.html`. Een live GET gaf vóór publicatie HTTP 404.
- **Bestaande sitebevindingen** — waarschuwing over animatiebediening in Stereolab. De extra vindbaarheidssuite meldt de ontbrekende statische link voor Hoger onderwijs ([#593](https://github.com/jtreinders/Oefenlab/issues/593)). De uitgebreide homepagebrowsertest heeft twee bestaande fouten in de testverwachtingen voor labels en dubbele kaarttitels ([#604](https://github.com/jtreinders/Oefenlab/issues/604)).

## 10.000 herhalingen

Met vaste trekkingen, vanaf de klik op Start tot de teller 10.000 toont. Iedere reeks leverde de verwachte telling op. De suite controleert ten minste twintig tussentijdse beeldframes en een maximale tijd tussen frames van minder dan 250 ms. Iedere cel geeft de totale tijd en de grootste tijd tussen twee frames.

| Experiment | Chromium desktop | Chromium mobiel | WebKit desktop | WebKit mobiel |
| --- | ---: | ---: | ---: | ---: |
| Kop of munt | 807 / 66 ms | 778 / 47 ms | 1949 / 98 ms | 1242 / 52 ms |
| Dobbelstenen | 782 / 77 ms | 780 / 62 ms | 2163 / 110 ms | 1644 / 192 ms |
| Galtonbord | 706 / 22 ms | 716 / 27 ms | 2230 / 108 ms | 1535 / 82 ms |

Deze tijden zijn gemeten in een gedeelde Linux-testomgeving. Mobiel en digibord zijn getest als browserformaten. Gebruik op fysieke apparaten en in lessen valt buiten deze controle.

[Uitvoerbare browsersuite](../../tests/kanslab-browser.cjs) · [Herhaalinstructies en kansmodellen](../../overdracht/kanslab-ontwikkelplan.md)
