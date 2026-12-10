"""Reproduceer orthografische winkelbeelden: blender -b -t 6 -P maak-winkelbeelden.py -- uitvoermap."""
import bpy, math, sys, json, random
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
from pathlib import Path
PI=math.pi
OUT=Path(sys.argv[sys.argv.index('--')+1]);OUT.mkdir(exist_ok=True,parents=True)
S=448
PX=3*32*math.sqrt(2)
random.seed(47)

def mat(name,c,rough=.45,metal=0,trans=0,grain=None):
    m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True
    n=m.node_tree.nodes; l=m.node_tree.links; p=n.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=rough
    p.inputs['Metallic'].default_value=metal
    if grain:
        t=n.new('ShaderNodeTexCoord');v=n.new('ShaderNodeVectorMath');v.operation='MULTIPLY';v.inputs[1].default_value=grain
        f=n.new('ShaderNodeTexNoise');f.inputs['Scale'].default_value=4.2;f.inputs['Detail'].default_value=3
        r=n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.25;r.color_ramp.elements[0].color=(*[x*.55 for x in c],1)
        r.color_ramp.elements[1].position=.78;r.color_ramp.elements[1].color=(*[min(1,x*1.35) for x in c],1)
        l.new(t.outputs['Generated'],v.inputs[0]);l.new(v.outputs[0],f.inputs['Vector']);l.new(f.outputs['Fac'],r.inputs['Fac']);l.new(r.outputs['Color'],p.inputs['Base Color'])
    if trans:
        g=n.new('ShaderNodeBsdfTransparent'); mix=n.new('ShaderNodeMixShader');mix.inputs[0].default_value=trans
        l.new(p.outputs[0],mix.inputs[1]);l.new(g.outputs[0],mix.inputs[2]);l.new(mix.outputs[0],n.get('Material Output').inputs[0])
    return m

oak=mat('honingkleurig eiken',(.50,.225,.069),.36,grain=(6,.6,12))
wood=mat('donker kopshout',(.28,.11,.041),grain=(13,7,.6))
lightwood=mat('kopse jaarringen',(.67,.35,.13),grain=(2,2,.5))
ash=mat('zachte askleur',(.10,.091,.084),grain=(4,4,4))
stone=[mat('ronde riviersteen '+str(i),c,.78,grain=(3,3,3)) for i,c in enumerate([(.30,.30,.27),(.40,.37,.31),(.49,.44,.38),(.29,.33,.32),(.40,.40,.37)])]
black=mat('mat antraciet',(.028,.039,.043),.3,.26)
steel=mat('geborsteld staal',(.38,.47,.51),.31,.72)
gold=mat('messing',(.65,.39,.093),.31,.55)
snow=mat('heldere sneeuw',(.87,.94,.98),.68)
leaf=[mat('blad '+str(i),c,.68) for i,c in enumerate([(.043,.32,.073),(.16,.53,.077),(.31,.60,.084),(.035,.22,.115)])]
orange=mat('vis oranje',(.87,.219,.026),.34)
fishblue=mat('vis blauw',(.033,.32,.65),.37)
sea=mat('aquarium glas',(.092,.56,.63),.14,trans=.925)
water=mat('wateroppervlak',(.033,.49,.59),.20,trans=.73)
glass=mat('glazen koepel',(.41,.70,.90),.075,trans=.935)
sand=mat('fijn grind',(.64,.48,.28),.74,grain=(7,7,5))
red=mat('gelakt donkerrood',(.46,.057,.044),.31)
rope=mat('hennepkoord',(.49,.35,.20),.77,grain=(2,2,14))
fabric=[mat('geweven doek '+str(i),c,.82,grain=(14,9,2)) for i,c in enumerate([(.035,.34,.59),(.76,.87,.82),(.065,.52,.67),(.03,.24,.46)])]
flame=[mat('vlam '+str(i),c,.37) for i,c in enumerate([(.78,.087,.009),(.98,.295,.016),(1,.67,.074),(1,.89,.41)])]
for i,m in enumerate(flame):
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Emission Color'].default_value=tuple(m.diffuse_color);p.inputs['Emission Strength'].default_value=.21+.08*i

def setmat(o,m):
 o.data.materials.append(m);return o
def cube(loc,sz,m,b=.035):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.scale=sz
 bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if b:
  mod=o.modifiers.new('afgeronde randen','BEVEL');mod.width=b;mod.segments=3
  mod=o.modifiers.new('gewogen normalen','WEIGHTED_NORMAL')
 return setmat(o,m)
def ell(loc,sz,m,ico=False):
 if ico:bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=1,location=loc)
 else:bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,radius=1,location=loc)
 o=bpy.context.object;o.scale=sz
 for p in o.data.polygons:p.use_smooth=True
 return setmat(o,m)
def tube(p,q,r,m,r2=None):
 a,b=Vector(p),Vector(q);d=b-a
 bpy.ops.mesh.primitive_cone_add(vertices=24,radius1=r,radius2=r if r2 is None else r2,depth=d.length,location=(a+b)/2)
 o=bpy.context.object;o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
 for f in o.data.polygons:f.use_smooth=True
 return setmat(o,m)
def beam(p,q,w,d,m):
 a,b=Vector(p),Vector(q);o=cube((a+b)/2,(w,d,(b-a).length),m,min(w,d)*.15);o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler();return o
def curve(ps,r,m):
 c=bpy.data.curves.new('koord','CURVE');c.dimensions='3D';c.resolution_u=18;c.bevel_depth=r;c.bevel_resolution=4
 k=c.splines.new('BEZIER');k.bezier_points.add(len(ps)-1)
 for a,p in zip(k.bezier_points,ps):a.co=p;a.handle_left_type='AUTO';a.handle_right_type='AUTO'
 o=bpy.data.objects.new('curve',c);bpy.context.collection.objects.link(o);return setmat(o,m)
def mesh(v,f,m):
 d=bpy.data.meshes.new('onderdeel');d.from_pydata(v,[],f);d.update();o=bpy.data.objects.new('onderdeel',d);bpy.context.collection.objects.link(o);return setmat(o,m)

def aquarium():
 for x in [-.29,.29]:
  for y in [-.69,.69]:cube((x,y,.09),(.12,.12,.17),wood,.015)
 cube((0,0,.39),(.75,1.58,.65),oak,.055)
 for y in [-.38,.38]:
  cube((.387,y,.39),(.035,.70,.53),lightwood,.018);tube((.405,y+.12,.49),(.446,y+.12,.49),.029,gold)
 cube((0,0,.75),(.84,1.68,.105),black,.027)
 cube((0,0,.83),(.725,1.57,.14),sand,.03)
 for x in [-.354,.354]:
  cube((x,0,1.12),(.022,1.548,.66),sea,.008)
  for y in [-.77,.77]:cube((x,y,1.12),(.046,.044,.67),black,.012)
 for y in [-.77,.77]:cube((0,y,1.12),(.704,.022,.66),sea,.008)
 cube((0,0,1.38),(.68,1.48,.013),water,.005);cube((0,0,1.468),(.81,1.64,.080),black,.022)
 for i in range(19):
  X=random.uniform(-.26,.26);Y=random.uniform(-.66,.66)
  ell((X,Y,.889),(random.uniform(.045,.11),.056,.035),stone[i%len(stone)],True)
 for x,y in [(-.16,-.6),(.07,.55),(-.13,.37)]:
  for i in range(5):
   xx=x+random.uniform(-.18,.18); yy=y+random.uniform(-.17,.17); zz=random.uniform(1,1.33)
   curve([(x,y,.85),(xx*.59+x*.41,yy*.59+y*.41,.98),(xx,yy,zz)],.015,leaf[i%4])
   o=ell((xx,yy,zz-.025),(.027,.047,.09),leaf[(i+1)%4]);o.rotation_euler[0]=(.55 if i%2 else -.55)
 for x,y,z,d,m in [(.15,-.22,1.14,1,orange),(-.13,.31,1.23,-1,fishblue),(.13,.41,1.04,-1,orange)]:
  ell((x,y,z),(.047,.105,.061),m)
  o=ell((x,y-.122*d,z),(.022,.035,.063),m);o.rotation_euler[0]=d*.39
  for s in [-1,1]:ell((x+s*.040,y+.052*d,z+.014),(.009,.011,.011),black)
 for y in [-.56,.46]:
  for k in range(4):ell((-.12,y+k*.025,1.06+k*.075),(.018+.002*k,)*3,glass)

def telescope():
 p=(0,0,1.25)
 for a in [.25,.25+2*PI/3,.25+4*PI/3]:
  q=(.40*math.cos(a),.40*math.sin(a),.045)
  tube(q,p,.034,oak,.049);tube((q[0],q[1],.015),(q[0]*.91,q[1]*.91,.16),.037,black,.029)
  r=(q[0]*.5,q[1]*.5,.67);tube(r,(0,0,.81),.014,gold)
 tube((0,0,1.23),(0,0,1.42),.125,black)
 a,b=Vector((.12,-.36,1.36)),Vector((-.20,.43,1.83));D=b-a
 tube(a,b,.119,steel,.144)
 for t in [.16,.65,.95]:
  x=a+D*t;tube(x-D*.034,x+D*.034,.148,black)
 tube(b-D*.05,b+D*.065,.157,black)
 tube(b+D*.05,b+D*.068,.119,mat('lens paars',(.067,.115,.267),.12,.47))
 tube(a-D*.085,a,.061,black)
 u=Vector((.16,.0,.144));tube(a+D*.3+u,a+D*.77+u,.042,black);tube(a+D*.76+u,a+D*.82+u,.052,gold)

def skislee():
 for x in [-.24,.24]:
  curve([(x,-.73,.085),(x,-.4,.040),(x,.42,.040),(x,.65,.10),(x,.75,.22),(x,.70,.30)],.043,oak)
  curve([(x,-.70,.049),(x,-.42,.022),(x,.43,.022),(x,.68,.089),(x,.757,.216)],.014,steel)
  for y in [-.50,.36]:beam((x,y,.085),(x,y+.05,.292),.082,.064,wood)
 for y in [-.50,.36]:cube((0,y,.29),(.60,.105,.081),wood,.018)
 for x in [-.23,-.115,0,.115,.23]:
  cube((x,-.01,.36),(.100,1.19,.067),oak,.022)
  for y in [-.48,.42]:ell((x,y,.396),(.015,.015,.006),gold)
 curve([(-.24,.64,.18),(0,.80,.12),(.24,.64,.18)],.012,rope)

def snowglobe():
 tube((0,0,0),(0,0,.075),.32,wood,.37)
 tube((0,0,.074),(0,0,.19),.37,oak,.345)
 tube((0,0,.09),(0,0,.111),.376,gold)
 tube((0,0,.176),(0,0,.227),.344,lightwood,.305)
 ell((0,0,.257),(.301,.301,.045),snow)
 cube((.06,-.07,.375),(.196,.239,.205),oak,.016)
 axis=.06
 v=[(axis+x,-.07+y,z) for x,y,z in [(-.128,-.145,.453),(.128,-.145,.453),(0,-.145,.55),(-.128,.145,.453),(.128,.145,.453),(0,.145,.55)]]
 mesh(v,[(0,1,2),(5,4,3),(0,2,5,3),(2,1,4,5),(0,3,4,1)],red)
 for yy in [-.135,-.015]:cube((.164,yy,.391),(.007,.042,.044),gold,.004)
 cube((.164,-.083,.328),(.008,.047,.095),wood,.004)
 for x,y in [(-.105,.115),(-.13,-.11),(.07,.15)]:
  tube((x,y,.26),(x,y,.49),.014,oak)
  for k in range(3):tube((x,y,.34+k*.054),(x,y,.46+k*.05),.070-k*.014,leaf[3],.005)
 for i in range(23):
  a=random.random()*2*PI;r=random.uniform(.235,.278);z=random.uniform(.31,.65)
  if (z-.52)**2+r*r<.325**2:ell((r*math.cos(a),r*math.sin(a),z),(.008+.004*(i%2),)*3,snow)
 ell((0,0,.521),(.331,.331,.331),glass)

def fire():
 for i in range(12):
  a=2*PI*i/12
  o=ell((.36*math.cos(a),.36*math.sin(a),.094+random.uniform(-.016,.02)),(.114,.112,.09),stone[i%5],True)
  o.rotation_euler[2]=a
 ell((0,0,.04),(.33,.33,.041),ash)
 for i in range(5):
  a=i*PI/5
  p=(-.265*math.cos(a),-.265*math.sin(a),.105+i*.020);q=(.267*math.cos(a),.267*math.sin(a),.112+i*.020)
  tube(p,q,.055,wood,.046)
  ax=Vector(q)-Vector(p)
  for side,d in [(p,-1),(q,1)]:
   t=Vector(side)+ax.normalized()*.006*d;tube(side,t,.043,lightwood)
 for i in range(7):
  a=i*2.39;r=.02+(i%4)*.044
  x,y=r*math.cos(a),r*math.sin(a);h=.21+.48*(1-r/.22)+random.uniform(-.025,.035)
  widths=[.089,.103,.086,.055,.022,.001]; vv=[];ff=[]
  for j,w in enumerate(widths):
   z=.15+h*j/5;dr=j*j/25
   for k in range(14):
    b=k*2*PI/14; vv.append((x+w*math.cos(b)+.083*dr*math.cos(a+.7),y+w*.76*math.sin(b)+.095*dr*math.sin(a),z))
  for j in range(len(widths)-1):
   for k in range(14):ff.append((j*14+k,j*14+(k+1)%14,(j+1)*14+(k+1)%14,(j+1)*14+k))
  o=mesh(vv,ff,flame[i%4])
  for f in o.data.polygons:f.use_smooth=True

def hammock():
 for x in [-.29,.29]:
  cube((x,0,.071),(.11,1.67,.13),wood,.036)
 for d in [-1,1]:
  for x in [-.32,.32]:
   beam((x,d*.67,.10),(x*.78,d*.88,1.07),.085,.095,oak)
  beam((-.34,d*.69,.128),(.34,d*.69,.128),.076,.09,oak)
  tube((-.25,d*.88,1.068),(.25,d*.88,1.068),.035,lightwood)
  cube((0,d*.71,.19),(.17,.13,.11),oak,.017)
 v=[];f=[];N=40;M=24
 def pt(u,t):
  w=.315-.09*(abs(t)**3)
  return (u*w,.72*t,.34+.43*(t*t)+.112*u*u*(1-.45*t*t)+.017*math.sin(t*7+u*5)*(1-t*t))
 for i in range(N+1):
  for j in range(M+1):v.append(pt(-1+2*j/M,-1+2*i/N))
 for i in range(N):
  for j in range(M):
   a=i*(M+1)+j;f.append((a,a+1,a+M+2,a+M+1))
 o=mesh(v,f,fabric[0])
 for m in fabric[1:]:o.data.materials.append(m)
 stripes=[3,3,1,1,0,0,0,2,2,1,1,0,0,1,1,2,2,0,0,0,1,1,3,3]
 for p in o.data.polygons:p.material_index=stripes[p.index%M];p.use_smooth=True
 z=o.modifiers.new('dikte doek','SOLIDIFY');z.thickness=.013
 for d in [-1,1]:
  for u in [-1,-.66,-.33,0,.33,.66,1]:
   p=pt(u,d);curve([p,(p[0]*.67,d*.81,.905),(p[0]*.46,d*.881,1.066)],.010,rope)
 for u in [-1,1]:curve([pt(u,-1+2*i/20) for i in range(21)],.012,fabric[3])

def clear():
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
def point(o,target):
 o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
def lamp(name,point_at,p,power,sz):
 bpy.ops.object.light_add(type='AREA',location=p);o=bpy.context.object;o.name=name;o.data.energy=power;o.data.shape='DISK';o.data.size=sz;point(o,point_at)

spec=[('aquarium','Aquarium met houten kast',2,1,52,'landgoed-wonen','decor','indoor',aquarium),
      ('telescoop','Telescoop op houten statief',1,1,44,'landgoed-wonen','decor','indoor',telescope),
      ('sneeuwbol','Sneeuwbol met winterhuisje',1,1,22,'seizoenen','seizoendecoratie','indoor',snowglobe),
      ('slee','Houten winterslee',2,1,29,'seizoenen','seizoendecoratie','outdoor',skislee),
      ('kampvuur','Kampvuur met rivierstenen',1,1,34,'landgoed-erf','garden','outdoor',fire),
      ('hangmat','Blauw geweven hangmat',2,1,46,'landgoed-erf','garden','outdoor',hammock)]
meta={}
for key,name,w,d,price,style,category,zone,builder in spec:
 clear();builder(); objects=list(bpy.context.scene.objects); root=bpy.data.objects.new('Rotatie',None);bpy.context.collection.objects.link(root)
 for o in objects:o.parent=root
 s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=88;s.cycles.use_denoising=False;s.cycles.transparent_max_bounces=12
 s.render.resolution_x=S;s.render.resolution_y=S;s.render.resolution_percentage=100;s.render.film_transparent=True
 s.world.color=(.29,.29,.29);s.view_settings.view_transform='AgX';s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
 bpy.ops.object.camera_add(location=(6.12,6.12,5.75));cam=bpy.context.object;point(cam,(0,0,.75));cam.data.type='ORTHO';cam.data.ortho_scale=S/PX;s.camera=cam
 lamp('daglicht',(0,0,.5),(1.6,-4.5,6.4),510,4.0)
 lamp('invullicht',(0,0,.6),(-3.1,2,4.2),240,3.8)
 lamp('tegenlicht',(0,0,.4),(1.8,4.1,4.8),390,3.2)
 a={'name':name,'width':w,'depth':d,'price':price,'style':style,'category':category,'zone':zone,'px':PX,'views':[]}
 for r in range(4):
  root.rotation_euler.z=r*PI/2;bpy.context.view_layer.update()
  ww,dd=(w,d) if r%2==0 else (d,w)
  av=world_to_camera_view(s,cam,Vector((-dd/2,-ww/2,0)))
  a['views'].append([av.x*S,(1-av.y)*S]);s.render.filepath=str(OUT/f'{key}-{r}.png');bpy.ops.render.render(write_still=True)
 meta[key]=a;(OUT/'render-data.json').write_text(json.dumps(meta,indent=2,ensure_ascii=False))
