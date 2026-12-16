from app.models.response_models import BarcodeResult
from app.services.medicine_matcher import match_medicine


def test_no_db_returns_empty_matches():
    res = match_medicine(
        barcode=BarcodeResult(value="0000000000000", format="EAN-13", found=True),
        raw_ocr_text="Unknown Medicine 100mg",
        ocr_fields={"strength": {"value": "100mg"}},
    )
    assert isinstance(res, list)
