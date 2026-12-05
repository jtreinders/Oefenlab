"""Japandi, nieuwe meubelvormen met een vaste 2:1-spelcamera."""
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
 s=setup();s.cycles.samples=66 if kind=='bed' else 43;s.cycles.adaptive_threshold=.044;s.render.resolution_x=s.render.resolution_y=RES
 root=bpy.data.objects.new(kind,None);s.collection.objects.link(root)
 oak=mat('Mat aangeoliede es',(.40,.255,.137),.49,0,.1)
 warm=mat('Warm gerookte houtnerf',(.235,.131,.070),.52)
 dark=mat('Donker gebeitst hout',(.069,.048,.035),.55)
 soft=mat('Grof kalkwit weefsel',(.56,.488,.368),.88)
 creamy=mat('Rustig ongebleekt linnen',(.783,.699,.532),.83)
 thread=mat('Rietdraad',(.49,.314,.161),.76)
 matte=mat('Warme matte waterklei',(.32,.204,.137),.68)
 black=mat('Zwartbrons',(.051,.042,.030),.51,.33)
 green=[mat('Zwavelgroen blad '+str(i),c,.52) for i,c in enumerate([(.041,.122,.070),(.065,.205,.117),(.129,.257,.131),(.230,.312,.156)])]
 washi=mat('Warmwit washipapier',(.86,.696,.432),.79)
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
   legs(.348,.793,.163,warm,.050)
   box('Lage geoliede houten bedrand',(.925,1.912,.195),(0,0,.224),oak,.047)
   box('Ingezet linnen matras',(.817,1.73,.178),(0,-.013,.355),creamy,.071)
   for x in [-.419,.419]:
    box('Verhoogde afgeronde stijl',(.074,.130,.814),(x,.871,.579),warm,.026)
   box('Hoofdplank met matte diepe nerf',(.822,.116,.443),(0,.885,.689),oak,.026)
   for i in range(7):
    x=-.331+i*.110
    box('Geprofileerd hoofddeel',(.094,.037,.373),(x,.822,.669),warm if i%3==0 else oak,.019)
   from stoffering import install
   install(s,root,mat,soft,creamy,dark)
 if kind=='desk':
   legs(.775,.286,.695,warm,.054)
   box('Gebogen lange console van es', (1.868,.734,.102),(0,0,.73),oak,.056)
   box('Lage brede open consoleplank',(1.672,.625,.080),(0,.016,.291),warm,.035)
   for j in range(11):
    x=.28+j*.041
    box('Verticale zachte lat',(.024,.037,.320),(x,-.317,.502),oak,.008)
   for j in range(2):
    box('Linnen notitieboek',(.421,.294,.037),(-.49+.04*j,-.015,.818+.035*j),creamy if j==0 else warm,.014,(0,0,-.12*j))
   vase=cyl('Klein poreus kommenwerk',.118,.137,.123,(.457,.028,.846),matte,.010)
   ring('Lichte komrand',(.457,.028,.906),.130,.012,creamy)
 if kind=='chair':
   legs(.25,.239,.468,warm,.044)
   box('Afgerond basisframe',(.654,.601,.088),(0,-.021,.494),oak,.049)
   box('Afgerond linnen zitkussen',(.605,.535,.081),(0,-.029,.556),soft,.048)
   for k in (-1,1):
    rod((k*.257,.221,.50),(k*.27,.276,.98),.038,warm)
    line('Afgeronde armleuning',[(k*.285,-.224,.663),(k*.302,-.146,.704),(k*.309,.216,.727),(k*.274,.265,.744)],.033,oak)
   line('Doorlopende gebogen rug',[(x,.262+.073*math.cos(x*4.4),.894+.015*math.cos(x*4.4)) for x in (-.279,-.233,-.18,-.116,0,.116,.18,.233,.279)],.062,oak)
   for j in range(7):
    x=-.195+j*.065;rod((x,.248,.561),(x,.314,.886),.015,thread)
 if kind=='cabinet':
   legs(.303,.270,.148,warm,.042)
   box('Laag nachtkastje van mat essenhout',(.816,.706,.724),(0,0,.497),oak,.046)
   box('Donker ingelegd kader',(.725,.022,.626),(0,-.359,.501),dark,.020)
   for i in range(17):
    x=-.33+.041*i
    box('Uitspringende houten deur-lamel',(.029,.031,.541),(x,-.380,.501),warm if i%5==1 else oak,.008)
   rod((.207,-.407,.486),(.323,-.407,.486),.016,black)
   bowl=cyl('Kleine keramische kom',.127,.174,.074,(-.143,.092,.892),matte,.014)
   ring('Rand van de schaal',(-.143,.092,.925),.168,.010,creamy)
 if kind=='lamp':
   cyl('Gewicht in houten vloervoet',.263,.239,.079,(0,0,.0395),warm,.017);feet.append((0,0,0.))
   line('Dunne gebogen standaard',[(0,0,.069),(0,.012,1.5),(0,.007,1.826),(0,-.078,1.923),(0,-.19,1.958)],.028,black)
   cy=-.240;cz=1.57
   ball('Gegolfde warme papierkap',(.337,.305,.315),(0,cy,cz),(0,0,0),washi)
   for j in range(11):
    t=(j-5)/6;r=math.sqrt(max(0,1-t*t))
    ring('Washi-rib', (0,cy,cz+t*.315),r*.315,.007,thread)
   for angle in [0,math.pi/2]:
    line('Linnen verticale naad',[(.335*math.cos(angle)*math.sin(t),cy+.306*math.sin(angle)*math.sin(t),cz+.313*math.cos(t)) for t in [i*math.pi/44 for i in range(45)]],.006,thread)
 if kind=='plant':
   cyl('Keramische pot met ruwe klei',.219,.281,.365,(0,0,.183),matte,.031);feet.append((0,0,0.))
   for j in range(5):ring('Kleine draairil',(0,0,.135+.027*j),.241+.003*j,.005,warm)
   cyl('Zachte aarde',.255,.258,.019,(0,0,.363),dark,.005)
   rng=Random(139)
   for i in range(12):
    a=2*math.pi*i/12+rng.uniform(-.17,.17);R=.23+rng.random()*.15;z=.74+rng.random()*.68
    middle=(.48*R*math.cos(a),.48*R*math.sin(a),z);end=((R+.047)*math.cos(a),(R+.047)*math.sin(a),z+.11-rng.random()*.22)
    line('Dunne buigende plantensteel',[(0,0,.33),(.027*math.cos(a),.027*math.sin(a),z*.63),middle],.012,green[0])
    seedleaf(middle,end,.088+.030*rng.random(),green[i%4])
 if kind=='rug':
   box('Mat met zacht versleten vezelrand',(2.79,1.81,.036),(0,0,.021),soft,.052)
   rng=Random(23)
   for j in range(46):
    y=-.849+.0377*j
    line('Rustig zichtbaar weefsel',[(x,y+.004*math.sin(11*x+j),.043+rng.uniform(0,.002)) for x in [-1.33,-.74,0,.74,1.33]],.006 if j%5==0 else .004,thread if j%8==0 else creamy)
   for sign in (-1,1):
    for j in range(28):
     y=-.826+.06*j;d=.024+.024*rng.random()
     line('Onregelmatige franjes',[(sign*1.34,y,.043),(sign*1.397,y+.006,.031),(sign*(1.398+d),y+.009,.012)],.006,creamy)
 if kind=='wall-art':
   box('Ophanging uit warm hout',(.936,.079,1.15),(0,.421,1.803),oak,.032)
   box('Ongebleekt canvas',(.827,.02,1.028),(0,.374,1.802),creamy,.017)
   for j in range(18):
    x=-.349+.040*j;endz=1.987+.059*math.sin(j*.6)-.009*j
    line('Abstraherend inktlandschap',[(x,.359,1.43),(x+.061,.359,1.65),(x+.097,.359,endz)],.006,green[j%4])
   line('Penseelstreep heuvelhorizon',[(x,.353,1.74+.112*math.cos(x*6)+.081*math.sin(x*11)) for x in [i*.028 for i in range(-13,14)]],.010,warm)
 if kind=='table':
   legs(.244,.234,.389,warm,.046)
   cyl('Lage ronde rustige bijzettafel',.343,.359,.081,(0,0,.413),oak,.027)
   ring('Afgeronde ingelaten tafelrand',(0,0,.455),.314,.009,warm)
   cyl('Wabi-sabi theekom',.075,.114,.092,(.07,-.066,.497),matte,.013)
   ring('Ivoor glazuurrand',(.07,-.066,.542),.107,.009,creamy)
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
