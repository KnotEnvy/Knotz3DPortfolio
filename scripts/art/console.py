"""Model and photograph the K-01 desk arcade in Blender 4.3, without external assets.

blender -b --factory-startup -P scripts/art/console.py -- /tmp/k01 2000 96
The accompanying projection JSON locates the live canvas on the CRT.
Pass "grain lever" after the sample count for 17 cropped stick positions.
"""
import bpy
import json
import os
import sys
from math import sin, cos, pi, radians
from mathutils import Vector, Matrix
from bpy_extras.object_utils import world_to_camera_view

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from studio import (
    area, args, back, ball, black, box, carrot, chrome, cream, ctx,
    cyl, fire, front, graph, ink, inset, ivory, label,
    light, line, objmesh, orange, output, paper, profile, recess, red,
    rgb, rim, rubber, scene, screen, screw, side, signal, slot,
    top,
)

# Monitor plinth, feet, and the two-part injection molded housing.
for x in (-1.87,1.87):
    for y in (-1.10,1.24):
        cyl('Foot',(x,y,.067),.17,.134,rubber,.025)
box('Plinth',(0,.05,.20),(4.37,2.86,.23),back,.1)
box('Seal',(0,.04,.333),(4.5,3,.10),rubber,.049)
Z=2.44
box('Rear cover',(0,0.502,Z),(4.80,2.62,4.21),back,.18,segments=10)
box('Back hump',(0,1.65,Z+.06),(3.83,1.1,3.32),back,.32,segments=12)
profile('Case seam', Z, [(4.764,4.17,.235,-.77,0),(4.844,4.2,.24,-.823,0),(4.844,4.2,.24,-.93,0)], [back,black],True)
profile('Rim',Z,[
    (4.91,4.24,.25,-.90,0),
    (4.98,4.31,.25,-.935,0),
    (5.0,4.33,.26,-.99,0),
    (5.0,4.33,.26,-1.54,0),
    (4.99,4.32,.26,-1.592,0),
    (4.96,4.29,.254,-1.63,0),
    (4.90,4.23,.236,-1.661,0),
    (4.80,4.13,.20,-1.674,0),
    (4.47,3.42,.34,-1.674,.25),
    (4.425,3.375,.334,-1.651,.25),
    (4.305,3.255,.314,-1.54,.25),
    (4.292,3.242,.308,-1.52,.25),
], [ivory]*10+[inset])
profile('CRT reveal',Z+.25,[
    (4.31,3.26,.314,-1.51,0),
    (4.29,3.24,.312,-1.542,0),
    (4.23,3.18,.30,-1.564,0),
    (4.115,3.065,.28,-1.566,0),
    (4.065,3.015,.27,-1.551,0),
    (3.975,2.925,.25,-1.45,0),
    (3.96,2.91,.25,-1.433,0),
    (3.94,2.89,.245,-1.427,0)
], [black,rim,rim,rim,black,recess,black])
screen_w,screen_h,screen_y,screen_z=3.945,2.893,-1.430,Z+.25
slot('Cathode glass',0,-1.407,screen_z,4.05,3,.04,.26,screen)

# Maker badge, status indicator, speaker grille and power key.
slot('Silkscreen badge',-1.57,-1.69,.697,1.36,.255,.036,.033,rim)
for n,m in enumerate([red,carrot,orange,cream]):
    box('Stripes',(-2.154+n*.055,-1.709,.697),(.047,.006,.173),m,.002)
label("KNOTZ",(-1.895,-1.712,.697),.211,light,shear=.12,spacing=.945)
label("K-01",(-1.01,-1.712,.697),.093,light,"RIGHT",style="LiberationMono-Bold")
for i in range(15):
    x=-.61+.089*i
    slot('Speaker bevel',x,-1.674,.679,.055,.30,.007,.027,back)
    slot('Speaker grille',x,-1.680,.682,.038,.278,.008,.018,black)
for x in (.96,1.24):
    cyl('Auxiliary key surround',(x,-1.68,.674),.11,.033,inset,.012,front)
    cyl('Auxiliary key',(x,-1.732,.674),.084,.078,back,.011,front)
    box('Value',(x,-1.773,.674),(.082,.004,.013),ink)
    if x>1:
        box('Value',(x,-1.773,.674),(.013,.004,.082),ink)
label("VOL", (1.1,-1.678,.87),.071,ink,"CENTER",spacing=1.15)
cyl('LED bezel',(1.605,-1.68,.675),.061,.02,rim,.005,front)
ball('LED',(1.605,-1.696,.675),.043,signal,(1,.6,1))
slot('Switch socket',2.02,-1.689,.685,.47,.32,.039,.051,black)
box('Switch',(2.02,-1.756,.695),(.383,.109,.23),carrot,.038,ang=(radians(-9),0,0))
label("POWER",(2.018,-1.679,.93),.071,ink,"CENTER",spacing=1.16)
box('Switch line',(2.02,-1.813,.746),(.018,.006,.082),light,.002,ang=(radians(-9),0,0))

# Radiator louvers wrap the corner of the case.
for i in range(24):
    x=-1.93+.167*i
    box('Heat vent', (x,.63,4.545),(.072,1.32,.012),rim,.005)
    box('Vent lip',(x+.041,.63,4.546),(.012,1.32,.012),back,.005)
for y in (-.54,1.34):
    for z in (.8,4.12):
        screw(2.401,y,z,False,1.2)
for i in range(17):
    y=-.493+i*.114
    for z,h in ((3.42,1.02),(1.16,.365)):
        slot('Slot bevel',2.401,y,z,.076,h,.007,.031,back,True)
        slot('Slot shadow',2.405,y,z-.004,.053,h-.022,.007,.021,rim,True)
side_print = (pi/2,0,pi/2)
label("K–01",(2.404,-.405,2.38),.407,ink,rot=side_print,shear=.1,spacing=.97)
label("ARCADE SYSTEM",(2.404,-.397,2.14),.099,ink,rot=side_print,spacing=1.17)
for i,m in enumerate((red,carrot,orange)):
    box('Case keys',(2.407,.645+.14*i,2.35),(.009,.11,.325),m,.003,(radians(-15),0,0))
slot('FCC badge',2.404,.266,1.725,1.28,.265,.01,.029,back,True)
for i in range(26):
    thick=.007+((i*7)%5)*.003
    box('Serial bars',(2.414,-.284+i*.024,1.724),(.005,thick,.152),ink)
label('HN-S   01',(2.415,.421,1.76),.076,ink,rot=side_print,style="LiberationMono-Bold")
label('DAYTONA FL',(2.415,.421,1.683),.064,ink,rot=side_print,style="LiberationMono-Bold")

# Detachable control deck in a matching cream shell.
prev=set(bpy.data.objects)
for x in (-1.69,1.69):
    for y in (-.565,.565):
        cyl('Stick foot',(x,y,.046),.109,.09,rubber,.022)
box('Stick bottom',(0,0,.14),(3.87,1.57,.16),back,.079)
box('Stick seal',(0,0,.203),(3.935,1.613,.072),black,.035)
box('Stick shell',(0,0,.363),(4.0,1.68,.29),ivory,.116,segments=8)
box('Bezel',(0,0,.504),(3.742,1.446,.032),rubber,.015)
box('Control panel',(0,0,.522),(3.70,1.404,.026),graph,.012)
for x in (-1.734,1.734):
    for y in (-.584,.584):
        screw(x,y,.536)
for i,m in enumerate([red,carrot,orange,cream]):
    box('Keystrip',(-1.456+i*.081,-.844,.356),(.073,.008,.124),m,.001)
label('KNOTZ',(-1.10,-.845,.354),.154,ink,shear=.1,spacing=.91)
label('ARCADE CONTROL   /   01',(1.69,-.844,.356),.082,ink,"RIGHT",style="LiberationMono-Bold",spacing=1.07)

jx,jy=-1.127,.013
for r,z,h,m in [(.493,.536,.003,back),(.482,.538,.003,graph),
                (.397,.55,.029,black),(.371,.571,.025,rim),
                (.303,.591,.044,black),(.23,.625,.052,rubber),
                (.185,.661,.048,black),(.129,.706,.085,rubber)]:
    cyl('Stick mount',(jx,jy,z),r,h,m,min(.009,h*.25),count=72)
for k in range(4):
    a=k*pi/2
    vs=[(jx+cos(a)*x-sin(a)*y,jy+sin(a)*x+cos(a)*y,.539)
        for x,y in ((.596,0),(.527,.051),(.527,-.051))]
    objmesh('Move',vs,[(0,1,2)],light)
cyl('Stick',(jx,jy,1.01),.084,.69,chrome,.008)
cyl('Ferrule',(jx,jy,1.285),.136,.158,black,.021,rtop=.18)
ball('Vermilion ball',(jx,jy,1.568),.379,fire)
for x,y,m,txt in ((.557,-.146,fire,'B'),(1.255,.141,fire,'A')):
    cyl('Button keyline',(x,y,.537),.333,.003,back)
    cyl('Button collar',(x,y,.575),.314,.078,black,.024)
    cyl('Pushbutton',(x,y,.66),.263,.132,m,.044)
    ball('Button top',(x,y,.718),.224,m,(1,1,.063))
    label(txt,(x+.24,y-.31,.54),.124,light,"CENTER",rot=top,style="LiberationMono-Bold")
for i,x in enumerate((-.142,.146)):
    cyl('Menu key socket',(x,.359,.543),.097,.018,recess,.007)
    cyl('Menu key',(x,.359,.574),.074,.065,ivory,.019)
    label(('SELECT','START')[i],(x,.168,.538),.055,light,'CENTER',rot=top,style="LiberationMono-Bold")
for i,m in enumerate((red,carrot,orange)):
    box('Control stripes',(-.287+.064*i,-.458,.542),(.045,.208,.006),m,.002,(0,0,-.3))

pad_offset=Vector((-1.02,-3.11,0))
pad_rot=Matrix.Rotation(radians(12),4,'Z')
transform=Matrix.Translation(pad_offset) @ pad_rot
ctx.view_layer.update()
for o in set(bpy.data.objects)-prev:
    o.matrix_world=transform @ o.matrix_world
def pad_point(x,y,z):
    return tuple(transform @ Vector((x,y,z)))
for i in range(6):
    cyl('Strain relief',pad_point(2.005+i*.056,.235,.34),
        .106-.007*i,.055,black,.009,(0,pi/2,radians(12)))
cyl('Wire socket',(2.41,-.295,.75),.155,.13,rim,.018,side)
cyl('Cable plug',(2.559,-.295,.75),.118,.215,black,.021,side)
for i in range(5):
    cyl('Grip',(2.656+i*.047,-.295,.75),.113-.006*i,.038,black,.012,side)
line('Flex',[(2.832,-.295,.75),(3.28,-.295,.577),(3.646,-.62,.225),
             (3.748,-1.615,.092),(3.311,-2.710,.087),
             (2.622,-3.108,.083),(2.024,-2.935,.192),
             pad_point(2.65,.235,.335),pad_point(2.274,.235,.34)],.084,carrot)

# Diffuse sweep for the floor contact shadows.
ground=box('Sweep',(0,0,-.018),(200,200,.036),paper)
ground.is_shadow_catcher=True
world=bpy.data.worlds.new('World')
scene.world=world
world.use_nodes=True
world.node_tree.nodes.get('Background').inputs['Color'].default_value=rgb('f8f6f2')
world.node_tree.nodes.get('Background').inputs['Strength'].default_value=.26

area('Softbox',(-4.87,-5.5,9.58),(0,-.25,1.6),5.57,924,'fff7ea',.68)
area('Strip',(4.4,3.5,7.55),(.5,-.5,1.6),4.5,247,'fff5df',.43)
area('Bounce',(2.5,-6.8,4.4),(0,-.6,1.4),4.5,72,'dfedff',.68)
area('Highlight',(-3.1,-4.2,4.45),(0,-2.8,1.4),.64,47,'ffffff',2.51)
camdata=bpy.data.cameras.new('Photograph')
cam=bpy.data.objects.new('Camera',camdata)
ctx.collection.objects.link(cam)
scene.camera=cam
camdata.lens=74
target=Vector((-.31,-1.02,1.965))
az=radians(29.6)
elev=radians(19.8)
distance=19.87
cam.location=target+Vector((cos(elev)*sin(az),-cos(elev)*cos(az),sin(elev)))*distance
cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
ctx.view_layer.update()

def project(p):
    s=world_to_camera_view(scene,cam,Vector(p))
    return [round(s.x,6),round(1-s.y,6)]
with open(output+'.json','w') as f:
    json.dump(dict(screen=[project((sx*screen_w/2,screen_y,screen_z+sz*screen_h/2))
                           for sx,sz in ((-1,1),(1,1),(1,-1),(-1,-1))],
                   stick=project(pad_point(jx,jy,1.568)),lamp=project((1.605,-1.726,.675)),
                   buttons=[project(pad_point(.557,-.146,.724)),project(pad_point(1.255,.141,.724))]),f,indent=2)
if 'lever' in args:
    # The stick pivots at its socket. Each frame has its own reflections,
    # occlusion and contact shadow, all from the original camera.
    scene.render.use_border=True
    scene.render.use_crop_to_border=True
    scene.render.border_min_x=.1
    scene.render.border_max_x=.31
    scene.render.border_min_y=.25
    scene.render.border_max_y=.5
    scene.render.use_persistent_data=True
    pivot=Matrix.Translation(pad_point(jx,jy,.685))
    axis=pad_rot @ Vector((0,1,0))
    lever=[bpy.data.objects[name] for name in ('Stick','Ferrule','Vermilion ball')]
    original=[o.matrix_world.copy() for o in lever]
    for frame in range(17):
        tilt=Matrix.Rotation(radians((frame-8)*2.65),4,axis)
        for obj,matrix in zip(lever,original):
            obj.matrix_world=pivot @ tilt @ pivot.inverted() @ matrix
        scene.render.filepath=output+'-%02d.png'%frame
        bpy.ops.render.render(write_still=True)
else:
    bpy.ops.render.render(write_still=True)
