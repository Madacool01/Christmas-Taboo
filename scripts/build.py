import base64
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
SRC = ROOT / "src"


def b64(path: Path) -> str:
    return base64.b64encode(path.read_bytes()).decode("ascii")


def data_uri(path: Path, mime: str) -> str:
    return f"data:{mime};base64,{b64(path)}"


html = (SRC / "index.template.html").read_text(encoding="utf-8")
css = (SRC / "styles.css").read_text(encoding="utf-8")
js = (SRC / "app.js").read_text(encoding="utf-8")

replacements = {
    "__CSS__": css,
    "__JS__": js,
    "__GSAP__": (ASSETS / "gsap.min.js").read_text(encoding="utf-8"),
    "__SCROLLTRIGGER__": (ASSETS / "ScrollTrigger.min.js").read_text(encoding="utf-8"),
    "__FONT_400__": b64(ASSETS / "fonts" / "satoshi-400.woff2"),
    "__FONT_500__": b64(ASSETS / "fonts" / "satoshi-500.woff2"),
    "__FONT_700__": b64(ASSETS / "fonts" / "satoshi-700.woff2"),
    "__FONT_900__": b64(ASSETS / "fonts" / "satoshi-900.woff2"),
    "__IMG_ALPINE__": data_uri(ASSETS / "alpine.webp", "image/webp"),
    "__IMG_TABLE__": data_uri(ASSETS / "table.webp", "image/webp"),
    "__IMG_SKI__": data_uri(ASSETS / "ski.webp", "image/webp"),
}

for key, value in replacements.items():
    html = html.replace(key, value)

for leftover in replacements:
    if leftover in html:
        raise SystemExit(f"Placeholder {leftover} was not replaced")

out = ROOT / "index.html"
out.write_text(html, encoding="utf-8", newline="\n")
print(f"Built {out.name}: {out.stat().st_size / 1024:.0f} KB")
