from sqlalchemy import Column, Integer, ForeignKey, Text, DateTime, Enum
from sqlalchemy.orm import relationship
# from datetime import datetime
import enum
from datetime import datetime, timezone

from app.db.db import Base

# class RoleEnum(str, enum.Enum):
#     user = "user"
#     assistant = "assistant"
#     system = "system"

class Message(Base):
    __tablename__ = "messages"

    id = Column(Integer, primary_key=True, index=True)
    chat_id = Column(Integer, ForeignKey("chats.id", ondelete="CASCADE"))
    # role = Column(Enum(RoleEnum), nullable=False)
    query= Column(Text, nullable=False)
    content = Column(Text, nullable=False)
    # created_at = Column(DateTime, default=datetime.utcnow)
    created_at = Column(
    DateTime(timezone=True),
    default=lambda: datetime.now(timezone.utc))

    chat = relationship("Chat", back_populates="messages")