# backend/app/routers/upload.py
from fastapi import APIRouter, UploadFile, File
from fastapi.responses import JSONResponse
from typing import List
from app.core.openai_client import client
from app.core.vector_store import vector_store
from app.services.pdf_parser import extract_text_from_pdf_bytes
from app.services.supabase_service import sb
import uuid
from datetime import datetime

router = APIRouter(prefix="", tags=["upload"])

@router.post("/upload")
async def upload_files(files: List[UploadFile] = File(...)):
	docs = []
	for f in files:
		content = await f.read()
		text, pages = ("", 0)
		if f.filename.lower().endswith(".pdf"):
			text, pages = extract_text_from_pdf_bytes(content)
		else:
			try:
				text = content.decode("utf-8", errors="ignore")
			except Exception:
				text = ""
		if not text:
			continue
		emb = (await client.embed([text]))[0]
		doc_id = str(uuid.uuid4())
		vector_store.add(doc_id, text, emb, {"filename": f.filename, "pages": pages})
		sdoc = {
			"id": doc_id,
			"user_id": "demo",
			"filename": f.filename,
			"text": text[:2000],
			"embeddings": "stored",
			"uploaded_at": datetime.utcnow().isoformat(),
			"vector_id": doc_id,
		}
		sb.add_document(sdoc)
		docs.append({"id": doc_id, "filename": f.filename, "uploaded_at": sdoc["uploaded_at"], "vector_id": doc_id, "pages": pages})
	return JSONResponse({"documents": docs})