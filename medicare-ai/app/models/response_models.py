from pydantic import BaseModel
from typing import List, Optional, Dict, Any


class TextRegion(BaseModel):
    text: str
    confidence: float
    bbox: List[List[float]]
    page: int = 1


class ExtractedField(BaseModel):
    value: Optional[str] = None
    confidence: float = 0.0
    uncertain: bool = False
    raw_source: Optional[str] = None


class OcrResponse(BaseModel):
    success: bool
    document_type: str
    raw_text: str
    regions: List[TextRegion]
    fields: Dict[str, Any]
    average_confidence: float
    preprocessing_metadata: Dict[str, Any]
    processing_time_ms: float
    requires_human_review: bool = True


class BarcodeResult(BaseModel):
    value: Optional[str] = None
    format: Optional[str] = None
    found: bool = False
    confidence: Optional[float] = None


class DetectionObject(BaseModel):
    label: str
    confidence: float
    bbox: List[float]


class DetectionResult(BaseModel):
    objects_found: List[DetectionObject] = []
    model_status: str = "unavailable"
    model_name: Optional[str] = None


class MedicineMatch(BaseModel):
    medicine_id: str
    brand_name: str
    generic_name: str
    active_ingredients: str
    strength: str
    dosage_form: str
    manufacturer: str
    barcode: Optional[str] = None
    verification_status: str
    source: str
    confidence_level: str  # high, medium, low, no_match
    score: float
    evidence: List[str]


class MedicineScanResponse(BaseModel):
    success: bool
    scan_id: str
    barcode: BarcodeResult
    ocr: Dict[str, Any]
    detection: DetectionResult
    matches: List[MedicineMatch]
    overall_status: str
    processing_time_ms: float
