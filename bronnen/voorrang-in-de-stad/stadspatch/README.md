# Bewaakte bestaande Groningen-patch

Deze route is onderdeel van de door JT op 29-12-2026 goedgekeurde
gecontroleerde kaartpublicatie. De nieuwe kaartreleases (#2767) en
broncorrecties van #2764 moeten eerst in main staan, evenals de compatibele
runtime. Er wordt niets automatisch op push of pull request gepubliceerd;
geen schrijvende dispatch zonder vrijgave van het specifieke artifact.

Anders dan nieuwe kaartgebieden heeft Groningen nog een rechtstreeks
bestandspad onder `/httpdocs/voorrang-in-de-stad/`. Deze eenmalige, passende
patch is gebonden aan de werkelijk onderzochte bronrelease (net.bin met
SHA-256 1aefe01473596b0052260e4427ab35d674fe445bd43f9dbe11ed0dabae99de1c).
Er zijn precies drie goedgekeurde kaartpakjes en één netbestand. Voor elk
staat de exacte oude SHA of expliciete afwezigheid in de broncode. Een
andere live release wordt geweigerd, niet automatisch opnieuw geïnterpreteerd.

## Stappen

1. Eerst de actuele achterwaarts compatibele runtime publiceren via de
   gewone siteworkflow. De runtime verwerkt optioneel `fietsAfstand`;
   oude kaarten blijven werken. De daadwerkelijke runtime moet in het
   verkeersspel met WebGL en Net worden getest.
2. Start **Bestaande Groningen-kaart bewaakt repareren → bouwen** op main.
   Zonder aangemelde Actions-interface: maak een afzonderlijke PR die alleen
   bronnen/voorrang-in-de-stad/stadspatch/verzoek.json wijzigt, bijvoorbeeld:

       {"schema":"oefenlab-stadspatchverzoek-v1","verzoek_id":"2026-12-29-groningen-bouw-001","actie":"bouwen","stad":"groningen"}

   Alleen een zuivere main-push van dat ene gewone verzoekbestand met een
   nieuwe ID is toegestaan; elke andere meegemergde wijziging blokkeert.
   Deze job heeft uitsluitend leesrechten, geen SFTP-secrets. Haalt de vier
   publieke bronpaden op, vergelijkt met de vaste SHA's (of verwachte 404),
   en bouwt in een lege werkmap de drie ontbrekende randblokken opnieuw
   met de geteste scripts van #2764. Behoudt alle oude bundelleden exact,
   voegt drie randblokken toe en past uitsluitend Parkweg richting 0
   fietsafstand (4,15) aan in net.bin. Pakketvalidator vergelijkt de hele
   oude/nieuwe JSON-boom en exacte bundelleden; onverwachte wijziging blokkeert.
   De bouwjob draait ook echte Net-dekking én daadwerkelijke wegmesh-gate
   (#2764) tegen de op main vastgelegde spel-runtime (Node24): 616 nieuwe
   rijlijnpunten en 136 Parkweg-rijlijn/bochtprobes, geen ontbrekende
   wegdriehoek of hoogteverschil >0,35m. Twee bestaande probes zijn
   SHA-gepind en uitpak.js is SHA-gepind; gewijzigde bron/runtime stopt
   deze eenmalige kandidaat vóór artifactupload.
3. Het artifact bevat alleen `voor/` (originele bestanden voor herstel),
   `na/` (de vier kandidaatbestanden) en `patch-manifest.json` met exacte
   voor- en na-SHA's, bestandsgrootten, volgorde en broncommit. Download en
   controleer exact deze nieuwe bytes met de actuele runtime en de
   onafhankelijke dekking/mesh-tests. De openbare kaartbron kan tussen runs
   veranderen; eerder lokaal testbewijs is geen vervanging van deze review.
   Het manifest SHA-256 en de bouwrun-ID staan in de Actions-samenvatting.
4. Bereken de exacte actuele runtimevingerafdruk:
   `python bronnen/voorrang-in-de-stad/stadspatch/publiceer_stad.py runtime`.
   Dit leest bekende publieke index/app/verkeer/beeld/uitpak/zeil-bestanden
   en controleert aanwezigheid van de overeengekomen runtimefunctie. Een
   geconstateerde string is nog geen functietest; de review hierboven is
   noodzakelijk.
5. Kies desgewenst eerst `controleren` met run-ID en beide vooraf beoordeelde
   hashes; volgt alleen publieke HTTPS- en artifactcontrole, geen SFTP.
6. Kies uitsluitend na vrijgave `publiceren` op main met dezelfde hashes,
   run-ID en bevestiging `PUBLICEREN_STADSPATCH`. De reguliere siteupload
   en nieuwe kaartreleaseworkflow delen dezelfde concurrencygroep, en
   de bestaande SSH-sleutel/known_hosts en SFTP_PUBLICATIE_ACTIEF gelden.
   Geen Plesk-zip, secretswijziging of root-manifest. Zonder Actions-interface:
   maak na vrijgave een afzonderlijke PR met uitsluitend hetzelfde
   verzoekbestand en deze exacte velden:

       {"schema":"oefenlab-stadspatchverzoek-v1","verzoek_id":"2026-12-29-groningen-publicatie-001","actie":"publiceren","stad":"groningen","bouwrun":"123","patch_sha256":"<64 hex>","runtime_sha256":"<64 hex>","bevestig":"PUBLICEREN_STADSPATCH"}

   Gebruik de daadwerkelijk beoordeelde ID en hashes; placeholders werken
   niet. Een controleren-verzoek heeft dezelfde velden en lege bevestig;
   een herstelverzoek heeft actie herstellen en bevestiging HERSTEL_STADSPATCH.
   Geen gelijktijdige andere branches mergen terwijl de shared SFTP-groep
   de productiejob afhandelt.
7. Alle vier werkelijke SFTP- én publieke HTTP-bronhashes worden opnieuw
   gecontroleerd vóór enige schrijfopdracht. Alleen oorspronkelijke of
   exact reeds geschreven goedgekeurde bytes zijn toegestaan. Eerst
   drie kaartbundels, dan net.bin als laatst, alleen nadat alle bundels
   publiek exact leesbaar zijn. Iedere write gebruikt exclusieve tempnaam,
   SHA-teruglezing en rename uit de bestaande hoofdsite-uploader. Runtime
   blijft exact gecontroleerd; na iedere write en aan het eind SFTP &
   HTTPS-readback. Er wordt niets verwijderd en niets buiten deze vier
   paden gewijzigd.
8. Herhaal een onderbroken publicatie uitsluitend met hetzelfde artifact
   en hashes; reeds goedgekeurde bestanden worden overgeslagen. Een
   bewuste rollback vereist een aparte `herstellen`-dispatch met
   `HERSTEL_STADSPATCH`, dezelfde artifact-hash en goedgekeurde actuele
   runtimehash. Herstel oude net.bin **eerst**, daarna de bestaande
   bundels. Het nieuwe losse pakje dat eerder niet bestond, blijft staan
   maar is niet in het oude netwerk geregistreerd. Geen delete.
   Behoud het oude artifact lokaal vóór verval (7 dagen); verlies van
   het artifact betekent geen automatische herbouw van rollbackbytes.
   Onverwachte bytes stoppen elke update of rollback.

## Afbakening en bewijs

Geen andere steden, geen willekeurige paden uit dispatchinputs en geen
binaire bronbestanden in Git. Amsterdam en Utrecht wachten op definitief
geverifieerde bron/probleemoplossingen en krijgen pas na onafhankelijke
review hun eigen specifieke plan. De lokale echte Groningen-kandidaat
uit #2764 is geaccepteerd door deze validator; de nieuw gebouwde Actions-
artifactbytes moeten opnieuw worden getest.

```sh
python bronnen/voorrang-in-de-stad/stadspatch/test_patch.py
python bronnen/tests/workflow-configuratie.py
```

Alle patchvolgorde- en rollbacktests gebruiken tijdelijke lokale
gesimuleerde SFTP+HTTP. De gedeelde atomische uploadhelper is ook via een
echte lokale Paramiko-protocolverbinding getest in #2767.
Productie-SFTP en de echte GitHub-bouwrun zijn nog niet uitgevoerd.
