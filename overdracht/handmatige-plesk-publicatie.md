# Publiceren via een ZIP in Plesk (reserveroute)

Sinds 6 december 2026 publiceert `publiceer-automatisch.yml` de site na elke merge en elke nacht via SFTP (zie [eenvoudige SFTP-publicatie](eenvoudige-sftp-publicatie/README.md)). Deze ZIP-route blijft bruikbaar als de SFTP-route niet werkt. De ZIP zet dezelfde `versie.json` neer, dus de snelle SFTP-upload werkt daarna gewoon verder.

Besluit eigenaar 20 november 2026: **de eigenaar publiceert handmatig door een ZIP in Plesk uit te pakken**. Een merge naar `main` publiceert niet automatisch. De SFTP-workflow is niet de feitelijk gebruikte route. Zie issue #535.

## Een controleerbaar pakket maken

1. Controleer dat de bedoelde wijzigingen naar `main` zijn gemerged. Open in GitHub **Actions → Basiscontrole en downloadpakket → Run workflow**.
2. Selecteer branch `main`, zet **pakket** op `true` en **browsertests** op `false` (browsersteekproef is uitgesloten).
3. Wacht tot de workflow succesvol is. Download artifact `oefenlab-site-<commit>`. Het artifact bevat `oefenlab-site.zip`; gebruik **die binnenste ZIP** voor Plesk, niet de artifact-omhulling.
4. Noteer de volledige commit-SHA uit de workflow. Controleer vóór het uploaden dat de binnenste ZIP op de root `index.html` en `versie.json` bevat. Er mag geen extra `site/`-bovenmap ontstaan.

De ZIP wordt gemaakt door `tools/maak-site-zip.py`. `versie.json` bevat de volledige Git-commit en SHA256 van alle ingepakte sitebestanden. Het bestand `werkmap_gewijzigd` moet bij de Actions-build `false` zijn. Een ZIP is een **kandidaat voor publicatie**, geen bewijs dat de inhoud live staat.

## Uitpakken in Plesk

1. Maak zo nodig een herstelkopie van de bestaande `httpdocs`-inhoud; verwijder onbekende hostingbestanden niet blind.
2. Upload de **binnenste** `oefenlab-site.zip` naar `httpdocs` en pak de bestanden **rechtstreeks** in `httpdocs` uit, niet in `httpdocs/site` of `httpdocs/oefenlab-site`.
3. Controleer dat het uitpakken volledig is afgerond. Een handmatige ZIP-extractie is niet atomair: bij een onderbreking kunnen oude en nieuwe bestanden door elkaar staan. Start dan niet meteen een volgende wijziging; herstel of pak hetzelfde pakket opnieuw volledig uit.
4. Uitpakken verwijdert niets. Bestanden die uit `main` zijn verdwenen, blijven online staan. Haal die zo nodig zelf weg in Plesk. Het pakket is ongeveer 90 MB (2.248 bestanden, stand 29-11-2026).
5. Let op bestandsrechten en webservertoegang: `versie.json`, `robots.txt` en `sitemap.xml` moeten via HTTPS leesbaar zijn. HTTP 200 met een HTML-foutpagina is geen succes.

## Alleen-lezen controle na upload (zonder browser)

Controleer op **beide hosts** (`https://jtreinders.nl` en `https://www.jtreinders.nl`):

- `/`: HTTP 200, HTML-homepage met Oefenlab-inhoud.
- `/robots.txt`: HTTP 200, echte tekst met robotsregels (geen HTML).
- `/sitemap.xml`: HTTP 200, echte sitemap-XML (geen HTML).
- `/versie.json`: HTTP 200, JSON met `commit` gelijk aan de genoteerde volledige SHA, en een `sha256`-object.
- Enkele gewijzigde HTML-/JS-bestanden: de ontvangen bytes moeten dezelfde SHA256 hebben als in `versie.json`.

Gebruik de bestaande inhoudsvalidator `.github/scripts/http_inhoud.py` als uitgangspunt. De bestaande `.github/scripts/rooktest_publicatie.py` controleert ook de bedoelde commit, maar is **niet** automatisch gekoppeld aan het handmatig uitpakken in Plesk. Een geslaagde GitHub Actions-ZIP-build is dus geen geslaagde publicatietest.

**Afhandeling issue #535:** noteer pakketcommit, publicatiedatum, de gecontroleerde URLs en inhoudsvergelijking. Sluit het issue alleen als de feitelijk gepubliceerde bestanden met de bedoelde release overeenkomen. Bij 403/429, ontbrekend manifest of verkeerde body: status **niet bewezen** en issue openhouden.

## Ontwikkellogboek bevestigen

Na het volledig uitpakken en de geslaagde live controle noteert JT de pakketcommit en de werkelijke publicatiedag in Nederlandse tijd. Geef die gegevens door bij de afsluiting van de publicatie. Neem als releasecontrole ook `/wat-is-er-nieuw/index.html` en `/wat-is-er-nieuw/berichten.json` mee zodra het pakket het logboek bevat.

Een ontwikkelaar of agent haalt actuele main op, voert `python3 tools/logboek.py bevestig <volledige-SHA> --datum JJJJ-MM-DD` uit op een eigen branch en rondt de datumregistratie in één PR af. De opdracht controleert het live pakket op beide hosts en werkt alleen de aantoonbaar uitgeleverde concepten bij. Ga bij een mislukte extractie, niet-kloppende hashes of een onzekere eerste publicatiedag eerst terug naar de publicatiecontrole. Registreer een datum vóór een volgende websiteversie de bewezen pakketcommit vervangt. Zie [ontwikkellogboek](ontwikkellogboek.md).

## Versienummering en beperkingen

De homepage kan de gepubliceerde commit uit `versie.json` tonen. De PR-gebaseerde versieconventie en SemVer-mijlpalen uit issue #100 zijn **nog niet gekoppeld aan een bewezen succesvolle handmatige publicatie**. Het bestaande script `.github/scripts/controleer_versiemijlpaal.py` bepaalt het hoogste gemergede PR-nummer; dat kan bij handmatige publicatie hoger zijn dan de daadwerkelijk gepubliceerde versie. Gebruik dat script niet als bewijs voor de live versie of als automatische mijlpaaltrigger totdat dit is gecorrigeerd.

Straling/Plesk-toegangsbeveiliging valt buiten deze publicatie-instructie en is op verzoek voorlopig geparkeerd.
