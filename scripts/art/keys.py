"""Daytona keyring and motel fob, photographed in the shared studio.

blender -b --factory-startup -P scripts/art/keys.py -- /tmp/keys 1100 112 grain
"""
import bpy
import os
import sys
from math import sin, cos, pi, radians, atan2
from mathutils import Vector, Matrix

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from studio import (
    area, black, box, ctx, cyl, finish, label, light, line, mat, objmesh, output,
    paper, rgb, scene, top, width
)

scene.render.resolution_y=int(int(width)*1.1)
scene.cycles.max_bounces=8
scene.cycles.glossy_bounces=4
brass=mat('Brass','e6bc71',.26,.93,.2)
barrel=mat('Dark brass','b08446',.3,.95,.4)
groove=mat('Inlay','695031',.32,.97,.3)
nickel=mat('Nickel','dededa',.175,.99,.06)
ring=mat('Spring steel','e6e5e2',.123,1)
red=mat('Cherry','e63706',.23,.0,.15,coat=.5)
rim=mat('Mold line','bd2a09',.18,.0,coat=.4)
vermilion=mat('Bakelite','fe4815',.245,.0,.17,coat=.4)
white=mat('Silkscreen','fff8ea',.27,.0,.25,coat=.1)

def piece(name,points,z,d,m,hole=0,bevel=.02):
    n=len(points)
    vs=[(x,y,z+h*d) for h in (0,1) for x,y in points]
    fs=[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    fs+=[tuple(range(n))[::-1],tuple(range(n,2*n))]
    o=objmesh(name,vs,fs,m)
    if hole:
        tool=cyl('Drill',(0,0,z+.5*d),hole,1,black,0)
        op=o.modifiers.new('Eyelet','BOOLEAN')
        op.operation='DIFFERENCE'
        op.object=tool
        ctx.view_layer.objects.active=o
        bpy.ops.object.modifier_apply(modifier=op.name)
        bpy.data.objects.remove(tool,do_unlink=True)
    return finish(o,bevel,4)

def move_group(before,x,y,z,rot,tip):
    transform=Matrix.Translation((x,y,z))@Matrix.Rotation(radians(rot),4,'Z')@Matrix.Rotation(radians(tip),4,'X')
    ctx.view_layer.update()
    for ob in set(bpy.data.objects)-before:
        ob.matrix_world=transform@ob.matrix_world

def loop(name,points,w,m):
    return line(name,points+[points[0]],w,m,False)

def soften(outline,r=.12):
    points=[]
    for i,p in enumerate(outline):
        a,b,c=(Vector(outline[j%len(outline)]) for j in (i-1,i,i+1))
        s=b+(a-b).normalized()*r
        e=b+(c-b).normalized()*r
        for j in range(14):
            t=j/13
            points.append(tuple((1-t)**2*s+2*t*(1-t)*b+t**2*e))
    return points

def circ(x,y,z,r):
    return [(x+r*cos(t*pi/80),y+r*sin(t*pi/80),z) for t in range(160)]

# A generic key, complete with guide cuts, pressed lines and a raised bow.
old=set(bpy.data.objects)
head=[(.29,.224),(-.29,.224),(-.55,.005),(-.55,-.62),(-.298,-.911),(.298,-.911),(.55,-.62),(.55,.005)]
piece('Bow',soften(head,.09),.025,.138,brass,.128,.026)
loop('Rolled edge',[(x*.881,(y+.35)*.895-.35,.168) for x,y in soften(head,.095)],.019,brass)
loop('Ring stop',circ(0,0,.162,.145),.014,barrel)
loop('Mint mark',circ(0,-.441,.163,.215),.021,brass)
loop('Stamp',circ(0,-.441,.164,.182),.008,groove)
label('JS',(0,-.445,.166),.225,barrel,'CENTER',rot=top,shear=.17,spacing=.93).data.extrude=.012
blade=[(-.175,-.85),(-.175,-2.947),(-.07,-3.077),(.066,-3.077),(.149,-2.957),
       (.212,-2.756),(.127,-2.63),(.127,-2.543),(.216,-2.412),(.216,-2.366),
       (.068,-2.203),(.068,-2.134),(.127,-2.06),(.127,-1.995),(.202,-1.909),
       (.202,-1.875),(.09,-1.738),(.09,-1.655),(.217,-1.528),(.217,-1.47),
       (.157,-1.388),(.213,-1.296),(.213,-1.096),(.281,-1.096),(.281,-.909)]
piece('Blade',blade,.041,.095,brass,bevel=.01)
piece('Keyway',[(-.073,-.875),(-.073,-3.035),(-.028,-3.055),(.001,-2.98),(.001,-.875)],.135,.002,barrel,bevel=0)
box('Rib',(-.124,-1.911,.143),(.087,2.045,.053),brass,.013)
box('Ridge',(-.023,-1.976,.143),(.035,2.107,.026),brass,.012)
box('Ward',(.036,-1.891,.137),(.017,1.963,.013),groove,.005)
for dx in (-1,1):
    for i in range(5):
        box('Grooves',(dx*.328,-.543+i*.06,.164),(.10,.024,.018),barrel,.007)
move_group(old,-.427,.975,.211,-39.5,4.71)

# Motel-style diamond tag. The number is Daytona Beach's area code.
old=set(bpy.data.objects)
tag=[(0,.427),(-1.062,-1.396),(0,-3.29),(1.062,-1.396)]
def shape(q):
    return [(x*q,(y+1.41)*q-1.41) for x,y in soften(tag,.332)]
piece('Back',shape(1.001),.001,.093,rim,.106,.04)
piece('Tag',shape(1),.082,.152,vermilion,.106,.044)
piece('Lip',shape(.988),.211,.045,red,.106,.017)
piece('Front face',shape(.95),.246,.019,vermilion,.106,.006)
loop('White keyline',[(x,y,.268) for x,y in shape(.903)],.014,white)
loop('Relief',[(x,y,.252) for x,y in shape(.973)],.013,red)
loop('Rivet',circ(0,0,.273,.118),.026,nickel)
loop('Collar',circ(0,0,.278,.097),.008,nickel)
def imprint(txt,y,size,spacing=1):
    return label(txt,(0,y,.268),size,white,'CENTER',rot=top,spacing=spacing)
imprint('DAYTONA',-.863,.186,1.055)
imprint('BEACH',-1.056,.148,1.23)
imprint('386',-1.532,.786,.963)
imprint('FLORIDA',-2.018,.154,1.19)
for i in range(3):
    coords=[(-.18+j*.012,-2.238-i*.05+.022*sin(j*pi/7.5),.268) for j in range(31)]
    line('Surf',coords,.012,white,False)
for i in range(3):
    box('Brand stripes',(-.09+i*.09,-.488,.268),(.066,.163,.009),white,.003,(0,0,-.226))
for dy in (-1.2,-1.861):
    box('Screen print',(0,dy,.268),(1.062,.022,.008),white,.003)
move_group(old,.456,1.017,.21,24.5,3.86)

# Spring coil split ring. Vary height so that the ring enters both eyelets.
def spring(t):
    y=sin(t)
    return .048+.53*max(0,min(1,(y+.872)*4.34))+.06*(y+1)
coords=[]
for i in range(425):
    u=i/424
    a=1.75+u*pi*3.87
    radius=.646+.014*u
    coords.append((cos(a)*radius,1.472+sin(a)*radius,spring(a)+.167*u))
line('Split ring',coords,.045,ring,False)

# Only shadows on the surface. Flags add dark contours in the metal.
floor=box('Shadow floor',(0,0,-.022),(120,120,.044),paper)
floor.is_shadow_catcher=True
world=bpy.data.worlds.new('Studio')
scene.world=world
world.use_nodes=True
bg=world.node_tree.nodes.get('Background')
bg.inputs['Color'].default_value=rgb('fffefb')
bg.inputs['Strength'].default_value=.235
for x,y,z,w,h in [(-2,3.18,2,2.85,3),(3,-3.28,3,1,3),(.7,-1,4,.89,4)]:
    flag=box('Flag',(x,y,z),(w,h,.1),black)
    flag.visible_camera=False
    flag.visible_shadow=False
area('Window',(-3.38,4.853,6.77),(0,0,.15),3.52,648,'fff6eb',.88)
area('Fill',(1.53,-4.16,3.65),(1,0,.3),2.84,109,'ddefff',.85)
area('Strip',(4.85,2.17,3.21),(0,0,.3),2.476,129,'fffdf8',.19)
area('Sparkle',(-1.78,1.5,5.1),(0,0,.1),1.3,49,'fffdfb',.3)
camdata=bpy.data.cameras.new('Photograph')
cam=bpy.data.objects.new('Camera',camdata)
ctx.collection.objects.link(cam)
scene.camera=cam
camdata.type='ORTHO'
camdata.ortho_scale=5.68
target=Vector((-.246,-.055,.11))
cam.location=target+Vector((0,-1.1,12))
cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
ctx.view_layer.update()
bpy.ops.render.render(write_still=True)
