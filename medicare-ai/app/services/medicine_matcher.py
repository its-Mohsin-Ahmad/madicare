from typing import List, Optional, Dict, Any
from app.database.medicine_repository import get_medicine_by_barcode, search_medicines_db
from app.models.response_models import BarcodeResult, MedicineMatch
from app.utils.text_normalization import normalize_strength


def match_medicine(
    barcode: BarcodeResult,
    raw_ocr_text: str,
    ocr_fields: Dict[str, Any],
) -> List[MedicineMatch]:
    """
    Combine barcode, OCR text, strength, and dosage form evidence
    against the configured medicine database.
    """
    candidates: Dict[str, Dict[str, Any]] = {}

    if barcode.found and barcode.value:
        rec = get_medicine_by_barcode(barcode.value)
        if rec:
            candidates[rec["id"]] = rec

    # Search by OCR tokens (brand/generic candidates)
    tokens = [t for t in raw_ocr_text.split() if len(t) >= 4][:6]
    for tok in tokens:
        for rec in search_medicines_db(tok, limit=5):
            candidates[rec["id"]] = rec

    matches: List[MedicineMatch] = []
    ocr_lower = raw_ocr_text.lower()
    extracted_strength = (ocr_fields.get("strength") or {}).get("value") or ""

    for rec in candidates.values():
        score = 0.0
        evidence: List[str] = []

        if barcode.found and rec.get("barcode") == barcode.value:
            score += 0.55
            evidence.append(f"Barcode exact match ({barcode.value})")

        if rec["brand_name"].lower() in ocr_lower:
            score += 0.25
            evidence.append(f"Brand name '{rec['brand_name']}' found in OCR")

        if rec["generic_name"].lower() in ocr_lower:
            score += 0.15
            evidence.append(f"Generic name '{rec['generic_name']}' found in OCR")

        if extracted_strength and normalize_strength(rec["strength"]) == normalize_strength(extracted_strength):
            score += 0.10
            evidence.append(f"Strength '{rec['strength']}' matches OCR")
        elif extracted_strength and normalize_strength(rec["strength"]) != normalize_strength(extracted_strength):
            score -= 0.15
            evidence.append(f"Strength mismatch: DB '{rec['strength']}' vs OCR '{extracted_strength}'")

        score = max(0.0, min(1.0, round(score, 3)))
        if score >= 0.75:
            level = "high"
        elif score >= 0.45:
            level = "medium"
        elif score > 0.0:
            level = "low"
        else:
            level = "no_match"

        matches.append(
            MedicineMatch(
                medicine_id=rec["id"],
                brand_name=rec["brand_name"],
                generic_name=rec["generic_name"],
                active_ingredients=rec["active_ingredients"],
                strength=rec["strength"],
                dosage_form=rec["dosage_form"],
                manufacturer=rec["manufacturer"],
                barcode=rec.get("barcode"),
                verification_status=rec.get("verification_status", "unverified"),
                source=rec.get("source", "configured_db"),
                confidence_level=level,
                score=score,
                evidence=evidence,
            )
        )

    matches.sort(key=lambda m: m.score, reverse=True)
    return matches
