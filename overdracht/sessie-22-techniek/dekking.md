# Dekkingsaudit techniek · sessie 22

Werkplan [#1290](https://github.com/jtreinders/Oefenlab/issues/1290) en clusterlijst [#790](https://github.com/jtreinders/Oefenlab/issues/790). Nulmeting op `2ea4ffc5956beaa081d63c22608672f9e539db97`. De 161 oorspronkelijke IDs komen uit het [hoofdregister](../ideeenregister-techniek.md). De 115 aanvullingen staan in het [mbo/hbo-register](../ideeenregister-techniek-curriculum-mbo-hbo.md). De registers bevatten samen 276 unieke opeenvolgende IDs. Het aanvullende [nieuwe-labsregister](../ideeenregister-nieuwe-labs.md) gebruikt een eigen I-reeks.

Volledig gerealiseerd betekent dat op main een werkende leerlingroute de kern van het idee dekt binnen een passend onderwijsmodel. Gedeeltelijk betekent dat er een concreet deelmodel is en een inhoudelijke stap ontbreekt. In ontwikkeling is de status voor een substantiële uitvoering op een open PR of in sessie 22. Een cataloguslabel bepaalt de telling niet. Niet gestart betekent dat de gelezen code en overdracht geen implementatie van de kern hebben opgeleverd. Vervallen vereist een expliciet inhoudelijk besluit. De sluiting van de losse clusterissues in #790 verplaatste de lijst en liet de IDs bestaan.

De link per rij verwijst naar de gelezen ingang, het model of de actieve PR. Voor ontbrekende onderwerpen is in de verwante modellen, relevante overdracht en op onderscheidende vaktermen gezocht. [#1343](https://github.com/jtreinders/Oefenlab/pull/1343) is tijdens sessie 22 gemerged en registreert bestaande uitvoering. [#1342](https://github.com/jtreinders/Oefenlab/pull/1342) is inmiddels gemerged. De nulmeting telt de gelezen meetproeven daarom mee op main. De kolom Na geeft de stand inclusief de uitwerking in sessie 22. De inventarisatie is een code- en inhoudsaudit. Browserproeven voor sessie 22 beperken zich tot de aangeraakte labs.

| Inhoudelijke status | Oorspronkelijk (161) | Toegevoegd (115) | Samen (276) |
|---|---:|---:|---:|
| Volledig gerealiseerd | 122 → 122 | 31 → 31 | 153 → 153 |
| Gedeeltelijk gerealiseerd | 16 → 12 | 42 → 40 | 58 → 52 |
| In ontwikkeling | 0 → 11 | 0 → 5 | 0 → 16 |
| Niet gestart | 23 → 16 | 42 → 39 | 65 → 55 |
| Vervallen | 0 → 0 | 0 → 0 | 0 → 0 |


## Actualisatie sessie 27

De historische telling en de 276 auditrijen blijven de nul- en eindmeting van sessie 22. Dit is de actuele inhoudelijke aanvulling voor de twee gevraagde ID-bereiken. De status in de laatste kolom geldt voor de scope van sessie 27. De [overdracht](../sessie-27-techniek/README.md) registreert per nieuwe of gewijzigde proef onderwijsniveau, componenten, verbindingen, rekenmodel, bronnen, tests, beeld en beperkingen. De vervolguitwerkingen staan in [#2181](https://github.com/jtreinders/Oefenlab/issues/2181) en de aanvullende praktijkbeelden in [#2182](https://github.com/jtreinders/Oefenlab/issues/2182).

| ID | Leerlingroute en actuele dekking | Stand sessie 27 |
|---|---|---|
| T-092 | [Practicum](../../site/natuurkunde/schakelingenlab/practicum.html) modelleert relaiscontacten en zelfhoudschakeling. Bewegende contactor met kern, anker, veer en aparte vermogenskring ontbreekt. | Gedeeltelijk |
| T-093 | [Elektromotoren](../../site/techniek/elektromotorlab/) toont ster, driehoek en spanningsrelaties. De omschakelvolgorde met contactors, klemmen en aanlooptransiënt ontbreekt. | Gedeeltelijk |
| T-094 | [Frequentieregelaar](../../site/techniek/vermogenselektronicalab/#frequentieregelaar/vrij) heeft omvormer, modulatie, detailonderdelen en motorkoppelindicatie. Een gekoppeld slipmodel en verdere aandrijfvalidatie ontbreken. | Gedeeltelijk voor de verdieping |
| T-095 | [Gelijkrichting](../../site/techniek/vermogenselektronicalab/#brug/vrij) heeft enkelzijdige en bruggelijkrichting met rimpel en afvlakcondensator. Aparte dubbelzijdige topologie met middenaftakking en driefasengelijkrichting ontbreken. | Gedeeltelijk voor de verdieping |
| T-096 | [H-brug](../../site/techniek/vermogenselektronicalab/#h-brug/vrij) toont schakelaars, vooruit/achteruit, remmen en vrijloop bij inductieve last. Controle van alle gevraagde afzonderlijke detailtoestanden volgt bij uitbreiding. | Bestaande leerlingroute |
| T-097 | [PWM](../../site/techniek/vermogenselektronicalab/#pwm/vrij) heeft dutycycle, schakelfrequentie, motorlast en stroomrimpel. | Bestaande leerlingroute |
| T-098 | [Schakelende voeding](../../site/techniek/vermogenselektronicalab/#converters/vrij) heeft buck en boost. Buck-boostvarianten, energie- en rendementsvergelijking over de volledige topologiereeks blijven open. | Gedeeltelijk voor de verdieping |
| T-099 | [Positiemeting](../../site/techniek/industriele-meettechniek/#positie/vrij) heeft inductieve en capacitieve detectie en schakeldrempels. [Analyse](../../site/techniek/industriele-meettechniek/#analyse/vrij) bevat optische afstand. Meer geïntegreerde doorsneden en materiaalproeven zijn open. | Gedeeltelijk voor de verdieping |
| T-100 | [PLC-lab](../../site/techniek/plclab/) heeft scan, laddercontacten, timers en uitgangen. Geen duplicaat van deze bestaande kern. | Bestaande leerlingroute |
| T-101 | [Regeltechniek](../../site/techniek/regeltechnieklab/#pid/vrij) heeft P/I/D, begrenzing en afzonderlijke bijdragen. | Bestaande leerlingroute |
| T-102 | [Encoders](../../site/techniek/industriele-meettechniek/#encoders/vrij) heeft incrementele pulsen, telrichting, index en absolute graycode. De gevraagde magnetische uitvoering vraagt verdere verdieping. | Gedeeltelijk voor de verdieping |
| T-103 | [Oscilloscoop](../../site/techniek/industriele-meettechniek/#scope/vrij) heeft twee kanalen, schaal, tijdbasis, trigger en fasevergelijking. Uitwisseling van meetpunten met andere labs blijft open. | Gedeeltelijk voor de verdieping |
| T-104 | [Aardlekschakelaar](../../site/techniek/gebouwinstallatielab/beveiligingen.html#aardlek/vrij) toont verschilstroom, somstroomkern, detectiewikkeling, gekoppelde contacten en normaal, lek- en afgesproken drempelgedrag. | Gerealiseerd binnen onderwijsmodel |
| T-105 | [Overstroom](../../site/techniek/gebouwinstallatielab/beveiligingen.html#overstroom/vrij) vergelijkt een smeltzekering en een thermisch-magnetische automaat met doorsneden en uitschakelfasen. | Gerealiseerd binnen onderwijsmodel |
| T-106 | [Storingsdiagnose](../../site/techniek/storingsdiagnoselab/#elektrisch/vrij) laat onderbreking, sluiting en voeding testen. De sensorroute behandelt sensorfouten. Specifieke elektronische casussen voor diode, transistor en condensator blijven open. | Gedeeltelijk voor de verdieping |
| T-188 | [Schakelingen bouwen](../../site/natuurkunde/schakelingenlab/schakelingenlab.html) berekent knoopspanningen en takstromen, heeft spannings- en stroombronnen en meters. Kirchhoff toont stempelbijdragen, een instelbare referentieknoop en één gedetecteerde KVL-lus. Vrij kiezen uit meerdere mazen en maasstromen blijft open. | Uitgebreid, gedeeltelijk |
| T-189 | [Thévenin en Norton](../../site/natuurkunde/schakelingenlab/thevenin.html) vergelijkt twee oorspronkelijke brontakken met beide equivalenten, open en kort, belasting en één U-I-lijn. | Gerealiseerd binnen onderwijsmodel |
| T-190 | [Vermogenselektronica](../../site/techniek/vermogenselektronicalab/#converters/vrij) en Schakelingenlab bevatten componenttransiënten. Een samenhangende RC/RL-proef met veld, energie en tijdconstante ontbreekt. | Gedeeltelijk |
| T-191 | Regeltechniek behandelt mechanische resonantie. Serie- en parallel-RLC, elektrische energie-uitwisseling en Q ontbreken. | Open |
| T-192 | [Faseverschil](../../site/natuurkunde/elektriciteitsnetlab/#faseverschil/vrij) heeft synchroon U(t), I(t), p(t), fasor en leesbare energierichting voor R, L en C. | Gerealiseerd binnen onderwijsmodel |
| T-193 | [Arbeidsfactorcorrectie](../../site/natuurkunde/elektriciteitsnetlab/#arbeidsfactor/vrij) heeft P, Q, S, arbeidsfactor, netstroom, vermogensdriehoek en instelbare parallelbank. De proef gebruikt één fase en een vaste voorbeeldlast. | Gerealiseerd binnen onderwijsmodel |
| T-194 | De opamp met terugkoppeling, rails, comparator en actieve filterproeven ontbreekt. | Open |
| T-195 | [Transistor](../../site/techniek/vermogenselektronicalab/#schakelaar/vrij) ondersteunt de schakelproef. Doorsnede met dragers, alle drie gebieden en versterking als eigen werking blijven open voor deze verdieping. | Gedeeltelijk |
| T-196 | [MOSFET](../../site/techniek/vermogenselektronicalab/#schakelaar/vrij) heeft een vermogensschakelmodel. Gate-charge en gedetailleerd capaciteits- en verliesmodel ontbreken. | Gedeeltelijk |
| T-197 | [Diode](../../site/techniek/vermogenselektronicalab/#diode/vrij) en Schakelingenlab modelleren diodes in een kring. Gekoppelde temperatuurproef met realistische I-V, ruimtelading en depletielaag ontbreekt. | Gedeeltelijk |
| T-198 | Een eigen EMC-installatieproef voor capacitieve, inductieve en geleide koppeling met maatregelen ontbreekt. | Open |
| T-199 | [Harmonischen](../../site/natuurkunde/elektriciteitsnetlab/#harmonischen/vrij) telt instelbare harmonischen op en toont spectrum, RMS, THD en een voorbeeld van pulsstroom. | Gerealiseerd binnen onderwijsmodel |
| T-200 | [Isolatiefout](../../site/techniek/gebouwinstallatielab/beveiligingen.html#isolatie/vrij) laat kast, aparte PE, open of gesloten retourpad en reactie van automaat of aardlek onderzoeken. | Gerealiseerd binnen onderwijsmodel |
| T-201 | [Selectiviteit](../../site/techniek/gebouwinstallatielab/beveiligingen.html#selectiviteit/vrij) vergelijkt hoofd- en groepsbeveiligingen bij twee foutlocaties via gekoppelde, gedocumenteerde voorbeeldcurven. | Gerealiseerd binnen onderwijsmodel |

Aanvullende onderwerpen zonder directe nieuwe T-ID: de [transformator](../../site/natuurkunde/elektriciteitsnetlab/#transformator/vrij) heeft reeds gescheiden spoelen, flux, verhouding en belasting. [Driefasen](../../site/natuurkunde/elektriciteitsnetlab/#driefasen/vrij) heeft tijdgrafieken en ster/driehoek bij gelijke belasting. Daar blijven asymmetrie, nulleiderstroom en koppeling met draaiveld open. LED-emissie, algemene filters, driefasengelijkrichting, buck-boost, uitwerking van omvormeruitgangen en schakeling plus warmtebalans staan in [#2181](https://github.com/jtreinders/Oefenlab/issues/2181).

## Actualisatie sessie 26

De 276 oorspronkelijke auditrijen bewaren de nul- en eindmeting van sessie 22. Lees voor de genoemde ID’s hieronder de nieuwere inhoudelijke stand en voor eerdere aanvullingen de actualisatie van sessie 25. De [overdracht](../sessie-26-techniek/README.md) geeft onderwijsniveaus, bronnen, modelkeuzes, componentanimaties, browserproeven en open beeldopdrachten per route.

| ID | Status sessie 26 | Leerlingroute en afbakening |
|---|---|---|
| T-009, T-082 | Volledig gerealiseerd binnen onderwijsmodel | [Brayton in Turbinelab](../../site/techniek/turbinelab/#gasturbine/vrij) heeft compressor en turbine op één as, verbrandingskamer, ideale en werkelijke berekening en T-s-diagram. Bestaande dekking. |
| T-072, T-073 | Volledig in het oudere register, gedeeltelijk voor de verdieping van sessie 26 | [Warmtepomp en koelkast](../../site/techniek/warmtepomplab/) heeft R290-drukmodel en COP. Extra componentdoorsneden in [#2073](https://github.com/jtreinders/Oefenlab/pull/2073); volledig p-h-model staat open. |
| T-074 | Volledig gerealiseerd binnen onderwijsmodel | [Airconditioning](../../site/techniek/installatietechnieklab/#airco/vrij), aangevuld met [lucht koelen tot onder het dauwpunt](../../site/techniek/gebouwinstallatielab/lucht-en-warmte.html#psychrometrie/vrij). |
| T-076 | Volledig voor de oorspronkelijke kern, gedeeltelijk voor de gevraagde wisselaarfamilie | [Warmtewisselaars](../../site/techniek/installatietechnieklab/#wisselaar/vrij) met LMTD en ε-NTU, gescheiden buurkanalen bij platen, meelopende temperatuurprofielen. Mantel-buis en kruisstroom blijven open. |
| T-083 | Gedeeltelijk gerealiseerd | [Rankine](../../site/techniek/turbinelab/#centrales/vrij) met referentietoestanden en T-s; [fasewisselaar](../../site/techniek/turbinelab/#fasewisselaar/vrij) met vijf drukken en kwaliteit. Die losse wisselaar bepaalt nog geen doorlopend Rankine-werkpunt. |
| T-174 | Volledig gerealiseerd binnen onderwijsmodel | [Bernoulli](../../site/techniek/pompenlab/#bernoulli/vrij) met A·v, drie energietermen, statische en totale drukmetingen, pitot en venturi. [Reservoir en sifon](../../site/techniek/pompenlab/#reservoir-en-hevel/vrij) met open wateroppervlak en kruindruk. |
| T-175 | Volledig gerealiseerd binnen onderwijsmodel | [Buisstromingsregimes](../../site/techniek/pompenlab/#reynolds/vrij): profiel, schematische wervels en wandlaag. |
| T-176 | Volledig gerealiseerd binnen onderwijsmodel | [Reynolds](../../site/techniek/pompenlab/#reynolds/vrij) met temperatuurafhankelijke water- en luchtopties en eigen stofwaarden. |
| T-177 | Gedeeltelijk gerealiseerd | [Leidingnet](../../site/techniek/pompenlab/#leidingnet/vrij) in serie en parallel met twee reservoirs, pomp, afsluiter, terugslagklep en sluitende balansen. Vrijere netmontage staat in [#2142](https://github.com/jtreinders/Oefenlab/issues/2142). |
| T-178 | Volledig gerealiseerd binnen onderwijsmodel | [Pompkarakteristieken](../../site/techniek/pompenlab/#pompkarakteristieken/vrij) met rendement, asvermogen en bewegende pompdoorsnede bij het werkpunt. |
| T-179 | Volledig gerealiseerd binnen onderwijsmodel | [Waterslag](../../site/techniek/pompenlab/#waterslag/vrij) met bewegende schuif, drukfront, reflecties, 4 meetpunten en gedocumenteerde lineaire golfbenadering. |
| T-180 | Volledig gerealiseerd binnen onderwijsmodel | [Cavitatie](../../site/techniek/pompenlab/#cavitatie/vrij): dampdruk, beschikbare zuighoogte, geschatte NPSH-drempel en dampbellen gekoppeld aan het gedegradeerde werkpunt. |
| T-181 | Volledig gerealiseerd binnen onderwijsmodel | [Ventilatorkromme](../../site/techniek/gebouwinstallatielab/lucht-en-warmte.html#ventilatorkromme/vrij) met rotorfront, kanaal, filter, weerstand en bedienbare klep, inclusief nuldebiet bij dichtstand. |
| T-182 | Volledig gerealiseerd voor bestaande lagen | [Gebouwisolatie](../../site/techniek/gebouwinstallatielab/#isolatie/vrij) berekent laagweerstand, U-waarde en profiel. Vrije laagvolgorde staat in [#2142](https://github.com/jtreinders/Oefenlab/issues/2142). |
| T-183 | Volledig gerealiseerd binnen onderwijsmodel | [Convectie](../../site/techniek/gebouwinstallatielab/lucht-en-warmte.html#convectie/vrij) met natuurlijke pluim of geforceerde lucht, richting van warmtestroom en instelbaar oppervlak en ΔT. |
| T-184 | Volledig gerealiseerd binnen onderwijsmodel | [Warmtestraling](../../site/techniek/gebouwinstallatielab/lucht-en-warmte.html#warmtestraling/vrij) vergelijkt twee oppervlakken, zichtbare kleur, emissiviteit, uitgezonden en geabsorbeerd vermogen en netto stralingsuitwisseling. |
| T-185 | Volledig gerealiseerd binnen onderwijsmodel | [Psychrometrisch diagram](../../site/techniek/gebouwinstallatielab/lucht-en-warmte.html#psychrometrie/vrij) met procesroutes en natte-luchtbalans. |
| T-186 | Gedeeltelijk gerealiseerd | [Praktijkproeven](../../site/techniek/gebouwinstallatielab/lucht-en-warmte.html#condensatie/vrij) koppelen vijf voorbeelden aan de dauwgrens. [Koudebrug](../../site/techniek/gebouwinstallatielab/#koudebruggen/vrij) levert een apart temperatuurveld. Een gekoppelde tijdafhankelijke berekening van vochttransport en condensafvoer ontbreekt. |
| T-187 | Volledig gerealiseerd binnen onderwijsmodel | [Exergie](../../site/techniek/gebouwinstallatielab/lucht-en-warmte.html#exergie/vrij) toont afzonderlijke Sankeydiagrammen, entropieproductie en vernietiging bij drie warmtesystemen. |

Andere routes uit de sessie zonder eigen T-ID staan bij de aansluitende onderwerpen in de overdracht: continuïteit, leidingdrukverlies, thermodynamische gasprocessen, eerste hoofdwet, Carnot en warmteoverdracht met een faseovergang. Deze verhogen het referentieaantal van 276 ideeën niet.

## Actualisatie sessie 25

De tabel hierboven en de kolommen **Main** en **Na** in de oorspronkelijke 276 rijen bewaren de nul- en eindmeting van sessie 22. Hieronder staat de actuele inhoudelijke status voor de in sessie 25 geraakte ideeën. De overige rijen zijn overgenomen uit de voorafgaande audit. Technische bronnen, componentanimaties, geometrische controles, modelgrenzen, beeldhiaten en testresultaten staan per route in de [overdracht](../sessie-25-techniek/README.md).

| ID | Status sessie 25 | Leerlingroute en aanvulling |
|---|---|---|
| T-041 | Volledig gerealiseerd | [Laserlassen](../../site/techniek/laslab/verdieping.html#laser/vrij) · Focus, warmtegeleiding/dieplassen, bad, stolling en warmtezone bij instelbare bron, voeding en dikte. |
| T-042 | Volledig gerealiseerd | [Autogeen](../../site/techniek/laslab/verdieping.html#autogeen/vrij) · Gescheiden gasroutes tot de mengkamer, vlamzones en naadvorming. |
| T-043 | Volledig gerealiseerd | [Onderpoeder](../../site/techniek/laslab/verdieping.html#onderpoeder/vrij) · Draadaanvoer, poederdek, open boogdoorsnede en slak op de gestolde naad. |
| T-044 | Volledig gerealiseerd | [Wrijvingsroer](../../site/techniek/laslab/verdieping.html#wrijvingsroer/vrij) · Roterende schouder en pen met plastische materiaalverplaatsing en warmtezone. |
| T-045 | Volledig gerealiseerd | [Verbindingen](../../site/techniek/fabricagelab/#verbinden/vrij) · Zachtsolderen en hardsolderen met bevochtiging, capillaire vulling en stolling. |
| T-046 | Volledig gerealiseerd | [Snijbranden](../../site/techniek/fabricagelab/#snijbranden/vrij) · Voorverwarming, afzonderlijke zuurstofroute, oxidatie en afvoer. |
| T-047 | Volledig gerealiseerd | [Plasmasnijden](../../site/techniek/fabricagelab/#plasma/vrij) · Elektrode, aangesloten gaskanaal, vernauwd mondstuk, plasmaboog en smeltafvoer. |
| T-048 | Gedeeltelijk gerealiseerd | [Lasnaadfouten en inspectie](../../site/techniek/laslab/verdieping.html#lasnaadfouten/vrij) · Zeven foutdoorsneden en zes proeven inclusief visuele inspectie, penetrant, magnetisch, ultrasoon en radiografie. Extra macrofoto’s en geverifieerde oefenbeelden staan open in [#2123](https://github.com/jtreinders/Oefenlab/issues/2123). |
| T-057 | Volledig gerealiseerd binnen onderwijsmodel | [Warmtebehandeling](../../site/techniek/fabricagelab/#warmtebehandeling/vrij) · Vijf behandelingstrajecten, schematische microstructuur, kwalitatieve eigenschappen, Fe–C en kwalitatief TTT-schema. |
| T-224 | Gedeeltelijk gerealiseerd | [Vervorming bij lasnaadfouten](../../site/techniek/laslab/verdieping.html#lasnaadfouten/vrij) · Ongelijke krimp en zichtbare hoekvervorming. Geen kwantitatief model van restspanningen. |

De gerealiseerde aanvullingen geven bij overname van de sessie-22-eindmeting een inhoudelijke stand van 161 volledig, 53 gedeeltelijk, 15 in ontwikkeling en 47 niet gestart. De telling omvat geen nieuwe ID’s voor de onderstaande onderwerpen.

### Onderwerpen zonder T-ID

| Onderwerp | Inhoudelijke dekking en locatie |
|---|---|
| Lasersnijden | [Laser en waterstraal](../../site/techniek/fabricagelab/#straalsnijden/vrij) · Werkingsprincipe compleet in onderwijsmodel. Focuslens, hulpgas, snijfront en afvoer. Vergelijking met plasma, oxidatie en knippen in Uitleg. |
| Waterstraalsnijden | [Laser en waterstraal](../../site/techniek/fabricagelab/#straalsnijden/vrij) · Werkingsprincipe compleet in onderwijsmodel. Aparte plunjerpomp en mengmondstuk, erosie, opvangbak en modelafname. |
| Klinken | [Verbindingen](../../site/techniek/fabricagelab/#verbinden/vrij) · Vorming van massieve sluitkop en blindklinkhuls in bewegende doorsnede. |
| Lijmverbindingen | [Verbindingen](../../site/techniek/fabricagelab/#verbinden/vrij) · Laagvorming, uitharding, trek, afschuif en pel, twee breukvlakken. |
| Schroef- en boutverbindingen | [Verbindingen](../../site/techniek/fabricagelab/#verbinden/vrij) · Draadflanken, axiale nadering, voorspanning, klemming en een verbinding met de bestaande rek- en spanningsproef. |


### Motoren en aandrijving

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-001 | Tweetakt-benzinemotor | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/motorenlab/kern.js) · Zuiger stuurt poorten en carterspoeling. Drukcyclus en storingen. |
| T-002 | Viertakt-benzinemotor | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/motorenlab/kern.js) · Viertaktdruk, ontsteking, klepvensters en pV. Sessie 22 voegt een aparte viercilinderproef toe, inclusief #678. |
| T-003 | Viertakt-dieselmotor | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/motorenlab/kern.js) · Zelfontbranding, inspuiting en compressieverhouding. |
| T-004 | Wankelmotor | Niet gestart | Niet gestart | [kern.js](../../site/techniek/motorenlab/kern.js) · De keuzelijst bevat cilinderdrukmotoren. De rotor en epitrochoïde ontbreken. |
| T-005 | Stirlingmotor | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/stoomlab/kern.js) · Stirlingmodel met volume, druk, arbeid en verwarming/koeling. |
| T-006 | Stoommachine met schuif | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/stoomlab/kern.js) · Dubbelwerkende cilinder, schuifvoorloop en instelbare vulling. |
| T-007 | Compound-stoommachine | Niet gestart | Niet gestart | [kern.js](../../site/techniek/stoomlab/kern.js) · Enkele cilinder met zuigerwerking aan twee kanten. Geen geschakelde hogedruk- en lagedrukcilinder. |
| T-008 | Stoomturbine | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/turbinelab/model.js) · Stoomexpansie met vaste rendementsaannames, vermogensbalans en doorsnede. |
| T-009 | Gasturbine | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/turbinelab/model.js) · Braytonmodel met compressie, verbranding en expansie. |
| T-010 | Straalmotor | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/turbinelab/model.js) · Stuwkracht uit straal en inlaatlucht, met gemodelleerde turbinesecties. |
| T-011 | Turbopropmotor | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/turbinelab/model.js) · Vermogensverdeling tussen propeller en uitlaat, ook in Luchtvaarttechnieklab. |
| T-012 | Raketmotor | Niet gestart | Niet gestart | [model.js](../../site/techniek/turbinelab/model.js) · De voortstuwingsproeven nemen omgevingslucht in. Geen raketmodel. |
| T-013 | Elektromotor DC | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/elektromotorlab/model.js) · DC-model met tegen-EMK, stroom en mechanische last. |
| T-014 | Borstelloze DC-motor | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/elektromotorlab/model.js) · Elektronische commutatie van de borstelloze motor en faseschema. |
| T-015 | Asynchrone draaistroommotor | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/elektromotorlab/model.js) · Asynchrone motor met slip, last en wisselen van fasen. |
| T-016 | Stappenmotor | Niet gestart | In ontwikkeling | [mechanismenlab](../../site/techniek/mechanismenlab/#actuator/vrij) · Spindel, stappencommando en gemiste stappen bij tegenkracht. Vergelijk met een servo. |
| T-017 | Hybride aandrijflijn | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/elektrische-voertuigenlab/model.mjs) · Serie-, parallel- en plug-inroutes met een dynamische vermogensverdeling (#1305). |
| T-018 | Regeneratief remmen | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/elektrische-voertuigenlab/model.mjs) · Regenbegrenzing door voertuig, lading en temperatuur. Wrijvingsrem vult aan (#1305). |

### Overbrengingen en mechanica

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-019 | Tandwielpaar | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/transmissielab/kern.js) · Verhouding, tussenwiel, omwentelingsrichting, koppel en vermogen (#877). |
| T-020 | Planetaire tandwielkast | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [proeven.mjs](../../site/techniek/fietstechnieklab/proeven.mjs) · Een naafversnelling met vaste standen. Geen algemene planetaire kast met verwisselbare blokkering (#1307). |
| T-021 | Handgeschakelde versnellingsbak | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/transmissielab/kern.js) · Vijf versnellingen plus achteruit, snelheids- en trekkrachtberekening (#877, #926). |
| T-022 | Automatische transmissie | Niet gestart | Niet gestart | [kern.js](../../site/techniek/transmissielab/kern.js) · De bediende bak heeft handmatig gekozen verhoudingen. Geen schakellogica of automatische koppeling. |
| T-023 | Differentieel | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/transmissielab/kern.js) · Binnen- en buitenwieltoerental uit bochtstraal, spoor en snelheid, met kroonwielanimatie. |
| T-024 | Koppeling | Niet gestart | In ontwikkeling | [mechanismenlab](../../site/techniek/mechanismenlab/#koppeling/vrij) · Wrijvingskoppel, slipfase, synchronisatie en olie op de voering. |
| T-025 | CVT-transmissie | Niet gestart | Niet gestart | [kern.js](../../site/techniek/transmissielab/kern.js) · Vaste tandwielverhoudingen. Geen continu veranderende poeliediameters. |
| T-026 | Kettingen en riemen | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [proeven.mjs](../../site/techniek/fietstechnieklab/proeven.mjs) · Ketting en tandwielen met geometrische overbrenging. Geen gelijkwaardige riemproef (#1307). |
| T-027 | Nokkenas en klepbediening | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/motorenlab/kern.js) · Nokkenas draait half zo snel. Kleplift en klepoverlap volgen de krukhoek. |
| T-028 | Kruk-drijfstangmechanisme | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/motorenlab/kern.js) · Geometrische zuigerverplaatsing met eindige drijfstang, samen met doorlopende animatie. |
| T-029 | Vierstangenmechanisme | Niet gestart | In ontwikkeling | [mechanismenlab](../../site/techniek/mechanismenlab/#vierstang/vrij) · Vier geprojecteerde schakels, lengtes, schommelhoek en vastlopende geometrie. |
| T-030 | Cardankoppeling | Niet gestart | In ontwikkeling | [mechanismenlab](../../site/techniek/mechanismenlab/#cardan/vrij) · Vergelijk ingaande en uitgaande as, knikhoek en snelheidsvariatie. |
| T-031 | Lagers en smering | Gedeeltelijk gerealiseerd | In ontwikkeling | [mechanismenlab](../../site/techniek/mechanismenlab/#lager/vrij) · Kooi en kogels, smeerfilm, belasting en periodieke buitenringfout. |
| T-032 | Vliegwiel | Niet gestart | In ontwikkeling | [mechanismenlab](../../site/techniek/mechanismenlab/#vliegwiel/vrij) · Energieopslag en toerentalschommeling bij regelmatig en haperend wisselkoppel. |
| T-033 | Remschijf en remklauw | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/autotechnieklab/model.mjs) · Bewegende remzuiger, blokken en schijf. Druk en remkoppel (#1298). |
| T-034 | Trommelrem | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/autotechnieklab/model.mjs) · Bewegende remschoenen en trommel. Wrijvingskracht en remkoppel (#1298). |
| T-035 | Vering en schokdemper | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/autotechnieklab/model.mjs) · Massa, veer, demper en wegprofiel in een numeriek veermodel (#1298). |
| T-036 | Trillingen en resonantie | Volledig gerealiseerd | Volledig gerealiseerd | [industriele-meettechniek](../../site/techniek/industriele-meettechniek/#trilling/vrij) · Stationaire respons rond resonantie bij instelbare demping en onbalans. Tijdsignaal en DFT (#1342). |

### Lassen en metaalbewerking

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-037 | MIG/MAG-lassen | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/laslab/kern.js) · Draadtoevoer, beschermgas en warmte-inbreng MIG/MAG. |
| T-038 | TIG-lassen | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/laslab/kern.js) · Wolfraamelektrode en toevoegmateriaal, warmte-inbreng en smeltbad. |
| T-039 | BMBE-elektrodelassen | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/laslab/kern.js) · Beklede elektrode, slak, boogenergie en doorsnede. |
| T-040 | Puntlassen | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/laslab/kern.js) · Puntlastang met I²Rt, tijd, plaatdikte en lasklont. |
| T-041 | Laserlassen | Niet gestart | Niet gestart | [kern.js](../../site/techniek/laslab/kern.js) · De vier methoden omvatten boog- en puntlassen. Lasersnijden uit sessie 22 verbindt geen platen. |
| T-042 | Autogeen lassen | Niet gestart | Niet gestart | [kern.js](../../site/techniek/laslab/kern.js) · Geen autogeen lasproces met smeltbad. |
| T-043 | Onderpoederlassen | Niet gestart | Niet gestart | [kern.js](../../site/techniek/laslab/kern.js) · Geen lasboog onder een poederdek. |
| T-044 | Wrijvingsroerlassen | Niet gestart | Niet gestart | [kern.js](../../site/techniek/laslab/kern.js) · Geen draaiend roergereedschap en plastische verbinding. |
| T-045 | Soldeerprocessen | Gedeeltelijk gerealiseerd | In ontwikkeling | [fabricagelab](../../site/techniek/fabricagelab/#verbinden/vrij) · Sessie 22 voegt zachtsoldeer, vullen van de spleet en afkoelen toe. Hardsolderen ontbreekt. |
| T-046 | Snijbranden | Niet gestart | Niet gestart | [kern.js](../../site/techniek/laslab/kern.js) · Geen oxidatiefront voor zuurstofsnijden. |
| T-047 | Plasmasnijden | Niet gestart | Niet gestart | [kern.js](../../site/techniek/laslab/kern.js) · Geen plasmaboog als snijmechanisme. |
| T-048 | Lasnaadfouten en inspectie | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [kern.js](../../site/techniek/laslab/kern.js) · Porositeit en doorsmelting via virtuele lasdoorsnede en oefencasus. Geen aparte inspectiemethoden. |
| T-049 | Draaibank | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/verspaningslab/model.js) · Langs-, vlak-, conisch draaien, groefsteken en tijd/diameter (#1270). |
| T-050 | Frezen | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/verspaningslab/model.js) · Freesbaan met actuele materiaalafname en kruistafel (#1270). |
| T-051 | CNC-verspaning | Volledig gerealiseerd | Volledig gerealiseerd | [cnc.js](../../site/techniek/verspaningslab/cnc.js) · Beperkte G-code naar een virtueel gereedschapspad en materiaalweergave (#1270). |
| T-052 | Boren en tappen | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/verspaningslab/model.js) · Boren, verzinken, ruimen en tappen met geometrie (#1270). |
| T-053 | Plaatbuigen | Volledig gerealiseerd | Volledig gerealiseerd | [modules.js](../../site/techniek/fabricagelab/modules.js) · Buigen en kanten, terugveren, radius, doorsnede en bovenaanzicht (#1270). |
| T-054 | Walsen | Volledig gerealiseerd | Volledig gerealiseerd | [modules.js](../../site/techniek/fabricagelab/modules.js) · Warme en koude walsing, rolopening en volumebehoud (#1270). |
| T-055 | Gieten | Volledig gerealiseerd | Volledig gerealiseerd | [modules.js](../../site/techniek/fabricagelab/modules.js) · Zand-, druk- en verlorenwasgieten, vulling en afkoeling (#1270). |
| T-056 | Smeden | Volledig gerealiseerd | Volledig gerealiseerd | [modules.js](../../site/techniek/fabricagelab/modules.js) · Smeden met open en gesloten matrijzen. Temperatuur en vervormingsweerstand (#1270). |
| T-057 | Warmtebehandeling staal | Niet gestart | Niet gestart | [modules.js](../../site/techniek/fabricagelab/modules.js) · Gieten toont afkoeling. Geen staalharding, ontlaten of bijbehorende faseomzetting. |

### Hydrauliek en pneumatiek

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-058 | Hydraulische pers | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [kern.js](../../site/techniek/hydraulieklab/kern.js) · Krik en hefplatform volgens Pascal, bewegende cilinder. Geen perscyclus met werkstuk of instelbare vervorming. |
| T-059 | Hydraulische graafarm | Niet gestart | Niet gestart | [kern.js](../../site/techniek/hydraulieklab/kern.js) · Hefplatform met één cilinder. Geen graafarm met meerdere gekoppelde cilinders. |
| T-060 | Hydraulische pomp | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/pompenlab/model.js) · Tandwielpomp als verdringer met druk, debiet en volumetrisch verlies. Geen meerdere hydrauliekpomptypen in een gezamenlijk kringmodel. |
| T-061 | Hydraulische motor | Niet gestart | Niet gestart | [kern.js](../../site/techniek/hydraulieklab/kern.js) · Pomp en cilinder staan in de kring. Geen roterende hydraulische motor. |
| T-062 | Drukbegrenzingsventiel | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/hydraulieklab/kern.js) · Op de ingestelde druk gaat debiet over het overdrukventiel en stopt de hefbeweging. |
| T-063 | Richtingsventiel | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/hydraulieklab/kern.js) · Schuifbeeld en poortverbindingen sturen de cilinder links/rechts of houden hem stil. |
| T-064 | Hydraulische rem | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/autotechnieklab/model.mjs) · Remdruk bepaalt remzuigerkracht en remkoppel. |
| T-065 | Hydraulische lift | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/hydraulieklab/kern.js) · Hefplatform beweegt op basis van debiet, cilinderdoorsnede en last. |
| T-066 | Pneumatische cilinder | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/pneumatieklab/model.js) · Cilinder, kamers, druk, tegendruk, kracht en slag. |
| T-067 | Pneumatische logica | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [schakeling.js](../../site/techniek/pneumatieklab/schakeling.js) · Eigen ventielverbindingen en eindstanden. Geen reeks logische luchtelementen. |
| T-068 | Compressor | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/pneumatieklab/model.js) · Compressorslag met in- en uitlaatkleppen en drukvat. |
| T-069 | Persluchtbehandeling | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/pneumatieklab/model.js) · Filter, drukregelaar en vochtindex. |
| T-070 | Vacuümgrijper | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/pneumatieklab/model.js) · Vacuümniveau, lek en houdkracht bij verschillende werkstukken. |
| T-071 | Lekdetectie | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/pneumatieklab/model.js) · Onderscheid drukval en lekdebiet in bedienbare diagnoseproef. |

### Energie en installaties

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-072 | Warmtepomp | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/warmtepomplab/kern.js) · Koelkring met compressor, condensor, expansieventiel en verdamper, plus COP. |
| T-073 | Koelkast | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/warmtepomplab/kern.js) · Koelkast met temperatuur, druk en warmtebalans. |
| T-074 | Airconditioning | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/installatietechnieklab/model.js) · Airco met temperatuur en ruimtelast, aanvullend op de koelkring (#1297). |
| T-075 | CV-ketel | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/installatietechnieklab/model.js) · Ketel met pendelen, retourtemperatuur en condensatie-effect (#1297). |
| T-076 | Warmtewisselaar | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/installatietechnieklab/model.js) · Tegen- en meestroom met temperatuur en energiebalans (#1297). |
| T-077 | Warmtenet | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/installatietechnieklab/model.js) · Warmtenet met afname, leidingverlies en retourtemperatuur (#1297). |
| T-078 | Zonneboiler | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/installatietechnieklab/model.js) · Collector, vattemperatuur, differentiaalregeling en tapbelasting (#1297). |
| T-079 | Zonnepaneel en omvormer | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/duurzame-energielab/model.mjs) · PV-groepen, schaduw, bypass, tracking en begrensde omvormer (#1301). |
| T-080 | Windturbine | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/duurzame-energielab/model.mjs) · Wind, rotordiameter, pitch en nominaal vermogen (#1301). |
| T-081 | Waterkrachtcentrale | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/turbinelab/model.js) · Valhoogte, debiet, turbinekeuze en mechanisch/elektrisch rendement. |
| T-082 | Gasturbinecentrale | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/turbinelab/model.js) · Gasturbine in centrale met generator, brandstof en verliesbalans. |
| T-083 | Stoomcyclus Rankine | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/turbinelab/model.js) · Rankine volgt vaste referentiepunten. De leerling kan de stoomtoestanden niet vrij samenstellen. |
| T-084 | WKK-installatie | Niet gestart | In ontwikkeling | [turbinelab](../../site/techniek/turbinelab/#wkk/vrij) · Gescheiden gas- en watercircuits. Warmtevraag, vervuiling, rookgastemperatuur en vermogensbalans. |
| T-085 | Waterstofelektrolyser | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/duurzame-energielab/model.mjs) · Stroom, rendement en waterstofproductie volgens Faraday (#1301). |
| T-086 | Brandstofcel | Volledig gerealiseerd | Volledig gerealiseerd | [pem-didactiek.mjs](../../site/scheikunde/elektrochemielab/pem-didactiek.mjs) · PEM-proeven met celreacties en transport van protonen en elektronen. Ketenrendement aanvullend in Duurzame-energielab. |
| T-087 | Accu en batterijmanagement | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/elektrische-voertuigenlab/model.mjs) · Cellen in serie/parallel, celonbalans, begrenzing en balanceren (#1305). |
| T-088 | Transformator | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/natuurkunde/elektriciteitsnetlab/model.mjs) · Wikkelverhouding, netspanning en transformatorverliezen (#1299). |
| T-089 | Driefasennet | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/natuurkunde/elektriciteitsnetlab/model.mjs) · Driefasenrotatie, lijn- en fasespanning, ster/driehoek (#1299). |
| T-090 | Laadpaal | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/natuurkunde/elektriciteitsnetlab/model.mjs) · Laadvermogen, stroomlimiet, aantal laders en benodigde laadtijd (#1299). |
| T-091 | Netbalancering | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/natuurkunde/elektriciteitsnetlab/model.mjs) · Dagprofiel met productie, opslag, import en onbalans (#1299). |

### Elektrotechniek en elektronica

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-092 | Relais en contactor | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [practicum-levels.js](../../site/natuurkunde/schakelingenlab/practicum-levels.js) · Relais met NO/NC en echte zelfhoudsimulatie. Geen afzonderlijk contactormodel met vermogenscontacten. |
| T-093 | Ster-driehoekschakeling | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/elektromotorlab/model.js) · Ster en driehoek, plaatspanning en uitleg over aanloop. Geen tijdafhankelijke omschakelsequentie. |
| T-094 | Frequentieregelaar | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/vermogenselektronicalab/model.js) · Driefasige omvormer, modulatie, frequentie en motorkoppelindicatie (#1302). |
| T-095 | Gelijkrichter | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/vermogenselektronicalab/model.js) · Enkelzijdig en brug, rimpel en afvlakcondensator (#1302). |
| T-096 | H-brug | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/vermogenselektronicalab/model.js) · Schakelaars van de H-brug, stroomrichting en motorlast (#1302). |
| T-097 | PWM-motorregeling | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/vermogenselektronicalab/model.js) · PWM-dutycycle met stroomrimpel, frequentie en inductieve motorlast (#1302). |
| T-098 | Schakelende voeding | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/vermogenselektronicalab/model.js) · Buck en boost met inschakelfractie en uitgangsspanning (#1302). |
| T-099 | Sensoren inductief capacitief optisch | Volledig gerealiseerd | Volledig gerealiseerd | [industriele-meettechniek](../../site/techniek/industriele-meettechniek/#positie/vrij) · Inductief en capacitief met materiaal, positie en schakeldrempel. Optische looptijdmeting in Analyse (#1342). |
| T-100 | PLC-ladderlogica | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/plclab/kern.js) · Echte scan, laddercontacten, timers en uitgangen voor band, tank en pers. |
| T-101 | PID-regeling | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/regeltechnieklab/model.js) · P/I/D, voorschakelactie, begrenzing en afzonderlijke bijdragen (#1275). |
| T-102 | Encoder en toerentalmeting | Volledig gerealiseerd | Volledig gerealiseerd | [industriele-meettechniek](../../site/techniek/industriele-meettechniek/#encoders/vrij) · A/B/Z, tellerstand, graycode, pulsfrequentie, flankresolutie en omkeerbare draairichting (#1342). |
| T-103 | Oscilloscoop | Volledig gerealiseerd | Volledig gerealiseerd | [industriele-meettechniek](../../site/techniek/industriele-meettechniek/#scope/vrij) · Twee kanalen, vier golfvormen, schaalinstellingen, flanktrigger en instelbaar faseverschil (#1342). |
| T-104 | Aardlekschakelaar | Niet gestart | Niet gestart | Geen verschilstroom- en afschakelproef in de gelezen schakel- en netproeven. |
| T-105 | Zekering en automaat | Niet gestart | Niet gestart | Lastgrenzen bestaan in Elektriciteitsnetlab. Geen smelt- of uitschakelkarakteristiek. |
| T-106 | Elektrische foutdiagnose | Volledig gerealiseerd | Volledig gerealiseerd | [scenarios.js](../../site/techniek/storingsdiagnoselab/scenarios.js) · Elektrische 24V-casussen met onafhankelijke meters, vergelijking, diagnose en herstel (#1275). |

### Bouw en civiele techniek

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-107 | Krachten in vakwerkbrug | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/bouwtechnieklab/model.mjs) · Vakwerk per knoop in evenwicht. Belasting wijzigen en trek/druk aflezen (#1304). |
| T-108 | Boogbrug | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/bouwtechnieklab/model.mjs) · Vereenvoudigde boogbrug met drukkracht en oplegreacties (#1304). |
| T-109 | Hangbrug | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/bouwtechnieklab/model.mjs) · Vereenvoudigde hangbrug met kabeltrek en hoogte als parameter (#1304). |
| T-110 | Betonwapening | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/bouwtechnieklab/model.mjs) · Krachtverdeling in gewapend beton met sectiemodel (#1304). |
| T-111 | Voorgespannen beton | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/bouwtechnieklab/model.mjs) · Invloed van excentriciteit, voorspankracht en verliezen (#1304). |
| T-112 | Fundering en paalbelasting | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/bouwtechnieklab/model.mjs) · Strookfundering en palen, draagkracht en spreiding (#1304). |
| T-113 | Hijskraan en stabiliteit | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/hijstechnieklab/model.mjs) · Toren- en mobiele kraan, hijsmomenten, begrenzing en beweging (#1303). |
| T-114 | Katrollen en takels | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/hijstechnieklab/model.mjs) · Kabelparten, mechanisch voordeel, rendement en hoogte (#1303). |
| T-115 | Bouwlift | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/hijstechnieklab/model.mjs) · Bouwlift met verdiepingsbeweging, aandrijfkeuze en capaciteit (#1303). |
| T-116 | Ventilatiesysteem | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/gebouwinstallatielab/model.mjs) · Ruimteventilatie, dynamisch CO₂ en warmteterugwinning (#1306). |
| T-117 | Riolering en sifon | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/gebouwinstallatielab/model.mjs) · Afvoer en standleiding plus waterslot, onderdruk en beluchting (#1306). |
| T-118 | Waterzuivering | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/aardrijkskunde/waterbouwlab/model.mjs) · Rooster, bezinking, zuivering en nabezinking gekoppeld aan meetwaarden (#1300). |
| T-119 | Sluiswerking | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/aardrijkskunde/waterbouwlab/model.mjs) · Schutkolk met twee peilen, deuren en vullen/legen in beide richtingen (#1300). |
| T-120 | Dijk en grondwater | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/aardrijkskunde/waterbouwlab/model.mjs) · Dijkkwel, grondwater, zandtransport en polderpeil (#1300). |
| T-121 | Isolatie en koudebrug | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/gebouwinstallatielab/model.mjs) · Isolatielagen, warmteverlies en koudebrugdoorsnede (#1306). |

### Productie en automatisering

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-122 | Industriële robotarm | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/roboticalab/model.js) · Robottypen, assen, positie, grijpen, programmeren en werkruimte (#1275). |
| T-123 | Pick-and-place | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/productielab/model.js) · Pick-and-place afspeelbare grijpfasen, instelling en weg-tijdmetingen (#1270). |
| T-124 | Transportband | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/productielab/model.js) · Bandcapaciteit, snelheid, productafstand, rij en detectie (#1270). |
| T-125 | Sorteermachine | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/productielab/model.js) · Sorteerregels, sensor, afbuigactuator en telling (#1270). |
| T-126 | Verpakkingslijn | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/productielab/model.js) · Doseren, sluiten, etiketteren en controle, inclusief stationstoring (#1270). |
| T-127 | 3D-printen FDM | Volledig gerealiseerd | Volledig gerealiseerd | [modules.js](../../site/techniek/fabricagelab/modules.js) · FDM met bewegende kop, raster, steunen, lagen, tijd en materiaalvolume (#1270). |
| T-128 | 3D-printen resin | Volledig gerealiseerd | Volledig gerealiseerd | [modules.js](../../site/techniek/fabricagelab/modules.js) · SLA-fotopolymerisatie en laagopbouw. Vergelijk met FDM en SLS (#1270). |
| T-129 | Spuitgieten | Volledig gerealiseerd | Volledig gerealiseerd | [modules.js](../../site/techniek/fabricagelab/modules.js) · Inspuiten, nadruk, koelen, openen en uitwerpen met parameters en fouten (#1270). |
| T-130 | Extrusie | Volledig gerealiseerd | Volledig gerealiseerd | [modules.js](../../site/techniek/fabricagelab/modules.js) · Schroef- en metaalextrusie, profieloppervlak en uitloopsnelheid (#1270). |
| T-131 | Lasergraveren | Niet gestart | In ontwikkeling | [fabricagelab](../../site/techniek/fabricagelab/#straalsnijden/vrij) · Bewegende kop, doorsnede, focusfout en voedingsgrafiek voor graveren, laser- en waterstraalsnijden. |
| T-132 | Digitale tweeling productielijn | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/productielab/model.js) · Verbind en simuleer een virtuele productielijn. Geen gegevenskoppeling met een echte installatie. |
| T-133 | OEE en bottlenecks | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/productielab/model.js) · OEE-verliesfactoren, bezetting en knelpunt per instelbaar station (#1270). |
| T-134 | Machineveiligheid | Gedeeltelijk gerealiseerd | In ontwikkeling | [productielab](../../site/techniek/productielab/#sorteercel/vrij) · Sessie 22 voegt hek, veiligheidsstop, vergrendelde reset en een apart startmoment toe. |
| T-135 | Predictief onderhoud | Gedeeltelijk gerealiseerd | In ontwikkeling | [mechanismenlab](../../site/techniek/mechanismenlab/#conditie/vrij) · Prognose uit trillingsmetingen met slijtagetrend, meetinterval en uitlijning. |

### Voertuigen en mobiliteit

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-136 | Stuurbekrachtiging | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/autotechnieklab/model.mjs) · Stuurbekrachtiging met last, voertuigsnelheid en hulpvermogen (#1298). |
| T-137 | ABS-remsysteem | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/autotechnieklab/model.mjs) · ABS vergelijkt wielslip en remweg met en zonder regeling (#1298). |
| T-138 | ESP-stabiliteitsregeling | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/autotechnieklab/model.mjs) · ESP corrigeert gewenste draaisnelheid met remingrepen (#1298). |
| T-139 | Elektrische auto aandrijving | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/elektrische-voertuigenlab/model.mjs) · Ritmodel met wielvermogen en aandrijf- en laadverlies (#1305). |
| T-140 | Fietsversnellingen | Volledig gerealiseerd | Volledig gerealiseerd | [proeven.mjs](../../site/techniek/fietstechnieklab/proeven.mjs) · Derailleur, naaf, verzet en bewegende ketting (#1307). |
| T-141 | Fietsremmen | Volledig gerealiseerd | Volledig gerealiseerd | [proeven.mjs](../../site/techniek/fietstechnieklab/proeven.mjs) · Remkoppel, stopafstand en grip bij verschillende remtypen (#1307). |
| T-142 | Treintractie | Volledig gerealiseerd | Volledig gerealiseerd | [proeven.mjs](../../site/techniek/spoorwegtechnieklab/proeven.mjs) · Elektrische tractie, adhesie en diesel-elektrische route (#1307). |
| T-143 | Luchtrem trein | Volledig gerealiseerd | Volledig gerealiseerd | [proeven.mjs](../../site/techniek/spoorwegtechnieklab/proeven.mjs) · Doorgaande remleiding, reservoirs, kleppen en cilinderdruk per wagon (#1307). |
| T-144 | Scheepsschroef | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/scheepvaarttechnieklab/model.js) · Schroeftoerental, steek, slip en stuwkracht (#1311). |
| T-145 | Roerwerking | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/scheepvaarttechnieklab/model.js) · Roerhoek, krachten en vaarrichting met manoeuvreermodel (#1311). |
| T-146 | Vliegtuigvleugel lift | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/luchtvaarttechnieklab/model.js) · Liftcoëfficiënt, dichtheid, snelheid, invalshoek en overtrek (#1311). |
| T-147 | Landingsgestel | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/luchtvaarttechnieklab/model.js) · Uitklappen, drag, hoogte, landingsfase en uitrol (#1311). |

### Procesindustrie en meettechniek

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-148 | Destillatiekolom | Volledig gerealiseerd | Volledig gerealiseerd | [inhoud.mjs](../../site/techniek/procesindustrielab/inhoud.mjs) · Kolom, reflux, damp-vloeistofverdeling en energie (#1312). |
| T-149 | Verdamper en condensor | Volledig gerealiseerd | Volledig gerealiseerd | [kern.js](../../site/techniek/warmtepomplab/kern.js) · Verdamper en condensor bewegen mee in de koelkring. Procesindustrielab toont bovendien indampen. |
| T-150 | Centrifugaalpomp | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/pompenlab/model.js) · Impeller, systeemcurve, werkpunt en rendement. |
| T-151 | Cavitatie | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/pompenlab/model.js) · Dampdruk uit temperatuur, zuigdruk/NPSH en cavitatiebeeld. |
| T-152 | Mengreactor | Volledig gerealiseerd | Volledig gerealiseerd | [inhoud.mjs](../../site/techniek/procesindustrielab/inhoud.mjs) · Continue mengreactor met voeding, verblijftijd en omzetting (#1312). |
| T-153 | Filtratie | Volledig gerealiseerd | Volledig gerealiseerd | [inhoud.mjs](../../site/techniek/procesindustrielab/inhoud.mjs) · Filterkoek, weerstand, capaciteit en drukverschil (#1312). |
| T-154 | Centrifuge | Volledig gerealiseerd | Volledig gerealiseerd | [inhoud.mjs](../../site/techniek/procesindustrielab/inhoud.mjs) · Scheiding met hoeksnelheid, verblijftijd en dichtheidsverschil (#1312). |
| T-155 | Warmtebalans | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/regeltechnieklab/model.js) · Warmtebalans van één ruimte, plus energie- en vochtbalansen voor procesinstallaties. Geen algemene warmtebalansbouwer. |
| T-156 | Debietmeting | Volledig gerealiseerd | Volledig gerealiseerd | [industriele-meettechniek](../../site/techniek/industriele-meettechniek/#debiet/vrij) · Venturi, meetflens, rotameter, magneettoestel en Coriolis. Vergelijk ruwe omzetting en meterstanden (#1342). |
| T-157 | Niveauregeling | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/regeltechnieklab/model.js) · Tankmassabalans, instelbare setpoint, klepregeling en verstorend debiet (#1275). |
| T-158 | Drukregeling | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/pneumatieklab/model.js) · Drukregelaar in persluchtbehandeling, geen gesloten tijdafhankelijk drukregelmodel. |
| T-159 | Processtoringen | Volledig gerealiseerd | Volledig gerealiseerd | [scenarios.js](../../site/techniek/storingsdiagnoselab/scenarios.js) · Meetketen met elektrische, pneumatische, hydraulische en sensorstoringen en verificatiemeting (#1275). |
| T-160 | P&ID lezen | Volledig gerealiseerd | Volledig gerealiseerd | [industriele-meettechniek](../../site/techniek/industriele-meettechniek/#pid/vrij) · Interactieve P&ID-tags: verbindingen en signalen in een werkende debietregelkring (#1342). |
| T-161 | Regelkring afstellen | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/regeltechnieklab/model.js) · PID-tuning op drie processen en tweede-ordebenchmark (#1275). |

## Latere toevoegingen (T-162 t/m T-276)

### Mechanica en sterkteleer

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-162 | Vrijlichaamsdiagram bouwer | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [krachten-samenstellen.html](../../site/natuurkunde/krachten-samenstellen.html) · Krachtvectoren samenstellen. Geen volledige bouwer die systeemgrens en opleggingen combineert. |
| T-163 | Buigmomentenlijn en dwarskrachtenlijn | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/bouwtechnieklab/model.mjs) · Balksnede met momenten- en dwarskrachtenlijn (#1304). |
| T-164 | Torsie van assen | Niet gestart | Niet gestart | Transmissielab berekent koppel. Elastische torsie komt daar niet uit. |
| T-165 | Knik van kolommen | Niet gestart | Niet gestart | Balkrekenen bevat buiging. Geen instabiele kolom onder drukkracht. |
| T-166 | Spanningsconcentratie rond gaten | Niet gestart | Niet gestart | Geen lokale spanning rond een gat. |
| T-167 | Mohr-cirkel | Niet gestart | Niet gestart | Geen spanningstransformatie voor een gedraaid vlak. |
| T-168 | Vermoeiingsbreuk en S-N kromme | Niet gestart | In ontwikkeling | [mechanismenlab](../../site/techniek/mechanismenlab/#vermoeiing/vrij) · Volledig wisselende buigspanning, kerffactor, fictieve S–N-kromme en scheurillustratie. |
| T-169 | Contactspanningen in lagers | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/mechanismenlab/model.js) · Contactbelasting komt aan bod in de lagerproef. Hertz-contactspanningen ontbreken. |
| T-170 | Thermische uitzettingsspanningen | Niet gestart | Niet gestart | Warmtegeleiding bestaat. Geen koppeling aan verhinderde uitzetting en spanning. |
| T-171 | Trillingsisolatie ontwerp | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.mjs](../../site/techniek/autotechnieklab/model.mjs) · Voertuigmodel met instelbare veer en demper. Geen overdrachtsfactor voor constructie-isolatie. |
| T-172 | Eigenfrequentie van constructies | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/regeltechnieklab/model.js) · Eigenfrequentie bij simpele tweede-ordemodellen en voertuigvering. Geen modale constructieanalyse. |
| T-173 | Vereenvoudigde eindige-elementenanalyse | Niet gestart | Niet gestart | Constructielab lost staafkrachten op. Geen eindige-elementenmodel voor velden. |

### Stromingsleer en thermodynamica

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-174 | Bernoulli langs een leiding | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/pompenlab/model.js) · Opvoerhoogte en drukverlies in pompkring. Geen algemene Bernoulli-route met wisselende doorsnede. |
| T-175 | Laminaire en turbulente stroming | Niet gestart | Niet gestart | Geen overgangsproef voor buisstroming. Pompverlies is gegeven/vereenvoudigd. |
| T-176 | Reynoldsgetal in een kanaal | Niet gestart | Niet gestart | Geen kanaalproef met Reynoldsgetal als gemeten uitkomst. |
| T-177 | Leidingnetwerk dimensioneren | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/pompenlab/model.js) · Eén pomp en systeemcurve. Geen leidingnet met meerdere vertakkingen. |
| T-178 | Pompkromme en systeemkromme | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/pompenlab/model.js) · Pomp- en systeemkromme met zichtbaar werkpunt. |
| T-179 | Waterslag in leidingen | Niet gestart | Niet gestart | Geen drukgolf door sluiten van een leidingafsluiter. |
| T-180 | Cavitatie en NPSH | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/pompenlab/model.js) · NPSH-marge, temperatuur en zuigverliezen bepalen onderwijsindicatie van cavitatie. |
| T-181 | Ventilatorcurve en kanaalweerstand | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.mjs](../../site/techniek/gebouwinstallatielab/model.mjs) · Debiet en installatieverliezen bij WTW/ventilatie. Geen gekozen ventilatorcurve tegenover weerstandskromme. |
| T-182 | Warmtegeleiding door lagen | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/gebouwinstallatielab/model.mjs) · Warmteweerstand en temperatuur door isolatielagen. |
| T-183 | Convectie en warmteoverdracht | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/installatietechnieklab/model.js) · Effectieve warmteoverdracht in warmtewisselaar. Geen vrije/gedwongen convectieverkenning. |
| T-184 | Stralingswarmte en emissiviteit | Volledig gerealiseerd | Volledig gerealiseerd | [industriele-meettechniek](../../site/techniek/industriele-meettechniek/#temperatuur/vrij) · Model voor infraroodstraling met instelbare emissiviteit, omgevingstemperatuur en ruwe straling in W/m² (#1342). |
| T-185 | Psychrometrisch diagram | Niet gestart | Niet gestart | Geen psychrometrische toestandskaart. |
| T-186 | Vochtige lucht en condensatie | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/pneumatieklab/model.js) · Druppelafscheiding en vochtindex, zonder psychrometrische berekening. |
| T-187 | Exergie en irreversibiliteit | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/turbinelab/model.js) · Afzonderlijke rendementen en verliezen. Geen berekening van exergie en irreversibiliteit. |

### Elektrotechnische analyse

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-188 | Kirchhoff-netwerkoplosser | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [schakelingenlab.html](../../site/natuurkunde/schakelingenlab/schakelingenlab.html) · Virtueel netwerk rekent spanningen en stromen uit. Geen Kirchhoff-oplosser die vergelijkingen stap voor stap toont. |
| T-189 | Thevenin- en Norton-equivalent | Niet gestart | Niet gestart | Geen interactief vervangingsschema met Thévenin en Norton. |
| T-190 | RC en RL staprespons | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/vermogenselektronicalab/model.js) · C- en L-transiënten in voedings- en motormodellen. Geen aparte parallelle proef voor RC én RL. |
| T-191 | RLC resonantie | Niet gestart | Niet gestart | Tweede-orde mechanische regelproef behandelt resonantie. Geen elektrisch RLC-netwerk aangetroffen. |
| T-192 | Faseverschuiving wisselstroom | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.mjs](../../site/natuurkunde/elektriciteitsnetlab/model.mjs) · Faseverschil tussen de drie voedingsfasen. Geen algemene U-I-faseproef op main. |
| T-193 | Arbeidsfactorcorrectie | Niet gestart | Niet gestart | Geen arbeidsfactorregeling met instelbare compensatie. |
| T-194 | Operationele versterker simulatie | Niet gestart | Niet gestart | Geen opamp-proef met terugkoppeling en saturatie. |
| T-195 | Transistor als schakelaar | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/vermogenselektronicalab/model.js) · Schakelproef voor BJT en MOSFET als regelbare vermogensschakelaar. |
| T-196 | MOSFET gate charge | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/vermogenselektronicalab/model.js) · MOSFET-schakelmodel. Gate-charge en Millerplateau ontbreken. |
| T-197 | Diodekarakteristiek en temperatuur | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/vermogenselektronicalab/model.js) · Diode in gelijkrichtkring. Geen I-V-karakteristiek als functie van temperatuur. |
| T-198 | EMC en elektromagnetische storing | Niet gestart | Niet gestart | Geen EMI-koppeling met afscherming of filtering. |
| T-199 | Harmonischen in het net | Niet gestart | Niet gestart | Geen netmodule voor harmonischen en THD. |
| T-200 | Isolatiefout en foutstroompad | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [scenarios.js](../../site/techniek/storingsdiagnoselab/scenarios.js) · Open kring en defecten in 24 V-diagnose. Geen isolatiefoutpad via aarde. |
| T-201 | Selectiviteit van beveiligingen | Niet gestart | Niet gestart | Geen gecoördineerde beveiligingen met tijd-stroomdiagram. |

### Regeltechniek en automatisering

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-202 | Open en gesloten regelkring | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/regeltechnieklab/model.js) · Open en gesloten regelkring op eenzelfde proces (#1275). |
| T-203 | PID-afsteller met overshoot | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/regeltechnieklab/model.js) · PID met overshoot, demping en regelaarsvergelijking (#1275). |
| T-204 | Staprespons en tijdconstante | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/regeltechnieklab/model.js) · Eerste- en tweede-orde staprespons met tijdconstante (#1275). |
| T-205 | Stabiliteit en oscillatie | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/regeltechnieklab/model.js) · Demping, oscillatie en stabiliteit via staprespons en frequentiegedrag. |
| T-206 | Bodeplot interactief | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/regeltechnieklab/model.js) · Bodegrafiek met versterkings- en fasemarges (#1275). |
| T-207 | Laplace blokdiagram bouwer | Niet gestart | Niet gestart | Geen blokdiagrambouwer met Laplace-overdracht. |
| T-208 | Feedforward-regeling | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/regeltechnieklab/model.js) · Voorschakelactie voor verstoringen (#1275). |
| T-209 | Anti-windup regeling | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/regeltechnieklab/model.js) · Anti-windup bij verzadigde actuator (#1275). |
| T-210 | Toestandsruimte simulatie | Niet gestart | Niet gestart | Geen toestandsruimtesimulatie met instelbare matrices. |
| T-211 | Discrete regeling en sampletijd | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/regeltechnieklab/model.js) · Discretisatie en sampletijd met een digitale regeling (#1275). |
| T-212 | PLC sequentiële functiegrafiek | Gedeeltelijk gerealiseerd | In ontwikkeling | [productielab](../../site/techniek/productielab/#sorteercel/vrij) · Virtuele stappen en transitievoorwaarden met signaaltijdlijn. Een programmeerbare SFC-editor ontbreekt. |
| T-213 | PLC foutzoeken met I/O | Volledig gerealiseerd | Volledig gerealiseerd | [scenarios.js](../../site/techniek/storingsdiagnoselab/scenarios.js) · PLC-scan, I/O en storing verifiëren met tweede onafhankelijke meting (#1275). |
| T-214 | Veiligheidsinterlock logica | Gedeeltelijk gerealiseerd | In ontwikkeling | [productielab](../../site/techniek/productielab/#sorteercel/vrij) · Open hek of noodstop schakelt de aandrijvingen uit. Reset geeft alleen vrij, afzonderlijke start hervat de processtap. |
| T-215 | Sensorruis en filtering | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/regeltechnieklab/model.js) · Sensorruis en filteren in een digitale terugkoppeling (#1275). |
| T-216 | Kalibratie en meetonzekerheid | Volledig gerealiseerd | Volledig gerealiseerd | [industriele-meettechniek](../../site/techniek/industriele-meettechniek/#kalibratie/vrij) · Referentiemetingen met bias, hysterese, herhaalbaarheid en uitgebreide onzekerheid (#1342). |

### Ontwerpen en vervaardigen

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-217 | Tolerantieketen | Niet gestart | Niet gestart | Geen rekenmodel voor een geometrische tolerantieketen. |
| T-218 | Passingen en speling | Niet gestart | Niet gestart | Geen interactieve passing voor as en gat. |
| T-219 | Ruwheid en oppervlaktekwaliteit | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/verspaningslab/model.js) · Slijpen geeft een indicatie van ruwheid. Geen meetprofiel of normen voor Ra en Rz. |
| T-220 | Verspaningskracht en snijsnelheid | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/verspaningslab/model.js) · Berekeningen voor snijsnelheid, voeding en afname. Geen snijkrachtmodel. |
| T-221 | Gereedschapsslijtage | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/verspaningslab/model.js) · Relatieve slijtage-index stijgt met snijtijd en snijsnelheid. Geen model van echte standtijd of meerdere faalmechanismen. |
| T-222 | 3D-print oriëntatie en sterkte | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [modules.js](../../site/techniek/fabricagelab/modules.js) · Oriëntatie en steunen, sterkte in en dwars op laagvlak blijft kwalitatief. |
| T-223 | Spuitgietmatrijs vulproces | Volledig gerealiseerd | Volledig gerealiseerd | [modules.js](../../site/techniek/fabricagelab/modules.js) · Vulfase, ontluchting en koeling als onderwijsmodel. |
| T-224 | Lasvervorming en restspanningen | Niet gestart | Niet gestart | [kern.js](../../site/techniek/laslab/kern.js) · Warmte-inbreng is berekend. Lasvervorming en restspanning worden niet gemodelleerd. |
| T-225 | Materiaalkeuzematrix | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [modules.js](../../site/techniek/fabricagelab/modules.js) · Productiemethode onder materiaal- en producteisen. Geen gewogen matrix voor materiaaleigenschappen. |
| T-226 | Ontwerp voor assemblage | Niet gestart | Niet gestart | Assemblagelijn is een productiestroom, geen productontwerp voor assemblage. |
| T-227 | Exploded view montagevolgorde | Niet gestart | Niet gestart | Geen interactieve explosietekening met montagevolgorde. |
| T-228 | CAD parametrisch ontwerp | Niet gestart | Niet gestart | De CNC-baan is parametriseerbaar via coördinaten. Geen parametrische CAD-bouwer. |

### Proces en bedrijfsvoering

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-229 | Procesregelkring met storing | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/regeltechnieklab/model.js) · Instelbare verstoring in meerdere geregelde processen (#1275). |
| T-230 | P&ID naar werkende installatie | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [inhoud.mjs](../../site/techniek/procesindustrielab/inhoud.mjs) · Werkende procesinstallatie met vooraf gemaakt stroomschema. Geen schema-naar-installatie-editor. #1342 koppelt bedienbare tags aan een proefkring. |
| T-231 | Veiligheidsklep en overdrukscenario | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [kern.js](../../site/techniek/hydraulieklab/kern.js) · Instelbaar overdrukventiel in hydraulische proef. Geen procesveiligheidsklep met afblaasgeval. |
| T-232 | HAZOP scenario verkenner | Niet gestart | Niet gestart | Geen HAZOP-les met gidswoorden en gevolgen per procesknoop. |
| T-233 | Batchreactor planning | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [inhoud.mjs](../../site/techniek/procesindustrielab/inhoud.mjs) · Werkende batchreactor. Geen planningsproef voor meerdere batches, resources en wisseltijd. |
| T-234 | Warmte-integratie pinch concept | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/installatietechnieklab/model.js) · Eén warmtewisselaar en temperatuurbalans. Pinch en samengestelde curves ontbreken. |
| T-235 | Massa- en energiebalans | Volledig gerealiseerd | Volledig gerealiseerd | [inhoud.mjs](../../site/techniek/procesindustrielab/inhoud.mjs) · Massa- en energieboekhouding in geïntegreerde installatie en afzonderlijke processen (#1312). |
| T-236 | Kwaliteitscontrole steekproeven | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/productielab/model.js) · Eenvoudige reeks meetstukken in OEE-module. Geen expliciete steekproefbeslissingen. |
| T-237 | Statistische procesbeheersing SPC | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/productielab/model.js) · Controlekaart met drift. Geen subgroepselectie, regelgrenzen of validatie van stabiele referentie. |
| T-238 | OEE storingssimulator | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/productielab/model.js) · OEE verandert door stilstand, tempo en afkeur. |
| T-239 | Bottleneck en wachtrij | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/productielab/model.js) · Wachtrij, cyclustijd, capaciteit en parallelle stations. |
| T-240 | Kanban productiestroom | Niet gestart | Niet gestart | Buffers aanwezig in Productielab. Geen kanban- of pullbesturing. |
| T-241 | Voorraad en bestelpunt | Niet gestart | Niet gestart | Geen voorraadmodel voor levertijd en bestelpunt. |
| T-242 | FMEA risicoprioritering | Niet gestart | Niet gestart | Geen FMEA-prioritering met ernst, frequentie en detecteerbaarheid. |

### Bouw en infrastructuur

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-243 | Grondspanning en zetting | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.mjs](../../site/techniek/bouwtechnieklab/model.mjs) · Grond- en paaldruk in de funderingsproef. Geen zettingscurve in de tijd. |
| T-244 | Stabiliteit talud | Niet gestart | Niet gestart | Waterbouwlab toont kwel. Geen glijvlak- of taludstabiliteitsberekening. |
| T-245 | Grondwaterstroming door dijk | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.mjs](../../site/aardrijkskunde/waterbouwlab/model.mjs) · Grondwaterstroom bij één dijkdoorsnede en één grondlaag (#1300). |
| T-246 | Belastingafdracht gebouw | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.mjs](../../site/techniek/bouwtechnieklab/model.mjs) · Lastafdracht in balk, vakwerk en fundering. Geen compleet gebouw met meerdere verdiepingen. |
| T-247 | Bouwfysica vochttransport | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.mjs](../../site/techniek/gebouwinstallatielab/model.mjs) · Oppervlaktecondensatie met koudebrug. Geen damptransport door materiaallagen. |
| T-248 | Dauwpunt in gevelconstructie | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.mjs](../../site/techniek/gebouwinstallatielab/model.mjs) · Oppervlaktetemperatuur vergeleken met dauwpunt. Geen interstitiële condensatieberekening. |
| T-249 | Ventilatie en CO2 accumulatie | Volledig gerealiseerd | Volledig gerealiseerd | [model.mjs](../../site/techniek/gebouwinstallatielab/model.mjs) · CO₂-accumulatie bij ventilatiedebiet, ruimtevolume en bezetting (#1306). |
| T-250 | Brand- en rookverspreiding gebouw | Niet gestart | Niet gestart | Geen rookstromingsmodel voor een gebouw. |
| T-251 | Verkeerslichtregeling optimaliseren | Niet gestart | Niet gestart | PLC-timers aanwezig. Geen verkeerslichtoptimalisatie. |
| T-252 | Verkeersstroom en filegolven | Niet gestart | Niet gestart | Geen verkeersmodel voor filegolven. |
| T-253 | Rioolstelsel bij piekbuien | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.mjs](../../site/techniek/gebouwinstallatielab/model.mjs) · Gebouwafvoer met helling/vulling, geen rioolnet bij een neerslagpiek. |
| T-254 | Waterberging en infiltratie | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.mjs](../../site/aardrijkskunde/waterbouwlab/model.mjs) · Polderbalans bij neerslag en afvoer. Geen afzonderlijke infiltratie- of bergingsvoorziening. |

### Robotica en embedded systems

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-255 | Directe kinematica robotarm | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/roboticalab/model.js) · Voorwaartse kinematica van de zesassige arm en TCP (#1275). |
| T-256 | Inverse kinematica robotarm | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/roboticalab/model.js) · Positie-IK met vaste polsstanden. Geen vrije oriëntatie-oplossing. |
| T-257 | Robottraject met snelheidsprofiel | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/roboticalab/model.js) · Trajecten met tussenpunten, versnelling en keuze tussen gewrichts- en cartesische ruimte. |
| T-258 | Botsingsdetectie robotcel | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [model.js](../../site/techniek/roboticalab/model.js) · Botsingscontrole op bemonsterde tijdstippen en vereenvoudigde omhullingen. |
| T-259 | Encoder fout en homing | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [scenarios.js](../../site/techniek/storingsdiagnoselab/scenarios.js) · Encoderfouten met referentiemeting. Geen referentiezoekloop. |
| T-260 | Sensorfusie met IMU | Niet gestart | Niet gestart | Geen fuseren van gyroscoop- en versnellingssignalen. |
| T-261 | Kalmanfilter conceptueel | Niet gestart | Niet gestart | Geen Kalman-update en onzekerheidsschatting. |
| T-262 | Digitale communicatie CAN-bus | Niet gestart | Niet gestart | Geen model van CAN-busarbitrage. |
| T-263 | UART SPI I2C signaalverloop | Niet gestart | Niet gestart | Geen bedrading/woordtiming van UART, SPI en I²C. |
| T-264 | Real-time taakplanning | Niet gestart | Niet gestart | Geen realtime planner met prioriteiten en deadlines. |
| T-265 | Embedded interrupt en timing | Niet gestart | Niet gestart | Geen simulatie van interrupts met wachttijd en timing. |
| T-266 | Machine vision objectdetectie | Niet gestart | In ontwikkeling | [productielab](../../site/techniek/productielab/#camera/vrij) · Eigen grijswaardenraster, drempelmasker, grootste verbonden component, detectiebox en classificatie. |

### Onderhoud en diagnose

| ID | Idee | Main | Na | Code en bevinding |
|---|---|---|---|---|
| T-267 | Storingsboom analyse | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [scenarios.js](../../site/techniek/storingsdiagnoselab/scenarios.js) · Oorzaken uitsluiten met bewijs. Geen expliciete EN/OF-storingsboom. |
| T-268 | Foutzoeken elektrische aandrijving | Volledig gerealiseerd | Volledig gerealiseerd | [scenarios.js](../../site/techniek/storingsdiagnoselab/scenarios.js) · Motorstoring voor voeding, last, mechanica, koeling en encoder. |
| T-269 | Foutzoeken pneumatische cilinder | Volledig gerealiseerd | Volledig gerealiseerd | [model.js](../../site/techniek/pneumatieklab/model.js) · Pneumatische cilinderdiagnose met druk, debiet, ventielstand en virtueel eindpunt, ook in #1275. |
| T-270 | Foutzoeken hydraulisch ventiel | Volledig gerealiseerd | Volledig gerealiseerd | [scenarios.js](../../site/techniek/storingsdiagnoselab/scenarios.js) · Druk, debiet en positie bij klepblokkade of lekkage. |
| T-271 | Foutzoeken warmtepomp | Volledig gerealiseerd | Volledig gerealiseerd | [scenarios.js](../../site/techniek/storingsdiagnoselab/scenarios.js) · Druk, temperatuur, luchtstroom en COP bij virtuele warmtepompstoringen. |
| T-272 | Trillingsdiagnose lager | Volledig gerealiseerd | Volledig gerealiseerd | [scenarios.js](../../site/techniek/storingsdiagnoselab/scenarios.js) · Spectrum en tijdsignaal voor lager/rotor. Mechanismenlab toont aanvullend de fysische slagpositie in doorsnede. |
| T-273 | Thermografie foutdiagnose | Volledig gerealiseerd | Volledig gerealiseerd | [scenarios.js](../../site/techniek/storingsdiagnoselab/scenarios.js) · Warmtebeeld vergelijken met lokale contactmeting. |
| T-274 | Conditiebewaking motor | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [scenarios.js](../../site/techniek/storingsdiagnoselab/scenarios.js) · Meerdere conditiegrootheden voor losse gevallen. Geen duurtrend onder wisselende last. |
| T-275 | Onderhoudsinterval optimaliseren | Niet gestart | In ontwikkeling | [mechanismenlab](../../site/techniek/mechanismenlab/#conditie/vrij) · Variabel meetinterval laat het effect op detectievertraging en prognose zien. Geen optimalisatie van kosten of risico. |
| T-276 | Root cause analysis simulator | Gedeeltelijk gerealiseerd | Gedeeltelijk gerealiseerd | [scenarios.js](../../site/techniek/storingsdiagnoselab/scenarios.js) · Directe oorzaken en herhaaltest. Geen doorvraagketen of organisatorische oorzaken. |
