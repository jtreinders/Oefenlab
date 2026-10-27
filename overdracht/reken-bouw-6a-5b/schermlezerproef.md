# Schermlezerproef en hoorbare huidige bestemming

Vervolg op de open acceptatieproef uit #238 en #256, uitgevoerd op 27 oktober
2026. De oorspronkelijke main `578621d` is afzonderlijk met echte Orca-spraak
onderzocht. Orca sprak de vijf linknamen, de uitlegtitel en **Blijven en verder
rekenen** uit, maar niet de huidige-paginastatus. Alleen een toegankelijkheidsboom
of geslaagde DOM-focuscontrole had deze bevinding niet aangetoond.

De beperkte correctie `7ba7dce` geeft uitsluitend de actieve navigatielink een
expliciete toegankelijke naam, bijvoorbeeld **Huis, huidige spelomgeving**.
`aria-current="page"` blijft behouden. Bij een routewissel verdwijnt de extra
naam van de vorige bestemming. De gewone zichtbare labels blijven Start,
Rekenen, Huis, Winkel en Album.

De gedeelde navigatiematrix controleert in beide browsers precies één hoorbaar
actieve bestemming. De mobiele Rekenlab-ingang controleert ook dat Rekenen de
huidige spelomgeving blijft bij Oefenen, Vrij proberen en Uitleg. Geen wijzigingen
aan engine, spelregels, opslag, gegenereerde modules of sitebrede bestanden.

## Werkelijke schermlezeropstelling

- Officiële `mcr.microsoft.com/playwright:v1.47.0-noble`, digest
  `sha256:3d41153494e2b12a5a5fa6e26cf1e854c3997d13758754d46e7bf902b5ba09b1`.
- Node 20.17.0, Playwright 1.47.0, Orca 46.1 en AT-SPI 2.52.0.
- Headful browser via Xvfb/D-Bus; echt desktopfocus via xdotool.
- Speech Dispatcher/espeak-ng met PulseAudio en een virtuele audiosink.
- Echte lokale pagina's en workers, viewport 390 × 844; geen vervangende
  navigatie-, reken- of opslagimplementatie.

De proef leest de vijf bestemmingen, doorloopt de links met Tab en opent/sluit
de contextuele uitleg met focusherstel. Daarna start zij een echte rekenreeks,
vult `123` in en opent de vertrekdialoog. Zij controleert de standaardfocus,
de Tab/Shift+Tab-route, de werkelijk uitgesproken veilige keuze en het behouden
antwoord na annuleren. Voor doorgaan wacht de proef op de echte spraakregels.

Baseline-uitvoer en reproduceerbare scripts staan in
[`resultaten/schermlezer-20261027/`](resultaten/schermlezer-20261027/).
De definitieve uitvoer en volledige CI-uitslagen staan bij
[PR #258](https://github.com/jtreinders/Oefenlab/pull/258).

De volledige proef op de correctie eindigde met **exit 0**: alle vijf huidige
bestemmingen worden daadwerkelijk uitgesproken. Uitleg opent/sluit met
focusherstel. Orca leest de vertrekdialoog en **Blijven en verder rekenen**;
de standaardfocus en Tab/Shift+Tab-lus zijn gecontroleerd. Eén native Enter op
de veilige keuze sluit de dialoog en behoudt het niet-ingediende antwoord `123`.
De invoer wordt via het gewone veld voorbereid; de navigatie en dialoog gebruiken
native desktopmuis- en toetsinvoer. Metadata, vijf routegevallen, spraakregels en
volledige proefuitvoer staan als `definitief*` in de resultatenmap.

De eerste inrichtingspogingen en te snel gesimuleerde toetsroutes tellen niet
als geslaagde schermlezeracceptatie. De definitieve proef wacht per stap op de
echte gesproken terugkoppeling. De browser-/D-Bus-waarschuwingen en X-servermelding
bij het afsluiten van de tijdelijke omgeving blijven zichtbaar in de ruwe uitvoer;
alle inhoudelijke assertions en de proces-exitcode van de proef zijn groen.

## Herhalen

Maak een tijdelijke kopie van de twee scripts; bewaar historische uitvoer in
de repository. Mount de sitekopie als `/repo`, een aparte Playwright-1.47-installatie
als `/deps` en de tijdelijke script-/uitvoermap als `/artifacts`. Installeer
uitsluitend in de testcontainer `orca`, `speech-dispatcher-espeak-ng`, `dbus-x11`,
`xdotool`, `libglib2.0-bin`, `gsettings-desktop-schemas`, `pulseaudio` en
`pulseaudio-utils`. Behoud de proxy en CA-vertrouwensinstellingen van de omgeving.

Start PulseAudio met een null-sink en Speech Dispatcher met audio `pulse` en
timeout `0`. Controleer eerst `spd-say --wait`. Het gebruikte Unix-socketadres
staat in `orca-session.sh`. Voer vervolgens uit:

```sh
OEFENLAB_ORCA_BROWSER=firefox xvfb-run -a dbus-run-session -- bash /artifacts/orca-session.sh
```

Zonder die browservariabele gebruikt de proef Chromium. De reguliere vereiste
Chromium-/WebKit-regressies blijven via de bestaande CI-ingangen lopen.
Dit is een softwarematige schermlezerproef met spraaklog, geen fysieke
iOS-/Android-, NVDA-/VoiceOver-, braille- of leerlingacceptatie.
