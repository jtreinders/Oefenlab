"""Verantwoord doorbouwen: bewaar 4C/4D, bouw de acht overige artikelen."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from basis import *
from random import Random
here=Path(__file__).resolve().parent
sample=42
RES=570
ids={'desk':(2,1),'chair':(1,1),'locker':(1,1),'rug':(3,2),'wall-art':(1,1)}
key=sys.argv[sys.argv.index('--')+1]
colors={'groningen':((.048,.271,.123),(.60,.71,.56),(.51,.249,.092)),
 'heerenveen':((.027,.102,.382),(.73,.80,.85),(.53,.04,.055)),
 'ajax':((.49,.022,.035),(.85,.77,.66),(.43,.213,.088)),
 'feyenoord':((.403,.022,.034),(.69,.66,.57),(.047,.048,.052))}
accent,whiteC,detail=colors[key]
def render(kind,width,depth):
 s=setup();s.cycles.samples=70 if kind=='bed' else sample;s.cycles.adaptive_threshold=.035 if kind=='bed' else .055;s.render.resolution_x=s.render.resolution_y=RES
 root=bpy.data.objects.new(kind,None);s.collection.objects.link(root)
 oak=mat('Warm massief hout',(.24,.24,.25) if key=='feyenoord' else (.48,.22,.07),.45,0,.13);texture(oak,'walnoot.png') if key!='feyenoord' else None
 blue=mat('Teamblauw katoen',accent,.77)
 blueS=mat('Satijn donkerblauw',accent,.33,.41,.13)
 deeper=mat('Donkerblauwe rand',(.011,.026,.072),.59)
 white=mat('Crème katoenen baan',whiteC,.65)
 field=mat('Wol grasgroen',accent,.93)
 gold=mat('Geborsteld koper-goud',detail,.27,.76)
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
 if kind=='locker':
   legs(.31,.28,.112,steel,.037)
   box('Kader kleedkamerlocker',(.80,.720,1.960),(0,0,1.056),oak,.028)
   box('Blauwe deur',(.715,.060,1.875),(0,-.373,1.055),blueS,.031)
   box('Donker verzonken slot',(.108,.025,.27),(.228,-.409,1.008),deeper,.014)
   rod((.225,-.439,.922),(.225,-.439,1.075),.024,gold)
   for z in [1.681,1.735,1.789,1.843,.402,.456,.51]:box('Ventilatielamel',(.286,.029,.021),(-.097,-.412,z),deeper,.007)
   for j in range(2):
      z=.80+j*.09;box('Teamstreep',(.010,.70,.043),(.411,0,z),white,.004,(.34,0,0))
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
 def pompeblad(center,scale,plane):
   # Waterlelieblad met schuine inkeping en ongelijke lobben.
   silhouette=[(0,.22),(-.16,.52),(-.41,.63),(-.63,.43),(-.66,.14),(-.52,-.13),(-.28,-.48),(.10,-.73),(.32,-.50),(.62,-.09),(.67,.24),(.48,.52),(.25,.57)]
   angle=-.34;coords=[]
   for x,y in silhouette:
    xx=(x*math.cos(angle)-y*math.sin(angle))*scale
    yy=(x*math.sin(angle)+y*math.cos(angle))*scale
    coords.append((center[0]+xx,center[1]+yy,center[2]) if plane=='floor' else (center[0]+xx,center[1],center[2]+yy))
   d=bpy.data.meshes.new('Zichtbaar pompeblêd');d.from_pydata(coords,[],[list(range(len(coords)))]);d.update()
   o=bpy.data.objects.new('Rood gestikt waterlelieblad',d);s.collection.objects.link(o);f(o,gold);o.modifiers.new('Borduurseldikte','SOLIDIFY').thickness=.004
 if kind=='rug':
   box('Dik geweven stadionkleed',(2.82,1.816,.034),(0,0,.020),field,.046)
   if key=='groningen':
    line('Wit gedraaid veldkader',[(-1.26,-.77,.048),(1.26,-.77,.048),(1.26,.77,.048),(-1.26,.77,.048)],.018,white,True)
    line('Witte middenlijn',[(0,-.771,.049),(0,.772,.049)],.014,white)
    ring('Veldcirkel',(0,0,.050),.305,.016,white)
    for sign in (-1,1):
     line('Ingeweven doelgebied',[(sign*1.25,-.342,.049),(sign*.874,-.342,.049),(sign*.874,.342,.049),(sign*1.25,.342,.049)],.012,white)
   elif key=='heerenveen':
    for j in range(5):box('Brede Friese witte weefbaan',(.228,1.589,.009),(-1.06+.529*j,0,.045),white,.008)
    for j in range(7):
     x=[-1.06,-.53,0,.53,1.06, -.53,.53][j]; y=[.39,-.44,.36,-.44,.39,.39,.39][j]
     pompeblad((x,y,.054),.152,'floor')
   elif key=='ajax':
    for x in [-.895,.895]:box('Brede witte strook',(.857,1.681,.013),(x,0,.043),white,.025)
    line('Rode omzoming',[(-1.31,-.80,.052),(1.31,-.80,.052),(1.31,.80,.052),(-1.31,.80,.052)],.013,white,True)
    for j in range(16):
     y=-.72+j*.091;line('Klein subtiel wit stiksel aan rand',[(-.53,y,.055),(-.49,y,.055)],.006,white)
   else:
    box('Tweedeling zacht ivoor',(1.29,1.70,.013),(.652,0,.043),white,.025)
    line('Zwart stalen lijnmotief',[(-1.30,-.778,.052),(1.30,-.778,.052),(1.30,.778,.052),(-1.30,.778,.052)],.019,steel,True)
    ring('Donkere gestikte balcirkel',(0,0,.052),.328,.017,steel)
 if kind=='wall-art':
   if key=='groningen':
    box('Houten groen-wit clubembleemlijst',(.983,.091,1.042),(0,.414,1.765),oak,.033)
    box('Ingelegde groene rand',(.886,.030,.943),(0,.361,1.765),blue,.025)
    box('Kalkbleke achtergrond',(.796,.024,.847),(0,.336,1.766),white,.016)
    printmat=mat('FC Groningen-clubembleem zoals getoond door Eredivisie',(.8,.8,.8),.67)
    n=printmat.node_tree.nodes;l=printmat.node_tree.links
    logo=n.new('ShaderNodeTexImage');logo.image=bpy.data.images.load(str(here/'fcg-eredivisie.png'));logo.image.pack()
    ramp=n.new('ShaderNodeMixRGB');ramp.inputs[1].default_value=(.82,.81,.74,1)
    l.new(logo.outputs['Alpha'],ramp.inputs[0]);l.new(logo.outputs['Color'],ramp.inputs[2])
    l.new(ramp.outputs['Color'],n['Principled BSDF'].inputs['Base Color'])
    mesh=bpy.data.meshes.new('Glansarm gedrukt embleem')
    mesh.from_pydata([(-.361,.318,1.400),(.361,.318,1.400),(.361,.318,2.132),(-.361,.318,2.132)],[],[(0,1,2,3)])
    mesh.update();uv=mesh.uv_layers.new(name='embleem')
    for loop in mesh.loops:uv.data[loop.index].uv=[(0,0),(1,0),(1,1),(0,1)][loop.vertex_index]
    o=bpy.data.objects.new('Officieel embleem, afgebeeld als wandobject',mesh);s.collection.objects.link(o);f(o,printmat)
   else:
    box('Matzwarte lijst zonder embleem',(.963,.081,1.049),(0,.411,1.765),steel,.033)
    box('Oude gematteerde achtergrond',( .854,.022,.948),(0,.357,1.765),deeper,.015)
    poly=[(-.153,2.090),(-.074,2.125),(0,2.076),(.074,2.125),(.153,2.090),(.311,1.953),(.221,1.819),(.135,1.862),(.135,1.443),(-.135,1.443),(-.135,1.862),(-.221,1.819),(-.311,1.953)]
    fmesh=bpy.data.meshes.new('Eigen lang shirt zonder merken');fmesh.from_pydata([(x,.332,z) for x,z in poly],[],[list(range(len(poly)))]);fmesh.update()
    o=bpy.data.objects.new('Ingelijste merkloze clubkleurenshirt',fmesh);s.collection.objects.link(o);f(o,white);solid=o.modifiers.new('Stofdikte','SOLIDIFY');solid.thickness=.014
    if key=='ajax':
      box('Enkele brede rode middenbaan',(.123,.012,.616),(0,.316,1.758),blue,.006)
    elif key=='feyenoord':
      box('Rode helft van het shirt',(.131,.012,.623),(-.069,.316,1.757),blue,.005)
      line('Rode herhalende mouw', [(-.136,.316,2.063),(-.284,.316,1.952),(-.221,.316,1.856)],.014,blue)
    else:
      for x in [-.123,0,.123]:line('Stijleigen gekleurde verticale baan',[(x,.317,1.457),(x,.317,2.052)],.014 if key=='heerenveen' else .027,blue)
      if key=='heerenveen':
       for j,(x,z) in enumerate([(-.063,1.538),(-.063,1.708),(-.063,1.878),(-.063,2.025),(.062,1.605),(.062,1.776),(.062,1.947)]):pompeblad((x,.300,z),.060,'wall')
 setup_light(s)
 tar=Vector((.45,-.54,.50))
 bpy.ops.object.camera_add(location=tar+Vector((6,-6,6*math.sqrt(2)*math.tan(math.pi/6))))
 cam=bpy.context.object;s.camera=cam;cam.rotation_euler=(tar-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=4.8 if kind=='wall-art' else (5.8 if max(width,depth)>1 else 3.2)
 bpy.context.view_layer.update()
 def xy(v):
    q=world_to_camera_view(s,cam,Vector(v));return(q.x*RES,(1-q.y)*RES)
 o=xy((0,0,0));vx=[b-a for a,b in zip(o,xy((1,0,0)))];vy=[b-a for a,b in zip(o,xy((0,-1,0)))]
 assert abs(vx[1]/vx[0]-.5)<1e-5 and abs(vy[1]/vy[0]+.5)<1e-5
 meta=[];out=here/'out'/key/kind;out.mkdir(exist_ok=True,parents=True)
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
 if len(sys.argv)<=sys.argv.index('--')+2 or kind in sys.argv[sys.argv.index('--')+2:]:render(kind,w,d)
