from fastapi import APIRouter
from fastapi.responses import JSONResponse
from app.services.supabase_service import sb

router = APIRouter(prefix="", tags=["documents"])

@router.get("/documents/{user_id}")
async def list_documents(user_id: str):
	return JSONResponse({"documents": list(sb.documents.values())})