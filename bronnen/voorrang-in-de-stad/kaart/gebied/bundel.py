import sys,os,struct,collections
bron,doel=sys.argv[1:3];os.makedirs(doel,exist_ok=True);[os.remove(doel+'/'+f) for f in os.listdir(doel)];G=collections.defaultdict(list)
for f in os.listdir(bron):i,j=map(int,f[:-4].split('_'));G[(i>>1,j>>1)].append((i,j))
t=0
for (a,b),L in G.items():
  o=4+12*len(L);h=struct.pack('<I',len(L));B=b''
  for i,j in sorted(L):d=open(f'{bron}/{i}_{j}.bin','rb').read();h+=struct.pack('<hhII',i,j,o+len(B),len(d));B+=d;B+=b'\0'*(-len(B)%4)
  open(f'{doel}/{a}_{b}.bin','wb').write(h+B);t+=len(h)+len(B)
print(len(G),'bestanden',t//10**6,'MB, grootste',max(os.path.getsize(doel+'/'+f) for f in os.listdir(doel))//1000,'kB')
