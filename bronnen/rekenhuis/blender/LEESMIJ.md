# Blender-basis voor Rekenhuis-meubels

`rhblender.py` bevat de vaste camera, het licht, de schaduwvanger, de materialen (in sRGB)
en de export naar vier WebP-richtingen met anker en maat.
`meubels.py` bevat per meubel een bouwfunctie (afmetingen in tegels, voorkant = -Y).

    python3.11 -m venv /tmp/bv && /tmp/bv/bin/pip install bpy pillow
    /tmp/bv/bin/python bronnen/rekenhuis/blender/meubels.py cozy-bed /tmp/rh-out 32

Camera: orthografisch, X 60°, Y 0°, Z 45°: tegelranden lopen exact 2 opzij, 1 omlaag,
zoals `project()` in `world.mjs`. Het model draait per kwartslag; de camera nooit.
Het anker wordt uit de camera berekend (hoek (0,0) van de footprint), niet op het oog.
