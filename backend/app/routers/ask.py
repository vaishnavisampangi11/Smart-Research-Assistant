from fastapi import APIRouter, HTTPException
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import List, Optional
from app.core.openai_client import client
from app.core.vector_store import vector_store
from app.services.supabase_service import sb
from datetime import datetime
import uuid

router = APIRouter(prefix="", tags=["ask"])

class AskBody(BaseModel):
	question: str
	sources: Optional[List[str]] = None

@router.post("/ask")
async def ask(body: AskBody):
	if not body.question:
		raise HTTPException(400, "question required")
	
	# Embed question and search vectors
	q_emb = (await client.embed([body.question]))[0]
	matches = vector_store.search(q_emb, top_k=5)
	
	# Filter matches if sources provided
	if body.sources:
		allowed = set(body.sources)
		matches = [(doc_id, score) for doc_id, score in matches if doc_id in allowed]
	
	# Build context from matches
	context = "\n\n".join([vector_store.get_text(doc_id)[:1200] for doc_id, _ in matches])
	answer = await client.answer(body.question, context)
	
	report = {
		"id": str(uuid.uuid4()),
		"user_id": "demo",
		"question": body.question,
		"answer": {
			"tldr": answer.get("tldr", ""),
			"keyTakeaways": answer.get("keyTakeaways", []),
			"evidence": answer.get("evidence", []),
			"suggestedNextReads": answer.get("suggestedNextReads", []),
		},
		"citations": answer.get("evidence", []),
		"created_at": datetime.utcnow().isoformat(),
	}
	
	sb.add_report(report)
	sb.inc_questions("demo")
	sb.inc_reports("demo")
	return JSONResponse({"report": report})