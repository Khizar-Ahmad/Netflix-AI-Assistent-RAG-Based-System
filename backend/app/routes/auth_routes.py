from fastapi import APIRouter,Depends
from app.services import auth_service
from app.schemas import auth_schemas
from sqlalchemy.orm import Session
from app.services import auth_service
from app.db.db import SessionLocal
router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/api/users/signup", response_model=auth_schemas.UserResponse,status_code=201)
def create_user(user: auth_schemas.SignUpSchema, db: Session = Depends(get_db)):
    return auth_service.create_user(db, user)


@router.post("/api/users/login", status_code=200)
def create_user(user: auth_schemas.LoginSchema, db: Session = Depends(get_db)):
    return auth_service.login(db, user)