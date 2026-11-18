# Rekenhuis — stijlregister en assetstructuur

Peildatum 18 november 2026. Dit is het centrale register van alle Rekenhuis-stijlen,
hun referentiebeelden en hun status. Het verandert geen spelregels, munten, prijzen,
object-ID's, saves of Rekenlab.

## Drie soorten beeld — nooit door elkaar

| Soort | Wat | Mag in het spel? |
|---|---|---|
| **Concept** | Stijlbeeld van een hele kamer (AI of aangeleverd). Meetlat voor kwaliteit. | Nee |
| **Bronobject** | Los bronbeeld of 3D-model van één meubel, waaruit assets worden gemaakt. | Nee, eerst verwerken |
| **Geïntegreerd** | Asset die het spel echt laadt (vier richtingen, anker, maat). | Ja |

## Bestanden

- `register.json` — per stijl: config-ID, catalogusstatus, concepten, bronobjecten,
  geïntegreerde assets en PR-kandidaten, goedkeuringsstatus en wat ontbreekt.
- `hashes.json` — SHA-256 van iedere vastgelegde referentie.
- `controleer.py` — controleert dat alle paden bestaan en dat **geen vastgelegd beeld
  stil is veranderd**. Nieuwe versie van een concept? Nieuwe bestandsnaam, toevoegen aan
  het register, `--vastleggen`. Het oude bestand blijft staan.
- `concepten-2026-11-18/` — per stijl een uitsnede uit
  `../visueel/stijlconcepten-2026-11-18.png` (het origineel blijft ongewijzigd ernaast).
- `bewaard/` — hoogwaardige bronbeelden die tot nu toe alleen op open PR-branches stonden
  (#390, #402, #410, #411, #413). Zo gaan ze niet verloren als die branches dicht gaan.
  De naam is het oorspronkelijke pad met `__` als scheiding; de git-blob-hash is gelijk.
- `overschildering.py` — productieroute B1 (zie hieronder).

## Stand per stijl (samenvatting van register.json)

| Stijl | Catalogus | Concept | Bronobjecten | In het spel |
|---|---|---|---|---|
| Cozy & Nature | actief, 10 | algemeen goedgekeurd concept | AI-bronplaat (#411) | SVG; #411 afgekeurd (scheef) |
| Hardcore Gaming | actief, 10 (+2 in PR) | zip met uitsneden | zip, hybride stoel/bank, AI-bronplaat | SVG; #410 afgekeurd (kast scheef, bed klein) |
| Urban & Street | actief, 9 | referentiekaart (SVG) | AI-bronplaat | gemerged, afgekeurd door JT |
| Tuin & buiten | actief, 16 + 6 projecten | foto-6, garden-4d-overzicht | garden-4d (door JT beter bevonden), boom 4C | boom 4C + vector; #413 / #526 open |
| Retro Arcade | alleen geregistreerd | stijlplaten #402 + concept 18-11 | bureau, bank, pc (#402) | geen; #414 / #521 open |
| Neon & Cyber, Scandinavisch, Industrieel, Klassiek, Bohemian, Landelijk, Japandi | alleen geregistreerd | uitsnede concept 18-11 | geen | geen |
| Cute & Pastel, Luxury & Modern, Fantasy & Magic, Tropical & Beach, Space & Future, Sport & Stadion, Groen-witte voetbal | geen ID | uitsnede concept 18-11 | geen | geen |

**Open besluiten voor JT:** is Luxury & Modern de bestaande ID `modern`? Welke nieuwe
stijlen krijgen een ID? De Sport & Team-bestanden uit ChatGPT staan niet in GitHub.
De uitsneden van 18-11 zijn klein (ca. 380 × 315 px): genoeg als stijlrichting, te klein
als detailreferentie. Per stijl is een groot kamerconcept nodig.

## Mappenstructuur voor nieuwe stijlen (voorstel)

```
bronnen/rekenhuis/stijlen/<stijl-id>/
  stijl.json            palet, materialen, licht, verhoudingen (fase A)
  concept/              alleen toevoegen, nooit overschrijven
  geometrie/<item>.py   Blender-bouwscript per meubel (vaste camera uit rhblender)
  bron/<item>-r.png     ruwe renders en AI-overschilderingen
  akkoord.json          per item: object / asset / integratie akkoord, datum, door wie
site/wiskunde/rekenhuis/assets/<stijl-id>/<item>-r.webp   alleen geïntegreerde assets
```

## Productiemethode — twee routes, één vaste geometrie

Beide routes gebruiken dezelfde Blender-basis (`bronnen/rekenhuis/blender/`): vaste
orthografische camera (X 60°, Z 45°), 1 eenheid = 1 tegel, vier echte kwartslagen en
een berekend anker. Daarmee staat elk meubel per definitie recht op de vloer en heeft
het in alle richtingen dezelfde vorm. Dat lossen eerdere AI-routes niet op.

- **B2 — Blender alleen.** Snel en volledig automatisch (± 4 minuten rekentijd per
  meubel op twee processorkernen). Zwakte: eenvoudiger materialen dan de AI-concepten. Dit is
  dezelfde zwakte als bij #393/#398. Geschikt voor eenvoudige harde meubels.
- **B1 — Blender + AI-overschildering.** Blender maakt per richting een mal
  (`overschildering.py mal`). Een AI-beeldtool (bijv. ChatGPT, zonder extra abonnement)
  schildert de mal over in de stijl van het concept en behoudt de omtrek. `overschildering.py knip`
  meet de overlap met de Blender-vorm. Wijkt de vorm meer dan 8 % af, dan volgt een STOP.
  Bij GO knipt het script de AI-kleuren uit met het Blender-masker. Het meubel kan dus
  niet scheef komen te staan. De vier richtingen blijven geometrisch gelijk; kleur en
  detail kunnen per richting nog iets verschillen.

**Afspraak voor de vergelijking (fase B):** één objectfamilie (Cozy: bed en boekenkast),
op de echte vloer, beide routes. Tijdslimiet: één avond werk per route. Stopcriterium B1:
lukt de AI-stap voor één richting niet in drie pogingen, dan STOP voor die route. Pas
na de visuele keuze van JT opschalen (fase E).
