from pydantic import BaseModel
from typing import Optional

class SignUpSchema(BaseModel):
    name: str
    email: str
    password: str

class LoginSchema(BaseModel):
    email: str
    password: str

class UserResponse(BaseModel):
    # id: int
    id:int
    name:str
    email:str
    type_: bool
    class Config:
        orm_mode = True