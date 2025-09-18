
from fastapi import APIRouter, Depends, HTTPException
from .. import models, db
from ..utils import get_password_hash, verify_password

router = APIRouter()

@router.post("/register")
def register(user: models.User):
    user.password = get_password_hash(user.password)
    db.users.insert_one(user.dict())
    return {"message": "User registered successfully"}

@router.post("/login")
def login(user: models.User):
    db_user = db.users.find_one({"username": user.username})
    if not db_user or not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return {"message": "Login successful"}
