from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os
from app.routers import upload, ask, usage, history, pathway, auth, admin
import app.routers.export as export_router
from app.routers import documents

app = FastAPI(title="Smart Research Assistant", version="0.1.0")

app.add_middleware(
	CORSMiddleware,
	allow_origins=["*"],
	allow_credentials=True,
	allow_methods=["*"],
	allow_headers=["*"],
)

# In backend/main.py, change this line:
EXPORT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "exports"))
os.makedirs(EXPORT_DIR, exist_ok=True)
app.mount("/files", StaticFiles(directory=EXPORT_DIR), name="files")

app.include_router(upload.router)
app.include_router(ask.router)
app.include_router(usage.router)
app.include_router(history.router)
app.include_router(pathway.router)
app.include_router(export_router.router)
app.include_router(documents.router)
app.include_router(auth.router)
app.include_router(admin.router)

@app.get("/")
async def root():
	return {"ok": True, "service": "sra-backend"}