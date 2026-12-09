# Gasbranders in Oefenlab: Teclu-uitvoering

De foto's uit JT's stijlreferenties tonen een metalen Teclubrander: ronde lage
voet, smalle schoorsteen met donkere brandermond, uitlopende schouw, afzonderlijke
geribbelde luchtring, donkere gasregelaar en zijdelingse slangaansluiting. Dat is
de standaard voor getekende en nieuw gemaakte praktijkbeelden van gasbranders.
Het is geen maatmodel of aansteekinstructie. Bestaande bronfoto's, echte
draaifoto's en historische lijntekeningen zijn geen vervangbare UI-elementen;
ze behouden hun herkomst en tonen verschillende echte uitvoeringen.

- 2D: hergebruik `site/gedeeld/teclu-beeld.js`. De mond zit op (100,150), het
  midden onder de voet op (100,350). De gastoevoer en lucht regelen nog steeds
  de bestaande vlam- en oefenlogica. Voor het standalone Stoffenlab neemt de
  build de bron op, zodat er geen tweede versie van het tekenwerk ontstaat.
- 3D: hergebruik `site/gedeeld/teclu-ruimte.js` met de belichting van de scène.
  Het NaSk Startlab houdt de klikbare schoorsteen, luchtopeningen, luchtring,
  gasknop en gasaansluiting, plus de bestaande transparante doorsnede.
- Statische opstellingen: liever een realistische afbeelding dan SVG wanneer
  er geen labels, animatie of directe bediening nodig zijn. Voor de
  indampopstelling van het Zeeplab is een nieuwe gegenereerde praktijkillustratie
  gebruikt. Een elektrische verwarmingsplaat of verwarmingsmantel blijft een
  ander apparaat en wordt niet vervangen door een gasbrander.
