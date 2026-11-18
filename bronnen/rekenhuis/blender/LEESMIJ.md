# Blender-meubels voor het Rekenhuis

Vaste camera voor alle meubels, zodat elk beeld precies op de vloer past:
orthografisch, rotatie X 60°, Y 0°, Z 45°. Vloerranden lopen dan onder 26,57°,
gelijk aan `project(x,y)` in `site/wiskunde/rekenhuis/world.mjs` (2 opzij, 1 omlaag).
1 Blender-eenheid = 1 vloertegel. Het meubel draait in stappen van 90°, de camera nooit.

`retro-bureau.py` bouwt het Retro-bureau (naar een Blender-voorbeeld van de zoon van JT)
en rendert de vier richtingen transparant, met anker en maat in `retro-bureau-meta.json`.

    python3.11 -m venv /tmp/bv && /tmp/bv/bin/pip install bpy
    /tmp/bv/bin/python bronnen/rekenhuis/blender/retro-bureau.py --out /tmp/bureau --samples 128

Daarna: bijsnijden en schalen naar scene-eenheden (40 per halve tegelbreedte) en
`retro-assets.mjs` bijwerken; `python3 bronnen/rekenhuis/bouw-browser.py` bouwt de browsermodule.
