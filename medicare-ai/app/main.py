from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.api import health_routes, ocr_routes, barcode_routes, medicine_routes

app = FastAPI(
    title=settings.APP_NAME,
    version="1.0.0",
    description="Real AI OCR, Barcode Recognition, YOLO Packaging Detection & Medicine Matching Service",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_routes.router)
app.include_router(ocr_routes.router)
app.include_router(barcode_routes.router)
app.include_router(medicine_routes.router)
