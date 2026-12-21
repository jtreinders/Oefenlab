# Heel veld

Drie nieuwe wedstrijdpagina's delen dezelfde veldsimulatie. Alle eerdere
spelmodi blijven beschikbaar. De twee teams vallen in tegengestelde
richtingen aan; het minimapje markeert beide doelen en de camera-uitsnede.
Solo werkt op een aanraakscherm; het lokale duel gebruikt één toetsenbord.
Dit is een arcadestand, niet een volledige simulatie van de sportregels.

Draai `python3 -m http.server 8751 --directory site` en voer daarna
`CHROMIUM=/pad/naar/chromium node bronnen/speelhal/wedstrijd/speelproef.cjs` uit.
Playwright moet beschikbaar zijn. Met VANG_KAST ingesteld op een framemap
worden echte speelbeelden weggeschreven. De test zet spelers op een
reproduceerbare schotpositie en versnelt de tijd bij rust en wedstrijdeinde.
