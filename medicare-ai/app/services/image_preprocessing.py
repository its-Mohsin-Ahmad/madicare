import cv2
import numpy as np
from typing import Dict, Tuple, Any


def resize_if_needed(image: np.ndarray, max_dim: int = 1800) -> np.ndarray:
    h, w = image.shape[:2]
    if max(h, w) <= max_dim:
        return image
    scale = max_dim / float(max(h, w))
    return cv2.resize(image, (int(w * scale), int(h * scale)), interpolation=cv2.INTER_AREA)


def deskew_image(gray: np.ndarray) -> Tuple[np.ndarray, float]:
    """Estimate skew angle using minAreaRect on foreground pixels and rotate."""
    coords = np.column_stack(np.where(gray < 200))
    if len(coords) < 50:
        return gray, 0.0
    angle = cv2.minAreaRect(coords)[-1]
    if angle < -45:
        angle = -(90 + angle)
    else:
        angle = -angle
    if abs(angle) < 0.5 or abs(angle) > 15:
        return gray, 0.0
    h, w = gray.shape[:2]
    center = (w // 2, h // 2)
    M = cv2.getRotationMatrix2D(center, angle, 1.0)
    rotated = cv2.warpAffine(gray, M, (w, h), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    return rotated, round(float(angle), 2)


def enhance_contrast_clahe(gray: np.ndarray) -> np.ndarray:
    clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
    return clahe.apply(gray)


def sharpen_image(image: np.ndarray) -> np.ndarray:
    kernel = np.array([[0, -1, 0], [-1, 5, -1], [0, -1, 0]])
    return cv2.filter2D(image, -1, kernel)


def generate_preprocessing_variants(image: np.ndarray) -> Tuple[Dict[str, np.ndarray], Dict[str, Any]]:
    """
    Generate multiple OpenCV preprocessing variants and return metadata.
    Preserves the original image for comparison.
    """
    resized = resize_if_needed(image)
    gray = cv2.cvtColor(resized, cv2.COLOR_BGR2GRAY)
    deskewed, skew_angle = deskew_image(gray)

    denoised = cv2.GaussianBlur(deskewed, (3, 3), 0)
    clahe = enhance_contrast_clahe(denoised)
    sharpened = sharpen_image(clahe)

    _, otsu = cv2.threshold(denoised, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    adaptive = cv2.adaptiveThreshold(
        denoised, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY, 15, 8
    )

    variants = {
        "original": resized,
        "clahe_sharpened": cv2.cvtColor(sharpened, cv2.COLOR_GRAY2BGR),
        "otsu": cv2.cvtColor(otsu, cv2.COLOR_GRAY2BGR),
        "adaptive": cv2.cvtColor(adaptive, cv2.COLOR_GRAY2BGR),
    }

    metadata = {
        "original_shape": list(image.shape),
        "processed_shape": list(resized.shape),
        "skew_angle_deg": skew_angle,
        "variants_generated": list(variants.keys()),
    }
    return variants, metadata
