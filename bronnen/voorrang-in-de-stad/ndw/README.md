# NDW verkeersdrukteadapter – proef, nog niet live

Een eenvoudige spelstand **Actuele verkeersdrukte (schatting)** is haalbaar met
[NDW Snelheden en intensiteiten](https://docs.ndw.nu/producten/snelhedenenintensiteiten/).
Niet hetzelfde als individuele voertuigen volgen; bestaande gegenereerde verkeersdeelnemers
blijven fictief. Bron: NDW open data, [CC0 1.0 en voorwaarden](https://docs.ndw.nu/algemeen/data-gebruiksvoorwaarden/).
DATEX II 3.6 gebruiken; de oude 2.3-feed verdwijnt 9 februari 2027.

## Eenmalig draaien

```sh
python -m venv .venv
. .venv/bin/activate
pip install 'shapely>=2,<3' 'pyproj>=3,<4'
curl --fail --max-time 60 -o meetgegevens.xml.gz https://opendata.ndw.nu/snelheden_en_intensiteiten_meetgegevens_en_configuratie_meetlocaties.xml.gz
python ndw_drukte.py --feed meetgegevens.xml.gz \
  --kaart Groningen=/pad/groningen/net.bin \
  --kaart Utrecht=/pad/utrecht/net.bin \
  --kaart Amsterdam=/pad/amsterdam/net.bin \
  --output drukte-cache.json
python -m unittest -v test_ndw_drukte.py
```

Bestaande netten blijven ongewijzigd. Geografisch matchen op echte getekende blokken
(RD), maximaal 20 meter van een rijbaan en maximaal 45° rijrichtingverschil;
eenrichtingsverkeer respecteren. Meetlocaties met dubbelzinnige classificatie
tussen wegtypen worden overgeslagen. NWB-afgeleide classificatie: HR bij
70+ km/u is snelweg/ring/snelle hoofdrijbaan, niet per se een officiële autosnelweg.
Andere HR/NRB/RB met >=40 km/u is hoofdweg; ERF en RB met 15/30 km/u is wijkweg.
Onbekende snelheidsklassen niet gokken. Een meetpunt bij een kruising kan nog
steeds verkeerd geprojecteerd zijn; geen lane-by-lane aansturing of route-informatie.

Alleen metingen van 60 seconden voor alle voertuigen accepteren. Geen voertuigcategorieën
optellen bovenop die totalen. Verifieer configuratieversie, meettijd en richting;
afwijkend opgegeven kwaliteit <80% wegfilteren. Ontbrekende kwaliteitswaarde
is onbekend, geen claim van 100%. Negatieve meetdata, oude/te toekomstige data en
een onjuiste ontbrekende rijstrook niet interpreteren als nul. Een echte gemeten
flow nul is geldig indien alle gedeclareerde rijstroken geldig nul melden of
een expliciet totaal van nul. Bij positieve flow is geldige snelheid vereist.
Geen observatie per losse auto opslaan of teruggeven.

### Verklarende spelheuristiek (geen verkeerskundige capaciteit of officiële filemeting)

| Wegtype | rustig bij <= | druk bij >= | alternatief druktecriterium |
|---|---:|---:|---:|
| snelweg/ring | 400 | 1200 | >=25 voertuigen/km/rijstrook |
| hoofdweg | 180 | 600 | >=22 |
| wijkweg | 60 | 240 | >=16 |

Intensiteit is voertuigen/uur/rijstrook, niet het aantal in één minuut.
Bij voldoende flow kan een grote schatting flow/snelheid duiden op drukte.
Lage snelheid alleen betekent geen file (bijv. rood licht).
De banden zijn transparante, voorlopige simulatorinstellingen, niet gekalibreerd
op een historisch referentieprofiel en niet bedoeld voor buiten het spel.
Voor een structurele versie: vergelijk per sensor met historische tijdstip/dag/wegtype
baseline, gedurende meerdere weken; controleer bijzondere dagen, evenementen,
vakanties en verschillen tussen meetleveranciers. Dit hoeft de eenvoudige
manuele standen niet in de weg te staan.

Gelijke weging van mediane 500m-cellen beperkt het gewicht van clusters
sensoren. Een schatting verschijnt pas bij >=3 meetlocaties over >=3 cellen;
redelijk vertrouwen pas bij >=10 cellen en voldoende actieve sensors.
**Geen data is geen rustig verkeer.** Schatting is alleen voor de gemeten wegen,
niet voor alle straten. Wijkdekking is in deze proef onvoldoende.

## Werkelijke momentopname

`momentopname.json` is de reproduceerbare **historische testuitkomst**, geen live
datafile. 29 december 2026 14:21 CET gepubliceerd, metingen 14:18–14:19 CET.
20.770 landelijke meetlocaties, 17.305 geaccepteerde observaties in de eerste
proef; 3,3 MB gzip, 234 MB uitgepakt, via begrensde streaming verwerkt.
SHA256 gzip: `3bf5488b5d46a0bc70aea36abb20f830818acb751bd1afa9890b9afb80cd4ef4`.
Definitieve parse plus geografische koppeling duurde 12 seconden. JSON 3770 bytes, vervalt 14:23 CET (oudste bruikbare metingen + 5 minuten).

| Gebied | snelweg/ring (bruikbaar) | hoofdweg | wijkweg |
|---|---|---|---|
| Groningen | 205 normaal | 75 normaal | 4 onvoldoende |
| Utrecht | 162 normaal | 13 rustig (beperkt) | 3 onvoldoende |
| Amsterdam | 424 normaal | 12 normaal (beperkt) | 0 onvoldoende |

## Later aansluiten: centrale cache, niet elke leerling een feed laten laden

- Een eigen server-proces/cron haalt éénmaal centraal de NDW-feed op. Een
  productievariant gebruikt de aparte configuratie en meetdata om bandbreedte
  te beperken; hieronder URLs. Configuratie cachen en periodiek vervangen
  (bijv. 15–60 minuten; bij versie-mismatch direct verversen), metingen ongeveer
  iedere 1–2 minuten afhankelijk van gemeten versheid. De parser accepteert
  `--config configuratie.xml.gz --feed metingen.xml.gz`, of de gecombineerde feed.
- Plan een bestandsslot voor de job, download in tijdelijke file met maximaal
  60s timeout en bestandsgroottelimiet; bij mislukking vorige cache niet
  overschrijven. De vorige cache vervalt vanzelf. Geen ruwe meetsensoren,
  cookies, leerlingdata of persoonlijke gegevens in de webcache.
- Optimalisatie voor serverbelasting: stabiele meetlocatie→spelcategorie-koppeling
  vooraf berekenen en cachen op bronconfiguratie + net.bin SHA256; alleen
  metingen telkens herverwerken. Deze eerste proef herberekent die koppeling.
- Schrijf één atomair JSON-bestand (hier ~4 kB; standaard mode 0644).
  JSON-schema: `schema.json`. Serve vanaf eigen domein (same-origin),
  Cache-Control max-age 30–60s of ETag. Een gedeelde backend cron of cache
  moet apart worden geregeld; GitHub Actions-interval alleen is niet voldoende voor
  een continue minutedienst. Gebruik de bestaande GitOps route voor de bron,
  niet grote NDW bestanden in de repository.
- NDW configuratie:
  https://opendata.ndw.nu/snelheden_en_intensiteiten_configuratie_meetlocaties.xml.gz
- NDW metingen:
  https://opendata.ndw.nu/snelheden_en_intensiteiten_meetgegevens.xml.gz
- Interface: bestaande handmatige **Rustig / Normaal / Druk** blijft altijd
  beschikbaar. Optioneel **Actuele drukte (schatting)**. Gebruik uitsluitend
  schema 1, juiste kaartnaam en wegtype, geldige tijdstempels. Controleer
  `Date.now() <= Date.parse(vervaltOp)`, bronpublicatie en meetdata niet in de
  toekomst, en zorg dat `status === "geschat"` én drukte één van de drie
  bekende labels is. Bij null, stale, verzoekfout of onbekende kaart gebruik
  bestaande normale/manuele simulatie; laat zien “Geen actuele gegevens voor
  deze wegen”. Niet automatisch alle kaartwegen rustig maken.
- Toon *“Geschat met NDW-data, [lokale meettijd]; [aantal] meetlocaties,
  [beperkt/redelijk] vertrouwen”*. Geen garantie of navigatieadvies in het echt.
  Bij beperkte wijkdekking laat de bestaande simulatiestand wijkverkeer regelen.
- Koppel uitsluitend nieuwe spawnfrequentie aan rustige/normale/drukke standen
  (bijvoorbeeld bestaande caps ×0,65/1/1,4, rustig afbouwen); nooit bestaande
  auto's plots laten verdwijnen, remweg of voorrang veranderen. UI-integratie
  is apart werk en wordt hier niet live gezet.

Geen backend uitgezet, geen runtime of publicatieworkflow aangepast.
