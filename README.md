# BriefReady

**From vague client requests to clear project plans.**

Clients often send requests like *"Build a modern ecommerce website ASAP."* BriefReady turns them into an editable project brief, keeping what the client said separate from what is still unknown.

**Live demo:** https://brief-ready-six-ecru.vercel.app/


## Features

- **Source-backed extraction:** items are marked Confirmed, Unclear or Missing, with quotes from the request
- **Vague word and contradiction flags**
- **Risk and confidence scores** calculated by fixed rules, with risk reasons
- **Editable brief** with a deliverables checklist, copy and PDF export
- **Client questions** in priority order, with re-analysis after replies
- **Version history** with restore
- **AI architecture planner** (recommendations, not client requirements)
- **BriefReady Mentor:** a chat assistant that drafts client messages

## How it works

```
Client request -> LLM extraction -> JSON validation -> Quote check -> Scoring rules -> Editable brief
```

The language model reads the request. Python code then rejects any item whose quote is not in the text and calculates the scores. A matching quote does not prove the meaning is right, so results should be reviewed.

## Tech stack

| Part | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS (Vercel) |
| Backend | FastAPI, SQLAlchemy, Pydantic (Render) |
| Database | PostgreSQL (Neon), SQLite locally |
| AI | openai/gpt-oss-120b through the Groq API |

## Project structure

```
backend/app/
  main.py      project routes
  extras.py    version history, planner, Mentor
  llm.py       AI calls and retry
  rules.py     quote check, confidence, risk
  db.py        database model
backend/tests/ tests with a fake AI
frontend/src/  React app
```

## Run locally

Backend (Windows PowerShell):

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
copy .env.example .env
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

In `.env`, add your key and model, and remove the `DATABASE_URL` line to use SQLite:

```
LLM_BASE_URL=https://api.groq.com/openai/v1
LLM_API_KEY=your-key
LLM_MODEL=openai/gpt-oss-120b
ALLOWED_ORIGINS=http://localhost:5173
```

Frontend (second terminal):

```powershell
cd frontend
npm install
npm run dev
```

Tests: run `python -m pytest` from `backend` after installing `pytest`.

## Privacy and limitations

- Request text is sent to Groq for analysis. Do not paste passwords or sensitive personal data.
- There is no login. Projects are linked to the browser that created them.
- Deadline warnings and progress tracking are not built yet.

## AI disclosure

Claude and Antigravity were used to plan and write this project.
