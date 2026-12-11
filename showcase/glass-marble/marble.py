"""How a swirl gets inside a glass marble: six Blender scenes (EEVEE), procedural, no downloaded assets.
   blender -b -P marble.py -- --scene hero --t 1.0 --out frames [--percent 50] [--samples 32]
Scenes: hero, furnace, stream, shear, rollers, pile.  `t` is seconds inside the scene."""
import bpy, math, os, sys
import numpy as np
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import lookdev as L

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
arg = lambda k, d: argv[argv.index(k) + 1] if k in argv else d
SCENE, T = arg("--scene", "hero"), float(arg("--t", 0.0))
PERCENT, SAMPLES = int(arg("--percent", 100)), int(arg("--samples", 48))
OUTDIR, NAME = arg("--out", os.path.join(HERE, "_out")), arg("--name", f"{SCENE}")
os.makedirs(OUTDIR, exist_ok=True)
rng = np.random.default_rng(5)
L.reset()
sc = bpy.context.scene


def ease(u):
    u = min(max(u, 0.0), 1.0)
    return u * u * (3 - 2 * u)


def mat_glass(name="glass", tint=(0.80, 0.96, 0.86), ior=1.5, rough=0.02):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (*tint, 1)
    p.inputs["Roughness"].default_value = rough
    p.inputs["IOR"].default_value = ior
    p.inputs["Transmission Weight"].default_value = 1.0
    return m


def mat_color(name, col, rough=0.18, trans=0.25, emit=None, es=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (*col, 1)
    p.inputs["Roughness"].default_value = rough
    p.inputs["Transmission Weight"].default_value = trans
    p.inputs["Emission Color"].default_value = (*col, 1)
    p.inputs["Emission Strength"].default_value = 0.55
    p.inputs["Coat Weight"].default_value = 0.6
    p.inputs["Coat Roughness"].default_value = 0.03
    if emit:
        p.inputs["Emission Color"].default_value = (*emit, 1)
        p.inputs["Emission Strength"].default_value = es
    return m


def sphere(name, r, mat, loc=(0, 0, 0), seg=96):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=seg, ring_count=seg // 2, location=loc)
    o = bpy.context.active_object
    o.name = name
    bpy.ops.object.shade_smooth()
    o.data.materials.append(mat)
    return o


def vane(name, theta0, twist, mat, zr=0.64, rmax=0.70, w0=0.55, nu=48, nt=14, thick=0.035):
    """one petal of the swirl: a twisted, pinched blade that reaches from the axis to the glass"""
    verts, faces = [], []
    for i in range(nu + 1):
        u = i / nu
        pin = math.sin(math.pi * u) ** 0.55
        z = (u - 0.5) * 2 * zr
        th = theta0 + twist * (u - 0.5)
        w = w0 * pin
        rho = rmax * (pin ** 0.9)
        for j in range(nt + 1):
            t = j / nt * 2 - 1
            phi = th + t * w
            r = rho * (1 - 0.30 * t * t) * (0.55 + 0.45 * (1 - abs(t)))
            verts.append((r * math.cos(phi), r * math.sin(phi), z))
    for i in range(nu):
        for j in range(nt):
            a = i * (nt + 1) + j
            faces.append((a, a + 1, a + nt + 2, a + nt + 1))
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.materials.append(mat)
    o = L.link(bpy.data.objects.new(name, me))
    md = o.modifiers.new("solid", "SOLIDIFY")
    md.thickness = thick
    md.offset = 0
    sub = o.modifiers.new("sub", "SUBSURF")
    sub.levels, sub.render_levels = 1, 2
    for p in me.polygons:
        p.use_smooth = True
    return o


def marble(loc=(0, 0, 1.0), r=1.0, colors=((0.08, 0.22, 0.95), (0.98, 0.82, 0.05), (0.10, 0.72, 0.22)), spin=0.0, tilt=0.35):
    outer = L.link(bpy.data.objects.new("marble_tilt", None))
    outer.location = loc
    outer.rotation_euler = (tilt, 0.0, 0.0)
    parent = L.link(bpy.data.objects.new("marble", None))
    parent.parent = outer
    parent.rotation_euler = (0.0, 0.0, spin)
    g = sphere("shell", r, mat_glass(), seg=128)
    g.parent = outer
    for k, col in enumerate(colors):
        v = vane(f"vane{k}", theta0=k * 2 * math.pi / 3, twist=2.6, mat=mat_color(f"c{k}", col, trans=0.0), zr=0.80 * r, rmax=0.80 * r, w0=0.95, thick=0.06)
        v.parent = parent
    return outer


def floor(color=(0.004, 0.0045, 0.005), size=60, z=0.0):
    m = L.pbr("floor", color, metal=0.0, rough=0.7, rough_var=0.1, bump=0.06)
    m.node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value = 0.08
    o = L.rbox("floor", (size, size, 1), m, loc=(0, 0, z - 1), bevel=0)
    return o


def octagon_light(loc, size, strength, target):
    """an octagonal emitter: shows up as the crisp octagon highlight on glass"""
    bpy.ops.mesh.primitive_circle_add(vertices=8, radius=size, fill_type="NGON", location=loc)
    o = bpy.context.active_object
    m = bpy.data.materials.new("octa")
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    e, out = nt.nodes.new("ShaderNodeEmission"), nt.nodes.new("ShaderNodeOutputMaterial")
    e.inputs["Strength"].default_value = strength
    nt.links.new(e.outputs[0], out.inputs["Surface"])
    o.data.materials.append(m)
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("Z", "Y").to_euler()
    o.visible_camera = False
    return o


def spot_pool(loc, target, energy, spread=40, color=(0.85, 1.0, 0.9)):
    d = bpy.data.lights.new("pool", "SPOT")
    d.energy, d.spot_size, d.spot_blend, d.color = energy, math.radians(spread), 0.6, color
    d.shadow_soft_size = 0.1
    o = L.link(bpy.data.objects.new("pool", d))
    o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    return o


def eevee(samples=48):
    sc.render.engine = "BLENDER_EEVEE"
    e = sc.eevee
    e.taa_render_samples = samples
    e.use_raytracing = True
    try:
        e.ray_tracing_options.resolution_scale = "1"
    except Exception:
        pass
    e.use_shadows = True
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = 720, 1280, PERCENT
    sc.render.image_settings.file_format = "PNG"
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Medium High Contrast"


def world_dark(strength=0.15):
    L.world("studio", strength, 0.0, backdrop=(0.005, 0.006, 0.007))


def use_cycles(exposure=0.0):
    L.render_settings(720, 1280, SAMPLES, PERCENT, look="AgX - Medium High Contrast", exposure=exposure)
    sc.cycles.max_bounces = 10
    sc.cycles.transmission_bounces = 10
    sc.cycles.glossy_bounces = 6
    sc.cycles.caustics_reflective = False
    sc.cycles.caustics_refractive = False


def render(path):
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)
    print("RENDERED", path)


# ================================================================= scenes
def scene_hero(t):
    (use_cycles if arg("--engine", "ee") == "cy" else lambda: eevee(SAMPLES))()
    world_dark(0.12)
    floor()
    spin = 0.9 * t
    r = 1.0
    cx = 0.0
    zoom = 1.0
    m = marble(loc=(0, 0, r), r=r, spin=spin, tilt=0.12 + 0.12 * math.sin(t * 0.8))
    octagon_light((-4.2, -3.4, 3.0), 0.8, 14.0, (0, 0, 1))
    L.area((0.5, -6, 4.5), 5.0, 2600, (1.0, 1.0, 1.0), target=(0, 0, 1))
    L.area((-1.0, 6.0, 3.0), 6.0, 5200, (0.75, 1.0, 0.9), target=(0, 0, 1), size_y=2.0)  # back rim
    L.area((5.5, 1.0, 2.0), 2.0, 2200, (0.8, 1.0, 0.9), target=(0, 0, 1), size_y=6.0)    # side strip
    spot_pool((0.0, -0.4, 7.0), (0, 0, 0), 4200, spread=21)
    cam = L.macro_camera((0, 0, 0.45), azimuth=0, elevation=6, frame_height=4.4, lens=70, fstop=8.0)
    cam.data.dof.use_dof = False
    sc.camera = cam
    return m



# ---------------------------------------------------------------- shared bits for the factory scenes
def emit_mat(name, color, strength):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    e, out = nt.nodes.new("ShaderNodeEmission"), nt.nodes.new("ShaderNodeOutputMaterial")
    e.inputs["Color"].default_value = (*color, 1)
    e.inputs["Strength"].default_value = strength
    nt.links.new(e.outputs[0], out.inputs["Surface"])
    return m


def lathe(name, prof, mat, seg=72, loc=(0, 0, 0)):
    verts, faces = [], []
    for (r, z) in prof:
        for k in range(seg):
            a = 2 * math.pi * k / seg
            verts.append((r * math.cos(a), r * math.sin(a), z))
    for i in range(len(prof) - 1):
        for k in range(seg):
            a, b = i * seg + k, i * seg + (k + 1) % seg
            faces.append((a, b, b + seg, a + seg))
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.materials.append(mat)
    for p in me.polygons:
        p.use_smooth = True
    o = L.link(bpy.data.objects.new(name, me))
    o.location = loc
    return o


def cam_set(target, az, el, fh, lens=50, fstop=0, shift_y=0.0, focus=None):
    c = L.macro_camera(target, azimuth=az, elevation=el, frame_height=fh, lens=lens, fstop=fstop if fstop else 8.0, shift_y=shift_y, focus=focus)
    if not fstop:
        c.data.dof.use_dof = False
    c.data.clip_start, c.data.clip_end = 0.05, 500
    return c


# ================================================================= 2. look through it: the world is upside down
def poster_pixels(w=768, h=1152):
    """a simple, bold landscape poster (sky, sun, hills, a red house, a tree): easy to read when it is flipped"""
    yy, xx = np.mgrid[0:h, 0:w]
    v, u = yy / h, xx / w                                  # v: 0 bottom .. 1 top
    img = np.zeros((h, w, 3), np.float32)
    sky = np.clip((v - 0.40) / 0.6, 0, 1)[..., None]
    img[:] = (1 - sky) * np.array([0.72, 0.90, 1.0]) + sky * np.array([0.10, 0.30, 0.85])
    sun = np.hypot((u - 0.74) * 0.67, v - 0.80) < 0.085
    img[sun] = (1.0, 0.85, 0.12)
    for cx, cy, rx in [(0.28, 0.70, 0.14), (0.55, 0.62, 0.11)]:                       # clouds
        m = ((u - cx) / rx) ** 2 + ((v - cy) / 0.03) ** 2 < 1
        img[m] = (1, 1, 1)
    hill = 0.40 + 0.05 * np.sin(u * 6.5 + 1.0)
    img[v < hill] = (0.15, 0.62, 0.22)
    hill2 = 0.30 + 0.045 * np.sin(u * 5.0 + 3.0)
    img[v < hill2] = (0.08, 0.45, 0.16)
    house = (u > 0.12) & (u < 0.40) & (v > 0.36) & (v < 0.52)
    img[house] = (0.85, 0.16, 0.12)
    roof = (v >= 0.52) & (v < 0.62) & (np.abs(u - 0.26) < (0.62 - v) * 1.45)
    img[roof] = (0.25, 0.12, 0.08)
    img[(u > 0.22) & (u < 0.30) & (v > 0.36) & (v < 0.46)] = (1.0, 0.85, 0.3)
    img[(u > 0.66) & (u < 0.70) & (v > 0.34) & (v < 0.5)] = (0.45, 0.25, 0.1)          # trunk
    img[np.hypot((u - 0.68) * 0.67, v - 0.56) < 0.09] = (0.05, 0.5, 0.12)               # crown
    return np.clip(img, 0, 1)


def scene_flip(t):
    use_cycles(-0.2)
    world_dark(0.05)
    floor()
    # the poster stands behind the marble; through the glass its image is upside down
    img = L.image("poster", poster_pixels())
    pm = bpy.data.materials.new("poster")
    pm.use_nodes = True
    nt = pm.node_tree
    nt.nodes.clear()
    tex, em, out = nt.nodes.new("ShaderNodeTexImage"), nt.nodes.new("ShaderNodeEmission"), nt.nodes.new("ShaderNodeOutputMaterial")
    tex.image = img
    em.inputs["Strength"].default_value = 1.25
    nt.links.new(tex.outputs["Color"], em.inputs["Color"])
    nt.links.new(em.outputs[0], out.inputs["Surface"])
    bpy.ops.mesh.primitive_plane_add(size=1.0, location=(0, 5.2, 3.2))
    pl = bpy.context.active_object
    pl.scale = (5.4, 8.1, 1)
    pl.rotation_euler = (math.pi / 2, 0, 0)
    pl.data.materials.append(pm)
    uvl = pl.data.uv_layers.active
    g = sphere("ball", 1.0, mat_glass("clear", tint=(0.97, 1.0, 0.98)), loc=(0, 0, 1.0), seg=128)
    # a small prop to ground the scale: a ring stand under the ball
    L.area((0.5, -6, 5.0), 4.0, 900, (1, 1, 1), target=(0, 0, 1))
    L.area((-4, -3, 3), 2.0, 500, (0.8, 0.95, 1.0), target=(0, 0, 1), size_y=5.0)
    d = ease(t / 6.0)
    cam_set((0, 0, 1.0 + 0.9 * d), az=-10 + 22 * d, el=4, fh=3.6 + 2.6 * d, lens=70, fstop=5.6, focus=(0, 0, 1.0))


# ================================================================= 3. the rays: Snell's law through a glass ball
def refract(d, n, eta):
    c = -n.dot(d)
    k = 1 - eta * eta * (1 - c * c)
    return d * eta + n * (eta * c - math.sqrt(max(k, 0)))


def ray_path(off, R=1.0, n_glass=1.5, ztop=6.0, zend=-2.7):
    C = Vector((0, 0, 0))
    O = Vector((off[0], off[1], ztop))
    d = Vector((0, 0, -1))
    pts = [O]
    b = 2 * (O - C).dot(d)
    cc = (O - C).dot(O - C) - R * R
    t1 = (-b - math.sqrt(b * b - 4 * cc)) / 2
    P1 = O + d * t1
    N1 = (P1 - C).normalized()
    d1 = refract(d, N1, 1 / n_glass)
    b = 2 * (P1 - C).dot(d1)
    t2 = -b                                              # second intersection of a ray starting on the sphere
    P2 = P1 + d1 * t2
    N2 = (P2 - C).normalized()
    d2 = refract(d1, -N2, n_glass)
    u = (zend - P2.z) / d2.z
    P3 = P2 + d2 * u
    return [O, P1, P2, P3]


def unit_cyl(seg_n=8):
    """a unit cylinder mesh for beams; the template object is removed so only the mesh is kept"""
    o = L.cylinder("unit", 1.0, 1.0, mat_glass(), bevel=0, seg=seg_n)
    me = o.data
    bpy.data.objects.remove(o)
    return me


def seg(mesh, p0, p1, rad, mat):
    p0, p1 = Vector(p0), Vector(p1)
    dv = p1 - p0
    if dv.length < 1e-5:
        return
    o = L.link(bpy.data.objects.new("seg", mesh))
    o.data.materials.clear()
    o.data.materials.append(mat)
    o.location = p0
    o.rotation_mode = "QUATERNION"
    o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(dv.normalized())
    o.scale = (rad, rad, dv.length)


def scene_rays(t):
    use_cycles(-0.5)
    world_dark(0.03)
    floor(z=-3.0)
    g = sphere("ball", 1.0, mat_glass("clear", tint=(0.95, 1.0, 0.97)), loc=(0, 0, 0), seg=128)
    mesh = unit_cyl(10)
    ray_m = emit_mat("ray", (1.0, 0.78, 0.30), 4.0)
    dot_m = emit_mat("hit", (1.0, 0.95, 0.7), 8.0)
    offs = [(0.0, 0.0)]
    for r_, n_ in ((0.28, 6), (0.55, 9), (0.8, 12)):
        for k in range(n_):
            a = 2 * math.pi * k / n_ + r_
            offs.append((r_ * math.cos(a), r_ * math.sin(a)))
    speed = 3.2
    t0 = 0.5
    head = max(0.0, (t - t0) * speed)
    focus_z = None
    for off in offs:
        pts = ray_path(off)
        run = 0.0
        for a, b in zip(pts, pts[1:]):
            ln = (b - a).length
            if head > run:
                f = min(1.0, (head - run) / ln)
                seg(mesh, a, a + (b - a) * f, 0.012, ray_m)
            run += ln
        if head > (pts[1] - pts[0]).length:
            sphere("hit", 0.035, dot_m, loc=tuple(pts[1]), seg=12)
        if head > (pts[1] - pts[0]).length + (pts[2] - pts[1]).length:
            sphere("hit", 0.035, dot_m, loc=tuple(pts[2]), seg=12)
    # paraxial focus: where the inner rays cross the axis
    near = ray_path((0.28, 0.0))
    zf = near[2].z + (near[3].z - near[2].z) * (-near[2].x) / (near[3].x - near[2].x)
    arrive = (ray_path((0.0, 0.0))[0] - Vector((0, 0, zf))).length + 0.3
    if head > arrive:
        k = ease((head - arrive) / 0.8)
        sphere("focus", 0.10 * k, emit_mat("focus", (1.0, 0.95, 0.75), 30.0), loc=(0, 0, zf), seg=24)
        L.area((0, 0, zf + 0.5), 1.2, 160 * k, (1.0, 0.8, 0.45), target=(0, 0, zf - 2))
    L.area((2.5, -5, 3), 4.0, 500, (0.85, 0.95, 1.0), target=(0, 0, 0))
    d = ease(t / 6.0)
    cam_set((0, 0, -0.55), az=-8 + 16 * d, el=5, fh=8.6 - 1.6 * d, lens=70, fstop=5.0, focus=(0, 0, 0))


# ================================================================= 4. the sun on paper, right at the focus
def scene_fire(t):
    use_cycles(-0.9)
    world_dark(0.03)
    R = 0.6
    zf = 0.05
    zc = zf + 1.5 * R
    table = L.rbox("table", (30, 30, 1), L.pbr("wood", (0.02, 0.013, 0.008), rough=0.6, rough_var=0.12, bump=0.1, bump_scale=5), loc=(0, 0, -1.0), bevel=0)
    # paper: char ring grows from the focus
    rc = 0.0 if t < 1.1 else 0.04 + 0.62 * ease((t - 1.1) / 4.4)
    pm = bpy.data.materials.new("paper")
    pm.use_nodes = True
    nt = pm.node_tree
    p = nt.nodes["Principled BSDF"]
    N, lk = nt.nodes.new, nt.links.new
    tc, vm, mr, ramp, ramp2 = N("ShaderNodeTexCoord"), N("ShaderNodeVectorMath"), N("ShaderNodeMapRange"), N("ShaderNodeValToRGB"), N("ShaderNodeValToRGB")
    vm.operation = "LENGTH"
    lk(tc.outputs["Object"], vm.inputs[0])
    mr.inputs["From Min"].default_value, mr.inputs["From Max"].default_value = -0.2 + rc, 0.5 + rc
    lk(vm.outputs["Value"], mr.inputs["Value"])
    cr = ramp.color_ramp
    cr.elements[0].position, cr.elements[0].color = 0.0, (0.01, 0.01, 0.01, 1)
    cr.elements[1].position, cr.elements[1].color = 1.0, (0.72, 0.64, 0.46, 1)
    for pos, col in ((0.26, (0.03, 0.02, 0.015, 1)), (0.34, (0.16, 0.07, 0.02, 1)), (0.62, (0.42, 0.28, 0.12, 1))):
        el = cr.elements.new(pos); el.color = col
    lk(mr.outputs["Result"], ramp.inputs["Fac"])
    lk(ramp.outputs["Color"], p.inputs["Base Color"])
    p.inputs["Roughness"].default_value = 0.85
    e2 = ramp2.color_ramp
    e2.elements[0].position, e2.elements[0].color = 0.0, (0, 0, 0, 1)
    e2.elements[1].position, e2.elements[1].color = 0.37, (0, 0, 0, 1)
    for pos, col in ((0.27, (1.0, 0.32, 0.03, 1)), (0.31, (1.0, 0.55, 0.1, 1))):
        el = e2.elements.new(pos); el.color = col
    lk(mr.outputs["Result"], ramp2.inputs["Fac"])
    lk(ramp2.outputs["Color"], p.inputs["Emission Color"])
    p.inputs["Emission Strength"].default_value = 3.0 * (0.8 + 0.2 * math.sin(t * 17)) if rc > 0 else 0.0
    pap = L.rbox("paper", (3.2, 4.2, 0.05), pm, loc=(0, 0, -0.0), bevel=0.01)
    # the marble on a small brass ring stand, sunbeam shaft from above
    brass = L.pbr("brass", (0.8, 0.55, 0.2), metal=1.0, rough=0.28, rough_var=0.1)
    ring = lathe("ring", [(0.50, zc - 0.62), (0.54, zc - 0.60), (0.54, zc - 0.50), (0.46, zc - 0.50)], brass, seg=48)
    for k in range(3):
        a = 2 * math.pi * k / 3 + 0.4
        seg(unit_cyl(8), (0.52 * math.cos(a), 0.52 * math.sin(a), zc - 0.6), (0.9 * math.cos(a), 0.9 * math.sin(a), 0.05), 0.025, brass)
    sphere("ball", R, mat_glass("clear", tint=(0.95, 1.0, 0.97)), loc=(0, 0, zc), seg=96)
    shaft = bpy.data.materials.new("shaft")
    shaft.use_nodes = True
    snt = shaft.node_tree
    snt.nodes.clear()
    sm_e, sm_t, sm_m, sm_o = snt.nodes.new("ShaderNodeEmission"), snt.nodes.new("ShaderNodeBsdfTransparent"), snt.nodes.new("ShaderNodeMixShader"), snt.nodes.new("ShaderNodeOutputMaterial")
    sm_e.inputs["Color"].default_value = (1.0, 0.93, 0.7, 1)
    sm_e.inputs["Strength"].default_value = 2.2
    sm_m.inputs["Fac"].default_value = 0.035
    snt.links.new(sm_t.outputs[0], sm_m.inputs[1])
    snt.links.new(sm_e.outputs[0], sm_m.inputs[2])
    snt.links.new(sm_m.outputs[0], sm_o.inputs["Surface"])
    lathe("beam", [(0.58, 7.0), (0.58, zc + 0.55), (0.30, zc + 0.30)], shaft, seg=48)
    lathe("beam2", [(0.34, zc - 0.5), (0.18, zc - 0.9), (0.012, zf + 0.01)], shaft, seg=48)
    # the hot spot on the paper
    k = min(1.0, t / 0.8)
    sphere("spot", 0.05 + 0.02 * k, emit_mat("spot", (1.0, 0.96, 0.8), 40.0), loc=(0, 0, zf + 0.02), seg=24).scale = (1, 1, 0.25)
    L.area((0, 0, zf + 0.6), 1.0, 90 * k + (260 if rc > 0 else 0), (1.0, 0.55, 0.2), target=(0, 0, 0))
    # smoke wisps rise once the paper chars; a small flame at the very end
    if t > 2.6:
        dens = min(1.0, (t - 2.6) / 2.0) * 0.9
        so = L.rbox("smoke", (0.7, 0.7, 2.2), L.pbr("sm", (0.5, 0.5, 0.5)), loc=(0.35, 0.1, 0.3), bevel=0)
        so.data.materials.clear()
        sm = bpy.data.materials.new("smoke")
        sm.use_nodes = True
        nt2 = sm.node_tree
        nt2.nodes.clear()
        tc2, nz2, mr2, vol, out2 = (nt2.nodes.new(x) for x in ("ShaderNodeTexCoord", "ShaderNodeTexNoise", "ShaderNodeMapRange", "ShaderNodeVolumePrincipled", "ShaderNodeOutputMaterial"))
        nz2.noise_dimensions = "4D"
        nz2.inputs["W"].default_value = t * 0.8
        nz2.inputs["Scale"].default_value = 2.2
        nz2.inputs["Detail"].default_value = 5.0
        nt2.links.new(tc2.outputs["Object"], nz2.inputs["Vector"])
        mr2.inputs["From Min"].default_value, mr2.inputs["From Max"].default_value = 0.45, 0.8
        mr2.inputs["To Max"].default_value = dens
        nt2.links.new(nz2.outputs["Fac"], mr2.inputs["Value"])
        nt2.links.new(mr2.outputs["Result"], vol.inputs["Density"])
        vol.inputs["Color"].default_value = (0.75, 0.75, 0.78, 1)
        nt2.links.new(vol.outputs[0], out2.inputs["Volume"])
        so.data.materials.append(sm)
    if t > 4.7:
        fl = lathe("flame", [(0.0, 0.0), (0.05, 0.03), (0.04, 0.16), (0.0, 0.26 + 0.05 * math.sin(t * 25))], emit_mat("flame", (1.0, 0.5, 0.1), 7.0), seg=24, loc=(0.02, 0.0, 0.05))
    L.area((2.8, -4, 3.5), 3.0, 140, (0.8, 0.9, 1.0), target=(0, 0, 0.5))
    d = ease(t / 6.0)
    cam_set((0, 0, 0.45), az=-22 + 12 * d, el=40 - 8 * d, fh=6.6 - 2.2 * d, lens=70, fstop=4.0, focus=(0, 0, 0.5))


# ================================================================= 6. millions of marbles, and the one we started with
def pile_positions(n=105):
    cache = os.path.join(HERE, "_pile.npy")
    if os.path.exists(cache):
        return np.load(cache)
    scn = bpy.context.scene
    L.reset()
    scn = bpy.context.scene
    bpy.ops.rigidbody.world_add()
    fl = L.rbox("f", (60, 60, 1), L.pbr("x", (0.1, 0.1, 0.1)), loc=(0, 0, -1), bevel=0)
    bpy.context.view_layer.objects.active = fl
    bpy.ops.rigidbody.object_add(type="PASSIVE")
    for k in range(10):
        a = 2 * math.pi * k / 10
        w = L.rbox("w", (1, 7.5, 6), L.pbr("y", (0.1, 0.1, 0.1)), loc=(5.2 * math.cos(a), 5.2 * math.sin(a), 0), bevel=0, rz=a)
        bpy.context.view_layer.objects.active = w
        bpy.ops.rigidbody.object_add(type="PASSIVE")
    balls = []
    for i in range(n):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=1.0, location=(rng.uniform(-2.5, 2.5), rng.uniform(-2.5, 2.5), 1.2 + i * 0.55))
        o = bpy.context.active_object
        bpy.ops.rigidbody.object_add(type="ACTIVE")
        o.rigid_body.collision_shape = "SPHERE"
        o.rigid_body.friction = 0.55
        o.rigid_body.restitution = 0.25
        balls.append(o)
    scn.frame_start, scn.frame_end = 1, 170
    for f in range(1, 171):
        scn.frame_set(f)
    dg = bpy.context.evaluated_depsgraph_get()
    pos = np.array([(*o.evaluated_get(dg).matrix_world.translation, *o.evaluated_get(dg).matrix_world.to_euler()) for o in balls], np.float32)
    np.save(cache, pos)
    return pos


def scene_pile(t):
    global sc
    pos = pile_positions()
    L.reset()
    sc = bpy.context.scene
    use_cycles()
    world_dark(0.05)
    asphalt = L.pbr("asph", (0.014, 0.015, 0.016), rough=0.85, rough_var=0.1, bump=0.9, bump_scale=14)
    asphalt.node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value = 0.15
    L.rbox("ground", (120, 120, 1), asphalt, loc=(0, 0, -1), bevel=0)
    # one template marble with the modifiers applied once, instanced for the pile (the color per marble comes from the object color)
    shell_me = None
    shell = sphere("shell", 1.0, mat_glass(), seg=64)
    shell.location = (0, 0, -80)
    vm = []
    for k in range(3):
        m = bpy.data.materials.new(f"pv{k}")
        m.use_nodes = True
        nt = m.node_tree
        p = nt.nodes["Principled BSDF"]
        oi, hsv = nt.nodes.new("ShaderNodeObjectInfo"), nt.nodes.new("ShaderNodeHueSaturation")
        hsv.inputs["Hue"].default_value = (0.5 + k / 3.0) % 1.0
        hsv.inputs["Saturation"].default_value = 1.0
        nt.links.new(oi.outputs["Color"], hsv.inputs["Color"])
        nt.links.new(hsv.outputs["Color"], p.inputs["Base Color"])
        nt.links.new(hsv.outputs["Color"], p.inputs["Emission Color"])
        p.inputs["Emission Strength"].default_value = 0.5
        p.inputs["Roughness"].default_value = 0.18
        p.inputs["Coat Weight"].default_value = 0.6
        v = vane(f"pvane{k}", theta0=k * 2 * math.pi / 3, twist=2.6, mat=m, zr=0.80, rmax=0.80, w0=0.95, thick=0.06)
        v.location = (0, 0, -80)
        dg = bpy.context.evaluated_depsgraph_get()
        me = bpy.data.meshes.new_from_object(v.evaluated_get(dg))
        v.modifiers.clear()
        v.data = me
        vm.append(v)
    # hero marble sits in front of the heap
    for i, pr in enumerate(pos):
        x, y, z, ex, ey, ez = pr
        sc_ = 0.42
        col = (rng.random(), 0.9, 0.9, 1.0)
        for part in [shell] + vm:
            o = L.link(bpy.data.objects.new("pm", part.data))
            o.location = (x * sc_, y * sc_, z * sc_)
            o.rotation_euler = (ex, ey, ez)
            o.scale = (sc_, sc_, sc_)
            c = __import__("colorsys").hsv_to_rgb(rng.random(), 0.9, 0.95)
            o.color = (*c, 1.0)
    sc.collection.objects.unlink(shell)
    for v in vm:
        sc.collection.objects.unlink(v)
    hero = marble(loc=(0.4, -4.4, 0.5), r=0.5, spin=0.9 * t + 1.0, tilt=0.1)
    L.area((0, -6, 5), 5.0, 1800, (1.0, 1.0, 1.0), target=(0, 0, 0.5))
    L.area((-1.0, 6.0, 3.0), 6.0, 3000, (0.75, 1.0, 0.9), target=(0, 0, 0.5), size_y=2.0)
    L.area((5.5, -2.0, 2.0), 2.0, 1500, (1.0, 0.8, 0.6), target=(0, 0, 0.5), size_y=6.0)
    d = ease(t / 5.5)
    cam_set((0.0, -4.0 + 0.5 * d, 0.55), az=-18 + 16 * d, el=11, fh=2.8 + 1.6 * (1 - d), lens=70, fstop=2.2, focus=(0.4, -4.4, 0.5))


SCENES = {"hero": scene_hero, "flip": scene_flip, "rays": scene_rays, "fire": scene_fire, "pile": scene_pile}
# timeline: (scene, seconds); the video is cut from these at FPS_R frames per second
TIMELINE = [("hero", 7.0), ("flip", 6.0), ("rays", 6.0), ("fire", 6.0), ("pile", 5.5)]
FPS_R = 15


def frame_table():
    out, g = [], 0
    for name, dur in TIMELINE:
        for i in range(int(round(dur * FPS_R))):
            out.append((g, name, i / FPS_R))
            g += 1
    return out


def build(scene, t):
    global sc, T
    T = t
    L.reset()
    sc = bpy.context.scene
    SCENES[scene](t)


if "--all" in argv:
    a, b = int(arg("--from", 0)), int(arg("--to", 10 ** 6))
    for g, name, t in frame_table():
        if not (a <= g < b):
            continue
        path = os.path.join(OUTDIR, f"f{g:04d}.png")
        if os.path.exists(path):
            continue
        build(name, t)
        render(path)
else:
    build(SCENE, T)
    render(os.path.join(OUTDIR, f"{NAME}.png"))
