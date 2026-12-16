import os
from typing import List, Tuple
import numpy as np
from app.config import settings
from app.models.response_models import DetectionObject, DetectionResult

_yolo_model = None


def get_yolo_model():
    global _yolo_model
    if _yolo_model is not None:
        return _yolo_model
    try:
        from ultralytics import YOLO

        if os.path.exists(settings.YOLO_MODEL_PATH):
            _yolo_model = YOLO(settings.YOLO_MODEL_PATH)
        else:
            # Load lightweight pretrained yolov8n if available locally/cached
            _yolo_model = YOLO("yolov8n.pt")
        return _yolo_model
    except Exception:
        return None


def is_yolo_available() -> bool:
    return get_yolo_model() is not None


def detect_packaging(image: np.ndarray) -> Tuple[DetectionResult, List[np.ndarray]]:
    """
    Run YOLO object detection to locate packaging/bottle/label regions.
    Returns DetectionResult and cropped BGR regions for downstream OCR.
    """
    model = get_yolo_model()
    if model is None:
        return DetectionResult(objects_found=[], model_status="unavailable"), []

    results = model.predict(source=image, conf=0.25, verbose=False)
    objects: List[DetectionObject] = []
    crops: List[np.ndarray] = []

    h, w = image.shape[:2]
    for r in results:
        if r.boxes is None:
            continue
        for box in r.boxes:
            x1, y1, x2, y2 = [float(v) for v in box.xyxy[0].tolist()]
            conf = round(float(box.conf[0]), 4)
            cls_id = int(box.cls[0])
            label = model.names.get(cls_id, f"class_{cls_id}")
            objects.append(DetectionObject(label=label, confidence=conf, bbox=[x1, y1, x2, y2]))

            ix1, iy1 = max(0, int(x1)), max(0, int(y1))
            ix2, iy2 = min(w, int(x2)), min(h, int(y2))
            if ix2 > ix1 and iy2 > iy1:
                crops.append(image[iy1:iy2, ix1:ix2])

    return (
        DetectionResult(
            objects_found=objects,
            model_status="available",
            model_name=os.path.basename(settings.YOLO_MODEL_PATH),
        ),
        crops,
    )
