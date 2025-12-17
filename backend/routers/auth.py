from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from datetime import timedelta

from database import get_db
from models import User
from schemas import LoginRequest, LoginResponse
from auth_utils import (
    verify_password, 
    get_password_hash, 
    create_access_token,
    ACCESS_TOKEN_EXPIRE_MINUTES
)
from pydantic import BaseModel

router = APIRouter()


# --- Schemas ---
class RegisterRequest(BaseModel):
    email: str
    password: str
    name: str
    role: str = "Manager"


class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    role: str
    name: str
    email: str


class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    role: str


# Demo users (will be added to DB on first run)
DEMO_USERS = [
    {"email": "owner@costiq.com", "password": "password", "role": "Owner", "name": "Jane Owner"},
    {"email": "staff@costiq.com", "password": "password", "role": "Manager", "name": "Mike Manager"},
]


def ensure_demo_users(db: Session):
    """Ensure demo users exist in database."""
    for user_data in DEMO_USERS:
        existing = db.query(User).filter(User.email == user_data["email"]).first()
        if not existing:
            hashed_pwd = get_password_hash(user_data["password"])
            user = User(
                id=f"demo-{user_data['role'].lower()}",
                email=user_data["email"],
                password_hash=hashed_pwd,
                role=user_data["role"],
                name=user_data["name"]
            )
            db.add(user)
    db.commit()


@router.post("/login", response_model=TokenResponse)
async def login(request: LoginRequest, db: Session = Depends(get_db)):
    """Authenticate user and return JWT token."""
    # Ensure demo users exist
    ensure_demo_users(db)
    
    # Find user
    user = db.query(User).filter(User.email == request.email).first()
    
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    # Verify password
    if not verify_password(request.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    # Create token
    access_token = create_access_token(
        data={
            "sub": user.email,
            "role": user.role,
            "name": user.name
        },
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    
    return TokenResponse(
        access_token=access_token,
        token_type="bearer",
        role=user.role,
        name=user.name or "",
        email=user.email
    )


@router.post("/register", response_model=TokenResponse)
async def register(request: RegisterRequest, db: Session = Depends(get_db)):
    """Register a new user."""
    # Check if email already exists
    existing = db.query(User).filter(User.email == request.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    import uuid
    hashed_pwd = get_password_hash(request.password)
    user = User(
        id=str(uuid.uuid4()),
        email=request.email,
        password_hash=hashed_pwd,
        role=request.role,
        name=request.name
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    
    # Create token
    access_token = create_access_token(
        data={
            "sub": user.email,
            "role": user.role,
            "name": user.name
        }
    )
    
    return TokenResponse(
        access_token=access_token,
        token_type="bearer",
        role=user.role,
        name=user.name or "",
        email=user.email
    )


@router.get("/me", response_model=UserResponse)
async def get_current_user_info(db: Session = Depends(get_db)):
    """Get current user info (for token validation)."""
    from auth_utils import require_auth
    from fastapi import Request
    # This is a simplified version - in production you'd use the require_auth dependency
    return {"id": "demo", "email": "demo@costiq.com", "name": "Demo", "role": "Owner"}
