"""Space & Future: zachte capsulevormen en koele materialen, vaste 2:1-spelcamera."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from basis import *
from random import Random
here=Path(__file__).resolve().parent
sample=42
RES=570
from math import sin,cos
ids={'bed':(1,2),'desk':(2,1),'chair':(1,1),'cabinet':(1,1),'lamp':(1,1),'helmet':(1,1),'rug':(3,2),'wall-art':(1,1),'plant':(1,1)}
def render(kind,width,depth):
 s=setup();s.cycles.samples=61 if kind=='bed' else 43;s.cycles.adaptive_threshold=.044;s.render.resolution_x=s.render.resolution_y=RES
 root=bpy.data.objects.new(kind,None);s.collection.objects.link(root)
 oak=mat('Mat zilver-titanium',(.42,.52,.62),.44,.45,.16)
 warm=mat('Blauwgrijs geanodiseerd aluminium',(.110,.196,.292),.42,.51,.13)
 dark=mat('Mat diepblauw polymeer',(.019,.046,.09),.72)
 soft=mat('Lichtblauw zacht velours',(.10,.169,.301),.83)
 creamy=mat('Ijswit katoenen vulling',(.68,.77,.85),.83)
 thread=mat('Bleek gepolijst zilver',(.61,.70,.74),.30,.72)
 matte=mat('Mat geborsteld blauwzwart',(.053,.102,.164),.51)
 black=mat('Zwartblauwe component',(.028,.057,.086),.46,.44)
 green=[mat('Cultivatieblad '+str(i),c,.44) for i,c in enumerate([(.041,.122,.070),(.065,.205,.117),(.129,.257,.131),(.230,.312,.156)])]
 washi=mat('Zacht blauwwit diffuus licht',(.44,.67,.91),.49)
 blue=mat('Kobaltblauw licht in een setstuk',(.06,.206,.429),.27,.1,.2)
 gold=mat('Ingeweven lichtgeel',(.55,.35,.095),.61)
 gold2=mat('Getint helmglas',(.035,.157,.298),.17,.37,.31)
 for m,c,p in [(washi,(.35,.67,1),.51),(blue,(.03,.22,.69),.55)]:
   bs=m.node_tree.nodes['Principled BSDF'];bs.inputs['Emission Color'].default_value=(c[0],c[1],c[2],1);bs.inputs['Emission Strength'].default_value=p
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
 def bar(x0,x1,y,z,m):line('Vaste zachte inleglijn',[(x0,y,z),(x1,y,z)],.011,m)
 if kind=='bed':
   for x in [-.250,.250]:
    for y in [-.68,.68]:box('Verzonken vaste steun',(.112,.13,.115),(x,y,.0575),black,.025);feet.append((x,y,0.))
   box('Capsulebodem in geanodiseerd aluminium',(.915,1.887,.22),(0,0,.190),warm,.090)
   box('Afgeschuinde vitragerand',(.897,1.844,.058),(0,0,.293),oak,.055)
   for x in (-.442,.442):line('Ingelegde maanblauwe bedrand',[(x,y,.195) for y in [-.79,.72]],.014,blue)
   box('Opliggend zacht matras',(.817,1.73,.178),(0,-.013,.355),creamy,.071)
   box('Doorlopende gevormde hoofdtoog',(.919,.148,.684),(0,.875,.562),oak,.062)
   for i in range(3):box('Gevoerde geronde hoofdsteun',(.239,.074,.400),(-.248+i*.248,.786,.578),soft,.083)
   from stoffering import install
   install(s,root,mat,soft,creamy,dark)
 if kind=='desk':
   legs(.785,.277,.885,warm,.043)
   box('Afgerond aluminium observatieblad', (1.90,.77,.112),(0,0,.932),oak,.064)
   for x in (-.762,.762):
    box('Licht afgeschuind zijconsole-profiel',(.277,.57,.670),(x,.034,.534),warm,.058)
    for j in range(4):bar(x-.067,x+.067,-.260,.350+j*.136,washi if j==3 else thread)
   if True:
    for m,shift,widthm in [(warm,0,.99),(blue,-.019,.923)]:
     N=42;vp=[];fs=[]
     for j in range(N+1):
      t=j/N-.5;xx=widthm*t-.09;yy=.235-.133*(2*t)**2+shift;h=.472 if shift==0 else .423
      vp.extend([(xx,yy,1.381-h/2),(xx,yy,1.381+h/2)])
     for j in range(N):q=2*j;fs.append((q,q+2,q+3,q+1))
     data=bpy.data.meshes.new('Gebogen observatiescherm');data.from_pydata(vp,[],fs);data.update();o=bpy.data.objects.new('Schermlaag',data);s.collection.objects.link(o);f(o,m)
     if not shift:mod=o.modifiers.new('Zilveren achterpaneel','SOLIDIFY');mod.thickness=.025
   rod((-.09,.23,.981),(-.09,.235,1.275),.034,thread)
   box('Fijn getextureerde invoermat',(.566,.209,.029),(-.21,-.19,1.003),black,.031)
   for j in range(14):bar(-.457+.035*j,-.442+.035*j,-.187,1.022,washi if j%5==0 else warm)
   cyl('Fysieke blauwe aanraakknop',.051,.045,.053,(.410,-.142,1.018),blue,.009)
 if kind=='chair':
   cyl('Observatiestoelpoot',.049,.057,.399,(0,0,.303),thread)
   for k in range(5):
    q=k*2*math.pi/5;x=.347*cos(q);y=.347*sin(q)
    rod((0,0,.128),(x,y,.052),.033,warm);feet.append((x,y,0.))
    ball('Rond matblauw lager',(.046,.044,.05),(x,y,.051),(0,0,q),black)
   ball('Afgeronde halvemaan-zitkuip',(.328,.302,.110),(0,-.055,.56),(0,0,0),creamy)
   ball('Gegoten schelp rug',(.314,.118,.334),(0,.198,.885),(.15,0,0),oak)
   ball('Stoffen blauw gevoerde rug',(.222,.103,.259),(0,.127,.868),(.11,0,0),soft)
   for x in [-.258,.258]:rod((x,-.027,.565),(x,-.060,.715),.022,thread)
 if kind=='cabinet':
   legs(.278,.252,.158,warm,.040)
   box('Halfmat ronde ruimtecapsulekast',(.807,.724,1.305),(0,0,.817),oak,.098)
   box('Verzonken deur op scharnieren',(.671,.071,1.11),(0,-.363,.813),warm,.066)
   for j in range(4):
    z=.384+j*.256;box('Stille kobaltblauwe opberglade',(.550,.027,.194),(0,-.403,z),dark,.032)
    bar(-.19,.19,-.421,z+.048,washi if j==3 else thread)
 if kind=='lamp':
   cyl('Schotelvoet',.212,.253,.078,(0,0,.039),warm,.023);feet.append((0,0,0.))
   line('Gebogen metalen lichtmast',[(0,0,.064),(0,0,1.28),(0,-.067,1.46),(0,-.223,1.516)],.031,oak)
   ball('Ovale koele diffuse kap',(.219,.249,.142),(0,-.198,1.467),(0,0,0),washi)
   ring('Mat zilver op afgekapte kap',(0,-.198,1.509),.212,.017,thread)
 if kind=='helmet':
   box('Aluminium vitrinevoet met zachte randen',(.552,.552,.545),(0,0,.274),oak,.077);feet.append((0,0,0.))
   bar(-.17,.17,-.278,.456,washi)
   ball('Off-white gevormde astronautenhelm',(.285,.247,.272),(0,0,.823),(0,0,0),creamy)
   ball('Donker weerspiegelend helmglas',(.230,.193,.178),(0,-.132,.862),(.12,0,0),gold2)
   for k in (-1,1):
    b=cyl('Rond communicatieplaatje',.078,.077,.042,(k*.264,-.01,.836),warm,.013)
    b.rotation_euler.y=math.pi/2
   line('Geïntegreerde lichtstrook',[(x,-.237,.943+.018*cos(x*10)) for x in [-.16,-.11,-.05,0,.05,.11,.16]],.009,washi)
 if kind=='plant':
   cyl('Afgeronde waterteelt voet',.189,.251,.398,(0,0,.199),warm,.023);feet.append((0,0,0.))
   ring('Cirkel van kleine groeileds',(0,0,.382),.237,.013,washi)
   cyl('Donkere hydrocultuurmat',.220,.223,.029,(0,0,.407),dark,.010)
   for j in range(9):
    t=j*2*math.pi/9;z=.57+.23*sin(j*2.7)**2
    mid=(.086*cos(t),.086*sin(t),z);end=((.232+.039*sin(j))*cos(t),(.232+.039*sin(j))*sin(t),z+.035)
    rod((0,0,.40),mid,.012,green[0]);seedleaf(mid,end,.075,green[j%4])
   ring('Afneembare transparante afdekboog',(0,0,.90),.225,.013,oak)
   for t in (0, math.pi/2):
    line('Lichte profielboog van stolp',[(.225*cos(t)*cos(i*math.pi/30),.225*sin(t)*cos(i*math.pi/30),.88+.225*sin(i*math.pi/30)) for i in range(31)],.009,thread)
 if kind=='rug':
   N=96;vs=[(1.305*cos(j*2*math.pi/N),.846*sin(j*2*math.pi/N),z) for z in (.004,.037) for j in range(N)]
   fs=[tuple(range(N-1,-1,-1)),tuple(range(N,2*N))]
   for j in range(N):k=(j+1)%N;fs.append((j,k,N+k,N+j))
   mesh=bpy.data.meshes.new('Geborduurde ovale grondmat');mesh.from_pydata(vs,[],fs);mesh.update();o=bpy.data.objects.new('Ovale zachtblauwe planetenmat',mesh);s.collection.objects.link(o);f(o,dark)
   for j,r in enumerate([.246,.427,.677,.83,.94]):
    line('Ovale ingeweven planeetbaan',[(1.28*r*cos(t),.82*r*sin(t),.047) for t in [k*2*math.pi/100 for k in range(100)]],.013 if j<3 else .009,[blue,gold,creamy,warm,blue][j],True)
   ring('Kleine planeet',(0,0,.052),.181,.030,blue)
 if kind=='wall-art':
   box('Afgeronde aluminium sterrenkaartlijst',(.934,.071,1.04),(0,.415,1.768),oak,.032)
   box('Diepblauw mat kaartvlak',(.837,.019,.925),(0,.369,1.764),dark,.017)
   rng=Random(72)
   for j in range(50):
    x=rng.uniform(-.347,.347);z=rng.uniform(1.34,2.184); r=rng.uniform(.005,.017)
    ball('Ster in apart lichtpunt',(r,.006,r),(x,.355,z),(0,0,0),washi if j%5 else gold)
   line('Verbonden sterrenbeeld zonder tekst',[(-.287,.348,1.64),(-.141,.348,1.865),(.012,.348,1.781),(.157,.348,2.02),(.265,.348,1.904)],.010,blue)
 setup_light(s)
 tar=Vector((.45,-.54,.50))
 bpy.ops.object.camera_add(location=tar+Vector((6,-6,6*math.sqrt(2)*math.tan(math.pi/6))))
 cam=bpy.context.object;s.camera=cam;cam.rotation_euler=(tar-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=4.9 if kind in ('wall-art','lamp','plant','cabinet') else (5.8 if max(width,depth)>1 else 3.2)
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
