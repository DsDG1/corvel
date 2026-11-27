"""
Split src/assets/crow.png (815x1116) into layered 2D cutout rig parts (WebP with alpha)
and output a visual QA sheet to verify zero seams in extreme poses.
"""

from __future__ import annotations
import os
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_PATH = os.path.join(ROOT, "src", "assets", "crow.png")
OUT_DIR = os.path.join(ROOT, "src", "assets", "crow-parts")

# Exact sclera polygons in 815x1116 space (traced from zoomed coordinate grid)
LEFT_SCLERA_POLY = [
    (306, 189),
    (323, 198),
    (331, 224),
    (329, 258),
    (320, 286),
    (301, 304),
    (276, 305),
    (261, 290),
    (255, 263),
    (261, 232),
    (277, 205),
]

RIGHT_SCLERA_POLY = [
    (515, 211),
    (538, 221),
    (556, 245),
    (562, 276),
    (553, 308),
    (532, 331),
    (502, 333),
    (480, 319),
    (471, 290),
    (473, 256),
    (489, 227),
]

# Left & Right iris tilted ellipses (cx, cy, rx, ry, angle_deg)
LEFT_IRIS = (301.0, 251.5, 25.5, 51.0, 10.5)
RIGHT_IRIS = (506.0, 276.5, 31.5, 52.5, 2.0)


def make_poly_mask(size: tuple[int, int], pts: list[tuple[int, int]], blur: float = 0.0) -> Image.Image:
    m = Image.new("L", size, 0)
    ImageDraw.Draw(m).polygon(pts, fill=255)
    if blur > 0:
        m = m.filter(ImageFilter.GaussianBlur(blur))
    return m


def make_ellipse_mask(
    size: tuple[int, int],
    cx: float,
    cy: float,
    rx: float,
    ry: float,
    angle_deg: float,
    feather: float = 1.5,
) -> np.ndarray:
    w, h = size
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    dx = xx - cx
    dy = yy - cy
    rad = np.deg2rad(-angle_deg)
    ca, sa = np.cos(rad), np.sin(rad)
    ux = dx * ca - dy * sa
    uy = dx * sa + dy * ca
    dist = np.sqrt((ux / rx) ** 2 + (uy / ry) ** 2)
    # Smooth edge transition around dist = 1.0
    edge = feather / max(min(rx, ry), 1.0)
    alpha = np.clip((1.0 + edge * 0.5 - dist) / max(edge, 1e-4), 0.0, 1.0)
    return alpha


def apply_mask(src: Image.Image, mask_l: Image.Image) -> Image.Image:
    out = src.copy()
    src_a = np.array(out.getchannel("A"), dtype=np.float32)
    m = np.array(mask_l, dtype=np.float32) / 255.0
    out.putalpha(Image.fromarray(np.clip(src_a * m, 0, 255).astype(np.uint8)))
    return out


def sample_patch(src: Image.Image, box: tuple[int, int, int, int], target_size: tuple[int, int]) -> Image.Image:
    patch = src.crop(box)
    pw, ph = patch.size
    tw, th = target_size
    tiled = Image.new("RGBA", (tw, th))
    for y in range(0, th, ph):
        for x in range(0, tw, pw):
            # Alternate flips to avoid visible repetition seams
            tile = patch
            if (x // pw) % 2 == 1:
                tile = tile.transpose(Image.FLIP_LEFT_RIGHT)
            if (y // ph) % 2 == 1:
                tile = tile.transpose(Image.FLIP_TOP_BOTTOM)
            tiled.paste(tile, (x, y))
    return tiled


def inpaint_sclera(head_img: Image.Image, src_img: Image.Image) -> Image.Image:
    """Replace the iris regions inside sclera sockets with natural crayon white texture."""
    arr = np.array(head_img, dtype=np.float32)
    h, w, _ = arr.shape

    # Sample authentic warm paper-white sclera pixels from clean white zones of both eyes
    src_arr = np.array(src_img, dtype=np.float32)
    # Clean white zones: left eye left side (260..274, 228..282), right eye right side (540..555, 248..300)
    sample1 = src_arr[228:282, 260:274, :]
    sample2 = src_arr[248:300, 540:555, :]
    # Filter to light neutral pixels (avoiding stray dark specks)
    all_samples = np.concatenate([sample1.reshape(-1, 4), sample2.reshape(-1, 4)], axis=0)
    bright = all_samples[(all_samples[:, 0] > 215) & (all_samples[:, 1] > 215) & (all_samples[:, 2] > 215) & (all_samples[:, 3] > 240)]
    if len(bright) == 0:
        bright = np.array([[244, 243, 241, 255]], dtype=np.float32)

    rng = np.random.default_rng(42)
    sclera_tex = bright[rng.integers(0, len(bright), size=(h, w))]
    # Subtle Gaussian smoothing so crayon grain feels organic rather than harsh salt-pepper
    tex_img = Image.fromarray(sclera_tex.astype(np.uint8), "RGBA").filter(ImageFilter.GaussianBlur(0.8))
    tex_arr = np.array(tex_img, dtype=np.float32)

    # Combine both iris masks (slightly expanded by +2px to eliminate any red fringe)
    # AND intersect with sclera polygons so surrounding black feathers stay 100% untouched!
    l_sclera = np.array(make_poly_mask((w, h), LEFT_SCLERA_POLY, blur=1.2), dtype=np.float32) / 255.0
    r_sclera = np.array(make_poly_mask((w, h), RIGHT_SCLERA_POLY, blur=1.2), dtype=np.float32) / 255.0

    l_iris_exp = make_ellipse_mask((w, h), LEFT_IRIS[0], LEFT_IRIS[1], LEFT_IRIS[2] + 3.0, LEFT_IRIS[3] + 3.0, LEFT_IRIS[4], feather=2.5)
    r_iris_exp = make_ellipse_mask((w, h), RIGHT_IRIS[0], RIGHT_IRIS[1], RIGHT_IRIS[2] + 3.0, RIGHT_IRIS[3] + 3.0, RIGHT_IRIS[4], feather=2.5)

    fill_mask = np.clip(l_sclera * l_iris_exp + r_sclera * r_iris_exp, 0.0, 1.0)
    # Also paint subtle soft ambient shadow near the top of the sclera for depth
    yy = np.linspace(0, 1, h, dtype=np.float32)[:, None, None]
    shade = np.where((yy > 0.165) & (yy < 0.21), 0.94, 1.0)
    tex_arr[:, :, :3] *= shade

    m3 = fill_mask[:, :, None]
    arr[:, :, :3] = arr[:, :, :3] * (1.0 - m3) + tex_arr[:, :, :3] * m3
    arr[:, :, 3] = np.maximum(arr[:, :, 3], fill_mask * 255.0)
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGBA")


def extract_iris(src_img: Image.Image, sclera_poly: list[tuple[int, int]], iris_params: tuple[float, float, float, float, float]) -> Image.Image:
    """Extract only the original hand-drawn red iris + black pupil + white specular highlight."""
    w, h = src_img.size
    arr = np.array(src_img, dtype=np.float32)
    cx, cy, rx, ry, ang = iris_params

    # Slightly tightened ellipse inside the sclera so no white sclera rim bleeds around the iris
    ell = make_ellipse_mask((w, h), cx, cy, rx, ry, ang, feather=2.2)
    scl = np.array(make_poly_mask((w, h), sclera_poly, blur=1.0), dtype=np.float32) / 255.0

    # Keep the central highlight (high brightness inside upper-inner ellipse), while trimming outer white sclera rim
    r, g, b, a = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2], arr[:, :, 3]
    is_outer_ring = ell < 0.72
    is_white_rim = (r > 195) & (g > 195) & (b > 195) & is_outer_ring

    mask = ell * scl
    mask = np.where(is_white_rim, mask * 0.0, mask)
    # Smooth the trimmed edge very slightly
    mask_img = Image.fromarray(np.clip(mask * 255.0, 0, 255).astype(np.uint8), "L").filter(ImageFilter.GaussianBlur(0.6))
    return apply_mask(src_img, mask_img)


def main() -> None:
    os.makedirs(OUT_DIR, exist_ok=True)
    src = Image.open(SRC_PATH).convert("RGBA")
    w, h = src.size
    print(f"Loaded {SRC_PATH}: {w}x{h}")

    # Sample authentic charcoal crayon feather texture from forehead (345..455, 85..175)
    feather_fill = sample_patch(src, (345, 85, 455, 175), (w, h))

    # 1. HEAD BASE (top down to neck crease with gentle overlap under chin)
    head_poly = [
        (0, 0), (w, 0), (w, 425),
        (670, 425), (595, 432), (510, 428),
        (425, 420), (355, 408), (285, 412),
        (205, 405), (0, 400),
    ]
    head_mask = make_poly_mask((w, h), head_poly, blur=3.0)
    head_raw = apply_mask(src, head_mask)
    head_base = inpaint_sclera(head_raw, src)

    # 2. EYES (exact original hand-drawn irises)
    eye_left_iris = extract_iris(src, LEFT_SCLERA_POLY, LEFT_IRIS)
    eye_right_iris = extract_iris(src, RIGHT_SCLERA_POLY, RIGHT_IRIS)

    # 3. EYELID TEXTURE (small seamless tile from forehead charcoal feathers)
    eyelid_tex = src.crop((345, 85, 465, 185)).convert("RGBA")

    # 4. LEFT WING (viewer's left, with purple wrist cuff; overlaps shoulder at ~245, 520)
    wing_left_poly = [
        (0, 465), (265, 470), (275, 525),
        (248, 575), (218, 635), (204, 710),
        (200, 800), (195, 895), (0, 895),
    ]
    wing_left_mask = make_poly_mask((w, h), wing_left_poly, blur=3.5)
    wing_left = apply_mask(src, wing_left_mask)

    # 5. RIGHT WING (viewer's right, with red-dial communicator & antenna; overlaps shoulder at ~585, 535)
    # Cleanly follows the outer edge of the brown satchel and stops above the diagonal tail boundary
    wing_right_poly = [
        (560, 485), (w, 485), (w, 865),
        (735, 865), (675, 845), (642, 765),
        (634, 660), (608, 590), (572, 535),
    ]
    wing_right_mask = make_poly_mask((w, h), wing_right_poly, blur=3.0)
    wing_right = apply_mask(src, wing_right_mask)

    # 6. TAIL FEATHERS (lower right, tucked behind torso; strictly below the right wingtip diagonal)
    tail_poly = [
        (535, 760), (632, 775), (685, 852),
        (755, 882), (755, 995), (565, 995),
        (520, 875),
    ]
    tail_mask = make_poly_mask((w, h), tail_poly, blur=3.0)
    tail = apply_mask(src, tail_mask)

    # 7. FEET & LEGS (extends upward to y=855 so torso squash never exposes a gap)
    feet_poly = [
        (90, 860), (430, 860), (455, 880),
        (720, 880), (720, h), (90, h),
    ]
    # Exclude tail feathers from feet layer on bottom-right (x > 650, y < 980)
    feet_mask_img = make_poly_mask((w, h), feet_poly, blur=3.0)
    # Subtract tail-tip area on far right above claws
    draw_fm = ImageDraw.Draw(feet_mask_img)
    draw_fm.polygon([(635, 855), (760, 855), (760, 985), (665, 985)], fill=0)
    feet_mask_img = feet_mask_img.filter(ImageFilter.GaussianBlur(2.0))
    feet = apply_mask(src, feet_mask_img)

    # 8. TORSO + SATCHEL (center body from neck y~380 to bottom torso feathers y~925)
    # Excludes outer wing tips, feet below legs, and outer tail, while extending slightly
    # into neck and armpit joints with authentic charcoal feather fill so rotation never shows white gaps!
    torso_poly = [
        (250, 395), (575, 395),
        (598, 535), (615, 625), (638, 725),
        (638, 795), (578, 860), (545, 918),
        (450, 912), (415, 885), (365, 922),
        (265, 922), (218, 845), (202, 735),
        (218, 625), (255, 530),
    ]
    torso_mask = make_poly_mask((w, h), torso_poly, blur=3.5)
    torso = apply_mask(src, torso_mask)

    # Reinforce torso neck & armpit overlap behind head/wings using real charcoal feather texture
    underlap_mask = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(underlap_mask)
    # Neck reinforcement ellipse (tucked behind head)
    d.ellipse((295, 370, 520, 455), fill=255)
    # Left shoulder reinforcement (tucked behind left wing pivot)
    d.ellipse((196, 495, 292, 620), fill=255)
    # Right shoulder reinforcement (tucked behind right wing pivot)
    d.ellipse((540, 505, 630, 635), fill=255)
    underlap_mask = underlap_mask.filter(ImageFilter.GaussianBlur(6.0))
    # Clip reinforcement slightly to original crow silhouette expanded by 2px so it never spills outside body
    orig_alpha = src.getchannel("A").filter(ImageFilter.MaxFilter(5))
    u_arr = np.minimum(np.array(underlap_mask), np.array(orig_alpha))
    underlap = apply_mask(feather_fill, Image.fromarray(u_arr, "L"))
    # Composite torso ON TOP of underlap so original satchel strap & feathers stay crisp
    torso_final = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    torso_final.alpha_composite(underlap)
    torso_final.alpha_composite(torso)

    # Save all WebP parts
    parts = {
        "head-base.webp": head_base,
        "eye-left-iris.webp": eye_left_iris,
        "eye-right-iris.webp": eye_right_iris,
        "eyelid-texture.webp": eyelid_tex,
        "torso.webp": torso_final,
        "wing-left.webp": wing_left,
        "wing-right.webp": wing_right,
        "tail.webp": tail,
        "feet.webp": feet,
    }
    total_bytes = 0
    for name, img in parts.items():
        path = os.path.join(OUT_DIR, name)
        img.save(path, "WEBP", quality=92, method=4)
        sz = os.path.getsize(path)
        total_bytes += sz
        print(f"  Saved {name:22s} ({img.size[0]}x{img.size[1]}) -> {sz / 1024:.1f} KB")
    print(f"Total rig size: {total_bytes / 1024:.1f} KB (vs original {os.path.getsize(SRC_PATH) / 1024:.1f} KB)")

    # Generate visual QA sheet if scratch dir is passed or default artifact scratch exists
    qa_dir = sys.argv[1] if len(sys.argv) > 1 else None
    if qa_dir:
        os.makedirs(qa_dir, exist_ok=True)
        build_qa_sheet(src, parts, os.path.join(qa_dir, "rig_qa.png"))


def rotate_about(img: Image.Image, angle_deg: float, pivot: tuple[float, float]) -> Image.Image:
    """Rotate RGBA image around pivot (x, y) in PIL (counter-clockwise positive)."""
    return img.rotate(angle_deg, resample=Image.BICUBIC, center=pivot)


def shift_img(img: Image.Image, dx: int, dy: int) -> Image.Image:
    out = Image.new("RGBA", img.size, (0, 0, 0, 0))
    out.paste(img, (dx, dy))
    return out


def compose_pose(
    parts: dict[str, Image.Image],
    wing_l_deg: float = 0,
    wing_r_deg: float = 0,
    head_deg: float = 0,
    tail_deg: float = 0,
    eye_dx: int = 0,
    eye_dy: int = 0,
    blink: float = 0.0,
    torso_dy: int = 0,
) -> Image.Image:
    w, h = parts["torso.webp"].size
    bg = Image.new("RGBA", (w, h), (243, 239, 231, 255))

    tail = shift_img(rotate_about(parts["tail.webp"], tail_deg, (565, 815)), 0, torso_dy)
    feet = parts["feet.webp"]
    wl = shift_img(rotate_about(parts["wing-left.webp"], wing_l_deg, (245, 520)), 0, torso_dy)
    wr = shift_img(rotate_about(parts["wing-right.webp"], wing_r_deg, (585, 535)), 0, torso_dy)
    torso = shift_img(parts["torso.webp"], 0, torso_dy)

    # Compose head with clipped eyes + optional blink
    head = parts["head-base.webp"].copy()
    l_scl = make_poly_mask((w, h), LEFT_SCLERA_POLY, blur=0.8)
    r_scl = make_poly_mask((w, h), RIGHT_SCLERA_POLY, blur=0.8)

    l_iris = apply_mask(shift_img(parts["eye-left-iris.webp"], eye_dx, eye_dy), l_scl)
    r_iris = apply_mask(shift_img(parts["eye-right-iris.webp"], eye_dx, eye_dy), r_scl)
    head.alpha_composite(l_iris)
    head.alpha_composite(r_iris)

    if blink > 0:
        lid_tile = sample_patch(parts["eyelid-texture.webp"], (0, 0, parts["eyelid-texture.webp"].width, parts["eyelid-texture.webp"].height), (w, h))
        for poly, top_y, bot_y in [(LEFT_SCLERA_POLY, 188, 306), (RIGHT_SCLERA_POLY, 210, 334)]:
            scl = make_poly_mask((w, h), poly, blur=0.8)
            lid_m = Image.new("L", (w, h), 0)
            cover_y = int(top_y + (bot_y - top_y) * blink)
            ImageDraw.Draw(lid_m).rectangle((0, top_y - 5, w, cover_y), fill=255)
            # Combine sclera & lid sweep
            comb = Image.fromarray(np.minimum(np.array(scl), np.array(lid_m)), "L")
            head.alpha_composite(apply_mask(lid_tile, comb))

    head = shift_img(rotate_about(head, head_deg, (410, 405)), 0, torso_dy)

    for layer in (tail, feet, wl, wr, torso, head):
        bg.alpha_composite(layer)
    return bg


def build_qa_sheet(src: Image.Image, parts: dict[str, Image.Image], out_path: str) -> None:
    w, h = src.size
    pw, ph = w // 2, h // 2
    p0 = Image.new("RGBA", (w, h), (243, 239, 231, 255))
    p0.alpha_composite(src)
    p1 = compose_pose(parts)
    p2 = compose_pose(parts, wing_l_deg=-15, wing_r_deg=15, head_deg=5, tail_deg=-8, eye_dx=10, eye_dy=-5)
    p3 = compose_pose(parts, wing_l_deg=8, wing_r_deg=-8, head_deg=-4, eye_dx=-8, eye_dy=4, blink=0.88, torso_dy=22)

    sheet = Image.new("RGBA", (pw * 4, ph), (243, 239, 231, 255))
    for i, (panel, label) in enumerate([
        (p0, "1. Original PNG"),
        (p1, "2. Rig Default"),
        (p2, "3. Flap + Look R/U"),
        (p3, "4. Crouch + Blink"),
    ]):
        small = panel.resize((pw, ph), Image.LANCZOS)
        ImageDraw.Draw(small).text((12, 12), label, fill=(40, 35, 30, 255))
        sheet.paste(small, (i * pw, 0))
    sheet.save(out_path)
    print(f"Saved QA sheet: {out_path}")


if __name__ == "__main__":
    main()
