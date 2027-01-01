from fastapi import Depends, Header, HTTPException
from .db import SessionLocal, Project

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

def out(p: Project):
    return {k: getattr(p, k) for k in ("id", "name", "client", "deadline", "request_text",
                                       "replies", "analysis", "brief", "updated_at")}
