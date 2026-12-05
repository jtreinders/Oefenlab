"""Verantwoord doorbouwen: bewaar 4C/4D, bouw de acht overige artikelen."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from basis import *
from random import Random
here=Path(__file__).resolve().parent
sample=42
RES=570
ids={'bed':(1,2),'locker':(1,1),'beanbag':(1,1),'desk':(2,1),'chair':(1,1),'trophy':(1,1),'lamp':(1,1),'rug':(3,2),'wall-art':(1,1)}
def render(kind,width,depth):
 s=setup();s.cycles.samples=70 if kind=='bed' else sample;s.cycles.adaptive_threshold=.035 if kind=='bed' else .055;s.render.resolution_x=s.render.resolution_y=RES
 root=bpy.data.objects.new(kind,None);s.collection.objects.link(root)
 oak=mat('Warm massief hout',(.48,.22,.07),.45,0,.13);texture(oak,'walnoot.png')
 blue=mat('Teamblauw katoen',(.019,.084,.257),.77)
 blueS=mat('Satijn donkerblauw',(.024,.091,.206),.33,.41,.13)
 deeper=mat('Donkerblauwe rand',(.011,.026,.072),.59)
 white=mat('Crème katoenen baan',(.84,.80,.69),.65)
 field=mat('Wol grasgroen',(.057,.238,.066),.93)
 gold=mat('Geborsteld koper-goud',(.74,.37,.09),.27,.76)
 steel=mat('Zwart gepoedercoat staal',(.045,.054,.066),.46,.56)
 clear=mat('Warme matte lampenkap',(.74,.64,.41),.65)
 def bump(m,scale,amt):
   n=m.node_tree.nodes;l=m.node_tree.links
   tex=n.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=scale;tex.inputs['Detail'].default_value=3
   b=n.new('ShaderNodeBump');b.inputs['Strength'].default_value=amt;b.inputs['Distance'].default_value=.012
   l.new(tex.outputs['Fac'],b.inputs['Height']);l.new(b.outputs['Normal'],n['Principled BSDF'].inputs['Normal'])
 for m,scale in [(blue,150),(white,175),(field,78),(deeper,180)]:bump(m,scale,.28)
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
 def pitchball(p,r,m,shaded=True):
   if shaded:ball('Gestikte witte voetbalpanelen',(r,r,r),p,(0,0,0),white)
   for theta,phi in [(0,0),(.93,.5),(.93,2.1),(1.2,3.8),(1.12,5.02),(1.91,.1),(1.93,2.8),(2.05,4.7)]:
     normal=Vector((math.sin(theta)*math.cos(phi),math.sin(theta)*math.sin(phi),math.cos(theta)))
     a=Vector((0,1,0)).cross(normal).normalized();b=normal.cross(a)
     corners=[.335*(math.cos(k*2*math.pi/5)*a+math.sin(k*2*math.pi/5)*b) for k in range(5)]
     points=[Vector(p)+r*normal*1.012]
     faces=[]; n=25
     for size in (.33,.66,1):
       for k in range(n):
        i=k//5;t=(k%5)/5
        drift=corners[i].lerp(corners[(i+1)%5],t)
        points.append(Vector(p)+r*(normal+drift*size).normalized()*1.012)
     for k in range(n):
       j=(k+1)%n;faces.append((0,1+k,1+j))
       for q in (1,1+n):faces.append((q+k,q+n+k,q+n+j,q+j))
     mesh=bpy.data.meshes.new('Gebogen vijfhoek');mesh.from_pydata(points,[],faces);mesh.update()
     o=bpy.data.objects.new('Vijfhoekig voetbalpaneel',mesh);s.collection.objects.link(o);f(o,m)
 if kind=='bed':
   legs(.34,.80,.13,oak,.064)
   box('Houten bedbak',(.92,1.91,.22),(0,0,.215),oak,.048)
   box('Opstaand hoofddeel van eiken',(.94,.125,.81),(0,.88,.519),oak,.065)
   box('Blauw gestoffeerd hoofddeel',(.76,.11,.63),(0,.822,.55),blue,.060)
   box('Tijk',(.817,1.73,.178),(0,-.013,.355),white,.071)
   from stoffering import install
   install(s,root,mat,blue,white,deeper)
   pitchball((.06,.407,.592),.134,deeper)
   for j in [-1,1]:
      box('Lade',(.025,.69,.15),(.466,j*.46,.21),oak,.009)
      rod((.49,j*.46-.09,.21),(.49,j*.46+.09,.21),.014,gold)
 if kind=='locker':
   legs(.31,.28,.112,steel,.037)
   box('Kader kleedkamerlocker',(.80,.720,1.960),(0,0,1.056),oak,.028)
   box('Blauwe deur',(.715,.060,1.875),(0,-.373,1.055),blueS,.031)
   box('Donker verzonken slot',(.108,.025,.27),(.228,-.409,1.008),deeper,.014)
   rod((.225,-.439,.922),(.225,-.439,1.075),.024,gold)
   for z in [1.681,1.735,1.789,1.843,.402,.456,.51]:box('Ventilatielamel',(.286,.029,.021),(-.097,-.412,z),deeper,.007)
   for j in range(2):
      z=.80+j*.09;box('Teamstreep',(.010,.70,.043),(.411,0,z),white,.004,(.34,0,0))
 if kind=='beanbag':
   ball('Gevulde basis zitzak',(.438,.439,.323),(0,.01,.337),(0,0,0),blue)
   for i in range(9):
      a=(.03+.22*i)*math.pi
      ball('Zacht handgestikt zitpanel',(.148,.185,.318),(.252*math.cos(a),.214+.19*math.sin(a),.456),(.13,.21,a),blue)
   ball('Ingedeukte zitting',(.323,.284,.089),(0,-.106,.439),(0,0,0),blue)
   for shift in (-.052,.035):
      pts=[] 
      for i in range(30):
        u=i*math.pi/58+.14
        pts.append((.432*math.cos(u)-shift,.126+.29*math.sin(u),.31+.36*math.sin(u)))
      line('Crèmekleurig bieswerk',pts,.017,white)
   feet.append((0,0,0.))
 if kind=='desk':
   legs(.78,.32,1.075,steel,.045)
   box('Massief warm werkblad',(1.90,.855,.093),(0,0,1.118),oak,.042)
   for j in range(3):
      box('Donkerblauwe bureaulade',(.388,.58,.168),(.617,.011,.771+j*.105),blueS,.012)
      rod((.527,-.292,.775+j*.105),(.704,-.292,.775+j*.105),.015,gold)
   box('Vilt mat',(.62,.42,.015),(-.418,.012,1.172),deeper,.027)
   for j in range(3):
      box('Opgestapeld schrift',(.357,.265,.044),(.018+.035*j,.064,1.189+.041*j),[white,field,blueS][j],.012,(0,0,j*.06))
 if kind=='chair':
   legs(.27,.29,.546,steel,.034)
   box('Gedempte blauwe zitting',(.665,.643,.128),(0,0,.575),blue,.066)
   for x in (-.254,.254):rod((x,.252,.505),(x,.32,1.2),.034,steel)
   box('Ronde rugleuning',(.614,.139,.441),(0,.320,1.024),blue,.053,(.12,0,0))
   line('Wit stiksel',[(x,.243,.956) for x in (-.230,-.11,0,.11,.230)],.011,white)
 if kind=='trophy':
   box('Zwart houten displayblok',(.599,.599,.777),(0,0,.390),deeper,.045);feet.append((0,0,0.))
   box('Gouden plaat zonder opschrift',(.299,.013,.149),(0,-.305,.510),gold,.008)
   cyl('Voet',.183,.167,.07,(0,0,.827),gold)
   cyl('Hals',.069,.070,.185,(0,0,.944),gold)
   cyl('Bekerkom',.093,.218,.268,(0,0,1.159),gold,.019)
   ring('Gepolijste rand',(0,0,1.29),.215,.024,gold)
   for k in [-1,1]:
      points=[(k*(.156+.139*math.sin(i*math.pi/38)),0,1.294-.233*i/38) for i in range(39)]
      line('Bekerhandvat',points,.029,gold)
 if kind=='lamp':
   cyl('Zware metalen vloervoet',.262,.243,.068,(0,0,.034),steel);feet.append((0,0,0.))
   cyl('Messing lichtstandaard',.034,.029,1.71,(0,0,.879),gold,.004)
   cyl('Linnen kap boven en onder',.286,.162,.302,(0,0,1.696),clear)
   for z,r in [(1.55,.283),(1.842,.164)]:ring('Messing kaprand',(0,0,z),r,.016,gold)
 if kind=='rug':
   box('Geweven plattegrond voetbalveld',(2.82,1.815,.040),(0,0,.022),field,.046)
   line('Kalklijnen',[(-1.27,-.78,.049),(1.27,-.78,.049),(1.27,.78,.049),(-1.27,.78,.049)],.014,white,True)
   line('Middenlijn',[(0,-.782,.049),(0,.782,.049)],.014,white)
   ring('Middencirkel',(0,0,.049),.25,.014,white)
   for k in [-1,1]:
      line('Doelgebied',[(k*1.275,-.38,.05),(k*.86,-.38,.05),(k*.86,.38,.05),(k*1.28,.38,.05)],.014,white)
 if kind=='wall-art':
   box('Donkere garderobelijst', (1.60,.084,1.04),(0,.41,1.768),steel,.026)
   box('Blauwe omlijsting', (1.48,.027,.93),(0,.353,1.768),blueS,.016)
   poly=[(-.25,2.123),(-.11,2.161),(0,2.08),(.11,2.161),(.25,2.123),(.48,1.94),(.31,1.79),(.207,1.867),(.207,1.415),(-.207,1.415),(-.207,1.867),(-.31,1.79),(-.48,1.94)]
   mesh=bpy.data.meshes.new('Omlijnd clubshirt');mesh.from_pydata([(x,.316,z) for x,z in poly],[],[list(range(len(poly)))]);mesh.update()
   o=bpy.data.objects.new('Merkloos sportshirt',mesh);s.collection.objects.link(o);f(o,white);solid=o.modifiers.new('Stofdikte','SOLIDIFY');solid.thickness=.018
   for x in [-.148,0,.148]:line('Blauwe shirtbanen',[(x,.300,1.437),(x,.300,1.968)],.024,blue)
 setup_light(s)
 tar=Vector((.45,-.54,.50))
 bpy.ops.object.camera_add(location=tar+Vector((6,-6,6*math.sqrt(2)*math.tan(math.pi/6))))
 cam=bpy.context.object;s.camera=cam;cam.rotation_euler=(tar-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=4.8 if kind=='wall-art' else (5.8 if max(width,depth)>1 else 3.2)
 bpy.context.view_layer.update()
 def xy(v):
    q=world_to_camera_view(s,cam,Vector(v));return(q.x*RES,(1-q.y)*RES)
 o=xy((0,0,0));vx=[b-a for a,b in zip(o,xy((1,0,0)))];vy=[b-a for a,b in zip(o,xy((0,-1,0)))]
 assert abs(vx[1]/vx[0]-.5)<1e-5 and abs(vy[1]/vy[0]+.5)<1e-5
 meta=[];out=here/'out'/kind;out.mkdir(exist_ok=True,parents=True)
 for r in range(4):
    if kind=='wall-art':root.scale.x=.57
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
