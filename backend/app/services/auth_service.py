from sqlalchemy.orm import Session
from app.schemas.auth_schemas import SignUpSchema,LoginSchema
from app.helper.auth_helper import get_password_hash,verify_password,create_access_token
from app import models
from fastapi import HTTPException
from sqlalchemy import or_, and_
def create_user(db: Session, user: SignUpSchema):
    print(1)
    db_user = models.User(name=user.name, email=user.email,password=user.password)
    print(user)
    hashedPassword=get_password_hash(db_user.password)
    db_user.password= hashedPassword
    print(2)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    db_user.type_ = True
    return db_user
def login(db: Session, user: LoginSchema):
    db_user = models.User(email=user.email,password=user.password)
    # hashedPassword=get_password_hash(db_user.password)
    userInstance = db.query(models.User).filter(models.User.email == db_user.email).first()
    if userInstance is None:
        raise HTTPException(status_code=404, detail="User not found")
    flag=verify_password(user.password,userInstance.password)
    print(flag)
    if flag is not True:
        raise HTTPException(status_code=400, detail="Invalid email or password")
    # db_user.password= hashedPassword
    # db.add(db_user)
    # db.commit()
    # db.refresh(db_user)
    payload={}
    # payload["id"]=userInstance.id
    # payload["name"]=userInstance.name
    # payload["email"]=userInstance.email
    payload.update({"id":userInstance.id,"name":userInstance.name,"email":userInstance.email})
    return {"id":userInstance.id,"name":userInstance.name,"email":userInstance.email,"token":create_access_token(payload)}