from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health_endpoint():
    resp = client.get("/api/health")
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] == "ok"
    assert "components" in data


def test_invalid_file_type_rejected():
    resp = client.post(
        "/api/ocr/extract",
        files={"file": ("test.txt", b"hello world", "text/plain")},
    )
    assert resp.status_code == 400


def test_empty_file_rejected():
    resp = client.post(
        "/api/ocr/extract",
        files={"file": ("empty.png", b"", "image/png")},
    )
    assert resp.status_code == 400
