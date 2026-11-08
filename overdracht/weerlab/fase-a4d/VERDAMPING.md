# A4d — verdamping en vegetatie (proef)

De structuur volgt het onderscheid tussen bodemverdamping, transpiratie en
vochtstress uit FAO 56 (Allen et al. 1998, hoofdstukken 7–8). De onderstaande
getallen zijn **eigen onderwijskeuzes**, geen FAO-coëfficiënten voor deze regio's.
Er is geen validatie tegen regionale meetreeksen. De expliciete proef blijft nodig.

Bij opgelegde potentiële bovengrens Eₚ (mm/dag), openwateraandeel w en
vegetatiefractie v gelden dagvragen:

- open water: Eₚ·w, begrensd door vloeibaar oppervlaktewater;
- bodem: Eₚ·(1−w)·0,35·(1−v);
- planten: Eₚ·(1−w)·v.

De laatste twee vragen worden samen vermenigvuldigd met
min(1, bodemwater / (0,4·capaciteit)), na infiltratie en vóór percolatie.
Beide krijgen dezelfde aanvullende aanbodfactor als er nog onvoldoende water is.
Dus: 0 ≤ werkelijke ET ≤ vraag bij bedekking ≤ potentiële bovengrens.
Er verdampt geen sneeuw; sublimatie en bevroren bodem ontbreken.

0,35 laat zien dat een kale bodem gemiddeld een andere vraag heeft dan een
vegetatiedek. Het is geen universeel bodemgetal. De lineaire stresscurve en
40%-drempel zijn bewust eenvoudige onderwijskeuzes. Een enkele bodemvoorraad
onderscheidt geen droge bovenlaag van diepe wortels. Echte kale, recent natte
bodem kan tijdelijk evenveel of meer verdampen dan vegetatie. Uitkomsten van dit
model bewijzen daarom geen exacte ontbossingseffecten in het Amazonegebied.
Geen berekende verandering van neerslag, bodemdoorlatendheid of worteldiepte.

## Wat leerlingen kunnen vergelijken

De bestaande tabel toont nu apart potentiële ET, vraag bij bedekking en
werkelijke ET, naast openwaterverdamping, bodemverdamping en transpiratie.
Amazone met 0% vegetatie: minder transpiratie en totale ET; meer bodemvoorraad
en afvoer dan de standaard onder exact dezelfde neerslag en beginvoorraad.
Sahara: hoge potentiële vraag, weinig werkelijke ET; bij lege voorraden nul.
Geen claim dat een bos binnen 30 dagen verdwijnt of aangroeit.

## Controles

Analytische dagreferentie zonder watertekort: 4 mm potentiële vraag geeft
1,4 mm kale-bodemverdamping of 4 mm transpiratie bij volledige bedekking.
6 mm bodemwater op een capaciteit van 150 mm geeft stressfactor 0,1 en
0,4 mm transpiratie. Grensmatrix met bedekking 0/0,1/0,9/1 en bodemwater
0/0,01/2/60/150 mm toetst aanbod, vraag en massa. De Amazone-relatietest toetst
ET, transpiratie, bodemvoorraad, afvoer en onveranderde neerslag gezamenlijk.
Browserproef controleert de visuele tabelvergelijking, bediening, reset,
toetsenbord, reduced motion, pauze en opslag op 390/768/1280 px.
