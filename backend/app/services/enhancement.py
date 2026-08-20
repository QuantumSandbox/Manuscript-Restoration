import cv2
import numpy as np
from pathlib import Path
from ..config import ENHANCED_DIR, PATCHES_DIR


def enhance_manuscript(image_path: str, manuscript_id: int) -> str:
    """Enhance a manuscript image: denoise, contrast, sharpen."""
    img = cv2.imread(image_path)
    if img is None:
        raise ValueError(f"Could not read image: {image_path}")

    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    denoised = cv2.fastNlMeansDenoising(gray, h=30, templateWindowSize=7, searchWindowSize=21)

    clahe = cv2.createCLAHE(clipLimit=3.0, tileGridSize=(8, 8))
    contrast_enhanced = clahe.apply(denoised)

    sharpened = cv2.GaussianBlur(contrast_enhanced, (0, 0), 3)
    sharpened = cv2.addWeighted(contrast_enhanced, 1.5, sharpened, -0.5, 0)

    binary = cv2.adaptiveThreshold(
        sharpened, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY, 31, 10
    )

    kernel = np.ones((1, 1), np.uint8)
    cleaned = cv2.morphologyEx(binary, cv2.MORPH_CLOSE, kernel)

    output_path = str(ENHANCED_DIR / f"manuscript_{manuscript_id}_enhanced.png")
    cv2.imwrite(output_path, cleaned)

    return output_path


def create_character_patches(image_path: str, manuscript_id: int, regions: list) -> list:
    """Create cropped patches for each detected character region."""
    img = cv2.imread(image_path)
    if img is None:
        return []

    patches = []
    for i, region in enumerate(regions):
        x, y, w, h = region
        patch = img[y:y+h, x:x+w]
        patch_path = str(PATCHES_DIR / f"ms_{manuscript_id}_patch_{i}.png")
        cv2.imwrite(patch_path, patch)
        patches.append(patch_path)

    return patches


def detect_text_regions(image_path: str) -> list:
    """Detect text line regions in a manuscript image."""
    img = cv2.imread(image_path, cv2.IMREAD_GRAYSCALE)
    if img is None:
        return []

    blurred = cv2.GaussianBlur(img, (5, 5), 0)
    _, binary = cv2.threshold(blurred, 0, 255, cv2.THRESH_BINARY_INV + cv2.THRESH_OTSU)

    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (img.shape[1] // 4, 1))
    dilated = cv2.dilate(binary, kernel, iterations=2)

    contours, _ = cv2.findContours(dilated, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

    regions = []
    for cnt in sorted(contours, key=lambda c: cv2.boundingRect(c)[1]):
        x, y, w, h = cv2.boundingRect(cnt)
        if w > 50 and h > 10:
            regions.append((x, y, w, h))

    return regions


def segment_characters_in_line(image_path: str, line_region: tuple) -> list:
    """Segment individual characters within a text line region."""
    img = cv2.imread(image_path, cv2.IMREAD_GRAYSCALE)
    if img is None:
        return []

    x, y, w, h = line_region
    line_img = img[y:y+h, x:x+w]

    _, binary = cv2.threshold(line_img, 0, 255, cv2.THRESH_BINARY_INV + cv2.THRESH_OTSU)

    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (3, 3))
    dilated = cv2.dilate(binary, kernel, iterations=1)

    contours, _ = cv2.findContours(dilated, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

    chars = []
    for cnt in sorted(contours, key=lambda c: cv2.boundingRect(c)[0]):
        cx, cy, cw, ch = cv2.boundingRect(cnt)
        if cw > 5 and ch > 10:
            abs_x = x + cx
            abs_y = y + cy
            chars.append((abs_x, abs_y, cw, ch))

    return chars
