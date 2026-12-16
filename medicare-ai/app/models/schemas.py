from pydantic import BaseModel
from typing import Optional


class BarcodeLookupRequest(BaseModel):
    barcode: str


class MedicineSearchResponse(BaseModel):
    success: bool
    count: int
    results: list
    source_note: Optional[str] = None
