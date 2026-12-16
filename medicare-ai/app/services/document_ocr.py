import re
from typing import List, Dict, Any, Tuple
import numpy as np
from app.config import settings
from app.models.response_models import TextRegion
from app.services.image_preprocessing import generate_preprocessing_variants
from app.utils.text_normalization import normalize_text

_paddle_ocr_instance = None
_paddle_available = False


def get_ocr_engine():
    global _paddle_ocr_instance, _paddle_available
    if _paddle_ocr_instance is not None:
        return _paddle_ocr_instance
    try:
        from paddleocr import PaddleOCR
        _paddle_ocr_instance = PaddleOCR(
            use_angle_cls=True,
            lang=settings.OCR_LANG,
            use_gpu=settings.USE_GPU,
            show_log=False,
        )
        _paddle_available = True
        return _paddle_ocr_instance
    except Exception:
        _paddle_available = False
        return None


def is_ocr_available() -> bool:
    return get_ocr_engine() is not None


def _run_paddle_on_image(img: np.ndarray, page: int = 1) -> Tuple[List[TextRegion], float]:
    ocr = get_ocr_engine()
    if ocr is None:
        return [], 0.0

    result = ocr.ocr(img, cls=True)
    regions: List[TextRegion] = []
    if not result or not result[0]:
        return regions, 0.0

    confs = []
    for line in result[0]:
        bbox, (text, conf) = line[0], line[1]
        clean = normalize_text(text)
        if clean:
            regions.append(
                TextRegion(
                    text=clean,
                    confidence=round(float(conf), 4),
                    bbox=[[float(pt[0]), float(pt[1])] for pt in bbox],
                    page=page,
                )
            )
            confs.append(float(conf))

    avg_conf = round(sum(confs) / len(confs), 4) if confs else 0.0
    return regions, avg_conf


def extract_ocr_from_images(images: List[np.ndarray]) -> Tuple[str, List[TextRegion], float, Dict[str, Any]]:
    """
    Run PaddleOCR across all pages, evaluating preprocessing variants
    on page 1 to pick the best variant.
    """
    all_regions: List[TextRegion] = []
    best_variant_name = "original"
    meta: Dict[str, Any] = {}

    for page_idx, img in enumerate(images, start=1):
        variants, v_meta = generate_preprocessing_variants(img)
        if page_idx == 1:
            meta = v_meta

        best_regions: List[TextRegion] = []
        best_score = -1.0

        # Evaluate original and clahe_sharpened first for speed & quality
        for v_name in ["original", "clahe_sharpened", "otsu"]:
            regions, avg_conf = _run_paddle_on_image(variants[v_name], page=page_idx)
            score = avg_conf * (1 + min(len(regions), 20) * 0.02)
            if regions and score > best_score:
                best_score = score
                best_regions = regions
                best_variant_name = v_name

        all_regions.extend(best_regions)

    meta["selected_variant"] = best_variant_name
    raw_text = "\n".join(r.text for r in all_regions)
    avg_conf = (
        round(sum(r.confidence for r in all_regions) / len(all_regions), 4)
        if all_regions
        else 0.0
    )
    return raw_text, all_regions, avg_conf, meta


def extract_prescription_fields(raw_text: str, regions: List[TextRegion]) -> Dict[str, Any]:
    """
    Extract structured prescription fields from actual OCR text.
    Marks uncertain fields (< 0.75) for human review; never invents missing values.
    """
    def find_pattern(pattern: str) -> Dict[str, Any]:
        m = re.search(pattern, raw_text, re.IGNORECASE | re.MULTILINE)
        if not m:
            return {"value": None, "confidence": 0.0, "uncertain": True}
        val = normalize_text(m.group(1))
        # Estimate confidence from matching region
        conf = 0.85
        for r in regions:
            if val.lower() in r.text.lower():
                conf = r.confidence
                break
        return {"value": val, "confidence": conf, "uncertain": conf < 0.75}

    strengths = re.findall(r"\b\d+(?:\.\d+)?\s*(?:mg|mcg|g|ml|iu)\b", raw_text, re.IGNORECASE)
    dates = re.findall(r"\b\d{1,4}[-/]\d{1,2}[-/]\d{2,4}\b", raw_text)

    return {
        "patient_name": find_pattern(r"(?:Patient(?:\s*Name)?|Name)\s*[:\-]\s*([A-Za-z\s\.]{2,40})"),
        "doctor_name": find_pattern(r"(?:Dr\.?|Doctor)\s*[:\-]?\s*([A-Za-z\s\.]{2,40})"),
        "date": {"value": dates[0] if dates else None, "confidence": 0.85 if dates else 0.0, "uncertain": not bool(dates)},
        "diagnosis": find_pattern(r"(?:Diagnosis|Dx)\s*[:\-]\s*(.+)"),
        "detected_strengths": strengths,
        "raw_lines_count": len(regions),
    }


def extract_lab_report_fields(raw_text: str, regions: List[TextRegion]) -> Dict[str, Any]:
    """Extract laboratory report fields while preserving original values and units."""
    dates = re.findall(r"\b\d{1,4}[-/]\d{1,2}[-/]\d{2,4}\b", raw_text)
    results = re.findall(
        r"([A-Za-z0-9\s\(\)\-]+?)\s+([\d\.]+)\s*(mg/dL|g/dL|mmol/L|%|U/L|IU/L)",
        raw_text,
        re.IGNORECASE,
    )
    extracted_tests = [
        {"test_name": normalize_text(t[0]), "result": t[1], "unit": t[2]}
        for t in results
    ]
    return {
        "test_date": dates[0] if dates else None,
        "extracted_tests": extracted_tests,
        "total_lines": len(regions),
        "note": "Extracted for review by an authorized healthcare professional.",
    }
