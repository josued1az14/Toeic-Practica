# Genera todas las ilustraciones SVG del sitio: escenas de Part 1, práctica, lecciones e inicio.
# Uso: python3 scripts/generate-images.py
import os
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "images") + "/"
SKIN = ["#c68b62", "#8d5a3b", "#e0b48f", "#a86f4c"]
HAIR = ["#3a2a20", "#1f1a17", "#7a4b2a", "#2b2b2b"]

def svg(label, body, bg="#e9edf2"):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320" role="img" aria-label="{label}">\n<rect width="480" height="320" fill="{bg}"/>\n{body}\n</svg>\n'

def arm(x1, y1, x2, y2, color, skin, w=11):
    return (f'<path d="M{x1} {y1} L{x2} {y2}" stroke="{color}" stroke-width="{w}" stroke-linecap="round" fill="none"/>'
            f'<circle cx="{x2}" cy="{y2}" r="{w*0.55:.1f}" fill="{skin}"/>')

def head(x, y, skin, hair, long_hair=False, hat=None, back=False):
    if back:  # visto de espaldas
        return f'<circle cx="{x}" cy="{y}" r="17" fill="{hair}"/>' + (f'<path d="M{x-17} {y} q-3 22 4 30 l26 0 q7 -8 4 -30z" fill="{hair}"/>' if long_hair else "")
    s = f'<circle cx="{x}" cy="{y}" r="16" fill="{skin}"/>'
    s += f'<path d="M{x-17} {y-1} q1 -22 17 -20 q18 0 17 20 q-5 -10 -17 -11 q-12 1 -17 11z" fill="{hair}"/>'
    if long_hair:
        s += f'<path d="M{x-17} {y-2} q-5 24 3 32 l5 -28z" fill="{hair}"/><path d="M{x+17} {y-2} q5 24 -3 32 l-5 -28z" fill="{hair}"/>'
    if hat == "chef":
        s += f'<rect x="{x-14}" y="{y-34}" width="28" height="16" fill="#fff" stroke="#ccc"/><circle cx="{x-8}" cy="{y-36}" r="9" fill="#fff"/><circle cx="{x+8}" cy="{y-36}" r="9" fill="#fff"/><circle cx="{x}" cy="{y-40}" r="10" fill="#fff"/>'
    return s

def standing(x, fy, shirt, pants, skin, hair, arms, long_hair=False, hat=None, skirt=False):
    """Persona de pie; arms = lista de (hx, hy) para mano izquierda y derecha."""
    s = ""
    if skirt:
        s += f'<path d="M{x-17} {fy-75} L{x+17} {fy-75} L{x+22} {fy-40} L{x-22} {fy-40}z" fill="{pants}"/>'
        s += f'<rect x="{x-11}" y="{fy-42}" width="8" height="40" fill="{skin}"/><rect x="{x+3}" y="{fy-42}" width="8" height="40" fill="{skin}"/>'
    else:
        s += f'<rect x="{x-14}" y="{fy-78}" width="12" height="76" rx="4" fill="{pants}"/><rect x="{x+2}" y="{fy-78}" width="12" height="76" rx="4" fill="{pants}"/>'
    s += f'<rect x="{x-18}" y="{fy-6}" width="16" height="7" rx="3" fill="#2a2a2a"/><rect x="{x+2}" y="{fy-6}" width="16" height="7" rx="3" fill="#2a2a2a"/>'
    s += f'<rect x="{x-18}" y="{fy-136}" width="36" height="64" rx="12" fill="{shirt}"/>'
    (lx, ly), (rx, ry) = arms
    s += arm(x - 13, fy - 128, lx, ly, shirt, skin) + arm(x + 13, fy - 128, rx, ry, shirt, skin)
    s += head(x, fy - 152, skin, hair, long_hair, hat)
    return s

def seated(x, sy, shirt, pants, skin, hair, arms, face=1, long_hair=False, legs=True, back=False):
    """Persona sentada; sy = altura del asiento; face = 1 mira a la derecha, -1 a la izquierda."""
    s = ""
    if legs:
        s += f'<path d="M{x} {sy-6} L{x+face*44} {sy-6} L{x+face*44} {sy+58}" stroke="{pants}" stroke-width="15" fill="none" stroke-linejoin="round"/>'
        s += f'<rect x="{x+face*44-(0 if face>0 else 16)}" y="{sy+54}" width="16" height="7" rx="3" fill="#2a2a2a"/>'
    s += f'<rect x="{x-18}" y="{sy-72}" width="36" height="66" rx="12" fill="{shirt}"/>'
    (lx, ly), (rx, ry) = arms
    if not back:  # de espaldas no se ven las manos
        s += arm(x - 12, sy - 64, lx, ly, shirt, skin) + arm(x + 12, sy - 64, rx, ry, shirt, skin)
    s += head(x, sy - 88, skin, hair, long_hair, back=back)
    return s

def chair(x, sy, color="#3d4652", face=1):
    back = x - face * 22
    return (f'<rect x="{x-24}" y="{sy}" width="48" height="9" rx="3" fill="{color}"/>'
            f'<rect x="{back-5}" y="{sy-60}" width="10" height="66" rx="4" fill="{color}"/>'
            f'<rect x="{x-20}" y="{sy+9}" width="6" height="52" fill="{color}"/><rect x="{x+14}" y="{sy+9}" width="6" height="52" fill="{color}"/>')

scenes = {}

# ---------- Simulacro 2 ----------
tree = '<rect x="372" y="120" width="22" height="140" fill="#7a5a3c"/><circle cx="383" cy="105" r="62" fill="#7fae6e"/><circle cx="340" cy="130" r="38" fill="#8fbc7c"/><circle cx="425" cy="128" r="40" fill="#8fbc7c"/>'
bench = '<rect x="110" y="214" width="190" height="12" rx="3" fill="#8a6a4f"/><rect x="110" y="168" width="190" height="10" rx="3" fill="#8a6a4f"/><rect x="110" y="186" width="190" height="10" rx="3" fill="#8a6a4f"/><rect x="122" y="226" width="10" height="44" fill="#4b4b4b"/><rect x="278" y="226" width="10" height="44" fill="#4b4b4b"/>'
paper = '<rect x="190" y="132" width="70" height="56" fill="#f4f4f0" stroke="#bbb"/><g stroke="#9aa" stroke-width="3"><line x1="198" y1="146" x2="252" y2="146"/><line x1="198" y1="158" x2="252" y2="158"/><line x1="198" y1="170" x2="236" y2="170"/></g>'
scenes["l2-park"] = svg("A man reading a newspaper on a park bench",
    '<rect y="0" width="480" height="200" fill="#d7e8f3"/><rect y="200" width="480" height="120" fill="#a9c79a"/><path d="M0 285 Q240 250 480 290 L480 320 L0 320z" fill="#d9cdb4"/>'
    + tree + bench + seated(205, 214, "#2e6da4", "#3d3f47", SKIN[0], HAIR[1], [(196, 160), (250, 160)]) + paper, bg="#d7e8f3")

screen = '<rect x="150" y="24" width="190" height="120" fill="#2f3640" rx="4"/><rect x="158" y="32" width="174" height="104" fill="#f2f6fa"/><g fill="#2e6da4"><rect x="176" y="104" width="22" height="24"/><rect x="210" y="86" width="22" height="42"/><rect x="244" y="68" width="22" height="60"/><rect x="278" y="50" width="22" height="78"/></g>'
table = '<rect x="70" y="190" width="340" height="14" fill="#8a6a4f"/>'
people = "".join(f'<rect x="{x-26}" y="232" width="52" height="60" rx="6" fill="#3d4652"/>' for x in (150, 245, 340)) + (
          seated(150, 300, "#c0392b", "#333", SKIN[1], HAIR[0], [(136, 262), (164, 262)], legs=False, back=True)
          + seated(245, 300, "#27ae60", "#333", SKIN[2], HAIR[2], [(231, 262), (259, 262)], long_hair=True, legs=False, back=True)
          + seated(340, 300, "#34495e", "#333", SKIN[0], HAIR[3], [(326, 262), (354, 262)], legs=False, back=True))
scenes["l2-meeting"] = svg("People at a table looking at a screen",
    '<rect y="210" width="480" height="110" fill="#c9ced6"/>' + screen + table + people)

def shelf(x, w):
    s = f'<rect x="{x}" y="40" width="{w}" height="230" fill="#d5d0c6"/>'
    cols = ["#e74c3c", "#f39c12", "#27ae60", "#2980b9", "#8e44ad", "#16a085"]
    for i, y in enumerate([70, 125, 180, 235]):
        s += f'<rect x="{x}" y="{y+30}" width="{w}" height="6" fill="#8c8c8c"/>'
        for j in range(w // 18):
            s += f'<rect x="{x+4+j*18}" y="{y+2}" width="14" height="28" rx="2" fill="{cols[(i+j)%6]}"/>'
    return s
cart = ('<path d="M250 190 L340 190 L330 245 L262 245z" fill="none" stroke="#7f8c8d" stroke-width="5"/>'
        '<g stroke="#7f8c8d" stroke-width="3"><line x1="268" y1="190" x2="272" y2="245"/><line x1="290" y1="190" x2="292" y2="245"/><line x1="312" y1="190" x2="310" y2="245"/></g>'
        '<line x1="340" y1="190" x2="352" y2="172" stroke="#7f8c8d" stroke-width="5"/><line x1="258" y1="250" x2="335" y2="250" stroke="#7f8c8d" stroke-width="4"/>'
        '<circle cx="268" cy="262" r="8" fill="#333"/><circle cx="326" cy="262" r="8" fill="#333"/><rect x="270" y="205" width="22" height="30" fill="#f39c12"/><rect x="296" y="200" width="18" height="35" fill="#27ae60"/>')
scenes["l2-grocery"] = svg("A woman pushing a shopping cart in a grocery aisle",
    '<rect y="270" width="480" height="50" fill="#e6e1d6"/>' + shelf(10, 130) + shelf(340, 130) + cart
    + standing(385, 272, "#8e44ad", "#2c3e50", SKIN[2], HAIR[2], [(356, 174), (352, 176)], long_hair=True))

# ---------- Simulacro 3 ----------
tiles = "".join(f'<rect x="{x}" y="{y}" width="38" height="38" fill="none" stroke="#c9d3db"/>' for x in range(0, 480, 40) for y in range(0, 200, 40))
stove = ('<rect x="200" y="196" width="260" height="100" fill="#9aa4ae"/><rect x="200" y="186" width="260" height="12" fill="#5d6670"/>'
         '<rect x="226" y="214" width="90" height="62" rx="4" fill="#4b545e"/><rect x="340" y="214" width="90" height="62" rx="4" fill="#4b545e"/>'
         '<path d="M270 150 L340 150 L334 186 L276 186z" fill="#7f8c8d"/><rect x="262" y="146" width="86" height="8" rx="3" fill="#636e72"/>'
         '<path d="M290 138 q-8 -14 0 -26 M308 138 q-8 -14 0 -26 M326 138 q-8 -14 0 -26" stroke="#b7c3cc" stroke-width="4" fill="none"/>'
         '<line x1="300" y1="168" x2="246" y2="112" stroke="#8a6a4f" stroke-width="6"/>')
scenes["l3-kitchen"] = svg("A chef stirring a pot on a stove",
    '<rect width="480" height="320" fill="#eef2f5"/>' + tiles + '<rect y="290" width="480" height="30" fill="#b8b2a7"/>'
    + standing(150, 296, "#ffffff", "#2d3436", SKIN[3], HAIR[1], [(118, 210), (246, 114)], hat="chef") + stove)

def rtable(x):
    return (f'<rect x="{x-6}" y="222" width="12" height="70" fill="#6f543e"/><rect x="{x-30}" y="288" width="60" height="7" fill="#6f543e"/>'
            f'<ellipse cx="{x}" cy="218" rx="70" ry="16" fill="#f6f3ee" stroke="#d0c8bb"/>'
            f'<ellipse cx="{x-30}" cy="216" rx="15" ry="5" fill="#fff" stroke="#bbb"/><ellipse cx="{x+30}" cy="216" rx="15" ry="5" fill="#fff" stroke="#bbb"/>'
            f'<path d="M{x-8} 186 L{x-2} 186 L{x-4} 204 z" fill="#d6eaf8" stroke="#aac"/><path d="M{x+4} 186 L{x+10} 186 L{x+8} 204 z" fill="#d6eaf8" stroke="#aac"/>'
            f'<rect x="{x-50}" y="240" width="10" height="55" fill="#8a6a4f"/><rect x="{x+40}" y="240" width="10" height="55" fill="#8a6a4f"/>'
            f'<rect x="{x-56}" y="200" width="10" height="40" rx="3" fill="#8a6a4f"/><rect x="{x+46}" y="200" width="10" height="40" rx="3" fill="#8a6a4f"/>')
scenes["l3-restaurant"] = svg("Tables set for a meal in an empty restaurant",
    '<rect width="480" height="320" fill="#efe6da"/><rect y="292" width="480" height="28" fill="#a58b6f"/>'
    '<g fill="#f7d794"><circle cx="120" cy="60" r="14"/><circle cx="360" cy="60" r="14"/></g><g stroke="#555" stroke-width="2"><line x1="120" y1="0" x2="120" y2="46"/><line x1="360" y1="0" x2="360" y2="46"/></g>'
    '<rect x="200" y="50" width="80" height="60" fill="#d7e8f3" stroke="#8a6a4f" stroke-width="5"/>'
    + rtable(120) + rtable(360))

ladder = ('<g stroke="#b9770e" stroke-width="7" stroke-linecap="round"><line x1="200" y1="300" x2="250" y2="120"/><line x1="300" y1="300" x2="250" y2="120"/></g>'
          '<g stroke="#b9770e" stroke-width="5">' + "".join(f'<line x1="{200+ (300-y)*50/180:.0f}" y1="{y}" x2="{300-(300-y)*50/180:.0f}" y2="{y}"/>' for y in [270, 230, 190, 150]) + '</g>')
scenes["l3-ladder"] = svg("A man standing on a ladder changing a light bulb",
    '<rect width="480" height="320" fill="#eceff1"/><rect width="480" height="22" fill="#cfd8dc"/><rect y="300" width="480" height="20" fill="#b0bec5"/>'
    '<line x1="290" y1="22" x2="290" y2="34" stroke="#555" stroke-width="3"/><path d="M276 34 L304 34 L298 46 L282 46z" fill="#7f8c8d"/><circle cx="290" cy="54" r="9" fill="#fff6c2" stroke="#d4ac0d"/>'
    + ladder + standing(250, 192, "#e67e22", "#34495e", SKIN[1], HAIR[0], [(222, 150), (285, 58)]))

# ---------- Simulacro 4 ----------
bus = ('<rect x="160" y="90" width="300" height="160" rx="14" fill="#2e86c1"/><rect x="160" y="210" width="300" height="10" fill="#1b4f72"/>'
       + "".join(f'<rect x="{x}" y="108" width="50" height="50" rx="4" fill="#d6eaf8"/>' for x in [250, 310, 370])
       + '<rect x="176" y="108" width="54" height="134" rx="4" fill="#1b4f72"/><rect x="182" y="114" width="42" height="122" fill="#aed6f1"/>'
       + '<circle cx="230" cy="254" r="22" fill="#2c2c2c"/><circle cx="230" cy="254" r="9" fill="#999"/><circle cx="400" cy="254" r="22" fill="#2c2c2c"/><circle cx="400" cy="254" r="9" fill="#999"/>')
scenes["l4-bus"] = svg("People getting on a bus",
    '<rect width="480" height="320" fill="#dfe9f1"/><rect y="250" width="480" height="70" fill="#9aa1a9"/><rect y="270" width="480" height="6" fill="#f4f4f4"/>'
    + bus + standing(202, 242, "#c0392b", "#2c3e50", SKIN[0], HAIR[1], [(190, 190), (216, 150)])
    + standing(128, 276, "#27ae60", "#34495e", SKIN[2], HAIR[2], [(116, 200), (142, 200)], long_hair=True, skirt=True)
    + standing(62, 276, "#f39c12", "#2c3e50", SKIN[3], HAIR[3], [(50, 200), (76, 200)]))

def pot(x, color, leaves):
    s = f'<path d="M{x-24} 210 L{x+24} 210 L{x+18} 250 L{x-18} 250z" fill="{color}"/>'
    for (dx, dy, r) in leaves:
        s += f'<ellipse cx="{x+dx}" cy="{210+dy}" rx="{r}" ry="{r*0.5}" fill="#4f8a4b" transform="rotate({dx*2} {x+dx} {210+dy})"/>'
    return s
scenes["l4-plants"] = svg("Potted plants placed on a windowsill",
    '<rect width="480" height="320" fill="#f1ede6"/><rect x="60" y="30" width="360" height="200" fill="#cfe6f5" stroke="#7a8796" stroke-width="10"/>'
    '<line x1="240" y1="30" x2="240" y2="230" stroke="#7a8796" stroke-width="7"/><ellipse cx="150" cy="80" rx="40" ry="14" fill="#fff"/>'
    '<rect x="40" y="248" width="400" height="16" fill="#d0c4b0"/><rect y="264" width="480" height="56" fill="#e2dccf"/>'
    + pot(130, "#c0623b", [(-10, -22, 18), (12, -26, 18), (0, -44, 14)]) + pot(240, "#3f6f9e", [(-14, -18, 14), (14, -18, 14), (-6, -38, 16), (8, -50, 12)])
    + pot(350, "#c0623b", [(0, -30, 22), (-16, -14, 14), (16, -14, 14)]))

scenes["l4-carry"] = svg("A man carrying a box down a hallway",
    '<rect width="480" height="320" fill="#ece8e1"/><path d="M0 270 L480 270 L480 320 L0 320z" fill="#c8bfae"/>'
    + "".join(f'<rect x="{x}" y="100" width="70" height="170" fill="#a9835d"/><circle cx="{x+58}" cy="190" r="5" fill="#f1c40f"/>' for x in [40, 370])
    + '<rect x="190" y="60" width="100" height="10" fill="#d0c8bb"/>'
    + standing(240, 286, "#16a085", "#2c3e50", SKIN[1], HAIR[1], [(218, 186), (262, 186)])
    + '<rect x="200" y="150" width="80" height="60" fill="#c99a63" stroke="#8c6a42" stroke-width="2"/><rect x="232" y="150" width="16" height="60" fill="#e2c49a"/>'
    + '<circle cx="207" cy="186" r="6" fill="' + SKIN[1] + '"/><circle cx="273" cy="186" r="6" fill="' + SKIN[1] + '"/>')

# ---------- Simulacro 5 ----------
board = ('<rect x="200" y="40" width="250" height="160" fill="#ffffff" stroke="#9aa4ae" stroke-width="6"/><rect x="200" y="198" width="250" height="8" fill="#9aa4ae"/>'
         '<line x1="224" y1="180" x2="430" y2="180" stroke="#555" stroke-width="3"/><line x1="224" y1="60" x2="224" y2="180" stroke="#555" stroke-width="3"/>'
         '<g fill="#e67e22"><rect x="246" y="140" width="28" height="40"/><rect x="290" y="118" width="28" height="62"/><rect x="334" y="98" width="28" height="82"/><rect x="378" y="74" width="28" height="106"/></g>')
scenes["l5-presentation"] = svg("A woman pointing at a chart on a board",
    '<rect width="480" height="320" fill="#eef1f4"/><rect y="290" width="480" height="30" fill="#c9ced6"/>' + board
    + standing(130, 292, "#2e6da4", "#2c3e50", SKIN[2], HAIR[0], [(116, 210), (238, 120)], long_hair=True, skirt=True))

scenes["l5-desk"] = svg("Documents, a laptop, and glasses on a desk",
    '<rect width="480" height="320" fill="#e8ecef"/><rect x="40" y="200" width="400" height="16" fill="#8a6a4f"/><rect x="60" y="216" width="14" height="90" fill="#6f543e"/><rect x="406" y="216" width="14" height="90" fill="#6f543e"/>'
    '<rect x="90" y="188" width="130" height="12" rx="3" fill="#4a5361"/><rect x="96" y="184" width="118" height="6" rx="2" fill="#2f3640"/>'
    '<g fill="#fdfdfb" stroke="#bbb"><rect x="250" y="186" width="90" height="14"/><rect x="246" y="176" width="90" height="12" transform="rotate(-3 290 182)"/><rect x="252" y="166" width="90" height="12" transform="rotate(2 296 172)"/></g>'
    '<g fill="none" stroke="#2c3e50" stroke-width="3"><circle cx="370" cy="192" r="8"/><circle cx="392" cy="192" r="8"/><line x1="378" y1="192" x2="384" y2="192"/></g>'
    '<rect x="402" y="194" width="30" height="6" fill="#555"/><line x1="417" y1="194" x2="404" y2="120" stroke="#555" stroke-width="5"/><path d="M386 100 L430 112 L416 132 L380 122z" fill="#f4d03f"/>')

flowers = "".join(f'<line x1="{x}" y1="270" x2="{x}" y2="{230+(x%3)*8}" stroke="#4f8a4b" stroke-width="4"/><circle cx="{x}" cy="{226+(x%3)*8}" r="9" fill="{c}"/>'
                  for x, c in zip(range(250, 470, 24), ["#e74c3c", "#f1c40f", "#9b59b6", "#e67e22", "#e74c3c", "#f1c40f", "#9b59b6", "#e67e22", "#e74c3c", "#f1c40f"]))
can = ('<path d="M178 168 L226 168 L222 206 L182 206z" fill="#16a085"/><path d="M226 176 L268 150" stroke="#16a085" stroke-width="8"/>'
       '<path d="M178 178 q-14 4 -6 20" stroke="#16a085" stroke-width="5" fill="none"/>'
       '<g fill="#5dade2"><circle cx="274" cy="164" r="3"/><circle cx="282" cy="180" r="3"/><circle cx="270" cy="190" r="3"/><circle cx="288" cy="200" r="3"/><circle cx="278" cy="212" r="3"/></g>')
scenes["l5-garden"] = svg("A man watering plants in a garden",
    '<rect width="480" height="320" fill="#d7e8f3"/><rect y="250" width="480" height="70" fill="#8fbc7c"/><rect x="236" y="262" width="244" height="22" fill="#7a5a3c"/>'
    + flowers + standing(130, 290, "#c0392b", "#34495e", SKIN[0], HAIR[3], [(180, 176), (200, 176)]) + can, bg="#d7e8f3")


# ---------- Práctica Part 1 ----------
def car(x, y, color):
    return (f'<rect x="{x}" y="{y+18}" width="96" height="30" rx="8" fill="{color}"/>'
            f'<path d="M{x+18} {y+18} L{x+30} {y} L{x+68} {y} L{x+82} {y+18}z" fill="{color}"/>'
            f'<path d="M{x+33} {y+4} L{x+48} {y+4} L{x+48} {y+17} L{x+26} {y+17}z" fill="#d6eaf8"/><path d="M{x+52} {y+4} L{x+66} {y+4} L{x+75} {y+17} L{x+52} {y+17}z" fill="#d6eaf8"/>'
            f'<circle cx="{x+22}" cy="{y+48}" r="10" fill="#2c2c2c"/><circle cx="{x+74}" cy="{y+48}" r="10" fill="#2c2c2c"/>')

office_bg = '<rect width="480" height="320" fill="#eceff3"/><rect y="270" width="480" height="50" fill="#c9ced6"/><rect x="360" y="60" width="80" height="110" fill="#d7e8f3" stroke="#7a8796" stroke-width="5"/>'
plant = '<path d="M60 270 L84 270 L80 238 L64 238z" fill="#c0623b"/><ellipse cx="66" cy="222" rx="12" ry="20" fill="#4f8a4b"/><ellipse cx="80" cy="218" rx="10" ry="22" fill="#5e9c58"/>'
scenes["pr1-handshake"] = svg("Two people shaking hands in an office",
    office_bg + plant + standing(190, 276, "#34495e", "#2c3e50", SKIN[0], HAIR[1], [(178, 200), (238, 172)])
    + standing(290, 276, "#c0392b", "#2c3e50", SKIN[2], HAIR[2], [(242, 172), (302, 200)], long_hair=True, skirt=True))

lot = '<rect width="480" height="320" fill="#dfe9f1"/><rect y="90" width="480" height="230" fill="#9aa1a9"/>' + "".join(f'<rect x="{x}" y="100" width="4" height="70" fill="#f4f4f4"/><rect x="{x}" y="215" width="4" height="70" fill="#f4f4f4"/>' for x in range(20, 480, 110))
cols = ["#c0392b", "#2e86c1", "#f4f4f4", "#27ae60", "#7f8c8d", "#f39c12", "#2c3e50", "#8e44ad"]
scenes["pr1-parking"] = svg("Cars parked in rows in a parking lot",
    lot + "".join(car(32 + i * 110, 112, cols[i]) for i in range(4)) + "".join(car(32 + i * 110, 226, cols[i + 4]) for i in range(4)))

scenes["pr1-menu"] = svg("A woman reading a menu at a restaurant table",
    '<rect width="480" height="320" fill="#efe6da"/><rect y="292" width="480" height="28" fill="#a58b6f"/><g fill="#f7d794"><circle cx="360" cy="60" r="14"/></g><line x1="360" y1="0" x2="360" y2="46" stroke="#555" stroke-width="2"/>'
    + chair(170, 220, face=1) + seated(170, 220, "#16a085", "#2c3e50", SKIN[1], HAIR[0], [(214, 160), (232, 170)], long_hair=True)
    + '<rect x="206" y="128" width="46" height="62" rx="3" fill="#7b2d26"/><rect x="211" y="134" width="36" height="50" fill="#f6f1e7"/><g stroke="#b9a" stroke-width="2"><line x1="215" y1="144" x2="243" y2="144"/><line x1="215" y1="154" x2="243" y2="154"/><line x1="215" y1="164" x2="236" y2="164"/></g>'
    + '<ellipse cx="320" cy="208" rx="90" ry="14" fill="#f6f3ee" stroke="#d0c8bb"/><rect x="314" y="218" width="12" height="74" fill="#6f543e"/><path d="M300 178 L310 178 L308 204 L302 204z" fill="#d6eaf8" stroke="#aac"/><ellipse cx="345" cy="204" rx="18" ry="5" fill="#fff" stroke="#bbb"/>')

books = ""
bc = ["#c0392b", "#2e86c1", "#27ae60", "#f39c12", "#8e44ad", "#16a085", "#7f8c8d", "#d35400"]
for row, y in enumerate([60, 130, 200]):
    x = 30
    i = row
    while x < 440:
        w = 12 + (i * 7) % 10
        h = 50 + (i * 13) % 14
        books += f'<rect x="{x}" y="{y + 62 - h}" width="{w}" height="{h}" fill="{bc[i % 8]}"/>'
        x += w + 2
        i += 1
scenes["pr1-library"] = svg("Books arranged on library shelves",
    '<rect width="480" height="320" fill="#efe9df"/><rect x="20" y="40" width="440" height="250" fill="#8a6a4f"/><rect x="26" y="46" width="428" height="238" fill="#6f543e"/>'
    + books + "".join(f'<rect x="20" y="{y}" width="440" height="8" fill="#a07c5a"/>' for y in [122, 192, 262]) + '<rect y="290" width="480" height="30" fill="#c8bfae"/>')

scenes["pr1-phone"] = svg("A man talking on the phone by a window",
    '<rect width="480" height="320" fill="#eceff3"/><rect y="280" width="480" height="40" fill="#c9ced6"/><rect x="230" y="40" width="200" height="160" fill="#cfe6f5" stroke="#7a8796" stroke-width="8"/><line x1="330" y1="40" x2="330" y2="200" stroke="#7a8796" stroke-width="6"/>'
    + '<rect x="250" y="120" width="30" height="80" fill="#b9c6d3"/><rect x="290" y="90" width="26" height="110" fill="#aab8c6"/><rect x="350" y="110" width="34" height="90" fill="#b9c6d3"/>'
    + standing(170, 286, "#2e6da4", "#2c3e50", SKIN[3], HAIR[1], [(156, 206), (186, 136)]) + '<rect x="181" y="118" width="10" height="20" rx="2" fill="#222"/>')

scaffold = ('<rect width="480" height="320" fill="#dfe9f1"/><rect y="270" width="480" height="50" fill="#b7a58b"/><rect x="250" y="40" width="210" height="230" fill="#c9b8a0"/>'
            + "".join(f'<rect x="{x}" y="40" width="6" height="230" fill="#7f8c8d"/>' for x in [250, 320, 390, 454])
            + "".join(f'<rect x="250" y="{y}" width="210" height="6" fill="#7f8c8d"/>' for y in [100, 170, 240]))
worker = standing(150, 286, "#e67e22", "#34495e", SKIN[0], HAIR[1], [(136, 206), (172, 150)])
helmet = '<path d="M132 136 q18 -30 36 0z" fill="#f1c40f"/><rect x="128" y="133" width="44" height="6" rx="2" fill="#f1c40f"/>'
scenes["pr1-construction"] = svg("A construction worker carrying a board on his shoulder",
    scaffold + worker + helmet + '<rect x="40" y="152" width="250" height="12" rx="2" fill="#c8a165" transform="rotate(-3 150 158)"/>' + '<circle cx="172" cy="156" r="6" fill="' + SKIN[0] + '"/>')

water = '<rect width="480" height="320" fill="#d7e8f3"/><rect y="150" width="480" height="170" fill="#5d9cc7"/>' + "".join(f'<path d="M{x} {y} q10 -6 20 0" stroke="#8fc0e0" stroke-width="3" fill="none"/>' for x, y in [(40, 200), (120, 260), (300, 230), (400, 290), (220, 300)])
dock = '<rect x="0" y="150" width="480" height="26" fill="#8a6a4f"/>' + "".join(f'<rect x="{x}" y="176" width="10" height="40" fill="#6f543e"/>' for x in range(30, 480, 90))
def boat(x, color):
    return (f'<path d="M{x} 214 L{x+130} 214 L{x+110} 250 L{x+18} 250z" fill="{color}"/><rect x="{x+40}" y="196" width="50" height="18" rx="3" fill="#f4f4f4"/>'
            f'<line x1="{x+128}" y1="216" x2="{x+150}" y2="176" stroke="#5a4632" stroke-width="2"/>')
scenes["pr1-dock"] = svg("Boats tied up at a dock",
    water + dock + boat(40, "#c0392b") + boat(270, "#f4f4f4") + '<ellipse cx="100" cy="70" rx="44" ry="14" fill="#fff"/>')

scenes["pr1-pouring"] = svg("A woman pouring water into a glass",
    '<rect width="480" height="320" fill="#eef2f5"/><rect x="200" y="200" width="280" height="16" fill="#8a6a4f"/><rect x="200" y="216" width="280" height="104" fill="#a07c5a"/>'
    + standing(150, 312, "#9b59b6", "#2c3e50", SKIN[2], HAIR[2], [(200, 168), (214, 150)], long_hair=True)
    + '<path d="M206 130 L246 130 L250 176 L202 176z" fill="#d6eaf8" stroke="#7fa7c6" stroke-width="3"/><path d="M246 136 L262 128" stroke="#7fa7c6" stroke-width="4"/>'
    + '<path d="M262 128 Q270 150 268 182" stroke="#5dade2" stroke-width="4" fill="none"/><path d="M256 182 L282 182 L279 200 L259 200z" fill="#d6eaf8" stroke="#7fa7c6" stroke-width="2"/><rect x="260" y="190" width="18" height="9" fill="#5dade2"/>')

# ---------- Inicio ----------
scenes["hero"] = svg("A student with headphones studying English for the TOEIC test",
    '<rect width="480" height="320" fill="#e8f0fb"/><circle cx="390" cy="70" r="46" fill="#d4e4f7"/><rect y="252" width="480" height="68" fill="#c9d6e6"/>'
    + '<rect x="40" y="50" width="120" height="80" rx="8" fill="#fff" stroke="#c9d6e6" stroke-width="3"/><text x="100" y="86" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#1e4e8c">990</text><text x="100" y="110" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" fill="#5b6b80">TOEIC score</text>'
    + '<rect x="180" y="206" width="270" height="12" rx="3" fill="#8a6a4f"/><rect x="196" y="218" width="10" height="34" fill="#6f543e"/><rect x="424" y="218" width="10" height="34" fill="#6f543e"/>'
    + chair(250, 210, face=1) + seated(250, 210, "#1e4e8c", "#2c3e50", SKIN[0], HAIR[1], [(300, 196), (318, 196)])
    + '<path d="M232 120 q18 -26 36 0" stroke="#222" stroke-width="5" fill="none"/><rect x="228" y="118" width="9" height="16" rx="3" fill="#222"/><rect x="263" y="118" width="9" height="16" rx="3" fill="#222"/>'
    + '<path d="M300 204 L350 204 L344 176 L306 176z" fill="#4a5361"/><rect x="295" y="202" width="62" height="5" rx="2" fill="#2f3640"/>'
    + '<rect x="370" y="186" width="56" height="20" rx="2" fill="#c0392b"/><rect x="374" y="168" width="48" height="18" rx="2" fill="#27ae60"/><rect x="372" y="152" width="52" height="16" rx="2" fill="#f39c12"/>'
    )

# ---------- Diagramas de lecciones ----------
F = 'font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif"'
def t(x, y, text, size=14, weight=400, color="#1f2a37", anchor="middle"):
    return f'<text x="{x}" y="{y}" {F} font-size="{size}" font-weight="{weight}" fill="{color}" text-anchor="{anchor}">{text}</text>'
def pill(x, y, w, h, fill, text, color="#fff", size=13):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{h/2}" fill="{fill}"/>' + t(x + w / 2, y + h / 2 + size / 3, text, size, 600, color)
def diagram(label, body, h=320):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 {h}" role="img" aria-label="{label}">\n<rect width="640" height="{h}" rx="16" fill="#f6f8fb"/>\n{body}\n</svg>\n'

BLUE, ORANGE, GREEN, PURPLE, RED = "#2e6da4", "#e67e22", "#27ae60", "#8e44ad", "#c0392b"

scenes["lesson-tenses"] = diagram("Timeline of English verb tenses",
    '<line x1="40" y1="160" x2="600" y2="160" stroke="#94a3b8" stroke-width="4"/><path d="M600 150 L620 160 L600 170z" fill="#94a3b8"/>'
    + '<circle cx="320" cy="160" r="12" fill="' + RED + '"/>' + t(320, 196, "NOW", 15, 700, RED)
    + t(150, 40, "PASADO", 13, 700, "#64748b") + t(490, 40, "FUTURO", 13, 700, "#64748b")
    + pill(60, 60, 180, 30, BLUE, "Past simple") + t(150, 112, "yesterday · last week · ago", 13)
    + '<rect x="200" y="140" width="120" height="10" rx="5" fill="' + PURPLE + '"/>' + pill(170, 224, 160, 30, PURPLE, "Present perfect") + t(250, 274, "since 2019 · for 3 years · already", 13)
    + pill(250, 104, 140, 30, RED, "Present cont.") + t(320, 128, "", 1)
    + pill(400, 60, 180, 30, GREEN, "Future (will)") + t(490, 112, "tomorrow · next month · soon", 13)
    + pill(410, 224, 180, 30, ORANGE, "Future perfect") + t(500, 274, "by Friday · by the time…", 13)
    + t(320, 306, "Busca la palabra pista: ella decide el tiempo verbal.", 13, 600, "#334155"))

scenes["lesson-prepositions"] = diagram("At, on, in and by versus until",
    "".join(
        f'<rect x="{x}" y="30" width="180" height="150" rx="12" fill="#fff" stroke="#cbd5e1"/>' + pill(x + 50, 42, 80, 28, c, w, size=15)
        + t(x + 90, 104, a, 14, 600) + t(x + 90, 128, b, 13, 400, "#475569") + t(x + 90, 156, e, 13, 400, "#475569")
        for x, c, w, a, b, e in [(30, BLUE, "AT", "hora exacta / punto", "at 3 P.M.", "at the front desk"),
                                  (230, GREEN, "ON", "días / superficie", "on Monday, on May 5", "on the shelf"),
                                  (430, ORANGE, "IN", "mes, año / dentro", "in June, in 2025", "in the office")])
    + t(40, 214, "by Friday", 14, 700, PURPLE, "start") + '<line x1="140" y1="210" x2="420" y2="210" stroke="#cbd5e1" stroke-width="3"/><circle cx="300" cy="210" r="8" fill="' + PURPLE + '"/><line x1="420" y1="196" x2="420" y2="224" stroke="' + PURPLE + '" stroke-width="4"/>' + t(440, 214, "entregar antes (una vez)", 13, 400, "#475569", "start")
    + t(40, 264, "until Friday", 14, 700, RED, "start") + '<rect x="140" y="254" width="280" height="12" rx="6" fill="' + RED + '"/><line x1="420" y1="246" x2="420" y2="274" stroke="' + RED + '" stroke-width="4"/>' + t(440, 264, "algo que dura hasta ahí", 13, 400, "#475569", "start")
    + t(320, 304, "within 30 days = dentro del plazo · during the meeting = en el transcurso", 13, 600, "#334155"))

boxes = [(30, 24, GREEN, "decision", "sustantivo · -tion", "the ___ of the board"),
         (430, 24, ORANGE, "decisive", "adjetivo · -ive", "a ___ leader"),
         (30, 220, PURPLE, "decisively", "adverbio · -ly", "she acted ___"),
         (430, 220, RED, "decided", "participio / adjetivo", "was ___ yesterday")]
scenes["lesson-wordforms"] = diagram("Word family: decide, decision, decisive, decisively",
    "".join(f'<line x1="320" y1="152" x2="{x + (180 if x < 320 else 0)}" y2="{y + 38}" stroke="#cbd5e1" stroke-width="3"/>' for x, y, *_ in boxes)
    + pill(230, 130, 180, 44, BLUE, "decide (verbo)", size=16)
    + "".join(
        f'<rect x="{x}" y="{y}" width="180" height="76" rx="12" fill="#fff" stroke="{c}" stroke-width="2"/>'
        + t(x + 90, y + 26, w, 15, 700, c) + t(x + 90, y + 48, k, 12, 500, "#475569") + t(x + 90, y + 66, ex, 12, 400, "#64748b")
        for x, y, c, w, k, ex in boxes)
    + t(320, 322, "Mira las palabras alrededor del espacio", 13, 600, "#334155"), h=336)

scenes["lesson-comparatives"] = diagram("Comparative and superlative bars",
    "".join(f'<rect x="{x}" y="{260 - h}" width="120" height="{h}" rx="8" fill="{c}"/>' + t(x + 60, 284, w, 16, 700) + t(x + 60, 252 - h, s, 13, 500, "#475569")
            for x, h, c, w, s in [(70, 80, "#93c5fd", "fast", "adjetivo"), (260, 140, BLUE, "faster (than)", "2 cosas"), (450, 200, "#1e3a8a", "the fastest", "3 o más")])
    + t(320, 312, "much faster ✓ · very faster ✗ · as fast as = igual de rápido", 13, 600, "#334155"))

def doc(x, y, c):
    return f'<rect x="{x}" y="{y}" width="54" height="70" rx="6" fill="#fff" stroke="{c}" stroke-width="2"/>' + "".join(f'<line x1="{x+10}" y1="{y+16+i*12}" x2="{x+44}" y2="{y+16+i*12}" stroke="#cbd5e1" stroke-width="3"/>' for i in range(4))
scenes["lesson-part7"] = diagram("Part 7: single, double and triple passages",
    "".join(f'<rect x="{x}" y="30" width="180" height="230" rx="14" fill="#fff" stroke="#e2e8f0"/>' + t(x + 90, 62, w, 16, 700, c) + "".join(doc(x + 90 - n * 30 + i * 60 + 3, 90, c) for i in range(n)) + t(x + 90, 196, q, 13, 600) + t(x + 90, 220, d, 12, 400, "#64748b")
            for x, w, n, c, q, d in [(30, "Simples", 1, BLUE, "29 preguntas", "1 texto, 2–4 preguntas"), (230, "Dobles", 2, ORANGE, "10 preguntas", "2 textos, 5 preguntas"), (430, "Triples", 3, PURPLE, "15 preguntas", "3 textos, 5 preguntas")])
    + t(320, 296, "En dobles y triples, 1–2 preguntas exigen cruzar datos entre textos.", 13, 600, "#334155"))

scenes["lesson-time"] = diagram("How to split the 75 minutes of the Reading test",
    t(320, 50, "Reading: 75 minutos para 100 preguntas", 17, 700)
    + "".join(f'<rect x="{x}" y="90" width="{w}" height="60" fill="{c}"/>' + t(x + w / 2, 126, lab, 14, 700, "#fff") + t(x + w / 2, 180, sub, 13, 500, "#475569")
              for x, w, c, lab, sub in [(40, 75, BLUE, "P5", "10 min"), (115, 60, GREEN, "P6", "8 min"), (175, 395, PURPLE, "Part 7", "55 min"), (570, 30, "#94a3b8", "", "2")])
    + t(320, 230, "Part 5: ~20 s por pregunta → ganas tiempo para Part 7", 14, 600, "#334155")
    + t(320, 262, "Nunca dejes respuestas en blanco: no se resta por error.", 14, 600, RED))

scenes["lesson-part34"] = diagram("Where the answers are in Part 3 and Part 4 audio",
    "".join(f'<rect x="{40 + i * 4}" y="{120 - (i * 37 % 50)}" width="3" height="{2 * (i * 37 % 50) + 10}" fill="#94a3b8"/>' for i in range(140))
    + "".join(f'<rect x="{x}" y="200" width="180" height="90" rx="12" fill="#fff" stroke="{c}" stroke-width="2"/>' + t(x + 90, 228, a, 14, 700, c) + t(x + 90, 252, b, 12, 500, "#475569") + t(x + 90, 272, d, 12, 400, "#64748b")
              for x, c, a, b, d in [(30, BLUE, "Inicio", "tema · lugar · quién", "pregunta 1"), (230, ORANGE, "Centro", "problema · detalles", "pregunta 2"), (430, GREEN, "Final", "qué hará · qué pide", "pregunta 3")])
    + t(320, 40, "Las 3 respuestas aparecen en orden", 16, 700))

scenes["lesson-connectors"] = diagram("Connectors followed by a clause or by a noun",
    '<rect x="30" y="30" width="280" height="250" rx="14" fill="#fff" stroke="' + BLUE + '" stroke-width="2"/><rect x="330" y="30" width="280" height="250" rx="14" fill="#fff" stroke="' + ORANGE + '" stroke-width="2"/>'
    + t(170, 64, "+ oración (sujeto + verbo)", 15, 700, BLUE) + t(470, 64, "+ sustantivo / -ing", 15, 700, ORANGE)
    + "".join(t(170, 100 + i * 28, w, 14, 500) for i, w in enumerate(["although · even though", "because · since", "while · when · once", "if · unless"]))
    + "".join(t(470, 100 + i * 28, w, 14, 500) for i, w in enumerate(["despite · in spite of", "because of · due to", "during · before · after", "in case of"]))
    + t(170, 240, "Although it rained, …", 13, 600, "#475569") + t(470, 240, "Despite the rain, …", 13, 600, "#475569"))

scenes["lesson-passive"] = diagram("Active and passive voice",
    t(320, 50, "Activa → Pasiva", 17, 700)
    + pill(60, 80, 160, 34, BLUE, "The manager", size=14) + pill(240, 80, 140, 34, GREEN, "approved", size=14) + pill(400, 80, 180, 34, ORANGE, "the plan.", size=14)
    + '<path d="M320 130 L320 170" stroke="#94a3b8" stroke-width="4"/><path d="M310 162 L320 178 L330 162z" fill="#94a3b8"/>'
    + pill(40, 190, 150, 34, ORANGE, "The plan", size=14) + pill(200, 190, 200, 34, GREEN, "was approved", size=14) + pill(410, 190, 200, 34, "#94a3b8", "(by the manager).", size=14)
    + t(320, 270, "be + participio · el sujeto recibe la acción", 14, 600, "#334155"))

scenes["lesson-part2"] = diagram("Question words and the answer they need",
    "".join(pill(60, 40 + i * 48, 130, 34, c, q, size=15) + f'<path d="M200 {57 + i * 48} L250 {57 + i * 48}" stroke="#94a3b8" stroke-width="3"/>' + t(262, 63 + i * 48, a, 15, 600, "#1f2a37", "start")
            for i, (q, c, a) in enumerate([("Where…?", BLUE, "un lugar: In the lobby."), ("When…?", GREEN, "un tiempo: After lunch."), ("Who…?", ORANGE, "una persona: Ms. Lee."), ("Why…?", PURPLE, "una razón: Because… / To…"), ("Why don't we…?", RED, "¡sugerencia! Sure / Good idea.")])))

scenes["lesson-plan"] = diagram("Four-week study plan",
    "".join(f'<rect x="{x}" y="40" width="135" height="240" rx="14" fill="#fff" stroke="{c}" stroke-width="2"/>' + pill(x + 22, 54, 90, 28, c, w, size=13) + "".join(t(x + 67, 116 + j * 26, line, 12, 500, "#334155") for j, line in enumerate(lines))
            for x, c, w, lines in [(25, BLUE, "Semana 1", ["Simulacro 1", "Part 1, 2 y 5", "Práctica"]),
                                   (180, GREEN, "Semana 2", ["Gramática", "Vocabulario", "Simulacro 2"]),
                                   (335, ORANGE, "Semana 3", ["Part 3, 4, 6, 7", "Modo práctica", "Simulacro 3"]),
                                   (490, PURPLE, "Semana 4", ["Simulacros 4–5", "Con cronómetro", "Repasar errores"])])
    + t(320, 306, "Aprender → practicar → medir → corregir", 14, 700, "#334155"))


# ---------- Más diagramas de gramática ----------
scenes["lesson-pronouns"] = diagram("Where each pronoun goes in a sentence",
    "".join(pill(30 + i * 122, 34, 112, 30, c, w, size=13) + t(86 + i * 122, 88, ex1, 12, 600) + t(86 + i * 122, 110, ex2, 12, 400, "#475569")
            for i, (w, c, ex1, ex2) in enumerate([("Sujeto", BLUE, "they", "They called."), ("Objeto", GREEN, "them", "Call them."),
                                                    ("Posesivo + sust.", ORANGE, "their", "their office"), ("Posesivo solo", PURPLE, "theirs", "It's theirs."),
                                                    ("Reflexivo", RED, "themselves", "by themselves")]))
    + '<rect x="40" y="150" width="560" height="120" rx="14" fill="#fff" stroke="#e2e8f0"/>'
    + t(320, 182, "The company changed ___ logo.", 18, 600) + pill(250, 204, 140, 34, ORANGE, "its ✓", size=15)
    + t(320, 258, "its = posesivo · it's = it is", 13, 500, "#64748b") + t(320, 304, "Antes de un sustantivo → posesivo", 14, 700, "#334155"))

scenes["lesson-gerund"] = diagram("Verbs followed by -ing or by to + verb",
    '<rect x="30" y="30" width="280" height="200" rx="14" fill="#fff" stroke="' + GREEN + '" stroke-width="2"/><rect x="330" y="30" width="280" height="200" rx="14" fill="#fff" stroke="' + BLUE + '" stroke-width="2"/>'
    + t(170, 62, "verbo + -ing", 17, 700, GREEN) + t(470, 62, "verbo + to + verbo", 17, 700, BLUE)
    + "".join(t(170, 96 + i * 26, w, 14, 500) for i, w in enumerate(["avoid using", "consider extending", "suggest moving", "finish writing", "enjoy working"]))
    + "".join(t(470, 96 + i * 26, w, 14, 500) for i, w in enumerate(["decide to hire", "plan to open", "agree to sign", "hope to meet", "offer to help"]))
    + pill(70, 252, 500, 36, ORANGE, "preposición + -ing:  before signing · thank you for coming · look forward to meeting", size=13))

scenes["lesson-relatives"] = diagram("Relative pronouns: who, which, whose, where",
    "".join(f'<rect x="{30 + (i % 2) * 300}" y="{30 + (i // 2) * 88}" width="280" height="74" rx="12" fill="#fff" stroke="{c}" stroke-width="2"/>'
            + t(60 + (i % 2) * 300, 60 + (i // 2) * 88, w, 18, 700, c, "start") + t(140 + (i % 2) * 300, 60 + (i // 2) * 88, u, 13, 500, "#475569", "start")
            + t(60 + (i % 2) * 300, 86 + (i // 2) * 88, ex, 13, 400, "#334155", "start")
            for i, (w, c, u, ex) in enumerate([("who", BLUE, "personas", "the woman who called"), ("which", GREEN, "cosas (con comas)", "the report, which is due…"),
                                                ("whose", ORANGE, "de quien / cuyo", "the client whose order…"), ("where", PURPLE, "lugares", "the hotel where we stayed")]))
    + t(320, 222, "Truco: ___ + sustantivo que le pertenece → whose", 14, 700, "#334155")
    + t(320, 252, "the company ___ products are popular → whose", 13, 500, "#64748b")
    + t(320, 296, "Entre comas nunca va 'that'.", 13, 600, RED))

scenes["lesson-agreement"] = diagram("Subject-verb agreement: find the real subject",
    t(320, 50, "Encuentra el sujeto real", 17, 700)
    + pill(50, 84, 150, 36, BLUE, "The results", size=15) + f'<rect x="210" y="84" width="230" height="36" rx="18" fill="#e2e8f0"/>' + t(325, 108, "of the customer survey", 14, 500, "#64748b")
    + pill(450, 84, 140, 36, GREEN, "are ✓", size=15)
    + '<path d="M125 128 q200 60 395 0" stroke="' + BLUE + '" stroke-width="3" fill="none" stroke-dasharray="6 5"/>'
    + t(320, 186, "Lo que va entre el sujeto y el verbo no cuenta", 14, 600, "#334155")
    + "".join(pill(40 + i * 150, 216, 140, 30, c, w, size=12) + t(110 + i * 150, 268, v, 13, 600)
              for i, (w, c, v) in enumerate([("each / every", ORANGE, "→ singular"), ("the number of", PURPLE, "→ singular"), ("a number of", RED, "→ plural"), ("A and B", BLUE, "→ plural")])))

scenes["lesson-conditionals"] = diagram("Conditional sentences",
    "".join(f'<rect x="30" y="{28 + i * 66}" width="580" height="56" rx="12" fill="#fff" stroke="{c}" stroke-width="2"/>'
            + pill(44, 40 + i * 66, 120, 32, c, n, size=13) + t(184, 54 + i * 66, f1, 14, 700, "#1f2a37", "start") + t(184, 74 + i * 66, ex, 13, 400, "#475569", "start")
            for i, (n, c, f1, ex) in enumerate([("Real", GREEN, "If + presente, will + verbo", "If it rains, the event will move indoors."),
                                                 ("Hipotético", BLUE, "If + pasado, would + verbo", "If we had more staff, we would open on Sundays."),
                                                 ("Pasado", PURPLE, "If + had + participio, would have + participio", "If you had called, we would have waited."),
                                                 ("Formal", ORANGE, "Should you… = If you…", "Should you need help, please call us.")]))
    + t(320, 304, "Nunca 'will' justo después de 'if' para hablar del futuro.", 13, 700, RED))

scenes["lesson-confusing"] = diagram("Commonly confused word pairs",
    "".join(f'<rect x="{30 + (i % 2) * 300}" y="{26 + (i // 2) * 72}" width="280" height="60" rx="12" fill="#fff" stroke="#e2e8f0"/>'
            + pill(44 + (i % 2) * 300, 40 + (i // 2) * 72, 110, 32, c, w, size=13) + t(166 + (i % 2) * 300, 54 + (i // 2) * 72, a, 12, 600, "#1f2a37", "start") + t(166 + (i % 2) * 300, 72 + (i // 2) * 72, b, 12, 400, "#475569", "start")
            for i, (w, c, a, b) in enumerate([("rise / raise", BLUE, "Prices rose.", "They raised prices."), ("lend / borrow", GREEN, "Lend me a pen.", "May I borrow it?"),
                                               ("affect / effect", ORANGE, "affect = verbo", "effect = sustantivo"), ("among / between", PURPLE, "between = 2", "among = 3 o más")]))
    + t(320, 186 + 40, "Revisa si el verbo lleva objeto y qué preposición sigue.", 14, 700, "#334155"))

# ---------- Escalas y encabezados ----------
bands = [(10, 220, "#cbd5e1", "A1"), (225, 545, "#93c5fd", "A2"), (550, 780, BLUE, "B1"), (785, 940, "#1e40af", "B2"), (945, 990, "#0f172a", "C1")]
def sx(v): return 40 + (v - 10) / 980 * 560
scenes["score-scale"] = diagram("TOEIC score scale with CEFR levels",
    t(320, 44, "Puntaje total del TOEIC (10–990)", 17, 700)
    + "".join(f'<rect x="{sx(a):.1f}" y="80" width="{sx(b) - sx(a) + 2:.1f}" height="54" fill="{c}"/>' + t((sx(a) + sx(b)) / 2, 114, lv, 15, 700, "#fff" if c not in ("#cbd5e1", "#93c5fd") else "#1f2a37")
              for a, b, c, lv in bands)
    + "".join(t(sx(v), 158, str(v), 12, 600, "#475569") for v in [10, 225, 550, 785, 945, 990])
    + "".join(pill(40 + i * 190, 190, 180, 34, c, w, size=13) for i, (w, c) in enumerate([("600+: muchos empleos", BLUE), ("785+: nivel avanzado", "#1e40af"), ("No se resta por error", GREEN)]))
    + t(320, 268, "Cada sección vale de 5 a 495 puntos.", 14, 600, "#334155"), h=300)

def banner(label, body, bg="#eef4fb"):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 200" role="img" aria-label="{label}">\n<rect width="640" height="200" rx="16" fill="{bg}"/>\n{body}\n</svg>\n'
def bubble(x, y, w, text, c):
    return f'<rect x="{x}" y="{y}" width="{w}" height="40" rx="20" fill="{c}"/><path d="M{x+24} {y+38} l-8 14 l18 -12z" fill="{c}"/>' + t(x + w / 2, y + 26, text, 14, 600, "#fff")

scenes["banner-p1"] = banner("Part 1: photographs", '<rect x="40" y="30" width="200" height="140" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="3"/><path d="M60 150 L110 90 L150 130 L180 104 L222 150z" fill="#93c5fd"/><circle cx="196" cy="70" r="14" fill="#fbbf24"/>'
    + "".join(pill(280, 32 + i * 36, 320, 28, c, s_, size=12) for i, (s_, c) in enumerate([("(A) She's pouring some coffee.", "#94a3b8"), ("(B) She's typing on a keyboard. ✓", GREEN), ("(C) She's closing a window.", "#94a3b8"), ("(D) She's hanging a picture.", "#94a3b8")])))
scenes["banner-p2"] = banner("Part 2: question and response", bubble(40, 40, 260, "Where is the meeting?", BLUE) + bubble(340, 70, 260, "In Conference Room B.", GREEN) + bubble(200, 130, 240, "Yes, it is. ✗", "#94a3b8"))
scenes["banner-p3"] = banner("Part 3: conversations", standing(110, 196, "#2e6da4", "#2c3e50", SKIN[0], HAIR[1], [(98, 130), (130, 120)]).replace("196", "196") + bubble(150, 30, 190, "Is the room free?", BLUE)
    + standing(530, 196, "#c0392b", "#2c3e50", SKIN[2], HAIR[2], [(510, 120), (542, 130)], long_hair=True, skirt=True) + bubble(300, 90, 200, "Yes, after three.", RED))
scenes["banner-p4"] = banner("Part 4: talks and announcements", '<rect x="60" y="60" width="90" height="80" rx="12" fill="' + BLUE + '"/><path d="M150 70 L230 30 L230 170 L150 130z" fill="' + BLUE + '"/>'
    + '<path d="M260 70 q30 30 0 60 M290 50 q50 50 0 100 M320 30 q70 70 0 140" stroke="#93c5fd" stroke-width="8" fill="none" stroke-linecap="round"/>'
    + t(500, 80, "Attention, passengers.", 18, 700, "#1f2a37") + t(500, 112, "Flight 320 will depart", 15, 500, "#475569") + t(500, 136, "from Gate 22.", 15, 500, "#475569"))
scenes["banner-p5"] = banner("Part 5: incomplete sentences", t(320, 66, "The report was ______ reviewed.", 22, 700, "#1f2a37")
    + "".join(pill(40 + i * 145, 110, 130, 40, c, w, size=15) for i, (w, c) in enumerate([("care", "#94a3b8"), ("careful", "#94a3b8"), ("carefully ✓", GREEN), ("carefulness", "#94a3b8")])))
scenes["banner-p6"] = banner("Part 6: text completion", '<rect x="150" y="20" width="340" height="160" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>' + t(180, 50, "To: All staff", 13, 600, "#475569", "start")
    + '<line x1="180" y1="62" x2="460" y2="62" stroke="#e2e8f0" stroke-width="2"/>' + "".join(f'<rect x="180" y="{78 + i * 22}" width="{[280, 120, 280, 200][i]}" height="8" rx="4" fill="#e2e8f0"/>' for i in range(4))
    + '<rect x="306" y="96" width="90" height="22" rx="4" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>' + t(351, 112, "131", 13, 700, BLUE)
    + '<rect x="384" y="140" width="76" height="22" rx="4" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="2"/>' + t(422, 156, "132", 13, 700, ORANGE))
scenes["banner-p7"] = banner("Part 7: reading comprehension", "".join(doc(140 + i * 130, 40, c).replace('width="54" height="70"', 'width="100" height="120"') for i, c in enumerate([BLUE, ORANGE, PURPLE]))
    + '<circle cx="520" cy="130" r="30" fill="none" stroke="#1f2a37" stroke-width="8"/><line x1="542" y1="152" x2="580" y2="190" stroke="#1f2a37" stroke-width="10" stroke-linecap="round"/>')

# ---------- Escenas para ejercicios de lecciones ----------
scenes["ex-meeting-room"] = svg("An empty meeting room with chairs around a table",
    '<rect width="480" height="320" fill="#eef1f4"/><rect y="250" width="480" height="70" fill="#c9ced6"/><rect x="300" y="40" width="140" height="90" fill="#d7e8f3" stroke="#7a8796" stroke-width="5"/>'
    + "".join(f'<rect x="{x}" y="150" width="44" height="90" rx="6" fill="#3d4652"/>' for x in [90, 160, 230, 300])
    + '<ellipse cx="240" cy="240" rx="200" ry="34" fill="#8a6a4f"/><ellipse cx="240" cy="234" rx="200" ry="32" fill="#a07c5a"/>'
    + "".join(f'<rect x="{x}" y="250" width="40" height="60" rx="6" fill="#3d4652"/>' for x in [70, 150, 290, 370]))
scenes["ex-watering"] = svg("A woman watering plants in an office",
    office_bg + plant.replace("60 270", "300 270").replace("84 270", "324 270").replace("80 238", "320 238").replace("64 238", "304 238").replace('cx="66"', 'cx="306"').replace('cx="80"', 'cx="320"')
    + standing(200, 276, "#16a085", "#2c3e50", SKIN[1], HAIR[0], [(190, 196), (248, 168)], long_hair=True, skirt=True)
    + '<path d="M240 160 L270 160 L266 186 L244 186z" fill="#e67e22"/><path d="M270 166 L292 150" stroke="#e67e22" stroke-width="6"/><g fill="#5dade2"><circle cx="298" cy="166" r="3"/><circle cx="304" cy="182" r="3"/><circle cx="298" cy="196" r="3"/></g>')
scenes["ex-painted"] = svg("An empty office with a freshly painted wall",
    '<rect width="480" height="320" fill="#eceff3"/><rect x="0" y="0" width="240" height="270" fill="#a8d5ba"/><rect y="270" width="480" height="50" fill="#c9ced6"/>'
    + '<rect x="60" y="200" width="110" height="60" rx="4" fill="#fff" stroke="#c0392b" stroke-width="4"/>' + t(115, 236, "WET PAINT", 16, 800, "#c0392b")
    + '<rect x="290" y="200" width="150" height="12" fill="#8a6a4f"/><rect x="300" y="212" width="10" height="58" fill="#6f543e"/><rect x="420" y="212" width="10" height="58" fill="#6f543e"/>'
    + '<path d="M330 200 L380 200 L374 176 L336 176z" fill="#4a5361"/><rect x="250" y="250" width="40" height="20" fill="#7f8c8d"/><rect x="254" y="240" width="32" height="12" fill="#a8d5ba"/>')


# ---------- Tiempos verbales por grupo ----------
def tense_timeline(label, title, color, items, now_x):
    body = t(320, 38, title, 17, 700)
    body += '<line x1="40" y1="150" x2="600" y2="150" stroke="#94a3b8" stroke-width="4"/><path d="M600 140 L620 150 L600 160z" fill="#94a3b8"/>'
    body += f'<line x1="{now_x}" y1="70" x2="{now_x}" y2="186" stroke="{RED}" stroke-width="3" stroke-dasharray="5 4"/>' + t(now_x, 204, "AHORA", 12, 700, RED)
    def badge(x, y, n):
        return f'<circle cx="{x}" cy="{y}" r="11" fill="#1f2a37"/>' + t(x, y + 4, str(n), 12, 700, "#fff")
    for n, (kind, x1, x2, y, name, ex) in enumerate(items, 1):
        if kind == "dot":
            body += f'<circle cx="{x1}" cy="150" r="10" fill="{color}"/>' + f'<line x1="{x1}" y1="140" x2="{x1}" y2="{y + 11}" stroke="#1f2a37" stroke-width="1.5"/>' + badge(x1, y, n)
        elif kind == "bar":
            body += f'<rect x="{x1}" y="{y}" width="{x2 - x1}" height="12" rx="6" fill="{color}" opacity=".85"/>' + badge(x1 - 16, y + 6, n)
        elif kind == "repeat":
            body += "".join(f'<circle cx="{x}" cy="150" r="6" fill="{color}"/>' for x in range(x1, x2, 36)) + badge(x1 - 24, 150, n)
    for i, (_, _, _, _, name, ex) in enumerate(items):
        x = 30 + (i % 2) * 300
        y = 222 + (i // 2) * 48
        body += f'<rect x="{x}" y="{y}" width="280" height="40" rx="10" fill="#fff" stroke="{color}" stroke-width="2"/>' + badge(x + 20, y + 20, i + 1) + t(x + 40, y + 17, name, 12, 700, color, "start") + t(x + 40, y + 33, ex, 11, 500, "#475569", "start")
    return diagram(label, body, h=330)

scenes["lesson-present"] = tense_timeline("The four present tenses", "Los 4 presentes", BLUE, [
    ("repeat", 120, 560, 0, "Present Simple", "She works every day."),
    ("dot", 320, 0, 84, "Present Continuous", "She is working now."),
    ("dot", 240, 0, 84, "Present Perfect", "She has finished the report."),
    ("bar", 150, 318, 166, "Present Perfect Continuous", "She has been working since 9."),
], 320)
scenes["lesson-past"] = tense_timeline("The four past tenses", "Los 4 pasados", ORANGE, [
    ("dot", 380, 0, 84, "Past Simple", "We signed it last week."),
    ("bar", 250, 350, 118, "Past Continuous", "I was working when you called."),
    ("dot", 170, 0, 84, "Past Perfect", "It had started before I arrived."),
    ("bar", 80, 230, 168, "Past Perfect Continuous", "He had been waiting for an hour."),
], 470)
scenes["lesson-future"] = tense_timeline("The four future tenses", "Los 4 futuros", GREEN, [
    ("dot", 330, 0, 84, "Future Simple", "The store will open in May."),
    ("bar", 410, 500, 118, "Future Continuous", "I will be meeting them at 10."),
    ("dot", 560, 0, 84, "Future Perfect", "We will have finished by Friday."),
    ("bar", 240, 540, 168, "Future Perfect Continuous", "She will have been working 5 years."),
], 200)
scenes["lesson-parts"] = diagram("Noun, verb, adjective and adverb in a sentence",
    t(320, 44, "Cada palabra tiene su lugar", 17, 700)
    + "".join(pill(x, 80, w, 40, c, wd, size=16) + t(x + w / 2, 144, lab, 13, 700, c) for x, w, c, wd, lab in [
        (30, 70, "#94a3b8", "The", ""), (108, 120, ORANGE, "new", "adjetivo"), (236, 120, BLUE, "manager", "sustantivo"),
        (364, 110, GREEN, "speaks", "verbo"), (482, 128, PURPLE, "clearly.", "adverbio")])
    + "".join(f'<rect x="{30 + i * 148}" y="180" width="136" height="110" rx="12" fill="#fff" stroke="{c}" stroke-width="2"/>' + t(98 + i * 148, 206, n, 14, 700, c) + t(98 + i * 148, 232, a, 12, 500, "#475569") + t(98 + i * 148, 252, b, 12, 500, "#475569") + t(98 + i * 148, 274, e, 11, 400, "#64748b")
              for i, (n, c, a, b, e) in enumerate([("Sustantivo", BLUE, "-tion -ment", "-ness -ity -er", "the ___ of"), ("Verbo", GREEN, "-ize -ify", "-en -ate", "will ___ / to ___"),
                                                    ("Adjetivo", ORANGE, "-ful -ive -able", "-al -ous -ent", "a ___ + sustantivo"), ("Adverbio", PURPLE, "-ly", "", "verbo + ___")])), h=310)

# ---------- Simulacro 6 (Desafío 900) ----------
def stacked_chair(x, y, color):
    return (f'<rect x="{x}" y="{y}" width="56" height="8" rx="3" fill="{color}"/>'
            f'<rect x="{x+46}" y="{y-44}" width="9" height="48" rx="3" fill="{color}"/>')
stack = "".join(stacked_chair(70 + c * 92, 250 - i * 12, ["#2e6da4", "#c0392b", "#27ae60", "#7f8c8d"][c]) for c in range(4) for i in range(7))
legs = "".join(f'<rect x="{70 + c * 92 + d}" y="258" width="6" height="34" fill="#3d4652"/>' for c in range(4) for d in (4, 46))
scenes["ch-chairs"] = svg("Chairs stacked against a wall in an empty room",
    '<rect width="480" height="320" fill="#ece7df"/><rect y="292" width="480" height="28" fill="#b8a48c"/><rect y="150" width="480" height="6" fill="#d8cfc2"/>'
    '<rect x="410" y="60" width="50" height="232" fill="#a0846a"/><circle cx="418" cy="180" r="4" fill="#d4ac0d"/>' + legs + stack)

empty_rows = "".join(chair(x, 268, "#5b6573", -1) for x in (300, 370, 440))
podium = ('<path d="M120 300 L200 300 L192 196 L128 196z" fill="#6f543e"/><rect x="116" y="188" width="88" height="12" rx="3" fill="#8a6a4f"/>'
          '<path d="M186 188 L214 150" stroke="#2c2c2c" stroke-width="4"/><rect x="208" y="138" width="12" height="18" rx="5" fill="#2c2c2c"/>')
scenes["ch-podium"] = svg("A man at a podium adjusting a microphone in front of empty chairs",
    '<rect width="480" height="320" fill="#e6ebf1"/><rect y="296" width="480" height="24" fill="#a9b3bf"/><rect x="40" y="30" width="200" height="110" fill="#fdfdfd" stroke="#7a8796" stroke-width="4"/>'
    + standing(160, 296, "#34495e", "#2c3e50", SKIN[1], HAIR[1], [(140, 188), (212, 146)]) + podium + empty_rows)

light = ('<rect x="398" y="40" width="10" height="150" fill="#4a4a4a"/><rect x="384" y="30" width="38" height="92" rx="8" fill="#2c2c2c"/>'
         '<circle cx="403" cy="52" r="11" fill="#e74c3c"/><circle cx="403" cy="78" r="11" fill="#5d4d1f"/><circle cx="403" cy="104" r="11" fill="#1e4d2b"/>')
crosswalk = "".join(f'<rect x="{30 + i * 34}" y="270" width="20" height="40" fill="#f4f4f4"/>' for i in range(10))
scenes["ch-traffic"] = svg("Cars stopped at a red traffic light at an intersection",
    '<rect width="480" height="320" fill="#dbe7f0"/><rect y="150" width="480" height="170" fill="#8e959c"/><rect y="150" width="480" height="8" fill="#c9ced6"/>'
    '<rect x="0" y="40" width="120" height="110" fill="#c9b79c"/><rect x="250" y="60" width="110" height="90" fill="#b7a58b"/>'
    + crosswalk + car(40, 200, "#c0392b") + car(150, 200, "#2e86c1") + car(260, 200, "#f39c12") + light)

regions = [("North", 120, BLUE), ("South", 90, BLUE), ("East", 150, BLUE), ("West", 60, BLUE)]
bars = ""
for i, (name, v, c) in enumerate(regions):
    x = 120 + i * 120
    h = v * 1.2
    bars += f'<rect x="{x}" y="{260 - h:.0f}" width="70" height="{h:.0f}" rx="6" fill="{c}"/>' + t(x + 35, 252 - h, str(v), 15, 700) + t(x + 35, 284, name, 15, 600)
grid = "".join(f'<line x1="90" y1="{260 - v * 1.2:.0f}" x2="600" y2="{260 - v * 1.2:.0f}" stroke="#dbe3ec"/>' + t(80, 265 - v * 1.2, str(v), 12, 400, "#64748b", "end") for v in (0, 50, 100, 150))
scenes["l6-chart"] = diagram("Blender sales by region in thousands of units",
    t(320, 34, "Blender Sales by Region", 18, 700) + t(320, 54, "(thousands of units)", 12, 400, "#64748b") + grid + bars, h=310)

# ---------- Práctica por niveles: gráficos de Part 3 y 4 ----------
def gtable(label, title, headers, rows, widths):
    W = sum(widths) + 40
    h = 62 + 44 * (len(rows) + 1) + 20
    x0, y = 20, 62
    body = t(W / 2, 40, title, 19, 700)
    body += f'<rect x="{x0}" y="{y}" width="{sum(widths)}" height="{44 * (len(rows) + 1)}" rx="10" fill="#fff" stroke="#cbd5e1"/>'
    body += f'<rect x="{x0}" y="{y}" width="{sum(widths)}" height="44" rx="10" fill="#e2e8f0"/><rect x="{x0}" y="{y+30}" width="{sum(widths)}" height="14" fill="#e2e8f0"/>'
    for r, row in enumerate([headers] + rows):
        cx = x0
        for cell, w in zip(row, widths):
            body += t(cx + w / 2, y + 28 + r * 44, cell, 16, 700 if r == 0 else 500)
            cx += w
        if r > 0:
            body += f'<line x1="{x0}" y1="{y + r * 44}" x2="{x0 + sum(widths)}" y2="{y + r * 44}" stroke="#e2e8f0"/>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {h}" role="img" aria-label="{label}">\n<rect width="{W}" height="{h}" rx="16" fill="#f6f8fb"/>\n{body}\n</svg>\n'

scenes["pr-g-shuttle"] = gtable("Airport shuttle departures: 6:15, 7:00, 7:45 and 8:30 A.M.", "Hotel → Airport Shuttle",
    ["Shuttle", "Departs"], [["1", "6:15 A.M."], ["2", "7:00 A.M."], ["3", "7:45 A.M."], ["4", "8:30 A.M."]], [200, 240])
scenes["pr-g-catering"] = gtable("Lunch platter prices", "Lunch Platters",
    ["Platter", "Serves", "Price"], [["Sandwich", "10", "$85"], ["Pasta", "12", "$120"], ["Salad", "8", "$70"], ["Sushi", "15", "$150"]], [200, 140, 140])
scenes["pr-g-weather"] = gtable("Four-day weather forecast", "Weather Forecast",
    ["Day", "Forecast", "High"], [["Monday", "Sunny", "24°C"], ["Tuesday", "Rain", "18°C"], ["Wednesday", "Showers", "17°C"], ["Thursday", "Sunny", "22°C"]], [180, 180, 120])

def room(x, y, w, h, name, fill="#fff"):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" stroke="#475569" stroke-width="3"/>' + t(x + w / 2, y + h / 2 + 6, name, 16, 700)
scenes["pr-g-floor"] = diagram("Floor plan: Room 101, Room 102 and Kitchen on top; Elevator, Room 103 and Room 104 below",
    t(320, 36, "Third Floor", 19, 700)
    + room(80, 60, 160, 90, "Room 101") + room(240, 60, 160, 90, "Room 102") + room(400, 60, 160, 90, "Kitchen", "#fef3c7")
    + '<rect x="80" y="150" width="480" height="50" fill="#f1f5f9"/>' + t(320, 181, "Hallway", 13, 500, "#64748b")
    + room(80, 200, 160, 90, "Elevator", "#e2e8f0") + room(240, 200, 160, 90, "Room 103") + room(400, 200, 160, 90, "Room 104"), h=310)

# ---------- Práctica: imágenes de contexto (solo en algunos ejercicios) ----------
INK, PINE, BRICK, SLATE, PAPER, RULE, MUTED = "#22302a", "#1e5b4f", "#9b3b2f", "#2f5d73", "#f5f6f3", "#d9ded8", "#5b6a62"

# Impresora atascada
paper_jam = '<path d="M196 128 L246 96 L286 118 L268 132 L300 140 L262 150z" fill="#fff" stroke="#b9c1bb" stroke-width="2"/>'
scenes["pr-x-printer"] = svg("An office printer with a paper jam and a red warning light",
    '<rect width="480" height="320" fill="#eceee9"/><rect y="250" width="480" height="70" fill="#cfd6d1"/>'
    '<rect x="140" y="230" width="200" height="22" fill="#8a6a4f"/><rect x="150" y="252" width="12" height="40" fill="#6f543e"/><rect x="318" y="252" width="12" height="40" fill="#6f543e"/>'
    '<rect x="160" y="140" width="160" height="90" rx="10" fill="#4d5a53"/><rect x="170" y="120" width="140" height="30" rx="6" fill="#5b665f"/>'
    '<rect x="180" y="200" width="120" height="16" rx="3" fill="#37443e"/>'
    + paper_jam +
    '<rect x="268" y="160" width="40" height="24" rx="4" fill="#22302a"/>' + t(288, 177, "JAM", 13, 700, "#f3d250") +
    '<circle cx="180" cy="172" r="7" fill="#d9534f"/><circle cx="180" cy="172" r="12" fill="none" stroke="#d9534f" stroke-width="2" opacity=".5"/>')

# Proyector que no conecta con la laptop
scenes["pr-x-projector"] = svg("A new projector on a meeting table next to a laptop; the laptop cable does not fit the projector",
    '<rect width="480" height="320" fill="#eceee9"/><rect x="36" y="24" width="238" height="8" rx="3" fill="#4d5a53"/><rect x="44" y="32" width="222" height="120" fill="#fff" stroke="#cfd6d1" stroke-width="2"/>'
    '<rect y="230" width="480" height="90" fill="#cfd6d1"/><rect x="40" y="205" width="400" height="18" rx="4" fill="#8a6a4f"/>'
    '<path d="M70 205 L110 205 L120 160 L80 160z" fill="#37443e"/><rect x="60" y="200" width="70" height="8" rx="2" fill="#4d5a53"/><rect x="85" y="166" width="28" height="30" fill="#a9c2cc"/>'
    '<rect x="300" y="170" width="110" height="36" rx="8" fill="#e9ece7" stroke="#67756d" stroke-width="3"/><circle cx="330" cy="188" r="11" fill="#37443e"/><circle cx="330" cy="188" r="5" fill="#a9c2cc"/>'
    '<rect x="380" y="183" width="16" height="10" rx="2" fill="#22302a"/>'
    '<path d="M130 202 C190 240 240 236 300 196" fill="none" stroke="#22302a" stroke-width="4"/><rect x="292" y="186" width="18" height="12" rx="2" fill="#22302a"/>'
    + t(360, 150, "✗", 34, 700, "#9b3b2f"))

# Tablero de salidas del aeropuerto
rows = [("208", "DENVER", "4:40", "9"), ("315", "CHICAGO", "5:05", "11"), ("122", "BOSTON", "5:20", "4"), ("417", "SEATTLE", "5:45", "16")]
board = '<rect x="40" y="40" width="400" height="240" rx="10" fill="#22302a"/>' + t(240, 74, "DEPARTURES", 20, 700, "#f3d250")
board += "".join(t(x, 104, h, 13, 700, "#9aa59f", "start") for x, h in [(64, "FLIGHT"), (150, "TO"), (290, "TIME"), (370, "GATE")])
for i, (f, d, tm, g) in enumerate(rows):
    y = 138 + i * 36
    board += f'<line x1="56" y1="{y - 22}" x2="424" y2="{y - 22}" stroke="#37443e"/>'
    board += t(64, y, f, 17, 600, "#fff", "start") + t(150, y, d, 17, 600, "#fff", "start") + t(290, y, tm, 17, 600, "#fff", "start") + t(370, y, g, 17, 700, "#fff", "start")
scenes["pr-x-departures"] = svg("Airport departures board: flight 208 to Denver at 4:40 from gate 9, and three other flights", board, bg="#e3e6e2")

# Mapa de tráfico: Main Street cerrada entre 1st y 5th Avenue; Oak Street abierta
avenues = "".join(f'<rect x="{50 + i * 85}" y="20" width="22" height="280" fill="#fff"/>' + t(61 + i * 85, 312, f"{n} Ave", 13, 700, INK) for i, n in enumerate(["1st", "2nd", "3rd", "4th", "5th"]))
blocks = "".join(f'<rect x="{78 + i * 85}" y="{y}" width="56" height="{h}" rx="4" fill="#dde3de"/>' for i in range(4) for y, h in [(30, 70), (140, 70), (250, 40)])
main_closed = '<rect x="20" y="105" width="440" height="30" fill="#fff"/>' + '<line x1="58" y1="120" x2="412" y2="120" stroke="#9b3b2f" stroke-width="6" stroke-dasharray="14 9"/>'
barrier = lambda x: f'<rect x="{x - 14}" y="110" width="28" height="20" rx="2" fill="#f3d250" stroke="#22302a" stroke-width="2"/><line x1="{x - 12}" y1="128" x2="{x + 4}" y2="112" stroke="#22302a" stroke-width="3"/>'
oak = '<rect x="20" y="215" width="440" height="30" fill="#fff"/>' + '<line x1="30" y1="230" x2="450" y2="230" stroke="#1e5b4f" stroke-width="5"/>'
scenes["pr-x-streetmap"] = svg("City map: Main Street is closed between 1st and 5th Avenue; Oak Street, parallel to it, is open",
    '<rect width="480" height="320" fill="#eceee9"/>' + blocks + avenues + main_closed + barrier(61) + barrier(401) + oak
    + f'<rect x="196" y="108" width="88" height="24" rx="4" fill="#fff" stroke="{BRICK}" stroke-width="2"/>' + t(240, 125, "Main St", 15, 700, BRICK)
    + f'<rect x="196" y="218" width="88" height="24" rx="4" fill="#fff" stroke="{PINE}" stroke-width="2"/>' + t(240, 235, "Oak St", 15, 700, PINE), bg="#eceee9")

# Mapa de estacionamientos: A junto al edificio, B a 5 minutos caminando, C con shuttle
lot = lambda x, y, w, name, price, sub: (f'<rect x="{x}" y="{y}" width="{w}" height="86" rx="8" fill="#fff" stroke="{RULE}" stroke-width="2"/>'
    + "".join(f'<line x1="{x + 14 + k * 22}" y1="{y + 50}" x2="{x + 14 + k * 22}" y2="{y + 78}" stroke="#b9c1bb" stroke-width="2"/>' for k in range(int((w - 20) / 22) + 1))
    + t(x + 14, y + 26, name, 17, 700, INK, "start") + t(x + w - 12, y + 26, price, 15, 700, PINE, "end") + t(x + 14, y + 44, sub, 12, 400, MUTED, "start"))
scenes["pr-x-parking"] = svg("Parking map: Lot A next to the office building ($60 a month), Lot B a 5-minute walk away ($35), Lot C with a shuttle bus ($20)",
    '<rect width="480" height="320" fill="#eceee9"/>'
    '<rect x="28" y="28" width="130" height="120" rx="8" fill="#4d5a53"/>' + "".join(f'<rect x="{44 + c * 34}" y="{44 + r * 28}" width="20" height="16" fill="#a9c2cc"/>' for c in range(3) for r in range(3)) + t(93, 140, "OFFICE", 13, 700, "#fff")
    + lot(170, 50, 120, "Lot A", "$60", "Next to the building")
    + '<path d="M240 160 L240 196" stroke="#67756d" stroke-width="3" stroke-dasharray="5 6"/>' + t(250, 184, "5 min walk", 12, 600, MUTED, "start")
    + lot(170, 200, 120, "Lot B", "$35", "Walk to the office")
    + '<path d="M300 92 L330 92" stroke="#67756d" stroke-width="3" stroke-dasharray="5 6"/>'
    + lot(334, 50, 124, "Lot C", "$20", "Shuttle bus only")
    + car(350, 160, SLATE).replace('width="96"', 'width="96"') + t(398, 236, "SHUTTLE", 12, 700, SLATE))

# Dos salas de conferencias: pequeña (10) y grande (40)
seat = lambda cx, cy: f'<circle cx="{cx}" cy="{cy}" r="5" fill="#67756d"/>'
small = '<rect x="30" y="60" width="150" height="190" rx="8" fill="#fff" stroke="#9aa59f" stroke-width="3"/><rect x="80" y="110" width="50" height="90" rx="6" fill="#c9a27a"/>' + "".join(seat(68, 118 + k * 19) + seat(142, 118 + k * 19) for k in range(5))
big = '<rect x="200" y="40" width="250" height="230" rx="8" fill="#fff" stroke="#9aa59f" stroke-width="3"/>' + "".join(seat(222 + c * 23, 74 + r * 24) for c in range(10) for r in range(4)) + '<rect x="280" y="190" width="90" height="12" rx="3" fill="#c9a27a"/>'
scenes["pr-x-rooms"] = svg("Floor plan of two conference rooms: a small room for 10 people ($100 a day) and a large room for 40 people ($300 a day)",
    '<rect width="480" height="320" fill="#eceee9"/>' + small + big
    + t(105, 280, "Small room · 10", 14, 700, INK) + t(105, 300, "$100 / day", 13, 600, PINE)
    + t(325, 290, "Large room · 40", 14, 700, INK) + t(325, 310, "$300 / day", 13, 600, PINE))

# Paleta editorial de la web (tinta, pino, salvia, ocre, ladrillo): los colores planos y chillones
# de los dibujos se pasan a tonos sobrios para que todo combine con la interfaz.
import re as _re

PALETTE = {
    "#2e6da4": "#2f5d73", "#27ae60": "#1e5b4f", "#c0392b": "#9b3b2f", "#e67e22": "#c0853a",
    "#8e44ad": "#5b5a7a", "#9b59b6": "#6d6b8a", "#16a085": "#3f7f6f", "#f39c12": "#d1a640",
    "#f1c40f": "#e0bd4a", "#e74c3c": "#a8473b", "#2e86c1": "#3b6c86", "#2980b9": "#3b6c86",
    "#5dade2": "#8fb0c2", "#d35400": "#a8642a", "#d6eaf8": "#e3eae6", "#eef4fb": "#eef1ed",
    "#d7e8f3": "#dde6e1", "#dfe9f1": "#e2e9e4", "#94a3b8": "#9aa59f", "#cbd5e1": "#cfd6d1",
    "#e2e8f0": "#e4e8e3", "#475569": "#4d5a53", "#334155": "#37443e", "#64748b": "#67756d",
    "#1f2a37": "#22302a", "#f6f8fb": "#f5f6f3", "#e9edf2": "#e9ece7", "#c9d3db": "#ccd3cd",
    "#2c3e50": "#2c3b34", "#34495e": "#34453c", "#8fc0e0": "#a8c3cf", "#93c5fd": "#a9c2cc",
    "#1e4e8c": "#1e4a5e", "#eceff3": "#eceee9", "#dbe3ec": "#dde3de", "#7a8796": "#76837c",
    "#5b6573": "#5b665f", "#1e40af": "#1e5b4f", "#1e3a8a": "#22302a", "#d9534f": "#a8473b",
    "#fbbf24": "#e0bd4a", "#f4d03f": "#e0bd4a", "#d4ac0d": "#c9a53a", "#b9770e": "#a8642a",
    "#1b4f72": "#1e4a5e", "#2a5f90": "#2f5d73", "#5d9cc7": "#6f97ab", "#9fc2dd": "#b2c8d2", "#3d4652": "#3d4842", "#c9ced6": "#cdd2cc", "#9aa4ae": "#9da69f",
    "#2f3640": "#2f3833", "#4a5361": "#4a554e", "#7f8c8d": "#7f8a83",
}


def recolor(svg: str) -> str:
    return _re.sub(r"#[0-9a-fA-F]{6}\b", lambda m: PALETTE.get(m.group(0).lower(), m.group(0)), svg)



# ---------- Examen 1, Examen 2 y diagnóstico (escenas propias, sin repetir dibujos) ----------
def window(x, y, w, h):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#cfe6f5" stroke="#7a8796" stroke-width="7"/>'
            f'<line x1="{x+w/2}" y1="{y}" x2="{x+w/2}" y2="{y+h}" stroke="#7a8796" stroke-width="5"/>')
def boxes(x, y, cols, rows, w=46, h=34):
    out = ""
    for r in range(rows):
        for c in range(cols):
            bx, by = x + c * w, y - (r + 1) * h
            out += f'<rect x="{bx}" y="{by}" width="{w-2}" height="{h-2}" fill="#c99a63" stroke="#8c6a42" stroke-width="2"/><rect x="{bx+w/2-7}" y="{by}" width="12" height="{h-2}" fill="#e2c49a"/>'
    return out
def desk(x, y, w):
    return f'<rect x="{x}" y="{y}" width="{w}" height="12" rx="2" fill="#8a6a4f"/><rect x="{x+10}" y="{y+12}" width="9" height="{300-y-12}" fill="#6f543e"/><rect x="{x+w-19}" y="{y+12}" width="9" height="{300-y-12}" fill="#6f543e"/>'
def laptop(x, y, open_=True):
    return f'<path d="M{x} {y} L{x+52} {y} L{x+46} {y-34} L{x+6} {y-34}z" fill="#4a5361"/><rect x="{x-6}" y="{y-2}" width="64" height="5" rx="2" fill="#2f3640"/>'
def bike(x, y, color):
    return (f'<circle cx="{x}" cy="{y}" r="20" fill="none" stroke="#2c2c2c" stroke-width="4"/><circle cx="{x+62}" cy="{y}" r="20" fill="none" stroke="#2c2c2c" stroke-width="4"/>'
            f'<path d="M{x} {y} L{x+24} {y-30} L{x+52} {y-30} L{x+62} {y} M{x+24} {y-30} L{x+32} {y} L{x+52} {y-30} M{x+20} {y-38} L{x+30} {y-38} M{x+52} {y-30} L{x+50} {y-44} L{x+60} {y-46}" stroke="{color}" stroke-width="5" fill="none" stroke-linecap="round"/>')

# Examen 1
scenes["e1-photo-1"] = svg("A man watering potted plants next to an office window",
    office_bg.replace('<rect x="360" y="60" width="80" height="110" fill="#d7e8f3" stroke="#7a8796" stroke-width="5"/>', '')
    + window(240, 40, 200, 150) + '<rect x="230" y="196" width="220" height="14" fill="#d0c4b0"/>'
    + pot(280, "#c0623b", [(-10, -22, 16), (10, -26, 16), (0, -42, 12)]).replace("210", "196").replace("250", "236")
    + pot(390, "#3f6f9e", [(-12, -20, 14), (12, -20, 14), (0, -40, 16)]).replace("210", "196").replace("250", "236")
    + standing(150, 286, "#2f5d73", "#2c3e50", SKIN[1], HAIR[1], [(140, 206), (214, 150)])
    + '<path d="M196 140 L236 140 L232 172 L200 172z" fill="#76837c"/><path d="M236 146 L262 160" stroke="#76837c" stroke-width="6"/>'
    + '<g stroke="#8fb0c2" stroke-width="2"><line x1="264" y1="164" x2="268" y2="176"/><line x1="268" y1="162" x2="274" y2="172"/><line x1="272" y1="160" x2="280" y2="168"/></g>')

scenes["e1-photo-2"] = svg("Two women at a table reviewing a document together",
    office_bg + desk(120, 200, 240)
    + chair(110, 220, face=1) + seated(110, 220, "#9b3b2f", "#2c3e50", SKIN[2], HAIR[2], [(176, 196), (196, 196)], long_hair=True)
    + chair(370, 220, face=-1) + seated(370, 220, "#3f7f6f", "#2c3e50", SKIN[1], HAIR[0], [(304, 196), (286, 196)], face=-1, long_hair=True)
    + '<rect x="210" y="186" width="60" height="14" fill="#f6f1e7" stroke="#bbb" transform="skewX(-20)"/><g stroke="#9aa" stroke-width="2"><line x1="150" y1="192" x2="190" y2="192"/></g>')

scenes["e1-photo-3"] = svg("Boxes stacked on a pallet in a warehouse",
    '<rect width="480" height="320" fill="#e6e3dc"/><rect y="250" width="480" height="70" fill="#a9a59c"/>'
    + "".join(f'<rect x="{x}" y="30" width="8" height="220" fill="#7f8c8d"/>' for x in [30, 450])
    + "".join(f'<rect x="30" y="{y}" width="428" height="6" fill="#d1a640"/>' for y in [90, 160])
    + '<rect x="130" y="248" width="220" height="10" fill="#b0855a"/><rect x="136" y="258" width="24" height="12" fill="#8a6a4f"/><rect x="228" y="258" width="24" height="12" fill="#8a6a4f"/><rect x="320" y="258" width="24" height="12" fill="#8a6a4f"/>'
    + boxes(140, 248, 4, 4))

scenes["e1-photo-4"] = svg("A woman writing on a whiteboard in a meeting room",
    '<rect width="480" height="320" fill="#eceff3"/><rect y="280" width="480" height="40" fill="#c9ced6"/>'
    + '<rect x="150" y="40" width="300" height="170" fill="#ffffff" stroke="#9aa4ae" stroke-width="6"/><rect x="150" y="208" width="300" height="8" fill="#9aa4ae"/>'
    + '<g stroke="#2f5d73" stroke-width="4" fill="none" stroke-linecap="round"><path d="M180 80 h70"/><path d="M180 110 h110"/><path d="M180 140 h60"/><path d="M250 140 q10 -10 22 0"/></g>'
    + standing(120, 286, "#6d6b8a", "#2c3e50", SKIN[0], HAIR[3], [(108, 206), (270, 142)], long_hair=True, skirt=True)
    + '<rect x="268" y="132" width="6" height="16" rx="2" fill="#1e5b4f" transform="rotate(30 271 140)"/>')

scenes["e1-photo-5"] = svg("Bicycles lined up in a rack in front of a building",
    '<rect width="480" height="320" fill="#e2e9e4"/><rect x="0" y="40" width="480" height="200" fill="#c9b8a0"/>'
    + "".join(window(x, 70, 90, 90) for x in [40, 195, 350]) + '<rect y="240" width="480" height="80" fill="#b5b1a8"/>'
    + '<rect x="40" y="258" width="400" height="6" fill="#76837c"/>'
    + bike(60, 268, "#2f5d73") + bike(160, 268, "#9b3b2f") + bike(260, 268, "#1e5b4f") + bike(360, 268, "#d1a640"))

scenes["e1-photo-6"] = svg("A man pushing a cart loaded with boxes down a hallway",
    '<rect width="480" height="320" fill="#ece8e1"/><path d="M0 270 L480 270 L480 320 L0 320z" fill="#c8bfae"/>'
    + '<rect x="400" y="100" width="70" height="170" fill="#a9835d"/><circle cx="412" cy="190" r="5" fill="#f1c40f"/>'
    + standing(110, 286, "#c0853a", "#2c3e50", SKIN[3], HAIR[1], [(160, 196), (162, 192)])
    + '<line x1="160" y1="194" x2="176" y2="194" stroke="#555" stroke-width="5"/><rect x="172" y="150" width="8" height="110" fill="#555"/>'
    + '<rect x="172" y="256" width="170" height="10" fill="#555"/><circle cx="190" cy="276" r="10" fill="#2c2c2c"/><circle cx="326" cy="276" r="10" fill="#2c2c2c"/>'
    + boxes(184, 256, 3, 2, w=50, h=40))

# Examen 2
scenes["e2-photo-1"] = svg("A woman at a laptop talking on the phone",
    office_bg + desk(150, 200, 260) + laptop(260, 200)
    + chair(170, 220, face=1) + seated(170, 220, "#3b6c86", "#2c3e50", SKIN[2], HAIR[1], [(236, 194), (192, 132)], long_hair=True)
    + '<rect x="186" y="112" width="11" height="26" rx="3" fill="#222" transform="rotate(12 191 125)"/>' + '<circle cx="192" cy="134" r="6" fill="' + SKIN[2] + '"/>')

scenes["e2-photo-2"] = svg("A man placing a box on a high shelf in a storeroom",
    '<rect width="480" height="320" fill="#e6e3dc"/><rect y="280" width="480" height="40" fill="#a9a59c"/>'
    + '<rect x="240" y="20" width="220" height="260" fill="#d5d0c6"/>' + "".join(f'<rect x="240" y="{y}" width="220" height="7" fill="#76837c"/>' for y in [80, 150, 220])
    + boxes(250, 80, 2, 1) + boxes(380, 80, 1, 1) + boxes(260, 150, 4, 1) + boxes(270, 220, 3, 1)
    + standing(170, 286, "#1e5b4f", "#34495e", SKIN[0], HAIR[0], [(214, 66), (250, 70)])
    + '<rect x="206" y="42" width="48" height="36" fill="#c99a63" stroke="#8c6a42" stroke-width="2"/>')

scenes["e2-photo-3"] = svg("A restaurant table set with plates and glasses",
    '<rect width="480" height="320" fill="#f0e9df"/><rect y="292" width="480" height="28" fill="#a58b6f"/>'
    + '<rect x="40" y="40" width="150" height="110" fill="#dde6e1" stroke="#8a6a4f" stroke-width="5"/>'
    + rtable(300).replace('rx="70"', 'rx="110"') )

scenes["e2-photo-4"] = svg("Two men walking along a sidewalk in front of some shops",
    '<rect width="480" height="320" fill="#e2e9e4"/>'
    + "".join(f'<rect x="{x}" y="40" width="150" height="190" fill="{c}"/><rect x="{x+15}" y="80" width="120" height="80" fill="#e3eae6" stroke="#76837c" stroke-width="4"/><rect x="{x}" y="54" width="150" height="14" fill="#5b665f"/>' for x, c in [(10, "#c9b8a0"), (165, "#b9c6b8"), (320, "#d8c7a8")])
    + '<rect y="230" width="480" height="60" fill="#cdd2cc"/><rect y="290" width="480" height="30" fill="#76837c"/>'
    + standing(170, 286, "#34453c", "#2c3b34", SKIN[1], HAIR[1], [(156, 206), (188, 206)])
    + standing(240, 286, "#a8642a", "#2c3b34", SKIN[2], HAIR[2], [(226, 206), (256, 206)]))

scenes["e2-photo-5"] = svg("A boat tied to a wooden dock",
    water + '<rect x="0" y="170" width="260" height="22" fill="#8a6a4f"/>' + "".join(f'<rect x="{x}" y="192" width="10" height="44" fill="#6f543e"/>' for x in [30, 120, 210])
    + '<rect x="236" y="150" width="12" height="80" fill="#6f543e"/>' + boat(270, "#3b6c86").replace("M310 214 L", "M310 214 L")
    + '<path d="M246 160 Q300 170 400 216" stroke="#d1c7b0" stroke-width="3" fill="none"/>')

scenes["e2-photo-6"] = svg("A woman examining an item on a store shelf",
    '<rect width="480" height="320" fill="#efeee9"/><rect y="270" width="480" height="50" fill="#e6e1d6"/>' + shelf(250, 200)
    + standing(170, 272, "#9b3b2f", "#2c3e50", SKIN[3], HAIR[2], [(208, 150), (214, 160)], long_hair=True)
    + '<rect x="202" y="128" width="22" height="32" rx="3" fill="#d1a640" stroke="#a8642a" stroke-width="2"/>')

# Diagnóstico
scenes["diag-photo-1"] = svg("A man typing on a keyboard at his desk",
    office_bg + desk(150, 210, 260)
    + '<rect x="270" y="120" width="110" height="74" rx="4" fill="#2f3640"/><rect x="276" y="126" width="98" height="62" fill="#e3eae6"/><rect x="318" y="194" width="14" height="16" fill="#4a5361"/>'
    + '<rect x="236" y="202" width="70" height="8" rx="2" fill="#4a5361"/>'
    + chair(170, 230, face=1) + seated(170, 230, "#2f5d73", "#2c3e50", SKIN[0], HAIR[3], [(240, 200), (262, 200)]))

scenes["diag-photo-2"] = svg("Chairs arranged in rows facing an empty podium",
    '<rect width="480" height="320" fill="#eceee9"/><rect y="200" width="480" height="120" fill="#cdd2cc"/>'
    + '<path d="M210 100 L270 100 L262 200 L218 200z" fill="#8a6a4f"/><rect x="204" y="92" width="72" height="12" rx="3" fill="#6f543e"/>'
    + "".join(f'<rect x="{x}" y="{y}" width="34" height="8" rx="2" fill="#3d4842"/><rect x="{x}" y="{y-30}" width="34" height="30" rx="4" fill="#3d4842"/><rect x="{x+3}" y="{y+8}" width="4" height="22" fill="#3d4842"/><rect x="{x+27}" y="{y+8}" width="4" height="22" fill="#3d4842"/>'
              for y in [236, 284] for x in range(40, 440, 56)))

def bar_chart(label, title, bars, vmax, fmt):
    body = t(240, 30, title, 16, 700)
    base, top, x0 = 270, 60, 70
    bw = 360 / len(bars)
    body += f'<line x1="{x0}" y1="{base}" x2="{x0+370}" y2="{base}" stroke="#4d5a53" stroke-width="2"/>'
    for i, (name, v) in enumerate(bars):
        h = (base - top) * v / vmax
        x = x0 + 10 + i * bw
        body += f'<rect x="{x+bw*0.18:.0f}" y="{base-h:.0f}" width="{bw*0.64:.0f}" height="{h:.0f}" fill="#2f5d73"/>'
        body += t(x + bw / 2, base - h - 8, fmt(v), 13, 700)
        for k, word in enumerate(name.split(" ")):
            body += t(x + bw / 2, base + 18 + k * 15, word, 12)
    return svg(label, body, bg="#f5f6f3")

scenes["e1-chart"] = bar_chart("Customer satisfaction by area: price 4.3, product quality 4.5, delivery speed 3.9, customer support 2.1",
    "Customer Satisfaction (1–5)", [("Price", 4.3), ("Product quality", 4.5), ("Delivery speed", 3.9), ("Customer support", 2.1)], 5, lambda v: f"{v:.1f}")
scenes["e3-chart"] = bar_chart("Percentage of waste recycled: January 20, February 24, March 28, April 41, May 44",
    "Waste Recycled (%)", [("January", 20), ("February", 24), ("March", 28), ("April", 41), ("May", 44)], 50, lambda v: f"{v}%")
scenes["e4-chart"] = bar_chart("Sales by region in thousands of dollars: North 520, East 410, South 360, West 150",
    "Sales by Region ($ thousands)", [("North", 520), ("East", 410), ("South", 360), ("West", 150)], 600, lambda v: f"{v}")
scenes["e5-chart"] = bar_chart("Customer complaints by topic: waiting time 120, billing errors 85, deliveries 40, product quality 15",
    "Customer Complaints (last quarter)", [("Waiting time", 120), ("Billing errors", 85), ("Deliveries", 40), ("Product quality", 15)], 140, lambda v: f"{v}")
scenes["e6-chart"] = bar_chart("How employees travel to work: drive alone 50 percent, bus 25 percent, carpool 15 percent, bicycle 10 percent",
    "How Employees Get to Work (%)", [("Drive alone", 50), ("Bus", 25), ("Carpool", 15), ("Bicycle", 10)], 60, lambda v: f"{v}%")
scenes["e7-chart"] = bar_chart("Web site visits by device: smartphone 58 percent, computer 27 percent, tablet 10 percent, smart TV 5 percent",
    "Web Site Visits by Device (%)", [("Smartphone", 58), ("Computer", 27), ("Tablet", 10), ("Smart TV", 5)], 70, lambda v: f"{v}%")
scenes["e8-chart"] = bar_chart("Monthly electricity use in thousands of kilowatt-hours: January 44, February 52, March 39, April 35",
    "Electricity Use (thousand kWh)", [("January", 44), ("February", 52), ("March", 39), ("April", 35)], 60, lambda v: f"{v}")
scenes["e9-chart"] = bar_chart("Preferred training methods: online courses 45 percent, in-person workshops 30 percent, short videos 17 percent, one-on-one coaching 8 percent",
    "Preferred Training Method (%)", [("Online courses", 45), ("Workshops", 30), ("Short videos", 17), ("Coaching", 8)], 50, lambda v: f"{v}%")
scenes["e10-chart"] = bar_chart("Sales by quarter in millions of dollars: first quarter 1.2, second 1.6, third 1.9, fourth 2.6",
    "Sales by Quarter ($ millions)", [("Q1", 1.2), ("Q2", 1.6), ("Q3", 1.9), ("Q4", 2.6)], 3, lambda v: f"{v:.1f}")
scenes["e2-chart"] = bar_chart("Monthly web site visits: July 42,000; August 31,000; September 48,000; October 55,000",
    "Web Site Visits", [("July", 42000), ("August", 31000), ("September", 48000), ("October", 55000)], 60000, lambda v: f"{v:,}")

for name, content in scenes.items():
    open(OUT + name + ".svg", "w").write(recolor(content))
print(len(scenes), "scenes")
