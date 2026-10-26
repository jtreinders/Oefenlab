# Verwerking van de negen overdrachtspakketten

16 oktober 2026. Uitgangspunt: `origin/main`, commit
`6bf4cbb86b289015cbc43493100578602b84968d`. Branch: `chatgpt/verwerk-overdracht`.
De repository is vooraf opgehaald en was schoon. De documentatie in de pakketten
is als historische overdracht gelezen; voorstellen, eerdere instructies en
vervolgwensen zijn niet automatisch als nieuwe opdrachten uitgevoerd.

## Inhoudelijke vergelijking

| Pakket | Verwerking |
| --- | --- |
| Koershoekmeter en Geodriehoek | Documentatie toegevoegd. Bestaande apps behouden: inhoud gelijk, maar de repository heeft het juiste pad en de juiste plaats voor `terug.js`. |
| Formulelab | Documentatie toegevoegd. Bestaande app behouden: dezelfde appcode, met lokale fonts/three.js en teruglink in plaats van externe bronnen. |
| Massalab | Documentatie toegevoegd. Bestaande app behouden: dezelfde appcode, lokale fonts en teruglink. |
| Reactielab | Documentatie toegevoegd. Bestaande app behouden: dezelfde appcode, lokale fonts/three.js en teruglink. |
| Titreerlab | Documentatie toegevoegd. Bestaande app behouden: dezelfde appcode, lokale fonts en teruglink. |
| Boerenlab | Bronnen, tests, bouwdocumentatie en overdracht toegevoegd. Beide bestaande spelpagina’s behouden: alleen externe fonts en teruglinkpositie verschillen. De bestaande kaarten gebruiken al afbeeldingen van 480 × 240; de grotere aangeleverde afbeeldingen worden niet overgenomen. Sahel gebruikt bestaand `img/boerenlab.jpg`; een extra ongebruikte `boerenlab-sahel.jpg` is niet nodig. De vakindex is identiek. |
| Krachten | Overdracht toegevoegd. De oudere pagina’s uit dit pakket worden niet overgenomen: ze zouden lokale fonts en teruglinks terugdraaien. De twee apps krijgen wel de inhoudelijke aanvullingen uit het nieuwere verzamelpakket, zie hieronder. Het bestaande krachtenoverzicht blijft behouden. |
| Spijsverteringslab | Bronnen, modelassets, bronbeelden en bouwdocumentatie toegevoegd. Bestaande pagina behouden: dezelfde app, met werkende relatieve navigatie en gedeelde teruglink. Afbeelding, torso-JavaScript, fonts en three.js zijn byte-identiek en worden niet dubbel gewijzigd. |
| Oefenlab (verzamelpakket) | Druk en Hefbomen en katrollen toegevoegd; Ecosysteemlab en beide krachtenapps bijgewerkt; alle meegeleverde bronnen, historische rapporten en overdrachten toegevoegd. Verkeerslab en Rekenmachine zijn inhoudelijk al aanwezig: alleen witruimte verschilt, dus de repositorybestanden blijven behouden. De oorspronkelijke pakket-README en checksums zijn onder `overdracht/oefenlab-pakket/` gearchiveerd, zonder de repository-README te overschrijven. |

## Nieuwe en gewijzigde leerlingbestanden

- Nieuw: `site/natuurkunde/druk.html` en `hefbomen-katrollen.html`.
- Nieuw: `site/img/druk.jpg` en `hefbomen-katrollen.jpg`, elk 480 × 240.
  Deze beelden zijn rechtstreeks uit de eigen SVG-scènes gerenderd: de vergelijking
  van contactoppervlakken en de takel met vier dragende touwdelen. Geen stockbeeld.
- Gewijzigd: `site/biologie/ecosysteemlab.html`. Toegevoegd zijn Oefenen/Vrij
  proberen/Uitleg, tien onderzoeken, soortillustraties, reagerende landschappen en
  Weide en sloot. Bos/Noordzee, vrije simulatie en kringlopen blijven beschikbaar.
- Gewijzigd: `site/natuurkunde/krachten/krachten-tekenen.html` en
  `krachten-samenstellen.html`. Nuance bij zwaartepunt en normaalkracht; onderscheid
  somkracht/draaievenwicht en vectorconstructie/aangrijpingspunt; links naar de
  nieuwe hefboomapp. Ook de gedeelde lichte stijl en het vakkenmerk uit de levering
  zijn overgenomen. Bestaande oefeningen, bediening en teruglinks blijven behouden.
- Gewijzigd: `site/onderdelen.js`, uitsluitend twee nieuwe blokken onder het
  bestaande onderwerp Krachten. Bestaande kaarten en hun teksten blijven intact.

## Bronnen en reproduceerbaarheid

De nieuwe bronmappen zijn `bronnen/boerenlab/`, `druk/`, `hefbomen/`,
`rekenmachine/`, `spijsverteringslab/` en `verkeerslab/`. De actuele uitgebreide
Ecosysteemlab-bron staat onder `bronnen/ecosysteemlab/bron/`; aanvullende tests en
historische uitvoer staan onder `controle/`. De oudere losse bestanden direct
onder `bronnen/ecosysteemlab/` blijven behouden. Het bestaande `build.py` verwijst
nu door naar de actuele bron, zodat de gebruikelijke bouwopdracht geen oude
siteversie meer maakt. De nieuwe README verduidelijkt dit verschil.

`bronnen/bouw-overdracht.py` bouwt in tijdelijke werkmappen en schrijft uitsluitend
naar een opgegeven uitvoermap buiten `site/`. Voor Boerenlab en Spijsverteringslab
past het de al bestaande lokale fonts en navigatie toe; voor Rekenmachine en
Verkeerslab behoudt het de bestaande afsluitende regeleinden. De oorspronkelijke
appbronnen hoeven daarvoor niet te worden herschreven. Alle acht gebouwde pagina’s
zijn byte voor byte met de uiteindelijke site vergeleken.

De oorspronkelijke SHA256SUMS uit het verzamelpakket is gecontroleerd tegen alle
83 daarin vermelde bestanden vóór verwerking. Het bewaarde manifest beschrijft
het oorspronkelijke pakket, niet de geïntegreerde repository. `bestanden.json`
registreert voor elk van de 145 aangeleverde bestanden de oorspronkelijke hash
en de verwerkingsbeslissing; `BESTANDEN.md` geeft dezelfde inventaris leesbaar weer.
De Ecosysteemlab-README heeft aanvullend een integratienotitie gekregen.

## Bewust niet uitgevoerd

Geen ontwikkeling van geparkeerde Verkeerslab-uitbreidingen, nieuwe lesstof,
sitebrede restyling of licentiewijzigingen. Algemene startpagina, gedeelde
bestanden, tools, doorverwijspagina’s en Straling blijven ongewijzigd. De nieuwe
apps zijn via de twee nieuwe kaarten en de onderlinge links bereikbaar; een
uitbreiding van het bestaande krachtenoverzicht blijft een afzonderlijk voorstel.
Oudere appkopieën die alleen regressies zouden veroorzaken zijn niet toegevoegd.

Chromium en visuele/touch-/schermlezercontroles zijn op verzoek overgeslagen.
Historische testverslagen uit de overdracht zijn geen bewijs van nieuw uitgevoerde
tests. Zie `CONTROLES.md` voor de werkelijk uitgevoerde controles en beperkingen.
Er is niets naar de live website gepubliceerd en niets naar `main` gepusht.
