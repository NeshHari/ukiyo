"""The pictures: banner, sharing picture, icon, button and the wave. Letters are outlines from lettering.json."""
import json
from pathlib import Path

LETTERS = json.loads((Path(__file__).resolve().parent / "lettering.json").read_text(encoding="utf-8"))

# The wave
CURL = ("M-600 424C-420 384 -220 436 -80 424C100 380 330 410 500 446C680 484 870 500 990 412C1094 336 1096 192 1000 138C930 98 838 134 798 232"
        "C770 96 890 14 1090 10C1300 6 1400 120 1530 180C1660 240 1900 262 2200 262V900H-600Z")
BACK = "M1010 900C1016 640 1090 420 1190 330C1300 236 1420 300 2200 520V900Z"
SWELL = "M-600 470C-420 500 -260 510 -120 482C120 436 340 462 560 494C820 524 1080 520 1240 448C1370 392 1560 372 1760 400C1900 420 2000 420 2200 400V900H-600Z"
FOAM = "M838.1 88.9A7.5 7.5 0 1 0 828.3 99.5A10.1 10.1 0 1 0 817.3 114.1A13.6 13.6 0 1 0 806.1 134.8A15.2 15.2 0 1 0 797.2 162.6A18.4 18.4 0 1 0 794.0 195.9A25 25 0 1 0 815.1 198.4A18.7 18.7 0 1 0 837.0 169.9A17.3 17.3 0 1 0 860.4 149.1A16.7 16.7 0 1 0 885.1 134.4A12.9 12.9 0 1 0 908.4 126.0A11.2 11.2 0 1 0 928.5 122.5A10.1 10.1 0 1 0 945.9 122.1A7.6 7.6 0 1 0 960.5 123.7L960.5 123.7L955.0 122.9L949.6 122.3L944.1 122.0L938.6 122.0L933.1 122.1L927.5 122.6L922.0 123.3L916.6 124.2L911.1 125.4L905.6 126.8L900.2 128.4L894.8 130.3L889.5 132.5L884.2 134.9L879.0 137.5L873.8 140.3L868.7 143.4L863.7 146.7L858.8 150.3L853.9 154.1L849.2 158.1L844.5 162.4L839.9 166.8L835.5 171.5L831.2 176.5L827.0 181.6L822.9 187.0L818.9 192.6L815.1 198.4L811.5 204.5L808.0 210.7L804.7 217.2L801.5 223.9L798.5 230.8L796.8 225.5L795.3 215.9L794.4 206.6L794.0 197.4L794.1 188.4L794.6 179.6L795.6 171.0L797.2 162.6L799.1 154.4L801.6 146.4L804.5 138.6L807.8 131.0L811.6 123.6L815.8 116.5L820.5 109.5L825.6 102.8L831.1 96.3L837.0 90.0Z"
SPRAY = [(742, 190, 7), (716, 232, 4.5), (752, 132, 5), (778, 284, 5), (704, 158, 3), (764, 262, 3), (812, 74, 4), (690, 204, 3), (790, 46, 3)]


def write(font, what, x, y, size, fill, middle=False):
    """A line of text as outlines, with y at its foot."""
    signs, k = [LETTERS[font][c] for c in what], size / 1000
    if middle:
        x -= sum(w for w, _ in signs) * k / 2
    out = []
    for w, d in signs:
        if d:
            out.append(f'<path transform="translate({x:.1f} {y:.1f}) scale({k:.4g})" d="{d}"/>')
        x += w * k
    return f'<g fill="{fill}">{"".join(out)}</g>'


def wave(foam, rim, key, water):
    """The wave, 1600 by 540. Each band of water is a wide stroke along the edge, clipped to the shape. `water` has six blues, the light one first."""
    def bands(path, name, steps):
        out = [f'<clipPath id="{name}"><path d="{path}"/></clipPath><g clip-path="url(#{name})"><path d="{path}" fill="{water[5]}"/>']
        for ink, wide in steps:
            out += [f'<path d="{path}" fill="none" stroke="{key}" stroke-width="{wide + 5}"/>', f'<path d="{path}" fill="none" stroke="{ink}" stroke-width="{wide}"/>']
        return "".join(out)
    drops = "".join(f'<circle cx="{x}" cy="{y}" r="{r}"/>' for x, y, r in SPRAY)
    edge = lambda path: f'<path d="{path}" fill="none" stroke="{rim}" stroke-width="9"/>'
    return "\n".join([
        f'<path d="{FOAM}" fill="{rim}" stroke="{rim}" stroke-width="9"/>',
        bands(CURL, "curl", [(water[4], 330), (water[3], 232), (water[2], 146), (water[1], 82), (foam, 40)]) + edge(CURL),
        bands(BACK, "back", [(water[4], 180), (water[3], 92), (water[2], 34)]) + "</g></g>",
        f'<path d="{FOAM}" fill="{foam}" stroke="{foam}" stroke-width="1.5"/>', f'<g fill="{foam}" stroke="{rim}" stroke-width="3">{drops}</g>',
        '<g class="swell">' + bands(SWELL, "swell", [(water[4], 72), (water[3], 30)]) + edge(SWELL) + "</g></g>"])


def inks(f, mix):
    blue = lambda share: mix(f.terminal, f.gunjo, share)
    if f.light:
        return f.terminal, f.gunjo, f.gunjo, [blue(s) for s in (0.14, 0.3, 0.48, 0.66, 0.84, 1)]
    return f.ink1, f.ink1, f.ground3, [f.mizu, *(blue(s) for s in (0.88, 0.62, 0.44, 0.31, 0.21))]


def banner(f, mix, made):
    out = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 520" role="img" aria-label="Ukiyo">', f"<!-- {made} -->",
           f'<clipPath id="all"><rect width="1600" height="520" rx="30"/></clipPath><g clip-path="url(#all)"><rect width="1600" height="520" fill="{f.raised}"/>',
           f'<circle cx="906" cy="308" r="99" fill="{f.accent}"/>', wave(*inks(f, mix)), write("pop", "Ukiyo", 88, 290, 188, f.text), "</g></svg>"]
    return "\n".join(out) + "\n"


def social(night, day, mix):
    """The sharing picture, half night and half day. assets/social.png is made from it."""
    def side(f, name):
        art = wave(*inks(f, mix)).replace('id="', f'id="{name}-').replace("url(#", f"url(#{name}-")
        return (f'<rect width="1200" height="630" fill="{f.raised}"/><g transform="translate(17 82) scale(.93)">'
                f'<circle cx="906" cy="308" r="99" fill="{f.accent}"/>{art}</g>')
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">'
            f'<clipPath id="right"><path d="M859.6 0H1200V630H859.6Z"/></clipPath>{side(night, "night")}{write("pop", "Ukiyo", 80, 268, 176, night.text)}'
            f'<g clip-path="url(#right)">{side(day, "day")}</g></svg>\n')


def button(f, night, day):
    """The README's link to the website."""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="248" height="56" viewBox="0 0 248 56" role="img" aria-label="Open the website">'
            f'<rect x="1" y="1" width="246" height="54" rx="27" fill="{f.raised}" stroke="{f.accent}" stroke-width="2"/>'
            f'<path d="M15 28a14 14 0 0 1 28 0z" fill="{day.accent}"/><path d="M15 28a14 14 0 0 0 28 0z" fill="{night.accent}"/>'
            + write("round", "Open the website", 57, 34.6, 19, f.text) + "</svg>\n")


def icon(night, day):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M1 16a15 15 0 0 1 30 0z" fill="{day.accent}"/>'
            f'<path d="M1 16a15 15 0 0 0 30 0z" fill="{night.accent}"/></svg>\n')


def foot():
    """The wave in the website's footer, with colours from site.css."""
    return ('<svg class="wave" viewBox="0 0 1600 540" aria-hidden="true">\n<circle cx="906" cy="308" r="99" fill="var(--ukiyo-role-accent)"/>\n'
            + wave("var(--foam)", "var(--rim)", "var(--key)", [f"var(--w{i})" for i in range(1, 7)]) + "\n</svg>")
