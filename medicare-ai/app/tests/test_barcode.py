import numpy as np
from app.services.barcode_scanner import decode_barcode_from_image


def test_blank_image_returns_not_found():
    blank = np.zeros((200, 200, 3), dtype=np.uint8)
    res = decode_barcode_from_image(blank)
    assert res.found is False
    assert res.value is None
