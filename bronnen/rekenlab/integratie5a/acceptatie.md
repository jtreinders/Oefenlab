# Rekenlab 5A — Ruimtelijke meetkunde

Generator 2.23.0 voegt acht vaardigheden toe. De kandidaat telt 147 actieve
runtimevaardigheden en 140 van 162 afgeronde ontwerpdoelen.

- [Bron-PR #1012](https://github.com/jtreinders/Oefenlab/pull/1012) levert rk.m.034,
  .035, .036 en .042. De leerling spiegelt en verplaatst punten, beoordeelt
  gelijkvormigheid en plaatst een punt op basis van maatvoorwaarden.
- [Bron-PR #1013](https://github.com/jtreinders/Oefenlab/pull/1013) levert rk.m.037,
  .038, .040 en .041. Leerlingen oefenen rechthoekige driehoeken, sinus,
  cosinus en tangens, inhoud met gegeven formules en decimale en binaire
  opslagmaten.

Het coördinatenrooster neemt muis en toetsenbord aan. De legenda noemt de
voorkennisroute voor Pythagoras en goniometrie als vmbo-kb/gt. Goniometrie
gebruikt graden, benoemt de zijde ten opzichte van hoek A en rondt aan het
einde af. De stelling van Pythagoras wordt gebruikt bij een gegeven rechte
hoek of als omgekeerde controle. De figuur gebruikt een gelijke schaal voor
beide coördinaten en toont de driehoekszijden in de juiste verhouding.

De 2.22.0-regressie legt van alle vorige varianten drie tiers naast het
ijkpunt van main op `843f5ad3463cceeb930f5641c53554fec9b4c8b2`.
De browserrooktest controleert 390 en 1280 px en plaatst punten ook met de
muis. De bronmodeltests controleren samen 2.850 opgaven. Per nieuw ID loopt
de integratietest een volledige reeks met hervatten en een enkelvoudige
muntuitkering door. Vervolg ligt bij [#888](https://github.com/jtreinders/Oefenlab/issues/888)
en de [reproduceerbare matrix](../inventarisatie/LEESMIJ.md).
