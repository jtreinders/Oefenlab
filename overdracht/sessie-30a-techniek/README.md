# Techniek 30A · Productie en kwaliteit

Basis dbccd2f15. Alleen lokale labbestanden en deze overdracht. Geen centrale integratie. De namen hieronder staan in het menu Onderdeel. De statussen zijn conservatief. Nieuwe proeven zitten naast de bestaande reeks in [Productielab](../../site/techniek/productielab/index.html) en gebruiken dezelfde motor, acht vragen met feedback per proef, drie moeilijkheidsgraden, uitleg en hulp. De statische uitleg toont een moment uit dezelfde berekening.

## Dekking

| T | Voor → na | Vindplaats, werking en beperking |
|---|---|---|
|217|Niet gestart → deels|Productielab · Ontwerp voor montage. Uiterste afwijkingen van twee maten, geen langere ketens.|
|218|Niet gestart → deels|Zelfde proef. Bewegende as en bus, overlap blokkeert. Geen ISO-passingtabellen.|
|219|Deels → deels|[Snijgereedschappen](../../site/techniek/verspaningslab/modules.js). Ideale Ra bij draaien uit voeding en neusradius, zonder trillingen of gemeten profiel.|
|220|Deels → deels|Zelfde proef. Dikkere spaan bij grotere voeding, hoofdsnijkracht en vermogen naast snijsnelheid. Constante voorbeeldwaarden voor specifieke kracht.|
|221|Deels → deels|Zelfde proef. Bestaande bewegende spaan en slijtvlak bij ingestelde snijtijd en snelheid behouden. Geen standtijdvoorspelling.|
|222|Deels → deels|[FDM](../../site/techniek/fabricagelab/modules.js). Laagopbouw met fictieve treksterkte-index bij andere oriëntatie en invulling. Geen bezwijkproef.|
|223|Volledig volgens audit → behouden|Fabricagelab · Spuitgieten. Bestaande schroef, matrijs, vulling en koeling. Geen nieuwe stromingsberekening.|
|224|Deels volgens actualisatie → ongewijzigd|Laslab buiten de opgegeven mappen. Geen uitbreiding van restspanningen.|
|225|Deels → deels|Fabricagelab · Productiemethode kiezen. Gewogen matrix voor lichtheid en stijfheid naast de methodevergelijking. Fictieve scores, handmatige materiaalkeuze.|
|226|Niet gestart → deels|Ontwerp voor montage. Schroef of klikrand, aantallen en tijd bij drie seconden per deel. Geen demontageproef.|
|227|Niet gestart → deels|Zelfde proef. Explosietekening sluit in volgorde, verkeerde volgorde blokkeert. Eén product.|
|228|Niet gestart → ongewijzigd|De maatvoering van de bus is parametrisch. Geen zelfstandige CAD-omgeving binnen deze opdracht.|
|236|Deels → deels|Productielab · Steekproef en regelkaart. Besluit na 16 groepen op aantal individuele afwijkingen, geen genormeerd keuringsplan.|
|237|Deels → deels|Zelfde proef. Groepsgemiddelden en ±3σ/√n uit bekende stabiele referentie, oplopende drift. Geen schatting uit historische data.|
|238|Volledig volgens audit → uitgebreid|Kanban en onderhoud. Schakel naar Onderhoud voor slijtage, trilling, afkeur en breuk. OEE is goede productie gedeeld door ideale productie. Kosten omvatten stilstand en afkeur.|
|239|Volledig volgens audit → behouden|Productielab · Knelpunten. Bestaande tijdlijn, wachtrij, bezetting en doorlooptijd. Nieuwe proef toont ook blokkade door volle kaartplaatsen.|
|240|Niet gestart → deels|Kanban en onderhoud. Afname geeft een kaart vrij. Pers, product en rek bewegen mee. Eén kaart per stuk en één station.|
|241|Niet gestart → deels|Zelfde proef. Voorraadgrafiek, één lopende bestelling van twaalf, vaste levertijd en verloren vraag. Geen nalevering.|
|242|Niet gestart → deels|Steekproef en regelkaart · FMEA. Vergelijk twee risicogetallen in een staafdiagram. Eén instelbare faalwijze en één referentie, geen volledige proces-FMEA.|

## Animatie en simulatie

- [x] Essentiële onderdelen staan hierboven. De bestaande band, sortering, verpakking, assemblage en lijnbouwer blijven beschikbaar als gesimuleerde lijn zonder live machinekoppeling.
- [x] Detailkeuze via Beeldweergave toont onderhoud of FMEA. Beide gebruiken dezelfde invoer als het overzicht.
- [x] Geen nieuwe leidingen, poorten of wanddoorvoeren. Het deksel sluit de toegang en de bus blokkeert bij overlap.
- [x] De pers levert aan het rek. Afkeur verlaat de telling goede stuks. Afname en bevoorrading zijn discrete gebeurtenissen. Bij afname schuift de rij één plaats door. Geen vloeistoffen of kleppen.
- [x] Rek en product gebruiken dezelfde plaatsfunctie. Oranje grondstof, groen product, rode afkeur. Snijvermogen is een meetwaarde, geen materiaalroute.
- [x] Model en beeld delen de tijd. Een dienst duurt 60 modelminuten. Trilling begint bij 11 cycli, afkeur bij 13 en breuk na 14. Dat is een hypothese om oorzaken te onderzoeken. Geen diagnose op sensordata. Speling is uitvergroot.
- [x] Spelen, pauzeren, stappen, reset, bedrijfstoestanden en gekozen grensgevallen zijn hieronder beschreven. De nieuwe modellen ondersteunen geen omkering of leidingnet.
- [x] Chromium op 390 en 1280 px. De browserproef bedient de labs, registreert meetwaarden en bewaart de opeenvolgende beelden van de componenten. De visuele controle betreft de hieronder beschreven routes. De deelstatus in de tabel blijft van kracht.

## Bronnen en herhaling

- T-217/218 en 226/227 gebruiken maatverschillen en een eigen montagescenario. T-219–221 volgen de [bronnen over verspaning](../verspaningslab.md) en de benadering van een cirkelboog voor het voedingsprofiel.
- T-222/223 en 225 gebruiken de [fabricagebronnen](../fabricagelab.md). Index en scores zijn lesaannames.
- T-236/237 volgen [NIST Process Monitoring and Control](https://www.itl.nist.gov/div898/handbook/pmc/pmc.htm). T-238/239 bouwen voort op [Productielab](../productielab.md). T-240/241 gebruiken [Lean Enterprise Institute, Kanban](https://www.lean.org/lexicon-terms/kanban/) en aantallenbehoud. T-242 gebruikt [ASQ, FMEA](https://asq.org/quality-resources/fmea).

Voer vanuit de hoofdmap `node overdracht/sessie-30a-techniek/test.mjs` uit. De 2196 tijdstippen toetsen beginvoorraad + ontvangst = verbruik + eindvoorraad, kaartlimiet, klantvraag en productie. De standaarddienst verwerkt 42 stuks met 3 afkeur. De standaardkaart heeft 13 afwijkende stuks, 3 signalen en risicogetal 140. De snijproef bij 0,2 mm/omw en 2 mm geeft 720 N en 1,2 kW bij 100 m/min.

## Vervolgcontrole op dezelfde branch

Start vanuit de hoofdmap `python3 -m http.server 8000 -d site`. Voer met Playwright en Chromium de twee scripts uit.

- [beweging.py](beweging.py) bedient het gewone onderdeelmenu, speelt af, pauzeert en gebruikt de stapknop. Per breedte worden 79 momentopnamen met meetwaarden gecontroleerd of vastgelegd. De beelden komen in `/tmp/30a-controle`. De afzonderlijke levering bevat ook beelden tijdens het afspelen.
- [rondes.py](rondes.py) loopt de beschikbare leerpaden langs op Basis, Gevorderd en Verdieping met drie bijbehorende hulpstanden. Een tweede loting met dezelfde startwaarde bepaalt de verwachte invoer. Alle antwoorden gaan via de bediening van de pagina. Elke ronde bevat bewust één fout en een juiste herkansing. Verwachte score 5/6 of 9/10. De proef controleert ook hints waar aanwezig, feedback, invoer en breedte. Een generatortest bewijst op zichzelf geen vakinhoudelijke juistheid.

### Waarnemingen

- T-236/237/242. De kaart bouwt op van 1 tot 16 punten. Standaard 64 stuks, 13 afwijkingen en 3 signalen. Met verloop nul en tolerantie ±0,35 mm verdwijnt de afkeur. Bij detectiescore 4 → 1 daalt het risicogetal van 140 naar 35 en blijven de 64 metingen staan. De uitleg over verloop laat nu twee signalen zien en gebruikt de juiste grafiek na een bezoek aan FMEA.
- T-238–241. Bij bestelpunt 9, levertijd 6, vraag elke minuut en drie kaarten geeft correctief onderhoud 42 goede stuks, 15 minuten stilstand en € 324 verlies, preventief bij 10 cycli 50 stuks, 10 minuten en € 200, predictief 52 stuks, 8 minuten en € 160. Het rek schuift door bij afname. De pers wacht bij volle kaartplaatsen. Het kostenmodel waardeert geen gemiste verkopen. OEE en kosten zijn dus samen nodig bij het vergelijken.
- T-217/218/226/227. De as stopt tegen de bus bij negatieve speling. Het te vroeg geplaatste deksel blokkeert pas als de opening dicht is. Schroefkop en deksel sluiten na negen seconden aan. De klikvariant is na zes seconden klaar. Na de vier uitlegstappen blijft het vrije scenario intact.
- T-219–223/225. Grotere voeding geeft een dikkere spaan. Bij voeding 0,6, snelheid 220 en 20 minuten snijtijd toont de proef 2160 N, Ra 14,06 µm en 7,92 kW. Controle op laagopbouw, richting, alle zes spuitgietfasen en gewijzigde materiaalweging. De matrix blijft bewust statisch.
- Handmatig nagerekend via de leerlingroute. Huid 875 °C en kern 148 °C geven 727 °C verschil. De som krijgt gerichte feedback. Drie fouten bij maximaal twee leidt tot weigeren. Bij instellen van de gatmaat werd de bovengrens 9 µm geaccepteerd voor doelgebied 5–9 µm. Bij een vraag over levertijd bedroeg het aanvankelijke verlies 15 × 20 + 3 × 8 = € 324.
- Geen fysieke telefoon, andere browsermotor of industriële installatie getest. Schermbreedten zijn CSS-pixels. De geautomatiseerde rondes toetsen alle beschikbare soorten per gekozen niveau, geen uitputtende verzameling van alle mogelijke lotingen.

### Regressies en overdracht aan sessie 31

- [#2650](https://github.com/jtreinders/Oefenlab/issues/2650). Bij Warmtebehandeling kwam de korte naam “Oven” ook voor in de plaatsaanduiding “bovenkant”. De verduidelijkte naam is “Industriële oven”. Vijf extra temperatuurvragen verhogen het aantal modelsjablonen van 7 naar 12. Plasma toont nu de berekende relatieve energie per lengte, waarmee de bestaande oefenmotor 14 in plaats van 10 sjablonen maakt.
- [#2668](https://github.com/jtreinders/Oefenlab/issues/2668). Vacuümtechniek staat buiten de toegewezen mappen. Het model, de oefenmotor en de test zijn ongewijzigd ten opzichte van main 5c30b221a. Herhaal met `node --test bronnen/tests/oefenen-techniek.test.mjs`. De controle op regel 19 meldt `pneumatieklab/vacuum: 11 modelvragen` bij een minimum van 12. De eigenaar van Pneumatieklab kan een extra modelsjabloon toevoegen. De testgrens blijft intact.

### Eindcontrole

Op beide breedtes samen zijn 198 rondes met 1380 vragen en 1628 antwoordstappen doorlopen. De drie nieuwe proeven hebben elk 24 rondes met 168 vragen. Ook de rondes bij Plasmasnijden, Warmtebehandeling, FDM, Productiemethode en Snijgereedschappen zijn doorlopen. Er zijn 157 hints geopend. De ingestelde fout per ronde leidde tot de verwachte tweede kans en eindscore. Testbewijs is afzonderlijk geleverd als 30A-praktijkcontrole.zip, met meetlog, 158 toestandbeelden, 36 opnamen tijdens afspelen en de rondes per breedte.

De eigen tests en alle zeven productietechniektests slagen. Samen met de oefenmotortests slagen 13 van de 14 tests. Alleen de hierboven beschreven fout bij Vacuümtechniek blijft over. De basiscontrole van 601 HTML-bestanden meldt geen fouten en één bestaande waarschuwing bij Topografie. Geen gedeelde bestanden aangepast. Integratie en de centrale registratie blijven bij sessie 31.
