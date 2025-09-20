# backend/tests/test_endpoints.py
from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

def test_root():
	r = client.get("/")
	assert r.status_code == 200

def test_usage():
	r = client.get("/usage/demo")
	assert r.status_code == 200
	data = r.json()
	assert "questions_count" in data

def test_history():
	r = client.get("/history/demo")
	assert r.status_code == 200
	assert "reports" in r.json()