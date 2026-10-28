# Weerlab — referentiebeelden archiveren

Op 28 oktober 2026 zijn twaalf in de projectchat beschikbare referentiebeelden verzameld in één archief, inclusief afmetingen en SHA-256. Dit zijn zowel eigen ontwerpstudies als door de gebruiker aangeleverde voorbeelden. De voorbeeldbeelden zijn **referenties**, geen automatisch voor publicatie vrijgegeven site-assets.

**Nog niet in GitHub:** de twaalf binaire beelden. Ze zijn in deze chat beschikbaar in `weerlab-referentiebeelden-2026-10-28.zip`. De GitHub-connector kan hier geen lokale binaire bestanden rechtstreeks in een commit opnemen. Dit document is daarom een inventaris, **geen claim dat de beelden al in de repository staan**.

## Uploadprocedure voor Codex met toegang tot het ZIP-bestand
1. Pak het archief uit in de repository-root. De paden beginnen bij `overdracht/weerlab/referenties/`.
2. Controleer alle SHA-256-hashes uit `manifest.json`.
3. Commit uitsluitend deze referentiemap op een afzonderlijke branch of de A1-branch van PR #262. Maak geen wijzigingen aan `site/`.
4. Controleer dat GitHub alle twaalf afbeeldingen als binaire bestanden weergeeft; vergelijk grootte en hashes.
5. Werk `VISUELE-REFERENTIE-2026-10-27.md` bij met een relatief pad naar `wide_high_resolution_illustrated_landscape_scene.png`.
6. Meld expliciet welke afbeeldingen gebruikersreferenties zijn en welke gegenereerde ontwerpstudies; gebruik derdenbeelden niet automatisch op de livewebsite.

De volledige originele PNG van 27 oktober is het primaire **kwaliteitsreferentiebeeld**; de andere elf zijn aanvullende visuele voorbeelden, ontwerpstudies en screenshots. Een referentiebeeld is niet automatisch een gescheiden illustratielaag.
