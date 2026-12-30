# OMGEVINGSSTANDAARD — Verkeersles, Varen en vrije verkenning

Versie 1.3, voorstel 29 december 2026. Geldt voor iedere nieuwe kaart en iedere verbetering van een bestaande omgeving. Lees naast [README](README.md), de kaartbouw- en publicatieafspraken en de verkeersaudit in [#2771](https://github.com/jtreinders/Oefenlab/issues/2771). Uitvoeringsproject: [#2791](https://github.com/jtreinders/Oefenlab/issues/2791).

## 1. Doel en vrijgave-eis

De omgeving moet vanaf de straat, de fiets, het water en in fly-over herkenbaar en geloofwaardig aanvoelen. Een nauwkeuriger dak is geen voldoende verbetering als het straatbeeld ondertussen kaler wordt. Houd ten minste het bestaande niveau van detaillering in stand.

**Vrijgave-eis:** de nieuwe omgeving is vanuit dezelfde straatcamera aantoonbaar minstens even gedetailleerd én overtuigender dan de bestaande omgeving. Behoud correcte delen. Geen wijziging uitsluitend om een streefgetal te halen. Bij twijfel blijft de huidige live versie staan.

Bewaar de afzonderlijke leerstand: verbeter de omgeving zonder verkeersregels, examens, routes of voorrang ongemerkt te wijzigen. Vrij wandelen/offroad en race zijn afzonderlijke fictieve spelmodi.

## 2. Bronnen: straatbeeld als referentie, open data als bouwbasis

Gebruik drie expliciete bewijsniveaus per element:

| Niveau | Betekenis | Gebruik |
|---|---|---|
| A — geverifieerd | Actuele, passende open geometrie of gelicenseerd straatbeeld met juiste locatie, datum en bron | Modelleren op feitelijke vorm, positie, maat of zichtbaar kenmerk. |
| B — aannemelijke referentie | Luchtfoto, bouwperiode, typologie of ouder/open straatbeeld waarvan het detail of de actualiteit beperkt is | Benadering documenteren; niet presenteren als exact gebouwdetail of actuele verkeersregel. |
| C — illustratief | Exacte vorm, kleur of detail onbekend | Behoud bestaand goed detail; gebruik alleen geloofwaardige lichte generieke varianten, gemarkeerd als illustratief. Geen gefantaseerde adres- of persoonsdetails. |

**Straatbeelden:**
- Bekijk een straatsequentie op ooghoogte vanuit beide richtingen. Gebruik bij voorkeur gelicenseerde straatbeelden (bijvoorbeeld Mapillary/KartaView wanneer daadwerkelijk beschikbaar en volgens hun voorwaarden), openbare foto's met gecontroleerde licentie, of originele foto's die JT rechtmatig aanlevert. Noteer bronlink, opnamedatum, positie, kijkrichting en licentie. Een oudere foto is geen bewijs van de huidige situatie.
- Houd de bestaande projectafspraak aan: geen Google Maps/Street View als bouwdatabron. Google Street View hooguit voor toegestane afzonderlijke menselijke visuele vergelijking; geen geautomatiseerd ophalen, screenshotverzameling, tracing, geodata-afleiding, texturen of 3D-modellen afleiden van Google-content. Zie [Google Maps/Street View-gebruiksvoorwaarden](https://www.google.com/help/terms_maps/) en [Google Maps Platform richtlijnen](https://developers.google.com/maps/faq). Bij CAPTCHA, 429 of andere blokkade: niet omzeilen, geen nieuwe massaverzoeken. Gebruik open alternatieven of registreer gebrek aan straatbeelden. Geen concrete gevelkenmerken uit een geblokkeerde of niet-gelicenseerde bron claimen.
- Gebruik [3DBAG](https://docs.3dbag.nl/nl/copyright/) (CC BY 4.0, vereiste credit) voor volumes, dakvlakken, hoogte; BAG voor actuele objecten en bouwperiode; BGT voor voetafdrukken, wegen, trottoirs, groen, water en straatobjecten; AHN voor maaiveld/dakhoogtes; [PDOK 2026 luchtfoto](https://www.pdok.nl/-/hoge-resolutie-luchtfoto-2026-nu-beschikbaar-bij-pdok) (CC BY) voor dak-/terreinkleur en zichtbare ligging; gemeentelijke open bomen- en straatobjectregisters voor positie/soort indien betrouwbaar. NDW/RWS/NWB voor verkeersgegevens, niet als vervanging voor ontbrekend straatbeeld. [Mapillary afbeeldinglicentie](https://help.mapillary.com/hc/en-us/articles/115001770409-CC-BY-SA-license-for-open-data) vereist attributie en correcte share-alike-afhandeling bij bewerken; geen onzekere licentie gebruiken.
- Maak openbare gebouwen herkenbaar waar rechten en feiten dit toelaten. Gewone woonstraten tonen algemene bouwvolumes en een geloofwaardig straatbeeld, niet herkenbare woonhuizen van specifieke personen, bewonersnamen, kentekens, gezichten, privé-informatie of informatie over wie waar woont.
- Houd een bronregister met object-ID, RD-coördinaat, bron/datum/licentie/credit, bewijsniveau A/B/C en aanpassingsreden. Bewaar rechten bij model/data en in spelbronvermelding.

## 3. Kies eerst een route en maak een nulmeting

1. Kies één afgebakend straatcluster binnen een daadwerkelijk aanwezige kaart. Prioriteit: doorgaande routes, stations, kruispunten, bruggen, kenmerkende publieke gebouwen, parken en recreatieroutes. Kies eerst zichtbare of bronbewezen afwijkingen, niet willekeurig al correcte objecten.
2. Leg kaartnaam, release-/bestandshashes, RD-bounds, relevante wegvak- en blok/pakket-ID's vast. Controleer eventuele lopende publicatie. Als de bron verandert, herhaal of label de stabiele snapshot eerlijk.
3. Rijd de route in echte WebGL met de herbruikbare [auditsoftware](audit/README.md). Maak minimaal drie à vier straatbeelden: nadering, in de straat, zij-/overgangsgevel en kruising/omgeving. Voeg indien relevant de tegenovergestelde kijkrichting en een water-/fiets-/wandelcamera toe. Topview van daken is secundair. Leg dezelfde camera, hoogte, richting, FOV, viewport, tijd/licht, meterpositie en wegsituatie vast, zodat voor/na vergelijkbaar zijn.
4. Maak een inventaris van **wat daadwerkelijk niet klopt**: ontbrekende of onjuiste objecten, schaal, ligging, laag, gevelritme, materiaalvariatie, begroeiing, inrichting van de openbare ruimte. Noteer ook wat al klopt en dus behouden blijft.
5. Lever prioriteiten per segment (geloofwaardigheid voor leerling/speler). Een gemeten route-/gebouwconflict, ontbrekende brug of verkeerd zicht heeft voorrang boven alleen een iets mooier dak. Hergebruik het bestaande auditbewijs waar relevant, zonder dezelfde route dubbel te tellen.

## 4. Bouw de volledige leefomgeving, niet alleen panden

### Gebouwen en herkenbaarheid
- Begin met juiste footprint, hoogten, daktype/-helling, nokrichting, bouwvolumes en aansluiting op maaiveld. Controleer BGT/AHN wanneer bronnen elkaar tegenspreken; geen ontbrekend bijgebouw verzinnen.
- Houd geveldetails van de bestaande versie minstens in stand. Controleer zichtbaar straatritme: toegangen, deuren, kozijnen, vensters op beide verdiepingen, diepte van raamvlakken, passende dakkapellen, dakranden, kopgevels, plinten en variatie in baksteen/gevelmateriaal. Geef gebouwen hun eigen volume en kleurtonen; geen uniforme eindeloze blinde muur. Een werkelijke blinde gevel mag blinder zijn als dat bronbewezen is.
- Maak details aan de straatkant en zichtbare zijgevels, niet alleen een willekeurig raamraster op de mooie voorkant. Voeg een generiek patroon alleen toe als typologie/maat plausibel zijn en label het illustratief. Gebruik geen fototextuur als façade als daarvoor geen rechten en passend beeld zijn vastgesteld.
- Bij bestaande correcte 3D-geometrie: **niet vervangen door simpeler model**. Verrijk de bestaande brongetrouwe geometrie/roof texture en behoud goede vensters/deuren/kleuren. Nieuwe, scherpere dakatlas is een bijkomend voordeel, geen reden om de straatgevel te verslechteren.

### Openbare ruimte en groen
- Breng straatbreedte, trottoir, stoeprand, fietspad, opritten, parkeerplaatsen, bermen en overgang naar voortuinen in samenhang in beeld. Vermijd vlakke grote grijze leegtes als brongegevens onderscheid ondersteunen.
- **Voortuin per erf:** laat bij woonstraten de overgang huis–tuin–stoep zichtbaar en gevarieerd zijn. Gebruik BGT-erf- en groenbegrenzing, open luchtfoto en hoogtegegevens voor herkenbare gazons, plantvakken, zichtbare hagen, tegelpaadjes en erfafscheidingen waar de bronnen dat dragen. Voeg binnen de onderbouwde tuinzone zo nodig subtiele generieke varianten van beplanting en bestrating toe (bewijsniveau C). Geen fictieve exacte privé-indeling, geen blokkade van een entree, inrit of openbaar voetpad, geen herhaling van dezelfde tuin bij alle woningen. Controleer minstens één straatbeeld waarin de voortuin tussen gevel en stoep zichtbaar is; een brede uniforme groenstrook alleen is niet voldoende wanneer herkenbare voortuinen bestaan.
- Plaats bomen op gecontroleerde register-/BGT-posities, met plausibele natuurlijke kroonhoogte, breedte en variatie. Controleer of ze al bestaan; geen dubbele bomen of bomen op wegen of in water. Gebruik bron-bevestigde hagen, struiken, groenstroken, gazons, plantvakken en waterranden; extra details zonder betrouwbare bron uitsluitend als herkenbare illustratieve benadering. Geen uniforme groene mat of steeds identieke bomen op regelmatige afstand.
- Voeg waar bron en schaal het ondersteunen de publieke straatinrichting toe: verlichting, paaltjes, bankjes, hekken, fietsenrekken, plantvakken, brugleuningen, groen-/waterovergangen. Voorkom obstakels op de werkelijk berijdbare lijn en het voet-/fietspad. Geen borden/markeringen of inritten verzinnen. Openbare en private ruimte duidelijk onderscheiden.
- **Plaatsnaamborden en reclamezuilen:** neem bij dorps-/stadsentrees en herkenbare hoofdroutes de daadwerkelijke locatie, oriëntatie, grootte en vorm mee waar betrouwbare actuele open bronnen die bevestigen. Plaatsnaam en officieel bordtype alleen uit een geverifieerde openbare bron; een bord dat de bebouwde kom of verkeersregel bepaalt ook afzonderlijk in de verkeersaudit (#2771) valideren, geen snelheids-/voorrangsregel uit scenery afleiden. Reclamezuilen, informatiepanelen en abri's op bronbewezen posities modelleren. **Fictieve eigen reclame:** JT wil de reclamevlakken van zuilen vullen met Oefenlab-posters en af en toe een subtiele Speelhal-poster als easter egg. Gebruik alleen eigen geautoriseerde Oefenlab-vormgeving/olifant en korte herkenbare teksten; varieer statisch en rustig, schaal leesbaar, geen echte externe reclame, merken, tracking, klikbare advertentielinks of misleidende navigatie. De redactionele posterinhoud is fictief en geen claim over het echte straatbeeld. Laat fysieke vorm en locatie brongetrouw, behoud vrije doorgang; officiële verkeersborden en publieke informatiepanelen worden nooit reclame. Geen verzonnen bedrijven, externe merken/logo's, rechtsgevolg, nieuw bord op een onbewezen locatie of leesbare onjuiste tekst. Een illustratieve zuil alleen binnen een onderbouwde locatiezone, duidelijk als benadering. Bewaak kijkrichting, zichtlijnen, vrije doorgang en bron/licentie bij iedere plaatsing; controleer op straatcamera en mobiele schaal.
- Controleer de hele zichtkegel: verre bomen/gebouwen als achtergrond, stoep en middenafstand, voorgrond bij inrit/halte en aangrenzende gevels. Een geloofwaardig straatbeeld hoeft niet elk huis exact te reproduceren, maar wel samenhangend te zijn.

### Materialen, licht en details
- Volg voor licht, materialen, tekenwerk en meten de werkwijze in [TEKENSTIJL-3D](TEKENSTIJL-3D.md).
- Gebruik natuurlijke gedempte tinten en variatie, bestaande licht/shaders en passende schaal. Materialen horen niet overal dezelfde kleur, reflectie of korrel te hebben. Gebruik lage-resolutie herbruikbare texture-atlassen, geen bronnen met toevallige mensen/auto's als daktekening. Geen nieuwe artificiële glans, herhalende rare patroonstroken of grote vage luchtfotovlakken op verticale muren.
- Voor foto's: snij uitsluitend rechtmatig beschikbare bronbeelden voor passend vlak; bewaar licentie/credit/datum. Abstracter materiaal is beter dan een fout gefototextureerd gevelvlak.

## 5. Technisch budget en regressies

- Behoud de bestaande kaartstructuur, nulpunt en referentievlak; respecteer meerdere niveaus bij bruggen, viaducten en tunnels. Geen wijziging aan wegennet, belijning, fysica, OV, examen of vaarroute tenzij een afzonderlijk bewezen en goedgekeurd herstel expliciet onderdeel van de taak is.
- Hergebruik geometry/materials, instancing en texture-atlassen. Details dichtbij, eenvoudige LOD op afstand; houd lazy loading, tegelcache en resource-dispose in stand. Test ontbrekende atlas of afgebroken request: degradeer netjes naar het basismodel, zonder ontbrekend gebouw, JS-fout of hapering. Zorg dat één atlas niet per pand opnieuw wordt geladen.
- Maak per ronde vergelijkbare metingen: werkelijk extra downloadbytes, driehoeken/drawcalls/actieve textures, JS-/netwerkfouten, geheugen-/LOD-lifecycle, en indien haalbaar frame-/laadtijd op dezelfde kaart, scene, camera en testapparaat. Software-WebGL en emulatie zijn geen fysieke-iPhone-FPS. Als belasting merkbaar stijgt, vereenvoudig veraf of beperk details; geen onnodige MB.
- Controleer exacte vóór/na manifesten met hash en omvang. Onbetrokken files en bestaande niet-geselecteerde objecten blijven bytegelijk of aantoonbaar equivalent. Verifieer gebouwmesh/footprint/dak/laag, route-/wegdekmesh en echte native rit, niet alleen dat bestanden decoderen. Test desktop 1280 en telefoon 390, touch waar relevant; blikrichting en camerahoogte controleren. Bij een reeks automatisch gebouwde objecten zijn steekproefbeelden plus structurele controle van **alle** aangepaste objecten vereist.

## 6. Visuele vrijgavecheck (onafhankelijke tweede beoordeling)

Beoordeel vóór/na **op dezelfde camera's** en met het origineel links / voorstel rechts, duidelijke aanduiding en locatie. Een topview mag niet de straatregressie verhullen. Als een eerdere kandidaat is afgekeurd: toon origineel / afgekeurde kandidaat / verbeterde kandidaat. Geen andere lichtstand of camerastand om kwaliteit te suggereren.

| Criterium | PASS | Blokkerende bevinding |
|---|---|---|
| Werkelijkheid / bewijs | Ligging, hoogte en gedocumenteerde bronkenmerken kloppen; onzekerheid zichtbaar | Verkeerde laag, verzonnen exact detail, verkeerde footprint, bron/licentie onbekend |
| Straatgevel | Minstens oorspronkelijk niveau, herkenbare schaal, ritme, deuren/vensters en variatie | Meer of grotere blinde vlakken, weggelaten ramen/deuren, monotone blokken, verkeerde kleurclaim |
| Gehele omgeving | Samenhangende openbare ruimte en begroeiing op passende plaatsen | Alleen daken verbeterd, kale troosteloze straat, fout groen/water/stoep, dubbele objecten |
| Route en zicht | Zelfde correcte weg, doorrijden, zicht en veilig modelgedrag; geen nieuwe gaten | Gevel clipping, gebouw over rijbaan, obstakel op fietspad, onjuiste laag of wegfysica |
| Prestaties | Geen nieuwe fouten, passend detailbudget/LOD, gemeten of expliciet onbewezen | Nieuwe errors, excessieve downloads, gebrekkige fallback/dispose, ongeteste claim |
| Bewijs | Echte native beelden + per-element bronregister en testresultaat | Alleen screenshot/pixelverschil, geen echte WebGL, onvergelijkbare camera's, ontbrekende hash |

Alle criteria moeten PASS zijn. Een bron-technisch juiste maar visueel minder gedetailleerde kandidaat is **afgekeurd**, zoals de eerste Magnusstraat-proef. Een goedkeuring van één stijlproef wordt als referentiestijl gebruikt voor verdere rondes; toon een nieuwe proef bij wezenlijke stijl-/architectuurwijzigingen, niet bij elke reeds passende straat.

## 7. Aantallen, workflow en rapportage

Streefdoel 30 per uur, maar kwaliteit gaat voor. Een element is één afzonderlijk identificeerbaar bouwvolume, straat-/landschapsonderdeel of afgebakend zichtbaar straatsegment. Wijs elk element een uniek ID toe. Een volledige omgeving is een cluster van zulke elementen; een losse boom of dak telt niet als 30 volledige omgevingen. Verzamel en bouw in herbruikbare clusters, prioriteer daadwerkelijke verschillen. Rapporteer per ronde apart:
1. gecontroleerde bronobjecten / daadwerkelijk gerede wegvakken;
2. reeds correct en bewust behouden;
3. ontworpen/gecorrigeerde objecten;
4. technisch herbouwd en geldig getest;
5. visueel geaccepteerd;
6. daadwerkelijk gepubliceerd en live geverifieerd.

Nooit referentiebeelden, 92 vensters, of 25 herbouwde maar visueel afgekeurde volumes als 25 geslaagde verbeteringen tellen. Houd tijd voor bronwerk, bouw en QA afzonderlijk. Bij ontbrekende straatbeelden wordt geometrie wel gecontroleerd, maar exacte gevelreconstructie niet beweerd.

Per ronde: kaart/straatcluster, datum, bronversies, route-/BAG-/BGT-/blok IDs, before/after hashes, bronbewijs per object, beelden, wat behouden/veranderd is, testen en prestatiemeting, onzekerheden en resterende kandidaten. Gebruik herkenbare bestandsnamen `kaart_straat_RD_datum_voor/na`, bewaar privé QA- en rollbackpakketten, in [#2791](https://github.com/jtreinders/Oefenlab/issues/2791) alleen beknopte publieke samenvatting zonder private bestandslinks of persoonsgegevens. De reguliere audit [#2771](https://github.com/jtreinders/Oefenlab/issues/2771) telt routechecks los van gebouwde elementen.

## 8. Publiceren

Werk buiten publicatie in een staging-kandidaat. Nooit eerder kaartdata of oude ZIP rechtstreeks in httpdocs overschrijven. Kaartbestanden blijven uit Git. Bronwijzigingen en tests in eigen PR, gereviewd artifact met manifest/voor-na hashes, rollback en exacte compatibele runtime. Reguliere GitHub/SFTP-publicatie heeft voorrang, met één schrijvende concurrencygroep. De bestaande #2770 validator is specifiek voor Parkweg/randblokken en mag niet voor scenery-vervanging worden omzeild; gebruik een afzonderlijke beoordeelde, exact afgebakende scenery-route wanneer nodig. Het bestaande spel moet met ongewijzigde kaartbestanden blijven werken als de optionele nieuwe bron/data nog niet live is.

Geen live marker of bijgewerkte data zonder succesvolle technische én visuele controle en bevestigde live runtime. Controleer na release de daadwerkelijke bestanden, locatie/kaartkeuze en gebruikersingang; bij falen stoppen en veilige rollback toepassen.

## Referentieles: Magnusstraat (29 december 2026)

De eerste versie herbouwde 25 geometrisch gecontroleerde volumes en maakte de dakbeelden scherper, maar had minder zichtbare geveldetails dan het bestaande straatbeeld. Die versie is visueel afgekeurd, ook al waren de technische route-, roof- en LOD-tests groen. De tweede proef behield de oorspronkelijke gevels en voegde groen en bestrating toe. JT keurde de richting goed, maar vroeg ook herkenbare individuele voortuintjes mee te nemen. De derde proef toont afzonderlijke groene pockets en erfvariatie met behoud van de gevels. JT gaf op 29 december 17:54 akkoord om verder te werken en vroeg ook plaatsnaamborden en reclamezuilen als vaste omgevingsdetails. Het doel is herkenbare **leefomgeving**, niet maximale vervanging door nieuwe meshes.
