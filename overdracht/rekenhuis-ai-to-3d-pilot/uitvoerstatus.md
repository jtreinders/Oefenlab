# Gamingbed — daadwerkelijk uitgevoerd op 8 november 2026

Branch `research/rekenhuis-ai-to-3d-single-model-20261108`, PR #398. De eerdere blokkade (geen Blender) is opgelost: in deze omgeving is Blender 4.3.2 beschikbaar. Geen installatie nodig. De Blender-build mist OpenImageDenoise; het script schakelt denoising expliciet uit.

**Vier renders en één bewerkbaar Blender-model geproduceerd en technisch gecontroleerd.** Alle vier eindaanzichten zijn visueel bekeken. Twee visuele correcties uitgevoerd na de nulmeting: constructie/camera/stof, daarna doorsnijding bij het voeteneinde. Het definitieve script is vanuit de repository uitgevoerd. Vier RGBA-pixelhashes zijn identiek aan de voorafgaande eindrun.

[Resultaten en resterende verbeterpunten](resultaten.md) · [Vier aanzichten](../../bronnen/rekenhuis/ai-to-3d-pilot/renders/contact-sheet.png) · [AI-vergelijking](../../bronnen/rekenhuis/ai-to-3d-pilot/renders/reference-comparison.png) · [Model](../../bronnen/rekenhuis/ai-to-3d-pilot/renders/gaming-bed.blend)

- `validate_bed.py`: geslaagd op vier echte 640×640 RGBA-renders, minimaal 75 px marge.
- `pytest test_validate_bed.py`: 4/4 geslaagd.
- `check_scene.py`: geslaagd; 15 meshes, vier poten op z=0, identieke geëvalueerde geometrie bij vier kwartslagen, exact isometrische camera, vast vloeranker.
- `python3 tools/controleer.py`: geen fouten; één bestaande Meetlab-waarschuwing.
- `node --test bronnen/rekenhuis/tests/model.test.mjs`: 101/101 geslaagd (circa 106 seconden).

**Visueel NO-GO voor productie/opschaling.** Geometrische consistentie is bewezen binnen deze scène, maar stof/licht blijven voorlopig 3/5 tegenover 4/5 van het AI-hoofdbeeld uit #394. Natuurlijke plooien, kussenranden, stiksels, zoom/hoeken, contactschaduw en verhoudingen vragen verdere uitwerking. Spelfootprint 1×2 blijft onveranderd en is nog niet op deze brongeometrie geregistreerd. Geen bureau- of stoelproef gestart.

Alleen de twee onderzoeksmappen gewijzigd. Geen nieuwe spelkamer-/mobiele browsertests of browserscreenshots; de beelden zijn echte Blender-stills/contactbladen. De bredere uitvoeropdracht (1280-bronexports, WebP/320, spelcamera/footprint en mobiele vergelijking) blijft open. Geen merge of publicatie.
