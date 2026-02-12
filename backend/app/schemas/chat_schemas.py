from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class AskSchema(BaseModel):
    query: str
    topic_id: Optional[int] = None

class MessageOut(BaseModel):
    id: int
    query: str
    content: str
    created_at: datetime
    model_config = {"from_attributes": True}

class ChatOut(BaseModel):
    id: int
    topic: str
    messages: list[MessageOut]
    created_at: datetime

    model_config = {"from_attributes": True}