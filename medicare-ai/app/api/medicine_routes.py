import time
import uuid
from fastapi import APIRouter, UploadFile, File, Query, HTTPException
from app.models.response_models import MedicineScanResponse
from app.utils.file_validation import validate_and_read_upload
from app.utils.image_utils import bytes_to_cv2_images
from app.services.object_detection import detect_packaging
from app.services.barcode_scanner import decode_barcode_from_image
from app.services.document_ocr import extract_ocr_from_images
from app.services.medicine_ocr import extract_medicine_label_fields
from app.services.medicine_matcher import match_medicine
from app.database.medicine_repository import search_medicines_db, get_medicine_by_id

router = APIRouter(prefix="/api/medicine", tags=["Medicine"])


@router.post("/scan", response_model=MedicineScanResponse)
async def scan_medicine(file: UploadFile = File(...)):
    t0 = time.perf_counter()
    content, ext = await validate_and_read_upload(file)
    images = bytes_to_cv2_images(content, ext)
    img = images[0]

    detection, crops = detect_packaging(img)
    barcode = decode_barcode_from_image(img)

    # Run OCR on full image + detected label crops if available
    ocr_targets = crops[:2] if crops else [img]
    raw_text, regions, avg_conf, _ = extract_ocr_from_images(ocr_targets)
    fields = extract_medicine_label_fields(raw_text, regions)

    matches = match_medicine(barcode=barcode, raw_ocr_text=raw_text, ocr_fields=fields)
    overall_status = "matched" if matches and matches[0].confidence_level == "high" else "manual_review_required"

    elapsed = round((time.perf_counter() - t0) * 1000, 2)
    return MedicineScanResponse(
        success=True,
        scan_id=f"SCAN-{uuid.uuid4().hex[:10].upper()}",
        barcode=barcode,
        ocr={
            "raw_text": raw_text,
            "average_confidence": avg_conf,
            "fields": fields,
        },
        detection=detection,
        matches=matches,
        overall_status=overall_status,
        processing_time_ms=elapsed,
    )


@router.get("/search")
def search_medicines(q: str = Query(..., min_length=1)):
    results = search_medicines_db(q)
    return {"success": True, "count": len(results), "results": results}


@router.get("/history")
def get_scan_history():
    return {
        "success": True,
        "history": [],
        "note": "Connect identity/data-access layer to persist authorized scan history.",
    }


@router.get("/{medicine_id}")
def get_medicine_details(medicine_id: str):
    med = get_medicine_by_id(medicine_id)
    if not med:
        raise HTTPException(status_code=404, detail="Medicine record not found in configured database.")
    return {"success": True, "medicine": med}
