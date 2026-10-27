# Ruwe resultaten 27 oktober

De samenvatting en vrijgavevoorwaarden staan in [testresultaten.md](../../testresultaten.md).

- `house-browser.txt`: eerste volledige proef, rood op de oude onmiddellijke
  proefuitgang. `house-browser-final.txt`: volledige herhaling na de expliciete
  blijf-/vertrekcontrole, geslaagd tot en met 4D en de laatste foutassertie.
- `lab-mobile.txt`: eerste proef met de aantoonbare WebKit-selectoverloop.
  `lab-mobile-final.txt`, `lab-mobile-complete.txt` en
  `navigation-history-diagnose.txt`: latere WebKit-26-historieproblemen; geen
  groene einduitslagen, ongeacht de tussentijds gekozen bestandsnaam.
- `lab-mobile-ci-version.txt`: definitieve gehele mobiele ingang met de
  vastgelegde CI-versie Playwright 1.47 / WebKit 18; `.exit` bewaart de exitcode.
- `reflow.txt`: eerste korte-schermfout. `reflow-complete.txt`: 60 geslaagde
  routecontroles na de CSS-correctie, inclusief volledige focusrand en hit-test.
- `webkit-main-history.txt` en `webkit26-main-cache.txt`: dezelfde lokale
  vastloper op ongewijzigde main, ook met schrijfbare ontwikkelcache.
  `webkit18-main-history.txt`: twaalf geslaagde rondes op main met CI-WebKit.
  `baseline-history.cjs` reproduceert de vergelijking met een schone
  main-checkout via HTTP op poort 8002. De ingevoegde gewone testlink verandert
  alleen het synthetische browserdocument, geen repositorybestand of engine.
- `webkit-no-observer-diagnose.txt`: ook zonder ResizeObserver een vastloper;
  de observerproef heeft geen productwijziging opgeleverd.
- `246-*`: afzonderlijke samenloopcheckout met de concept-head van #246.
- De overige bestanden horen bij de gelijknamige ingangen in het testverslag.

De startproef is een tijdelijke kopie van 6A-5A met uitsluitend een handler die
de nieuwe native vertrekwaarschuwing accepteert. Schermafbeeldingen uit die
proef blijven buiten oudere overdrachtsmappen. Alle profielen en IDs zijn
synthetisch. Dit bewijs is geen fysieke apparaat- of leerlingacceptatie.

De `combined-*`-logs zijn de voltooide gecombineerde hercontrole: alle vijf
exitbestanden bevatten 0. `main-navigation.*` betreft de daadwerkelijke merge-main
578621d. `main-246-*` betreft de vernieuwde concepthead dc60ab4; zijn tekstconflict
mag niet als een conflictvrije samenloop worden gerapporteerd.
