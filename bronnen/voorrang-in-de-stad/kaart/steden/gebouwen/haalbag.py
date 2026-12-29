import sys,os,json;os.makedirs('/home/claude/ams/stad',exist_ok=True);os.chdir('/home/claude/ams');sys.path.insert(0,'/home/claude/ams')
import haal
for x,y in((120058,489286),(121900,486740),(124541,480738),(124650,480850),(121118,486920)):
  i,j=(x-119000)//500,(y-484500)//500
  for a in range(-1,2) if x>124000 else(0,):
    for b in range(-1,2) if x>124000 else(0,):
      X=119000+(i+a)*500;Y=484500+(j+b)*500;haal.pag(f"https://archive.3dbag.nl/v20250903/api/features/collections/pand/items?bbox={X},{Y},{X+500},{Y+500}&limit=100",f'stad/{i+a}_{j+b}_bag')
