#!/usr/bin/env python3
"""Cut an asset sheet (separate paper pieces on a flat green background) into one transparent PNG per piece.

usage: python showcase/vox-collage/extract.py <sheet.png> <out_dir> [--min-area 1500]

How: green key (G well above max(R,B)) with a soft edge and despill, then connected components give one piece each.
Pieces come out in reading order (top row first, left to right) as 01.png, 02.png ... plus _montage.jpg with the numbers drawn on it,
so you can map numbers to names in the page. Needs Pillow, numpy, scipy.
"""
import sys, os
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi

args = sys.argv[1:]
src, out = args[0], args[1]
min_area = int(args[args.index('--min-area') + 1]) if '--min-area' in args else 1500
os.makedirs(out, exist_ok=True)

im = Image.open(src).convert('RGB')
a = np.asarray(im).astype(np.float32)
R, G, B = a[..., 0], a[..., 1], a[..., 2]
green = G - np.maximum(R, B)                       # how much greener than the other channels
alpha = np.clip(1.0 - (green - 25.0) / 70.0, 0.0, 1.0)      # <=25 solid piece, >=95 pure background
alpha[(G < 120)] = 1.0                              # dark pixels are never the key colour
# despill: pull leftover green on the edges back toward the other channels
spill = np.minimum(G, np.maximum(R, B) + 6.0)
G2 = np.where(green > 0, spill, G)
rgb = np.stack([R, G2, B], -1)
rgba = np.dstack([rgb, alpha * 255.0]).clip(0, 255).astype(np.uint8)

solid = alpha > 0.5
solid = ndi.binary_closing(solid, iterations=2)
lab, n = ndi.label(solid)
boxes = []
for i, sl in enumerate(ndi.find_objects(lab), 1):
    if sl is None:
        continue
    area = int((lab[sl] == i).sum())
    if area < min_area:
        continue
    y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
    boxes.append((y0, x0, y1, x1, i, area))
# reading order: rows of similar y, then x
boxes.sort(key=lambda b: (round(b[0] / 160), b[1]))
mont = im.copy(); d = ImageDraw.Draw(mont)
for k, (y0, x0, y1, x1, i, area) in enumerate(boxes, 1):
    pad = 4
    ya, yb, xa, xb = max(0, y0 - pad), min(im.height, y1 + pad), max(0, x0 - pad), min(im.width, x1 + pad)
    piece = rgba[ya:yb, xa:xb].copy()
    mask = ndi.binary_dilation(lab[ya:yb, xa:xb] == i, iterations=3)       # drop neighbouring pieces that fall inside this box
    piece[..., 3] = np.where(mask, piece[..., 3], 0)
    Image.fromarray(piece, 'RGBA').save(os.path.join(out, f'{k:02d}.png'))
    d.rectangle([x0, y0, x1, y1], outline=(255, 0, 255), width=3); d.text((x0 + 6, y0 + 4), str(k), fill=(255, 0, 255))
    print(f'{k:02d}  {x1 - x0}x{y1 - y0}  at ({x0},{y0})')
mont.save(os.path.join(out, '_montage.jpg'), quality=85)
print('pieces:', len(boxes))
