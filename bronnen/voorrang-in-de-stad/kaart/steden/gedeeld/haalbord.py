import csv,json,sys;sys.path.insert(0,'/tmp/kijk')
from wwimg import *
W={r[0]+r[1]:r for r in csv.reader(open('/tmp/kijk/bw/WW.TXT',encoding='latin1')) if len(r)>5}
w=[]
for s in 'gu':
  for l in json.load(open(f'/tmp/kijk/bw/lijst_{s}.json')):
    f=l[1]
    if f[:8] in W and f[8].lower()=='s' and W[f[:8]][4][0] in 'VW':w.append(tuple(l))
w=list(dict.fromkeys(w));print(len(w),flush=True)
with ThreadPoolExecutor(16) as p:list(p.map(haal,w))
print('klaar')
