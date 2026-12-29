# wegen die in de kaart ten onrechte op twee hoogtes aan elkaar vastzaten: de onderste weg krijgt een eigen knoop
S={'ams':[(2606.4,3607.1,'IJdoornlaan'),(3000.8,-4536.4,'Rijksstraatweg')],'gr':[],'ut2':[]}
def splits(D,m):
  K,W=D['knopen'],D['wegen'];n=0
  for x,y,naam in S[m]:
    for i in range(len(K)):
      k=K[i]
      if abs(k[0]-x)>.3 or abs(k[1]-y)>.3:continue
      o=[a for a in k[4] if W[a[0]]['n']==naam];b=[a for a in k[4] if W[a[0]]['n']!=naam]
      if not o or not b:continue
      j=len(K);k[2]='geen';k[4]=b;K.append([k[0],k[1],'geen',0,o])
      for a in o:W[a[0]]['a' if a[1]==0 else 'b']=j
      n+=1;break
  return n
