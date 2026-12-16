import cv2
import numpy as np
from app.models.response_models import BarcodeResult
from app.services.image_preprocessing import generate_preprocessing_variants


def decode_barcode_from_image(image: np.ndarray) -> BarcodeResult:
    """
    Decode EAN-13, EAN-8, UPC-A, UPC-E, Code 128, and QR codes
    using zxing-cpp (primary) and pyzbar (fallback) across OpenCV variants.
    """
    variants, _ = generate_preprocessing_variants(image)
    candidates = [variants["original"], variants["clahe_sharpened"], variants["otsu"]]

    # 1. Try zxing-cpp
    try:
        import zxingcpp

        for img in candidates:
            results = zxingcpp.read_barcodes(img)
            if results:
                r = results[0]
                return BarcodeResult(
                    value=r.text,
                    format=str(r.format).replace("BarcodeFormat.", ""),
                    found=True,
                    confidence=0.95,
                )
    except ImportError:
        pass

    # 2. Fallback to pyzbar
    try:
        from pyzbar.pyzbar import decode as pyzbar_decode

        for img in candidates:
            gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY) if len(img.shape) == 3 else img
            decoded = pyzbar_decode(gray)
            if decoded:
                d = decoded[0]
                return BarcodeResult(
                    value=d.data.decode("utf-8", errors="ignore"),
                    format=d.type,
                    found=True,
                    confidence=0.9,
                )
    except ImportError:
        pass

    # 3. Fallback to OpenCV QRCodeDetector
    qr = cv2.QRCodeDetector()
    data, _, _ = qr.detectAndDecode(variants["original"])
    if data:
        return BarcodeResult(value=data, format="QR_CODE", found=True, confidence=0.85)

    return BarcodeResult(value=None, format=None, found=False, confidence=None)
