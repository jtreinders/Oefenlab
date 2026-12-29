import csv,json,sys;sys.path.insert(0,'/tmp/kijk')
from wwimg import *
sys.path.insert(0,'/home/claude/ams');from gebied import VAK,BX,BY
IN={(i+a,j+b) for i,j in VAK for a in(-1,0,1) for b in(-1,0,1)};kn=set()
for f in('bw/kpxy.csv','bw/wwxy.csv'):
  for r in csv.reader(open(f)):
    try:x,y=float(r[1]),float(r[2])
    except:continue
    if (int((x-BX)//500),int((y-BY)//500)) in IN:kn.add(r[0])
print('knooppunten',len(kn),flush=True);L=alles(kn);json.dump(L,open('bw/lijst_a.json','w'));print('bestanden',len(L),flush=True)
W={r[0]+r[1]:r for r in csv.reader(open('/tmp/kijk/bw/WW.TXT',encoding='latin1')) if len(r)>5}
w=list(dict.fromkeys(tuple(l) for l in L if l[1][:8] in W and l[1][8].lower()=='s' and W[l[1][:8]][4][0] in 'VW'));print('te halen',len(w),flush=True)
with ThreadPoolExecutor(16) as p:list(p.map(haal,w))
print('klaar')
