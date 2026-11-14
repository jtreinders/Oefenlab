# V3-hart: compatibiliteit met bestaand Bloedsomlooplab

Status: inventarisatie van huidige code op main; **geen** goedkeuring voor vervanging of publicatie.

## Huidige bron
- `site/biologie/bloedsomloop/bloedsomloop-tekeningen.js`: `TK.fig.hart(opt)` retourneert `{svg,start(root)}`.
- `site/biologie/bloedsomloop/bloedsomlooplab.html`: UI voor bekijken, oefenen en hartslag.
- `overdracht/bloedsomlooplab.md`: bordschema, schoolniveaus en terminologie behouden.

## Compatibiliteitscontract
1. `TK.fig.hart(opt)` blijft dezelfde publieke interface leveren en behoudt de opties `hl`, `namen`, `cyclus`, `route`, `klik`, `bpm`, `traag`, `opFase`, `speel`, `alt`.
2. Behoud `root._hart` met bestaande aanroepen `standen`, `fase`, `periode`, `zetFase`, `route` (waar van toepassing) en `speler`; controleer de exacte signaturen voor implementatie.
3. Behoud alle twaalf `data-id` waarden: `rechterboezem`, `rechterkamer`, `linkerboezem`, `linkerkamer`, `bovenste-holle-ader`, `onderste-holle-ader`, `longslagader`, `aorta`, `longader`, `hartklep`, `halvemaanklep`, `wand`.
4. Behoud focusbare klikgebieden, Tab/Enter, visuele feedback voor juist/fout en de zichtbaarheid van namen.
5. Behoud de huidige hartslaginterface met pauze, volgende fase, namen en instelbare hartslag 40–190 bpm.
6. Behoud de bloedcelroute met kleurwisseling zuurstofarm/zuurstofrijk en huidige begeleidende informatie.
7. Behoud klepstanden, bloedstroompijlen en de cyclusvolgorde. Onderzoek bestaande timing voordat nieuwe fasegrenzen worden gekozen; de V3-800ms-prototypecyclus is **niet** automatisch compatibel.
8. Ondersteun `prefers-reduced-motion`, afspelen/pauzeren en correct stoppen bij verwijderen van de component.
9. Laat alle overige figuren, Toetslab en het bordschema ongemoeid.
10. De V3-afbeelding moet echt laden op iPhone, zonder los bestandsafhankelijk pad.

## Acceptatie
- Vergelijk oud en nieuw per modus in browser (mobiel en desktop).
- Geautomatiseerde tests voor alle 12 IDs, publieke API, faseovergangen, klepstanden, route, labels, toetsenbord, snelheid, pauze/herstart en reduced motion.
- Visuele controle: behoud rijk gedetailleerde PNG; geen schematische SVG als vervanging.
- Geen merge/publicatie vóór de anatomisch geloofwaardige contractie en regressiecontrole zijn goedgekeurd.

## Huidige status
V3 is slechts een lokale prototypeweergave met selectiemaskers en fase-indicatie. Bestaande sitecode is **niet** vervangen.
