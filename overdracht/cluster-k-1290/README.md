# Cluster K · Hijstechnieklab

Sessie 11 van [werkplan #1290](https://github.com/jtreinders/Oefenlab/issues/1290), branch `codex/hijstechnieklab`, gebouwd op `a26cf6ed`. De [labingang](../../site/techniek/hijstechnieklab/index.html) opent in **Vrij proberen**. De deeplinks hieronder openen een afzonderlijke module. Vervang `/vrij` door `/uitleg` of `/oefen` om een werkvorm te kiezen.

## Leerlingroutes

- **Vrij proberen** laat leerlingen opstellingen instellen, lasten omhoog en omlaag bewegen en binnen één module een meting bewaren om een tweede stand te vergelijken. De doorsneden, krachtlaag, meetwaarden en grafieken gebruiken dezelfde modeluitkomst. De grafiek heeft ook een tabel. Kranen hebben een virtueel lastdiagram met de kleinste van de berekende kantelgrens en een fictieve buiggrens.
- **Uitleg** heeft per module twee reeksen met elk drie stappen. De stappen sturen de opstelling en beweging aan. De speler heeft pauze, opnieuw afspelen en een eindstand bij verminderde beweging.
- **Oefenen** heeft vijf routes met zes opdrachten per ronde. Rekenopdrachten wisselen af met opdrachten waarin leerlingen een opstelling afstellen. Feedback geeft de berekening of reden, en de hulp reageert op de antwoorden. Vijf van zes in één keer goed geldt als beheerst. Vrije instellingen en een lopende ronde blijven bewaard bij het wisselen van werkvorm. Beheersing wordt lokaal opgeslagen.

## Inventarisatie en statusvoorstel

Beide ideeënregisters, de aanvullende mbo/hbo-inventarisatie, bestaande code, open PR's en actieve branches zijn gecontroleerd. Het register voor nieuwe labs bevat geen I-ID voor hijstechniek. Het technische register koppelt T-113 t/m T-115 aan het werkpakket. De bestaande vrijgegeven praktijkoverdracht en de modelcode van Hefbomen en katrollen beschrijven ideale takels met `g = 10 N/kg`. Hijstechnieklab sluit daarop aan met `g = 9,81 m/s²`, een rendement voor de hele takel en een vergelijking tussen kracht, kabelweg en arbeid. Die uitbreiding gebruikt een eigen model omdat de rekenkern van het bestaande lab in de gepubliceerde pagina is ingebouwd. De lier importeert de rekenfuncties voor toerental, koppel en vermogen direct uit Overbrengingen. Hydraulieklab behandelt de kracht van een cilinder, terwijl de mobiele kraan de geometrie en stabiliteit van de machine onderzoekt.

| Register | Voorgestelde status en ingang |
| --- | --- |
| T-113 · Hijskraan en stabiliteit | Gerealiseerd in deze PR als [Torenkraan](../../site/techniek/hijstechnieklab/index.html#tower/vrij) en [Mobiele telescoopkraan](../../site/techniek/hijstechnieklab/index.html#mobile/vrij). |
| T-114 · Katrollen en takels | Gerealiseerd in deze PR als [Takels en katrollen](../../site/techniek/hijstechnieklab/index.html#hoist/vrij). Aanvullend op [Hefbomen en katrollen](../../site/natuurkunde/hefbomen-katrollen.html). |
| T-115 · Bouwlift | Gerealiseerd in deze PR als [Bouwlift en personenlift](../../site/techniek/hijstechnieklab/index.html#lift/vrij). |
| Lieren | Gerealiseerd in deze PR als [Lieren](../../site/techniek/hijstechnieklab/index.html#winch/vrij). Het register heeft hiervoor geen apart ID. |
| Personenlift | Gerealiseerd binnen de liftenmodule. Het register heeft hiervoor geen apart ID. |

De kolom beschrijft de implementatie in de PR. Het voorgestelde kwaliteitslabel bij catalogusregistratie is **In ontwikkeling**.

## Functies, grenzen en verificatie per module

| Module | Functies en metingen | Modelgrens en risico | Gerichte verificatie |
| --- | --- | --- | --- |
| Torenkraan | Bewegende loopkat, haak en last. Instelbare massa, reikwijdte en ballast. Zwaartepunt, steunreacties, twee momentarmen, momentreserve en lastdiagram. | Twee opleggingen zonder ankers. Puntlasten, statisch evenwicht en verzonnen buiggrens. Fundering, wind, zwenken en slingeren kunnen echte krachten sterk veranderen. | Modeltest voor krachten- en momentenbalans en beide takken van het lastdiagram. Chromium controleerde loopkattoetsen, verplaatsing en referentiemeting. |
| Mobiele telescoopkraan | Verstelbare lengte, hoek en stempelafstand. Bewegende giek, cilinder, steunpunten en last. Bereik uit de horizontale projectie. Z en de losse steun worden zichtbaar voorbij de kantellijn. | Eén verticaal vlak, gelijke giekmassa bij uitschuiven en starre grond. Werksector, ondergrond, dynamiek en fabrikantgegevens vallen buiten het model. | Modeltest voor cosinus, veranderende steunreactie en overgang naar kantelen. Chromium controleerde de losse stempel en geblokkeerde hijsbeweging. |
| Takels en katrollen | Zes doorlopende kabelroutes met vaste en losse schijven. Trekkracht, kabelweg, mechanisch voordeel en arbeid. Grafiek met gemeten en ideale kracht. | Constante snelheid, massaloze kabel en één totaalrendement. Afzonderlijke kabelspanningen, elasticiteit en inschakelpiek worden niet berekend. | Modeltest voor kabelweg en arbeid bij alle zes routes en bij verlies. Chromium telde dragende delen en controleerde de kabelweg na het hijsen. |
| Lieren | Bewegende tandwielkast, trommel en last. Vijf lagen, overbrenging, toerental, rendement, beschikbaar koppel. Koppelgrafiek met de motorgrens en blokkade bij tekort. | De kabellaag blijft per verplaatsing vast. Tandwielprofielen zijn schematisch. Kabelsterkte, remwerking, spoelbreedte en koppel-toerentalkromme vallen buiten het model. | Modeltest voor koppel, kabelweg, snelheid en vermogensbalans. Chromium controleerde stilstand bij te weinig koppel en doorhijsen bij meer reductie. |
| Bouwlift en personenlift | Tandheugel of tractieschijf met tegengewicht. Rit naar vier stophoogten, versnellen, gelijkmatig rijden en remmen. Snelheid-tijdgrafiek, mechanisch vermogen, zwaarte- en bewegingsenergie, warmte en teruglevering. | Symmetrisch snelheidsprofiel met vaste versnelling, ideale grip en constant rendement. Kabelmassa, deuren, veiligheidsvoorzieningen en regeling zijn weggelaten. | Modeltests voor korte en lange ritten, eindposities en energiebehoud in alle fasen. Chromium vergeleek afdalen met teruglevering en energieafvoer als warmte. |

Alle lastdiagrammen en machinewaarden hebben alleen een onderwijsfunctie en dragen een zichtbare waarschuwing voor echt hijswerk. Het ontwerp gebruikt eigen, schematische SVG-doorsneden. Vakbronnen en modelgrenzen staan bij **Voor de docent**. De playback van lange verplaatsingen is versneld tot maximaal acht seconden kijktijd. De grafiek van de lift toont de berekende rittijd.

## Registratievoorstel

Voeg bij vak `techniek` een onderwerp toe.

```js
{ id: "hijstechniek", naam: "Hijstechniek", icoon: "rekenmachine" }
```

Voeg één item toe aan `site/onderdelen.js`.

```js
{
  vak: "techniek", onderwerp: "hijstechniek",
  titel: "Hijstechnieklab", soort: "Lab",
  schooltype: "vmbo", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  tekst: "Verplaats lasten met een kraan, takel, lier of lift. Meet kracht, stabiliteit en energie.",
  zoektekst: "Onderzoek torenkraan, telescoopkraan, stempels, zwaartepunt, lastmoment, katrollen, lieren, bouwlift en personenlift. Voor vmbo, mbo en verdieping op hbo-niveau.",
  plaatje: "img/hijstechnieklab.jpg",
  bestand: "techniek/hijstechnieklab/"
}
```

Gebruik [de uitsnede van de torenkraan](../../site/techniek/hijstechnieklab/tegel.jpg) voor `site/img/hijstechnieklab.jpg` (480 × 240 px). Laat de integrator de sitemap, canonical en onderdeelmetadata genereren via `tools/vindbaarheid_site.py` en `tools/over_onderdeel.py`. Neem [het logboekconcept](logboek-voorstel.json) over in de redactiebron en vul daar het PR-nummer in. Gebruik bij catalogusregistratie `lab: "techniek/hijstechnieklab/"` en zet `onderdeel` en `url` op `null`.

## Uitgevoerde controles

```sh
node --test bronnen/hijstechnieklab/tests/model.test.mjs bronnen/tests/transmissielab.test.mjs
python3 tools/controleer.py
python3 -m http.server 3000 --directory site
# Tweede terminal
CHROMIUM_BIN=/usr/bin/chromium python3 bronnen/hijstechnieklab/tests/browser.py
```

Acht Hijstechnieklab-modeltests en vijf regressietests van Overbrengingen geslaagd. De algemene repositorycontrole gaf nul fouten en meldde de bestaande waarschuwing bij Stereolab. De Chromium-proef op 1280, 390 en 320 px controleerde daarnaast toetsenbord, touch, pauze/hervatten, verminderde beweging, tabtoestand, voortgang na herladen, geblokkeerde opslag en een complete ronde met foutfeedback. Een axe-core-steekproef op 390 px gaf geen meldingen voor de drie werkvormen. Safari/WebKit, fysieke apparaten, een handmatige schermlezertest en validatie met leerlingen blijven open.
