"""Blockout ("clay") 3D scene built fully in code with Blender's Python module (pip install bpy).

Shot: Ram stands on a sea cliff at dawn, draws his bow and releases an arrow, camera pushes in.
Output: grey untextured frames. They carry ONLY layout, camera and motion; the AI render-to-real
step (kaggle/video_job.py) paints the realistic look on top.

Run:  python lab/anim3d/scene_ram_archer.py <out_dir> [--frames 97] [--w 576] [--h 1024] [--samples 12] [--still N]
"""
import argparse
import math
import sys

import bpy
from mathutils import Vector

ap = argparse.ArgumentParser()
ap.add_argument("out")
ap.add_argument("--frames", type=int, default=97)  # must be 8k+1 for LTX
ap.add_argument("--w", type=int, default=576)
ap.add_argument("--h", type=int, default=1024)
ap.add_argument("--samples", type=int, default=12)
ap.add_argument("--still", type=int, default=-1, help="render only this frame")
args = ap.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:])
N = args.frames

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.frame_start, scene.frame_end = 0, N - 1
scene.render.fps = 24


def mat(name, grey, emit=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (grey, grey, grey, 1)
    b.inputs["Roughness"].default_value = 0.9
    if emit:
        b.inputs["Emission Color"].default_value = (1, 1, 1, 1)
        b.inputs["Emission Strength"].default_value = emit
    return m


M_BODY, M_GROUND, M_ROCK, M_SEA, M_PROP, M_SUN = (
    mat("body", 0.62), mat("ground", 0.30), mat("rock", 0.22), mat("sea", 0.12), mat("prop", 0.45), mat("sun", 1.0, 30))


def finish(o, m, bevel=0.0, smooth=False):
    o.data.materials.append(m)
    if bevel:
        mod = o.modifiers.new("bevel", "BEVEL")
        mod.width, mod.segments = bevel, 2
    if smooth:
        for p in o.data.polygons:
            p.use_smooth = True
    return o


def box(name, loc, size, m, rot=(0, 0, 0), bevel=0.03):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.object
    o.name, o.scale = name, (size[0] / 2, size[1] / 2, size[2] / 2)
    return finish(o, m, bevel)


def ball(name, loc, r, m, scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(location=loc, radius=r, segments=24, ring_count=12)
    o = bpy.context.object
    o.name, o.scale = name, scale
    return finish(o, m, smooth=True)


def seg(name, r, m, r2=None):
    """A limb: unit-length cone/cylinder along +Z from its origin; place() stretches it between two points."""
    bpy.ops.mesh.primitive_cone_add(vertices=16, radius1=r, radius2=r2 or r, depth=1, location=(0, 0, 0.5))
    o = bpy.context.object
    o.name = name
    bpy.context.scene.cursor.location = (0, 0, 0)
    bpy.ops.object.origin_set(type="ORIGIN_CURSOR")
    o.rotation_mode = "QUATERNION"
    return finish(o, m, smooth=True)


def place(o, a, b, f=None):
    a, b = Vector(a), Vector(b)
    d = b - a
    o.location = a
    o.rotation_quaternion = d.to_track_quat("Z", "Y")
    o.scale = (1, 1, max(d.length, 1e-4))
    if f is not None:
        for p in ("location", "rotation_quaternion", "scale"):
            o.keyframe_insert(p, frame=f)


def key_loc(o, loc, f):
    o.location = loc
    o.keyframe_insert("location", frame=f)


def ease(t):
    t = max(0.0, min(1.0, t))
    return t * t * (3 - 2 * t)


def elbow(sh, hand, l1, l2, pole):
    """Analytic two-bone IK: where the elbow sits between shoulder and hand, bent toward `pole`."""
    sh, hand, pole = Vector(sh), Vector(hand), Vector(pole)
    d = hand - sh
    dist = min(d.length, l1 + l2 - 1e-3)
    a = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist)
    h = math.sqrt(max(l1 * l1 - a * a, 0))
    dn = d.normalized()
    side = (pole - dn * pole.dot(dn)).normalized()
    return sh + dn * a + side * h


# ---------------------------------------------------------------- set: cliff, sea, rocks, sun
box("cliff", (0, -9.6, -5), (60, 22, 10), M_GROUND, bevel=0.3)         # top surface z=0, edge at y=+1.4
box("sea", (0, 400, -4), (2000, 800, 0.2), M_SEA, bevel=0)
for i, (x, y, s, rz) in enumerate([(-2.6, 0.6, 1.3, 0.4), (2.9, 0.8, 0.9, 1.1), (-4.5, -1.5, 1.8, 0.2), (4.2, -0.6, 0.6, 0.7),
                                   (-1.2, 1.0, 0.45, 0.9), (1.4, 1.1, 0.35, 0.3)]):
    box(f"rock{i}", (x, y, s * 0.3), (s, s * 0.8, s * 0.75), M_ROCK, rot=(0.2 * i, 0.15, rz), bevel=0.08)
for i, (x, y, w, h) in enumerate([(-70, 300, 60, 30), (-30, 340, 40, 18), (95, 320, 80, 40)]):   # far islands
    box(f"isle{i}", (x, y, -9 + h / 2), (w, 30, h), M_ROCK, rot=(0, 0, 0.2 * i), bevel=2)
ball("sun_disc", (45, 600, 28), 22, M_SUN)

# ---------------------------------------------------------------- Ram: a mannequin made of simple parts
# He faces +X (aiming along the cliff), left side toward the camera, the sea behind him.
HIP, CHEST, NECK = Vector((0, 0, 1.00)), Vector((0.02, 0, 1.38)), Vector((0.03, 0, 1.56))
torso = seg("torso", 0.15, M_BODY, 0.20); place(torso, HIP - Vector((0, 0, 0.06)), NECK - Vector((0, 0, 0.04)))
torso.scale.y = 1.15                                                    # broad male chest and shoulders (Y = shoulder line)
for sy in (-0.2, 0.2):
    ball(f"shoulder{sy}", (0.02, sy, 1.50), 0.075, M_BODY)
ball("pelvis", HIP, 0.17, M_BODY, (0.9, 1.0, 0.8))
neck = seg("neck", 0.055, M_BODY); place(neck, NECK - Vector((0, 0, 0.05)), NECK + Vector((0.01, 0, 0.09)))
ball("head", (0.05, 0, 1.73), 0.115, M_BODY, (0.92, 0.85, 1.08))
ball("topknot", (0.0, 0, 1.87), 0.06, M_BODY)                           # jata (hair knot)
box("nose", (0.165, 0, 1.72), (0.04, 0.03, 0.05), M_BODY, bevel=0.01)   # tells the AI which way he looks
# dhoti: a cloth cone from waist to below the knees
dh = seg("dhoti", 0.19, M_PROP, 0.33); place(dh, HIP + Vector((0, 0, 0.03)), (0, 0, 0.42)); dh.scale.y = 0.75
# legs: wide archer's stance along the aiming line
for sx, nm in ((0.34, "front"), (-0.30, "back")):
    hipj = HIP + Vector((sx * 0.25, 0, -0.05))
    foot = Vector((sx, 0.02 if sx > 0 else -0.04, 0.06))
    knee = elbow(hipj, foot, 0.50, 0.50, (1, 0, 0))
    place(seg(f"thigh_{nm}", 0.085, M_BODY, 0.065), hipj, knee)
    place(seg(f"shin_{nm}", 0.062, M_BODY, 0.045), knee, foot)
    box(f"foot_{nm}", foot + Vector((0.07, 0, -0.03)), (0.25, 0.09, 0.07), M_BODY, bevel=0.02)
# quiver across the back with arrow ends
q = seg("quiver", 0.055, M_PROP); place(q, (-0.16, 0.10, 1.05), (-0.20, -0.06, 1.62))
for k in range(4):
    place(seg(f"q_arrow{k}", 0.008, M_PROP), (-0.20 + 0.015 * k, -0.06 + 0.012 * k, 1.60), (-0.215 + 0.02 * k, -0.085 + 0.015 * k, 1.78))

# arms + bow
SH_L, SH_R = Vector((0.06, -0.22, 1.50)), Vector((-0.02, 0.22, 1.50))    # left = camera side = bow arm
UP, FORE = 0.30, 0.28
upL, foL = seg("upper_L", 0.055, M_BODY, 0.045), seg("fore_L", 0.045, M_BODY, 0.035)
upR, foR = seg("upper_R", 0.055, M_BODY, 0.045), seg("fore_R", 0.045, M_BODY, 0.035)
handL, handR = ball("hand_L", (0, 0, 0), 0.045, M_BODY), ball("hand_R", (0, 0, 0), 0.045, M_BODY)
BOW_SEGS = 10
bow = [seg(f"bow{k}", 0.016, M_PROP) for k in range(BOW_SEGS)]
strT, strB = seg("string_top", 0.004, M_PROP), seg("string_bot", 0.004, M_PROP)
arrow = seg("arrow", 0.008, M_PROP)
tip = seg("arrow_tip", 0.02, M_PROP, 0.001)

T_DRAW0, T_DRAW1, T_REL = 8, int(N * 0.62), int(N * 0.76)


def pose(f):
    draw = ease((f - T_DRAW0) / (T_DRAW1 - T_DRAW0))                    # 0..1 how far the string is pulled
    released = f >= T_REL
    after = (f - T_REL) / 24.0 if released else 0.0
    tremble = 0.004 * math.sin(f * 1.9) * (1 if T_DRAW1 < f < T_REL else 0)
    raise_ = ease(f / 14)                                               # bow comes up in the first half second
    grip = Vector((0.66, -0.10, 1.26 + 0.24 * raise_ + tremble))         # bow hand, arm straight out along +X
    if released:
        grip.z -= 0.03 * ease(after * 3)                                # small recoil drop
    # bow: an arc in the X-Z plane through the grip, limbs bend more as the string is pulled
    bend = 0.10 + 0.10 * (0 if released else draw)
    pts = []
    for k in range(BOW_SEGS + 1):
        u = k / BOW_SEGS * 2 - 1                                        # -1 bottom .. +1 top
        pts.append(grip + Vector((-bend * u * u * 1.0 + 0.02, 0, 0.62 * u)))
    for k in range(BOW_SEGS):
        place(bow[k], pts[k], pts[k + 1], f)
    top, bot = pts[-1], pts[0]
    rest = (top + bot) / 2                                              # where the string sits when not pulled
    anchor = Vector((0.10, 0.04, 1.585))                                # draw hand reaches the cheek
    if released:
        pull = rest + Vector((0.012 * math.sin(after * 60) * math.exp(-after * 6), 0, 0))   # string twang
        hr = anchor + (Vector((-0.10, 0.10, -0.03)) * ease(after * 2.5))                    # hand flies back
    else:
        pull = rest.lerp(anchor, draw)
        hr = pull + Vector((-0.02, 0.01, 0))
    place(strT, top, pull, f)
    place(strB, bot, pull, f)
    # arrow: nocked on the string until release, then it flies along +X
    if released:
        a0 = Vector((anchor.x + after * 55.0, grip.y + 0.02, grip.z + 0.03 - 0.6 * after * after))
    else:
        a0 = pull + Vector((0, 0.005, 0.0))
    a1 = a0 + (Vector((1, 0, 0)) if released else (grip + Vector((0.12, 0.02, 0.03)) - a0).normalized()) * 0.92
    place(arrow, a0, a1, f)
    place(tip, a1, a1 + (a1 - a0).normalized() * 0.07, f)
    # arms (two-bone IK)
    eL = elbow(SH_L, grip, UP, FORE + 0.06, (0, -0.3, -1))
    place(upL, SH_L, eL, f); place(foL, eL, grip, f); key_loc(handL, grip, f)
    eR = elbow(SH_R, hr, UP, FORE, (-0.6, 1, 0.25))
    place(upR, SH_R, eR, f); place(foR, eR, hr, f); key_loc(handR, hr, f)


for f in range(N):
    pose(f)

# ---------------------------------------------------------------- camera: slow push-in with a small arc
cam_data = bpy.data.cameras.new("cam")
cam_data.lens, cam_data.sensor_fit, cam_data.sensor_width = 40, "VERTICAL", 36
cam = bpy.data.objects.new("cam", cam_data)
scene.collection.objects.link(cam)
scene.camera = cam
target = bpy.data.objects.new("cam_target", None)
scene.collection.objects.link(target)
con = cam.constraints.new("TRACK_TO")
con.target, con.track_axis, con.up_axis = target, "TRACK_NEGATIVE_Z", "UP_Y"
for f in range(N):
    t = ease(f / (N - 1))
    key_loc(cam, Vector((0.9, -5.6, 1.75)).lerp(Vector((1.5, -3.5, 1.72)), t), f)
    key_loc(target, Vector((0.15, 0, 1.18)).lerp(Vector((0.28, 0, 1.42)), t), f)

# ---------------------------------------------------------------- light + render
sun = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN"))
sun.data.energy, sun.data.angle = 3.5, math.radians(3)
sun.rotation_euler = (math.radians(74), 0, math.radians(-172))          # low, from behind him (over the sea)
scene.collection.objects.link(sun)
world = bpy.data.worlds.new("w")
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.55, 0.55, 0.55, 1)
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.9
scene.world = world

r = scene.render
r.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = args.samples
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 2
r.resolution_x, r.resolution_y, r.resolution_percentage = args.w, args.h, 100
r.image_settings.file_format = "PNG"
scene.view_settings.view_transform = "Standard"
if args.still >= 0:
    scene.frame_set(args.still)
    r.filepath = f"{args.out}/still_{args.still:04d}.png"
    bpy.ops.render.render(write_still=True)
else:
    r.filepath = f"{args.out}/f_"
    bpy.ops.render.render(animation=True)
