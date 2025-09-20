# backend/app/routers/pathway.py
from fastapi import APIRouter
from fastapi.responses import JSONResponse
from app.core.pathway_updater import updater

router = APIRouter(prefix="/pathway", tags=["pathway"])

@router.post("/refresh")
async def refresh():
	res = updater.refresh()
	return JSONResponse(res)

@router.get("/status")
async def status():
	return JSONResponse(updater.status())