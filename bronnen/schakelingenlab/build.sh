#!/bin/sh
# Bouwt schakelingenlab.html, practicum.html en practicum-levels.js uit de bronbestanden in deze map.
# Gebruik:  sh build.sh      (vereist python3)
cd "$(dirname "$0")"
python3 - <<'PY'
fonts = open('fonts.css').read()
head = open('a_head.html').read().replace('/*FONTS*/', fonts)
engine = ['b_core.js', 'c_parts.js', 'e_modules.js', 'f_step3.js', 'd_ui.js', 'g_tidy.js']
js = lambda files: ''.join(open(f).read() for f in files)
end = '\n</script>\n<script src="../../terug.js" defer></script>\n<script type="module" src="../../gedeeld/ruimte-apps.js" data-ruimte-app="circuit"></script>\n</body>\n</html>\n'
# 1. Schakelingenlab (vrij proberen)
open('schakelingenlab.html', 'w').write(head + js(engine) + end)
# 2. Practicum: zelfde stijl en motor, eigen paneel en opdrachten
style_end = head.index('</style>')
phead = head[:style_end].replace('<title>Schakelingenlab – gelijkstroom</title>', '<title>Practicum elektriciteit – Schakelingenlab</title>')
open('practicum.html', 'w').write(phead + open('p_body.html').read() + js(engine + ['h_practicum.js']) + end)
import shutil; shutil.copy('i_levels.js', 'practicum-levels.js')
PY
