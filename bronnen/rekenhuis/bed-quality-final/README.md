# Fase 1: laatste gamingbedronde

**NO-GO; geen productieassets.** Zie [beoordeling](../../../overdracht/rekenhuis-assetproductie/fase-1/resultaten.md).

`refine.py` opent de daadwerkelijke #398-scène en past die éénmalig aan. `renders/` bewaart vier echte objectrenders, vier afzonderlijke Cycles-schaduwrenders en één bewerkbare neutrale .blend. `export.py` maakt lossless PNG/WebP op 1280/640/320 met ingebed sRGB en de contact-/vergelijkingsbladen. `validate_exports.py` controleert alpha, pixels en profiel en draait de oorspronkelijke PNG-validator op 640. `check_scene.py` controleert de werkelijke geëvalueerde geometrie en registratie. `room.html`/`capture.py` zijn alleen de gevraagde geïsoleerde kamerschil en screenshots, zonder productie-integratie.

Geen beeldretouche. Schaduwstaarten, samplingruis en slechte kussenplooien blijven zichtbaar en zijn onderdeel van het NO-GO. De oude bronbestanden zijn ongewijzigd. Fase 2/3 is niet gestart.
