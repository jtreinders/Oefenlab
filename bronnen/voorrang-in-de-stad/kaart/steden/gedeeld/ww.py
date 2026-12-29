import csv,collections as C,math,sys,os,urllib.request
R=[r for r in csv.reader(open('/tmp/kijk/bw/wwxy.csv'))][1:];D=C.defaultdict(list)
for r in csv.reader(open('/tmp/kijk/bw/doelen_nbd.csv')):
  if len(r)>1:D[r[0]].append(r[1])
W={r[0]+r[1]:r for r in csv.reader(open('/tmp/kijk/bw/WW.TXT',encoding='latin1')) if len(r)>5}
if __name__=='__main__':
  x,y=float(sys.argv[1]),float(sys.argv[2]);d=lambda r:math.hypot(float(r[1])-x,float(r[2])-y)
  for r in sorted((r for r in R if r[1]),key=d)[:int(sys.argv[3])]:k=r[0]+r[3];print(k,round(d(r)),[round(float(r[1])),round(float(r[2]))],W.get(k,['']*9)[4:9],D[k])
