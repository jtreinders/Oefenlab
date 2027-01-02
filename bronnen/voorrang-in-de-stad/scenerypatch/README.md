# Scenery-only publicatie (immutable scene v1)

Besluit JT 29-12-2026 17:54 CET: afzonderlijke scène-route bouwen; **geen individuele
datarelease zonder nieuwe volledige technische en visuele acceptatie**.
Deze route is infrastructureel. Alle drie profielen hebben vrijgave: null:
de productiewriter is dus niet uitvoerbaar. Er is geen verzoek.json, geen
productieconnectie, geen data gepubliceerd.
Lees naast Omgevingsstandaard v1.1 (#2796, ref b468f6f4f5a9f16d8bf76bb8757f952122ae2fa7),
#2791, #2771, #2767, #2770, #2792 en #2807. De bestaande #2770
Parkweg/randblokvalidator blijft specifiek; deze route kan geen net-, wegdek-,
runtime- of oorspronkelijke kaartbestanden schrijven.

## Vaste profielen, geen vrij pad

| Profiel | Uitsluitend gewijzigde immutable payload | Technische proef |
|---|---|---|
| magnusstraat-v3-groningen | gebouwen.bin + gebouwen/magnusstraat-dakatlas.webp; origineel gebouwen.bin en 4 bronpakketten verplicht gelijk | #2800 V3 exact, 7 nieuwe groepen, 10.566 triangles; 25 bestaande volumes en 1091 gevel/muurtriangles behouden; V1 afgekeurd |
| amsterdam-stationsplein-tile-5-7 | kaart/2_3.bin, lid 5_7 (subcentrum 125,1125), alleen dak/gevel/muur in die sub | #2801, overige 3 leden exact, echte uitpak.js behoud alle andere gedecodeerde velden |
| utrecht-westplein-tile-3-5 | kaart/1_2.bin, lid 3_5, alleen compact WebP-vervanging | #2806, overige 3 leden én gecomprimeerde geometrie exact; de hercodering beïnvloedt buitenmaskerpixels: geen claim pixel-exact |

Volledige SHA-256, pack/member-ID, exacte omschrijving en broncredits in
profielen.json. Voor vernieuwde geometrie, abri, reclamezuil, ander pack, bord
of erf geen wildcard: nieuw afgebakend profiel/nieuwe exacte kandidaat en
QA. V3 is bevroren; nieuwe objecten zijn een opvolgrelease, niet stiekem
dezelfde hash. Signalen en verkeersregels zijn geen scenery-only data.
Utrecht is een expliciete schaduwcorrectie (compact WebP), niet algemene
toestemming de grondfoto te bewerken. Amsterdam betreft Zilveren Toren-
overbouw; niet Westertoegang of de aangrenzende wegdek-/hoogte-/belijningissues.
Bronlinks/credits van de profielbron-PR's blijven in de spelbronvermelding;
geen onbewezen exact privé-object, gezichten, kenteken, persoonsgegevens
of privé QA-links.

## Contract en paden

De oude spelmap is blijvend de fallback (Groningen root, Utrecht/Amsterdam
eigen stadmap). Runtimewijzigingen + broncredit via afzonderlijke gewone
site/SFTP-PR, **geen** runtimebestand in deze uploader. Nieuwe reader kent
scenery-v1 en laadt bij stadstart één marker scenery/<slug>/actief.json;
marker afwezig/incompatible/malformed, basisnet-/wegdek-SHA afwijkend
of asset ontbreekt: gehele oorspronkelijke scenery; geen gedeeltelijke mix.
Verifieer alle overlaybytes vóór rendering, houd één gepinde release in de
stadssessie; oude browserclients blijven ongewijzigd legacy gebruiken.
beeld.js behoudt normale legacy pakjes voor niet-overridden packs; de
overridemap bevat uitsluitend exacte goedgekeurde pack-ID's. Cache per stad/
generatie/release; dispose bij stadwissel, late fetch mag oude generatie
niet terugzetten. De atlas hoort zelf in immutable release en wordt aan
de goedgekeurde oorspronkelijke foto.pad gekoppeld via de nieuwe reader:
geen nieuwe atlas in de legacy root. Oude runtime kende dakAlleen niet,
dus runtime eerst en legacy data nooit overschrijven. De reader moet
cross-cachegevallen aantoonbaar testen.

Per stad één marker, niet per object. Canoniek JSON:
schema=oefenlab-scenery-actief-v1, compat=scenery-v1, status=actief|basis,
slug, release_id (64hex, null basis), parent_marker_sha256 (null bij
oorspronkelijke 404), basis_net_sha256 en basis_wegdek_sha256 (64hex actief,
null basis), assets (volledig effectief allowlistmapping; assetwaarde
{release_id,sha256,bytes}, basis {}). Een volgende beoordeelde batch kan
eerdere immutable assets meenemen. Geen arbitrary URL, pad, data of
instructietekst. Max 8 MiB gebouwen, 2 MiB atlas, 32 MiB pack, 40 MiB gehele
overlaid scene. Elke nieuwe stad/assetsoort vraagt onafhankelijke source-review,
expliciete reader- en writer-allowlist en regressie.

Enige remote schrijfpaden:
- /httpdocs/voorrang-in-de-stad/scenery/<exacte slug>/releases/<64hex>/<exacte assetkey>;
- /httpdocs/voorrang-in-de-stad/scenery/<exacte slug>/actief.json.
Nooit oorspronkelijke gebouwen.bin/kaartpack, atlas-root, net.bin, wegdek.bin,
PHP, root-versie.json, andere kaart, delete of vrij workflowpad. Bestaande
assets zijn alleen leesguards. Release-ID = SHA-256 canonieke contentlijst +
profiel, slug, broncommit, runtime- en basisfingerprints plus parent hash.
Marker/rollback volgen deterministisch uit die bytes. Oorspronkelijk niet
bestaande marker krijgt bij rollback een expliciete neutrale basis-marker,
geen delete; nieuwe aanvraag na rollback moet de nieuwe exacte parent bewijzen.

## Read-only bouwen / staging

scenerypakket.py maak <profiel> --map <lokale stagingmap> --commit <broncommit>
--uitpak <exacte runtime/uitpak.js> valideert en schrijft uitsluitend een
lokaal manifest. Stagingmap bestaat uit context.json (exact vier basis-/
runtime-/decoder-SHA's), voor/<exacte assetkey>, na/<exacte assetkey>,
optioneel ouder-marker.json (exact oude openbare bytes). Het pakket heeft
geen ruwe geo-/licentiebronnen, foto's met mensen, testvideo's, privébestanden,
SSH-gegevens of extra logbestanden. Controleer eist exacte manifest-SHA.

bouw_bron.py read-only Actions-job bouwt Amsterdam/Utrecht na merge van
**hun aparte bron-only builders** uit de vaste originele publieke bron-URL's
en hashes uit #2801/#2806, met oorspronkelijke exacte packbytes opgehaald
van beide domeinen, dezelfde geteste decoder, vaste gepinde builderrequirements
en dezelfde actuele live basis en runtime voor/na. Utrecht exporteert de oude
roofgeometry en kiest uitsluitend compact-encoding; veranderingen in bronnen
of encoder leiden tot een afwijzing, niet een publicatie. Voor elk echt
artifact nieuwe onafhankelijke native QA. Beide bronbouwers zijn nog concept;
zolang die ontbreken op main stopt de workflow vóór artifact.
Eventueel een afwijkende bronresponse moet eerst afzonderlijk inhoudelijk/
juridisch worden beoordeeld; geen code die fictief een oude SHA accepteert.

**Magnusstraat V3 reproduceerbaar Actions-bronbuildplan:** exacte kandidaat is
lokaal al verpakt/hervalidated, maar de oorspronkelijke openbare response-set
is nog niet geheel gereconstrueerd. De private kandidaat-/rollback-ZIP bevat
alleen reeds geteste releasebytes, geen compleet reproduceerbaar bronpakket,
en mag niet op Git of via publieke artifactlink worden gezet.
De read-only Actions-build kan uitsluitend de aparte beoordeelde wrapper
omgeving/magnusstraat-v2/bronbouw-v3.py aanroepen. Zolang die niet op main
staat, stopt de job vóór artifact. De wrapper moet de oorspronkelijke openbare
queries en outputhashes vastleggen:

1. Leg bronqueries exact vast uit het oorspronkelijke geautoriseerde bronregister.
   Oude en nieuwe 3DBAG LoD2.2 (v20250903/v20261215, geselecteerde 25 BAG-ID's,
   bounds uit V3), BGT pand/wegdeel/ondersteunendwegdeel/water/overbrugging/
   begroeid/onbegroeid terrein, NWB wegvakken, AHN DSM en DTM 0,5 m, PDOK
   2026_orthoHR 1450x1200 crop RD [229510,583555,229655,583675]. Gebruik
   originele openbare query, parameters, datums en licenties; ontbrekende
   exacte query niet raden. SHA's uit proefmanifest-v3.json, onder andere
   3DBAG archive 66f10bdb… / current d64b197d…, AHN 335434c9… /1fe52696…,
   ortho 809ea169…; hashcontrole elke bron. Alleen oorspronkelijke publieke
   kaartpakketten -2_2, -2_3, -3_2, -3_3 (exacte hashes in profiel) en
   oorspronkelijke gebouwen.bin; net/wegdek alleen readback, #2799 postpatch
   net hercheck. Geen massale kaartdownload.
2. Exporteer base-mesh.json, ground-mesh.json, facade-mesh.json met bestaande
   echte uitpak.js en bron-PR exports; vergelijk SHA's ba5345f7…,9e64c397…,
   be210b5c…; export alleen bestaande speldata en afgebakende regio. Gebruik
   bestaande pand-selectie-25.json. Maak analyse-25 met de goedgekeurde
   analysecode in tijdelijke werkmap (maak zo nodig een aparte review-PR om
   harde lokale padverwachtingen te vervangen door expliciete werkmapargumenten),
   originele hash 64ec9e53….
3. Draai bouw-v2.py en verify-v2.py, pin output
   9b26e7c6861b10e4b17f548384d9201c1345310d7c58bafd93b4d5aed31b6888,
   dan bouw-v3.py en verify-v3.py met oorspronkelijke profielen en
   requirements-v3.lock, met pip --require-hashes --only-binary=:all:; verwacht exact 59bf3726… en a07bb571…. Het V3 bronbouwbewijs moet het schema magnusstraat-v3-source-build-proof-v1, PASS en de exacte bestandsgrootten en SHA-256-hashes bevestigen. Alle bestaande
   geometry, masks/UV/broncredits en oude records behouden; geen Google-
   afleidingen of privé-details. Twee deterministische builds, recheck actuele
   basis/runtime, daarna lokale maak-validator integreren in read-only
   workflow en exact artifact genereren. Tot die wrapper bestaat: geen
   productierelease, ook niet via lokaal alternatief dat de workflow omzeilt.
4. Afwijkende openbare bron/codec/buildhash: stop. Alleen een nieuw begrensd
   profile/manifest met expliciete bron- en visuele beoordeling op **nieuwe**
   bytes en actuele runtime, geen force of stille vervanging van V3.

## Vrijgave, write en rollback

Read-only workflow op eigen repo/main, zuivere metadata-push of dispatch,
uniek artifact uit een eerdere volledig geslaagde read-only bouwen-job.
Geen rebuild in de schrijver. ZIP- en manifest-SHA, artifact-ID, run-ID,
broncommit exact. Artifact-limieten, normale paden en ZIP-symlinks,
dubbele sleutels/leden en onverwachte bytes weigeren. Retentie 30 dagen; vóór
vrijgave een duurzame, gecontroleerde rollbackkopie exact bewaren (geen
privélinks in workflow/issue); niet activeren als het bewijs of hersteldata
niet later beschikbaar blijven.

Voor productie is een **afzonderlijke gereviewde bron-only vrijgave-PR**
nodig: in profiel vrijgave exact bouwrun/artifact-ID/zip-/manifest-/
review-/runtime-SHA en een canonieke reviews/<profiel>.json met
schema=oefenlab-scenery-review-v1, profiel, manifest/runtime/basisnet/
wegdek-SHA, reviewcommit, twaalf exacte positieve controles (structuur,
bronlicentie, bestaande gevels, route en zicht, net/wegdek, WebGL 390/1280,
oude runtime legacy, marker fallback, cache/LOD, onafhankelijk visueel,
privacy) en **minimaal 4 unieke camera-SHA's per viewport**, met voor-/na-
beeldhashes elk. Bewaar werkelijke bijbehorende bewijsbeelden apart,
geen publicatie van privé-URLs of herkenbare persoonsgegevens. Een hash
is geen inhoudelijke review: een onafhankelijke reviewer moet die werkelijke
beelden én materiaal zien, Jan's visuele akkoord bij deze specifieke proef;
niet zelf een formulier met allemaal true genereren. Bron-/beeldcontrole
volgens v1.1; huidige G V3, Amsterdam en Utrecht zijn nog niet vrijgegeven
voor exact nieuwe runtime/publicatieartifact. Live runtimefingerprint
omvat vaste volledige lokale renderer/moduleclosure incl scenery.js,
gebouwen.js, uitpak.js, busgeometrie.js, busmodel.js, live-tekst.js,
Three/importmap en font. Naast alle 27 onversierde bestanden worden de
zes exact bekende module-URL's met cachequery gehasht, apart per URL en van
beide publieke domeinen. Elke versie moet ook byte-identiek zijn aan het
bijbehorende onversierde bestand. Www dezelfde URL canonical naar apex
toegestaan (inclusief query), overige redirect en HTML-wachtpagina niet.
De index moet precies de bekende importmap en module-ingang gebruiken.
De bestaande Node 24-runtime parseert de echte statische ES-moduleketen
zonder ook maar één module te linken of uit te voeren. Onbekende imports
(ook re-exports), cachequeries, importsoorten, afwijkende closure of
dynamische importtokens blokkeren; de lijst volgt nooit zelf een nieuwe
URL. Een nieuwe module of cachequery vereist dus een kleine beoordeelde
bronwijziging en regressietests. De uitgebreidere fingerprint uit #2885
verandert bewust ook bij verder identieke sitebytes: oudere runtimehashes
zijn geen geldige vrijgave meer. Alle vrijgaven blijven uit; bereken pas
een nieuwe live fingerprint wanneer beide domeinen betrouwbaar leesbaar
zijn en laat het exacte artifact en native beeldbewijs opnieuw beoordelen.

Zuiver uiteindelijke GitOps-verzoek (of dispatch) eist unieke verzoek_id,
schema, exacte profielnaam/actie, dezelfde vrijgavehashes en expliciete
PUBLICEREN_SCENERY / HERSTEL_SCENERY. Afzonderlijke requestgate valideert
vóór secrets; bij ontbrekende vrijgave geen schrijver. Niet uit algemene
merges of PR's. Read-only controleren vereist exact artifact en runtime
maar geen productiebevestiging. Build en consistente snapshot-/schrijfpreflight
delen met gewone site en #2770 dezelfde mijndomein-handmatig concurrency,
cancel-in-progress false; geen FIFO claim (GitHub kan oudere wachtende
run vervangen). Geen andere writers, Plesk of handmatige uploads. Bij
geannuleerde request nieuw ID en actuele controle, niet oude workflow rerun.
Runtime eerst normaal live, oude kaart draait goed, geen sceneactivering
zolang code of huidige bronhash afwijkt. SFTP gebruikt bestaande trusted
hostkey en helper, schrijft uitsluitend immutable sceneassets + CAS-marker.
Oude basisbytes (net, wegdek, targetpack/gebouwen en G ondersteunende pakketten)
SFTP/HTTPS voor en na, alle kandidaatassets exact SFTP/HTTPS vóór marker.
Onbekend bestand, symlink, afwijkende runtime of gewijzigde parent marker:
stop zonder overschrijven. Alleen exact het goedgekeurde nieuwe immutable
asset dat ontbreekt plaatsen; bestaand exact overslaan. Exclusieve tempnaam,
teruggelezen SHA, 0644 en atomic posix_rename; vlak vóór rename parent/
immutable-doel opnieuw onder het gedeelde schrijver-slot controleren.
Geen absolute bescherming tegen een ongecoördineerde externe schrijver:
daarom geen directe handmatige uploads. Marker als laatste, geen root-versie.json,
geen net-/runtimewrite, geen delete.

Bij fout voor marker blijft oude scene actief. Herhaling exact inmiddels
geplaatste data zonder writes; onbekende bytes blokkeren. Bij expliciete
rollback eerst oude vooraf bewezen immutable assets publiek leesbaar,
dan marker terug (bij oorspronkelijke 404: bewezen neutrale basis-marker);
geen delete en oude browserclients onaangeraakt. Na markerpublieke readback
werkelijke spel-ingang, stadselectie, route, relevante 3–4 native street
views en controle legacy/fallback. Bij blokkerende bevinding afzonderlijk
goedgekeurde rollback. Runtime terugrol via afzonderlijke gewone site-PR
pas nadat de betreffende scene veilig gedeactiveerd is.

## Regressies

python bronnen/voorrang-in-de-stad/scenerypatch/test_scenery.py en
python bronnen/voorrang-in-de-stad/scenerypatch/test_workflow.py
(Paramiko voor echte lokale socketpair en PyYAML voor workflowparser).
37 lokale guard-/pakket-/CAS-/SFTP-tests incl synthetische twee-asset G en
real decoder Amsterdam, 3 workflowtests incl werkelijke CLI parse en
actionlint 1.7.7/1.7.12. De drie exacte lokaal aangeleverde kandidaat-/
rollbackpakketten zijn ook buiten Git volledig gemaakt en gevalideerd,
géén productieverbinding of live release. Nieuwe runtime moet afzonderlijk
echt native worden getest; artifact QA na actuele runtime/live basis.

## Afzonderlijk Dam/Bijenkorf-noodherstel (#2979)

`dam-bijenkorf-fallback-amsterdam`: exact 37→36 objecten; alleen de foutief op de Bijenkorf geplaatste custom-paleisvorm en zijn masker verdwijnen. De oorspronkelijke generieke Bijenkorfvorm wordt zichtbaar; geen nieuw detailmodel, geen legacy-write. SHA- en groottegebonden offline bouwer (Python 3.12 stdlib; geen pip). Gecontroleerd live basispack plus kaart/2_2.bin en kaart/2_3.bin, gewone runtime eerst. Markercompat `scenery-dam-v1` heeft uitsluitend de exacte gebouwenpayload, eventueel samen met de exact bekende Zilveren-payload; beide volgorden behouden de andere immutable asset-ID. Geen generieke padallowlist, geen postercombinatie (ander gebouwenbestand), geen release bij onbekende parent of afwijkende hash. Oude reader valt geheel terug op basis. Parent en rollback blijven byte-exact. Vrijgave blijft null tot het exacte nieuwe artifact én cumulatieve runtime op echte 390/1280 beelden onafhankelijke review krijgen; dit bronprofiel activeert niets.
