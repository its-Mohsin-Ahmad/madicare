import re

DOSAGE_FORM_MAP = {
    "tab": "tablet",
    "tabs": "tablet",
    "tablet": "tablet",
    "tablets": "tablet",
    "cap": "capsule",
    "caps": "capsule",
    "capsule": "capsule",
    "capsules": "capsule",
    "syr": "syrup",
    "syrup": "syrup",
    "susp": "suspension",
    "inj": "injection",
    "oint": "ointment",
    "cr": "cream",
}


def normalize_text(text: str) -> str:
    """Normalize whitespace and case without inventing characters."""
    cleaned = re.sub(r"\s+", " ", text or "").strip()
    return cleaned


def normalize_strength(text: str) -> str:
    """Normalize strength representations like '500 MG' -> '500mg'."""
    t = normalize_text(text).lower()
    t = re.sub(r"(\d+(?:\.\d+)?)\s*(mg|mcg|g|ml|iu|%)", r"\1\2", t)
    return t


def normalize_dosage_form(text: str) -> str:
    t = normalize_text(text).lower()
    for abbr, full in DOSAGE_FORM_MAP.items():
        if re.search(rf"\b{abbr}\b", t):
            return full
    return t
