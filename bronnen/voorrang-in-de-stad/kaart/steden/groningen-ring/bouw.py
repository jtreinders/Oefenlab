import json,subprocess,os,shutil,glob,time
D=json.load(open('delen.json'));T=time.time()
for n in('mz','oz','on','mn','wn','wz'):
  # in de lengte halveren houdt de rasters klein
  L=[tuple(q) for q in D[n]];L=[q for q in L if not os.path.exists(f'blok/{q[0]}_{q[1]}.bin')]
  if not L:continue
  i=[q[0] for q in L];j=[q[1] for q in L];d=f'/home/claude/ring/deel_{n}'
  r=subprocess.run(['python3','deel.py','.',d,*map(str,(min(i),max(i),min(j),max(j)))],capture_output=True,text=True);print(r.stdout[-200:],r.stderr[-600:],flush=True)
  r=subprocess.run(['python3','blok3.py',*[f'{a}_{b}' for a,b in L]],cwd=d,stdout=open(f'blok_{n}.log','w'),stderr=subprocess.STDOUT)
  for f in glob.glob(d+'/app2/blok/*.bin'):shutil.move(f,'blok/'+os.path.basename(f))
  if r.returncode==0:shutil.rmtree(d)
  print(n,r.returncode,len(L),len(os.listdir('blok')),round(time.time()-T),flush=True)
print('BLOKKLAAR')
