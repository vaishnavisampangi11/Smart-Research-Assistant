# backend/app/routers/history.py
from fastapi import APIRouter
from fastapi.responses import JSONResponse
from app.services.supabase_service import sb

router = APIRouter(prefix="", tags=["history"])

@router.get("/history/{user_id}")
async def history(user_id: str):
	reports = sb.list_reports(user_id)
	return JSONResponse({"reports": reports})