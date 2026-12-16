import cv2
import numpy as np
from typing import List
from fastapi import HTTPException


def bytes_to_cv2_images(content: bytes, ext: str) -> List[np.ndarray]:
    """Decode JPG/PNG bytes or PDF pages into a list of OpenCV BGR images."""
    if ext == ".pdf":
        try:
            import fitz  # PyMuPDF
        except ImportError:
            raise HTTPException(
                status_code=501,
                detail="PDF support requires PyMuPDF (pymupdf). Please install it or upload PNG/JPG.",
            )
        doc = fitz.open(stream=content, filetype="pdf")
        images: List[np.ndarray] = []
        for page in doc:
            pix = page.get_pixmap(dpi=200)
            img = np.frombuffer(pix.samples, dtype=np.uint8).reshape(pix.height, pix.width, pix.n)
            if pix.n == 4:
                img = cv2.cvtColor(img, cv2.COLOR_RGBA2BGR)
            elif pix.n == 3:
                img = cv2.cvtColor(img, cv2.COLOR_RGB2BGR)
            images.append(img)
        if not images:
            raise HTTPException(status_code=400, detail="PDF contains no renderable pages.")
        return images

    arr = np.frombuffer(content, dtype=np.uint8)
    img = cv2.imdecode(arr, cv2.IMREAD_COLOR)
    if img is None or img.size == 0:
        raise HTTPException(status_code=400, detail="Invalid or corrupted image file.")
    return [img]
