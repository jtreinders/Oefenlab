"""Luxury & Modern: zwarte natuursteen, messing en linnen onder de vaste spelcamera."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from basis import *
from random import Random
here=Path(__file__).resolve().parent
sample=42
RES=570
ids={'bed':(1,2),'desk':(2,1),'chair':(1,1),'cabinet':(1,1),'lamp':(1,1),'plant':(1,1),'rug':(3,2),'wall-art':(1,1),'table':(1,1)}
def render(kind,width,depth):
 s=setup();s.cycles.samples=61 if kind=='bed' else 43;s.cycles.adaptive_threshold=.044;s.render.resolution_x=s.render.resolution_y=RES
 root=bpy.data.objects.new(kind,None);s.collection.objects.link(root)
 oak=mat('Mat gerookt walnoot',(.128,.070,.041),.43,0,.1)
 warm=mat('Matzwart hout',(.044,.033,.026),.50)
 dark=mat('Donker geweven fluweel',(.019,.032,.066),.72)
 soft=mat('Diepblauw met indigo vleug',(.022,.048,.095),.83)
 creamy=mat('Melkwit katoen',(.784,.752,.691),.83)
 thread=mat('Massief geborsteld messing',(.51,.255,.079),.30,.78)
 matte=mat('Mat donker keramiek',(.12,.111,.095),.51)
 black=mat('Warm antraciet',(.033,.037,.048),.46,.33)
 green=[mat('Avondgroen blad '+str(i),c,.44) for i,c in enumerate([(.041,.122,.070),(.065,.205,.117),(.129,.257,.131),(.230,.312,.156)])]
 washi=mat('Amber invallend licht door linnen',(.86,.64,.31),.79)
 q=washi.node_tree.nodes['Principled BSDF'];q.inputs['Emission Color'].default_value=(.85,.57,.285,1);q.inputs['Emission Strength'].default_value=.31
 marble=[mat('Donker goudgeaderd natuursteen',(.033,.037,.049),.25,.04,.18),mat('Wit fijngeaderd natuursteen',(.642,.600,.501),.33,.03,.17)]
 def stone(m):
   n=m.node_tree.nodes;l=m.node_tree.links;bc=n['Principled BSDF'];tc=n.new('ShaderNodeTexCoord')
   wave=n.new('ShaderNodeTexWave');wave.wave_type='BANDS';wave.bands_direction='DIAGONAL'
   wave.inputs['Scale'].default_value=1.58;wave.inputs['Distortion'].default_value=7.4;wave.inputs['Detail Scale'].default_value=1.7;wave.inputs['Detail'].default_value=3.0
   l.new(tc.outputs['Generated'],wave.inputs['Vector']);r=n.new('ShaderNodeValToRGB')
   base=tuple(bc.inputs['Base Color'].default_value[:3]);r.color_ramp.elements[0].position=.0;r.color_ramp.elements[0].color=(*base,1)
   r.color_ramp.elements[1].position=1;r.color_ramp.elements[1].color=(.72,.47,.235,1)
   rr=r.color_ramp.elements.new(.966);rr.color=(*base,1)
   l.new(wave.outputs['Color'],r.inputs[0]);l.new(r.outputs[0],bc.inputs['Base Color'])
 for m in marble:stone(m)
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
   legs(.349,.790,.145,thread,.045)
   box('Luchtig bedframe met zachte matte randen',(.929,1.916,.191),(0,0,.225),warm,.056)
   line('Fijne geborstelde messing rand',[(-.456,-.888,.180),(-.425,-.930,.180),(.425,-.930,.180),(.456,-.896,.180)],.012,thread)
   box('Dik matras van ongebleekt katoen',(.817,1.73,.178),(0,-.013,.355),creamy,.071)
   box('Fluwelen breed afgerond hoofdbord',(.93,.143,.788),(0,.874,.598),dark,.068)
   for i in range(5):
    x=-.328+i*.162
    box('Diepe gestoffeerde hoofdsteun',(.143,.058,.596),(x,.788,.618),soft,.050)
    line('Dunne fluwelen bies',[(x-.065,.754,.379),(x-.065,.753,.869)],.005,creamy)
   from stoffering import install
   install(s,root,mat,soft,creamy,dark)
 if kind=='desk':
   legs(.779,.287,.916,thread,.049)
   box('Kort afgerond witmarmeren werkblad',(1.865,.735,.105),(0,0,.973),marble[1],.049)
   box('Afgeschuinde walnoten omranding',(1.88,.75,.03),(0,0,.924),oak,.047)
   box('Verzonken walnotenhouten ladekast',(.444,.59,.614),(.61,.018,.603),oak,.047)
   for j in range(3):
    box('Getinte losliggende deurlijst',(.376,.054,.167),(.61,-.304,.402+.180*j),warm,.020)
    rod((.553,-.345,.406+.180*j),(.668,-.345,.406+.180*j),.014,thread)
   box('Plat bureaulegger van leer',(.78,.367,.015),(-.331,-.058,1.033),dark,.046)
   box('Ingelegde sluiting bij schrijfboek',(.296,.21,.035),(-.290,-.015,1.066),creamy,.018,(0,0,.08))
   cyl('Kleine messing penpot',.069,.074,.144,(.59,.182,1.089),thread,.010)
   for d in (-.034,.01,.036): rod((.59+d,.181,1.124),(.59+d*1.5,.195,1.29),.010,matte)
 if kind=='chair':
   legs(.245,.251,.430,warm,.043)
   box('Gestoffeerde gebogen kuipbasis',(.646,.638,.108),(0,-.028,.476),dark,.051)
   ball('Afgeronde nachtblauwe zitting',(.326,.296,.091),(0,-.043,.535),(0,0,0),soft)
   for sign in (-1,1):
    line('Gebogen messing lijn rond kuip',[(sign*.279,-.261,.484),(sign*.334,-.112,.603),(sign*.322,.169,.730),(sign*.299,.268,.872)],.022,thread)
    ball('Ingeknepen zachte armleuning',(.084,.26,.065),(sign*.280,-.023,.653),(.07,0,0),dark)
   ball('Diepblauwe fluwelen rug',(.327,.108,.303),(0,.274,.801),(.125,0,0),soft)
   for x in [-.116,0,.116]:line('Kleine verdiepte stiksels',[(x,.173,.623),(x,.163,.814),(x,.207,1.025)],.007,dark)
 if kind=='cabinet':
   legs(.280,.279,.133,thread,.043)
   box('Geribbelde walnoten kast',(.81,.698,.766),(0,0,.503),oak,.060)
   box('Afgeronde gemêleerde marmeren sluitplaat',(.786,.682,.061),(0,0,.911),marble[0],.026)
   for j in range(19):
    x=-.34+.038*j
    line('Donkere verticale walnootrib',[(x,-.355,.168),(x,-.369,.314),(x,-.381,.613),(x,-.355,.828)],.014,warm if j%3==0 else oak)
   rod((.165,-.405,.59),(.316,-.405,.59),.018,thread)
 if kind=='lamp':
   cyl('Zwartmarmeren voet',.237,.226,.083,(0,0,.0416),marble[0],.013);feet.append((0,0,0.))
   cyl('Slanke messing lamparm',.027,.023,1.64,(0,0,.84),thread,.006)
   cyl('Donkere zijdekap met zachte gloed',.252,.158,.315,(0,0,1.591),washi,.021)
   for z,r in [(1.433,.252),(1.754,.155)]:ring('Warm messing lampzoom',(0,0,z),r,.011,thread)
 if kind=='plant':
   cyl('Zwart aardewerk op gouden voet',.238,.274,.409,(0,0,.2045),matte,.031);feet.append((0,0,0.))
   for z,r in [(.05,.241),(.393,.269)]:ring('Dunne messing potzoom',(0,0,z),r,.012,thread)
   cyl('Erde',.244,.246,.021,(0,0,.407),warm,.008)
   rng=Random(170)
   for i in range(14):
    a=2*math.pi*i/14+rng.uniform(-.17,.17);R=.18+rng.random()*.16;z=.73+rng.random()*.65
    mid=(.55*R*math.cos(a),.55*R*math.sin(a),z);end=((R+.084)*math.cos(a),(R+.084)*math.sin(a),z+.11-rng.random()*.18)
    line('Losse donkergroene bladstengel',[(0,0,.40),(.071*math.cos(a),.071*math.sin(a),z*.69),mid],.009,green[0])
    seedleaf(mid,end,.075+.036*rng.random(),green[i%4])
 if kind=='rug':
   box('Laag nachtblauw hoogwaardig geweven kleed',(2.74,1.81,.039),(0,0,.022),dark,.10)
   for sign in (-1,1):
    for j in range(4):
     y=(.690+.040*j)*sign
     line('Ingeweven zachte warme vloerbies',[(x,y+.004*math.sin(x*11),.046) for x in [-1.25,-.6,0,.6,1.25]],.008,soft if j%2 else thread)
   for j in range(36):
    y=-.64+j*.036
    line('Verticaal fluwelen korrel',[(x,y+.006*math.cos(x*8+j),.047) for x in [-1.247,-.624,0,.624,1.247]],.004,soft)
 if kind=='wall-art':
   box('Warme bronzen wandlijst',(.942,.084,1.03),(0,.417,1.777),thread,.024)
   box('Donker natuursteen wandkunst',(.834,.031,.915),(0,.365,1.777),marble[0],.014)
   for k in range(8):
    x=-.387+.103*k
    line('Gebogen fijne koperader',[(x+.05*math.cos(i*.33+k),.345,1.344+i*.046) for i in range(20)],.005,thread)
 if kind=='table':
   cyl('Zwart marmeren bovenblad',.351,.354,.065,(0,0,.454),marble[0],.021)
   ring('Messing omranding van het blad',(0,0,.468),.35,.013,thread)
   for i in range(3):
    t=i*math.pi*2/3;p=(.257*math.cos(t),.257*math.sin(t),.021);q=(.285*math.cos(t),.285*math.sin(t),.422)
    rod(p,q,.022,thread);feet.append((p[0],p[1],0.))
   ring('Dunne ronde messing voetband',(0,0,.105),.260,.012,thread)
   box('Ivoren boekje',(.233,.170,.025),(-.123,-.033,.499),creamy,.010,(0,0,.25))
   cyl('Klein amber glas',.061,.066,.094,(.104,.087,.536),washi,.007)
 setup_light(s)
 tar=Vector((.45,-.54,.50))
 bpy.ops.object.camera_add(location=tar+Vector((6,-6,6*math.sqrt(2)*math.tan(math.pi/6))))
 cam=bpy.context.object;s.camera=cam;cam.rotation_euler=(tar-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=4.9 if kind in ('wall-art','lamp','plant') else (5.8 if max(width,depth)>1 else 3.2)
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
