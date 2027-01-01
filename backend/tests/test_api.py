from fastapi.testclient import TestClient
from app import llm
from app.main import app
from app.schemas import Extraction

H = {"X-Session-Id": "test-session-0000001"}

def fake(text):
    return Extraction(items=[
        {"field": "deliverables", "status": "confirmed", "value": "Ecommerce website", "quote": "ecommerce website"},
        {"field": "design", "status": "unclear", "value": "Modern", "quote": "modern"},
        {"field": "timeline", "status": "confirmed", "value": "ASAP", "quote": "ASAP"},
        {"field": "budget", "status": "confirmed", "value": "$500", "quote": "budget is $500"},  # invented
    ])

def test_core_workflow(monkeypatch):
    monkeypatch.setattr(llm, "extract", fake)
    c = TestClient(app)
    p = c.post("/api/projects", headers=H, json={"name": "Shop", "request_text": "Build a modern ecommerce website ASAP."}).json()
    a = p["analysis"]
    assert a["confidence"] == 20 and a["risk"]["score"] == 7
    assert a["rejected_items"] == 1 and p["brief"]["budget"] == "To Be Confirmed"
    url = f"/api/projects/{p['id']}"
    assert c.put(url + "/brief", headers=H, json={"brief": {"budget": "Agreed later"}}).status_code == 200
    assert c.post(url + "/reply", headers=H, json={"text": "Launch next month"}).json()["brief"]["budget"] == "Agreed later"
    assert c.get(url, headers={"X-Session-Id": "someone-else-000001"}).status_code == 404
    assert c.delete(url, headers=H).status_code == 204
