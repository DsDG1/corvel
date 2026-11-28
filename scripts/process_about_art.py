"""
Process generated wax-crayon spot illustrations for Planche I (About) into clean
transparent WebP sprites with zero white halos on warm cotton paper (#faf6ee / #f4f0e8),
plus a visual QA contact sheet.

Usage:
  python scripts/process_about_art.py <raw_dir> [qa_out_path]
"""

from __future__ import annotations
import os
import sys
from collections import deque
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "src", "assets", "about-art")

ASSETS = [
    ("about-desk", ("about-desk", "about_desk"), 920, False, 24.0),
    ("about-sketch", ("about-sketch", "about_sketch"), 540, False, 34.0),
    ("about-lexicon", ("about-lexicon", "about_lexicon", "dictionary_languages_spot"), 540, False, 34.0),
    ("about-craft", ("about-craft", "about_craft"), 540, True, 36.0),
    ("about-quiet", ("about-quiet", "about_quiet"), 540, False, 36.0),
]


def sample_corner_bg(rgb: np.ndarray) -> np.ndarray:
    h, w, _ = rgb.shape
    c = 16
    patches = np.concatenate(
        [
            rgb[:c, :c].reshape(-1, 3),
            rgb[:c, w - c :].reshape(-1, 3),
            rgb[h - c :, :c].reshape(-1, 3),
            rgb[h - c :, w - c :].reshape(-1, 3),
        ],
        axis=0,
    )
    return np.median(patches, axis=0).astype(np.float32)


def exterior_flood_mask(
    rgb: np.ndarray, bg_rgb: np.ndarray, dist_thresh: float = 38.0
) -> np.ndarray:
    """Flood-fill from all 4 borders so internal paper whites stay 100% intact."""
    h, w, _ = rgb.shape
    diff = rgb.astype(np.float32) - bg_rgb[None, None, :]
    dist = np.sqrt(np.sum(diff * diff, axis=2))
    luma = 0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]
    sat = rgb.max(axis=2).astype(np.float32) - rgb.min(axis=2).astype(np.float32)

    candidate = (dist < dist_thresh) & (luma > 205.0) & (sat < 36.0)

    visited = np.zeros((h, w), dtype=bool)
    q: deque[tuple[int, int]] = deque()

    for x in range(w):
        if candidate[0, x] and not visited[0, x]:
            visited[0, x] = True
            q.append((0, x))
        if candidate[h - 1, x] and not visited[h - 1, x]:
            visited[h - 1, x] = True
            q.append((h - 1, x))
    for y in range(h):
        if candidate[y, 0] and not visited[y, 0]:
            visited[y, 0] = True
            q.append((y, 0))
        if candidate[y, w - 1] and not visited[y, w - 1]:
            visited[y, w - 1] = True
            q.append((y, w - 1))

    while q:
        cy, cx = q.popleft()
        if cy > 0 and candidate[cy - 1, cx] and not visited[cy - 1, cx]:
            visited[cy - 1, cx] = True
            q.append((cy - 1, cx))
        if cy + 1 < h and candidate[cy + 1, cx] and not visited[cy + 1, cx]:
            visited[cy + 1, cx] = True
            q.append((cy + 1, cx))
        if cx > 0 and candidate[cy, cx - 1] and not visited[cy, cx - 1]:
            visited[cy, cx - 1] = True
            q.append((cy, cx - 1))
        if cx + 1 < w and candidate[cy, cx + 1] and not visited[cy, cx + 1]:
            visited[cy, cx + 1] = True
            q.append((cy, cx + 1))

    return visited


def punch_enclosed_pure_white(
    rgb: np.ndarray, bg_mask: np.ndarray, bg_rgb: np.ndarray
) -> np.ndarray:
    """Punch enclosed pure-white background holes (e.g. key loops & gear center)."""
    h, w, _ = rgb.shape
    diff = rgb.astype(np.float32) - bg_rgb[None, None, :]
    dist = np.sqrt(np.sum(diff * diff, axis=2))
    luma = 0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]
    sat = rgb.max(axis=2).astype(np.float32) - rgb.min(axis=2).astype(np.float32)

    strict_white = (dist < 16.0) & (luma > 240.0) & (sat < 12.0) & (~bg_mask)
    visited = np.zeros((h, w), dtype=bool)
    out = bg_mask.copy()

    for y in range(h):
        for x in range(w):
            if strict_white[y, x] and not visited[y, x]:
                comp: list[tuple[int, int]] = []
                q: deque[tuple[int, int]] = deque([(y, x)])
                visited[y, x] = True
                while q:
                    cy, cx = q.popleft()
                    comp.append((cy, cx))
                    for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
                        if 0 <= ny < h and 0 <= nx < w and strict_white[ny, nx] and not visited[ny, nx]:
                            visited[ny, nx] = True
                            q.append((ny, nx))
                if len(comp) >= 120:
                    for cy, cx in comp:
                        out[cy, cx] = True
    return out


def matte_to_transparent(
    img: Image.Image,
    max_dim: int,
    punch_holes: bool = False,
    dist_thresh: float = 36.0,
) -> Image.Image:
    rgb_img = img.convert("RGB")
    raw_rgb = np.array(rgb_img, dtype=np.uint8)
    bg_rgb = sample_corner_bg(raw_rgb)

    pad_px = 16
    h0, w0, _ = raw_rgb.shape
    padded = np.full(
        (h0 + pad_px * 2, w0 + pad_px * 2, 3),
        np.round(bg_rgb).astype(np.uint8),
        dtype=np.uint8,
    )
    padded[pad_px : pad_px + h0, pad_px : pad_px + w0] = raw_rgb
    rgb = padded

    bg_mask = exterior_flood_mask(rgb, bg_rgb, dist_thresh=dist_thresh)
    if punch_holes:
        bg_mask = punch_enclosed_pure_white(rgb, bg_mask, bg_rgb)

    # Soften silhouette fringe adjacent to exterior background
    bg_u8 = (bg_mask.astype(np.uint8)) * 255
    dilated_bg = (
        np.array(Image.fromarray(bg_u8, "L").filter(ImageFilter.MaxFilter(7)), dtype=np.uint8)
        > 0
    )
    fringe = dilated_bg & (~bg_mask)

    diff = rgb.astype(np.float32) - bg_rgb[None, None, :]
    dist = np.sqrt(np.sum(diff * diff, axis=2))

    alpha = np.where(bg_mask, 0.0, 255.0).astype(np.float32)
    fringe_alpha = np.clip((dist - 10.0) / 68.0, 0.0, 1.0) * 255.0
    alpha = np.where(fringe, np.minimum(alpha, fringe_alpha), alpha)

    # Decontaminate white background spill on semi-transparent fringe pixels
    a_norm = np.clip(alpha / 255.0, 0.0, 1.0)
    rgb_f = rgb.astype(np.float32)
    decon_mask = fringe & (a_norm > 0.08) & (a_norm < 0.96)
    safe_a = np.where(decon_mask, np.maximum(a_norm, 0.22), 1.0)[:, :, None]
    unmatted = (rgb_f - (1.0 - a_norm[:, :, None]) * bg_rgb[None, None, :]) / safe_a
    rgb_clean = np.where(decon_mask[:, :, None], np.clip(unmatted, 0.0, 255.0), rgb_f)

    alpha_img = Image.fromarray(np.clip(alpha, 0, 255).astype(np.uint8), "L").filter(
        ImageFilter.GaussianBlur(0.45)
    )
    alpha_final = np.where(bg_mask, 0, np.array(alpha_img, dtype=np.uint8))

    rgba = np.dstack([rgb_clean.astype(np.uint8), alpha_final])
    out = Image.fromarray(rgba, "RGBA")

    bbox = out.getchannel("A").point(lambda v: 255 if v > 12 else 0).getbbox()
    if bbox:
        pad = 10
        w, h = out.size
        out = out.crop(
            (
                max(0, bbox[0] - pad),
                max(0, bbox[1] - pad),
                min(w, bbox[2] + pad),
                min(h, bbox[3] + pad),
            )
        )

    cw, ch = out.size
    if max(cw, ch) > max_dim:
        scale = max_dim / max(cw, ch)
        out = out.resize(
            (max(1, int(round(cw * scale))), max(1, int(round(ch * scale)))),
            Image.LANCZOS,
        )

    return out


def build_qa_sheet(processed: list[tuple[str, Image.Image]], qa_path: str) -> None:
    if not processed:
        return
    cell_w, cell_h = 400, 320
    sheet = Image.new("RGBA", (cell_w * len(processed), cell_h), (250, 246, 238, 255))
    draw = ImageDraw.Draw(sheet)

    for idx, (name, sprite) in enumerate(processed):
        x0 = idx * cell_w
        if idx % 2 == 1:
            draw.rectangle((x0, 0, x0 + cell_w, cell_h), fill=(239, 231, 214, 255))
        draw.line((x0, 0, x0, cell_h), fill=(180, 170, 155, 255), width=1)
        sw, sh = sprite.size
        fit = min((cell_w - 40) / sw, (cell_h - 72) / sh, 1.0)
        preview = sprite.resize((int(sw * fit), int(sh * fit)), Image.LANCZOS)
        px = x0 + (cell_w - preview.width) // 2
        py = 44 + (cell_h - 60 - preview.height) // 2
        sheet.alpha_composite(preview, (px, py))
        draw.text((x0 + 14, 14), f"{name} ({sw}x{sh})", fill=(40, 35, 30, 255))

    os.makedirs(os.path.dirname(qa_path), exist_ok=True)
    sheet.save(qa_path, "PNG")
    print(f"Saved QA contact sheet: {qa_path}")


def find_raw_file(raw_dir: str, prefixes: tuple[str, ...]) -> str | None:
    matches: list[tuple[float, str]] = []
    for entry in os.listdir(raw_dir):
        lower = entry.lower()
        if not lower.endswith((".png", ".webp", ".jpg", ".jpeg")):
            continue
        if any(lower.startswith(p) for p in prefixes):
            full = os.path.join(raw_dir, entry)
            matches.append((os.path.getmtime(full), full))
    if not matches:
        return None
    matches.sort(key=lambda item: item[0], reverse=True)
    return matches[0][1]


def main() -> None:
    if len(sys.argv) < 2:
        print("Usage: python scripts/process_about_art.py <raw_dir> [qa_out_path]")
        sys.exit(1)

    raw_dir = sys.argv[1]
    qa_path = sys.argv[2] if len(sys.argv) > 2 else None
    os.makedirs(OUT_DIR, exist_ok=True)

    processed: list[tuple[str, Image.Image]] = []
    for name, prefixes, max_dim, punch_holes, dist_thresh in ASSETS:
        src_path = find_raw_file(raw_dir, prefixes)
        if not src_path:
            print(f"  [SKIP] Missing raw image for {name} in {raw_dir}")
            continue

        print(f"  Processing {os.path.basename(src_path)} -> {name}.webp")
        raw_img = Image.open(src_path)
        sprite = matte_to_transparent(
            raw_img,
            max_dim=max_dim,
            punch_holes=punch_holes,
            dist_thresh=dist_thresh,
        )
        out_path = os.path.join(OUT_DIR, f"{name}.webp")
        sprite.save(out_path, "WEBP", quality=90, method=5)
        sz_kb = os.path.getsize(out_path) / 1024.0
        print(f"    Saved {name}.webp ({sprite.size[0]}x{sprite.size[1]}) -> {sz_kb:.1f} KB")
        processed.append((name, sprite))

    if qa_path:
        build_qa_sheet(processed, qa_path)


if __name__ == "__main__":
    main()
