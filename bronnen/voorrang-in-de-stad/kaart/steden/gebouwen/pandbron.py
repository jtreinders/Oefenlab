# Gebouwen uit het 3DBAG-archief opzoeken op plek. pandbron.py <stad> x y [straal]  (RD-coordinaten)
import json,glob,math,sys,re
BR={'groningen':(231500,580500,'/home/claude/gr/stad','/home/claude/stad'),'utrecht':(134000,453000,'/home/claude/ut/stad',),'amsterdam':(119000,484500,'/home/claude/ams/stad')}
CA={}
def blok(st,i,j):
  if (st,i,j) in CA:return CA[st,i,j]
  R={}
  for d in BR[st][2:]:
    for f in sorted(glob.glob(f'{d}/{i}_{j}_bag_*.json')):
      D=json.load(open(f));tr=(D.get('metadata') or {}).get('transform') or D.get('transform')
      for F in D['features']:
        if F['id'] in R:continue
        s,t=tr['scale'],tr['translate'];V=[(v[0]*s[0]+t[0],v[1]*s[1]+t[1],v[2]*s[2]+t[2]) for v in F['vertices']];A={};G=[]
        for k,o in F['CityObjects'].items():
          A.update(o.get('attributes') or {})
          for g in o.get('geometry',[]):
            if g['lod']=='2.2':
              S=g.get('semantics',{});sf=S.get('surfaces',[]);vl=S.get('values',[[]])[0]
              for q,c in enumerate(g['boundaries'][0]):G.append((sf[vl[q]]['type'] if vl else '?',[[V[p] for p in r] for r in c]))
        R[F['id']]=(A,G,[(v[0],v[1]) for v in V])
  CA[st,i,j]=R;return R
def rond(st,x,y,r=60):
  bx,by=BR[st][:2];U={}
  for i in range(int((x-r-bx)//500),int((x+r-bx)//500)+1):
    for j in range(int((y-r-by)//500),int((y+r-by)//500)+1):
      for k,(A,G,V) in blok(st,i,j).items():
        d=min((math.hypot(a-x,b-y) for a,b in V),default=1e9)
        if d<r:U[k]=(d,A,G,V)
  return U
if __name__=='__main__':
  st,x,y=sys.argv[1],float(sys.argv[2]),float(sys.argv[3])
  for k,(d,A,G,V) in sorted(rond(st,x,y,float(sys.argv[4]) if len(sys.argv)>4 else 60).items(),key=lambda q:-(max(v[0] for v in q[1][3])-min(v[0] for v in q[1][3]))*(max(v[1] for v in q[1][3])-min(v[1] for v in q[1][3])))[:8]:
    X=[v[0] for v in V];Y=[v[1] for v in V];print(k[-16:],'d',round(d),'maat',round(max(X)-min(X)),round(max(Y)-min(Y)),'midden',round(sum(X)/len(X)),round(sum(Y)/len(Y)),'jaar',A.get('oorspronkelijkbouwjaar'),'h',A.get('b3_h_dak_max'),A.get('b3_h_maaiveld'),len(G),A.get('status'))
