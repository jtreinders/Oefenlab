# A4d — bodemonderzoek en tijdgrafieken

De bestaande eenvoudige bodem-/grondwaterhuishouding blijft behouden. Een nieuwe
variabele verandert uitsluitend de beginvoorraad bodemwater (0–150 mm). Bij deze
proef zijn de twee beginvoorraden dus bewust verschillend; de voorraadtabel toont
voor beide kolommen begin → einde. Bij andere variabelen blijven de beginvoorraden
identiek. De ijskap krijgt geen bodembediening. Reset, seizoenswissel, vergelijking
en opslag gebruiken dezelfde gevalideerde standaardwaarden.

Infiltratie = minimum van vloeibaar aanbod, dagdoorlatendheid en vrije bodemruimte.
Planten gebruiken bodemwater. Percolatie voedt grondwater; dit voert vertraagd af.
Een droge bodem met lage doorlatendheid kan afstroming geven: opslagruimte is
geen garantie dat water binnen één dag kan infiltreren. De dagkern modelleert
geen buiduur, bodemkorst, capillaire opstijging of ondergrondse reistijdverdeling.
De parameterwaarden en de procesvolgorde blijven expliciete onderwijskeuzes.

Zeven grafiekkeuzes tonen uitsluitend dagkernuitkomsten: neerslag met werkelijke
ET, bodemwater, totale afvoer, oppervlakkige afstroming, grondwatervoorraad,
sneeuwvoorraad en smeltwater. Basis/Nieuw en twee regio's gebruiken dezelfde as
vanaf nul. Voorraad begint bij dag 0; fluxen zijn daghoeveelheden op dag 1–30.
Verbindingslijnen voegen geen berekeningen binnen de dag toe. Iedere grafiek
heeft een tekstnaam, eenheid, legenda, lijnpatronen en uitklapbare gegevenstabel.
Regiovergelijkingen blijven verschillen in beginvoorraad/aannames benoemen.

Een gedeelde LRU-cache van maximaal zestien onveranderlijke onderzoeksparen
voorkomt nieuwe dagberekeningen bij dagkiezer, pauze en procesfilters. De grafiek
behoudt zijn DOM bij gelijkblijvende gegevens. De cache bewaart geen leerlingtekst;
alleen modeluitkomsten. Referentiegelijkheid/evictie en onveranderlijkheid worden
getest. Landschapslagen veranderen niet door het bodemonderzoek.

Controles: dagkern/onderzoek/vergelijking plus grafiekcontracten; de browsermatrix
controleert zeven grafieken bij vijf regio's op 390/768/1280, tabelwaarden,
beginbodem/reset/herladen/toetsenbord, regiografieken en horizontale overflow.
Screenshots en definitieve testresultaten staan in het A4d-eindrapport.
