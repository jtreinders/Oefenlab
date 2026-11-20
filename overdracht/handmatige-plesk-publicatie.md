# Publiceren via een ZIP in Plesk (actuele werkwijze)

Besluit eigenaar 20 november 2026: **de eigenaar publiceert handmatig door een ZIP in Plesk uit te pakken**. Een merge naar `main` publiceert niet automatisch. De SFTP-workflow is niet de feitelijk gebruikte route. Zie issue #535.

## Een controleerbaar pakket maken

1. Controleer dat de bedoelde wijzigingen naar `main` zijn gemerged. Open in GitHub **Actions → Basiscontrole en downloadpakket → Run workflow**.
2. Selecteer branch `main`, zet **pakket** op `true` en **browsertests** op `false` (browsersteekproef is uitgesloten).
3. Wacht tot de workflow succesvol is. Download artifact `oefenlab-site-<commit>`. Het artifact bevat `oefenlab-site.zip`; gebruik **die binnenste ZIP** voor Plesk, niet de artifact-omhulling.
4. Bewaar de link van de geslaagde run. Het getal direct na `/actions/runs/` in die link is de **run-ID**. Kopieer ook de **volledige commit-SHA** van 40 tekens. Klik op de verkorte commit bij de run en gebruik op de commitpagina de knop om de volledige SHA te kopiëren. Dezelfde SHA staat na `oefenlab-site-` in de artifactnaam.
5. Open de binnenste ZIP op je computer. Controleer dat je meteen `index.html` en `versie.json` ziet, zonder map `site/` eromheen. Het bronartifact is zeven dagen beschikbaar. Voer de verificatie uit binnen die termijn.

De ZIP wordt gemaakt door `tools/maak-site-zip.py`. `versie.json` bevat de volledige Git-commit en SHA256 van alle ingepakte sitebestanden. Het bestand `werkmap_gewijzigd` moet bij de Actions-build `false` zijn. Een ZIP is een **kandidaat voor publicatie**, geen bewijs dat de inhoud live staat.

## Uitpakken in Plesk

1. Maak zo nodig een herstelkopie van de bestaande `httpdocs`-inhoud; verwijder onbekende hostingbestanden niet blind.
2. Upload de **binnenste** `oefenlab-site.zip` naar `httpdocs` en pak de bestanden **rechtstreeks** in `httpdocs` uit, niet in `httpdocs/site` of `httpdocs/oefenlab-site`.
3. Controleer dat het uitpakken volledig is afgerond. Een handmatige ZIP-extractie is niet atomair: bij een onderbreking kunnen oude en nieuwe bestanden door elkaar staan. Start dan niet meteen een volgende wijziging; herstel of pak hetzelfde pakket opnieuw volledig uit.
4. Let op bestandsrechten en webservertoegang: `versie.json`, `robots.txt` en `sitemap.xml` moeten via HTTPS leesbaar zijn. HTTP 200 met een HTML-foutpagina is geen succes.

## De publicatie controleren in GitHub Actions

1. Open **Actions → Handmatige Plesk-publicatie controleren → Run workflow**. Kies branch **main**.
2. Vul bij **pakket_run_id** het getal uit de link naar **Basiscontrole en downloadpakket** in. Vul bij **pakket_commit** de volledige commit-SHA van diezelfde run in.
3. Klik op **Run workflow** en open de nieuwe run. Bekijk **Summary** voor de eindstatus en de eventuele afwijkingen. Download onder **Artifacts** desgewenst **publicatiebewijs**. Daarin staan een leesbaar Markdown-rapport en een JSON-rapport met de resultaten per bestand.
4. Bij **GESLAAGD** kwamen de gecontroleerde bestanden op het genoemde UTC-tijdstip overeen met het pakket. De workflow controleert de homepage via twee paden, het manifest, robots.txt, de sitemap en telkens twee CSS-bestanden, JavaScript-bestanden, JSON-catalogi en labpagina’s. Hij gebruikt dezelfde selectie op `jtreinders.nl` en `www.jtreinders.nl`. Andere serverbestanden en het gedrag van de website in een browser vallen buiten deze controle.

De workflow doet alleen HTTPS-verzoeken en schrijft de rapporten naar GitHub Actions. Elke herhaling krijgt een eigen rapport.

### Bij MISLUKT

- **Niet-uitvoerbare controle bij het pakket.** Controleer of de run-ID en commit uit dezelfde geslaagde pakketrun op `main` komen. Bij een verlopen artifact, ongeldige ZIP of onjuiste rechten maak je een nieuw pakket. Pak dat handmatig uit in Plesk voordat je met de nieuwe run-ID en commit verifieert.
- **Niet-uitvoerbare controle bij de website.** Bij 403 controleer je de bestandsrechten en webservertoegang in Plesk. Een bestand uit de ZIP hoort rechten `0644` te hebben. Bij 404 controleer je of het bestand volledig is uitgepakt, rechtstreeks in `httpdocs`. Bij een redirect controleer je de doorverwijzingen voor het genoemde domein en pad. Beide domeinen moeten de bestanden rechtstreeks via HTTPS kunnen leveren.
- **Inhoudsverschil.** Vergelijk het genoemde pad en domein met het pakket. Controleer of je de juiste ZIP volledig hebt uitgepakt en of een cache nog oude bestanden levert. Als de publicatie onvolledig was, pak je het bedoelde pakket opnieuw uit. Een HTML-foutpagina kan ook HTTP 200 geven. In dat geval geeft het rapport een afwijking in het inhoudstype of de bestandsinhoud.
- **Tijdelijk netwerkprobleem.** Probeer later opnieuw met dezelfde gegevens bij een time-out, HTTP 429 of een serverfout (5xx). Blijft het probleem terugkomen, controleer dan de beschikbaarheid van het genoemde domein.

## Versienummering en beperkingen

De homepage kan de gepubliceerde commit uit `versie.json` tonen. De PR-gebaseerde versieconventie en SemVer-mijlpalen uit issue #100 zijn **nog niet gekoppeld aan een bewezen succesvolle handmatige publicatie**. Het bestaande script `.github/scripts/controleer_versiemijlpaal.py` bepaalt het hoogste gemergede PR-nummer; dat kan bij handmatige publicatie hoger zijn dan de daadwerkelijk gepubliceerde versie. Gebruik dat script niet als bewijs voor de live versie of als automatische mijlpaaltrigger totdat dit is gecorrigeerd.

Straling/Plesk-toegangsbeveiliging valt buiten deze publicatie-instructie en is op verzoek voorlopig geparkeerd.
