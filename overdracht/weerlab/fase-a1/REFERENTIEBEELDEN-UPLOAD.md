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

## Authenticatieonderzoek en aanbevolen oplossing

De mislukte opdracht was `gh release create` met de ZIP als assetargument.
GitHub CLI gebruikt de bestaande omgevingsvariabele `GH_TOKEN`; `gh auth status`
herkent een `ghu_` GitHub App-gebruikerstoken voor `jtreinders`. Er is geen nieuw
persoonlijk toegangstoken aangemaakt of gebruikt. Tokenwaarden zijn niet gelogd.

Met dezelfde authenticatie slagen `GET /user` en repository- en Release-API's.
De repository meldt onder meer `push: true` en `admin: true`. Dit zijn
gebruikersrechten, geen volledige weergave van de machtigingen van het token.
De eerdere opdracht maakte bovendien een Release aan voordat de asset-upload
mislukte: Release-aanmaak via de API was dus toegestaan. Het precieze tokenbereik
is niet uit de ontvangen scopeheaders af te leiden.

De concrete fout betreft de upload naar `uploads.github.com`: HTTP 401
`Bad credentials`. Daarmee is een algemeen ongeldig GitHub-token uitgesloten,
maar de exacte oorzaak van de afwijzing op de uploadhost is niet bewezen.
Hostspecifieke credentialafhandeling in de Codex-uitvoeromgeving is een mogelijke
oorzaak. Leesverzoeken naar de uploadhost leveren invoervalidatiefouten en
bewijzen geen uploadautorisatie. Er is tijdens dit onderzoek geen upload
uitgevoerd. `gh release upload` gebruikt dezelfde uploadhost en authenticatie;
alleen de subopdracht veranderen biedt daarom geen onderbouwde oplossing.

Aanbevolen: gebruik de nieuwe handmatige workflow
`.github/workflows/weerlab-referentiearchief.yml`, na review en een afzonderlijk
merge-akkoord. De workflow kan alleen op `main` in `jtreinders/Oefenlab` publiceren.
Hij gebruikt uitsluitend `GITHUB_TOKEN` met `contents: write`, voert eerst een
API-authenticatiecontrole uit en behoudt bestaande assets zonder overschrijven.
De originele ZIP staat byte-identiek in
`overdracht/weerlab/archief/weerlab-referentiebeelden-2026-10-28.zip`; er wordt
geen nieuw ZIP-bestand opgebouwd. Vóór publicatie worden checksum en ZIP-integriteit
gecontroleerd. Na publicatie wordt de asset opnieuw gedownload, op SHA-256 en
byte-identieke inhoud gecontroleerd en staat de downloadlink in het runoverzicht.
Er zijn geen extra secrets nodig. De workflow is voorbereid, niet gestart;
PR #311 blijft concept en ongemergd.

Beoogde downloadlink (nog niet gepubliceerd of geverifieerd):
https://github.com/jtreinders/Oefenlab/releases/download/weerlab-referentiebeelden-2026-10-28/weerlab-referentiebeelden-2026-10-28.zip

Het grotere `weerlab-beeldarchief-2026-10-31.zip` blijft openstaand.

**Bijgewerkt 27-12-2026:** de workflow is nooit gestart en is verwijderd (besluit JT). De originele ZIP blijft in `overdracht/weerlab/archief/` staan.
