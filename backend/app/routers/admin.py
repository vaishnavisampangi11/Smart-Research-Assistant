from fastapi import APIRouter, Depends, HTTPException
from typing import List, Dict, Any
from app.routers.auth import get_current_user
from app.services.supabase_service import sb

router = APIRouter(prefix="/admin", tags=["admin"])

@router.get("/stats")
async def get_admin_stats(current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    # Get all users (mock data)
    total_users = len(sb.users) if hasattr(sb, 'users') else 2
    total_reports = len(sb.reports)
    total_documents = len(sb.documents)
    
    # Get usage stats
    total_questions = sum(u.get("questions_count", 0) for u in sb.usage.values())
    total_credits = sum(u.get("credits", 0) for u in sb.usage.values())
    
    return {
        "total_users": total_users,
        "total_reports": total_reports,
        "total_documents": total_documents,
        "total_questions": total_questions,
        "total_credits": total_credits,
        "recent_activity": sb.reports[-10:] if sb.reports else []
    }

@router.get("/users")
async def get_all_users(current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    # Mock user data
    users = [
        {
            "id": "admin",
            "email": "admin@example.com",
            "username": "admin",
            "role": "admin",
            "reports_count": 5,
            "questions_count": 10,
            "last_active": "2024-01-15T10:30:00Z"
        },
        {
            "id": "user1", 
            "email": "user@example.com",
            "username": "user",
            "role": "user",
            "reports_count": 3,
            "questions_count": 7,
            "last_active": "2024-01-15T09:15:00Z"
        }
    ]
    
    return {"users": users}

@router.get("/reports")
async def get_all_reports(current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    return {"reports": sb.reports}

@router.delete("/reports/{report_id}")
async def delete_report(report_id: str, current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    # Remove report from list
    sb.reports = [r for r in sb.reports if r.get("id") != report_id]
    
    return {"message": "Report deleted successfully"}
