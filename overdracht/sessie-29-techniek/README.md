# Sessie 29 · sterkteleer en constructies

Start in [Beton, balken en bruggen](../../site/techniek/bouwtechnieklab/index.html) en kies een onderdeel. De tabel gebruikt de naam na #, gevolgd door /vrij, /uitleg of /oefen. B is Bouwtechnieklab, H Hijstechnieklab, M Mechanismenlab. De uitgangsstatus volgt sessie 22 met latere aanvullingen. Bij alle nieuwe toepassingen betekent proef dat er een werkend onderwijsmodel is met zes uitlegstappen, hulpbeelden en zes oefenvragen. Laat de centrale beoordeling van volledigheid aan sessie 31.

## Inventarisatie en uitkomst

|T-ID|Voor → na|Route|Werking en beeld|Bron en beperking|
|---|---|---|---|---|
|T-107|Volledig → behouden|B vakwerk|Staafkrachten bij veranderende last|Udoeyo, vlak vakwerk|
|T-108|Volledig → behouden|B brug|Druk en buiging in boog|Udoeyo, vlakke boog|
|T-109|Volledig → behouden|B brug|Hangers en trekkracht bij hangbrug|Udoeyo, geïdealiseerde kabel|
|T-110|Volledig → behouden|B beton|Wapening en scheurvorming|EC2 als context, vereenvoudigde doorsnede|
|T-111|Volledig → behouden|B voorspanning|Voorspankracht en verliezen|EC2, vaste verliesfractie|
|T-112|Volledig → behouden|B fundering|Grondreactie en palen|EC7, veren|
|T-113|Volledig → behouden|H tower|Kraan en kantelmoment|Momentenevenwicht, geen hijsplan|
|T-114|Volledig → behouden|H hoist|Takel en dragende parten|Krachtevenwicht, schematisch|
|T-115|Volledig → behouden|H lift|Bewegende lift en kabel|Krachtevenwicht, geen veiligheidsontwerp|
|T-162|Deels → proef|B afdracht|Vloer losmaken, last verplaatsen en reactiepijlen vergelijken|Udoeyo, één puntlast, geen vrije tekeneditor|
|T-163|Volledig → behouden|B balk|Reacties, V, M en doorbuiging|Udoeyo, lineaire balk|
|T-164|Niet gestart → proef|B as|Verdraaiende doorsnede en radiaal spanningsverloop|MIT, volle ronde as|
|T-165|Niet gestart → proef|B kolom|Uitbuiging en knikgrens|MIT, scharnieren, geen gedrag na knik|
|T-166|Niet gestart → proef|B gat|Berekende staafjes langs de rand|ETH, oneindige plaat|
|T-167|Niet gestart → proef|B gat|Meedraaiende normaal en punt op Mohr-cirkel|Spanningstransformatie, eenassig ver van het gat|
|T-168|In ontwikkeling → behouden|M vermoeiing|Draaiende as, scheur en S–N-overlay|Voorbeeldcurven uit vermoeiing.js, geen levensduurvoorspelling|
|T-169|Deels → proef|B as|Drukprofiel van een rol|Slocum, Hertz-lijncontact zonder randeffecten|
|T-170|Niet gestart → proef|B staaf|Uitzetting, blokkering en spanningen|MIT, constante uitzettingscoëfficiënt|
|T-171|Deels → proef|B kolom|Steunbeweging, massa en overdracht|Lineair gedempt systeem met één vrijheidsgraad|
|T-172|Deels → proef|B kolom|Frequentie uit middenstijfheid en massa|MIT, eigen massa balk verwaarloosd|
|T-173|Niet gestart → proef|B staaf|Knoopverplaatsing, rek en spanning per element|Axiale stijfheid EA/L, twee elementen met één gedeelde knoop|
|T-217|Niet gestart → proef|B montage|Lengteketen per ring|Uitermaten, geen kansverdeling|
|T-218|Niet gestart → proef|B montage|Spleet of overlap en grensmaten|Gat min as, geen ISO-tabellen|
|T-225|Deels → deels uitgebreid|B montage|Massa van dezelfde ringen vergelijken|Volume × voorbeeld­dichtheid, geen gewogen keuzematrix|
|T-226|Niet gestart → proef|B montage|Minder ringen, minder handelingen|Geometrisch voorbeeld zonder kostenmodel|
|T-227|Niet gestart → proef|B montage|Ringen schuiven op volgorde vanaf rechts|Eén montagepad, geen perskracht|
|T-228|Niet gestart → deels|B montage|Asmaat stuurt gekoppelde ringmaten|Vast parametrisch voorbeeld, geen vrije CAD-editor|
|T-243|Deels → proef|B afdracht|Voetbreedte, druk en zetting|Eendimensionale compressie, vaste laagdikte|
|T-244|Niet gestart → proef|B dijk|Glijvlak, helling en glijfactor|USACE, oneindig talud zonder cohesie|
|T-245|Deels → proef|B dijk|Kwelpijlen door de ondergrond en stijghoogte|Darcy, stationair en eendimensionaal, geen piping|
|T-246|Deels → proef|B afdracht|Vloer via kolommen naar voeten|Udoeyo, één verdieping zonder eigengewicht|

## Animatie en simulatie

- Componenten, leerdoelen en grenzen staan per rij hierboven. Formules en aannames staan ook bij Voor de docent. De bestaande niveauafspraak geldt. Iedereen krijgt dezelfde uitleg en vragen. Vmbo kan beweging vergelijken, havo/vwo het diagram aflezen, mbo maten en lasten instellen en hbo de aannames controleren.
- [Modellen en SVG](../../site/techniek/bouwtechnieklab/proeven.js) gebruiken dezelfde invoer voor beeld en metingen. De doorsneden, hoeken en spleten zijn uitvergroot. De krachtpijlen bij de vloer delen één schaal. De steuntrilling is tienmaal vertraagd. De kwelpijlen liggen in de zandlaag en verdwijnen bij nul verval. Het blauwe hoogteprofiel is een grafieklijn. Er zijn geen kleppen, leidingpoorten of energiestromen getekend.
- Bediening via schuiven en bestaande hulp- en pauzeknoppen. De beelden zelf hebben geen aanklikbare hotspots. Geen nieuwe centrale bestanden, logboek of catalogus. Voorstel voor sessie 31 is een verwijzing naar de nieuwe onderdelen op de bestaande tegel.
- [Modeltests](modellen.test.mjs) controleren grenswaarden van alle nieuwe regelaars, zes unieke vraagposities per proef, evenwicht, moment en sprong in de dwarskrachtlijn, doorbuiging, drukintegratie, spanningstransformatie, torsie, knik, frequentie, isolatie, thermische rek, elementevenwicht, zetting, kwel, glijfactor en passingen. Met de vier bestaande testsuites voor krachtenschaal en techniekuitleg 30/30 geslaagd. De algemene controle via python3 tools/controleer.py vond geen fouten bij 587 HTML-bestanden. Eén bestaande melding over Topografie.
- [Browserproef](browser.py) met server vanuit site op poort 8000, Chromium op 390 en 1280 px. Alle zeven nieuwe onderdelen vanuit het keuzemenu getest met bewegingscontrole, pauze, hervatten, alle hulpbeelden openen, alle 42 vragen beantwoorden en resultaat bereiken. Geen pagina- of HTTP-fouten. [Beelden per proef en breedte](beelden/). Aanvullend bestaande B-, H- en M-routes geopend en eerste schuif bediend. De hangbrugvariant en de volledige oude oefenrondes zijn niet afzonderlijk nagelopen. Geen Safari, Firefox, fysiek toestel, praktijkvalidatie of normtoets. De visuele steekproef omvat niet elke combinatie van grenswaarden.
- Voor broncontext zie de bestaande docentlinks naar Udoeyo, MIT Solid Mechanics en JRC EC2/EC7. Aanvullend [Kirsch, ETH Zürich](https://ethz.ch/content/dam/ethz/special-interest/baug/ibk/structural-mechanics-dam/education/femII/fracture_a.pdf#page=23), [Slocum, lijncontact](https://www-mdp.eng.cam.ac.uk/web/library/enginfo/textbooks_dvd_only/slocum/topic9.pdf#page=34) en [USACE, figuur E-5](https://www.publications.usace.army.mil/Portals/76/Publications/EngineerManuals/EM_1110-2-1902.pdf#page=137).
