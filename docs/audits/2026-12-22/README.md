# Oefenlab — auditarchief 22 december 2026

Dit is de reproduceerbare ontwikkelversie van het aan JT geleverde auditpakket. Geen wijziging in site/. [Regie #1973](https://github.com/jtreinders/Oefenlab/issues/1973).

- [Methodiek en dekking](LEESMIJ.md) (oorspronkelijke methodiek).
- [Ronde 1: beeldkwaliteit en bronnen](ronde1/README.md), [individuele steekproef](ronde1/individuele-beeldscan.csv), [eigen proefbeelden](ronde1/proefbestanden/).
- [Ronde 2: uitleg](ronde2/02-uitleg-beoordeling.md), [uitleg-inventaris](ronde2/02-uitleg-inventaris.csv), [LO en MVT](ronde2/03-LO-en-mvt.md), [Exact](ronde2/Exact-uitlegaudit.md), [aanvulling](ronde2/Exact-aanvulling.md), [offline grafiekproef](ronde2/02-proef-grafieken.html).
- [Ronde 3: techniek](ronde3/Techniek.md), [paginadossier](ronde3/Techniek-paginadossier.md), [beeldscan](ronde3/Techniek-rasterbeelden.csv).

## Archiefgrens
Het originele ZIP-pakket (Oefenlab-audit-22-december-2026.zip) is aan JT persoonlijk geleverd. Hier zijn de tekstuele bevindingen, geselecteerde inventarissen, bronverwijzingen en eigen SVG/HTML-proeven opgenomen. Oorspronkelijke licentiekaarten staan in ronde1; de CC/PD-originelen blijven in het ZIP-pakket en zijn via de daar genoemde bronlinks terug te vinden; geen dubbele binaire bestanden in de repository. De grote ruwe beeldindices blijven in het ZIP-pakket; het actuele centrale beeldregister is een afzonderlijke ontwikkeltaak. Vertrouw niet op verouderde snapshots als actuele productie-inventaris. Inventaris-CSV's zijn gefilterd op niet-openbare spelroutes; oorspronkelijke totalen betreffen de auditmomentopname en kunnen daarom hoger zijn dan de openbare CSV-rijtellingen. De oorspronkelijke LEESMIJ noemt ook ZIP-bijlagen die hier bewust niet opnieuw zijn opgeslagen.

## Uitvoerplan — GitHub Issues is enige takenregister
- P1 [Technische leidingen #1975](https://github.com/jtreinders/Oefenlab/issues/1975) en [turbines/stoom/warmtepomp #1977](https://github.com/jtreinders/Oefenlab/issues/1977). [Vakinhoud #1974](https://github.com/jtreinders/Oefenlab/issues/1974).
- P2 [Exact en biologie #1978](https://github.com/jtreinders/Oefenlab/issues/1978), [taal, LO, mens-maatschappij #1979](https://github.com/jtreinders/Oefenlab/issues/1979).
- P3/P4 [Beelden en animaties #1976](https://github.com/jtreinders/Oefenlab/issues/1976), gekoppeld aan bestaande #1749 en #513. P4 pas nadat noodzakelijke inhoud en uitleg kloppen.
- Bestaande vakdocent- en JT-goedkeuringen behouden. Geen dubbel werk; actuele bron en open PR's vooraf vergelijken.
- Claude inhoud/uitleg en broncorrectheid, Codex implementatie/test, Dot beeldkwaliteit en finale beoordeling. Per lab kleine PR; regie in #1973.

## Definitie gereed
1. Vastgesteld op actuele bron (bewijs/pad, ernst en verwachte leerlingactie).
2. Uitgevoerd; per toestand juiste informatie en bediening, passende lokale beeldbron, bronrechten en tekstalternatief.
3. Getest met vereiste controles en relevante regressies; 390/1280, toetsenbord/reduced motion waar van toepassing. Beschermde referentieapps afzonderlijk JT-akkoord.
4. Gemerged volgens AGENTS.md; geen onbevoegde workflowwijzigingen.
5. Live gecontroleerd op uitgeleverde versie en gewijzigde toestand; GitHub-merge alleen is geen bewijs dat een beeld op live werkt. Koppel bewijs aan issue/PR. Sluit issue volgens AGENTS en registreer feitelijke publicatiecontrole.
