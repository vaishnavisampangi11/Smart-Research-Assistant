# backend/app/routers/usage.py
from fastapi import APIRouter
from fastapi.responses import JSONResponse
from app.services.supabase_service import sb

router = APIRouter(prefix="", tags=["usage"])

@router.get("/usage/{user_id}")
async def usage(user_id: str):
	data = sb.get_usage(user_id)
	return JSONResponse(data)