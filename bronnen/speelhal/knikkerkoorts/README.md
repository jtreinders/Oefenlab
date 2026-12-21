# Knikkerkoorts
Standalone speelhal-kast (geen homepagekaart of openbaar logboek). Spelen in bovenaanzicht of met een perspectivische 3D-volgcamera met diepteschaling, een rollende knikker en verhoogde baanvlakken. De drie banen, botsingen, zwaartekracht op hellingen, strafseconden en invoer komen uit één model. De stand is voor de start te kiezen; records blijven per baan én per kijkstand apart. Geen netwerkverkeer of externe bibliotheken. Het halbeeld is een echte 3D-speelframe.
 
## Controles
- `node bronnen/speelhal/knikkerkoorts/model.test.cjs` rijdt drie banen uit en test strafseconden, pauze en verlopen tijd.
- `node bronnen/speelhal/knikkerkoorts/perspectief.test.cjs` test kijkrichting, diepte, horizon en afmetingen.
- `CHROMIUM=/pad/naar/chrome-headless-shell node bronnen/speelhal/knikkerkoorts/speelproef.cjs` (met Playwright beschikbaar): halingang, selectie en opslag van kijkstand, echt sturen in 3D, kristal, pauze, teruglink. Desktop 1280 en CDP-aanraakbediening 390. Optioneel `VANG_KAST` voor een actueel 3D-beeld.
