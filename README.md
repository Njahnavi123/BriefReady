# BriefReady

## Folders
    backend/app/main.py     API routes
    backend/app/llm.py      LLM call, prompt, retry
    backend/app/rules.py    quote check, confidence, risk, brief
    backend/app/db.py       database model
    backend/app/schemas.py  request and LLM JSON validation
    backend/tests/          end-to-end test with a fake LLM
    frontend/               your React (Vite) app goes here

## Run locally
    cd backend
    python -m venv .venv
    source .venv/bin/activate        # Windows: .venv\Scripts\activate
    pip install -r requirements.txt
    cp .env.example .env             # fill it in; delete the DATABASE_URL line to use SQLite
    uvicorn app.main:app --reload    # open http://localhost:8000/docs
    python -m pytest

LLM_BASE_URL works with any OpenAI-compatible provider. Copy LLM_MODEL from the provider's model list.

## Deploy
1. Push the repository to GitHub. Never commit .env.
2. Neon: create a project, copy the connection string. Tables are created on first start.
3. Render: New > Web Service > your repo.
   - Root directory: backend
   - Build: pip install -r requirements.txt
   - Start: uvicorn app.main:app --host 0.0.0.0 --port $PORT
   - Health check path: /health
   - Environment: DATABASE_URL, LLM_BASE_URL, LLM_API_KEY, LLM_MODEL, ALLOWED_ORIGINS, PYTHON_VERSION=3.12.8
4. Vercel: Add New > Project > your repo.
   - Root directory: frontend (preset: Vite)
   - Environment: VITE_API_URL=https://your-service.onrender.com (no trailing slash)
5. Set ALLOWED_ORIGINS on Render to your exact Vercel URL (no trailing slash) and redeploy.
6. Test in a private window: create, analyse, edit, reply, refresh, delete.

Free Render services sleep when idle, so open /health a minute before a demo.

## Disclosures
AI assistance: Claude (backend code and planning), [others, e.g. Antigravity]. LLM used by the product: [name].
