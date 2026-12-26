"""Shared Cycles studio and geometry for the offline portfolio illustrations."""
import bpy
import json
import os
import sys
from math import sin, cos, pi, radians
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1:]
output, width, samples = args[:3]
bpy.ops.wm.read_factory_settings(use_empty=True)
ctx = bpy.context
scene = ctx.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = int(samples)
scene.cycles.use_denoising = 'grain' not in args
scene.cycles.denoiser = 'OPENIMAGEDENOISE'
scene.cycles.denoising_use_gpu = False
scene.cycles.max_bounces = 6
scene.cycles.diffuse_bounces = 3
scene.cycles.glossy_bounces = 3
scene.cycles.sample_clamp_indirect = 6
scene.cycles.adaptive_threshold = 0.013
scene.render.resolution_percentage = 100
scene.render.resolution_x = int(width)
scene.render.resolution_y = int(int(width) * .90)
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.filepath = output + '.png'
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Medium High Contrast'
scene.view_settings.exposure = -0.05
try:
    cp = ctx.preferences.addons["cycles"].preferences
    cp.compute_device_type = 'CUDA'
    cp.get_devices()
    for d in cp.devices:
        d.use = d.type == 'CUDA'
    if any(d.use for d in cp.devices) and 'cpu' not in args:
        scene.cycles.device = 'GPU'
except TypeError:
    pass

def rgb(code):
    return tuple(((int(code[i:i+2],16)/255+.055)/1.055)**2.4 for i in (0,2,4))+(1,)

def mat(name, color, rough=.42, metal=0, textured=0, glow=0, coat=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    t = m.node_tree
    b = t.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = rgb(color)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    b.inputs['Coat Weight'].default_value = coat
    b.inputs['Coat Roughness'].default_value = .16
    if glow:
        b.inputs['Emission Color'].default_value = rgb(color)
        b.inputs['Emission Strength'].default_value = glow
    if textured:
        coord = t.nodes.new('ShaderNodeTexCoord')
        noise = t.nodes.new('ShaderNodeTexNoise')
        noise.inputs['Scale'].default_value = 130
        noise.inputs['Detail'].default_value = 2
        noise.inputs['Roughness'].default_value = .8
        bump = t.nodes.new('ShaderNodeBump')
        bump.inputs['Strength'].default_value = textured
        bump.inputs['Distance'].default_value = .0035
        t.links.new(coord.outputs['Object'], noise.inputs['Vector'])
        t.links.new(noise.outputs['Fac'], bump.inputs['Height'])
        t.links.new(bump.outputs['Normal'], b.inputs['Normal'])
    return m

ivory = mat('Oat shell', 'dfddcd', .37, 0, .52)
back = mat('Old ivory', 'c2bca8', .44, 0, .43)
inset = mat('Bone', 'a4a090', .39, 0, .35)
rim = mat('Graphite', '28292b', .41, 0, .32)
silver = mat('Aluminum', 'a8a9a6', .31, .91)
chrome = mat('Steel', 'e0e1de', .15, 1)
black = mat('Black ABS', '101115', .38, 0, .2)
recess = mat('Shadow', '040405', .7)
screen = mat('Glass', '101221', .14, .12, coat=.3)
rubber = mat('Rubber', '19191b', .59, 0, .66)
fire = mat('Vermilion', 'ff3501', .18, 0, coat=.63)
carrot = mat('Cinnabar', 'ff4300', .4, 0, .28)
orange = mat('Tangerine', 'ff7d16', .35)
cream = mat('Sand', 'fff1bc', .30)
red = mat('Red oxide', 'c1200e', .32)
signal = mat('Signal', 'ff4419', .12, glow=6)
light = mat('White vinyl', 'f4f1de', .39)
ink = mat('Printer black', '222121', .5)
paper = mat('Paper', 'f2eee2', .68)
graph = mat('Controller', '292b2e', .29, .18, .18)

def objmesh(name, verts, faces, material):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    ob = bpy.data.objects.new(name, mesh)
    ctx.collection.objects.link(ob)
    if material:
        ob.data.materials.append(material)
    return ob

def finish(o, bevel=0, segments=4, smooth=True):
    if bevel:
        b = o.modifiers.new('Soft tool edge', 'BEVEL')
        b.width = bevel
        b.segments = segments
        b.limit_method = 'ANGLE'
        b.angle_limit = radians(28)
        b.harden_normals = True
    if smooth:
        for poly in o.data.polygons:
            poly.use_smooth=True
        w = o.modifiers.new('Weighted normals', 'WEIGHTED_NORMAL')
        w.keep_sharp = True
        w.weight = 80
    return o

def box(name, pos, dims, material, bevel=0, ang=(0,0,0), segments=5):
    x,y,z = (v*.5 for v in dims)
    vs=[(i*x,j*y,k*z) for k in (-1,1) for j in (-1,1) for i in (-1,1)]
    fs=[(0,2,3,1),(4,5,7,6),(0,1,5,4),(1,3,7,5),(3,2,6,7),(0,4,6,2)]
    o=objmesh(name,vs,fs,material)
    o.location=pos
    o.rotation_euler=ang
    return finish(o,bevel,segments,bevel>0)

def cyl(name, pos, radius, depth, material, bevel=0, ang=(0,0,0), count=48, rtop=None):
    vs = [((radius if b==0 or rtop is None else rtop)*cos(i*2*pi/count),
           (radius if b==0 or rtop is None else rtop)*sin(i*2*pi/count),
           (b-.5)*depth) for b in (0,1) for i in range(count)]
    fs = [(i,(i+1)%count,(i+1)%count+count,i+count) for i in range(count)]
    fs += [tuple(range(count))[::-1],tuple(range(count,count*2))]
    o = objmesh(name, vs, fs, material)
    o.location=pos
    o.rotation_euler=ang
    return finish(o,bevel)

def ball(name, pos, radius, material, scale=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=40,radius=radius,location=pos)
    o=ctx.object
    o.name=name
    o.data.materials.append(material)
    o.scale=scale
    for p in o.data.polygons:
        p.use_smooth=True
    return o

def rounded(w,h,r,n=16):
    return [(sx*(w*.5-r)+r*cos((i+j/n)*pi/2),sz*(h*.5-r)+r*sin((i+j/n)*pi/2))
            for i,(sx,sz) in enumerate(((1,1),(-1,1),(-1,-1),(1,-1))) for j in range(n+1)]

def profile(name, z, layers, materials, solid=False, x=0):
    # Rings from rear face through front rim and toward the glass.
    verts = [(x+xx,y,zz+z+ofs) for (w,h,r,y,ofs) in layers for xx,zz in rounded(w,h,r)]
    n = len(verts)//len(layers)
    faces = [(i*n+j, i*n+(j+1)%n, (i+1)*n+(j+1)%n, (i+1)*n+j)
             for i in range(len(layers)-1) for j in range(n)]
    if solid:
        faces += [tuple(range(n))[::-1], tuple(range(len(verts)-n,len(verts)))]
    o = objmesh(name, verts, faces, None)
    for m in materials:
        o.data.materials.append(m)
    for p in o.data.polygons:
        i = min(len(materials)-1, p.index//n)
        p.material_index=i
        p.use_smooth = len(p.vertices)==4
    o.modifiers.new('Normal weighting', 'WEIGHTED_NORMAL')
    return o

def slot(name, x,y,z,w,h,d,r,material,side=False):
    o = profile(name,0,[(w,h,r,d*.5,0),(w,h,r,-d*.5,0)],[material],True)
    if side:
        o.rotation_euler[2]=pi/2
    o.location=(x,y,z)
    return o

def line(name, coords, radius, material, smooth=True):
    curve=bpy.data.curves.new(name,'CURVE')
    curve.dimensions='3D'
    curve.resolution_u=24
    curve.bevel_resolution=5
    curve.bevel_depth=radius
    curve.use_fill_caps=True
    if smooth:
        spline=curve.splines.new('BEZIER')
        spline.bezier_points.add(len(coords)-1)
        for p,c in zip(spline.bezier_points,coords):
            p.co=c
            p.handle_left_type=p.handle_right_type='AUTO'
    else:
        spline=curve.splines.new('POLY')
        spline.points.add(len(coords)-1)
        for p,c in zip(spline.points,coords):
            p.co=(*c,1)
    obj=bpy.data.objects.new(name,curve)
    ctx.collection.objects.link(obj)
    obj.data.materials.append(material)
    return obj

fonts={}
def label(txt, pos, size, material, align='LEFT', rot=(pi/2,0,0), style="LiberationSans-Bold", spacing=1, shear=0):
    data=bpy.data.curves.new('Label','FONT')
    data.body=txt
    data.size=size
    data.align_x=align
    data.align_y='CENTER'
    data.space_character=spacing
    data.shear=shear
    font_path = os.path.join(os.environ.get('FONT_DIR','/usr/share/fonts/truetype/liberation'),style+'.ttf')
    if os.path.exists(font_path):
        if style not in fonts:
            fonts[style]=bpy.data.fonts.load(font_path)
        data.font=fonts[style]
    obj=bpy.data.objects.new(txt,data)
    ctx.collection.objects.link(obj)
    obj.location=pos
    obj.rotation_euler=rot
    data.materials.append(material)
    return obj

front = (pi/2,0,0)
side = (0,pi/2,0)
top = (0,0,0)

def screw(x,y,z,up=True,scale=1):
    a=top if up else side
    offset=.006*scale
    cyl('Counterbore',(x,y,z),.047*scale,.008*scale,black,.002,a,32)
    cyl('Screw',(x+(0 if up else offset),y,z+(offset if up else 0)),.035*scale,.011*scale,silver,.004,a,24)
    for theta in (pi/4, -pi/4):
        if up:
            box('Screw slot',(x,y,z+.012*scale),(.052*scale,.009*scale,.003),rim,0,(0,0,theta))
        else:
            box('Screw slot',(x+.012*scale,y,z),(.003,.052*scale,.009*scale),rim,0,(theta,0,0))

def area(name,loc,target,size,strength,color,ratio=1):
    data=bpy.data.lights.new(name,'AREA')
    data.energy=strength
    data.color=rgb(color)[:3]
    data.shape="RECTANGLE"
    data.size=size
    data.size_y=size*ratio
    light=bpy.data.objects.new(name,data)
    ctx.collection.objects.link(light)
    light.location=loc
    light.rotation_euler=(Vector(target)-light.location).to_track_quat('-Z','Y').to_euler()
