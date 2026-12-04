# Rekenlab 5B — Grafieken, verbanden en statistiek

Generator 2.24.0 telt 159 actieve vaardigheden en 152/162 afgeronde doelen.
Pakketten C en D delen één integratie omdat ze dezelfde grafiekweergave en
tabelonderdelen gebruiken.

- [Bron-PR #1014](https://github.com/jtreinders/Oefenlab/pull/1014) levert
  rk.b.014 t/m .019. De leerling koppelt representaties, vergelijkt lijnen,
  rekent met groeifactoren en onderzoekt machts-, wortel-, omgekeerd
  evenredige en periodieke verbanden.
- [Bron-PR #1015](https://github.com/jtreinders/Oefenlab/pull/1015) levert
  rk.b.022, .023, .024, .025, .027 en .029. De leerling leest metingen en
  sectoren af, kiest een gegevensweergave, beoordeelt misleidende conclusies
  en berekent gewogen gemiddelden en spreidingsbreedte.

Dezelfde assen tekenen één of twee reeksen. Alle punten worden op basis
van de waarden geschaald. Namen en lijnstijlen onderscheiden reeksen. Een
uitklapbare tabel biedt dezelfde meetpunten. Het cirkeldiagram labelt alle
sectoren, ook zonder kleur. Het staafdiagram hergebruikt de
bestaande statistiekweergave met expliciet zichtbaar asminimum.

De 4.800 bronopgaven krijgen een onafhankelijk antwoordorakel. De
integratietest speelt per ID een reeks door en controleert hervatten en
eenmalige Rekenhuis-munten. De geschiedenis van 2.23.0 wordt getoetst aan
main `5364c65e07a26f397545e60acc9806598485fe22`. De Chromium-rooktest behandelt
één opgave per doel bij 390 en 1280 pixels, inclusief tabelalternatief.

Volgende ronde gebruikt de algebra- en netwerkbronnen van [#1017](https://github.com/jtreinders/Oefenlab/pull/1017)
en [#1018](https://github.com/jtreinders/Oefenlab/pull/1018).
