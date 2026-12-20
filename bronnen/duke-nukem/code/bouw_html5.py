#!/usr/bin/env python3
"""Bouwt site/speelhal/duke-nukem/index.html (één bestand, offline).
Gebruik (vanuit de map bronnen/duke-nukem):  python3 code/bouw_html5.py [uitvoerbestand]
Leest de originele (uitgepakte) spelbestanden uit data/spel/ en de HQ-sprites uit data/reduke/."""
import base64, json, os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
BASIS = os.path.dirname(HIER)
UIT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(BASIS, '..', '..', 'site', 'speelhal', 'duke-nukem', 'index.html')
data = {}
SPEL = os.path.join(BASIS, 'data', 'spel')
for n in sorted(os.listdir(SPEL)):
    if n.upper().endswith('.DN1') and not n.upper().startswith('MY_DEMO'):
        data[n.upper()] = base64.b64encode(open(os.path.join(SPEL, n), 'rb').read()).decode()
for f in ['hq_sprites.png', 'hq_border.png']:
    data[f.upper()] = base64.b64encode(open(os.path.join(BASIS, 'data', 'reduke', f), 'rb').read()).decode()
js = open(os.path.join(HIER, 'dn1.js'), encoding='utf-8').read().replace('</script', '<\\/script')
html = open(os.path.join(HIER, 'template.html'), encoding='utf-8').read()
html = html.replace('/*DATA*/', 'window.DN1_DATA=' + json.dumps(data) + ';').replace('/*GAME*/', js)
open(UIT, 'w', encoding='utf-8').write(html)
print(UIT, os.path.getsize(UIT) // 1024, 'kB,', len(data), 'bestanden')
