> **Historisch document — 23 oktober 2026.** Bewaard als oorspronkelijke ontwerpstudie. Actuele afspraken: [ONTWERPSTANDAARD.md](ONTWERPSTANDAARD.md); actuele stand en controles: [ONTWERP-WERKREGISTER.md](ONTWERP-WERKREGISTER.md). Onderstaande open keuzes en uitspraken over mock-ups, ontbrekende cataloguskoppeling en niet-uitgevoerde tests beschrijven een eerdere stand en gelden niet als actuele bevindingen.

# Oefenlab — toetsplan ontwerpstudie
Status: werkdocument; nog geen browser- of leerlingtest uitgevoerd.

## Eerste beoordeling van de huidige proef
- Homepage A en B zijn **mock-ups met demonstratiegegevens**, niet gekoppeld aan de actuele `site/onderdelen.js`. Niet gebruiken om volledigheid van het echte aanbod te beoordelen.
- De ingangen 'Rekenen', 'Oefentoetsen' en 'Presentaties' in homepage B zijn voorlopig conceptlinks en nog geen echte navigatie.
- De labdemo is een vereenvoudigd rekenvoorbeeld, geen volwaardige krachten-tekensimulatie.
- In de demo wordt bij het wisselen van werkvorm de invoer opnieuw opgebouwd. **Dit gedrag mag niet in bestaande labs worden overgenomen**: invoer bewaren of vóór verlies expliciet waarschuwen.
- Er is nog geen werkende publieke preview vastgesteld. Een GitHub-bronlink is geen interactieve website.

## Acceptatiecriteria homepage
1. Op 320px, 375px, 390px, tablet en desktop: geen horizontale scroll, knoppen bruikbaar, zoekveld direct zichtbaar.
2. Alle echte onderdelen uit `site/onderdelen.js` blijven vindbaar; geen dode links of verdwijnende onderdelen.
3. Zoeken is hoofdletterongevoelig; lege resultaten geven een duidelijke melding; filters kunnen worden gereset.
4. Niveau- en soortfilters werken op **genormaliseerde metadata**, niet op onbetrouwbare vrije tekst.
5. Hashlinks, browser-terugknop en toetsenbordbediening werken.
6. Vergelijk homepage A en B met 3 taken: vind een rekenoefening; vind Krachten tekenen; vind een oefentoets. Meet aantal handelingen en eventuele misverstanden.

## Acceptatiecriteria labs
1. Leerling herkent in maximaal enkele seconden de huidige werkvorm aan tekst, icoon en actieve status.
2. Uitleg, Oefenen en Vrij proberen blijven in dezelfde volgorde en zijn direct toegankelijk.
3. Korte doelzin neemt op mobiel maximaal circa twee regels in; hulp is uitklapbaar en heeft een begrijpelijke naam.
4. Opdrachtinstructie blijft zichtbaar bij de opdracht, niet alleen in de algemene hulp.
5. Feedback volgt direct onder invoer en noemt oordeel + reden/volgende stap; feedback gebruikt niet uitsluitend kleur.
6. Wisselen van werkvorm verliest geen voortgang zonder expliciete keuze.
7. Alle bediening werkt met touch, toetsenbord en schermlezer; doelgrootte minimaal 44x44px.
8. Kleuren en tekstcontrast voldoen aan WCAG AA; verminderde animatie wordt gerespecteerd.

## Beslisvragen voor eigenaar
- Homepage A of B (of combinatie)?
- Rekenen als aparte hoofdingang of als onderdeel van Wiskunde met prominente snelkoppeling?
- Op welk eerste **niet-beschermde** lab wordt de nieuwe navigatie getest? NaSk Startlab is een kandidaat; eerst actuele code en overdracht lezen.
- Is een tijdelijke afgeschermde preview via bestaande hosting of een afzonderlijke previewomgeving gewenst?

## Veilige vervolgstappen
1. Maak de homepageproeven functioneel met actuele catalogusgegevens in een aparte branch of proefomgeving, zonder productiepagina's te wijzigen.
2. Voeg de drie ontwerpvarianten toe aan een tijdelijke browserpreview; test daadwerkelijk op iPhone en desktop.
3. Verwerk bevindingen in ontwerpdocument en vraag expliciet akkoord op gekozen variant.
4. Analyseer daarna één lab en vraag per wijzigingsgroep scope-akkoord volgens `overdracht/ONTWIKKELAFSPRAKEN.md`.
5. Geen merge naar `main` of publicatie zonder release-akkoord.

## Naamgeving
'Oefenlab' versus bredere leeromgeving en 'lab' versus 'oefenmodule/leerpad/simulatie' blijven **open werkpunten, geen besluiten**.
