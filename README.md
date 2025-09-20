# Smart Research Assistant

Full-stack hackathon app:
- Frontend: React + Vite + TS + Tailwind
- Backend: FastAPI (async)
- Storage: Supabase (stubs included)
- AI: OpenAI (embeddings + chat)
- PDF parsing: pdfplumber
- Exports: PDF/Docx/PPTX
- Visuals: Recharts, React Flow

## Prereqs
- Node 18+
- Python 3.10+
- Optional: Supabase project (or use stubs)

## Setup

### Backend
```bash
cd backend
python -m venv .venv
.\.venv\Scripts\activate  # Windows
pip install -U pip
pip install -e .
# or: pip install -r <generated> from pyproject via pip-tools if desired
# set env
copy ..\.env.example .env
uvicorn main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 (proxy to FastAPI on /api).

## Env
- OPENAI_API_KEY: set to real key to enable real AI. Set MOCK_AI=1 to use mock mode.
- SUPABASE_URL, SUPABASE_KEY: if set, wire your DB (service stubs provided).

## Supabase
```bash
# If using supabase CLI
supabase db push
# or run supabase_schema.sql in SQL editor
```

## Exports
- POST /export/{report_id} with body { "kind": "pdf"|"docx"|"pptx" } returns file URL.
- Files saved under backend/exports and served locally.

## Tests
```bash
cd backend
pytest -q
```

## Notes
- Vector store is an in-memory cosine similarity demo; swap with FAISS/pgvector for scale.
- Pathway integration is stubbed via /pathway/refresh and /pathway/status.