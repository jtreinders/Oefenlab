import json,gzip,sys
m=sys.argv[1];D=json.load(open(f'/tmp/kijk/zn_{m}.json'));O=json.load(gzip.open('/tmp/site.AT8z/voorrang-in-de-stad/'+{'gr':'','ut2':'utrecht/','ams':'amsterdam/'}[m]+'net.bin'))
W=D['wegen']
for a in sys.argv[2:]:
  if a[0]=='w':
    i=int(a[1:]);w=W[i];o=O['wegen'][i];print('W',i,w['n'],w['t'],w.get('sn'),'tu',w.get('tu'),o.get('tu'),'\n   nu ',o.get('zz'),'\n  nieuw',w['zz'],w['p'][:2],w['p'][-2:]);continue
  k=int(a);print(m,k,D['knopen'][k][:2])
  for q in D['knopen'][k][4]:
    w=W[q[0]];o=O['wegen'][q[0]]
    f=lambda z:(z or [0])[::1 if q[1]==0 else -1][:9]
    print('   ',q[0],w['n'][:28],w['t'],'nu',f(o.get('zz')),'nieuw',f(w['zz']))
