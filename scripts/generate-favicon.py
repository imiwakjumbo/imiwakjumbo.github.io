#!/usr/bin/env python3
"""Generate portrait-derived favicon derivatives (owner-authorized exception).

The owner authorized (31 December 2026 follow-up instruction, item 13) creating
a favicon from the approved formal portrait. This script performs a
deterministic square crop and resize of the unchanged source photograph:

  1. The source is public/images/portraits/imiwak-portrait.jpeg (the approved
     formal studio portrait, hash-pinned by the verification suite).
  2. The crop box below is fixed. It was located once with a deterministic
     skin-tone row/column density analysis (scripts/analyze_face_crop.py,
     retained for provenance): face row band 192..680, column band 464..692,
     giving a face centre of (578, 436). The 640px square adds fixed headroom
     above the face and a little shoulder below, emphasizing the face.
  3. Resizes use LANCZOS with no retouching, no generative processing and no
     change to the person's appearance.

Outputs:
  src/app/icon.png       512x512  (Next.js App Router icon convention)
  src/app/apple-icon.png 180x180  (Apple touch icon convention)
  public/favicon.ico     16/32/48 (classic multi-size ICO)

Every output hash is pinned in scripts/verify-content.mjs, so any accidental
modification of these derivatives fails the build.
"""
from PIL import Image

import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "public/images/portraits/imiwak-portrait.jpeg"

# Fixed crop constants (see module docstring for provenance).
CROP_CENTER_X = 578
CROP_CENTER_Y = 436
CROP_SIZE = 640

CROP_BOX = (
    CROP_CENTER_X - CROP_SIZE // 2,
    CROP_CENTER_Y - CROP_SIZE // 2,
    CROP_CENTER_X + CROP_SIZE // 2,
    CROP_CENTER_Y + CROP_SIZE // 2,
)


def main() -> None:
    source = Image.open(SRC).convert("RGB")
    if source.size != (1122, 1402):
        raise SystemExit(f"unexpected source dimensions: {source.size}")

    # Fail loudly if the fixed crop would leave the image bounds.
    x0, y0, x1, y1 = CROP_BOX
    if x0 < 0 or y0 < 0 or x1 > source.width or y1 > source.height:
        raise SystemExit(f"crop box {CROP_BOX} outside source bounds")

    face = source.crop(CROP_BOX)

    icon = face.resize((512, 512), Image.LANCZOS)
    icon.save(ROOT / "src/app/icon.png", optimize=True)

    apple = face.resize((180, 180), Image.LANCZOS)
    apple.save(ROOT / "src/app/apple-icon.png", optimize=True)

    ico_source = face.resize((48, 48), Image.LANCZOS)
    ico_source.save(
        ROOT / "public/favicon.ico",
        sizes=[(16, 16), (32, 32), (48, 48)],
    )

    print("generated src/app/icon.png (512), src/app/apple-icon.png (180), public/favicon.ico (16/32/48)")


if __name__ == "__main__":
    main()
