"""Builds clean vector logo files in prototype/brand/ for the flame chimp.

The mark is boolean-combined into real paths (no masks), so sign-makers, printers and designers can open it.
The wordmark is Poppins ExtraBold (SIL Open Font License) converted to outlines, so no font is needed.

Run: python prototype/tools/make_brand_assets.py
"""
import pathlib
import pathops
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parent / "brand"
OUT.mkdir(exist_ok=True)

ORANGE, CHARCOAL, BLACK, WHITE = "#E0610F", "#202428", "#000000", "#FFFFFF"
K = 0.5522847498


def ntos(v):
    return ("%.2f" % v).rstrip("0").rstrip(".")


def ellipse(cx, cy, rx, ry):
    p = pathops.Path()
    p.moveTo(cx + rx, cy)
    p.cubicTo(cx + rx, cy + K * ry, cx + K * rx, cy + ry, cx, cy + ry)
    p.cubicTo(cx - K * rx, cy + ry, cx - rx, cy + K * ry, cx - rx, cy)
    p.cubicTo(cx - rx, cy - K * ry, cx - K * rx, cy - ry, cx, cy - ry)
    p.cubicTo(cx + K * rx, cy - ry, cx + rx, cy - K * ry, cx + rx, cy)
    p.close()
    return p


def circle(cx, cy, r):
    return ellipse(cx, cy, r, r)


def flame():
    p = pathops.Path()
    p.moveTo(50, 3)
    for c in [(56, 13, 66, 21, 64, 33), (63, 41, 57, 45, 50, 45), (43, 45, 37, 41, 36, 33),
              (35, 27, 39, 22, 43, 17), (44, 23, 46, 25, 48, 25), (51, 17, 48, 10, 50, 3)]:
        p.cubicTo(*c)
    p.close()
    return p


def union(*paths):
    out = paths[0]
    for q in paths[1:]:
        out = pathops.op(out, q, pathops.PathOp.UNION)
    return out


def path_d(path):
    pen = SVGPathPen(None, ntos=ntos)
    path.draw(pen)
    return pen.getCommands()


# ---- the mark (coordinates match the wireframe symbol) ----
solid = union(circle(50, 63, 29), circle(16, 64, 11), circle(84, 64, 11), flame())
cut = union(circle(41, 58, 10.5), circle(59, 58, 10.5), ellipse(50, 73, 13, 10.5),
            circle(16, 64, 5), circle(84, 64, 5))
mark = pathops.op(solid, cut, pathops.PathOp.DIFFERENCE)
mark = union(mark, circle(41, 60, 3), circle(59, 60, 3))
MARK_D = path_d(mark)
MX0, MY0, MX1, MY1 = 5, 3, 95, 92  # mark bounds

# ---- the wordmark, as outlines ----
font = TTFont(HERE / "fonts" / "Poppins-ExtraBold.ttf")
upm = font["head"].unitsPerEm
cap = font["OS/2"].sCapHeight
gs = font.getGlyphSet()
cmap = font.getBestCmap()
FS = 40.0
s = FS / upm
tracking = 0.03 * FS
baseline = 47.5 + cap * s / 2
x = MX1 + 20  # gap after the mark


def word(text):
    global x
    d = []
    for ch in text:
        g = cmap[ord(ch)]
        pen = SVGPathPen(gs, ntos=ntos)
        gs[g].draw(TransformPen(pen, (s, 0, 0, -s, x, baseline)))
        d.append(pen.getCommands())
        x += font["hmtx"][g][0] * s + tracking
    return " ".join(d)


CHIMPS_D = word("CHIMPS")
FORGE_D = word("FORGE")
WORD_END = x - tracking
PAD = 2


def svg(w, h, vb, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{w}" height="{h}" role="img" aria-label="{title}">'
            f'<title>{title}</title>{body}</svg>\n')


def mark_svg(color, name):
    vb = f"{MX0 - PAD} {MY0 - PAD} {MX1 - MX0 + 2 * PAD} {MY1 - MY0 + 2 * PAD}"
    w, h = MX1 - MX0 + 2 * PAD, MY1 - MY0 + 2 * PAD
    (OUT / f"chimpsforge-mark-{name}.svg").write_text(
        svg(w * 4, h * 4, vb, f'<path fill="{color}" d="{MARK_D}"/>', "ChimpsForge flame chimp mark"), encoding="utf-8")


def lockup_svg(mark_c, chimps_c, forge_c, name):
    vb = f"{MX0 - PAD} {MY0 - PAD} {WORD_END - MX0 + 2 * PAD:.2f} {MY1 - MY0 + 2 * PAD}"
    w, h = WORD_END - MX0 + 2 * PAD, MY1 - MY0 + 2 * PAD
    body = (f'<path fill="{mark_c}" d="{MARK_D}"/>'
            f'<path fill="{chimps_c}" d="{CHIMPS_D}"/><path fill="{forge_c}" d="{FORGE_D}"/>')
    (OUT / f"chimpsforge-logo-{name}.svg").write_text(
        svg(round(w * 4), round(h * 4), vb, body, "ChimpsForge"), encoding="utf-8")


for color, name in [(ORANGE, "orange"), (CHARCOAL, "charcoal"), (BLACK, "black"), (WHITE, "white")]:
    mark_svg(color, name)

lockup_svg(ORANGE, WHITE, ORANGE, "on-dark")        # for charcoal / dark backgrounds
lockup_svg(CHARCOAL, CHARCOAL, ORANGE, "on-light")  # for white / light backgrounds
lockup_svg(BLACK, BLACK, BLACK, "mono-black")
lockup_svg(WHITE, WHITE, WHITE, "mono-white")

# favicon: orange mark, square canvas, readable on light and dark browser tabs
(OUT / "favicon.svg").write_text(
    svg(64, 64, "0 -2 100 100", f'<path fill="{ORANGE}" d="{MARK_D}"/>', "ChimpsForge"), encoding="utf-8")

(OUT / "README.txt").write_text(
    "ChimpsForge logo files (concept version)\n"
    "=======================================\n"
    "chimpsforge-mark-*.svg      Flame chimp on its own: orange, charcoal, black, white\n"
    "chimpsforge-logo-on-dark    Mark + wordmark for dark backgrounds (orange mark, white CHIMPS, orange FORGE)\n"
    "chimpsforge-logo-on-light   Mark + wordmark for light backgrounds\n"
    "chimpsforge-logo-mono-*     One-colour versions for stamps, engraving, laser cutting, print\n"
    "favicon.svg                 Browser tab icon\n\n"
    "Colours: orange #E0610F, charcoal #202428\n"
    "Wordmark font: Poppins ExtraBold (SIL Open Font License), converted to outlines.\n"
    "These are concept drawings. A designer should refine the flame and proportions before final use.\n",
    encoding="utf-8")

print("wrote", sorted(p.name for p in OUT.iterdir()))
