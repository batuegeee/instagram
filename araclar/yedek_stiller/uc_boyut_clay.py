import bpy, math, sys
from mathutils import Vector
OUT = sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
FONT = bpy.data.fonts.load("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf")

def mat(ad, renk, rough=0.5, sss=0.0, met=0.0, emit=None):
    m = bpy.data.materials.new(ad); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*renk, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = met
    if sss:
        b.inputs["Subsurface Weight"].default_value = sss
        b.inputs["Subsurface Radius"].default_value = (0.9, 0.4, 0.25)
        b.inputs["Subsurface Scale"].default_value = 0.05
    if emit:
        b.inputs["Emission Color"].default_value = (*emit, 1); b.inputs["Emission Strength"].default_value = 3
    return m

def hex2(h):
    h = h.lstrip("#"); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)

M = {}
def m(h, **kw):
    if h not in M: M[h] = mat(h, hex2(h), **kw)
    return M[h]

def bitir(o, malz, sub=2, parent=None):
    o.data.materials.append(malz)
    for p in o.data.polygons: p.use_smooth = True
    if sub:
        md = o.modifiers.new("s", "SUBSURF"); md.levels = sub; md.render_levels = sub
    if parent: o.parent = parent
    return o

def kure(loc, olc, malz, sub=1, parent=None, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, location=loc, rotation=rot)
    o = bpy.context.object; o.scale = olc
    return bitir(o, malz, sub, parent)

def kutu(loc, olc, malz, bevel=0.03, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot); o = bpy.context.object; o.scale = olc
    o.data.materials.append(malz)
    if bevel:
        b = o.modifiers.new("b", "BEVEL"); b.width = bevel; b.segments = 3
    return o

def silindir(loc, r, d, malz, rot=(0, 0, 0), sub=0, vert=48):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vert, radius=r, depth=d, location=loc, rotation=rot)
    o = bpy.context.object
    o.data.materials.append(malz)
    for p in o.data.polygons: p.use_smooth = True
    b = o.modifiers.new("b", "BEVEL"); b.width = min(r, d) * 0.25; b.segments = 4
    return o

def kapsul(a, b, r, malz):
    a, b = Vector(a), Vector(b); d = b - a
    bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=r, depth=d.length, location=(a + b) / 2)
    o = bpy.context.object
    o.rotation_mode = "QUATERNION"; o.rotation_quaternion = d.to_track_quat("Z", "Y")
    o.data.materials.append(malz)
    for p in o.data.polygons: p.use_smooth = True
    for u in (a, b): kure(u, (r, r, r), malz, 1)
    return o

def yazi(metin, loc, boy, malz, rot=(math.pi / 2, 0, 0), kal=0.01):
    bpy.ops.object.text_add(location=loc, rotation=rot)
    o = bpy.context.object; o.data.body = metin; o.data.font = FONT; o.data.size = boy
    o.data.align_x = "CENTER"; o.data.align_y = "CENTER"; o.data.extrude = kal
    o.data.materials.append(malz); return o

def torus(loc, R, r, malz, rot=(math.pi / 2, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(location=loc, major_radius=R, minor_radius=r, rotation=rot, major_segments=48, minor_segments=12)
    o = bpy.context.object; o.data.materials.append(malz)
    for p in o.data.polygons: p.use_smooth = True
    return o

# ---------------- KARAKTER ----------------
def karakter(x, y, tip, konus=True):
    once = set(bpy.data.objects.keys())
    _karakter(x, y, tip, konus)
    for ad in set(bpy.data.objects.keys()) - once: bpy.data.objects[ad]["karakter"] = 1

def _karakter(x, y, tip, konus=True):
    ten, tenK = ("#f5c6a0", "#e0a07c") if tip == "asker" else ("#eab48e", "#cf9470")
    uni = m("#5a6b35", rough=0.8) if tip == "asker" else m("#4f5f2c", rough=0.8)
    tenM = m(ten, rough=0.45, sss=0.25)
    pant = m("#4a5a2a", rough=0.85)
    z0 = 0
    # bacaklar + botlar
    for s in (-1, 1):
        kapsul((x + s * 0.17, y, 0.18), (x + s * 0.17, y, 0.72), 0.13, pant)
        kure((x + s * 0.17, y - 0.08, 0.08), (0.15, 0.24, 0.09), m("#18181c", rough=0.3))
    # gövde
    kure((x, y, 1.12), (0.40, 0.30, 0.48), uni, 2)
    silindir((x, y, 0.86), 0.375, 0.09, m("#3a2a1a", rough=0.6))
    kutu((x, y - 0.33, 0.86), (0.07, 0.02, 0.06), m("#c9a24a", rough=0.3, met=0.8), 0.01)
    for zz in (1.02, 1.16, 1.30):
        kure((x, y - 0.295, zz), (0.022, 0.012, 0.022), m("#33401c"), 0)
    for s in (-1, 1):   # cep
        kutu((x + s * 0.17, y - 0.27, 1.30), (0.09, 0.012, 0.06), m("#4f5f2c", rough=0.8), 0.01, rot=(0, 0, -s * 0.25))
    # yaka
    kure((x, y - 0.12, 1.53), (0.2, 0.14, 0.06), m("#46552a", rough=0.8), 1)
    if tip == "komutan":
        for s in (-1, 1):
            kutu((x + s * 0.30, y, 1.50), (0.11, 0.07, 0.015), m("#c9a24a", rough=0.3, met=0.7), 0.01, rot=(0, -s * 0.35, 0))
            for k in (0.25, 0.33):
                yazi("★", (x + s * k, y - 0.05, 1.515 + 0.02), 0.06, m("#fff2b0", emit=(1, .9, .5)), rot=(0.2, 0, 0))
        for i, c in enumerate(["#c0392b", "#2e86c1", "#f1c40f", "#27ae60"]):
            kutu((x - 0.2 + i * 0.035, y - 0.29, 1.33), (0.016, 0.01, 0.012), m(c), 0)
    # kollar
    if tip == "asker":
        kapsul((x - 0.42, y, 1.38), (x - 0.50, y - 0.05, 0.92), 0.105, uni)
        kure((x - 0.50, y - 0.07, 0.84), (0.1, 0.09, 0.1), tenM)
        kapsul((x + 0.42, y, 1.38), (x + 0.62, y - 0.18, 1.62), 0.105, uni)    # el kaldırmış, konuşuyor
        kure((x + 0.66, y - 0.22, 1.72), (0.1, 0.09, 0.11), tenM)
    else:
        kapsul((x - 0.44, y, 1.38), (x - 0.30, y - 0.40, 1.02), 0.11, uni)
        kure((x - 0.24, y - 0.46, 0.98), (0.1, 0.1, 0.09), tenM)
        kapsul((x + 0.44, y, 1.38), (x + 0.30, y - 0.40, 1.02), 0.11, uni)
        kure((x + 0.24, y - 0.46, 0.98), (0.1, 0.1, 0.09), tenM)
    # boyun + kafa
    silindir((x, y, 1.60), 0.11, 0.16, m(tenK, rough=0.5, sss=0.2))
    hz = 2.02
    kafa = kure((x, y, hz), (0.40, 0.37, 0.42), tenM, 2)
    for s in (-1, 1):
        kure((x + s * 0.39, y + 0.02, hz - 0.02), (0.06, 0.05, 0.09), tenM, 1)
    # gözler
    gz = hz + 0.05
    for s in (-1, 1):
        gx = x + s * 0.145
        kure((gx, y - 0.30, gz), (0.095, 0.06, 0.11), m("#ffffff", rough=0.15), 1)
        bak = 0.025 if tip == "asker" else -0.02
        kure((gx + bak, y - 0.355, gz - 0.01), (0.055, 0.02, 0.065), m("#4a2e1e" if tip == "asker" else "#3a4a5a", rough=0.1), 1)
        kure((gx + bak, y - 0.372, gz - 0.01), (0.03, 0.01, 0.036), m("#0a0606", rough=0.05), 1)
        kure((gx + bak + 0.018, y - 0.381, gz + 0.02), (0.012, 0.004, 0.012), m("#ffffff", emit=(1, 1, 1)), 0)
        # kaş
        kas_eg = (-0.15 * s) if tip == "asker" else (0.35 * s)
        kaskol = m("#6a341a") if tip == "asker" else m("#9a9a9a", rough=0.7)
        kure((gx, y - 0.335, gz + (0.135 if tip == "asker" else 0.14)), (0.075, 0.022, 0.02), kaskol, 1, rot=(0, kas_eg, 0))
    # burun
    kure((x, y - 0.39, hz - 0.07), (0.05, 0.045, 0.05), m(tenK, rough=0.4, sss=0.2), 1)
    # ağız
    if konus:
        kure((x, y - 0.335, hz - 0.20), (0.075, 0.03, 0.055), m("#5a1d1d", rough=0.3), 1)
        kure((x, y - 0.35, hz - 0.17), (0.055, 0.015, 0.012), m("#ffffff"), 0)
        kure((x, y - 0.34, hz - 0.235), (0.04, 0.02, 0.018), m("#e0686e"), 0)
    else:
        kure((x, y - 0.35, hz - 0.20), (0.07, 0.015, 0.012), m("#5a2a1e"), 1, rot=(0, 0, 0))
    # yanak
    for s in (-1, 1):
        kure((x + s * 0.24, y - 0.27, hz - 0.10), (0.06, 0.02, 0.035), m("#ea7f63", rough=0.6), 1)
    if tip == "asker":
        # gözlük
        cam = m("#2a2a33", rough=0.3, met=0.6)
        for s in (-1, 1):
            torus((x + s * 0.145, y - 0.36, gz), 0.12, 0.012, cam)
        kapsul((x - 0.03, y - 0.37, gz + 0.02), (x + 0.03, y - 0.37, gz + 0.02), 0.01, cam)
        # çilekler + kep
        kep = m("#5a6b35", rough=0.75)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, location=(x, y + 0.01, hz + 0.17))
        o = bpy.context.object; o.scale = (0.43, 0.41, 0.36)
        bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="DESELECT"); bpy.ops.object.mode_set(mode="OBJECT")
        for v in o.data.vertices: v.select = v.co.z < 0.15
        bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.delete(type="VERT"); bpy.ops.object.mode_set(mode="OBJECT")
        sl = o.modifiers.new("k", "SOLIDIFY"); sl.thickness = 0.06
        bitir(o, kep, 1)
        kure((x, y - 0.27, hz + 0.24), (0.32, 0.17, 0.03), m("#46552a", rough=0.7), 1, rot=(0.3, 0, 0))
        kure((x, y - 0.31, hz + 0.40), (0.045, 0.02, 0.045), m("#c9a24a", rough=0.3, met=0.8), 1)
    else:
        # bıyık
        for s in (-1, 1):
            kure((x + s * 0.09, y - 0.38, hz - 0.13), (0.11, 0.05, 0.04), m("#a8a8a8", rough=0.8), 1, rot=(0, s * 0.25, 0))
        # kır şakaklar
        for s in (-1, 1):
            kure((x + s * 0.37, y - 0.02, hz + 0.10), (0.06, 0.13, 0.12), m("#bdbdbd", rough=0.85), 1)
        # subay şapkası
        silindir((x, y, hz + 0.30), 0.40, 0.13, m("#2c3418", rough=0.7))
        bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, location=(x, y + 0.02, hz + 0.40))
        o = bpy.context.object; o.scale = (0.50, 0.47, 0.16); bitir(o, m("#4f5f2c", rough=0.75), 1)
        kure((x, y - 0.34, hz + 0.22), (0.33, 0.17, 0.025), m("#111114", rough=0.15), 1, rot=(-0.25, 0, 0))
        kapsul((x - 0.32, y - 0.25, hz + 0.31), (x + 0.32, y - 0.25, hz + 0.31), 0.018, m("#c9a24a", rough=0.3, met=0.8))
        silindir((x, y - 0.40, hz + 0.40), 0.065, 0.03, m("#c9a24a", rough=0.3, met=0.8), rot=(math.pi / 2, 0, 0))
        yazi("★", (x, y - 0.42, hz + 0.40), 0.09, m("#c0392b"))

# ---------------- ODA ----------------
duvar = m("#e6ead2", rough=0.9); lambri = m("#8a5a33", rough=0.6); parke = m("#b07a4a", rough=0.45)
kutu((0, 3, 4), (6, 0.05, 4), duvar, 0)
kutu((0, 2.93, 0.6), (6, 0.03, 0.6), lambri, 0.01)
kutu((0, 0, -0.05), (6, 6, 0.05), parke, 0)
for i in range(-10, 11):
    kutu((i * 0.4, 0, 0.001), (0.005, 6, 0.002), m("#8f5f36"), 0)
kutu((-5.5, 0, 4), (0.05, 6, 4), duvar, 0); kutu((5.5, 0, 4), (0.05, 6, 4), duvar, 0)
# kapı + tabela
kutu((-1.65, 2.93, 1.1), (0.55, 0.04, 1.1), m("#7a5a3c", rough=0.5), 0.02)
for zz in (0.55, 1.55):
    kutu((-1.65, 2.88, zz), (0.42, 0.02, 0.38), m("#8a6a4a", rough=0.5), 0.02)
kure((-1.2, 2.85, 1.05), (0.05, 0.05, 0.05), m("#e1ad01", rough=0.2, met=0.9))
kutu((-1.65, 2.92, 2.75), (0.6, 0.02, 0.12), m("#f4efe4", rough=0.4), 0.01)
yazi("BÖLÜK KOMUTANI", (-1.65, 2.895, 2.75), 0.11, m("#2a2a30"))
# pencere + ışık
kutu((0.6, 2.96, 2.6), (0.75, 0.03, 0.85), m("#f4efe4"), 0.02)
kutu((0.6, 2.94, 2.6), (0.66, 0.02, 0.76), mat("gok", hex2("#bfe3ff"), emit=hex2("#cfeaff")), 0)
kutu((0.6, 2.92, 2.6), (0.03, 0.02, 0.76), m("#f4efe4"), 0); kutu((0.6, 2.905, 2.6), (0.66, 0.02, 0.03), m("#f4efe4"), 0)
for s in (-1, 1):
    for k in range(4):
        kapsul((0.6 + s * (0.8 + k * 0.07), 2.86, 1.6), (0.6 + s * (0.8 + k * 0.07), 2.86, 3.55), 0.05, m("#a33a3a", rough=0.85))
kutu((0.6, 2.88, 3.6), (1.15, 0.03, 0.04), m("#6b4a2f"), 0.01)
# tablo, saat, bayrak
kutu((2.2, 2.94, 2.9), (0.45, 0.03, 0.33), m("#6b4a2f"), 0.02); kutu((2.2, 2.91, 2.9), (0.38, 0.02, 0.26), m("#7aa36a"), 0)
silindir((2.9, 2.93, 2.1), 0.22, 0.06, m("#fffaf0"), rot=(math.pi / 2, 0, 0))
kapsul((2.9, 2.88, 2.1), (2.9, 2.88, 2.24), 0.012, m("#222222")); kapsul((2.9, 2.88, 2.1), (2.99, 2.88, 2.06), 0.012, m("#222222"))
silindir((3.2, 2.6, 1.4), 0.03, 2.8, m("#c9a24a", rough=0.3, met=0.8))
kutu((3.65, 2.6, 2.4), (0.45, 0.01, 0.32), m("#e30a17", rough=0.7), 0)
silindir((3.55, 2.585, 2.4), 0.17, 0.01, m("#ffffff"), rot=(math.pi / 2, 0, 0))
silindir((3.60, 2.58, 2.4), 0.14, 0.012, m("#e30a17", rough=0.7), rot=(math.pi / 2, 0, 0))
yazi("★", (3.80, 2.575, 2.4), 0.16, m("#ffffff"))

# karakterler
karakter(-0.55, 0.2, "asker", konus=True)
karakter(1.25, 1.4, "komutan", konus=False)
# masa
masa = m("#7a4a2a", rough=0.45)
kutu((1.25, 0.75, 0.42), (1.0, 0.42, 0.42), masa, 0.02)
kutu((1.25, 0.75, 0.86), (1.08, 0.48, 0.035), m("#9a6238", rough=0.35), 0.015)
for s in (-1, 1):
    kutu((1.25 + s * 0.45, 0.32, 0.42), (0.38, 0.01, 0.33), m("#6b4024"), 0.01)
    kure((1.25 + s * 0.45, 0.30, 0.42), (0.035, 0.03, 0.035), m("#e1ad01", rough=0.2, met=0.9))
kutu((1.25, 0.42, 0.96), (0.32, 0.05, 0.07), m("#2a2a30", rough=0.3), 0.01, rot=(-0.3, 0, 0))
yazi("KOMUTAN", (1.25, 0.36, 0.965), 0.075, m("#e1ad01", rough=0.3, met=0.6), rot=(math.pi / 2 - 0.3, 0, 0))
silindir((0.45, 0.6, 0.97), 0.045, 0.16, mat("cay", hex2("#a33a1a"), rough=0.05))
silindir((0.45, 0.6, 0.895), 0.08, 0.01, m("#f4f4f4"))
kutu((1.95, 0.7, 0.9), (0.18, 0.13, 0.005), m("#fffaf0"), 0, rot=(0, 0, 0.2))

# ışık + kamera
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = (*hex2("#fff4e0"), 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.35
bpy.ops.object.light_add(type="AREA", location=(-2.5, -4, 4.5)); L = bpy.context.object; L.data.energy = 900; L.data.size = 4
L.rotation_euler = (math.radians(50), 0, math.radians(-30))
bpy.ops.object.light_add(type="AREA", location=(3.5, -3, 3)); L = bpy.context.object; L.data.energy = 350; L.data.size = 3; L.data.color = (0.85, 0.9, 1)
L.rotation_euler = (math.radians(60), 0, math.radians(40))
bpy.ops.object.light_add(type="AREA", location=(0.6, 2.6, 2.6)); L = bpy.context.object; L.data.energy = 250; L.data.size = 1.5
L.rotation_euler = (math.radians(-90), 0, 0); L.data.color = (1, 0.95, 0.85)
YAKIN = "--yakin" in sys.argv
if YAKIN:
    bpy.ops.object.camera_add(location=(-0.55, -2.9, 1.92)); cam = bpy.context.object
    cam.rotation_euler = (math.radians(90), 0, 0); cam.data.lens = 50
else:
    bpy.ops.object.camera_add(location=(0.3, -5.6, 1.85)); cam = bpy.context.object
    cam.rotation_euler = (math.radians(86), 0, 0); cam.data.lens = 34
sc.camera = cam
if "--clay" in sys.argv:
    # HAMUR (claymation) görünümü: mat yüzey, parmak izi/pürüz dokusu, hafif yamuk şekiller, minyatür alan derinliği
    for mt in bpy.data.materials:
        nt = mt.node_tree; b = nt.nodes.get("Principled BSDF")
        if not b: continue
        b.inputs["Roughness"].default_value = 0.82; b.inputs["Metallic"].default_value = 0.0
        b.inputs["Subsurface Weight"].default_value = 0.12; b.inputs["Subsurface Scale"].default_value = 0.03
        if b.inputs["Emission Strength"].default_value > 0 and mt.name not in ("gok",): b.inputs["Emission Strength"].default_value = 0
        tc = nt.nodes.new("ShaderNodeTexCoord")
        n1 = nt.nodes.new("ShaderNodeTexNoise"); n1.inputs["Scale"].default_value = 18; n1.inputs["Detail"].default_value = 6
        n2 = nt.nodes.new("ShaderNodeTexWave"); n2.wave_type = "RINGS"; n2.inputs["Scale"].default_value = 9; n2.inputs["Distortion"].default_value = 6
        mx = nt.nodes.new("ShaderNodeMath"); mx.operation = "ADD"
        nt.links.new(tc.outputs["Object"], n1.inputs["Vector"]); nt.links.new(tc.outputs["Object"], n2.inputs["Vector"])
        nt.links.new(n1.outputs["Fac"], mx.inputs[0]); nt.links.new(n2.outputs["Fac"], mx.inputs[1])
        bm = nt.nodes.new("ShaderNodeBump"); bm.inputs["Strength"].default_value = 0.22; bm.inputs["Distance"].default_value = 0.02
        nt.links.new(mx.outputs[0], bm.inputs["Height"]); nt.links.new(bm.outputs["Normal"], b.inputs["Normal"])
    tex = bpy.data.textures.new("hamur", "CLOUDS"); tex.noise_scale = 0.35
    for o in list(sc.objects):
        if o.type == "MESH" and o.get("karakter"):
            if not any(md.type == "SUBSURF" for md in o.modifiers):
                md = o.modifiers.new("s", "SUBSURF"); md.levels = md.render_levels = 1
            d = o.modifiers.new("d", "DISPLACE"); d.texture = tex; d.strength = 0.018; d.mid_level = 0.5
    cam.data.dof.use_dof = True; cam.data.dof.aperture_fstop = 1.4
    cam.data.dof.focus_distance = (cam.location - Vector((-0.55, 0.2, 2.0))).length
    w.node_tree.nodes["Background"].inputs[0].default_value = (*hex2("#ffe6c8"), 1)
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = 64; sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = 1080, 1920
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
sc.render.filepath = OUT
bpy.ops.render.render(write_still=True)
