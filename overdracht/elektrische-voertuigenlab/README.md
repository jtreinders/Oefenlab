# Elektrische-voertuigenlab

Sessie 9, cluster I van [werkplan #1290](https://github.com/jtreinders/Oefenlab/issues/1290). De [leerlingingang](../../site/techniek/elektrische-voertuigenlab/index.html) opent in **Vrij proberen**. Elk onderdeel heeft de URL-werkvormen `/vrij`, `/uitleg` en `/oefenen`. Vmbo-leerlingen beginnen met onderdelen, oorzaak en gevolg. Mbo rekent verder met vermogen, lading en energie. Hbo-opgaven behandelen onder meer ketenrendement, vermogensroutes en modelgrenzen.

## Realisatie en modelgrenzen

| Module | Realisatie en gerichte controle | Modelgrenzen en waar op te letten |
| --- | --- | --- |
| [Elektrische aandrijflijn](../../site/techniek/elektrische-voertuigenlab/#aandrijving/vrij) | Voertuigdoorsnede met accupakket, inverter, motor, tandwielkast en draaiende wielen. Vier rijprofielen met pauze, tempo en meetcursor. Snelheid, koppel, toerental, vermogens en energie volgen dezelfde klok. De test vergelijkt 6 : 1 en 17 : 1, de toerentalgrens en de drie ketenrendementen. | Vaste deelrendementen, één aangedreven as en één reductie. Geen schakeltransiënten of motorkaart. Een korte sprint illustreert de grens, zonder een specifiek automodel na te bootsen. |
| [Accupakket](../../site/techniek/elektrische-voertuigenlab/#accupakket/vrij) | Regel celspanning, Ah, S, P en stroom. Zie seriegroepen, stroomverdeling, klemspanning en verlieswarmte. Vergelijk 96S4P met 48S8P en lees spanning en vermogen af bij verschillende stromen. Tests controleren gelijke nominale energie, stroomdeling en vermogensbalans. | De cellen zijn gelijk en hebben een vaste interne weerstand. Pakket-energie is de nominale benadering V × Ah. De grafiek voorspelt geen celchemie, veroudering of veilige bedrijfsstromen. |
| [Batterijmanagementsysteem](../../site/techniek/elektrische-voertuigenlab/#bms/vrij) | Zes bewaakte seriegroepen met SOC, spanning en temperatuur per groep. Laad, ontlaad of rust vijftien minuten en wissel passief balanceren. Meet spreiding, lading door het relais en warmte in de balanceertakken. Tests controleren 12 → 10 procentpunt in de rustproef, beveiligingen en vergrendeling van een fout. | Kleine 3 Ah-onderwijsopstelling met eenvoudige rustspanningscurve, geleiding en warmteafvoer. Beveiligingsdrempels zijn voorbeeldwaarden. Het BMS in de proef is afzonderlijk van de geaggregeerde laadgrens in de rijcyclus. |
| [Regeneratief remmen](../../site/techniek/elektrische-voertuigenlab/#regen/vrij) | Remproef met omkerende pijlen, schijfrem, werkelijke en gevraagde snelheid en actieve begrenzing. Meet wielremvraag, busvermogen, schijfwarmte en energie daadwerkelijk opgeslagen door remmen. Tests vergelijken aan/uit, bijna vol, koud en glad. | Vaste voorasfractie van de beschikbare bandkracht en een illustratieve ladingslimiet per temperatuur en SOC. Geen ABS, remdrukregeling of dynamische aslast. Het hulpverbruik gebruikt een deel van de energie op de bus tijdens het remmen. |
| [Actieradius](../../site/techniek/elektrische-voertuigenlab/#actieradius/vrij) | Stel snelheid, massa, Cw × A, rolweerstand, temperatuur, verwarming, accugrootte en begin-SOC in. Vergelijk de bijdragen aan kWh/100 km over 30–130 km/h met een aparte gemeten rijcyclus inclusief stops. Tests controleren v², v³, de directe gevolgen van verwarming en de afwijzing van een onhaalbare snelheid. | Stationair verbruik en rijcyclus zijn verschillende proeven. Vlakke weg en vaste luchtdruk, temperatuur en waarden voor rolweerstand en rendement. Geen wind, helling, veroudering, accuverwarming of koudverlies in beschikbare kWh. |
| [Hybride aandrijving](../../site/techniek/elektrische-voertuigenlab/#hybride/vrij) | Vergelijk een seriehybride, een parallelhybride en een parallelle plug-in met dezelfde doelsnelheid. Schakel de getoonde topologie en lees brandstof, netto accuverandering, eind-SOC en afstand tegelijk af. Tests controleren de mechanische route, de elektrische generatorroute en de inschakeling van de plug-inbrandstofmotor bij lage SOC. | Illustratieve vermogensgrenzen, twee SOC-drempels, geen startverlies of motor-/versnellingskaarten. Een plug-in kan ook een andere topologie hebben. Liter is berekend uit 8,8 kWh/l. Elektriciteit wordt aan de accu gemeten, zonder laadpaalverlies of levenscyclusanalyse. |

De rijrekenkern integreert met stappen van één seconde en gebruikt de gemiddelde snelheid per stap. De bandkracht volgt uit de snelheidsvraag, luchtweerstand en rolweerstand. Grip, koppel, vermogen en toerental begrenzen de haalbare snelheid. De energiebalans sluit brandstof- plus netto accu-energie aan op beweging, weerstanden, schijfremmen, hulpverbruik en omzettingsverlies. Een bewaarde momentmeting kan per proef naast de huidige waarden staan. Simulatorinstellingen, uitlegmomenten en een lopende oefenronde blijven tijdens werkvormwissels beschikbaar. Het beste oefenresultaat is lokaal opgeslagen.

## Samenhang en statusvoorstel

De inventarisatie omvatte beide centrale ideeënregisters, het mbo/hbo-techniekregister, de actuele broncode, open PR’s, relevante remote branches en overdrachten. De rekenkern hergebruikt de toerentalconversie uit Elektromotorlab en de koppelverhouding uit Overbrengingen. Elektrochemielab houdt de ingang voor celchemie. [Autotechnieklab #1298](https://github.com/jtreinders/Oefenlab/pull/1298) houdt de ingang voor ABS, ESP en fysieke remsystemen. [Elektriciteitsnetlab #1299](https://github.com/jtreinders/Oefenlab/pull/1299) behandelt netaansluiting en laadpaal. [Duurzame-energielab #1301](https://github.com/jtreinders/Oefenlab/pull/1301) behandelt de accu als stationaire energieopslag. De net- en opslagproeven zijn geen afhankelijkheid van dit lab.

| ID | Voorgestelde status en verwijzing in de integratie-PR |
| --- | --- |
| T-017 | Gerealiseerd · `techniek/elektrische-voertuigenlab/#hybride/vrij`. Cluster U kan voor de hybride aandrijving naar deze uitwerking verwijzen. |
| T-018 | Gerealiseerd · `techniek/elektrische-voertuigenlab/#regen/vrij`. |
| T-087 | Gerealiseerd · `techniek/elektrische-voertuigenlab/#accupakket/vrij` en `#bms/vrij`. Voeg het afzonderlijke stationaire voorbeeld uit #1301 desgewenst als tweede context toe aan hetzelfde ID. |
| T-139 | Gerealiseerd · `techniek/elektrische-voertuigenlab/#aandrijving/vrij`, met `#actieradius/vrij` als toepassing. |
| #1290 cluster I | Zes modules gerealiseerd op `codex/elektrische-voertuigenlab`. Koppel de implementatie-PR aan de vier T-ID’s. De actieradius heeft geen afzonderlijke registerregel nodig. Het register voor nieuwe labs bevat geen bestaand I-ID voor dit cluster. |

### Catalogusvoorstel

Gebruik het bestaande techniekonderwerp `motoren`. De kaart gebruikt de status **In ontwikkeling** totdat JT vrijgeeft. Kopieer [de 480 × 240 uitsnede](../../site/techniek/elektrische-voertuigenlab/tegel.jpg) naar `site/img/elektrische-voertuigenlab.jpg`.

```js
{
  vak: "techniek", onderwerp: "motoren",
  titel: "Elektrische-voertuigenlab", soort: "Lab",
  schooltype: "vmbo", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  tekst: "Volg energie van accu tot wiel en onderzoek remenergie, actieradius en hybride aandrijving.",
  zoektekst: "Onderzoek elektrische aandrijving, serie-parallel accupakketten, batterijmanagement, regeneratief remmen, actieradius en hybride topologieën. Voor vmbo, mbo en verdieping op hbo-niveau.",
  plaatje: "img/elektrische-voertuigenlab.jpg",
  bestand: "techniek/elektrische-voertuigenlab/"
}
```

Genereer bij integratie de sitemap en de bijbehorende canonical voor deze labpagina, samen met **Over dit onderdeel**, via `tools/vindbaarheid_site.py` en `tools/over_onderdeel.py`. Neem [het logboekconcept](logboek-voorstel.json) over in `overdracht/logboek.json` met de implementatie-PR en integratie-PR bij `prs`. Registreer een eventuele *Zo leer je dit*-ingang pas wanneer de passende Toetslab-bank en leerdoelen bestaan.

## Verificatie

```sh
node --test bronnen/elektrische-voertuigenlab/tests/model.test.mjs
python3 tools/controleer.py
python3 -m http.server 3000 --bind 0.0.0.0 --directory site
# Tweede terminal
python3 bronnen/elektrische-voertuigenlab/tests/browser.py --chromium /usr/bin/chromium
```

De tien modeltests dekken de voorbeelden, energiebalans per seconde bij uiterste instellingen en alle opgavenvarianten. De Chromium-proef doorloopt alle zes modules en drie werkvormen op 1280, 390 en 320 px. De proef controleert afspelen, pauzeren, toetsenbord, vergelijking, foutfeedback, een volledige oefenronde, voortgang na herladen, verminderde beweging en geblokkeerde opslag. Axe controleert vier representatieve schermen. De algemene sitecontrole meldde de bestaande waarschuwing voor Stereolab.

Vakcollegiale en leerlingvalidatie, Safari/WebKit, fysieke telefoons en een handmatige schermlezertest staan nog open. De cijfers, foutdrempels en rijprofielen zijn leswaarden. Bronnen en modulegrenzen staan ook onder **Voor de docent**.
