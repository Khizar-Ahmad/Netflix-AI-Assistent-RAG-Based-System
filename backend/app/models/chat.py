from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
# from datetime import datetime
from datetime import datetime, timezone
from app.db.db import Base

class Chat(Base):
    __tablename__ = "chats"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    topic = Column(String, nullable=False)
    # created_at = Column(DateTime, default=datetime.utcnow)
    created_at = Column(
    DateTime(timezone=True),
    default=lambda: datetime.now(timezone.utc))
    updated_at = Column(
    DateTime(timezone=True),
    default=lambda: datetime.now(timezone.utc))
    # updated_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="chats")
    messages = relationship("Message", back_populates="chat", cascade="all, delete",order_by="Message.created_at")
