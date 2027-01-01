"""Deterministic checks and scores. No AI in this file."""
import re

FIELDS = ["deliverables", "features", "users", "design", "timeline", "budget",
          "content", "deployment", "maintenance", "acceptance"]
TBC = "To Be Confirmed"
VAGUE = {
    "modern": "Depends on personal taste", "premium": "Depends on personal taste",
    "simple": "No measurable meaning", "user friendly": "No measurable meaning",
    "user-friendly": "No measurable meaning", "fast": "No target speed",
    "quickly": "Not a date", "soon": "Not a date", "asap": "Not a date",
    "scalable": "No expected load", "secure": "Protection level not stated",
    "responsive": "Devices not stated",
}

def norm(s: str) -> str:
    s = s.replace("’", "'").replace("“", '"').replace("”", '"')
    return " ".join(s.lower().split())

def vague_terms(text: str):
    t = norm(text)
    return [{"term": w, "why": why} for w, why in VAGUE.items() if re.search(rf"\b{w}\b", t)]

def analyse(text: str, ex) -> dict:
    source, items, rejected = norm(text), [], 0
    for it in ex.items:
        d = it.model_dump()
        q = norm(it.quote)
        if it.field not in FIELDS or not q or q not in source:
            rejected += 1          # quote not in the request: do not trust it
            continue
        if q.strip(".!") in VAGUE:
            d["status"] = "unclear"
        items.append(d)

    fields = {}
    for f in FIELDS:
        found = [i["status"] for i in items if i["field"] == f]
        fields[f] = "missing" if not found else "unclear" if "unclear" in found else "confirmed"

    points = {"confirmed": 1, "unclear": 0.5, "missing": 0}
    confidence = round(sum(points[s] for s in fields.values()) / len(FIELDS) * 100)

    vague = vague_terms(text)
    contradictions = [c.model_dump() for c in ex.contradictions
                      if norm(c.quote_a) in source and norm(c.quote_b) in source]
    checks = [
        (fields["deliverables"] == "missing", 3, "Deliverables missing"),
        (fields["timeline"] != "confirmed", 3, "No confirmed timeline"),
        (bool(contradictions), 3, "Contradicting requirements"),
        (fields["deployment"] == "missing", 2, "Deployment not mentioned"),
        (fields["acceptance"] == "missing", 2, "Acceptance criteria missing"),
        (len(vague) >= 3, 2, "Three or more vague terms"),
    ]
    reasons = [{"reason": r, "points": p} for hit, p, r in checks if hit]
    score = sum(r["points"] for r in reasons)
    return {
        "items": items, "fields": fields, "vague_terms": vague,
        "contradictions": contradictions, "rejected_items": rejected,
        "questions": [q.model_dump() for q in sorted(ex.questions, key=lambda q: q.priority)][:6],
        "confidence": confidence,
        "risk": {"score": score, "level": "High" if score >= 7 else "Medium" if score >= 4 else "Low",
                 "reasons": reasons},
        "checklist": [i["value"] for i in items
                      if i["status"] == "confirmed" and i["field"] in ("deliverables", "features")],
    }

def build_brief(analysis: dict) -> dict:
    return {f: "; ".join(i["value"] for i in analysis["items"]
                         if i["field"] == f and i["status"] == "confirmed") or TBC
            for f in FIELDS}
