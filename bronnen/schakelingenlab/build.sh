#!/bin/sh
# Bouwt schakelingenlab.html, practicum.html en practicum-levels.js uit de bronbestanden in deze map.
# Gebruik:  sh build.sh      (vereist python3)
cd "$(dirname "$0")"
python3 - <<'PY'
fonts = open('fonts.css').read()
head = open('a_head.html').read().replace('/*FONTS*/', fonts)
# canonical-link direct na de titel (zoals op de site)
canon = lambda h, naam: h.replace('</title>\n', f'</title>\n<link rel="canonical" href="https://jtreinders.nl/natuurkunde/schakelingenlab/{naam}">\n', 1)
engine = ['b_core.js', 'c_parts.js', 'e_modules.js', 'f_step3.js', 'd_ui.js', 'g_tidy.js']
js = lambda files: ''.join(open(f).read() for f in files)
end = '\n</script>\n<script src="../../terug.js" defer></script>\n</body>\n</html>\n'
# 1. Schakelingenlab (vrij proberen)
open('schakelingenlab.html', 'w').write(canon(head, 'schakelingenlab.html') + js(engine + ['kirchhoff.js']) + end)
# 2. Practicum: zelfde stijl en motor, eigen paneel en opdrachten
style_end = head.index('</style>')
phead = head[:style_end].replace('<title>Schakelingen bouwen | Oefenlab</title>', '<title>Practicum elektriciteit | Oefenlab</title>')
phead = phead.replace('Bouw zelf schakelingen met gelijkstroom. Meet spanning en stroom en zet je metingen in een tabel.',
    'Practicum elektriciteit op het scherm: bouw schakelingen volgens de opdracht, meet U en I en controleer je antwoord.')
open('practicum.html', 'w').write(canon(phead, 'practicum.html') + open('p_body.html').read() + js(engine + ['h_practicum.js']) + end)
import shutil; shutil.copy('i_levels.js', 'practicum-levels.js')
PY
