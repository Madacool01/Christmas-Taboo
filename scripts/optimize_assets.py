from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent.parent
assets = root / "assets"

jobs = [
    ("alpine.jpg", "alpine.webp", (1500, 1200), 82),
    ("table.jpg", "table.webp", (1100, 1100), 80),
    ("ski.jpg", "ski.webp", (900, 1100), 80),
]

for src, dst, max_size, quality in jobs:
    img = Image.open(assets / src).convert("RGB")
    img = ImageOps.fit(img, max_size, method=Image.Resampling.LANCZOS)
    out = assets / dst
    img.save(out, "WEBP", quality=quality, method=6)
    print(f"{dst}: {out.stat().st_size / 1024:.0f} KB, {img.size}")
