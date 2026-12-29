#!/usr/bin/env python3
"""Bouwt een klein kaartgebied voor Voorrang in de stad, van downloaden tot speelbare bestanden.

  python3 bouw.py <werkmap> [x y breed hoog]

x en y zijn RD-coordinaten van de hoek linksonder (veelvoud van 500), breed en hoog zijn aantallen blokken van 500 m.
Zonder getallen: zes blokken in Zuidhorn. Klaar is klaar: draai je het opnieuw, dan gaat het verder waar het stopte.
Uitkomst in <werkmap>/uit: net.bin, wegdek.bin, gebouwen.bin en kaart/.
"""
import sys,os,json,shutil,subprocess,time
HIER=os.path.dirname(os.path.abspath(__file__))
if len(sys.argv) not in(2,6):sys.exit(__doc__)
W=os.path.abspath(sys.argv[1]);x,y,b,h=map(int,sys.argv[2:]) if len(sys.argv)==6 else (221000,584000,3,2)
if x%500 or y%500 or b<1 or h<1:sys.exit('x en y moeten een veelvoud van 500 zijn, breed en hoog minstens 1')
if b*h>100:sys.exit('Groter dan 100 blokken past niet in deze eenvoudige route. Kijk bij steden/groningen-ring in de README.')
for d in('stad','osm','uit','app2/blok'):os.makedirs(f'{W}/{d}',exist_ok=True)
G={'x':x,'y':y,'breed':b,'hoog':h,'nulpunt':[233500,582500]};f=f'{W}/gebied.json'
if os.path.exists(f) and json.load(open(f))!=G:sys.exit('In deze werkmap staat al een ander gebied. Kies een lege map.')
json.dump(G,open(f,'w'))
for p in os.listdir(HIER):
  if p.endswith('.py') and p!='bouw.py':shutil.copy(f'{HIER}/{p}',W)
STAP=[('haal','kaart, hoogtes, gebouwen en luchtfoto ophalen'),('veg','bomen ophalen'),('lagen','wegen, borden en snelheden ophalen'),
 ('net','wegennet en kruisingen'),('lamp','lantaarns klaarzetten'),('z','hoogtes van de wegen'),
 ('kopie',''),('snelheid uit/net.json','maximumsnelheden'),('limiet','60 km/u buiten de kom, net.bin schrijven'),
 ('blok3','kaartblokken bouwen'),('pak app2/blok uit/pak','inpakken'),('bundel uit/pak uit/kaart','bundelen per km2')]
T=time.time()
for n,(s,uitleg) in enumerate(STAP):
  if os.path.exists(f'{W}/klaar_{n}'):continue
  if s=='kopie':shutil.copy(f'{W}/app2/net.json',f'{W}/uit/net.json')
  else:
    a=s.split();print(f'{time.time()-T:5.0f} s  {uitleg}',flush=True)
    with open(f'{W}/{n:02d}_{a[0]}.log','w') as l:r=subprocess.run([sys.executable,a[0]+'.py',*a[1:]],cwd=W,stdout=l,stderr=subprocess.STDOUT)
    if r.returncode:print(open(l.name).read()[-1500:]);sys.exit(f'Stap {a[0]} mislukt, zie {l.name}')
    if a[0]=='haal' and 'MIS ' in open(l.name).read():sys.exit('Niet alles is opgehaald. Draai het nog een keer; wat er al is, blijft staan.')
  open(f'{W}/klaar_{n}','w').close()
print(f'Klaar in {time.time()-T:.0f} s:',sorted(os.listdir(W+'/uit')))
