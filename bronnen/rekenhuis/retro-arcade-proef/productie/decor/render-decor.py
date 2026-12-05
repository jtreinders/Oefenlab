import bpy,math,json,sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
from pathlib import Path
here=Path(__file__).resolve().parent
sample=88
RES=570
def mat(n,c,r=.44,m=.0,coat=.0):
    y=bpy.data.materials.new(n);y.use_nodes=True;s=y.node_tree.nodes['Principled BSDF']
    s.inputs['Base Color'].default_value=(*c,1);s.inputs['Metallic'].default_value=m;s.inputs['Roughness'].default_value=r;s.inputs['Coat Weight'].default_value=coat
    return y
def texture(m,p):
    t=m.node_tree;image=t.nodes.new('ShaderNodeTexImage');image.image=bpy.data.images.load(str(here/p));image.image.pack()
    uv=t.nodes.new('ShaderNodeTexCoord');t.links.new(uv.outputs['Generated'],image.inputs['Vector']);t.links.new(image.outputs['Color'],t.nodes['Principled BSDF'].inputs['Base Color'])
def setup():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene
    s.render.engine='CYCLES';s.cycles.samples=sample;s.cycles.use_denoising=False;s.cycles.adaptive_threshold=.03
    s.render.threads_mode='FIXED';s.render.threads=4;s.render.film_transparent=True
    s.render.resolution_x=s.render.resolution_y=RES;s.render.resolution_percentage=100
    s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
    s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';return s
def setup_light(s):
    def light(p,pow,size,col):
        bpy.ops.object.light_add(type='AREA',location=p);o=bpy.context.object;o.data.energy=pow;o.data.size=size;o.data.color=col
        o.rotation_euler=(Vector((0,0,.4))-o.location).to_track_quat('-Z','Y').to_euler()
    light((-3,-4.5,4.8),610,3.8,(1,.89,.76));light((3,-2,3.1),330,3.8,(.88,.96,1));light((-2,2,4),330,2.7,(1,.95,.85))
    s.world=bpy.data.worlds.new('Studio');s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs['Strength'].default_value=.49
def render(kind):
    (here/kind).mkdir(exist_ok=True,parents=True)
    s=setup(); root=bpy.data.objects.new(kind,None);s.collection.objects.link(root)
    def finish(o,m):
        o.parent=root;o.data.materials.append(m)
        for f in o.data.polygons:f.use_smooth=True
        return o
    def box(dim,pos,m,b=.045):
        bpy.ops.mesh.primitive_cube_add(size=1,location=pos);o=bpy.context.object;o.scale=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
        be=o.modifiers.new('Afgeronde rand','BEVEL');be.width=b;be.segments=5;o.modifiers.new('Vlakke vlakken','WEIGHTED_NORMAL');return finish(o,m)
    def cup(a,b,h,z,m):
        bpy.ops.mesh.primitive_cone_add(vertices=56,radius1=a,radius2=b,depth=h,location=(0,0,z));o=bpy.context.object
        v=o.modifiers.new('Rand','BEVEL');v.width=.012;v.segments=4;o.modifiers.new('Vlakke vlakken','WEIGHTED_NORMAL');return finish(o,m)
    def sphere(dim,p,rot,m):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=32,ring_count=16,location=p);o=bpy.context.object;o.scale=dim;o.rotation_euler=rot;return finish(o,m)
    base_foot=(1,1); feet=[]
    if kind=='kleed':
        base_foot=(3,2)
        m=mat('Geweven wollen vloerkleed',(.55,.35,.16),.83);texture(m,'kleed.png')
        shader=m.node_tree.nodes['Principled BSDF'];shader.inputs['Sheen Weight'].default_value=.22
        box((2.91,1.91,.023),(0,0,.012),m,.011)
    if kind=='tafel':
        wood=mat('Donker gewreven notenhout',(.13,.05,.02),.39,.0,.20); texture(wood,'walnoot.png')
        gold=mat('Messing',(.78,.51,.17),.36,.71); pottery=mat('Handgemaakt zandkleurig aardewerk',(.71,.48,.25),.39,.02,.08)
        box((.84,.77,.08),(0,0,.375),wood,.035)
        for x,y in ((-.278,-.235),(.278,-.235),(-.278,.235),(.278,.235)):
            o=cup(.041,.060,.335,.1675,gold);o.location.x=x;o.location.y=y;feet.append((x,y,0.))
        cup(.077,.122,.057,.443,pottery)
        sphere((.105,.105,.018),(0,0,.475),(0,0,0),mat('Donkere binnenkant',(.43,.26,.13),.44))
        for a,k in enumerate(((.042,.011),(-.029,.035),(-.036,-.033),(.011,-.043))):
            sphere((.022,.023,.020),(k[0],k[1],.488),(0,0,a),mat('Houten schaaltjedetail',(.27+a*.058,.14+a*.024,.044),.39))
    if kind=='plant':
        pot=mat('Terracotta vaas, handgeglazuurd',(.52,.177,.074),.42,0,.2)
        rim=mat('Roomkleurige steengoedrand',(.59,.423,.244),.48)
        earth=mat('Potgrond',(.037,.022,.010),.9)
        greens=[mat(f'Warm bladgroen {i}',v,.41,0,.15) for i,v in enumerate([(.041,.128,.039),(.075,.181,.045),(.10,.211,.052),(.14,.245,.052)])]
        cup(.191,.237,.34,.175,pot);cup(.236,.232,.053,.346,rim);cup(.214,.216,.026,.356,earth);feet=[(0,0,0.)]
        for j in range(13):
            a=2*math.pi*j/13;jj=j%4;z=.56+(.105*jj)+.045*math.cos(j*2.3);length=.21-.025*jj
            x=(.202-.019*jj)*math.cos(a);y=(.202-.019*jj)*math.sin(a);tips=(x,y,z)
            origin=Vector((.06*math.cos(a),.06*math.sin(a),.355));v=Vector(tips)-origin
            stem=cup(.009,.005,v.length,0,greens[jj]);stem.location=origin+v/2;stem.rotation_euler=v.to_track_quat('Z','Y').to_euler()
            sphere((length,.066+.010*(j%3),.015),tips,(0,.41+.13*(j%2),a),greens[j%4])
        sphere((.105,.060,.021),(.01,.02,1.026),(.33,.9,1),greens[2])
    tar=Vector((.5,-.5,.40))
    bpy.ops.object.camera_add(location=tar+Vector((6,-6,6*math.sqrt(2)*math.tan(math.pi/6))))
    cam=bpy.context.object;s.camera=cam;cam.rotation_euler=(tar-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=5.1 if kind=='kleed' else 2.45
    setup_light(s);bpy.context.view_layer.update()
    def px(v):
        q=world_to_camera_view(s,cam,Vector(v));return(q.x*RES,(1-q.y)*RES)
    origin=px((0,0,0));vx=[b-a for a,b in zip(origin,px((1,0,0)))];vy=[b-a for a,b in zip(origin,px((0,-1,0)))];
    assert abs(vx[1]/vx[0]-.5)<.00001 and abs(vy[1]/vy[0]+.5)<.00001
    data=[]
    for r in range(4):
        w,d=base_foot if r%2==0 else base_foot[::-1]
        root.location=(w/2,-d/2,0);root.rotation_euler=(0,0,r*math.pi/2);bpy.context.view_layer.update()
        for obj in root.children:
            for v in obj.bound_box:
                x,y,z=obj.matrix_world@Vector(v);assert -.0001<=x<=w+.0001 and -d-.0001<=y<=.0001 and z>=-.02, (obj.name,x,y,z)
        contact=[]
        for f in feet:
            f0=root.matrix_world@Vector(f);contact.append((f0.x,-f0.y))
            assert abs(f0.z)<1e-6 and 0<f0.x<w and 0<-f0.y<d
        data.append(dict(rotation=r,footprint=[w,d],origin=origin,gameX=vx,gameY=vy,contact_points_tiles=contact))
        s.render.filepath=str(here/kind/f'{kind}-{r}.png');bpy.ops.render.render(write_still=True)
        if r==0:bpy.ops.wm.save_as_mainfile(filepath=str(here/kind/f'{kind}.blend'),compress=True)
    (here/kind/'meta.json').write_text(json.dumps(data,indent=2))
for kind in ('kleed','tafel','plant'):render(kind)
