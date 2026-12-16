from fastapi import APIRouter, UploadFile, File
from app.utils.file_validation import validate_and_read_upload
from app.utils.image_utils import bytes_to_cv2_images
from app.services.barcode_scanner import decode_barcode_from_image
from app.database.medicine_repository import get_medicine_by_barcode

router = APIRouter(prefix="/api/barcode", tags=["Barcode"])


@router.post("/scan")
async def scan_barcode(file: UploadFile = File(...)):
    content, ext = await validate_and_read_upload(file)
    images = bytes_to_cv2_images(content, ext)
    barcode = decode_barcode_from_image(images[0])
    medicine = get_medicine_by_barcode(barcode.value) if barcode.found and barcode.value else None

    return {
        "success": True,
        "barcode": barcode.model_dump(),
        "medicine_match": medicine,
        "note": "Barcode is an identifier, not proof of authenticity or clinical suitability.",
    }
