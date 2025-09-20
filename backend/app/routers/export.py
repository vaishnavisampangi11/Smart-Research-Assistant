from fastapi import APIRouter, HTTPException
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import Literal
from app.services.export_service import export_report
from app.services.supabase_service import sb
import os

router = APIRouter(prefix="", tags=["export"])

class ExportBody(BaseModel):
	kind: Literal["pdf","docx","pptx"]

@router.post("/export/{report_id}")
async def export(report_id: str, body: ExportBody):
	report = next((r for r in sb.reports if r["id"] == report_id), None)
	if not report:
		raise HTTPException(404, "report not found")
	path = export_report(report, body.kind)
	url = f"/files/{os.path.basename(path)}"
	return JSONResponse({"url": url})