# A4e — ontbrekende dagobjecten niet stilzwijgend invullen

Aanvullende invoeraudit: `waterTraject({oppervlak:0,bodem:0,grondwater:0,sneeuw:100},
[undefined])` en dezelfde aanroep met `new Array(1)` leverden vóór deze correctie
zonder fout een dag op met **+20 °C en 60 mm smelt**. De standaardargumenten van
`waterDag` vulden een ontbrekend dagobject in. De balans sloot wel, maar de
expliciete tijdreeks bevatte geen gekozen warme dag. Dit is een invoercontractfout,
geen nieuwe massafout of regionale parameterkalibratie.

`waterTraject` vereist nu voor iedere dag een expliciet object. Ontbrekende/sparse
items, `undefined`, `null` en andere niet-objecten worden geweigerd. De bestaande
validatie van veldnamen, grenzen en eindigheid blijft leidend. Een bewust gekozen
leeg object `{}` mag de gedocumenteerde defaults gebruiken; `waterDag` en
`waterReeks` behouden hun bestaande standaardargumenten.

De nieuwe regressie test ontbrekende, sparse en gemengde koude/ontbrekende dagen,
geen mutatie van de beginvoorraad, een geldige koude dag zonder smelt en behoud van
het expliciete defaultobject. De eigenschappen, regionale dagbalans en dooiproeven
slagen. De volledige onafgeronde resultaten van alle acht standaardprofielen
hebben vóór/na exact dezelfde SHA-256; er zijn dus geen gewijzigde geldige
standaarduitkomsten. De browser gebruikt volledig geconstrueerde dagobjecten.
Bouw, algemene controle en bron/site-pariteit zijn afzonderlijk gecontroleerd.
