import time
from fastapi import APIRouter, UploadFile, File, Form
from app.models.response_models import OcrResponse
from app.utils.file_validation import validate_and_read_upload
from app.utils.image_utils import bytes_to_cv2_images
from app.services.document_ocr import (
    extract_ocr_from_images,
    extract_prescription_fields,
    extract_lab_report_fields,
)

router = APIRouter(prefix="/api/ocr", tags=["OCR"])


@router.post("/extract", response_model=OcrResponse)
async def ocr_extract(
    file: UploadFile = File(...),
    document_type: str = Form("general"),
):
    t0 = time.perf_counter()
    content, ext = await validate_and_read_upload(file)
    images = bytes_to_cv2_images(content, ext)
    raw_text, regions, avg_conf, meta = extract_ocr_from_images(images)

    fields = {}
    if document_type == "prescription":
        fields = extract_prescription_fields(raw_text, regions)
    elif document_type == "lab_report":
        fields = extract_lab_report_fields(raw_text, regions)

    elapsed = round((time.perf_counter() - t0) * 1000, 2)
    return OcrResponse(
        success=True,
        document_type=document_type,
        raw_text=raw_text,
        regions=regions,
        fields=fields,
        average_confidence=avg_conf,
        preprocessing_metadata=meta,
        processing_time_ms=elapsed,
        requires_human_review=True,
    )


@router.post("/prescription", response_model=OcrResponse)
async def ocr_prescription(file: UploadFile = File(...)):
    return await ocr_extract(file=file, document_type="prescription")


@router.post("/lab-report", response_model=OcrResponse)
async def ocr_lab_report(file: UploadFile = File(...)):
    return await ocr_extract(file=file, document_type="lab_report")
