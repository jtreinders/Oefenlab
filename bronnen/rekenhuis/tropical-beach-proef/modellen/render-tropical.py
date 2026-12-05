"""Tropical & Beach: eigen teak- en rotanmodellen onder de vaste spelcamera."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from basis import *
from random import Random
from math import sin, cos
here=Path(__file__).resolve().parent
sample=42
RES=570
ids={'bed':(1,2),'desk':(2,1),'chair':(1,1),'surfboard':(1,1),'lamp':(1,1),'plant':(1,1),'rug':(3,2),'wall-art':(1,1),'table':(1,1)}
def render(kind,width,depth):
 s=setup();s.cycles.samples=61 if kind=='bed' else 42;s.cycles.adaptive_threshold=.044;s.render.resolution_x=s.render.resolution_y=RES
 root=bpy.data.objects.new(kind,None);s.collection.objects.link(root)
 oak=mat('Mat honingteak',(.425,.222,.090),.48,0,.1)
 warm=mat('Terracottabruin hout',(.243,.113,.055),.52)
 dark=mat('Donker geweven sisal',(.117,.065,.028),.59)
 soft=mat('Grof strandkatoen',(.189,.409,.390),.88)
 creamy=mat('Crèmekleurig katoen en kalk',(.784,.687,.495),.83)
 thread=mat('Honingkleurig rotan',(.544,.335,.125),.76)
 matte=mat('Mat turquoise glazuur',(.045,.296,.285),.57)
 teal=mat('Turquoise surfplanklak',(.018,.317,.412),.30,.04,.18)
 fin=mat('Koraalkleurige afwerking',(.66,.27,.15),.53)
 black=mat('Donker strandbrons',(.051,.042,.030),.51,.33)
 green=[mat('Helder tropisch blad '+str(i),c,.44) for i,c in enumerate([(.041,.156,.036),(.074,.262,.074),(.15,.340,.089),(.24,.37,.09)])]
 washi=mat('Amber invallend licht door linnen',(.86,.64,.31),.79)
 q=washi.node_tree.nodes['Principled BSDF'];q.inputs['Emission Color'].default_value=(.85,.57,.285,1);q.inputs['Emission Strength'].default_value=.31
 def grain(m,t,L):
   n=m.node_tree.nodes;l=m.node_tree.links;bc=n['Principled BSDF'];tc=n.new('ShaderNodeTexCoord')
   mp=n.new('ShaderNodeVectorMath');mp.operation='MULTIPLY';mp.inputs[1].default_value=t;l.new(tc.outputs['Generated'],mp.inputs[0])
   ns=n.new('ShaderNodeTexNoise');ns.inputs['Scale'].default_value=5;ns.inputs['Detail'].default_value=3;l.new(mp.outputs[0],ns.inputs['Vector'])
   r=n.new('ShaderNodeValToRGB');base=tuple(bc.inputs['Base Color'].default_value[:3]);r.color_ramp.elements[0].position=.22;r.color_ramp.elements[0].color=(*[x*.64 for x in base],1);r.color_ramp.elements[1].position=.70;r.color_ramp.elements[1].color=(*[x*1.17 for x in base],1)
   l.new(ns.outputs['Fac'],r.inputs[0]);l.new(r.outputs[0],bc.inputs['Base Color'])
   bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.28;bump.inputs['Distance'].default_value=L;l.new(ns.outputs['Fac'],bump.inputs['Height']);l.new(bump.outputs['Normal'],bc.inputs['Normal'])
 for m,axes,length in [(oak,(3.4,.29,5.3),.015),(warm,(4.1,.34,4.7),.015),(soft,(19.3,25,22),.010),(creamy,(22,29,25),.008),(washi,(19,18,8),.007),(matte,(7,8,7),.011)]:grain(m,axes,length)
 def f(o,m):
    o.parent=root;o.data.materials.append(m)
    for p in getattr(o.data,'polygons',[]):p.use_smooth=True
    return o
 def box(name,dim,pos,m,bevel=.014,rot=None):
    bpy.ops.mesh.primitive_cube_add(size=1,location=pos);o=bpy.context.object;o.name=name;o.scale=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bevel:
      b=o.modifiers.new('Ronding','BEVEL');b.width=bevel;b.segments=4;o.modifiers.new('Vlakke vlakken','WEIGHTED_NORMAL')
    if rot:o.rotation_euler=rot
    return f(o,m)
 def cyl(name,a,b,h,p,m,be=.013):
    bpy.ops.mesh.primitive_cone_add(vertices=44,radius1=a,radius2=b,depth=h,location=p);o=bpy.context.object;o.name=name
    if be:
      w=o.modifiers.new('Rand','BEVEL');w.width=be;w.segments=4;o.modifiers.new('Normals','WEIGHTED_NORMAL')
    return f(o,m)
 def ball(name,dim,p,rot,m):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=22,ring_count=15,location=p);o=bpy.context.object;o.name=name;o.scale=dim;o.rotation_euler=rot;return f(o,m)
 def line(name,points,r,m,loop=False):
    c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3
    sp=c.splines.new('POLY');sp.points.add(len(points)-1);sp.use_cyclic_u=loop
    for p,v in zip(sp.points,points):p.co=(*v,1)
    o=bpy.data.objects.new(name,c);s.collection.objects.link(o);return f(o,m)
 def ring(name,c,d,r,m):
    return line(name,[(c[0]+d*math.cos(j*2*math.pi/88),c[1]+d*math.sin(j*2*math.pi/88),c[2]) for j in range(88)],r,m,True)
 def rod(p,q,rr,m):
    a,b=Vector(p),Vector(q);v=b-a
    o=cyl('Steun',rr,rr,v.length,(a+b)/2,m,min(.003,rr/3));o.rotation_euler=v.to_track_quat('Z','Y').to_euler()
    return o
 feet=[]
 def legs(dx,dy,top,m,rad=.037):
   for x in (-dx,dx):
      for y in (-dy,dy):
        box('Poot',(2*rad,2*rad,top),(x,y,top/2),m,.010);feet.append((x,y,0.))
 def square_strip(x1,x2,y,z,rad,m):line('Houten verbinding',[(x1,y,z),(x2,y,z)],rad,m)
 def seedleaf(a,b,w,m):
   a=Vector(a);b=Vector(b);d=b-a;cross=d.cross(Vector((0,0,1))).normalized()
   if cross.length<.05:cross=Vector((1,0,0))
   coords=[];ns=18
   for j in range(ns+1):
    t=j/ns;c=a.lerp(b,t)+Vector((0,0,.067*math.sin(math.pi*t)))
    rr=w*math.sin(math.pi*t)**.66
    coords.extend([c-cross*rr,c+Vector((0,0,rr*.21)),c+cross*rr])
   fs=[]
   for j in range(ns):
    i=3*j;fs.extend([(i,i+3,i+4,i+1),(i+1,i+4,i+5,i+2)])
   mesh=bpy.data.meshes.new('Gebogen blad');mesh.from_pydata(coords,[],fs);mesh.update();o=bpy.data.objects.new('Vijgenblad',mesh);s.collection.objects.link(o);f(o,m)
   mod=o.modifiers.new('Bladdikte','SOLIDIFY');mod.thickness=.0035
   line('Lichte hoofdnerf',[(a.lerp(b,j/18)+Vector((0,0,.083*math.sin(math.pi*j/18)))) for j in range(19)],.0038,green[3])
 if kind=='bed':
   legs(.359,.794,.158,warm,.050)
   box('Teakhouten lage strandbedrand',(.935,1.917,.198),(0,0,.217),oak,.041)
   box('Ongebleekt dik matras',(.817,1.73,.178),(0,-.013,.355),creamy,.071)
   for x in [-.411,.411]:
    box('Pen-en-gatverbinding hoofdbord',(.080,.147,.805),(x,.869,.548),oak,.031)
   for z in (.411,.881):box('Afgeronde teak dwarsligger',(.82,.113,.098),(0,.865,z),oak,.037)
   for i in range(13):
    x=-.348+i*.057
    line('Licht gebogen hoofdbordlat',[(x,.874,.43),(x+.009,.897,.584),(x+.003,.883,.84)],.021,thread)
   from stoffering import install
   install(s,root,mat,soft,creamy,dark)
 if kind=='desk':
   legs(.789,.286,.354,warm,.052)
   box('Zonnig teakhouten dressoir met gebogen rand',(1.864,.734,.541),(0,0,.607),oak,.073)
   for k in (-1,1):
    cx=k*.444
    box('Verdiept sisal paneel',(.755,.032,.382),(cx,-.374,.601),dark,.026)
    for i in range(20):
     x=cx-.331+i*.034
     line('Golvende rotanstreng',[(x+.005*sin(j*1.04+i*math.pi),-.397,.438+j*.027) for j in range(13)],.007,thread)
    for j in range(12):
     z=.451+.028*j
     line('Horizontale toplaag vlechtwerk',[(cx-.323+i*.052,-.401+.005*sin(i*1.04+j*math.pi),z) for i in range(14)],.007,oak)
    rod((cx-.092,-.414,.739),(cx+.092,-.414,.739),.016,black)
   bowl=cyl('Glazuur schaal',.114,.161,.074,(.50,.023,.910),matte,.011)
   ring('Lichte schaalrand',(.50,.023,.946),.154,.010,creamy)
   for j in range(2):box('Opgerolde stranddoek in weving',(.395,.23,.054),(-.421+j*.026,.024,.925+.051*j),soft if j else creamy,.023)
 if kind=='chair':
   legs(.245,.251,.457,warm,.052)
   box('Teakhouten dwarsbord',(.674,.643,.088),(0,-.024,.485),oak,.043)
   for sign in (-1,1):
    line('Dikke gebogen rotan armleuning',[(sign*.283,-.278,.577),(sign*.348,-.203,.701),(sign*.393,-.103,.745),(sign*.356,.147,.769),(sign*.318,.334,.860)],.044,thread)
    for j in range(8):
     y=-.209+.077*j
     line('Rotan boog met bindwerk',[(sign*.282,y,.457),(sign*(.353+.018*sin(j*.36)),y+.015,.604),(sign*.341,y+.027,.713+.125*j/7)],.017,oak)
   for j in range(14):
    x=-.318+j*.049
    line('Rugvlechtwerk, verticale boog',[(x,.233,.467),(x*1.05,.318,.709),(x*1.07,.343,.928),(x*.95,.315,1.06-.22*(abs(x)/.348)**2)],.014,thread)
   for j in range(9):
    t=j/8
    line('Rugvlechtwerk, horizontale rij',[(x*(1+.07*t),.259+.078*t+.014*sin(i*.88+j*math.pi),.505+.491*t-.178*t*(abs(x)/.348)**2) for i,x in enumerate([-.318+.025*l for l in range(26)])],.012,oak,False)
   box('Turquoise zitkussen met zachte naden',(.60,.54,.130),(0,-.052,.566),soft,.058)
   ball('Gevouwen rugkussentje',(.212,.105,.197),(0,.223,.741),(.18,0,.12),creamy)
 if kind=='surfboard':
   for x in [-.214,.214]:
    box('Lage afgeronde planksteun',(.075,.392,.11),(x,-.039,.056),warm,.022);feet.append((x,0,0.))
   box('Dwarsverbinding standaard',(.471,.143,.073),(0,-.045,.080),oak,.021)
   def profile(s):
    zz=.14+1.79*s
    w=(.024+.241*sin(math.pi*s)**.71)*(1-.18*s)
    y=-.122+.239*s+.028*sin(math.pi*s)
    return w,y,zz
   n=52;vertices=[];faces=[]
   for j in range(n+1):
    w,y,z=profile(j/n)
    vertices.extend([(w*cos(2*math.pi*i/44),y+.036*sin(2*math.pi*i/44),z) for i in range(44)])
   for j in range(n):
    for i in range(44):
     i0=44*j+i;end=44*j+(i+1)%44;faces.append((i0,end,end+44,i0+44))
   faces.append(tuple(range(43,-1,-1)));faces.append(tuple(44*n+i for i in range(44)))
   mesh=bpy.data.meshes.new('Zachte surfboard-contour');mesh.from_pydata(vertices,[],faces);mesh.update()
   o=bpy.data.objects.new('Handgepolijste turquoise strandplank',mesh);s.collection.objects.link(o);f(o,teal)
   for side in (-1,1):
    line('Teak inleg baan',[(profile(j/100)[0]*.37*side,profile(j/100)[1]-.036,profile(j/100)[2]) for j in range(4,97)],.018,oak)
    line('Kleine warme pinstripe',[(profile(j/100)[0]*.52*side,profile(j/100)[1]-.034,profile(j/100)[2]) for j in range(8,94)],.004,fin)
 if kind=='lamp':
   cyl('Teak en messing lampvoet',.255,.239,.087,(0,0,.0434),oak,.018);feet.append((0,0,0.))
   rod((0,0,.07),(0,.012,1.49),.032,warm)
   z0=1.584
   ball('Inwendige zacht gloeiende linnen bol',(.241,.244,.268),(0,0,z0),(0,0,0),washi)
   for k in range(34):
    a=2*math.pi*k/34
    line('Gebogen open rotan lat',[(.319*cos(a)*sin(j*math.pi/35),.319*sin(a)*sin(j*math.pi/35),z0+.302*cos(j*math.pi/35)) for j in range(3,33)],.011,thread)
   for j in range(11):
    t=(j-5)/6;r=math.sqrt(max(0,1-t*t))
    ring('Rond rotan bindwerk', (0,0,z0+t*.302),r*.318,.012,warm if j%5==0 else oak)
 if kind=='plant':
   cyl('Turquoise pot met ongeglazuurde voet',.196,.268,.419,(0,0,.210),matte,.034);feet.append((0,0,0.))
   cyl('Donkere luchtige aarde',.237,.24,.018,(0,0,.426),dark,.007)
   ring('Handgevormde kleirand',(0,0,.416),.258,.014,matte)
   line('Gebogen palmstam',[(0,0,.42),(.039,-.026,.739),(.084,-.014,1.07),(.118,0,1.426)],.038,warm)
   for j in range(10):
    t=j/10;ring('Donkere groeiring',(.112*t,-.017*sin(t*math.pi),.483+.89*t),.038,.004,dark)
   rng=Random(81)
   for k in range(10):
    a=k*2*math.pi/10+.11*rng.random();R=.35+rng.random()*.15;z=1.43+.13*rng.random()
    def f0(t):return Vector((.118+R*t*cos(a),R*t*sin(a),z+.23*sin(math.pi*t)-.19*t*t))
    line('Overbuigende palmnerf',[f0(t/28) for t in range(29)],.011,green[k%4])
    for j in range(3,15):
     t=j/15;mid=f0(t);rr=(.1+.051*sin(t*math.pi))*(1-.35*t)
     for b in (-1,1):
      tip=mid+Vector((.075*cos(a)+b*rr*sin(a),.075*sin(a)-b*rr*cos(a),-.064-.031*t))
      seedleaf(mid,tip,.024*(1-.41*t),green[(k+j)%4])
 if kind=='rug':
   N=96
   vertices=[(1.295*cos(i*2*math.pi/N),.836*sin(i*2*math.pi/N),z) for z in (.004,.038) for i in range(N)]
   faces=[tuple(range(N-1,-1,-1)),tuple(range(N,N*2))]
   for i in range(N):
     j=(i+1)%N;faces.append((i,j,N+j,N+i))
   mesh=bpy.data.meshes.new('Dunne afgeronde elliptische mat');mesh.from_pydata(vertices,[],faces);mesh.update()
   o=bpy.data.objects.new('Strandriet zonder vierkant ondervlak',mesh);s.collection.objects.link(o);f(o,thread)
   bevel=o.modifiers.new('Zachte rand','BEVEL');bevel.width=.010;bevel.segments=3
   o.modifiers.new('Behoud van het vlak','WEIGHTED_NORMAL')
   rng=Random(74)
   for j in range(34):
    t=j/34
    coords=[((.07+t*1.224+.012*sin(6*a))*cos(a),(.044+t*.783+.005*sin(4*a))*sin(a),.044+.002*cos(9*a)) for a in [l*2*math.pi/110 for l in range(110)]]
    line('Ovale gedraaide kustmat-vezel',coords,.010,creamy if j%7 in (3,4) else thread if j%4 else oak,True)
   line('Sterkere ingeweven buitenzoom',[(1.295*cos(a),.837*sin(a),.048) for a in [i*2*math.pi/160 for i in range(160)]],.018,warm,True)
 if kind=='wall-art':
   box('Afgeronde blanke kustlijst',(.942,.085,1.09),(0,.414,1.768),oak,.035)
   box('Ongebleekt aquarelpapier',(.818,.022,.938),(0,.366,1.774),creamy,.017)
   for k in range(24):
    z=1.43+.027*k
    xa=-.357
    xb=.36
    line('Niet-repetitieve aquarel golf',[(x,.350,z+.019*sin(x*11+k*.81)+.012*sin(x*25+k)) for x in [xa+i*(xb-xa)/34 for i in range(35)]],.010,matte if k%3 else teal)
   for i in range(7):
    line('Kusteiland en vegetatiestrook',[(x,.347,1.92+.027*i+.052*cos(x*8)-.023*sin(15*x)) for x in [j*.026-.32 for j in range(26)]],.010,green[i%4])
 if kind=='table':
   legs(.246,.245,.431,warm,.049)
   box('Oud teakhouten tafeltje',(.618,.558,.108),(0,0,.447),oak,.052)
   box('Donker geolied inzetblad',(.518,.453,.019),(0,0,.508),warm,.032)
   cyl('Schelpenkom met koraalrand',.089,.154,.095,(.082,-.024,.562),matte,.013)
   ring('Koraal glazuurrand',(.082,-.024,.611),.145,.009,fin)
   for j in range(5):ball('Kleine afgeronde strandschelp',(.029,.039,.014),(.07+.07*cos(j*1.6),-.018+.07*sin(j*1.6),.61),(0,.27,j),creamy)
 setup_light(s)
 tar=Vector((.45,-.54,.50))
 bpy.ops.object.camera_add(location=tar+Vector((6,-6,6*math.sqrt(2)*math.tan(math.pi/6))))
 cam=bpy.context.object;s.camera=cam;cam.rotation_euler=(tar-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=4.9 if kind in ('wall-art','lamp','plant','surfboard') else (5.8 if max(width,depth)>1 else 3.2)
 bpy.context.view_layer.update()
 def xy(v):
    q=world_to_camera_view(s,cam,Vector(v));return(q.x*RES,(1-q.y)*RES)
 o=xy((0,0,0));vx=[b-a for a,b in zip(o,xy((1,0,0)))];vy=[b-a for a,b in zip(o,xy((0,-1,0)))]
 assert abs(vx[1]/vx[0]-.5)<1e-5 and abs(vy[1]/vy[0]+.5)<1e-5
 meta=[];out=here/'out'/kind;out.mkdir(exist_ok=True,parents=True)
 for r in range(4):
    w,d=(width,depth) if not r%2 else (depth,width)
    root.location=(w/2,-d/2,0);root.rotation_euler=(0,0,r*math.pi/2);bpy.context.view_layer.update()
    contact=[]
    for f0 in feet:
        q=root.matrix_world@Vector(f0);assert abs(q.z)<1e-6 and 0<q.x<w and 0<-q.y<d
        contact.append([q.x,-q.y])
    meta.append(dict(rotation=r,footprint=[w,d],origin=o,gameX=vx,gameY=vy,contact_points_tiles=contact))
    s.render.filepath=str(out/f'{kind}-{r}.png');bpy.ops.render.render(write_still=True)
    if r==0:bpy.ops.wm.save_as_mainfile(filepath=str(out/f'{kind}.blend'),compress=True)
 (out/'meta.json').write_text(json.dumps(meta,indent=2))
for kind,(w,d) in ids.items():
 if "--" not in sys.argv or kind in sys.argv[sys.argv.index("--")+1:]:render(kind,w,d)
