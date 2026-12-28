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
- [x] De pers levert aan het rek. Afkeur verlaat de telling goede stuks. Afname en bevoorrading zijn discrete gebeurtenissen. Geen vloeistoffen of kleppen.
- [x] Rek en product gebruiken dezelfde plaatsfunctie. Oranje grondstof, groen product, rode afkeur. Snijvermogen is een meetwaarde, geen materiaalroute.
- [x] Model en beeld delen de tijd. Een dienst duurt 60 modelminuten. Trilling begint bij 11 cycli, afkeur bij 13 en breuk na 14. Dat is een hypothese om oorzaken te onderzoeken. Geen diagnose op sensordata. Speling is uitvergroot.
- [ ] Volledige overgangsdekking blijft open. De tests bestrijken onderstaande selectie.
- [ ] Chromium is automatisch bediend en beelden zijn beoordeeld. Geen volledige handmatige beoordeling tijdens alle bewegingen. Daarom geen nieuwe volledige acceptatie. Vervolg bij techniekwerkplan #1290.

## Bronnen en herhaling

- T-217/218 en 226/227 gebruiken maatverschillen en een eigen montagescenario. T-219–221 volgen de [bronnen over verspaning](../verspaningslab.md) en de benadering van een cirkelboog voor het voedingsprofiel.
- T-222/223 en 225 gebruiken de [fabricagebronnen](../fabricagelab.md). Index en scores zijn lesaannames.
- T-236/237 volgen [NIST Process Monitoring and Control](https://www.itl.nist.gov/div898/handbook/pmc/pmc.htm). T-238/239 bouwen voort op [Productielab](../productielab.md). T-240/241 gebruiken [Lean Enterprise Institute, Kanban](https://www.lean.org/lexicon-terms/kanban/) en aantallenbehoud. T-242 gebruikt [ASQ, FMEA](https://asq.org/quality-resources/fmea).

Voer vanuit de hoofdmap `node overdracht/sessie-30a-techniek/test.mjs` uit. De 2196 tijdstippen toetsen beginvoorraad + ontvangst = verbruik + eindvoorraad, kaartlimiet, klantvraag en productie. De standaarddienst verwerkt 42 stuks met 3 afkeur. De standaardkaart heeft 13 afwijkende stuks, 3 signalen en risicogetal 140. De snijproef bij 0,2 mm/omw en 2 mm geeft 720 N en 1,2 kW bij 100 m/min.

Start `python3 -m http.server 8000 -d site` en voer `python3 overdracht/sessie-30a-techniek/browser.py` uit met Playwright en Chromium. De beelden komen buiten de repository in [de lokale bewijsmap](file:///tmp/beelden30a/).

## Resultaten

Eigen tests geslaagd. De oefenmotor genereert respectievelijk 53, 13 en 18 modelsjablonen bij Kanban, Regelkaart en Ontwerp voor montage. Chromium doorliep alle drie tabbladen op 390 en 1280 px in die drie proeven en in Snijgereedschappen, FDM, Spuitgieten en Productiemethode. Geen paginafout, HTTP-fout of horizontale overloop geregistreerd. De SVG veranderde tijdens afspelen, behalve bij de statische methodevergelijking. De schermbeelden zijn apart bewaard als 30A-beelden.zip. Volledige oefenrondes en toetsing op een fysieke telefoon blijven open.

Alle zeven tests van productietechniek slagen. Samen met oefenen-techniek slagen 12 van de 14 tests. De overige twee raken bestaande code. Vacuümtechniek heeft 11 in plaats van 12 modelvragen (#2668). Bij Warmtebehandeling bevat de gegenereerde hint “bovenkant” de tekenreeks “oven” (#2650). Integratievoorstel voor de gedeelde motor of test is om op hele woorden te toetsen. Geen wijzigingen in die onderdelen. De gezamenlijke controle met python3 tools/controleer.py meldt geen fouten bij 601 HTML-bestanden en één waarschuwing voor Uitleg bij topografie.
