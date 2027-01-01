import os
from fastapi import FastAPI, Header, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from . import llm, rules
from .db import Base, engine, SessionLocal, Project
from .schemas import NewProject, Reply, BriefUpdate

Base.metadata.create_all(engine)
app = FastAPI(title="BriefReady API")
app.add_middleware(CORSMiddleware,
    allow_origins=os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(","),
    allow_methods=["*"], allow_headers=["*"])

def db():
    with SessionLocal() as s:
        yield s

def session_id(x_session_id: str = Header(min_length=16, max_length=64)):
    return x_session_id

def find(pid: str, sid: str = Depends(session_id), s=Depends(db)):
    p = s.get(Project, pid)
    if not p or p.session_id != sid:
        raise HTTPException(404, "Project not found")
    return p, s

def run(text: str):
    try:
        return rules.analyse(text, llm.extract(text))
    except llm.LLMError as e:
        raise HTTPException(502, str(e))

def out(p: Project):
    return {k: getattr(p, k) for k in ("id", "name", "client", "deadline", "request_text",
                                       "replies", "analysis", "brief", "updated_at")}

@app.get("/health")
def health():
    return {"ok": True}

@app.post("/api/projects", status_code=201)
def create(body: NewProject, sid: str = Depends(session_id), s=Depends(db)):
    a = run(body.request_text)
    p = Project(session_id=sid, name=body.name, client=body.client,
                deadline=body.deadline.isoformat() if body.deadline else "",
                request_text=body.request_text, replies=[], analysis=a,
                brief=rules.build_brief(a), edited=[])
    s.add(p); s.commit()
    return out(p)

@app.get("/api/projects")
def list_projects(sid: str = Depends(session_id), s=Depends(db)):
    rows = s.query(Project).filter_by(session_id=sid).order_by(Project.updated_at.desc())
    return [out(p) for p in rows]

@app.get("/api/projects/{pid}")
def read(found=Depends(find)):
    return out(found[0])

@app.post("/api/projects/{pid}/reply")
def reply(body: Reply, found=Depends(find)):
    p, s = found
    replies = [*p.replies, body.text]
    if len(replies) > 5:
        raise HTTPException(400, "Reply limit reached for this project")
    a = run("\n".join([p.request_text, *(f"Client reply: {r}" for r in replies)]))
    fresh = rules.build_brief(a)
    p.brief = {k: p.brief[k] if k in p.edited else v for k, v in fresh.items()}  # keep user edits
    p.analysis, p.replies = a, replies
    s.commit()
    return out(p)

@app.put("/api/projects/{pid}/brief")
def update_brief(body: BriefUpdate, found=Depends(find)):
    p, s = found
    changes = {k: v[:2000] for k, v in body.brief.items() if k in rules.FIELDS and v != p.brief[k]}
    p.brief = {**p.brief, **changes}
    p.edited = sorted(set(p.edited) | set(changes))
    s.commit()
    return out(p)

@app.delete("/api/projects/{pid}", status_code=204)
def delete(found=Depends(find)):
    p, s = found
    s.delete(p); s.commit()
