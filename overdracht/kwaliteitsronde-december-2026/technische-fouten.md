# Technische fouten

## K0-1 · Browser weigert gepubliceerde ES-modules

De eerste live publicatiemeting identificeerde commit `712665fd4f58b642ae633a4ae39c734f20df65ee` in [versie.json](https://jtreinders.nl/versie.json). Autotechniek laadde de HTML met HTTP 200. Chromium 156 weigerde `app.mjs` vanwege `application/octet-stream`. WebKit 27.2 weigerde dit type ook en rapporteerde bij onder meer Handelslab `text/plain`. Ook die respons had HTTP 200. De .js-bestanden, zoals `terug.js`, kregen op dezelfde site `application/javascript`.

Bij Autotechniek staat in de oorspronkelijke [HTML](https://github.com/jtreinders/Oefenlab/blob/712665fd4f58b642ae633a4ae39c734f20df65ee/site/techniek/autotechnieklab/index.html#L30) een leeg select-element. [Regel 515 in app.mjs](https://github.com/jtreinders/Oefenlab/blob/712665fd4f58b642ae633a4ae39c734f20df65ee/site/techniek/autotechnieklab/app.mjs#L515) vult het uit [lessen.mjs](https://github.com/jtreinders/Oefenlab/blob/712665fd4f58b642ae633a4ae39c734f20df65ee/site/techniek/autotechnieklab/lessen.mjs). Lokaal bevat het menu zeven opties. Live bevat het vóór en na herladen nul opties. Geen van de imports in het hoofdscript wordt uitgevoerd. Ook de grafiek en de animatie blijven leeg.

Elektriciteitsnet heeft zes [opties in de HTML](https://github.com/jtreinders/Oefenlab/blob/712665fd4f58b642ae633a4ae39c734f20df65ee/site/natuurkunde/elektriciteitsnetlab/index.html#L37). Een keuze verandert live de geselecteerde waarde. Het werkblad en de metingen blijven leeg doordat het hoofdscript om dezelfde reden wordt geweigerd. Geschiedenis heeft statische niveauselecties, terwijl de inhoud en de modellen op JavaScript wachten. De aardrijkskundeproeven maken de selectie zelf aan, waardoor op de live pagina ook de keuzelijst ontbreekt.

Voor Fiets- en Spoorwegtechniek ontbreekt de MIME-header in de browserregistratie. Chromium rapporteert daar een lege MIME-waarde en WebKit valt terug op `text/plain`.

De browserhashes van de opgehaalde .mjs-responsen zijn vergeleken met actuele bronbestanden en de twee waargenomen live manifesten. Een gelijke bodyhash met een geweigerde MIME-header wijst op levering van de juiste bytes met een ongeschikt HTTP-type. De [publicatievergelijking](publicatievergelijking.csv) bevat de afzonderlijke URL's, MIME-types, statuscodes en hashes. [Bronvergelijking](bronvergelijking.csv) vergelijkt uitvoeringsbestanden met de individuele ontwikkelmerge. De [browserbevindingen](browserbevindingen.csv) bevatten console- en netwerkfouten per browserprofiel.

## Herstel

De 22 gereproduceerde routes uit de integratie laden hun browsercode nu via .js. De drie later gemergde ingangen Industrieel meten, Schaal en Schaal van het universum krijgen dezelfde correctie, inclusief hun transitive imports. Bij Schaal van het universum is ook de URL van de getijdenworker aangepast. De gedeelde energieconversie uit Elektrochemie had al een inhoudelijk identieke `energiekern.js` en wordt hergebruikt. De bestaande .mjs-instappunten blijven als compatibele doorverwijzingen voor Node en andere brongebruikers bestaan.

De leerling blijft op dezelfde HTML-route. Een laadstatus maakt afhankelijkheid van de start zichtbaar. Bij een import- of initialisatiefout vervangt [simulatie-start.js](../../site/simulatie-start.js) die door een melding met de mogelijkheid de pagina opnieuw te laden en contact op te nemen met de docent. De technische fout blijft leesbaar in de console. Het bestaande patroon komt uit [Bevolking](../../site/aardrijkskunde/bevolkingslab/start.js).

Het [bewijs van herstel](screenshots/README.md) is lokaal gemaakt met .js als JavaScript en .mjs als `application/octet-stream`. In beide browsers zijn daarnaast een HTTP 404 op een afhankelijkheid en een uitzondering tijdens de start geïnjecteerd. De leerlingmelding verscheen in beide gevallen. Autotechniek is vervolgens vanuit een submap geladen en bediend. De publicatie- en serverconfiguratie vallen buiten deze wijziging.

Voor een structurele correctie op hostingniveau moet elke effectieve HTTPS-respons voor `*.mjs` op jtreinders.nl `Content-Type: application/javascript` of `text/javascript` leveren. Bij Apache kan de beheerder daarvoor op het domein `AddType application/javascript .mjs` instellen. Als nginx het bestand direct serveert, moet de beheerder ook in de voor dit domein gebruikte MIME-tabel de extensie `mjs` aan de JavaScript-mapping toevoegen. Controleer de effectieve GET-respons voor meerdere mappen, met en zonder compressie, omdat de meting twee verschillende afwijzende types toont. Het applicatieherstel heeft deze beheerhandeling niet nodig.

## Overige HTTP-fouten en cache

Incidentele HTTP 503 trof onder meer lettertypen, `voorlezen.js`, `tekenen.js` bij Luchtvaarttechniek en scripts van Zeep en schoonmaken. De browsers konden op verschillende tijdstippen of in andere profielen dezelfde bestanden openen. De afzonderlijke mislukte aanvragen en hercontroles staan in het browseroverzicht. Een tijdelijke 503 in deze omgeving is onvoldoende bewijs voor een ontbrekend gepubliceerd bestand of voor een vaste fout in die applicatie.

De manifeste commit liep tijdens de controle achter op actuele main. Nieuwe bestanden van de latere merges zijn in die meetfase niet automatisch als verdwenen of nooit gebouwd geclassificeerd. De HTTP-respons, manifestvermelding en brontoestand moeten dezelfde meetfase beschrijven. Zie [PR-inventaris](pr-inventaris.csv) en [publicatievergelijking](publicatievergelijking.csv).

Schone context en herladen in dezelfde context gaven dezelfde MIME-blokkade. Waar een proef zelf opslag schreef, registreert het browseroverzicht de sleutels vóór en na herladen. Dat is geen inventaris van opslag uit echte leerlingsessies. Geen bewijs voor CORS, CSP of relatieve paden als gedeelde oorzaak. De afwijzing vindt plaats bij de MIME-controle van de same-origin respons. Afzonderlijke netwerkproblemen blijven zichtbaar in de meetgegevens.

## Herhaalbare gerichte regressie

Draai [browserproef.cjs](browserproef.cjs) met Node en Playwright met Chromium en WebKit geïnstalleerd. Zet `K0_URL` op de lokale reparatieserver. Die serveert gewone .js-bestanden als JavaScript en .mjs als `application/octet-stream` voor de productiereproductie. De proef controleert de Autotechniek-selectie, werkvorm en hervatting, de getijdenworker en zichtbare fouten bij ontbrekende code en afgebroken initialisatie. Voor de werkertest opent de schaalpagina eerst in Uitleg om de kosmische proef afzonderlijk van de automatisch startende 3D-weergave te bedienen.

Voor de omgezette implementaties zijn ook de oorspronkelijke teksten en de .js-bestanden mechanisch vergeleken na normalisatie van de letterlijke importpaden. Alle 113 implementaties kwamen overeen. De 196 gerichte reken-, inhouds- en modeltests zijn geslaagd. De basiscontrole meldt alleen de bestaande waarschuwing voor de pauzeknop bij Stereolab.

Bij Autotechniek levert ook een apart browserbezoek met de headers `Cache-Control: no-cache` en `Pragma: no-cache` in beide engines HTTP 200, `application/octet-stream`, SHA256 `75d37d52f639de13f066f8d1092581b8eacd15574c1d2c1d478ff21d3f442bef` en nul opties. In Procesindustrie is in beide engines via de leerlinginterface Mbo gekozen en een meting bewaard. Na herladen in dezelfde context stonden het gekozen niveau en de opgeslagen meting nog in het meetboek.

Chromium gaf in deze testruimte WebGL-prestatiewaarschuwingen bij Heelal en Schaal van het universum. Bij een hercontrole opende de lokale leerlinginterface. De aparte workerproef startte de getijdenanimatie in beide engines en beide schermbreedtes. De waarschuwingen vragen een prestatieproef op een schoolapparaat.
