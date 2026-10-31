# Weerlab — referentiebeelden gearchiveerd

De uploadstap is op 28 oktober 2026 uitgevoerd: alle twaalf originele binaire afbeeldingen en het ongewijzigde manifest staan in [../referenties/](../referenties/README.md). Geen bestanden ontbreken. Bestandsnamen, afmetingen, bestandsgroottes en SHA-256-hashes zijn bij ontvangst tegen het manifest gecontroleerd; alle beelden kunnen volledig worden gedecodeerd.

De [primaire visuele referentie](../referenties/wide_high_resolution_illustrated_landscape_scene.png) is nu rechtstreeks beschikbaar. De [visuele specificatie](VISUELE-REFERENTIE-2026-10-27.md) verwijst naar dit originele bestand. Het overzicht onderscheidt eigen ontwerpstudies, een interfacescreenshot en externe voorbeelden. Externe beelden zijn niet automatisch voor publicatie vrijgegeven.

Uitsluitend het referentiearchief en de bijbehorende documentatie zijn voor deze upload gewijzigd. Geen wijziging aan site/, Weerlab-rekenkern of modeladapter. PR #262 blijft concept; geen merge of publicatie.

## Herstelcontrole 31 oktober 2026

`weerlab-referentiebeelden-2026-10-28.zip` is byte voor byte hersteld uit
`.part01`, `.part02`, `.part03a` en `.part03b`, in die volgorde.
Het archief is 16.912.776 bytes groot. SHA-256:
`56e97e669ba1c27e057ffd3bbb617b651fa46ab9d36ff04394d2c67c393cf2ce`.
Deze checksum komt exact overeen met de opgegeven waarde. De ZIP-integriteitscontrole slaagt.

Het archief bevat **13 bestanden: 12 afbeeldingen en manifest.json**. Het manifest
is byte-identiek aan het bestaande oorspronkelijke manifest in `referenties/`.
Alle twaalf afbeeldingen zijn gecontroleerd op SHA-256, bestandsgrootte,
afmetingen en volledige decodering en zijn byte-identiek aan de bestaande
originelen. Er staan geen andere bestanden in de ZIP.

De gebruiker heeft bevestigd dat deze 13 bestanden correct zijn. De eis van
26 bestanden hoort bij het afzonderlijke `weerlab-beeldarchief-2026-10-31.zip`.
Die grotere archiveringstaak staat nog open en is niet voltooid.

Publicatie van de exacte ZIP is goedgekeurd onder tag
`weerlab-referentiebeelden-2026-10-28`. De uploadpoging met GitHub CLI is
mislukt: de asset-upload naar `uploads.github.com` retourneert HTTP 401
(`Bad credentials`), terwijl de gewone GitHub-authenticatie werkt. De
Release-aanmaak is teruggedraaid; de daaropvolgende controle vindt geen Release.
Er is dus nog geen gepubliceerde asset, geverifieerde download of definitieve
downloadlink. Na herstel van de uploadtoegang moet de oorspronkelijke ZIP
worden geüpload en opnieuw gedownload voor SHA-256-controle.
De website is niet gewijzigd.
