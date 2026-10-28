# Schermschetsen — compositievoorstel 6A-5D

Deze vijf SVG's zijn statische schermschetsen. Open ze vanuit een lokale
HTTP-server op de repositoryroot; de gebruikte bestaande meubelbeelden laden
via relatieve app-paden. Ze wijzigen of starten het spel niet en gebruiken geen
opslag. Bedragen zijn voorbeeldstatus. De 5B-balk is beoogde integratie, niet de
huidige teruggedraaide main-versie.

De bestaande `houseExample()` en `floorContent()` zijn als schaalmateriaal
gebruikt. Deze illustraties bewijzen dus **niet** de voorgestelde nieuwe
materiaalrijkdom. Zie [illustraties.md](illustraties.md) voor die afzonderlijke
productieproef. De definitieve UI gebruikt bestaande lokale lettertypen/tokens;
de losse SVG heeft een systeemfallback als Atkinson niet geladen is.

## 1. Desktop · Bekijken

![Huis groot in beeld, camera en lokale keuzen](beelden/schets-bekijken-1280.png)

Het huis staat direct onder twee compacte navigatieniveaus. Geen grote intro,
bouwformulieren of uitgeschakelde objectknoppen. Kamers kiezen opent een lijst
met verdieping, namen, maten en trapverbindingen. Informatie over een kamer
verschijnt op keuze/focus. Inventaris en bouwen worden via de werkstand bereikbaar.

## 2. Desktop · Inrichten

![Inrichten met inventaris rechts en contextactie bij de scène](beelden/schets-inrichten-1280.png)

Eén paneel rechts, wereld blijft zichtbaar. Hier is een **opgeborgen eigen bed**
gekozen; de onderste actie betreft een nieuwe plaatsing. Een al geplaatst meubel
krijgt Verplaatsen/Draaien/Opbergen volgens de bestaande regels. Alleen ondersteunde
acties tonen. Een geselecteerd project krijgt geen Opbergen. Paneel sluiten
herstelt focus en camera. Afwerking en Voorbeeldkamers horen bij deze werkstand.

## 3. Desktop · Bouwen

![Bouwplan met contour en expliciete betaalactie](beelden/schets-bouwen-1280.png)

Vervangt het inventarispaneel door één planinspecteur. De contour hier geeft
alleen aan **waar** de preview komt; de werkelijke contour volgt later de
bestaande kamermaat, deur en geldigheidsberekening. Prijs/recht komen rechtstreeks
uit het model. Een sportplan toont type, sportkavel, rotatie en faseprijs;
bevestigde eerste plaatsing betaalt zoals nu de eerste fase. Bestaande projecten
tonen hun huidige faselijst en knop voor de volgende fase.

## 4. Mobiel · Bekijken

![Mobiele kamer vult zoveel mogelijk van het scherm](beelden/schets-bekijken-390.png)

Op 390 × 844 is de scène circa 610 px hoog inclusief lokale camera- en kamerknoppen.
De compacte onderste hoofdnavigatie volgt 5B. Het venster focust één kamer;
Huisoverzicht en verdiepingkeuze blijven via Kamers kiezen bereikbaar. De
illustratieuitsnede toont het bestaande schaalmateriaal en is geen nieuwe
opgeslagen camerawaarde. De echte adapter moet de bestaande cameragrenzen testen.

## 5. Mobiel · Inrichten

![Mobiele inventaris verschijnt onderaan bij gebruik](beelden/schets-inrichten-390.png)

Een onderpaneel schuift niet automatisch open bij elke camerabeweging. Het
verschijnt op Inventaris/keuze; hier is een bed gekozen. Hoogstens één paneel.
Sluiten laat de scène weer vrij. Plaatsen werkt met tikken op een tegel en met
rij/kolom; pinch of slepen is optioneel. Bij ongeldige plek verschijnt een
blijvende korte reden bij de actie. In de uiteindelijke uitvoering moet een
geopend paneel de camera bedienen niet per ongeluk doorgeven aan de wereld.

## Niet getekende maar verplichte toestanden

- Tuin/Sport: dezelfde scène, passende bestaande kavelkiezer; actieve werkzone,
  Complete perceel en projectvoortgang. Geen nieuw hoofdscherm.
- Winkel: bestaande 5B-hoofdbestemming met koopbevestiging naar Inventaris;
  zelfde context bij Plaats in mijn huis. Geen eigen winkeloverlay naast #winkel.
- Opslagfout: melding boven beeld met exportactie; belangrijker dan het
  percentage scèneruimte. Geen weggeklapte fout in Huisopties.
- Lege inventaris/kavel en vergrendelde uitbreiding: korte tekst met passende
  vervolgstap en reden. Geleende voorbeelden altijd benoemen.
- Zoom/landscape: layout mag scrollen, labels/knoppen blijven leesbaar;
  geen vaste viewport die de laatste actie of softwaretoetsenbord afsnijdt.

De bewerkbare vectorbestanden staan naast de PNG’s in [beelden](beelden).
