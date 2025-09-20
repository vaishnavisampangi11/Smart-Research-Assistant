from fastapi import APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
from typing import Optional
import jwt
import hashlib
from datetime import datetime, timedelta
import os

router = APIRouter(prefix="/auth", tags=["auth"])
security = HTTPBearer()

# Mock user database
users_db = {
    "admin@example.com": {
        "id": "admin",
        "email": "admin@example.com",
        "username": "admin",
        "password_hash": hashlib.sha256("admin123".encode()).hexdigest(),
        "role": "admin",
        "created_at": "2024-01-01T00:00:00Z"
    },
    "user@example.com": {
        "id": "user1",
        "email": "user@example.com", 
        "username": "user",
        "password_hash": hashlib.sha256("user123".encode()).hexdigest(),
        "role": "user",
        "created_at": "2024-01-01T00:00:00Z"
    }
}

JWT_SECRET = os.getenv("JWT_SECRET", "your-secret-key")
JWT_ALGORITHM = "HS256"

class LoginRequest(BaseModel):
    email: str
    password: str

class SignupRequest(BaseModel):
    email: str
    username: str
    password: str

class GoogleAuthRequest(BaseModel):
    token: str

class UserResponse(BaseModel):
    id: str
    email: str
    username: str
    role: str
    created_at: str

def create_token(user_id: str, role: str) -> str:
    payload = {
        "user_id": user_id,
        "role": role,
        "exp": datetime.utcnow() + timedelta(days=7)
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

def verify_token(token: str) -> dict:
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> dict:
    token = credentials.credentials
    payload = verify_token(token)
    user_id = payload.get("user_id")
    
    # Find user in database
    for user in users_db.values():
        if user["id"] == user_id:
            return user
    
    raise HTTPException(status_code=401, detail="User not found")

@router.post("/login")
async def login(request: LoginRequest):
    user = users_db.get(request.email)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    password_hash = hashlib.sha256(request.password.encode()).hexdigest()
    if user["password_hash"] != password_hash:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = create_token(user["id"], user["role"])
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": UserResponse(**{k: v for k, v in user.items() if k != "password_hash"})
    }

@router.post("/signup")
async def signup(request: SignupRequest):
    if request.email in users_db:
        raise HTTPException(status_code=400, detail="Email already exists")
    
    user_id = f"user_{len(users_db) + 1}"
    password_hash = hashlib.sha256(request.password.encode()).hexdigest()
    
    user = {
        "id": user_id,
        "email": request.email,
        "username": request.username,
        "password_hash": password_hash,
        "role": "user",
        "created_at": datetime.utcnow().isoformat()
    }
    
    users_db[request.email] = user
    
    token = create_token(user_id, "user")
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": UserResponse(**{k: v for k, v in user.items() if k != "password_hash"})
    }

@router.post("/google")
async def google_auth(request: GoogleAuthRequest):
    # Mock Google OAuth - in real app, verify token with Google
    return {
        "access_token": "mock_google_token",
        "token_type": "bearer",
        "user": UserResponse(
            id="google_user",
            email="user@gmail.com",
            username="Google User",
            role="user",
            created_at=datetime.utcnow().isoformat()
        )
    }

@router.get("/me", response_model=UserResponse)
async def get_me(current_user: dict = Depends(get_current_user)):
    return UserResponse(**{k: v for k, v in current_user.items() if k != "password_hash"})

@router.post("/logout")
async def logout():
    return {"message": "Logged out successfully"}
