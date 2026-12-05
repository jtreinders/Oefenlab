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
