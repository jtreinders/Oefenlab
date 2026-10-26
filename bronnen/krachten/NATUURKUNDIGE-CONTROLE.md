# Natuurkundige controle — Krachten tekenen, fase 2

Basis: GitHub main `8f99864635dba56582d690d7158fbc37bcace6c7`, inclusief
de gemergede PR #30. Doelgroep: vmbo 3 en 4. Alle vijf bestaande niveaus
gebruiken dezelfde bank; alleen de aangeboden hulp en opdrachtvorm veranderen.

## Situaties en modellen

De twaalf bestaande situatie-krachtcombinaties blijven aanwezig:
gewichtje/krachtmeter (zwaartekracht, haakkracht), doos/tafel (zwaartekracht,
normaalkracht), lamp (zwaartekracht, spankracht), kar (trekkracht), slee
(schuine trekkracht), helling (zwaartekracht, schuine trekkracht) en boot
(zwaartekracht, opwaartse kracht).

Acht nieuwe contexten leveren dertien nieuwe situatie-krachtcombinaties.
De bank bevat daarmee **25 combinaties in 15 verschillende contexten**.
Dit telt volgens dezelfde indeling als de oorspronkelijke twaalf: een andere
gevraagde kracht op hetzelfde voorwerp is een afzonderlijke bankvariant.

| Nieuwe variant (index in de bank) | Aangrijpingspunt en werklijn | Krachtgrootte / rechtvaardiging |
|---|---|---|
| Boek: zwaartekracht (12) | Z midden in het gelijkmatige boek; verticaal, omlaag | m × 10 |
| Boek: normaalkracht (13) | P midden op het contactvlak met de tafel; verticaal, omhoog | Stil; alleen Fz en FN; FN = Fz |
| Bloempot: zwaartekracht (14) | Z in de gevulde pot in het beschreven symmetrische model; verticaal, omlaag | m × 10; licht ophangsysteem telt mee |
| Bloempot: spankracht (15) | P bij de bevestiging van het verticale touw aan het ophangsysteem; omhoog | Pot plus licht ophangsysteem staan stil; alleen Fz en Fs; Fs = Fz |
| Winkelwagen: duwkracht (16) | Contact van hand met handvat; horizontaal, de wagen in | Gegeven N; links/rechts gespiegeld |
| Gesleepte auto: trekkracht (17) | Sleepoog; langs de kabel, van de auto af | Gegeven N; hoek 0/15/25/35°; links/rechts |
| Schuivende kist: remmende wrijving (18) | Midden van het contactvlak in het symmetrische model; horizontaal, tegen de schuifbeweging in | Gegeven N; geen onbekende wrijvingscoëfficiënt of vertraging nodig |
| Verzwaarde bal: zwaartekracht (19) | Z bij de kleine zware kern, buitenwand massaloos benaderd; verticaal, omlaag | m × 10; geen evenwicht verondersteld |
| Verzwaarde bal: opwaartse kracht (20) | D in het geometrische midden van de volledig ondergedompelde bol; verticaal, omhoog | Gegeven N; geen gelijkstelling met Fz. D verschilt van het zwaartepunt bij de kern |
| Parachutist: zwaartekracht (21) | Z bij romp van de parachutist, lichte parachute; verticaal, omlaag | Totale massa × 10 |
| Parachutist: luchtweerstand (22) | A bovenaan het doek op de symmetrieas, als expliciete modelplaats van de verdeelde luchtkracht; verticaal, omhoog | Rechte daling met constante snelheid, geen wind; alleen twee verticale krachten; Flucht = Fz |
| Liftpassagier: zwaartekracht (23) | Z bij de heupen volgens het lichaamsmodel; verticaal, omlaag | Massa passagier × 10 |
| Liftpassagier: normaalkracht (24) | P midden tussen de twee voetcontacten op de vloer; verticaal, omhoog | Stilstaande lift; alleen Fz en FN op de passagier; FN = Fz |

De remmende fietser is vervangen door de schuivende kist. Een fietser met twee
wielen kan meerdere contact-, rol-, lucht- en remkrachten hebben. Zonder extra
modelkeuzes is één eenduidig aangrijpingspunt daarvoor niet verantwoord.
De liftopgave gaat over de **passagier**, niet over de cabine: een hangende
cabine krijgt een spankracht van de kabel, geen normaalkracht van die kabel.

## Opwaartse kracht en boot

De bestaande bootopgave voor opwaartse kracht gebruikte automatisch Z van de
boot. Die plaats is vervangen door het drukkingspunt D, het zwaartepunt van
het verplaatste watervolume. Voor de gebruikte symmetrische prismatische romp
met driehoekige doorsnede ligt D op de middenlijn, een derde van de diepgang
onder de waterlijn: SVG-y = 340 + diepgang × 50 / 3. De naar boven gerichte
kracht heeft dezelfde grootte als voorheen. Alle statische evenwichten zijn
collineair; er ontstaat geen onbedoeld krachtenkoppel.

De bestaande massa-, waterdichtheid-, volume- en diepgangberekeningen en de
3D-adapter zijn ongewijzigd. De waterdichtheid werkte al correct. De nieuwe
bal gebruikt een eigen watertekening en activeert niet de bootspecifieke
3D-weergave. De bal hoeft niet in evenwicht te zijn: de opwaartse kracht is
gegeven en wordt niet uit zijn massa afgeleid.

## Getallen, meten en beoordeling

- g = 10 N/kg. Voor massaopgaven geldt Fz = m × 10. De massa is het gegeven;
  alleen de generator kiest eerst een geschikte lengte en schaal.
- De generator kiest gehele modelmillimeters tussen 15 en het maximum per
  situatie (40, 45 of 50 mm). De geodriehoek kan 70 mm aflezen.
- F = lengte in cm × N/cm. Schalen en krachten kunnen decimalen hebben.
  De kleine schaal 0,1 N/cm levert bijvoorbeeld 0,15 N bij 1,5 cm.
- De fysieke toepassingspunten worden niet gekozen vanuit een schermrand.
  Ongeschikte lengte/schaalcombinaties vallen af. Eindpunten liggen binnen
  x = 324…876 en y = 86…556, in het bestaande 600×580-werkgebied.
- Parachutist: 50…120 kg; liftpassagier: 40…100 kg. De schaalkeuze voorkomt
  onrealistische massa's. Andere schalen passen bij het betreffende voorwerp.
- Richting is de werklijn; zin is waarheen de pijl wijst. Een gespiegelde
  schuine kabel houdt zijn kleine hoek met de horizontaal, met een andere
  werklijn en zin. Een omgekeerde pijl wordt afgekeurd.
- De bestaande toleranties zijn behouden: punt 6 modeleeneenheden met gegeven
  punt, anders 14; hoek inclusief zin 4°; getekende lengte exact op niveaus 1/3
  en ±1 mm op 2/4. Niveau 5 accepteert ±0,1001 cm voor lengte en
  ±0,1 × schaal + 10⁻⁹ N voor kracht. Grenzen en net-buiten-grenzen zijn getest.
- Meetinvoer wordt als volledig, eindig getal gelezen. Tekst zoals `12abc`
  of `Infinity` geldt niet als antwoord; komma's blijven toegestaan.

## Beeldbank en behoud

De centrale catalogus met 108 vermeldingen is doorzocht op onder meer boek,
bloempot, winkelwagen, parachutist, lift, fietser, sleepauto en krachten.
Geen passende vermeldingen gevonden. Eigen eenvoudige SVG-schema's gebruiken
de bestaande tekenstijl en blijven nauwkeuriger meetbaar dan algemene foto's.

Geen wijzigingen aan andere labs, gedeelde componenten, touchafhandeling,
geodriehoekgeometrie, vergroting, niveau-indeling, scoretelling of animatieklok.
Geen krachten optellen of einduitdaging. Testinstructies en definitieve
uitkomsten staan in `overdracht/krachten.md`.
