# MediCare AI Service (`medicare-ai`)

Real AI-powered OCR, Barcode/QR Recognition, YOLO Packaging Detection, and Medicine Matching service built with FastAPI, OpenCV, PaddleOCR, Ultralytics YOLO, and PostgreSQL.

## Setup & Installation

```bash
cd medicare-ai
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
copy .env.example .env
```

## Run the Service

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Run Tests

```bash
pytest app/tests/
```

## Endpoints
- `GET /api/health` — Service & component availability
- `POST /api/ocr/extract` — General document OCR
- `POST /api/ocr/prescription` — Prescription OCR
- `POST /api/ocr/lab-report` — Laboratory report OCR
- `POST /api/medicine/scan` — Full medicine scanning pipeline
- `POST /api/barcode/scan` — Barcode / QR decoding
- `GET /api/medicine/search?q=...` — Search configured medicine database
- `GET /api/medicine/{medicine_id}` — Medicine details
