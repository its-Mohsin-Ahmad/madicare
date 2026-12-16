import re
from typing import Dict, Any, List
from app.models.response_models import TextRegion
from app.utils.text_normalization import normalize_strength, normalize_dosage_form


def extract_medicine_label_fields(raw_text: str, regions: List[TextRegion]) -> Dict[str, Any]:
    """Extract structured medicine label fields from actual OCR text."""
    lines = [r.text for r in regions]
    strengths = re.findall(r"\b\d+(?:\.\d+)?\s*(?:mg|mcg|g|ml|iu|%)\b", raw_text, re.IGNORECASE)
    batch = re.search(r"(?:Batch|Lot|B\.No)\s*[:\.\-]?\s*([A-Z0-9\-]+)", raw_text, re.IGNORECASE)
    expiry = re.search(r"(?:Exp|Expiry)\s*[:\.\-]?\s*([0-9]{1,2}[/\-][0-9]{2,4})", raw_text, re.IGNORECASE)

    dosage_form = normalize_dosage_form(raw_text)
    avg_conf = round(sum(r.confidence for r in regions) / len(regions), 4) if regions else 0.0

    return {
        "brand_candidate": {"value": lines[0] if lines else None, "confidence": regions[0].confidence if regions else 0.0},
        "strength": {"value": normalize_strength(strengths[0]) if strengths else None, "confidence": avg_conf},
        "dosage_form": {"value": dosage_form if dosage_form != raw_text.lower() else None, "confidence": avg_conf},
        "batch_number": {"value": batch.group(1) if batch else None, "confidence": avg_conf},
        "expiry_date": {"value": expiry.group(1) if expiry else None, "confidence": avg_conf},
    }
