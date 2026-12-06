# Genera las ilustraciones de Part 1 (SVG planos, mismo estilo que el simulacro 1).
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

for name, content in scenes.items():
    open(OUT + name + ".svg", "w").write(content)
print(len(scenes), "scenes")
