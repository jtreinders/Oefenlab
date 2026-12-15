# Luchtvaarttechnieklab

[Open het lab](../../site/techniek/luchtvaarttechnieklab/) · [Werkplan #1290, cluster M](https://github.com/jtreinders/Oefenlab/issues/1290) · branch `codex/scheepvaart-luchtvaarttechniek`.

Negen proeven voor vmbo, havo/vwo, mbo en hbo. Vrij proberen heeft veranderbare situaties, een meting A voor vergelijking en grafieken met tabellen. Drie niveaus ontsluiten onderzoeksvragen en oefenrondes met adaptieve hulp en feedback. Bij Uitleg wisselt de technische tekening mee met de gekozen stap. Via de nummerpunten of onderdelenknoppen is toelichting bij de constructie bereikbaar.

| Module | Proef | Modelgrens en controle |
| --- | --- | --- |
| [L1 Vleugelprofielen](../../site/techniek/luchtvaarttechnieklab/#vleugelprofielen/vrij) | Drie profielen, kwalitatieve druk, stroming, lift, weerstand en loslating. | Vaste profielcoëfficiënten en stukgewijze overtrekbenadering. Verbindt lift met afbuiging van lucht. Getest op symmetrie, snelheidsschaal en overtrek. |
| [L2 Vliegtuigkrachten](../../site/techniek/luchtvaarttechnieklab/#vliegtuigkrachten/vrij) | Vier vectoren, stijg- en daalbaan, tijdgrafieken, snelheid en energie. | De leerling legt de baanhoek op. Netto dwarskracht geeft aan of daarvoor aanvullende trim nodig is. Getest op componenten, stijg- en daalteken en vermogen. |
| [L3 Stuurvlakken](../../site/techniek/luchtvaarttechnieklab/#stuurvlakken/vrij) | Geprojecteerd 3D-model, los bewegende vlakken en drie assen. Vliegopdrachten met gemeten hoeken en momenten. | Gedempte respons met afzonderlijke assen en indicatieve momenten. Geen stuuradvies. Getest op nulstand en omkering. |
| [L4 Flaps, slats en spoilers](../../site/techniek/luchtvaarttechnieklab/#flaps-slats-spoilers/vrij) | Vleugeldoorsnede met kleppen, start/nadering/touchdown en vergelijking met schone vleugel. | Parameters verschuiven vaste bijdragen aan lift, weerstand en overtrekhoek. Getest op richting van die veranderingen. |
| [L5 Straalmotoren](../../site/techniek/luchtvaarttechnieklab/#straalmotoren/vrij) | Turbojet, turbofan en turboprop. Bewegende gasdoorsnede, kern- en bypassdebiet, druk- en temperatuurpunten, T–s-kring. | Turbinelab-impulsbalans en Braytonkring blijven afzonderlijke schattingen. Geen gekoppelde motorcomponentkaarten. Getest op bypass, isentrope compressie en thermische balans. |
| [L6 Propeller](../../site/techniek/luchtvaarttechnieklab/#propellervliegtuigen/vrij) | Zuigermotor of turboprop, instelbare bladhoek, slipstroom en rendementsgrafiek met een ideale straalreferentie. | Eén actuatorschijf met bladkoppelfactor en afgekapt negatief stuwgebied. Straalreferentie geeft alleen omzetting naar stuwvermogen. Getest op koppel, stilstand en efficiëntie. |
| [L7 Helikopter](../../site/techniek/luchtvaarttechnieklab/#helikoptertechniek/vrij) | Vaste en meedraaiende tuimelschijfringen, vaste actuatoren en draaiende bladstangen. Hoofd-/staartrotor, coaxiaal en opstroming. | Mechanische animatie met ringen parallel aan hetzelfde instelbare vlak. Luchtkrachten volgen een onderwijsmodel. Autorotatie is een vermogensvergelijking bij opgelegd toerental. Getest op koppel, cyclische kracht en aandrijfvermogen. |
| [L8 Landingsgestel](../../site/techniek/luchtvaarttechnieklab/#landingsgestellen/vrij) | Hydraulische cilinder, uitklappen, oleo-veerpoot, remproef en baanvergelijking. | Constante vertraging en indicatieve slipfactor. Getest op droog/nat, antiskid en geïntegreerde remweg. |
| [L9 Cabinedruk](../../site/techniek/luchtvaarttechnieklab/#cabinedruk/vrij) | Rompdoorsnede, ventilatie, uitstroomklep, druk- en hoogtegrafieken en temperatuursetpoint. | Eén volume met genormaliseerde drukstromen, standaardatmosfeer en begrensd drukdoel. Getest op atmosfeer, regelaarrichting en einddruk. |

## Bronnen en hergebruik

L5 gebruikt Brayton, het voortstuwingsmodel en de turbinevisualisatie uit Turbinelab. De bron Stoom en warmte biedt de thermische context. L8 gebruikt krachten uit Hydraulieklab. De regelrichting in L9 sluit aan bij terugkoppeling uit Regeltechnieklab. De T–s-grafiek gebruikt relatieve entropie uit cₚ ln(T/T₁) − R ln(p/p₁). NASA Glenn en de FAA zijn per module als vakbron gekoppeld. De SVG is eigen werk met bestaande Oefenlab-primitieven en de bestaande turbinegeometrie. Stromingen, overtrek, drukvelden en prestaties zijn onderwijsmodellen zonder CFD-validering.

## Controle

De [testcommando's en bouwinstructie](../scheepvaarttechnieklab/README.md#controle) gelden ook voor dit lab. De browserproeven gebruiken desktop-, tablet- en telefoonemulatie. Praktijkvalidatie met leerlingen, fysieke iPad/iPhone of Safari en handmatige schermlezertoetsing vallen onder [#1290](https://github.com/jtreinders/Oefenlab/issues/1290).

[Desktop](beelden/desktop.jpg) · [Telefoon](beelden/telefoon.jpg) · [Stuurvlakken](beelden/stuurvlakken.jpg) · [Straalmotor](beelden/straalmotoren.jpg) · [Tuimelschijf](beelden/helikoptertechniek.jpg) · [Landingsgestel](beelden/landingsgestellen.jpg)

## Voorstel voor de integratieronde

Registreer onder **Techniek → Mobiliteit**. Gebruik het gezamenlijke [onderwerpvoorstel](../scheepvaarttechnieklab/README.md#voorstel-voor-de-integratieronde) als het onderwerp nog ontbreekt.

```js
{
  vak: "techniek", onderwerp: "mobiliteit",
  titel: "Luchtvaarttechnieklab",
  schooltype: "beide", hogeronderwijs: true, bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
  soort: "Lab",
  tekst: "Onderzoek hoe vleugels lift maken en hoe vliegtuigen en helikopters bewegen.",
  zoektekst: "Onderzoek lift, stuurvlakken, flaps, slats, spoilers, straalmotoren, propellers, helikopters, landingsgestel, antiskid en cabinedruk. Voor vmbo, havo/vwo, mbo en hbo.",
  plaatje: "techniek/luchtvaarttechnieklab/tegel.jpg",
  bestand: "techniek/luchtvaarttechnieklab/"
},
```

| Technisch idee | Voorstel voor registerstatus en pad |
| --- | --- |
| T-146 Vliegtuigvleugel lift | Gerealiseerd als onderwijsmodel, cataloguslabel In ontwikkeling. `techniek/luchtvaarttechnieklab/#vleugelprofielen/vrij` |
| T-147 Landingsgestel | Gerealiseerd als onderwijsmodel, cataloguslabel In ontwikkeling. `techniek/luchtvaarttechnieklab/#landingsgestellen/vrij` |
| T-010 Straalmotor | Behoud Turbinelab-verwijzing. Aanvullende toepassing `techniek/luchtvaarttechnieklab/#straalmotoren/vrij`. |
| T-011 Turbopropmotor | Behoud Turbinelab-verwijzing. Aanvullende toepassing `techniek/luchtvaarttechnieklab/#propellervliegtuigen/vrij`. |
| T-137, T-158 | Aanvullende toepassingen. Antiskid op `techniek/luchtvaarttechnieklab/#landingsgestellen/vrij` en drukregeling op `techniek/luchtvaarttechnieklab/#cabinedruk/vrij`. |

Neem de implementatie-PR bij de verwijzingen op. Beide ideeënregisters bevatten geen apart ID voor de overige luchtvaartproeven. Reserveer voor die proeven geen nummers.

**Openbaar logboek voor de integratie-PR**. Concept-ID `luchtvaarttechnieklab-nieuw`. Titel **Nieuw Luchtvaarttechnieklab**. Omschrijving **Bekijk hoe een vleugel lucht afbuigt, stuur een vliegtuig en volg de bewegende onderdelen van een straalmotor en helikopterrotor.** Vak `techniek`, lab `techniek/luchtvaarttechnieklab/`, type `nieuw`, status `concept`. Bewijsbestanden `index.html`, `model.js`, `beeld.js` en `lessen.js` uit de labmap. Voeg de implementatie- en integratie-PR toe. Vul publicatiedatum en bewijs in na de livecontrole.
