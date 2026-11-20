# Straling beveiligen op Plesk

Dit is de serverconfiguratie voor [issue #99, onderdeel 4](https://github.com/jtreinders/Oefenlab/issues/99).
De beheerder stelt deze in op het domein `jtreinders.nl`. De SFTP-publicatie
schrijft bestanden naar `httpdocs`. De beveiligde map en gebruikers worden in
Plesk beheerd en blijven bij een volgende SFTP-publicatie actief.

## Inventaris vóór de wijziging

| Pad onder `/natuurkunde/straling/` | Anonieme HTTP-respons op 18 november 2026 | Inhoud |
| --- | --- | --- |
| Het mapadres | 200 | Toegangsscherm |
| `index.html` | 200 | Toegangsscherm en afhandeling van de bestaande code |
| `vraag.js` | 200 | Clientzijdige codecontrole |
| `animatie.html` | 200 | Complete HTML5-animatie met ingebedde inhoud |
| `ruffle/` | 403 | Oud mapadres. Een 403 op de map geeft geen uitsluitsel over bestanden erin. |

Een anonieme GET op `animatie.html` leverde 5.597.963 bytes op. De Git-blobhash
van de respons kwam overeen met het bestand op `main`. Het JavaScript kan de
weergave sturen nadat de browser de HTML al heeft ontvangen. Er is geen
browser geopend. Gedeelde sitebestanden en de tegelafbeelding worden buiten
de map geladen en blijven publiek.

## Plesk instellen

1. Open voor `jtreinders.nl` **Websites & Domains → Apache & nginx Settings**.
   Gebruik **Proxy mode**, zodat Apache de mapbeveiliging kan toepassen.
   Schakel **Serve static files directly by nginx** en **Smart static files processing** uit. Controleer ook
   eventuele eigen nginx-regels, aliases en caches. Elk verzoek voor
   `/natuurkunde/straling/` en bestanden daaronder moet langs Apache, ook
   voor extensies zoals `.html` en `.js`. Schakel nginx-caching voor
   deze map uit of, als dat alleen domeinbreed kan, voor dit domein.
   Domeinbrede opties kunnen ook de levering van andere statische bestanden
   beïnvloeden. Vraag de hoster om een uitzondering voor deze map als
   de benodigde instellingen ontbreken of alleen domeinbreed kunnen.
2. Open **Websites & Domains → Password-Protected Directories**. Voeg
   `/natuurkunde/straling` toe onder de documentroot `httpdocs`.
   Geef de map bijvoorbeeld de naam **Animatie Straling**. Maak in Plesk
   een gedeelde gebruikersnaam met een apart, sterk wachtwoord aan.
   Deel die gegevens alleen met de leerlingen voor wie de animatie bedoeld
   is. Bewaar ze in Plesk en buiten Git.
3. Dwing HTTPS af met de permanente HTTP-naar-HTTPS-omleiding in
   **Hosting Settings**. Controleer eventuele andere domeinnamen, aliases en
   documentroots die dezelfde bestanden aanbieden. Verwijder ongebruikte
   kopieën en controleer in **File Manager** of er nog oude bestanden of
   mappen staan, zoals `ruffle/`. De SFTP-uploader verwijdert zulke resten
   niet. Wis eventuele server- en CDN-caches voor de Straling-URL’s.
   Eerder gedownloade kopieën kunnen niet worden ingetrokken.
4. Leg de HTTP-uitkomsten hieronder vast voordat je de beveiligde toegang
   verstrekt. Als anonieme bestanden nog met 200 worden geleverd,
   laat de hoster de nginx-route corrigeren. Als Apache-proxying niet
   beschikbaar is, kan de hoster HTTP Basic Auth rechtstreeks op nginx
   instellen voor de hele map, met het wachtwoordbestand buiten
   `httpdocs`. Gebruik één van deze serverroutes.

Leerlingen krijgen eerst de HTTP-aanmeldprompt en daarna het bestaande
codescherm. De huidige toegangscode, de animatie en de docentfunctie
`#maak=` blijven werken. De HTTP-aanmelding beschermt ook rechtstreekse
bestandsverzoeken van bezoekers zonder Plesk-inloggegevens. Een leerling
die bij de server is aangemeld, heeft op serverniveau toegang tot de hele map.

Zie [Plesk Password Protection](https://support.plesk.com/hc/en-us/articles/12377592309527-How-to-configure-a-password-protected-directory-in-Plesk),
[Plesk Apache en nginx-instellingen](https://docs.plesk.com/en-US/obsidian/customer-guide/websites-and-domains/hosting-settings/apache-and-nginx-settings.72320/).

## Controle zonder browser

`python3 tools/controleer.py` controleert de bestandsinventaris, identieke
kopieën elders onder `site/` en verwijzingen vanuit de catalogus. De
statische controle kan de Plesk-configuratie niet uitlezen.

Na het instellen van Plesk controleert de beheerder HTTP met GET en schrijft
curl de responsbody weg naar `/dev/null`:

```sh
basis=https://jtreinders.nl/natuurkunde/straling/
for pad in '' index.html animatie.html vraag.js; do
  curl -sS -o /dev/null -D - "${basis}${pad}"
done
```

Verwacht voor alle vier de URL’s `401` met `WWW-Authenticate: Basic`.
Controleer eventuele oude bestanden ook afzonderlijk. Controleer het
HTTP-adres op een HTTPS-omleiding en herhaal de controle voor eventuele
aliases. Voer daarna via de wachtwoordprompt van curl een GET uit op elk
van de vier URL’s met `curl -sS -o /dev/null -D - --user GEBRUIKERSNAAM URL`.
Met de juiste gegevens verwacht je voor alle vier `200`. Voer nooit het
wachtwoord als onderdeel van het commando in.
