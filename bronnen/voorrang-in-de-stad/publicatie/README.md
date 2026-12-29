# Kaartreleases via GitHub Actions en SFTP

**Goedgekeurde werkwijze door JT, 29-12-2026.** De gewone siteworkflow
publiceert nog steeds de bestaande site zoals voorheen. Gebruik de
kaartworkflow uitsluitend na merge van de gecontroleerde kaartbron en
compatibele runtime, met vrijgave van het specifieke artifact. Geen
automatische productieschrijfactie bij een gewone push of pull request. Een zuivere, expliciet beoordeelde GitOps-verzoek-PR is alternatief voor de Actions-knop; uitsluitend de hieronder beschreven verzoekmetadata mag wijzigen.

## Waarom een aparte route?

De bestaande site-uploader beheert `site/` en het sitebrede `versie.json`.
Kaartdata horen niet in Git en zijn geen onderdeel van dat manifest (en kunnen
groter zijn dan GitHubs limiet per bestand). Deze route bouwt een begrensde
proefkaart uit de bestaande, openbare PDOK-bouwbron rechtstreeks op een runner,
laat een downloadbaar artifact achter en publiceert een apart kaartmanifest.
De secrets, vertrouwde SSH-hostkey, veilige upload/teruglezen/rename uit de
normale site-uploader en dezelfde concurrencygroep worden hergebruikt.
Er zijn geen extra secrets.

## Werkwijze

1. Kies **Kaartgebied bouwen en gecontroleerd publiceren** → **bouwen** op
   main. Zonder aangemelde Actions-interface: maak een afzonderlijke PR die
   alleen bronnen/voorrang-in-de-stad/publicatie/verzoek.json wijzigt.
   Bijvoorbeeld:

       {"schema":"oefenlab-kaartverzoek-v1","verzoek_id":"2026-12-29-zuidhorn-bouw-001","actie":"bouwen","kaart":"zuidhorn"}

   Alleen een main-push van exact dat ene gewone bestand met nieuwe
   verzoek-ID wordt geaccepteerd. Geen productievelden in een bouwverzoek;
   geen secrets in de bouwjob. Een gewone merge/push triggert dit niet.
   Een verzoek dat met andere bestanden wordt meegenomen, wordt geweigerd.
   Hetzelfde verzoek opnieuw bewerken met dezelfde ID wordt ook geweigerd.
   Besluit JT 29-12-2026: een **afzonderlijk read-only** requestbestand
   `bronnen/voorrang-in-de-stad/publicatie/bouwbatch.json` kan één of twee
   unieke vaste allowlistkaarten in een matrix bouwen, bijvoorbeeld:

       {"schema":"oefenlab-kaartbouwbatch-v1","verzoek_id":"2026-12-29-amdn-bouw-001","actie":"bouwen","kaarten":["ameland","drachten"]}

   Exact één gewijzigd bestand met een nieuwe ID; batchschema accepteert
   uitsluitend bouwen, geen productievelden, geen andere paden. De matrix
   draait maximaal twee afgeschermde read-only jobs (geen SSH-secrets),
   ieder dezelfde vaste bouw- en runtimecontroles en eigen
   `kaart-<slug>-<runID>` artifact/manifesthash. Publicatie blijft altijd
   afzonderlijk één slug en twee beoordeelde hashes. De bouwrun moet als
   geheel geslaagd zijn, ook bij batch (geen versoepelde artifactguard).
   Mislukt één matrixdeel, eerst succesvol afhandelen met dezelfde
   gecontroleerde bouw of een afzonderlijk nieuw single-slug bouwverzoek.
   De drie zuivere kaart-/stadspatch-metadatapaden slaan alleen de dubbele
   gewone siteworkflow over. Een gemengde push met ook een ander pad start
   wél de gewone workflow en de kaartgate weigert de gemengde push.
   Voorlopig zijn alleen zeven onafhankelijke, structureel geteste land-proefgebieden toegestaan:
   Zuidhorn (RD 221000, 584000, 3×2 blokken), Drachten (202000, 568500, 2×2),
   Lauwersoog (209500, 601500, 2×2), Terherne (180500, 561000, 2×2),
   Schiermonnikoog (206000, 610000, 2×2, uitsluitend fiets/fly-over),
   Otterlo (181000, 456500, 2×2), Nes op Ameland (180500, 606000, 2×2, uitsluitend fiets/fly-over). Voor Lauwersoog moet eerst de
   corridorcorrectie van de kaartbouwer uit #2764 in main staan.
   Lauwersmeer/Sneekermeer zijn nadrukkelijk **landverkenning**, geen Varen.
   Elk blok is 500×500 m. De originele builder draait met Python 3.12 en geteste
   versies van de zes benodigde bibliotheken. Downloads zijn klein begrensd
   gehouden; de brongegevens kunnen tussen bouwruns veranderen.
2. De builder levert een artifact op met uitsluitend `net.bin`, `wegdek.bin`,
   `gebouwen.bin`, `kaart/*.bin` en `kaart-manifest.json`. De validator
   controleert padnamen, SHA-256, grootte, nulpunt, netwerk/reciproke aansluitingen,
   volledige bemonsterde weglijnen, kaartblokdekking en bundel/tegelstructuur. De build gate draait ook echte Net-rijlijn-/bochtdekking en uitpak van iedere tegel tegen de op main vastgelegde spel-runtime (#2764/#2762).
   De samenvatting toont de manifesthash en bouwrun-ID.
3. Download het exacte artifact in een tijdelijke lokale testomgeving (niet
   over de live server). Test de werkelijk te gebruiken runtime, bijbehorende
   routes en camera in Chromium/WebGL op ten minste desktop/telefoon,
   controleer alle rijrichtingen, kruispunten, ondergrond en de bronkwaliteit.
   De korte builder levert **geen volledige belijning, actuele snelheden of
   vaarwater**; het manifest zegt uitsluitend `modus:vrij`. De validator is geen
   vervanging van de inhoudelijke kaartcontrole. Als de echte geteste runtime
   niet al live staat, eerst de runtime-PR via de normale route publiceren.
4. Met de actuele runtime en kandidaat getest, bereken de runtimevingerafdruk:
   `python bronnen/voorrang-in-de-stad/publicatie/publiceer.py runtime zuidhorn`.
   Dit leest bekende publieke spelbestanden terug: index.html, app.js,
   verkeer.js, uitpak.js, beeld.js, zeil.js, kaartcatalogus.js, vlucht.js.
   De exacte runtime moet het kaartmanifestprotocol en de slug kennen.
5. Start desgewenst eerst `controleren` met dezelfde run-ID en de twee
   expliciet beoordeelde hashes. Deze modus heeft geen SFTP-toegang en schrijft
   niets op de server. De herkomst van het artifact wordt geverifieerd via
   GitHub (eigen repository, geslaagde dispatch of zuivere requestpush, main, exacte bouwworkflow).
6. Alleen na vrijgave: start `publiceren` op main met dezelfde run-ID en hashes
   en bevestiging `PUBLICEREN_KAART`. Ook de bestaande repositoryvariabele
   SFTP_PUBLICATIE_ACTIEF moet actief zijn. Geen automatisch opnieuw bouwen
   tijdens publicatie: exact eerder beoordeelde bytes. Het artifact vervalt
   na zeven dagen. Zonder Actions-interface: na onafhankelijke beoordeling
   een afzonderlijke request-PR met exact:

       {"schema":"oefenlab-kaartverzoek-v1","verzoek_id":"2026-12-29-zuidhorn-publicatie-001","actie":"publiceren","kaart":"zuidhorn","bouwrun":"123","manifest_sha256":"<64 hex>","runtime_sha256":"<64 hex>","bevestig":"PUBLICEREN_KAART"}

   De voorbeeld-ID en hashes zijn geen geldige live aanvraag; gebruik
   uitsluitend de daadwerkelijk beoordeelde waarden. De aanvraag wordt
   in een aparte PR beoordeeld en gemerged. Een controleren-verzoek
   bevat dezelfde vier velden, maar bevestig is de lege tekst.
   Kaartpublicatie en gewone sitepublicatie gebruiken dezelfde
   concurrencygroep; coördineer merges zodat geen wachtrun verdrongen
   wordt. Een workflow- of bronwijziging tegelijk met request
   zorgt juist voor blokkade.

## Releaseprotocol

De bestanden worden alleen onder
`/httpdocs/voorrang-in-de-stad/<slug>/releases/<sha>/` geplaatst.
De SHA identificeert de exacte bytes van deze kaartrelease. Bij herhaling
worden al aanwezige, exact bytegelijke bestanden overgeslagen. Een andere
broncommit met dezelfde bytes deelt de bestaande release. Een materieel
gewijzigde kaart krijgt een nieuwe release: dit kost dan wél de grootte van
die nieuwe kaart, om bestaande gebruikers niet met gemengde bestanden te
laten rijden.

Het manifest bij `<slug>/kaart-manifest.json` is de enige activatiemarker:
`schema:1`, exacte slug, `status:beschikbaar`, `modus:vrij`,
`formaat:kaart-v2`, RD-bounds/nulpunt (breed/hoog in blokken), broncommit,
file sizes/hashes, gecontroleerde aantallen, naam en mogelijkheden (varen/examen altijd false, auto bij Schiermonnikoog en Ameland false), `pad:releases/<sha>/`. De runtime
negeert onbekende of ongeldige manifesten en schakelt de kaart alleen aan
als die geldige marker aanwezig is. Manifest wordt als laatste atomair
vervangen, nadat de nieuwe bestanden via SFTP zijn teruggelezen en via
publieke HTTPS bytegelijk zijn gecontroleerd. De live runtimevingerafdruk
wordt vlak vóór activering nogmaals gecontroleerd.

Geen delete, geen wijziging van root `versie.json`, geen PHP- of sitebestanden
vervangen. Oude releases blijven staan en maken rollback mogelijk: herpubliceer
een eerder beoordeeld artifact met de actuele goedgekeurde runtimehash.
Bij netwerkfout herhaal deze dispatch met exact dezelfde artifact-ID/hashes;
de oude marker blijft staan tot alle nieuwe bestanden gepubliceerd zijn.
Tijdelijke onvolledige bestanden worden niet geactiveerd. Eventueel opruimen
van oude releases vindt alleen met een aparte, goedgekeurde procedure plaats.

## Bestaande stadsreparaties

Groningen, Utrecht en Amsterdam gebruiken nog het oude directe pad en andere
kaartdata (o.a. water, belijning). De nieuwe workflow weigert die slugs
expliciet. Een correctie van Groningen bijvoorbeeld moet eerst de nieuwe
achterwaarts compatibele runtime activeren, daarna de bestaande live SHA van
net.bin én de te wijzigen bundels controleren en alleen de goedgekeurde
bestanden uit een specifiek artefact uploaden. Nieuwe/gewijzigde bundels
eerst en net.bin als laatst; readback, foutafhandeling en herstelbewijs.
De gecontroleerde route voor deze bestaande stads-patchartifacts vraagt een
aparte vervolgwijziging; geen kaartdata in Git toevoegen of het nieuwe
immutable pad gebruiken om de bestaande stadsrelease te omzeilen.

## Lokale controles

```sh
python bronnen/voorrang-in-de-stad/publicatie/test_publicatie.py
python bronnen/tests/workflow-configuratie.py
python bronnen/voorrang-in-de-stad/publicatie/kaartpakket.py maak zuidhorn --bron /tmp/werk/uit --doel /tmp/pakket --commit "$(git rev-parse HEAD)"
```

De SFTP-tests gebruiken uitsluitend tijdelijke lokale bestanden. De echte
kaartbouw, runtime en productieverbinding worden bij de vrijgave van elk
artifact onafhankelijk gecontroleerd. De handmatige Plesk-ZIP blijft reserve.
