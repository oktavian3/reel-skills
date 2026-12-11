"""Shared look-development helpers for Blender 5.2 hero shots (headless, Cycles).

Use from a scene script:
    sys.path.insert(0, <repo>/src/blender); import lookdev as L

What it fixes (seen in zoom-001 and the first lock test):
  flat metal      -> a studio HDRI is reflected, while the camera still sees a dark backdrop (world())
  plastic look    -> every surface gets roughness / bump variation (pbr(rough_var=, bump=))
  razor edges     -> geometry is bevelled and baked once, then instanced (rbox(), cylinder(), place())
  no depth        -> macro camera with real depth of field (macro_camera())
  murky / unclear -> finish() adds bloom, vignette, fine grain; check() reports crushed blacks,
                     clipped whites and how much of the frame the hero object covers
Look at the finished frame at full size before showing it; check() does not judge recognisability.
"""
import bpy, math, os, subprocess, time
import numpy as np
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

HDRI_DIR = os.path.join(os.path.dirname(bpy.app.binary_path), f"{bpy.app.version[0]}.{bpy.app.version[1]}",
                        "datafiles", "studiolights", "world")


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    return bpy.context.scene


def link(o):
    bpy.context.scene.collection.objects.link(o)
    return o


# ---------------------------------------------------------------- environment
def world(hdri="studio", strength=0.4, rotation=0.0, backdrop=(0.006, 0.008, 0.012)):
    """HDRI for light and reflections; camera rays see a plain dark backdrop instead."""
    w = bpy.context.scene.world = bpy.data.worlds.new("w")
    w.use_nodes = True
    nt = w.node_tree
    nt.nodes.clear()
    N = nt.nodes.new
    tc, mp, env = N("ShaderNodeTexCoord"), N("ShaderNodeMapping"), N("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(os.path.join(HDRI_DIR, hdri + ".exr"))
    mp.inputs["Rotation"].default_value = (0, 0, rotation)
    lit, dark, mix, path, out = (N("ShaderNodeBackground"), N("ShaderNodeBackground"), N("ShaderNodeMixShader"),
                                 N("ShaderNodeLightPath"), N("ShaderNodeOutputWorld"))
    lit.inputs["Strength"].default_value = strength
    dark.inputs["Color"].default_value = (*backdrop, 1)
    nt.links.new(tc.outputs["Generated"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], env.inputs["Vector"])
    nt.links.new(env.outputs["Color"], lit.inputs["Color"])
    nt.links.new(path.outputs["Is Camera Ray"], mix.inputs["Fac"])
    nt.links.new(lit.outputs[0], mix.inputs[1])
    nt.links.new(dark.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs["Surface"])


def area(loc, size, energy, color=(1, 1, 1), target=(0, 0, 0), size_y=None):
    d = bpy.data.lights.new("area", "AREA")
    d.size, d.energy, d.color = size, energy, color
    if size_y:
        d.shape, d.size_y = "RECTANGLE", size_y
    o = link(bpy.data.objects.new("area", d))
    o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    return o


# ---------------------------------------------------------------- materials
def image(name, rgb, data=False):
    """numpy array (h, w, 3) or (h, w) in 0..1, bottom row first -> packed Blender image"""
    if rgb.ndim == 2:
        rgb = np.repeat(rgb[..., None], 3, axis=2)
    h, w = rgb.shape[:2]
    img = bpy.data.images.new(name, w, h, alpha=True)
    if data:
        img.colorspace_settings.name = "Non-Color"
    px = np.ones((h, w, 4), np.float32)
    px[..., :3] = rgb
    img.pixels.foreach_set(px.ravel())
    img.pack()
    return img


def pbr(name, color=(0.5, 0.5, 0.5), metal=0.0, rough=0.4, rough_var=0.12, bump=0.0, bump_scale=18.0,
        coat=0.0, emit=None, strength=0.0):
    """Principled material with built-in imperfection; `bump_scale` is features per Blender unit."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    p = nt.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (*color, 1)
    p.inputs["Metallic"].default_value = metal
    p.inputs["Roughness"].default_value = rough
    p.inputs["Coat Weight"].default_value = coat
    if emit:
        p.inputs["Emission Color"].default_value = (*emit, 1)
        p.inputs["Emission Strength"].default_value = strength
    if rough_var or bump:
        geo = nt.nodes.new("ShaderNodeNewGeometry")
    if rough_var:
        n = nt.nodes.new("ShaderNodeTexNoise")
        n.inputs["Scale"].default_value = 2.3
        n.inputs["Detail"].default_value = 8.0
        r = nt.nodes.new("ShaderNodeMapRange")
        r.inputs["From Min"].default_value, r.inputs["From Max"].default_value = 0.3, 0.7
        r.inputs["To Min"].default_value = max(rough - rough_var, 0.02)
        r.inputs["To Max"].default_value = min(rough + rough_var, 1.0)
        nt.links.new(geo.outputs["Position"], n.inputs["Vector"])
        nt.links.new(n.outputs["Fac"], r.inputs["Value"])
        nt.links.new(r.outputs["Result"], p.inputs["Roughness"])
    if bump:
        n = nt.nodes.new("ShaderNodeTexNoise")
        n.inputs["Scale"].default_value = bump_scale
        b = nt.nodes.new("ShaderNodeBump")
        b.inputs["Strength"].default_value = bump
        b.inputs["Distance"].default_value = 0.02
        nt.links.new(geo.outputs["Position"], n.inputs["Vector"])
        nt.links.new(n.outputs["Fac"], b.inputs["Height"])
        nt.links.new(b.outputs["Normal"], p.inputs["Normal"])
    return m


# ---------------------------------------------------------------- geometry
def _finish_mesh(o, bevel, segments=3):
    """bevel, evaluate once, and return the mesh so copies can be instanced cheaply"""
    for poly in o.data.polygons:
        poly.use_smooth = True
    if bevel:
        md = o.modifiers.new("bevel", "BEVEL")
        md.width, md.segments, md.limit_method, md.harden_normals = bevel, segments, "ANGLE", True
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    old = o.data
    o.modifiers.clear()
    o.data = me
    bpy.data.meshes.remove(old)
    return me


def _new(name, verts, faces, mats):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    for m in mats:
        me.materials.append(m)
    return link(bpy.data.objects.new(name, me))


def rbox(name, size, mat, loc=(0, 0, 0), bevel=0.02, top=None, rz=0.0):
    """box with its bottom face at loc.z; `top` gives the top face its own material; UVs 0..1 on top"""
    x, y, z = size[0] / 2, size[1] / 2, size[2]
    v = [(-x, -y, 0), (x, -y, 0), (x, y, 0), (-x, y, 0), (-x, -y, z), (x, -y, z), (x, y, z), (-x, y, z)]
    f = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    o = _new(name, v, f, [mat] + ([top] if top else []))
    uv = o.data.uv_layers.new(name="UVMap")
    for poly in o.data.polygons:
        for li in poly.loop_indices:
            co = o.data.vertices[o.data.loops[li].vertex_index].co
            uv.data[li].uv = (co.x / size[0] + 0.5, co.y / size[1] + 0.5)
    if top:
        o.data.polygons[1].material_index = 1
    _finish_mesh(o, bevel)
    o.location, o.rotation_euler.z = loc, rz
    return o


def cylinder(name, radius, height, mat, loc=(0, 0, 0), bevel=0.02, top=None, seg=64):
    ring = [(radius * math.cos(2 * math.pi * k / seg), radius * math.sin(2 * math.pi * k / seg)) for k in range(seg)]
    v = [(x, y, 0) for x, y in ring] + [(x, y, height) for x, y in ring]
    f = [tuple(range(seg - 1, -1, -1)), tuple(range(seg, 2 * seg))]
    f += [(i, (i + 1) % seg, (i + 1) % seg + seg, i + seg) for i in range(seg)]
    o = _new(name, v, f, [mat] + ([top] if top else []))
    if top:
        o.data.polygons[1].material_index = 1
    _finish_mesh(o, bevel)
    o.location = loc
    return o


def place(template, loc, rz=0.0, scale=1.0):
    """instance of a finished object (shares its mesh)"""
    o = link(bpy.data.objects.new(template.name + "_i", template.data))
    o.location, o.rotation_euler.z, o.scale = loc, rz, (scale,) * 3
    return o


def tube(name, points, radius, mat, taper=True):
    """smooth bezier strand (hair, wire, cable)"""
    c = bpy.data.curves.new(name, "CURVE")
    c.dimensions, c.bevel_depth, c.bevel_resolution, c.resolution_u, c.use_fill_caps = "3D", radius, 6, 48, True
    sp = c.splines.new("BEZIER")
    sp.bezier_points.add(len(points) - 1)
    for i, (p, co) in enumerate(zip(sp.bezier_points, points)):
        p.co = co
        p.handle_left_type = p.handle_right_type = "AUTO"
        if taper:
            p.radius = 0.25 if i in (0, len(points) - 1) else 1.0
    c.materials.append(mat)
    return link(bpy.data.objects.new(name, c))


def text(body, loc, size, mat, rz=0.0, font=None, align="CENTER"):
    c = bpy.data.curves.new(body, "FONT")
    c.body, c.size, c.align_x, c.align_y = body, size, align, "CENTER"
    if font:
        c.font = bpy.data.fonts.load(font, check_existing=True)
    c.materials.append(mat)
    o = link(bpy.data.objects.new(body, c))
    o.location, o.rotation_euler.z = loc, rz
    return o


# ---------------------------------------------------------------- camera and render
def macro_camera(target, azimuth, elevation, frame_height, lens=90, fstop=0.2, focus=None, shift_y=0.0):
    """azimuth/elevation in degrees; frame_height = scene units visible top to bottom at the target"""
    s = bpy.context.scene
    cam = bpy.data.cameras.new("cam")
    cam.lens, cam.sensor_fit, cam.sensor_height, cam.shift_y = lens, "VERTICAL", 36, shift_y
    o = link(bpy.data.objects.new("cam", cam))
    d = frame_height * lens / 36
    a, e = math.radians(azimuth), math.radians(elevation)
    t = Vector(target)
    o.location = t + Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))) * d
    o.rotation_euler = (t - o.location).to_track_quat("-Z", "Y").to_euler()
    cam.dof.use_dof = True
    cam.dof.aperture_fstop = fstop
    cam.dof.aperture_blades = 9
    cam.dof.focus_distance = (Vector(focus if focus else target) - o.location).length
    s.camera = o
    return o


def render_settings(width=1080, height=1920, samples=128, percent=100, look="AgX - Medium High Contrast",
                    exposure=0.0):
    s = bpy.context.scene
    s.render.engine = "CYCLES"
    s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = width, height, percent
    s.render.image_settings.file_format = "PNG"
    c = s.cycles
    c.samples, c.use_adaptive_sampling, c.adaptive_threshold = samples, True, 0.015
    c.use_denoising, c.max_bounces, c.sample_clamp_indirect = True, 8, 8.0
    s.view_settings.look = look
    s.view_settings.exposure = exposure
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "CUDA"          # OptiX kernel fails on the GTX 1650 with driver 555.99
    prefs.get_devices()
    if any(d.type == "CUDA" for d in prefs.devices):
        for d in prefs.devices:
            d.use = d.type == "CUDA"
        c.device = "GPU"


def eevee_settings(samples=64):
    """call after render_settings; about 9x faster than Cycles on the GTX 1650, floor shadows are sharper"""
    s = bpy.context.scene
    s.render.engine = "BLENDER_EEVEE"
    e = s.eevee
    e.taa_render_samples, e.use_shadows, e.use_raytracing = samples, True, True


def render(path):
    s = bpy.context.scene
    s.render.filepath = path
    t = time.time()
    bpy.ops.render.render(write_still=True)
    print(f"RENDERED {path} in {time.time() - t:.1f}s")


def finish(src, dst, bloom=0.55, threshold=200, vignette=5.0, grain=3):
    """bloom on highlights only, vignette, fine grain (ffmpeg)"""
    cut = f"max(val-{threshold}\\,0)*255/(255-{threshold})"
    graph = (f"[0]format=gbrp,split[a][b];"
             f"[b]lutrgb=r='{cut}':g='{cut}':b='{cut}',gblur=sigma=22:steps=3[g];"
             f"[a][g]blend=all_mode=screen:all_opacity={bloom},"
             f"vignette=PI/{vignette},noise=alls={grain}:allf=t,format=rgb24")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-filter_complex", graph, dst], check=True)


def check(path, hero=(), min_width=0.55):
    """numbers that catch the usual failures; returns a list of warnings"""
    img = bpy.data.images.load(path)
    px = np.empty(img.size[0] * img.size[1] * 4, np.float32)
    img.pixels.foreach_get(px)
    px = px.reshape(-1, 4)[:, :3]
    luma = px @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    crushed, clipped, mean = (luma < 0.03).mean(), (luma > 0.97).mean(), luma.mean()
    warn = []
    if crushed > 0.35:
        warn.append(f"crushed blacks {crushed:.0%}")
    if clipped > 0.02:
        warn.append(f"clipped whites {clipped:.1%}")
    s = bpy.context.scene
    if hero:
        bpy.context.view_layer.update()
        pts = [world_to_camera_view(s, s.camera, o.matrix_world @ Vector(c)) for o in hero for c in o.bound_box]
        w = max(p.x for p in pts) - min(p.x for p in pts)
        if w < min_width:
            warn.append(f"hero only {w:.0%} of frame width")
        print(f"CHECK hero width {w:.0%}")
    print(f"CHECK mean {mean:.2f} crushed {crushed:.1%} clipped {clipped:.2%} warnings {warn or 'none'}")
    return warn
