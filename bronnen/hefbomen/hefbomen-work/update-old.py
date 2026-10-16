from pathlib import Path
import re
for name in ['krachten-tekenen.html','krachten-samenstellen.html']:
 s=(Path('krachten-review/krachten')/name).read_text()
 s=re.sub(r'<link rel="stylesheet" href="https://fonts.googleapis.com/[^\"]+">','<link rel="stylesheet" href="../../gedeeld/oefenlab.css">',s)
 a=s.index('@media (prefers-color-scheme: dark)');b=s.index('\n*{box-sizing',a);s=s[:a]+s[b:]
 s=s.replace('<body>','<body data-vak="natuurkunde">')
 s=s.replace('</style>','''/* Aansluiting op de gedeelde Oefenlab-stijl; diagramkleuren blijven onderscheidbaar. */
:root{--bg:var(--ol-bg);--surface:var(--ol-surface);--ink:var(--ol-ink);--muted:var(--ol-soft);--line:var(--ol-line);--good:var(--ol-good);--bad:var(--ol-bad);--good-bg:var(--ol-good-bg);--bad-bg:var(--ol-bad-bg);--body:var(--ol-font)}
.niveau[aria-pressed="true"]{border-color:var(--vak)}
</style>''')
 s=s.replace('<title>', '<meta name="description" content="Oefen met krachtpijlen, meten en rekenen. Bekijk de uitleg stap voor stap.">\n<title>',1)
 s=s.replace('← Alle onderdelen','← Krachtenoverzicht')
 s=s.replace('</nav>\n</div>\n\n<script>','<a href="../hefbomen-katrollen.html">Hefbomen en katrollen →</a>\n  </nav>\n</div>\n\n<script>')
 s=s.replace('</body>','<script src="../../terug.js" defer></script>\n</body>')
 if name=='krachten-tekenen.html':
  s=s.replace('Zwaartekracht: in het midden van het voorwerp. Dat heet het zwaartepunt Z.','Zwaartekracht: in het zwaartepunt Z. Bij een rechte balk met gelijkmatige massaverdeling ligt Z in het midden. Bij andere voorwerpen hoeft dat niet zo te zijn.')
  s=s.replace('Normaalkracht: midden op het vlak waar het voorwerp op staat.','Normaalkracht: in deze symmetrische situaties midden op het contactvlak. In andere situaties kan de plaats van de resulterende normaalkracht anders zijn.')
  s=s.replace('Dat is het midden van ', 'In deze vereenvoudigde tekening ligt dat in het midden van ')
  s=s.replace('<h3>Rekenen</h3>','<h3>Van kracht naar moment</h3><p>Een kracht kan ook een draaiend effect hebben. Daarvoor is de afstand van het draaipunt tot de werklijn van belang. Oefen het verlengen van de werklijn en het tekenen van de loodrechte arm in <a href="../hefbomen-katrollen.html">Hefbomen en katrollen</a>.</p><h3>Rekenen</h3>')
 else:
  s=s.replace('Zijn de krachten even groot en tegengesteld? Dan is de resulterende kracht 0 N.</li>','Zijn de krachten even groot en tegengesteld? Dan is de resulterende kracht 0 N.</li><li>Somkracht 0 betekent niet altijd draaievenwicht. Twee tegengestelde krachten op verschillende werklijnen kunnen samen een draaiend effect hebben. Onderzoek dit bij <a href="../hefbomen-katrollen.html">Hefboom in evenwicht</a>, onder Vrij proberen.</li>')
  s=s.replace('Verschuif een kopie van de ene kracht. Draai hem niet en maak hem niet langer of korter.','Verschuif voor de vectorsom een kopie van de ene kracht. Draai hem niet en maak hem niet langer of korter. Dit is een rekenconstructie: in de echte situatie verplaats je het aangrijpingspunt niet zomaar, want het moment kan dan veranderen.')
 (Path('hefbomen-deliverables/natuurkunde/krachten')/name).write_text(s)
