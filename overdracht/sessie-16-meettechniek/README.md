# Sessie 16 · Industriële-meettechnieklab

Werkpakket O uit [#1290](https://github.com/jtreinders/Oefenlab/issues/1290), in [PR #1342](https://github.com/jtreinders/Oefenlab/pull/1342) op `codex/industriele-meettechniek`. Start in de [virtuele meetwerkplaats](../../site/techniek/industriele-meettechniek/index.html), via HTTP. De twaalf gevraagde modules en de aanvullende analyseproef zijn aanwezig. Vrij proberen is de startwerkvorm. Uitleg volgt per module de gekozen doorsneden. Oefenen heeft rondes van zes vragen, vakspecifieke feedback en niveaugebonden berekeningen voor vmbo, mbo en hbo.

## Afbakening en hergebruik

Main was `518bcc63` bij de intake en `95c043f4` bij de eindcontrole. Open PR’s en de gepubliceerde Codex- en Claude-branches zijn geïnventariseerd. [Sessie 15, PR #1312](https://github.com/jtreinders/Oefenlab/pull/1312), gebruikt debiet, druk, temperatuur en niveau in een productieproces. Die PR blijft verantwoordelijk voor procesfasen en fabrieksbalansen. Sessie 16 behandelt aansluitingen, ruwe sensorgrootheden, vergelijking, instrumentinstellingen en meetkwaliteit op een eigen recirculatieopstelling.

- De eerste-orde staprespons komt uit de bestaande rekenkern van Regeltechnieklab. De nieuwe opstelling gebruikt die respons met afzonderlijke tijdconstanten voor sensorvertraging en klepaandrijving.
- De digitale schakelproef gebruikt de ladder-scan uit PLC-lab. De oefeninvoer hergebruikt de Nederlandse getalinvoer uit dezelfde kern.
- Meetlab verwerkt scheikundige meetreeksen. Het bestaande Schakelingenlab is de ingang voor het bouwen van vrije schakelingen. Beide staan als vervolg bij de werkplaats. Hun implementaties zijn gekoppeld aan hun eigen pagina.
- Geluid heeft een oscilloscoop voor akoestiek. Vermogenselektronicalab plot berekende schakelgrootheden. Dit lab voegt een aparte tweekanaalsinstrumentproef met tijd/div, V/div, triggerkanaal, flank, niveau en instelbaar faseverschil toe.
- Storingsdiagnoselab blijft de ingang voor storingen over verschillende disciplines. Deze sessie voegt instelbaar instrumentgedrag toe op dezelfde proefinstallatie.

## Proeven en modelgrenzen

| Module | Beschikbare proef |
| --- | --- |
| [Drukmeting](../../site/techniek/industriele-meettechniek/index.html#druk/vrij) | U-buis, Bourdonbuis en membraan. Kies zuig- of perspoort en vergelijk met vacuüm, omgeving of de andere aftap. |
| [Temperatuurmeting](../../site/techniek/industriele-meettechniek/index.html#temperatuur/vrij) | Thermokoppel, Pt100, NTC en IR. Vergelijk koude-lascompensatie, draadweerstand, emissiviteit, temperatuursprong en tijdconstante. |
| [Debietmeting](../../site/techniek/industriele-meettechniek/index.html#debiet/vrij) | Venturi, meetflens, rotameter, magneettoestel en Coriolis. Vergelijk drukverschil, dichtheidsafhankelijkheid, geleidbaarheid en massadebiet. |
| [Niveaumeting](../../site/techniek/industriele-meettechniek/index.html#niveau/vrij) | Vlotter, hydrostatisch, ultrasoon en radar. Stel peil, dichtheid en geluidssnelheid in en onderzoek de blinde zone. |
| [Kracht en massa](../../site/techniek/industriele-meettechniek/index.html#kracht/vrij) | Rekstrookjes, loadcell en volledige Wheatstonebrug. Lees kracht, massa, rek, mV/V en mV af. |
| [Positiemeting](../../site/techniek/industriele-meettechniek/index.html#positie/vrij) | Potentiometer, inductief, capacitief en Hall. Verschuif het doel, wissel materiaal en onderzoek de schakeldrempel. |
| [Encoders](../../site/techniek/industriele-meettechniek/index.html#encoders/vrij) | A/B/Z, teller op nul, graycode, pulsfrequentie, flankresolutie en omkeerbare draairichting. |
| [Trilling](../../site/techniek/industriele-meettechniek/index.html#trilling/vrij) | Accelerometer, stationaire onbalansrespons rond resonantie, tijdsignaal en eenzijdige DFT met 1 Hz-bandbreedte. |
| [Oscilloscoop](../../site/techniek/industriele-meettechniek/index.html#scope/vrij) | Twee kanalen, vier golfvormen, schaalinstellingen, flanktrigger en instelbaar faseverschil. |
| [Industriële signalen](../../site/techniek/industriele-meettechniek/index.html#signaal/vrij) | 4–20 mA, 0–10 V, één digitale PLC-ingang, transmitterbereik en meetweerstand. |
| [Kalibratie](../../site/techniek/industriele-meettechniek/index.html#kalibratie/vrij) | Meetpunten met referentiedruk. Gemiddelde afwijking, maximale fout, herhaalbaarheid, hysterese en uitgebreide onzekerheid. Nulcorrectie is een afzonderlijke handeling. |
| [P&ID](../../site/techniek/industriele-meettechniek/index.html#pid/vrij) | Zeven interactieve tags, proces- en signaallijnen, debietmeetkring, handbediening, automatisch setpoint en sensoruitval. |
| [Analyse en optische afstand](../../site/techniek/industriele-meettechniek/index.html#analyse/vrij) | Spectrofotometer met cuvet, pH met glaselektrode, geleidbaarheid met temperatuurcompensatie en optische looptijdmeting. |

De opstelling gebruikt een stationaire pomp- en leidingkarakteristiek per tijdstap. De leerling stelt het peil, de dichtheid, het toerental en de temperatuur in. Het Regeltechnieklab blijft de ingang voor de dynamische tankbalans. De draairichtinginstelling werkt op de asmeting. De pompkarakteristiek hangt in deze proef af van de grootte van het toerental.

Ruis, τ, nulafwijking, drift, hysterese, resolutie en storingen zijn per instrument afzonderlijk instelbaar. Voor twee meetprincipes in dezelfde grootheid kunnen twee aanwijzingen naast elkaar in een trend en meetreeks. Leg ruwe omzettingen vast en download de reeks als CSV. De ruwe signalen tonen de ideale omzetting. De gekozen sensorafwijkingen werken op de aanwijzing. Oefenvoortgang wordt lokaal bewaard. Procesinstellingen en een lopende ronde blijven in het geheugen bij wisselen binnen de pagina. Meetreeksen zijn in deze versie sessiegebonden.

Kalibratie schat de herhaalspreiding binnen gelijke referentie en benaderrichting. Hysterese gebruikt het grootste verschil tussen de gemiddelden van de oplopende en aflopende series. De weergegeven U combineert herhaalspreiding en kwantisatieresolutie bij een ideale referentie, met dekkingsfactor 2. Het is een voorbeeldbudget voor één aanwijzing. Drift en bias vragen een aparte beoordeling. De kaders **Voor de docent** en **Uitleg** bevatten per module modelgrenzen en bronnen.

## Registratievoorstel

Voeg dit object toe aan `site/onderdelen.js` onder het bestaande onderwerp **Techniek → Mechatronica**. Kopieer het meegeleverde [tegelbeeld 480 × 240](../../site/techniek/industriele-meettechniek/tegel.jpg) naar `site/img/industriele-meettechniek.jpg`.

```js
{
  vak: "techniek", onderwerp: "mechatronica",
  titel: "Industriële-meettechnieklab",
  schooltype: "beide", hogeronderwijs: true, bouw: "geen", kwaliteitsstatus: "ontwikkeling",
  soort: "Lab",
  tekst: "Sluit sensoren aan, vergelijk meetwaarden en zoek storingen in een virtuele meetwerkplaats.",
  zoektekst: "Industriële meettechniek voor vmbo, mbo en hbo. Druk, temperatuur, debiet, niveau, kracht, positie, encoders, trillingen, oscilloscoop, 4–20 mA, 0–10 V, kalibratie, meetonzekerheid, P&ID, spectrofotometrie, pH, geleidbaarheid en optische afstand.",
  plaatje: "img/industriele-meettechniek.jpg",
  bestand: "techniek/industriele-meettechniek/"
}
```

Neem het bericht [`industriele-meettechniek-nieuw`](logboek-voorstel.json) bij de integratie op in de centrale redactiebron. Als deze ingang wordt geïndexeerd, voeg de canonical `https://jtreinders.nl/techniek/industriele-meettechniek/index.html` toe aan het lab en registreer die URL in `site/sitemap.xml` in dezelfde integratie-PR.

### Ideeënregister

Behoud de bestaande verwijzingen naar andere labs bij de volgende aanvullingen. Stem de dubbele verwijzingen voor T-156, T-159, T-160, T-229 en T-230 samen af met [PR #1312](https://github.com/jtreinders/Oefenlab/pull/1312). Het register Nieuwe labs kent hiervoor geen eigen I-ID.

| Register | ID | Voorgestelde status en omschrijving |
| --- | --- | --- |
| Techniek | T-099 | In ontwikkeling. Inductief, capacitief, Hall en potentiometer in [Positie](../../site/techniek/industriele-meettechniek/index.html#positie/vrij), optische looptijd in [Analyse](../../site/techniek/industriele-meettechniek/index.html#analyse/vrij). |
| Techniek | T-102 | In ontwikkeling. Incrementeel, absoluut, graycode, toerental en richting in [Encoders](../../site/techniek/industriele-meettechniek/index.html#encoders/vrij). |
| Techniek | T-103 | In ontwikkeling. Tweekanaalsinstrument met schaal, flanktrigger en fase in [Oscilloscoop](../../site/techniek/industriele-meettechniek/index.html#scope/vrij). |
| Techniek | T-156 | Van deels naar in ontwikkeling. Vijf meetprincipes in [Debiet](../../site/techniek/industriele-meettechniek/index.html#debiet/vrij). |
| Techniek | T-159 | Deels. Instrumentuitval, vastlopen, afwijkingen en meetkwaliteit in de [meetwerkplaats](../../site/techniek/industriele-meettechniek/index.html). |
| Techniek | T-160 | In ontwikkeling. Tags, lijnen en werkende kring in [P&ID](../../site/techniek/industriele-meettechniek/index.html#pid/vrij). |
| Techniek curriculum mbo–hbo | T-204 | In ontwikkeling, bestaande status. Voeg temperatuurstap met instelbare sensorsnelheid toe in [Temperatuur](../../site/techniek/industriele-meettechniek/index.html#temperatuur/vrij). |
| Techniek curriculum mbo–hbo | T-215 | In ontwikkeling, bestaande status. Voeg instelbare ruis, kwantisatie en vertraging toe in de [meetwerkplaats](../../site/techniek/industriele-meettechniek/index.html). |
| Techniek curriculum mbo–hbo | T-216 | In ontwikkeling. Herhaalseries, hysteresetoets en onzekerheidsbudget in [Kalibratie](../../site/techniek/industriele-meettechniek/index.html#kalibratie/vrij). |
| Techniek curriculum mbo–hbo | T-229 | In ontwikkeling, bestaande status. Voeg debietregeling met wegvallende meting toe in [P&ID](../../site/techniek/industriele-meettechniek/index.html#pid/vrij). |
| Techniek curriculum mbo–hbo | T-230 | Deels. Een vooraf opgebouwde kring kan via tags, setpoint en installatiebeeld worden onderzocht in [P&ID](../../site/techniek/industriele-meettechniek/index.html#pid/vrij). De leerling bouwt geen eigen P&ID. |

## Verificatie

- `node --test bronnen/industriele-meettechniek/model.test.mjs` — 15 gerichte tests, inclusief drukreferenties, meetbereiken, koudelascompensatie, blinde zone, kwadratuur, Graycode, DFT, schaling, storingen, onzekerheid en regelkring.
- [Browserproef](../../bronnen/industriele-meettechniek/browser.py) — Chromium 1280 × 900 en aanraakbediening op 390 en 320 px. Controleert tabnavigatie, modules, instrumentvarianten, meetreeks, nulcorrectie, trigger, P&ID-tags, tolerante decimale invoer en gebruik bij geblokkeerde opslag. Axe-core op de vrije werkvorm en controle op netwerk- en consolefouten.
- `python3 tools/controleer.py` — algemene repositorycontrole.
- [Screenshots](../../bronnen/industriele-meettechniek/beelden) — drukmeting, debietmeting met twee instrumenten, oscilloscoop, P&ID en radarniveaumeting op telefoon.

De browserproeven gebruiken gesimuleerde schermen. Praktijkvalidatie met leerlingen en een handmatige schermlezertest en Safari-proef vallen buiten deze ronde. De doorsneden gebruiken technische vergrotingen. De meetketens gebruiken onderwijsparameters zonder kalibratie tegen echte apparaten.
