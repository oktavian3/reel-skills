"""Pro 3D showcase: a four-stroke engine cutaway, built and rendered with Blender (run: blender -b -P engine.py -- OUT_DIR [FIRST LAST]).
Everything is procedural (no downloaded assets). The camera, crank angle, valves and combustion glow are pure functions of the frame number."""
import bpy, bmesh, math, sys, os, json
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = argv[0] if argv else 'out'
FPS, DUR = 30, 10.0
NF = int(FPS * DUR)
F0, F1 = (int(argv[1]), int(argv[2])) if len(argv) >= 3 else (0, NF - 1)
R, L = 0.8, 2.6                     # crank radius, rod length
RPS = [(0, 0.35), (3.5, 0.5), (6.0, 1.3), (8.5, 2.4), (10.0, 2.6)]   # revolutions per second keys

def rps(t):
    for (a, x), (b, y) in zip(RPS, RPS[1:]):
        if t <= b:
            u = max(0, (t - a) / (b - a)); u = u * u * (3 - 2 * u); return x + (y - x) * u
    return RPS[-1][1]
THETA = [0.0]
for i in range(1, NF + 1): THETA.append(THETA[-1] + 2 * math.pi * rps(i / FPS) / FPS)   # crank angle, radians, 0 = top dead centre
def theta(f): return THETA[min(f, NF)]

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.resolution_x, sc.render.resolution_y, sc.render.fps = 720, 1280, FPS
for eng in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT', 'CYCLES'):
    try: sc.render.engine = eng; break
    except TypeError: continue
if sc.render.engine == 'CYCLES':
    sc.cycles.samples = 40; sc.cycles.use_denoising = True
else:
    try: sc.eevee.taa_render_samples = 48
    except Exception: pass
sc.render.image_settings.file_format = 'PNG'
try: sc.view_settings.view_transform = 'AgX'
except Exception: pass

def mat(name, col, metal=0.0, rough=0.5, em=None, ems=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = rough
    if em is not None:
        b.inputs['Emission Color'].default_value = (*em, 1); b.inputs['Emission Strength'].default_value = ems
    return m
STEEL = mat('steel', (0.62, 0.64, 0.68), 1.0, 0.28); DARK = mat('dark', (0.05, 0.055, 0.07), 0.9, 0.4); CAST = mat('cast', (0.12, 0.13, 0.16), 0.9, 0.45)
BRASS = mat('brass', (0.85, 0.55, 0.2), 1.0, 0.25); RED = mat('red', (0.7, 0.05, 0.04), 0.3, 0.35); WHITE = mat('ceramic', (0.9, 0.9, 0.88), 0.0, 0.3)
GAS = mat('gas', (0.2, 0.6, 1.0), 0.0, 0.3, (0.2, 0.6, 1.0), 2.0); SPARK = mat('spark', (1, 1, 1), 0, 0.2, (1.0, 0.9, 0.6), 0.0)
ORANGE = mat('orange', (1.0, 0.45, 0.05), 0.0, 0.4, (1.0, 0.4, 0.05), 1.5)

def link(o, m=None):
    bpy.context.collection.objects.link(o)
    if m: o.data.materials.append(m)
    return o
def prim(op, m, **kw):
    getattr(bpy.ops.mesh, op)(**kw); o = bpy.context.active_object; o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth = True
    return o
def cyl(m, r, h, loc=(0, 0, 0), axis='Z', verts=48):
    o = prim('primitive_cylinder_add', m, radius=r, depth=h, vertices=verts, location=loc)
    if axis == 'Y': o.rotation_euler = (math.pi / 2, 0, 0)
    elif axis == 'X': o.rotation_euler = (0, math.pi / 2, 0)
    return o
def box(m, size, loc):
    o = prim('primitive_cube_add', m, size=1, location=loc); o.scale = size; return o
def bevel(o, w=0.02):
    md = o.modifiers.new('bv', 'BEVEL'); md.width = w; md.segments = 2

def half_tube(ro, ri, z0, z1, n=64):
    vs, fs = [], []
    for k in range(n + 1):
        a = math.pi * k / n
        for r in (ro, ri):
            for z in (z0, z1): vs.append((r * math.cos(a), r * math.sin(a), z))
    idx = lambda k, ring, zi: k * 4 + ring * 2 + zi
    for k in range(n):
        fs.append((idx(k, 0, 0), idx(k + 1, 0, 0), idx(k + 1, 0, 1), idx(k, 0, 1)))       # outer
        fs.append((idx(k, 1, 0), idx(k, 1, 1), idx(k + 1, 1, 1), idx(k + 1, 1, 0)))       # inner
        fs.append((idx(k, 0, 1), idx(k + 1, 0, 1), idx(k + 1, 1, 1), idx(k, 1, 1)))       # top
        fs.append((idx(k, 0, 0), idx(k, 1, 0), idx(k + 1, 1, 0), idx(k + 1, 0, 0)))       # bottom
    for k in (0, n):
        fs.append((idx(k, 0, 0), idx(k, 0, 1), idx(k, 1, 1), idx(k, 1, 0)))
    me = bpy.data.meshes.new('ht'); me.from_pydata(vs, [], fs); me.update()
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new('ht', me); link(o, CAST); return o

# ------------------------------------------------------------------ the set
HEAD_Z = 4.45
back = box(DARK, (6.4, 0.5, 10.0), (0, 1.9, 1.7)); bevel(back, 0.05)
for x in (-2.3, 0, 2.3): box(CAST, (0.35, 0.5, 9.4), (x, 1.5, 1.7))
half_tube(1.42, 1.0, 0.9, HEAD_Z)
head = box(CAST, (3.4, 1.4, 0.9), (0, 0.7, HEAD_Z + 0.45)); bevel(head, 0.08)
for x in (-1.5, 1.5): box(STEEL, (0.28, 0.28, 0.2), (x, 0.0, HEAD_Z + 0.95))          # head bolts
plug = cyl(WHITE, 0.17, 0.9, (0, 0.2, HEAD_Z + 1.25)); cyl(STEEL, 0.23, 0.35, (0, 0.2, HEAD_Z + 0.95)); cyl(RED, 0.09, 0.4, (0, 0.2, HEAD_Z + 1.9))
spark = prim('primitive_uv_sphere_add', SPARK, radius=0.16, location=(0, 0.3, HEAD_Z - 0.1))
valves = []
for x, name in ((-0.52, 'in'), (0.52, 'ex')):
    stem = cyl(STEEL, 0.05, 1.5, (x, 0.35, HEAD_Z + 0.5)); disc = cyl(STEEL if name == 'in' else BRASS, 0.3, 0.07, (x, 0.35, HEAD_Z - 0.15)); spring = cyl(BRASS, 0.12, 0.55, (x, 0.35, HEAD_Z + 1.35))
    valves.append((name, stem, disc, spring))
# the crank side
crank_axis = cyl(STEEL, 0.32, 3.2, (0, 0.2, 0), 'Y')
web = cyl(STEEL, 1.25, 0.22, (0, -0.35, 0), 'Y'); bevel(web, 0.03)
pin = cyl(BRASS, 0.24, 0.9, (0, -0.1, R), 'Y')
cw = box(STEEL, (0.9, 0.22, 0.9), (0, -0.35, -1.0))
fly = cyl(CAST, 2.0, 0.4, (0, 1.2, 0), 'Y'); bevel(fly, 0.03)
rim = prim('primitive_torus_add', STEEL, major_radius=2.0, minor_radius=0.12, location=(0, 1.0, 0)); rim.rotation_euler = (math.pi / 2, 0, 0)
marker = cyl(ORANGE, 0.16, 0.12, (0, 1.0, 1.55), 'Y')
spokes = [box(STEEL, (0.18, 0.12, 1.7), (0, 1.0, 0)) for _ in range(3)]
rod = box(STEEL, (0.26, 0.16, L), (0, -0.1, 1.3)); piston = cyl(STEEL, 0.97, 1.05, (0, 0, 2.5)); bevel(piston, 0.03)
rings = [prim('primitive_torus_add', DARK, major_radius=0.97, minor_radius=0.045, location=(0, 0, 2.7)) for _ in range(2)]
wrist = cyl(BRASS, 0.17, 1.0, (0, 0, 2.4), 'Y')
def gas_material():
    m = bpy.data.materials.new('gas'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); N = nt.nodes.new
    tc = N('ShaderNodeTexCoord'); sep = N('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Generated'], sep.inputs[0])
    mix = N('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.name = 'mix'; nt.links.new(sep.outputs['Z'], mix.inputs[0])
    sub = N('ShaderNodeVectorMath'); sub.operation = 'SUBTRACT'; sub.inputs[1].default_value = (0.5, 0.5, 0.0)
    flat = N('ShaderNodeVectorMath'); flat.operation = 'MULTIPLY'; flat.inputs[1].default_value = (1.0, 1.0, 0.0); nt.links.new(tc.outputs['Generated'], flat.inputs[0]); nt.links.new(flat.outputs[0], sub.inputs[0])
    ln = N('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; nt.links.new(sub.outputs[0], ln.inputs[0])
    fall = N('ShaderNodeMath'); fall.operation = 'MULTIPLY_ADD'; fall.use_clamp = True; nt.links.new(ln.outputs['Value'], fall.inputs[0]); fall.inputs[1].default_value = -1.2; fall.inputs[2].default_value = 1.0
    st = N('ShaderNodeMath'); st.operation = 'MULTIPLY'; st.name = 'str'; nt.links.new(fall.outputs[0], st.inputs[0]); st.inputs[1].default_value = 1.0
    em = N('ShaderNodeEmission'); nt.links.new(mix.outputs[2], em.inputs['Color']); nt.links.new(st.outputs[0], em.inputs['Strength'])
    out = N('ShaderNodeOutputMaterial'); nt.links.new(em.outputs[0], out.inputs['Surface']); return m
gas = prim('primitive_cylinder_add', gas_material(), radius=0.985, depth=1.0, vertices=48, location=(0, 0, 3.5))
floor = box(DARK, (30, 30, 0.2), (0, 0, -3.4)); floor.data.materials[0] = mat('floor', (0.02, 0.022, 0.03), 0.9, 0.22)

# ------------------------------------------------------------------ lights, camera, world
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.012, 0.014, 0.022, 1); bg.inputs[1].default_value = 1.0
def area(loc, energy, col, size, target=Vector((0, 0, 2))):
    d = bpy.data.lights.new('a', 'AREA'); d.energy = energy; d.color = col; d.size = size; o = bpy.data.objects.new('a', d); o.location = loc; link(o)
    c = o.constraints.new('TRACK_TO'); tg = bpy.data.objects.new('t', None); tg.location = target; link(tg); c.target = tg; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
area((-5, -8, 7), 1400, (1.0, 0.92, 0.82), 6); area((7, -5, 3), 900, (0.45, 0.65, 1.0), 5); area((0, 6, 9), 700, (1.0, 0.8, 0.6), 6); area((-6, -3, -1), 300, (0.9, 0.5, 0.3), 4)
camd = bpy.data.cameras.new('c'); camd.lens = 50; cam = bpy.data.objects.new('c', camd); link(cam); sc.camera = cam
tgt = bpy.data.objects.new('ct', None); link(tgt); tc = cam.constraints.new('TRACK_TO'); tc.target = tgt; tc.track_axis = 'TRACK_NEGATIVE_Z'; tc.up_axis = 'UP_Y'
def lerp(a, b, u): return a + (b - a) * u
def ease(u): u = max(0.0, min(1.0, u)); return u * u * (3 - 2 * u)
SHOTS = [  # t0, cam position, look-at, lens
    (0.0, (-3.2, -15.0, 3.4), (0, 0, 2.5), 34), (3.4, (-1.4, -9.2, 5.6), (0, 0, 3.9), 50), (6.2, (5.5, -12.5, 2.4), (0, 0, 2.4), 42), (10.0, (8.5, -13.0, 4.0), (0, 0, 2.5), 38)]
def shot(t):
    for (a, p, l, f), (b, p2, l2, f2) in zip(SHOTS, SHOTS[1:]):
        if t <= b:
            u = ease((t - a) / (b - a)) if b - a > 0 else 0
            return [lerp(p[i], p2[i], u) for i in range(3)], [lerp(l[i], l2[i], u) for i in range(3)], lerp(f, f2, u)
    return SHOTS[-1][1], SHOTS[-1][2], SHOTS[-1][3]

def stroke_phase(th):            # 0..720 degrees of a 4-stroke cycle, intake begins at TDC
    d = math.degrees(th) % 720; return d
def set_frame(f):
    t = f / FPS; th = theta(f); s, c = math.sin(th), math.cos(th)
    zp = R * c + math.sqrt(L * L - (R * s) ** 2)
    pin.location = (R * s, -0.1, R * c); web.rotation_euler = (math.pi / 2, 0, 0); web.rotation_mode = 'XYZ'
    for o in (web, cw, pin): o.rotation_mode = 'XYZ'
    web.rotation_euler = (math.pi / 2, th * 0, 0)
    cw.location = (-1.0 * s, -0.35, -1.0 * c); cw.rotation_euler = (0, th, 0)
    for o in (web, fly, rim): pass
    fly.rotation_euler = (math.pi / 2, 0, 0); rim.rotation_euler = (math.pi / 2, 0, 0)
    for i, sp in enumerate(spokes): sp.rotation_euler = (0, th + i * math.pi / 3, 0)
    marker.location = (1.55 * s, 1.0, 1.55 * c)
    dx, dz = -R * s, zp - R * c; phi = math.atan2(dx, dz); rod.location = ((R * s + 0) + dx / 2, -0.1, R * c + dz / 2); rod.rotation_euler = (0, phi, 0)
    piston.location = (0, 0, zp + 0.1); wrist.location = (0, 0, zp); rings[0].location = (0, 0, zp + 0.38); rings[1].location = (0, 0, zp + 0.52)
    d = stroke_phase(th)
    def bump(a, b, lift):
        if a <= d <= b: return lift * math.sin(math.pi * (d - a) / (b - a)) ** 2
        return 0.0
    lifts = {'in': bump(10, 190, 0.32), 'ex': bump(530, 710, 0.32)}
    for name, stem, disc, spring in valves:
        l = lifts[name]; stem.location.z = HEAD_Z + 0.5 - l; disc.location.z = HEAD_Z - 0.15 - l; spring.scale.z = 1 - l * 0.35
    top = zp + 0.65; h = max(0.05, HEAD_Z - 0.25 - top); gas.scale = (1, 1, h); gas.location = (0, 0, top + h / 2)
    gn = gas.data.materials[0].node_tree.nodes
    if d < 180: bot, topc, st = (0.03, 0.22, 0.9), (0.15, 0.55, 1.0), 1.0
    elif d < 360: u = (d - 180) / 180; bot, topc, st = (lerp(0.03, 0.3, u ** 2), lerp(0.22, 0.3, u), lerp(0.9, 0.5, u)), (lerp(0.15, 0.9, u ** 2), lerp(0.55, 0.6, u), lerp(1.0, 0.3, u ** 2)), lerp(1.0, 1.8, u)
    elif d < 540: u = (d - 360) / 180; bot, topc, st = (1.0, lerp(0.22, 0.04, u), 0.01), (1.0, lerp(0.7, 0.18, u), lerp(0.25, 0.02, u)), lerp(6.0, 1.2, u ** 0.5)
    else: bot, topc, st = (0.22, 0.2, 0.19), (0.34, 0.31, 0.3), 0.5
    gn['mix'].inputs[6].default_value = (*bot, 1); gn['mix'].inputs[7].default_value = (*topc, 1); gn['str'].inputs[1].default_value = st
    sb = SPARK.node_tree.nodes['Principled BSDF']; sp_on = abs(d - 358) < 14 or abs(d - 362) < 10 and False
    sb.inputs['Emission Strength'].default_value = 60.0 if abs(d - 360) < 12 else 0.0; spark.hide_render = not (abs(d - 360) < 12)
    p, l, lens = shot(t); sh = 0.03 * (1 if 5.9 < t < 6.5 else 0)
    cam.location = (p[0] + sh * math.sin(t * 90), p[1], p[2] + sh * math.cos(t * 77)); tgt.location = l; camd.lens = lens

os.makedirs(OUT, exist_ok=True)
for f in range(F0, F1 + 1):
    set_frame(f); sc.render.filepath = os.path.join(OUT, 'f%04d.png' % f); bpy.ops.render.render(write_still=True)
json.dump({'rps': RPS, 'fps': FPS, 'dur': DUR, 'theta_deg': [math.degrees(x) for x in THETA]}, open(os.path.join(OUT, 'meta.json'), 'w'))
print('DONE', F0, F1, sc.render.engine)
