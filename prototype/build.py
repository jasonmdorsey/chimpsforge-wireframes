"""Builds two self-contained HTML files from prototype/src:

  chimpsforge-wireframe.html                  the version to send to the client (flame chimp logo only)
  chimpsforge-wireframe-logo-options.html     the same, plus the logo comparison page
  chimpsforge-admin-wireframe.html            wireframe of the editing (admin) side of the site

The three files are also copied into ../docs with the names GitHub Pages expects:
  docs/index.html, docs/admin.html, docs/logo-options.html

Run: python prototype/build.py
(Logo files in prototype/brand are made separately by prototype/tools/make_brand_assets.py)
"""
import base64, pathlib, re, shutil, urllib.parse

root = pathlib.Path(__file__).parent
src = root / "src"
template = (src / "template.html").read_text(encoding="utf-8")
css = (src / "styles.css").read_text(encoding="utf-8")
# Poppins (SIL Open Font License) embedded so both themes use the same font on any device
font_css = "".join(
    '@font-face{font-family:"Poppins";font-weight:%d;font-style:normal;font-display:swap;src:url(data:font/woff2;base64,%s) format("woff2")}'
    % (w, base64.b64encode((src / "fonts" / f"Poppins-{n}.woff2").read_bytes()).decode())
    for n, w in (("Regular", 400), ("SemiBold", 600), ("ExtraBold", 800))
)
css = css.replace("/*FONTS*/", font_css)
js = (src / "site.js").read_text(encoding="utf-8")
symbols = (src / "logo-simple.html").read_text(encoding="utf-8")
favicon_svg = (root / "brand" / "favicon.svg").read_text(encoding="utf-8")
favicon = '<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,' + urllib.parse.quote(favicon_svg.strip()) + '">'


def inline_img(m):
    data = (src / m.group(1)).read_bytes()
    mime = "image/svg+xml" if m.group(1).endswith(".svg") else "image/jpeg"
    return 'src="data:' + mime + ';base64,' + base64.b64encode(data).decode() + '"'


def strip(html, tag):
    return re.sub(rf"<!--{tag}-->.*?<!--/{tag}-->", "", html, flags=re.S)


def build(client, name):
    html = template
    if client:
        for tag in ("LOGOPAGE", "LOGOLINK", "ORIG"):
            html = strip(html, tag)
        html = html.replace("<!--CLIENTFLAG-->", "<script>window.CF_CLIENT=true</script>")
    else:
        html = re.sub(r"<!--/?(LOGOPAGE|LOGOLINK|ORIG)-->", "", html)
        html = html.replace("<!--CLIENTFLAG-->", "")
    html = re.sub(r'src="(img/[^"]+)"', inline_img, html)
    html = html.replace("<!--LOGOSIMPLE-->", symbols).replace("<!--FAVICON-->", favicon)
    html = html.replace("/*CSS*/", css).replace("/*JS*/", js)
    out = root / name
    out.write_text(html, encoding="utf-8")
    print(out.name, round(out.stat().st_size / 1024), "KB")


build(True, "chimpsforge-wireframe.html")
build(False, "chimpsforge-wireframe-logo-options.html")


def build_admin():
    html = (src / "admin.html").read_text(encoding="utf-8")
    admin_css = (src / "admin.css").read_text(encoding="utf-8").replace("/*FONTS*/", font_css)
    admin_js = (src / "admin.js").read_text(encoding="utf-8")
    # each photo is embedded once and shared by every screen
    imgs = {
        p.stem: "data:image/jpeg;base64," + base64.b64encode(p.read_bytes()).decode()
        for p in sorted((src / "img").glob("*.jpg"))
    }
    imgs_js = "window.IMGS=" + __import__("json").dumps(imgs) + ";"
    html = html.replace("<!--LOGOSIMPLE-->", symbols).replace("<!--FAVICON-->", favicon)
    html = html.replace("/*CSS*/", admin_css).replace("/*IMGS*/", imgs_js).replace("/*JS*/", admin_js)
    out = root / "chimpsforge-admin-wireframe.html"
    out.write_text(html, encoding="utf-8")
    print(out.name, round(out.stat().st_size / 1024), "KB")


build_admin()

# Copy to docs/ for GitHub Pages (repo root is the parent of prototype/)
docs = root.parent / "docs"
docs.mkdir(exist_ok=True)
for built, published in (
    ("chimpsforge-wireframe.html", "index.html"),
    ("chimpsforge-admin-wireframe.html", "admin.html"),
    ("chimpsforge-wireframe-logo-options.html", "logo-options.html"),
):
    shutil.copyfile(root / built, docs / published)
print("copied to", docs)
