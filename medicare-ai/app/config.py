from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import List


class Settings(BaseSettings):
    APP_NAME: str = "MediCare AI Service"
    APP_ENV: str = "development"
    HOST: str = "0.0.0.0"
    PORT: int = 8000
    CORS_ORIGINS: str = "http://localhost:5173,http://127.0.0.1:5173"

    MAX_UPLOAD_MB: int = 10
    UPLOAD_DIR: str = "uploads"
    RETAIN_UPLOADS: bool = False

    YOLO_MODEL_PATH: str = "models/yolov8n.pt"
    OCR_LANG: str = "en"
    USE_GPU: bool = False

    DATABASE_URL: str = ""
    CLOUDINARY_URL: str = ""

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    @property
    def cors_origins_list(self) -> List[str]:
        return [o.strip() for o in self.CORS_ORIGINS.split(",") if o.strip()]


settings = Settings()
