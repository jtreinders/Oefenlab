from pathlib import Path
import argparse, base64, json, mimetypes, re
here=Path(__file__).resolve().parent
parser=argparse.ArgumentParser()
parser.add_argument('uitvoer',nargs='?',type=Path,default=here.parents[2]/'site/biologie/simmier/index.html')
parser.add_argument('--oefenlab',action='store_true',help='Koppel gedeelde Oefenlab-stijl en terugknop')
parser.add_argument('--zelfstandig',action='store_true',help='Sluit afbeeldingen in één offline HTML-bestand in')
parser.add_argument('--check',action='store_true',help='Controleer of de site-uitvoer overeenkomt met de bron')
a=parser.parse_args()
s=(here/'shell.html').read_text()
for tag,name in [('GEBIEDEN','gebieden'),('WERELD','wereld'),('DIEREN','dieren'),('WERELDBEELD','wereldbeeld'),('RETRO','retroterrein'),('SIM','sim'),('UI','ui')]:
 s=s.replace(f'<script>/*{tag}*/</script>','<script>\n'+(here/(name+'.js')).read_text()+'\n</script>')
if not a.oefenlab:
 s=re.sub(r'<!-- over-dit-onderdeel:.*?<!-- /over-dit-onderdeel -->\n','',s,flags=re.S)
 s=re.sub(r'^.*(?:oefenlab\.css|\.\./\.\./terug\.js).*$\n','',s,flags=re.M)
if a.zelfstandig:
 root=here.parents[2]/'site/biologie/simmier/beeld'
 data={str(f.relative_to(root)):'data:'+mimetypes.guess_type(f.name)[0]+';base64,'+base64.b64encode(f.read_bytes()).decode() for f in root.rglob('*') if f.is_file() and f.name not in {'grond-klei.png','grond-donker.png','wortel.png','bladeren.png'}}
 s=s.replace("a.src=`beeld/${p}`;", "a.src=MIERENBEELDEN[p]||`beeld/${p}`;").replace("<script>\n/* Mierenlab – tekenen", "<script>const MIERENBEELDEN="+json.dumps(data)+";</script>\n<script>\n/* Mierenlab – tekenen")
if a.check:
 if a.uitvoer.read_text(encoding='utf-8')!=s: raise SystemExit('Simmier-uitvoer is verouderd; draai build.py --oefenlab')
else:
 a.uitvoer.write_text(s,encoding='utf-8')
print(a.uitvoer,a.uitvoer.stat().st_size//1024,'kB')
