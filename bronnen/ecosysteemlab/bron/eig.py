import json,sys,numpy as np
d=json.load(sys.stdin);J=np.array(d['J'])
B=np.array(d.get('B',[1]*len(J)))
w,v=np.linalg.eig(J)
print('residual %.1e'%d['res'])
o=np.argsort(-w.real)
for k in o[:4]:
  comp=np.abs(v[:,k])/B;top=np.argsort(-comp)[:5]
  print('%.3f%+.3fi'%(w[k].real,w[k].imag),[d['ids'][t] for t in top])
