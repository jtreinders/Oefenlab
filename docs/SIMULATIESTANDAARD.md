# Kwaliteitsstandaard voor animaties en simulaties

Deze standaard is bindend voor nieuwe en gewijzigde technische, natuurkundige, scheikundige en biologische simulaties en voor simulaties van natuurlijke processen bij aardrijkskunde (zoals water, weer, bodem, gesteente en energie), inclusief de verklarende animaties die erbij horen. Pas hem toe vanaf het ontwerp tot en met acceptatie en overdracht. Een bestaande simulatie valt onder de standaard zodra er gericht aan wordt gewerkt. De standaard is op zichzelf geen opdracht om bestaande labs aan te passen. De bestaande stijl-, toegankelijkheids- en scopeafspraken blijven gelden.

## 1. Ontwerp vanuit de essentiële onderdelen

Inventariseer vóór de bouw alle onderdelen die nodig zijn om een leerdoel of een stap in het proces te begrijpen. Leg per onderdeel vast welke functie het heeft, welk vakinhoudelijk principe het toepast, wat beweegt, welke stoffen of energie erin en eruit gaan, welke grootheden veranderen en wat de leerling daarvan moet kunnen zien. Werk bij een wijziging de bestaande inventaris bij of stel die alsnog op.

Toon zowel het transport tussen apparaten als de werking binnen de apparaten. Maak elk essentieel werkingsprincipe herkenbaar en vakinhoudelijk correct zichtbaar. Animeer de beweging of verandering als die nodig is om het principe te begrijpen. Een statisch symbool of een draaiend pictogram volstaat daarvoor niet als enige weergave.

| Onderdeel | Wat de animatie zichtbaar maakt |
|---|---|
| Pomp | De beweging van de waaier, tandwielen, zuiger of het membraan en hoe die het medium verplaatst. |
| Compressor | Aanzuiging, het bewegende mechanisme in de compressiekamer, drukstijging en afvoer. |
| Turbine | Stroming langs de schoepen en de daardoor aangedreven rotor. |
| Generator | De aangedreven rotor, veranderende magnetische flux en de daardoor opgewekte spanning. |
| Elektromotor | Rotor, stator en de magnetische interactie die het draaimoment levert. |
| Warmtewisselaar | Gescheiden stromingskanalen en warmteoverdracht tussen de media. |
| Oververhitter | De doorlopende stoomleiding, warmtetoevoer en de stijgende stoomtemperatuur. |
| Klep | Het openen, vernauwen of sluiten van de doorgang. |
| Cilinder | De zuigerbeweging en de aan- en afvoer van het medium. |
| Filter | Doorstroming en deeltjes die in of vóór het filter achterblijven. |
| Condensor | Warmteafvoer en de overgang van damp naar vloeistof. |
| Verdamper | Warmtetoevoer en de overgang van vloeistof naar damp. |
| Destillatiekolom | Damp- en vloeistofstromen langs de schotels, condensatie en terugvoer van vloeistof (reflux). |

## 2. Kies passende detailniveaus

Gebruik waar passend drie detailniveaus.

1. **Procesoverzicht** toont de samenhang en verbindingen tussen onderdelen.
2. **Componentweergave** toont de werking van één apparaat, bijvoorbeeld in een vergrote, bewegende doorsnede.
3. **Detailweergave** toont het mechanische, thermische, elektrische of moleculaire principe.

Maak essentiële onderdelen in een procesoverzicht aanklikbaar en met het toetsenbord bereikbaar. Geef een aparte detailweergave de voorkeur als het overzicht anders te druk wordt. Laat elke weergave dezelfde actuele simulatietoestand volgen, ook bij het openen en sluiten van een detail en bij het wisselen van bedrijfstoestand.

## 3. Modelleer stofstromen als een netwerk

Leg voor installaties en andere relevante stromingssystemen apparaten, inlaat- en uitlaatpoorten, interne kanalen, leidingsegmenten, vertakkingen, samenvoegingen, kleppen en reservoirs expliciet vast. Beschrijf per bedrijfstoestand de open en gesloten verbindingen en de toegestane route en richting per stof. Maak onderscheid tussen een kruising zonder verbinding en een echt T-stuk.

Laat stoffen uitsluitend via fysisch geldige, verbonden routes bewegen. Sluit stroming door dichte kleppen, afgesloten uiteinden en massieve delen zoals wanden, assen en lagers uit. Houd gescheiden stoffen in hun eigen kanaal en voorkom dat deeltjes tussen losse routes springen. Verantwoord toevoer, afvoer, opslag en eventuele omzetting in het model, zodat stoffen nergens zonder verklaring ontstaan of verdwijnen.

## 4. Laat de geometrie de verbindingen tonen

Laat leidingwanden en bochten doorlopen, met consistente diameters of verklaarde overgangen. Laat aansluitingen samenvallen met de poorten. Controleer wanddoorvoeren, flenzen, kieren en ongewenste overlappingen. Teken een leiding die een vat binnenkomt zichtbaar open naar de inhoud. Sluit de afvoer zichtbaar aan op het medium dat wordt afgevoerd. Gebruik eindkappen alleen bij gesloten uiteinden en teken een ontbrekende verbinding nooit met een losse pijl. Houd bij warmtewisselaars de gescheiden media ook in het beeld uit elkaar.

## 5. Deel geometrie tussen tekening en animatie

Gebruik waar technisch mogelijk één paddefinitie voor leidingwanden, leidinginhoud, pijlen, bewegende deeltjes, aansluitpunten en interne kanalen. Genereer de stromingsroutes bij voorkeur programmatisch uit die geometrische gegevens. Gebruik bij SVG waar passend gedeelde `path`-definities en vaste aansluitcoördinaten. Zorg dat een geometriewijziging automatisch doorwerkt in de animatieroute. Leg in de overdracht vast waarom gedeelde geometrie technisch niet haalbaar was als dat het geval is, en hoe de route en tekening dan op elkaar worden gecontroleerd.

## 6. Laat de simulatietoestand de weergave sturen

Leid alle bewegingen, stromingsrichtingen, kleuren, meetwaarden en grafieken af uit de actuele simulatietoestand. Een uitgeschakelde pomp laat de aangedreven stroming volgens het model afnemen of stoppen. Een gesloten klep blokkeert de stroming door die doorgang. Een sneller draaiende motor laat het mechanisme en de gekoppelde onderdelen reageren. Bij actieve compressie worden compressie en drukstijging zichtbaar. Bij uitgeschakelde verwarming stopt de actieve warmtetoevoer en volgt eventuele restwarmte het model. Bij omkering veranderen alle relevante pijlen en deeltjes van richting. Laat temperatuurkleur, meting en grafiek dezelfde temperatuur weergeven.

Vermijd onafhankelijk draaiende decoratieve animaties. Vermeld bij het beeld wanneer beweging, tijd of vervorming didactisch is uitvergroot. Leg de modelvereenvoudigingen en hun gevolgen vast in de overdracht.

## 7. Maak onzichtbare processen en grootheden leesbaar

Visualiseer waar relevant verschillen in druk, temperatuur, dichtheid of concentratie, faseovergangen, elektrische stroom, magnetische velden, krachten en momenten, warmteoverdracht en andere energieomzettingen. Gebruik een consistente kleurcodering en een legenda. Onderscheid stofstromen en energiestromen met herkenbare labels of verschillende symbolen. Geef warmte weer als energieoverdracht, nooit als een stof die door een leiding stroomt.

## 8. Kies beelden die het principe verklaren

De leerling moet het werkingsprincipe uit de weergave kunnen afleiden zonder eerst een lange uitleg te lezen. Gebruik herkenbare onderdelen en zichtbare bewegende mechanismen. Kies waar passend een realistische technische doorsnede, transparante behuizing, vergroot detail of een exploded view als montage of constructie een leerdoel is. Gebruik rustige kleuren en contextfoto’s van echte toepassingen waar die het verband met de praktijk verduidelijken.

Gebruik voor een herkenbaar apparaat een weergave die de functie verklaart. Een generieke vorm met pijlen volstaat daar niet. Gebruik standaard technische symbolen als schema’s lezen een leerdoel is. Bied daarnaast waar zinvol een realistische componentweergave.

## 9. Bouw voort op gedeelde onderdelen

Onderzoek vóór implementatie welke bestaande bouwstenen bruikbaar zijn. Hergebruik ze als ze bij het leerdoel en de simulatietoestand passen. Bekijk bijvoorbeeld de [gedeelde animatieklok en bediening](../site/gedeeld/animatie-bediening.js), de [wisselingen tussen uitlegbeelden](../site/gedeeld/uitleg-animatie.js), het [deeltjesvat](../site/gedeeld/deeltjes.js), de [reactieweergave](../site/gedeeld/reactie-animatie.js) en de [tekenfuncties voor het celmembraan](../site/gedeeld/celmembraan.js). Voeg alleen toe wat de simulatie nodig heeft. Bouw geen omvangrijk framework vooruitlopend op toekomstig gebruik.

## 10. Acceptatiechecklist

Kopieer deze checklist naar de overdracht of verwijs daar naar de ingevulde checklist in de PR. Rond vóór oplevering alle toepasselijke punten af. Motiveer per punt waarom het niet van toepassing is. Een ontbrekende essentiële weergave of onuitgevoerde verplichte controle houdt de acceptatie tegen.

- [ ] Alle essentiële onderdelen zijn geïnventariseerd en herkenbaar. Hun werking is zichtbaar en geanimeerd waar beweging of verandering nodig is voor het leerdoel.
- [ ] De werking is te begrijpen zonder lange voorafgaande uitleg. Waar van toepassing zijn details aanklikbaar, bereikbaar en synchroon met het overzicht.
- [ ] Poorten, aansluitcoördinaten, wanddoorvoeren en leidingwanden sluiten aan. Uiteinden zijn zichtbaar correct open of dicht. Kruisingen en vertakkingen zijn te onderscheiden.
- [ ] Deeltjes en pijlen volgen geldige routes, inclusief interne kanalen en waar van toepassing gestopte of omgekeerde stroming. Kleppen blokkeren de juiste doorgang. Gescheiden media blijven gescheiden. Toevoer, afvoer en omzetting zijn verklaard.
- [ ] Leidingen en animatieroutes gebruiken waar mogelijk dezelfde geometrie. Stof- en energiestromen zijn te onderscheiden en legenda en kleuren kloppen.
- [ ] Bediening, mechanismen, meetwaarden, kleuren en grafieken reageren onderling consistent. Didactische uitvergroting en modelvereenvoudigingen zijn vastgelegd.
- [ ] Alle relevante bedrijfstoestanden en overgangen zijn getest. Controleer bijvoorbeeld starten en stoppen, kleppen openen en sluiten, omschakelen of omkeren en grensgevallen die het model ondersteunt. Controleer netwerkverbindingen, aansluitcoördinaten, klepstanden en routes waar mogelijk ook automatisch.
- [ ] De simulatie is visueel in een echte browser gecontroleerd vóór oplevering. Bekijk het overzicht en de details op 1280 en 390 px en bedien de simulatie. Bekijk de animatie tijdens het bewegen en tijdens toestandsovergangen. Leg de relevante bedrijfstoestanden vast met screenshots en voeg links naar het bewijs toe aan de overdracht of PR. Gebruik voor grotere verzamelingen een artifact. Automatische tests en losse screenshots vervangen het bekijken van de beweging niet.

## 11. Overdrachtsblok voor elke simulatie-PR

Neem dit blok op in iedere nieuwe overdracht voor een nieuwe of gewijzigde simulatie. Koppel elk open punt aan een bestaand of nieuw GitHub-issue volgens `AGENTS.md` en vermeld welke gevolgen het punt heeft voor de acceptatie.

```markdown
### Animatie en simulatie

- Essentiële componenten en leerdoelen per component:
- Geanimeerde werkingsprincipes en beschikbare detailweergaven:
- Stof- en energiestromen, inclusief gescheiden routes en toestanden:
- Geometrische controles en resultaten voor poorten, uiteinden en animatiepaden:
- Modelvereenvoudigingen en didactische uitvergrotingen:
- Visuele testresultaten per browser, schermbreedte en bedrijfstoestand, met bevindingen tijdens beweging en links naar screenshots:
- Ingevulde acceptatiechecklist en resultaten van toepasselijke automatische controles:
- Eventuele ontbrekende detailanimaties, gevolgen en issueverwijzingen:
```
