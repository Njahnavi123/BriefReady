from fastapi.testclient import TestClient
from app import llm
from app.main import app
from test_api import fake

H = {"X-Session-Id": "test-session-0000002"}

def test_versions_planner_mentor(monkeypatch):
    monkeypatch.setattr(llm, "extract", fake)
    def chat(system, user, schema):
        if schema.__name__ == "Answer":
            return schema(reply="ok", draft="Hi")
        return schema(tech_stack=dict(frontend="a", backend="b", database="c", deployment="d", reasoning="e"),
                      modules=[], timeline=[], risks=[])
    monkeypatch.setattr(llm, "chat_json", chat)
    c = TestClient(app)
    p = c.post("/api/projects", headers=H, json={"name": "Shop", "request_text": "Build a modern ecommerce website ASAP."}).json()
    url = f"/api/projects/{p['id']}"
    c.put(url + "/brief", headers=H, json={"brief": {"budget": "500"}})
    v = c.get(url + "/versions", headers=H).json()
    assert [x["number"] for x in v] == [2, 1] and "added budget" in v[0]["summary"]
    assert c.post(f"{url}/versions/{v[1]['id']}/restore", headers=H).json()["brief"]["budget"] == "To Be Confirmed"
    assert c.get(url + "/planner", headers=H).json() == {"plan": None}
    assert c.post(url + "/planner", headers=H).json()["plan"]["tech_stack"]["frontend"] == "a"
    r = c.post("/api/mentor/chat", headers=H, json={"message": "Draft questions", "project_id": p["id"]})
    assert r.json() == {"reply": "ok", "draft": "Hi"}
    other = {"X-Session-Id": "someone-else-000002"}
    assert c.post("/api/mentor/chat", headers=other, json={"message": "x", "project_id": p["id"]}).status_code == 404
    assert c.delete(url, headers=H).status_code == 204
