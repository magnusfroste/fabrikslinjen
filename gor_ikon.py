#!/usr/bin/env python3
"""gor_ikon.py – ikoner för Fabrikslinjen. Motiv: ett paket på ett transportband med en pil."""
import os
from PIL import Image, ImageDraw

GRÖN = (47, 125, 91, 255)
MÖRK = (31, 90, 64, 255)
CREME = (253, 248, 236, 255)
GUL = (232, 181, 58, 255)
HÄR = os.path.dirname(os.path.abspath(__file__))
UT = os.path.join(HÄR, "public")


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=GRÖN)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=GRÖN)
    k = S * safe
    m = (S - k) / 2
    # transportband
    band_y = m + k * 0.70
    d.rounded_rectangle([m + k * 0.10, band_y, m + k * 0.90, band_y + k * 0.13],
                        radius=k * 0.065, fill=CREME)
    # två hjul under bandet
    r = k * 0.055
    for cx in (m + k * 0.26, m + k * 0.74):
        d.ellipse([cx - r, band_y + k * 0.10 - r, cx + r, band_y + k * 0.10 + r], fill=MÖRK)
    # paket på bandet
    bx, by, bw, bh = m + k * 0.30, m + k * 0.28, k * 0.32, k * 0.34
    d.rounded_rectangle([bx, by, bx + bw, by + bh], radius=k * 0.03, fill=GUL)
    d.rectangle([bx + bw * 0.42, by, bx + bw * 0.58, by + bh], fill=MÖRK)
    # pil uppåt höger
    ax, ay = m + k * 0.72, m + k * 0.50
    d.line([m + k * 0.60, ay, ax, ay], fill=CREME, width=int(k * 0.055))
    d.polygon([(ax + k * 0.09, ay), (ax - k * 0.03, ay - k * 0.09), (ax - k * 0.03, ay + k * 0.09)],
              fill=CREME)
    return im.resize((size, size), Image.LANCZOS)


def main():
    for s in (512, 192, 48, 180):
        icon(s).save(os.path.join(UT, f"icon-{s}.png"))
    icon(512, full_bleed=True, safe=0.80).save(os.path.join(UT, "icon-maskable-512.png"))
    icon(192, full_bleed=True, safe=0.80).save(os.path.join(UT, "icon-maskable-192.png"))
    icon(180, full_bleed=True).save(os.path.join(UT, "apple-touch-icon.png"))
    icon(48).save(os.path.join(UT, "favicon-48.png"))
    icon(64).save(os.path.join(UT, "favicon.png"))
    print("ikoner skrivna")


if __name__ == "__main__":
    main()
