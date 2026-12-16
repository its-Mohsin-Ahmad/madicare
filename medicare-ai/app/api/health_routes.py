from fastapi import APIRouter
from app.services.document_ocr import is_ocr_available
from app.services.object_detection import is_yolo_available
from app.database.connection import is_db_available

router = APIRouter(prefix="/api", tags=["Health"])


@router.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": "MediCare AI Service",
        "components": {
            "paddleocr": "available" if is_ocr_available() else "unavailable",
            "yolo": "available" if is_yolo_available() else "unavailable",
            "database": "connected" if is_db_available() else "not_configured",
        },
    }
